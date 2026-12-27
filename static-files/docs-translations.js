/* Fix URL prefix in docs and download translated docs from MakeCode API
 * with fallback to local documentation when running on docs.html. */
(function() {
    function checkDocsBetaUrl() {
        var docurl = window.location.hash;
        if (docurl.startsWith("#doc:/pxt-ev3/beta/")) {
            var newurl = docurl.replace("pxt-ev3/beta/", "");
            window.location.replace(window.location.origin + window.location.pathname + window.location.search + newurl);
        } else if (docurl.includes("/docs/docs/")) {
            var newurl2 = docurl.replace(/\/docs\/docs\//g, "/docs/");
            window.location.replace(window.location.origin + window.location.pathname + window.location.search + newurl2);
        }
    }

    function getBasePrefix() {
        var relprefix = window.pxtConfig && window.pxtConfig.relprefix;
        if (typeof relprefix === "string" && relprefix.length > 0) {
            if (!relprefix.startsWith("/")) relprefix = "/" + relprefix;
            return relprefix.endsWith("/") ? relprefix : relprefix + "/";
        }
        return window.location.pathname.replace(/\/[^\/]*$/, "/") || "/";
    }

    function normalizeLangTag(lang) {
        if (!lang) return "";
        if (lang.indexOf("-") !== -1) {
            var parts = lang.split("-");
            return parts[0].toLowerCase() + "-" + parts[1].toUpperCase();
        }
        return lang.toLowerCase();
    }

    function bindDocsXHROpen() {
        var originalOpen = XMLHttpRequest.prototype.open;
        var originalSend = XMLHttpRequest.prototype.send;

        XMLHttpRequest.prototype.open = function(method, url, ...rest) {
            if (typeof url === "string" && url.includes("/docs/docs/")) {
                url = url.replace(/\/docs\/docs\//g, "/docs/");
            }

            var match = typeof url === "string" ? url.match(/(?:^|\/)docs\/(.+?)\.md\?lang=([\w-]+)$/) : null;
            if (match && !url.includes("cdn.makecode.com") && match[2].toLowerCase() !== "en") {
                var docPath = match[1];
                var lang = normalizeLangTag(match[2]);
                var localTrUrl = getBasePrefix() + "locales/" + lang + "/docs/" + docPath + ".md";
                var cdnUrl = "https://cdn.makecode.com/api/md/ev3/" + docPath + "?targetVersion=1.4.41&lang=" + match[2];
                var originalUrl = url;

                this._isDocTranslation = true;
                this._originalDocUrl = originalUrl;
                this._localTrUrl = localTrUrl;
                this._cdnDocUrl = cdnUrl;
                this._openArgs = [method, ...rest];

                return originalOpen.apply(this, [method, localTrUrl, ...rest]);
            }

            return originalOpen.apply(this, [method, url, ...rest]);
        };

        XMLHttpRequest.prototype.send = function(...args) {
            if (this._isDocTranslation) {
                var xhr = this;
                var originalUrl = this._originalDocUrl;
                var cdnUrl = this._cdnDocUrl;
                var openArgs = this._openArgs;

                var applyFallbackResponse = function(fallbackXhr) {
                    Object.defineProperty(xhr, "status", { value: fallbackXhr.status, writable: true, configurable: true });
                    Object.defineProperty(xhr, "responseText", { value: fallbackXhr.responseText, writable: true, configurable: true });
                    Object.defineProperty(xhr, "response", { value: fallbackXhr.response, writable: true, configurable: true });
                    Object.defineProperty(xhr, "readyState", { value: fallbackXhr.readyState, writable: true, configurable: true });
                    if (xhr.onload) xhr.onload();
                    if (xhr.onreadystatechange) xhr.onreadystatechange();
                };

                var fallbackChain = [];
                if (navigator.onLine !== false) {
                    fallbackChain.push(cdnUrl);
                }
                fallbackChain.push(originalUrl);

                var step = 0;
                var fallbackActive = false;
                var tryNextFallback = function() {
                    if (step >= fallbackChain.length) {
                        if (xhr.onerror) xhr.onerror();
                        return;
                    }
                    fallbackActive = true;
                    var nextUrl = fallbackChain[step++];
                    var fallbackXhr = new XMLHttpRequest();
                    fallbackXhr.open(openArgs[0], nextUrl, openArgs[1] !== undefined ? openArgs[1] : true);
                    fallbackXhr.onload = function() {
                        if (fallbackXhr.status === 404 && step < fallbackChain.length) {
                            tryNextFallback();
                            return;
                        }
                        applyFallbackResponse(fallbackXhr);
                    };
                    fallbackXhr.onerror = function() {
                        if (step < fallbackChain.length) {
                            tryNextFallback();
                            return;
                        }
                        if (xhr.onerror) xhr.onerror();
                    };
                    fallbackXhr.send(...args);
                };

                xhr.addEventListener("load", function() {
                    if (!fallbackActive && xhr.status === 404) {
                        tryNextFallback();
                    }
                });
                xhr.addEventListener("error", function() {
                    if (!fallbackActive) {
                        tryNextFallback();
                    }
                });
            }
            return originalSend.apply(this, args);
        };
    }

    if (window.location.pathname.split("/").pop() == "docs.html") {
        checkDocsBetaUrl();
        bindDocsXHROpen();
    }
})();
