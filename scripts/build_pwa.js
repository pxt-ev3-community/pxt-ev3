#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

function readJsonSafe(filePath) {
    try {
        if (fs.existsSync(filePath)) {
            return JSON.parse(fs.readFileSync(filePath, "utf8"));
        }
    } catch (e) {
        console.warn("Warning: failed to parse JSON " + filePath + ": " + e.message);
    }
    return null;
}

function walkFiles(dir, baseDir, out) {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            walkFiles(fullPath, baseDir, out);
        } else if (entry.isFile()) {
            const rel = path.relative(baseDir, fullPath).split(path.sep).join("/");
            out.push({ rel, fullPath });
        }
    }
}

const SKIP_DIR_PREFIXES = [
    "static/",
    "kiosk/",
    "teachertool/",
    "multiplayer/",
    "skillmap/",
    "tutorialtool/",
    "authcode/",
    "beta/"
];

const SKIP_ROOT_FILES = new Set([
    "serviceworker.js",
    "simulatorserviceworker.js",
    "release.manifest",
    "sim.manifest",
    "target.json",
    "kiosk.html",
    "teachertool.html",
    "multiplayer.html",
    "skillmap.html",
    "tutorialtool.html",
    "authcode.html",
    "oauth-redirect.html",
    "rendertest.html",
    "runnertest.html",
    "static-patches.html",
    "README.md",
    "LICENSE",
    "README_HOSTING.txt"
]);

const SKIP_ROOT_REGEX = /^(?:rtl)?react-common-(?:authcode|skillmap|multiplayer)\.css$/i;

function shouldSkipRel(rel) {
    const base = path.posix.basename(rel);
    if (!rel.includes("/") && (SKIP_ROOT_FILES.has(rel) || SKIP_ROOT_REGEX.test(rel))) {
        return true;
    }
    for (const prefix of SKIP_DIR_PREFIXES) {
        if (rel.startsWith(prefix)) {
            return true;
        }
    }
    if (rel.endsWith(".map") || base === ".DS_Store") {
        return true;
    }
    return false;
}

const CORE_DIR_PREFIXES = [
    "vs/",
    "blockly/",
    "marked/",
    "highlight.js/",
    "lzma/",
    "smoothie/",
    "gifjs/",
    "qrcode/",
    "zip.js/",
    "pdf-lib/",
    "images/",
    "themes/",
    "fonts/",
    "sounds/",
    "music-editor/",
    "docfiles/",
    "locales/",
    "hexcache/",
    "docs/static/icons/",
    "docs/static/fonts/",
    "docs/static/backgrounds/",
    "docs/static/packages/"
];

const ROOT_CORE_EXTS = /\.(html|js|css|woff2?|ttf|svg|png|ico)$/i;

function isCoreFile(rel) {
    if (!rel.includes("/")) {
        if (rel === "sim.webmanifest" || rel === "targetconfig.json") return true;
        return ROOT_CORE_EXTS.test(rel);
    }
    if (rel === "docs/static/hero.png") return true;
    if (rel.startsWith("docs/") && rel.endsWith(".md")) return true;
    if (rel.startsWith("locales/") && rel.includes("/docs/")) return false;
    for (const prefix of CORE_DIR_PREFIXES) {
        if (rel.startsWith(prefix)) return true;
    }
    return false;
}

function isOptionalFile(rel) {
    if (rel.startsWith("docs/")) {
        if (rel.endsWith(".html") || rel.endsWith(".pdf")) return true;
        if (rel.startsWith("docs/static/")) return true;
    }
    if (rel.startsWith("locales/") && rel.includes("/docs/") && rel.endsWith(".md")) return true;
    if (rel.startsWith("share/")) return true;
    return false;
}

function isExtendsOverlayDoc(filePath) {
    if (!fs.existsSync(filePath)) return false;
    const head = fs.readFileSync(filePath, "utf8").slice(0, 128).trimStart();
    return /^#\s*@extends\b/i.test(head);
}

function copyTranslatedDocs(repoRoot, outdir) {
    const trRoot = path.join(repoRoot, "translations");
    if (!fs.existsSync(trRoot)) return 0;

    let copied = 0;
    const langs = fs.readdirSync(trRoot, { withFileTypes: true });
    for (const entry of langs) {
        if (!entry.isDirectory() || entry.name === "en") continue;
        const lang = entry.name;
        const ev3Dir = path.join(trRoot, lang, "ev3");
        if (!fs.existsSync(ev3Dir)) continue;

        const sources = [];
        const mainDocsDir = path.join(ev3Dir, "docs");
        if (fs.existsSync(mainDocsDir)) {
            sources.push({ dir: mainDocsDir, srcDocsDir: path.join(repoRoot, "docs") });
        }
        const libsDir = path.join(ev3Dir, "libs");
        if (fs.existsSync(libsDir)) {
            for (const pkg of fs.readdirSync(libsDir, { withFileTypes: true })) {
                if (!pkg.isDirectory()) continue;
                const pkgDocsDir = path.join(libsDir, pkg.name, "docs");
                if (fs.existsSync(pkgDocsDir)) {
                    sources.push({ dir: pkgDocsDir, srcDocsDir: path.join(repoRoot, "libs", pkg.name, "docs") });
                }
            }
        }

        const dstBase = path.join(outdir, "locales", lang, "docs");
        fs.rmSync(dstBase, { recursive: true, force: true });

        for (const source of sources) {
            const files = [];
            walkFiles(source.dir, source.dir, files);
            for (const f of files) {
                if (!f.rel.endsWith(".md")) continue;
                const builtDocPath = path.join(outdir, "docs", f.rel);
                if (!fs.existsSync(builtDocPath)) continue;
                // Skip raw @extends overlay files because Crowdin translates the directive
                // and static builds cannot merge them server-side.
                if (isExtendsOverlayDoc(path.join(source.srcDocsDir, f.rel))) continue;
                const dstPath = path.join(dstBase, f.rel);
                fs.mkdirSync(path.dirname(dstPath), { recursive: true });
                fs.copyFileSync(f.fullPath, dstPath);
                copied++;
            }
        }
    }
    return copied;
}

function resolvePwaIdentity(pkgTarget) {
    const channel = String(process.env.PWA_CHANNEL || "stable").trim().toLowerCase() === "beta"
        ? "beta"
        : "stable";
    const isBeta = channel === "beta";
    const baseName = "BrickCode EV3";
    const displayName = isBeta ? baseName + " Beta" : baseName;
    const description = (pkgTarget && pkgTarget.description) ||
        "Community-maintained fork of the MakeCode Blocks / JavaScript code editor for the LEGO MINDSTORMS Education EV3.";

    return {
        channel,
        isBeta,
        id: isBeta ? "./?channel=beta" : "./",
        name: displayName,
        short_name: displayName,
        description
    };
}

function generateWebManifest(outdir, pkgTarget, identity) {
    const appTheme = (pkgTarget && pkgTarget.appTheme) || {};
    const iconSizes = ["192x192", "256x256", "512x512"];
    const icons = [];

    for (const size of iconSizes) {
        const betaRel = "docs/static/icons/android-chrome-beta-" + size + ".png";
        const stableRel = "docs/static/icons/android-chrome-" + size + ".png";
        const iconRel = (identity.isBeta && fs.existsSync(path.join(outdir, betaRel)))
            ? betaRel
            : stableRel;
        if (fs.existsSync(path.join(outdir, iconRel))) {
            icons.push({
                src: "./" + iconRel,
                sizes: size,
                type: "image/png",
                purpose: "any"
            });
        }
    }

    const manifest = {
        id: identity.id,
        lang: "en",
        dir: "ltr",
        name: identity.name,
        short_name: identity.short_name,
        description: identity.description,
        background_color: "#FAFAFA",
        theme_color: appTheme.accentColor || "#0089BF",
        scope: "./",
        start_url: "./",
        display: "standalone",
        orientation: "any",
        icons: icons
    };

    const manifestPath = path.join(outdir, "sim.webmanifest");
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");
}

function patchPwaHtmlMeta(outdir, identity) {
    const indexPath = path.join(outdir, "index.html");
    if (!fs.existsSync(indexPath)) return;
    const orig = fs.readFileSync(indexPath, "utf8");
    const safeName = identity.short_name
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    let updated = orig
        .replace(
            /(<meta\s+name="apple-mobile-web-app-title"\s+content=")[^"]*(")/i,
            "$1" + safeName + "$2"
        )
        .replace(
            /(<meta\s+name="application-name"\s+content=")[^"]*(")/i,
            "$1" + safeName + "$2"
        );
    if (identity.isBeta) {
        updated = updated.replace(/<title>[^<]*<\/title>/i, "<title>" + safeName + "</title>");
        if (fs.existsSync(path.join(outdir, "docs/static/icons/android-chrome-beta-192x192.png"))) {
            updated = updated.replace(
                /docs\/static\/icons\/android-chrome-192x192\.png/g,
                "docs/static/icons/android-chrome-beta-192x192.png"
            );
        }
    }
    if (updated !== orig) {
        fs.writeFileSync(indexPath, updated, "utf8");
    }
}

function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16).padStart(8, "0");
}

function normalizeUrlPrefix(urlPrefix) {
    let p = String(urlPrefix || "").trim();
    if (!p || p === "/") return "/";
    if (!p.startsWith("/")) p = "/" + p;
    return p.endsWith("/") ? p : p + "/";
}

function stripAppCacheManifest(outdir) {
    const entries = fs.readdirSync(outdir, { withFileTypes: true });
    for (const entry of entries) {
        if (!entry.isFile() || !entry.name.endsWith(".html")) continue;
        const htmlPath = path.join(outdir, entry.name);
        const orig = fs.readFileSync(htmlPath, "utf8");
        const stripped = orig.replace(/<html\b[^>]*>/i, (tag) =>
            tag.replace(/\s+manifest=(["'])[^"']*\1/gi, "")
        );
        if (stripped !== orig) {
            fs.writeFileSync(htmlPath, stripped, "utf8");
        }
    }
}

function buildServiceWorkerSource(buildTag, coreUrls, optionalUrls) {
    return `"use strict";

const BUILD_TAG = ${JSON.stringify(buildTag)};
const CORE_PRECACHE_URLS = ${JSON.stringify(coreUrls, null, 2)};
const OPTIONAL_PRECACHE_URLS = ${JSON.stringify(optionalUrls, null, 2)};
const PRECACHE_CONCURRENCY = 8;

const DisconnectResponse = {
    Disconnected: 0,
    Waiting: 1,
    TimedOut: 2
};

function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16).padStart(8, "0");
}

function getScopeUrl() {
    return self.registration ? self.registration.scope : new URL("./", self.location.href).href;
}

function getScopePath() {
    const pathname = new URL(getScopeUrl()).pathname;
    return pathname.endsWith("/") ? pathname : pathname + "/";
}

function getScopeCachePrefix() {
    return "brickcode-offline-" + hashString(getScopePath()) + "-";
}

function getCacheName() {
    return getScopeCachePrefix() + BUILD_TAG;
}

function resolveScopeUrl(rel) {
    return new URL(rel, getScopeUrl()).href;
}

async function normalizeResponse(resp) {
    if (!resp || !resp.redirected) return resp;
    const body = await resp.blob();
    return new Response(body, {
        status: resp.status,
        statusText: resp.statusText,
        headers: resp.headers
    });
}

function escapeHtmlAttr(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function createOfflineDocResponse(scopePath) {
    const safeHref = escapeHtmlAttr(scopePath);
    const html = \`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Offline - BrickCode for EV3</title>
<style>
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:#fafafa;color:#222;padding:1.5rem;box-sizing:border-box}
main{max-width:420px;background:#fff;border:1px solid #e0e0e0;border-radius:8px;padding:1.5rem;box-shadow:0 4px 16px rgba(0,0,0,.06)}
h1{font-size:1.25rem;margin:0 0 .5rem}
p{line-height:1.5;color:#555;margin:0 0 1rem}
a{display:inline-block;padding:.5rem .9rem;background:#0089BF;color:#fff;text-decoration:none;border-radius:4px;font-weight:600}
</style>
</head>
<body>
<main>
<h1>Page unavailable offline</h1>
<p>This documentation page has not been cached for offline use yet. Reconnect to the internet to open it, or return to the editor.</p>
<a href="\${safeHref}">Back to BrickCode</a>
</main>
</body>
</html>\`;
    return new Response(html, {
        status: 503,
        statusText: "Offline",
        headers: { "Content-Type": "text/html; charset=utf-8" }
    });
}

async function precacheBatch(cache, urls, opts) {
    const required = !!(opts && opts.required);
    const concurrency = (opts && opts.concurrency) || PRECACHE_CONCURRENCY;
    let index = 0;

    async function worker() {
        while (index < urls.length) {
            const rel = urls[index++];
            const reqUrl = resolveScopeUrl(rel);
            try {
                const resp = await fetch(reqUrl, { cache: "no-cache" });
                if (!resp || !resp.ok) {
                    throw new Error("HTTP " + (resp ? resp.status : "unknown"));
                }
                const cleanResp = await normalizeResponse(resp);
                await cache.put(reqUrl, cleanResp);
            } catch (err) {
                if (required) {
                    throw new Error("Failed to precache required resource " + rel + ": " + err.message);
                }
                console.warn("[SW] Skipping optional precache resource:", rel, err && err.message ? err.message : err);
            }
        }
    }

    const workers = [];
    const count = Math.min(concurrency, Math.max(1, urls.length));
    for (let i = 0; i < count; i++) {
        workers.push(worker());
    }
    await Promise.all(workers);
}

async function findInCache(cache, request, url) {
    let match = await cache.match(request);
    if (match) return match;

    const scopePath = getScopePath();
    const pathname = url.pathname;

    // Translated markdown lookup: <scope>docs/<x>.md?lang=<lang> -> <scope>locales/<lang>/docs/<x>.md
    if (pathname.startsWith(scopePath + "docs/") && pathname.endsWith(".md")) {
        const lang = url.searchParams.get("lang");
        if (lang && lang.toLowerCase() !== "en") {
            const relDoc = pathname.slice((scopePath + "docs/").length);
            const normalizedLang = lang.includes("-")
                ? lang.split("-")[0].toLowerCase() + "-" + lang.split("-")[1].toUpperCase()
                : lang.toLowerCase();
            const baseLang = lang.split("-")[0].toLowerCase();
            const candidates = [];
            for (const c of [lang, normalizedLang, baseLang]) {
                if (c && candidates.indexOf(c) === -1) candidates.push(c);
            }
            for (const c of candidates) {
                const trUrl = url.origin + scopePath + "locales/" + c + "/docs/" + relDoc;
                match = await cache.match(trUrl);
                if (match) return match;
            }
        }
    }

    match = await cache.match(request, { ignoreSearch: true });
    if (match) return match;

    // Directory index normalization: <dir>/ <-> <dir>/index.html
    if (pathname.endsWith("/")) {
        const indexUrl = url.origin + pathname + "index.html";
        match = await cache.match(indexUrl) || await cache.match(indexUrl, { ignoreSearch: true });
        if (match) return match;
    } else if (pathname.endsWith("/index.html")) {
        const dirUrl = url.origin + pathname.slice(0, -"index.html".length);
        match = await cache.match(dirUrl) || await cache.match(dirUrl, { ignoreSearch: true });
        if (match) return match;
    }

    // Static alias normalization: <scope>static/<x> <-> <scope>docs/static/<x>
    if (pathname.startsWith(scopePath + "static/")) {
        const rest = pathname.slice((scopePath + "static/").length);
        const docsStaticUrl = url.origin + scopePath + "docs/static/" + rest;
        match = await cache.match(docsStaticUrl) || await cache.match(docsStaticUrl, { ignoreSearch: true });
        if (match) return match;
    } else if (pathname.startsWith(scopePath + "docs/static/")) {
        const rest = pathname.slice((scopePath + "docs/static/").length);
        const staticUrl = url.origin + scopePath + "static/" + rest;
        match = await cache.match(staticUrl) || await cache.match(staticUrl, { ignoreSearch: true });
        if (match) return match;
    }

    return null;
}

function initWebappServiceWorker() {
    self.addEventListener("install", (event) => {
        event.waitUntil((async () => {
            const cache = await caches.open(getCacheName());
            await precacheBatch(cache, CORE_PRECACHE_URLS, { required: true, concurrency: PRECACHE_CONCURRENCY });
            await precacheBatch(cache, OPTIONAL_PRECACHE_URLS, { required: false, concurrency: PRECACHE_CONCURRENCY });

            await self.skipWaiting();
        })());
    });

    self.addEventListener("activate", (event) => {
        event.waitUntil((async () => {
            const cachePrefix = getScopeCachePrefix();
            const cacheName = getCacheName();
            const scopeRef = getScopePath().replace(/^\\/+/, "");
            const keys = await caches.keys();
            await Promise.all(
                keys
                    .filter((key) => {
                        if (key === cacheName) return false;
                        if (key.startsWith(cachePrefix)) return true;
                        if (key.startsWith("makecode;") || key.startsWith("makecode-sim;")) {
                            const parts = key.split(";");
                            return parts.length === 3 && parts[1] === scopeRef;
                        }
                        return false;
                    })
                    .map((key) => caches.delete(key))
            );
            await self.clients.claim();
            const clients = await self.clients.matchAll({ includeUncontrolled: true });
            for (const client of clients) {
                client.postMessage({
                    type: "serviceworker",
                    state: "activated",
                    cacheName: cacheName
                });
            }
        })());
    });

    self.addEventListener("fetch", (event) => {
        const request = event.request;
        if (request.method !== "GET") return;

        let url;
        try {
            url = new URL(request.url);
        } catch (e) {
            return;
        }

        const scopeUrl = getScopeUrl();
        if (url.origin !== self.location.origin) return;
        if (!url.href.startsWith(scopeUrl)) return;
        if (url.pathname.endsWith("/serviceworker.js")) return;

        event.respondWith((async () => {
            const cache = await caches.open(getCacheName());
            const cached = await findInCache(cache, request, url);
            if (cached) {
                return request.mode === "navigate" ? normalizeResponse(cached) : cached;
            }

            try {
                const networkResponse = await fetch(request);
                if (networkResponse && networkResponse.ok && networkResponse.status !== 206 && networkResponse.type === "basic") {
                    normalizeResponse(networkResponse.clone())
                        .then((cleanResp) => cache.put(request, cleanResp))
                        .catch(() => {});
                }
                return networkResponse;
            } catch (err) {
                if (request.mode === "navigate") {
                    const scopePath = getScopePath();
                    if (url.pathname.startsWith(scopePath + "docs/")) {
                        return createOfflineDocResponse(scopePath);
                    }
                    const fallback = await cache.match(resolveScopeUrl("./index.html")) ||
                        await cache.match(resolveScopeUrl("./"));
                    if (fallback) return normalizeResponse(fallback);
                }
                return new Response("", { status: 503, statusText: "Offline" });
            }
        })());
    });
}

function initWebUSBAndPwaMessages() {
    let lockHolder;
    let pendingLock;
    let pendingDisconnectResolver;
    let pendingStatusResolver;
    let lastGrantTime = 0;
    let lockState = "idle";

    async function broadcast(msg) {
        const clients = await self.clients.matchAll();
        clients.forEach((client) => client.postMessage(msg));
    }

    function requestDisconnect() {
        let timer;
        const waitPromise = new Promise((resolve) => {
            pendingDisconnectResolver = resolve;
            broadcast({
                type: "serviceworker",
                action: "packet-io-lock-disconnect",
                lock: lockHolder
            });
        });
        const timeoutPromise = new Promise((resolve) => {
            timer = setTimeout(() => resolve(DisconnectResponse.TimedOut), 5000);
        });
        return Promise.race([waitPromise, timeoutPromise]).then((res) => {
            clearTimeout(timer);
            pendingDisconnectResolver = undefined;
            return res;
        });
    }

    function checkExistingLock() {
        if (lockHolder) return Promise.resolve(lockHolder);
        let timer;
        const waitPromise = new Promise((resolve) => {
            pendingStatusResolver = resolve;
            broadcast({ type: "serviceworker", action: "packet-io-status" });
        });
        const timeoutPromise = new Promise((resolve) => {
            timer = setTimeout(() => resolve(undefined), 1000);
        });
        return Promise.race([waitPromise, timeoutPromise]).then((res) => {
            clearTimeout(timer);
            pendingStatusResolver = undefined;
            return res;
        });
    }

    function delay(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }

    self.addEventListener("message", async (event) => {
        const data = event.data;
        if (!data) return;

        if (data.type === "pwa" && data.action === "get-status") {
            const payload = {
                type: "pwa",
                state: "ready",
                cacheName: getCacheName()
            };
            if (event.source && typeof event.source.postMessage === "function") {
                event.source.postMessage(payload);
            } else {
                await broadcast(payload);
            }
            return;
        }

        if (data.type !== "serviceworkerclient") return;

        if (data.action === "request-packet-io-lock") {
            if (!lockHolder) {
                lockHolder = await checkExistingLock();
            }
            if (lockState === "granting") {
                await broadcast({
                    type: "serviceworker",
                    action: "packet-io-lock-granted",
                    granted: false,
                    lock: data.lock
                });
                return;
            }
            const elapsed = Date.now() - lastGrantTime;
            pendingLock = data.lock;
            if (elapsed < 4000) {
                lockState = "waiting";
                await delay(4000 - elapsed);
            }
            if (pendingLock !== data.lock) {
                await broadcast({
                    type: "serviceworker",
                    action: "packet-io-lock-granted",
                    granted: false,
                    lock: data.lock
                });
                return;
            }
            lockState = "granting";
            if (lockHolder) {
                let res;
                do {
                    res = await requestDisconnect();
                    if (res === DisconnectResponse.Waiting) {
                        await delay(1000);
                    }
                } while (res === DisconnectResponse.Waiting);
            }
            lockHolder = data.lock;
            await broadcast({
                type: "serviceworker",
                action: "packet-io-lock-granted",
                granted: true,
                lock: data.lock
            });
            lastGrantTime = Date.now();
            lockState = "idle";
        } else if (data.action === "release-packet-io-lock") {
            lockHolder = undefined;
            if (pendingDisconnectResolver) {
                pendingDisconnectResolver(DisconnectResponse.Disconnected);
            }
        } else if (data.action === "packet-io-lock-disconnect") {
            if (data.didDisconnect) {
                lockHolder = undefined;
            }
            if (pendingDisconnectResolver) {
                pendingDisconnectResolver(
                    data.didDisconnect ? DisconnectResponse.Disconnected : DisconnectResponse.Waiting
                );
            }
        } else if (data.action === "packet-io-supported") {
            await broadcast({
                type: "serviceworker",
                action: "packet-io-supported",
                supported: true
            });
        } else if (data.action === "packet-io-status") {
            if (data.hasLock && pendingStatusResolver) {
                pendingStatusResolver(data.lock);
            }
        }
    });
}

initWebappServiceWorker();
initWebUSBAndPwaMessages();
`;
}

function main() {
    const outdirArg = process.argv[2];
    const urlPrefixArg = process.argv[3];
    if (!outdirArg) {
        console.error("Usage: node scripts/build_pwa.js <outdir> [urlPrefix]");
        process.exit(1);
    }

    const outdir = path.resolve(outdirArg);
    if (!fs.existsSync(outdir) || !fs.statSync(outdir).isDirectory()) {
        console.error("Output directory does not exist: " + outdir);
        process.exit(1);
    }

    const normalizedPrefix = normalizeUrlPrefix(urlPrefixArg);
    const scopeId = hashString(normalizedPrefix);

    const repoRoot = path.resolve(__dirname, "..");
    const pkgJson = readJsonSafe(path.join(repoRoot, "package.json")) || {};
    const pxtarget = readJsonSafe(path.join(repoRoot, "pxtarget.json")) ||
        readJsonSafe(path.join(outdir, "target.json")) || {};
    const version = String(pkgJson.version || "0.0.0").replace(/[^0-9A-Za-z._-]/g, "_");

    const identity = resolvePwaIdentity(pxtarget);
    stripAppCacheManifest(outdir);
    patchPwaHtmlMeta(outdir, identity);
    generateWebManifest(outdir, pxtarget, identity);
    const translatedDocsCount = copyTranslatedDocs(repoRoot, outdir);

    const allFiles = [];
    walkFiles(outdir, outdir, allFiles);
    allFiles.sort((a, b) => a.rel.localeCompare(b.rel));

    const coreSet = new Set(["./"]);
    const optionalSet = new Set();
    let coreBytes = 0;
    let optionalBytes = 0;
    let hexcacheCount = 0;

    const hash = crypto.createHash("sha256");
    hash.update(identity.channel + "\n" + version + "\n");

    for (const item of allFiles) {
        if (shouldSkipRel(item.rel)) continue;

        const stat = fs.statSync(item.fullPath);
        const content = fs.readFileSync(item.fullPath);
        const fileSha = crypto.createHash("sha256").update(content).digest("hex");
        hash.update(item.rel + ":" + stat.size + ":" + fileSha + "\n");

        if (item.rel.startsWith("hexcache/") && item.rel.endsWith(".hex")) {
            hexcacheCount++;
        }

        const relUrl = "./" + item.rel;
        if (isCoreFile(item.rel)) {
            coreSet.add(relUrl);
            coreBytes += stat.size;
        } else if (isOptionalFile(item.rel)) {
            optionalSet.add(relUrl);
            optionalBytes += stat.size;
        }
    }

    const coreUrls = Array.from(coreSet).sort();
    const optionalUrls = Array.from(optionalSet).filter((u) => !coreSet.has(u)).sort();
    hash.update("core:\n" + coreUrls.join("\n") + "\n");
    hash.update("optional:\n" + optionalUrls.join("\n") + "\n");
    const digest = hash.digest("hex").slice(0, 12);
    const buildTag = version + "-" + digest;
    const cacheName = "brickcode-offline-" + scopeId + "-" + buildTag;

    const swSource = buildServiceWorkerSource(buildTag, coreUrls, optionalUrls);
    fs.writeFileSync(path.join(outdir, "serviceworker.js"), swSource, "utf8");

    const coreMb = (coreBytes / (1024 * 1024)).toFixed(2);
    const optMb = (optionalBytes / (1024 * 1024)).toFixed(2);
    console.log("[build_pwa] PWA channel: " + identity.channel + " (" + identity.short_name + ")");
    console.log("[build_pwa] CACHE_NAME: " + cacheName);
    console.log("[build_pwa] Core precache: " + coreUrls.length + " entries (" + coreMb + " MB)");
    console.log("[build_pwa] Optional precache: " + optionalUrls.length + " entries (" + optMb + " MB)");
    console.log("[build_pwa] Bundled hexcache files: " + hexcacheCount);
    console.log("[build_pwa] Bundled translated doc markdown files: " + translatedDocsCount);
}

main();
