/* Register offline Service Worker for static PWA deployments. */
(function() {
    if (!("serviceWorker" in navigator)) return;
    if (window !== window.top) return;

    var proto = window.location.protocol;
    var host = window.location.hostname;
    var isLocal = host === "localhost" || host === "127.0.0.1" || host === "[::1]";
    if (proto !== "https:" && !isLocal) return;

    var scriptSrc = (document.currentScript && document.currentScript.src) ? document.currentScript.src : "";

    function resolveBasePath() {
        var relprefix = window.pxtConfig && window.pxtConfig.relprefix;
        if (typeof relprefix === "string" && relprefix.length > 0) {
            if (!relprefix.startsWith("/")) relprefix = "/" + relprefix;
            return relprefix.endsWith("/") ? relprefix : relprefix + "/";
        }
        if (scriptSrc) {
            try {
                var u = new URL("./", scriptSrc);
                return u.pathname.endsWith("/") ? u.pathname : u.pathname + "/";
            } catch (e) {}
        }
        return window.location.pathname.replace(/\/[^\/]*$/, "/") || "/";
    }

    window.addEventListener("load", function() {
        var basePath = resolveBasePath();
        var swUrl = basePath + "serviceworker.js";
        var hadController = !!navigator.serviceWorker.controller;

        navigator.serviceWorker.addEventListener("message", function(event) {
            var data = event.data;
            if (!data || data.type !== "serviceworker" || data.state !== "activated") return;

            if (hadController && navigator.onLine !== false) {
                var theme = window.pxt && window.pxt.appTarget && window.pxt.appTarget.appTheme;
                if (theme && theme.noReloadOnUpdate) return;

                try {
                    if (data.cacheName && sessionStorage.getItem("brickcode_sw_reloaded") === data.cacheName) {
                        return;
                    }
                    if (data.cacheName) {
                        sessionStorage.setItem("brickcode_sw_reloaded", data.cacheName);
                    }
                } catch (e) {}

                setTimeout(function() {
                    window.location.reload();
                }, 1500);
            } else {
                console.log("[PWA] Offline cache ready:", data.cacheName);
            }
        });

        navigator.serviceWorker.register(swUrl, {
            scope: basePath,
            updateViaCache: "none"
        }).catch(function(err) {
            console.warn("[PWA] ServiceWorker registration failed:", err);
        });
    });
})();
