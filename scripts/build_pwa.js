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

const OPTIONAL_DOC_HTMLS = new Set([
    "docs/troubleshoot.html",
    "docs/reference.html",
    "docs/getting-started.html",
    "docs/offline.html",
    "docs/fll.html"
]);

function isCoreFile(rel) {
    if (!rel.includes("/")) {
        if (rel === "sim.webmanifest" || rel === "targetconfig.json") return true;
        return ROOT_CORE_EXTS.test(rel);
    }
    if (rel === "docs/static/hero.png") return true;
    if (rel.startsWith("docs/") && rel.endsWith(".md")) return true;
    for (const prefix of CORE_DIR_PREFIXES) {
        if (rel.startsWith(prefix)) return true;
    }
    return false;
}

function isOptionalFile(rel) {
    if (OPTIONAL_DOC_HTMLS.has(rel)) return true;
    if (rel.startsWith("docs/static/")) return true;
    if (rel.startsWith("share/")) return true;
    return false;
}

function generateWebManifest(outdir, pkgTarget) {
    const appTheme = (pkgTarget && pkgTarget.appTheme) || {};
    const iconSizes = ["192x192", "256x256", "512x512"];
    const icons = [];

    for (const size of iconSizes) {
        const iconRel = "docs/static/icons/android-chrome-" + size + ".png";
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
        id: "./",
        lang: "en",
        dir: "ltr",
        name: (pkgTarget && pkgTarget.title) || "BrickCode for EV3",
        short_name: (pkgTarget && pkgTarget.name) || "BrickCode",
        description: (pkgTarget && pkgTarget.description) ||
            "Community-maintained fork of the MakeCode Blocks / JavaScript code editor for the LEGO MINDSTORMS Education EV3.",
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

function stripAppCacheManifest(outdir) {
    const entries = fs.readdirSync(outdir, { withFileTypes: true });
    for (const entry of entries) {
        if (!entry.isFile() || !entry.name.endsWith(".html")) continue;
        const htmlPath = path.join(outdir, entry.name);
        const orig = fs.readFileSync(htmlPath, "utf8");
        const stripped = orig.replace(/\s+manifest=(["'])[^"']*\1/gi, "");
        if (stripped !== orig) {
            fs.writeFileSync(htmlPath, stripped, "utf8");
        }
    }
}

function buildServiceWorkerSource(cacheName, coreUrls, optionalUrls) {
    return `"use strict";

const CACHE_NAME = ${JSON.stringify(cacheName)};
const CORE_PRECACHE_URLS = ${JSON.stringify(coreUrls, null, 2)};
const OPTIONAL_PRECACHE_URLS = ${JSON.stringify(optionalUrls, null, 2)};
const PRECACHE_CONCURRENCY = 8;

const DisconnectResponse = {
    Disconnected: 0,
    Waiting: 1,
    TimedOut: 2
};

function getScopeUrl() {
    return self.registration ? self.registration.scope : new URL("./", self.location.href).href;
}

function resolveScopeUrl(rel) {
    return new URL(rel, getScopeUrl()).href;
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
                await cache.put(reqUrl, resp);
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

    match = await cache.match(request, { ignoreSearch: true });
    if (match) return match;

    const scopeUrl = new URL(getScopeUrl());
    const scopePath = scopeUrl.pathname.endsWith("/") ? scopeUrl.pathname : scopeUrl.pathname + "/";
    const pathname = url.pathname;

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
            const cache = await caches.open(CACHE_NAME);
            await precacheBatch(cache, CORE_PRECACHE_URLS, { required: true, concurrency: PRECACHE_CONCURRENCY });
            await precacheBatch(cache, OPTIONAL_PRECACHE_URLS, { required: false, concurrency: PRECACHE_CONCURRENCY });
            await self.skipWaiting();
        })());
    });

    self.addEventListener("activate", (event) => {
        event.waitUntil((async () => {
            const keys = await caches.keys();
            await Promise.all(
                keys
                    .filter((key) => {
                        if (key === CACHE_NAME) return false;
                        return key.startsWith("brickcode-offline-") ||
                            key.startsWith("makecode;") ||
                            key.startsWith("makecode-sim;");
                    })
                    .map((key) => caches.delete(key))
            );
            await self.clients.claim();
            const clients = await self.clients.matchAll({ includeUncontrolled: true });
            for (const client of clients) {
                client.postMessage({
                    type: "serviceworker",
                    state: "activated",
                    cacheName: CACHE_NAME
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
            const cache = await caches.open(CACHE_NAME);
            const cached = await findInCache(cache, request, url);
            if (cached) {
                return cached;
            }

            try {
                const networkResponse = await fetch(request);
                if (networkResponse && networkResponse.ok && networkResponse.type === "basic") {
                    cache.put(request, networkResponse.clone()).catch(() => {});
                }
                return networkResponse;
            } catch (err) {
                if (request.mode === "navigate") {
                    const fallback = await cache.match(resolveScopeUrl("./index.html")) ||
                        await cache.match(resolveScopeUrl("./"));
                    if (fallback) return fallback;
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
                cacheName: CACHE_NAME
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
    if (!outdirArg) {
        console.error("Usage: node scripts/build_pwa.js <outdir> [urlPrefix]");
        process.exit(1);
    }

    const outdir = path.resolve(outdirArg);
    if (!fs.existsSync(outdir) || !fs.statSync(outdir).isDirectory()) {
        console.error("Output directory does not exist: " + outdir);
        process.exit(1);
    }

    const repoRoot = path.resolve(__dirname, "..");
    const pkgJson = readJsonSafe(path.join(repoRoot, "package.json")) || {};
    const pxtarget = readJsonSafe(path.join(repoRoot, "pxtarget.json")) ||
        readJsonSafe(path.join(outdir, "target.json")) || {};
    const version = String(pkgJson.version || "0.0.0").replace(/[^0-9A-Za-z._-]/g, "_");

    stripAppCacheManifest(outdir);
    generateWebManifest(outdir, pxtarget);

    const allFiles = [];
    walkFiles(outdir, outdir, allFiles);
    allFiles.sort((a, b) => a.rel.localeCompare(b.rel));

    const coreSet = new Set(["./"]);
    const optionalSet = new Set();
    let coreBytes = 0;
    let optionalBytes = 0;
    let hexcacheCount = 0;

    const hash = crypto.createHash("sha256");
    hash.update(version + "\n");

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
    const digest = hash.digest("hex").slice(0, 12);
    const cacheName = "brickcode-offline-" + version + "-" + digest;

    const swSource = buildServiceWorkerSource(cacheName, coreUrls, optionalUrls);
    fs.writeFileSync(path.join(outdir, "serviceworker.js"), swSource, "utf8");

    const coreMb = (coreBytes / (1024 * 1024)).toFixed(2);
    const optMb = (optionalBytes / (1024 * 1024)).toFixed(2);
    console.log("[build_pwa] CACHE_NAME: " + cacheName);
    console.log("[build_pwa] Core precache: " + coreUrls.length + " entries (" + coreMb + " MB)");
    console.log("[build_pwa] Optional precache: " + optionalUrls.length + " entries (" + optMb + " MB)");
    console.log("[build_pwa] Bundled hexcache files: " + hexcacheCount);
}

main();
