if (!self.define) {
    const e = e => {
            "require" !== e && (e += ".js");
            let s = Promise.resolve();
            return t[e] || (s = new Promise((async s => {
                if ("document" in self) {
                    const t = document.createElement("script");
                    t.src = e, document.head.appendChild(t), t.onload = s
                } else importScripts(e), s()
            }))), s.then((() => {
                if (!t[e]) throw new Error(`Module ${e} didn’t register its module`);
                return t[e]
            }))
        },
        s = (s, t) => {
            Promise.all(s.map(e)).then((e => t(1 === e.length ? e[0] : e)))
        },
        t = {
            require: Promise.resolve(s)
        };
    self.define = (s, r, i) => {
        t[s] || (t[s] = Promise.resolve().then((() => {
            let t = {};
            const u = {
                uri: location.origin + s.slice(1)
            };
            return Promise.all(r.map((s => {
                switch (s) {
                    case "exports":
                        return t;
                    case "module":
                        return u;
                    default:
                        return e(s)
                }
            }))).then((e => {
                const s = i(...e);
                return t.default || (t.default = s), t
            }))
        })))
    }
}
define("./swBase.js", ["./workbox-40a7fd92"], (function(e) {
    "use strict";
    var cacheNames = {
        precache: "p",
        prefix: "o",
        runtime: "runtime",
        suffix: "12.0"
    };

    function getCacheName(e, a) {
        return a = a || "1738934608313", [e, cacheNames.suffix + "." + a].join("-")
    }
    var currentCacheNames = {
        precache: [cacheNames.prefix, cacheNames.precache, cacheNames.suffix].join("-")
    };
    currentCacheNames.script = getCacheName("sc"), currentCacheNames.google_recaptcha = getCacheName("gore"), currentCacheNames.studio_script = getCacheName("stsc"), currentCacheNames.custom_script = getCacheName("cusc"), currentCacheNames.style = getCacheName("st"), currentCacheNames.studio_style = getCacheName("stst"), currentCacheNames.custom_style = getCacheName("cust"), currentCacheNames.studio_font_images = getCacheName("stfoim"), currentCacheNames.studio_font_images_client = getCacheName("stfoimcl"), currentCacheNames.images = getCacheName("im"), currentCacheNames.fonts = getCacheName("fo"), currentCacheNames.studio_fonts = getCacheName("stfo"), currentCacheNames.other_script_styles = getCacheName("otscst"), currentCacheNames.studio_html = getCacheName("stht"), currentCacheNames.a_style = getCacheName("ast"), currentCacheNames.a_script = getCacheName("asc"), currentCacheNames.intel_tel_input = getCacheName("intein"), currentCacheNames.a_fonts = getCacheName("afo"), currentCacheNames.thirdparty_script_styles = getCacheName("thscst"), self.addEventListener("activate", function(e) {
        var a = Object.values(currentCacheNames);
        e.waitUntil(caches.keys().then(e => Promise.all(e.map(function(e) {
            -1 === a.indexOf(e) && caches.delete(e)
        }))))
    });
    e.setCacheNameDetails(cacheNames), self.skipWaiting(), e.clientsClaim(), new URL(location).searchParams.get('cdn') != true && e.precacheAndRoute([{
        "revision": "c6776cb86014ad61d38a6eb67951779a",
        "url": "templates/images/loading.gif"
    }, {
        "revision": "73844b4106f7a8b03999c1d1ab394800",
        "url": "dist/templates/js/tp1.js"
    }, {
        "revision": "bb766039909760825637f6708e8d9b67",
        "url": "dist/templates/js/tp2.js"
    }, {
        "revision": "c5b0a50c5781ada7f94d22f9819ff150",
        "url": "dist/templates/js/script.js"
    }, {
        "revision": "eb4f61d68be8f6bb387c1c01d833219d",
        "url": "dist/templates/css/style1.css"
    }, {
        "revision": "8641eb55dcb3a28b6c8141606a5c2ee4",
        "url": "dist/templates/css/style2.css"
    }, {
        "revision": "681221215b69a9773a7a27f282028334",
        "url": "studio/app/browser/main-PBHXP54V.js"
    }, {
        "revision": "4670dd1d6244eae3fc5b98fe019271b7",
        "url": "studio/app/browser/polyfills-N6LQB2YD.js"
    }, {
        "revision": "495493f93914939ac6a503ac7bec4ba8",
        "url": "studio/app/browser/styles-AZ2Y3HKS.css"
    }, {
        "revision": "9ef8710607e509970cdd7735efc2844f",
        "url": "studio/Content/css/pdffonts.min.css"
    }] || [], {
        ignoreURLParametersMatching: [/.*/]
    }), e.cleanupOutdatedCaches(), e.registerRoute((({
        request: e,
        url: s
    }) => (s.pathname.includes("/dist/templates/js/") || s.pathname.includes("/plugins/")) && "script" === e.destination), new e.StaleWhileRevalidate({
        cacheName: currentCacheNames.script,
        plugins: []
    }), "GET"), e.registerRoute((({
        request: e,
        url: s
    }) => "https://www.google.com" === e.origin && s.pathname.includes("/recaptcha/") && "script" === e.destination), new e.StaleWhileRevalidate({
        cacheName: currentCacheNames.google_recaptcha,
        plugins: [new e.CacheableResponsePlugin({
            statuses: [0, 200]
        })]
    }), "GET"), e.registerRoute((({
        request: e,
        url: s
    }) => s.pathname.includes("/studio/") && "script" === e.destination), new e.StaleWhileRevalidate({
        cacheName: currentCacheNames.studio_script,
        plugins: []
    }), "GET"), e.registerRoute((({
        request: e,
        url: s
    }) => s.pathname.includes("/images/custom_js/") && "script" === e.destination), new e.StaleWhileRevalidate({
        cacheName: currentCacheNames.custom_script,
        plugins: []
    }), "GET"), e.registerRoute((({
        request: e,
        url: s
    }) => (s.pathname.includes("/themes/") || s.pathname.includes("/templates/css/feedback_stars.css") || s.pathname.includes("/images/corporate/")) && "style" === e.destination), new e.StaleWhileRevalidate({
        cacheName: currentCacheNames.style,
        plugins: []
    }), "GET"), e.registerRoute((({
        request: e,
        url: s
    }) => (s.pathname.includes("/studio/Theme/") || s.pathname.includes("/images/custom_css/studio/") || s.pathname.includes("/images/fontimages/")) && "style" === e.destination), new e.StaleWhileRevalidate({
        cacheName: currentCacheNames.studio_style,
        plugins: []
    }), "GET"), e.registerRoute((({
        request: e,
        url: s
    }) => s.pathname.includes("/images/custom_css/") && "style" === e.destination), new e.StaleWhileRevalidate({
        cacheName: currentCacheNames.custom_style,
        plugins: []
    }), "GET"), e.registerRoute((({
        request: e,
        url: s
    }) => s.pathname.includes("/studio/Content/fontimages/") && "image" === e.destination), new e.CacheFirst({
        cacheName: currentCacheNames.studio_font_images,
        plugins: []
    }), "GET"), e.registerRoute((({
        request: e,
        url: s
    }) => s.pathname.includes("/images/fontimages/") && "image" === e.destination || s.pathname.includes("/images/pdffonts/") && "font" === e.destination), new e.StaleWhileRevalidate({
        cacheName: currentCacheNames.studio_client_fonts,
        plugins: []
    }), "GET"), e.registerRoute((({
        request: e,
        url: s
    }) => (s.pathname.includes("/images/opt/") || s.pathname.includes("/images/websitelogos/") || s.pathname.includes("/images/product/") || s.pathname.includes("/images/flashgallary/large/") || s.pathname.includes("/images/products_gallery_images/") || s.pathname.includes("/images/product_icon/") || s.pathname.includes("/themes/") || s.pathname.includes("/images/common/")) && "image" === e.destination), new e.CacheFirst({
        cacheName: currentCacheNames.images,
        plugins: [new e.ExpirationPlugin({
            maxEntries: 200,
            maxAgeSeconds: 2505600,
            purgeOnQuotaError: !0
        })]
    }), "GET"), e.registerRoute((({
        request: e,
        url: s
    }) => "font" === e.destination && (s.pathname.includes("/themes/") || s.pathname.includes("/thirdparty/"))), new e.CacheFirst({
        cacheName: currentCacheNames.fonts,
        plugins: []
    }), "GET"), e.registerRoute((({
        request: e,
        url: s
    }) => "font" === e.destination && s.pathname.includes("/studio/")), new e.CacheFirst({
        cacheName: currentCacheNames.studio_fonts,
        plugins: []
    }), "GET"), e.registerRoute((({
        request: e,
        url: s
    }) => s.pathname.includes("/studio/") && s.pathname.replace(/[\#\?].*$/, "").endsWith(".html")), new e.CacheFirst({
        cacheName: currentCacheNames.studio_html,
        plugins: [new e.ExpirationPlugin({
            maxEntries: 200,
            maxAgeSeconds: 2592e3,
            purgeOnQuotaError: !0
        })]
    }), "GET"), e.registerRoute((({
        request: e,
        url: s
    }) => s.pathname.includes("/includes/js/") && "script" === e.destination), new e.CacheFirst({
        cacheName: currentCacheNames.a_script,
        plugins: []
    }), "GET"), e.registerRoute((({
        request: e,
        url: s
    }) => s.pathname.includes("/includes/css/") && "style" === e.destination), new e.CacheFirst({
        cacheName: currentCacheNames.a_style,
        plugins: []
    }), "GET"), e.registerRoute((({
        request: e,
        url: s
    }) => s.pathname.includes("/thirdparty/intel-tel-input/")), new e.CacheFirst({
        cacheName: currentCacheNames.intel_tel_input,
        plugins: []
    }), "GET"), e.registerRoute((({
        request: e,
        url: s
    }) => "font" === e.destination && s.pathname.includes("/includes/css/fonts/")), new e.CacheFirst({
        cacheName: currentCacheNames.a_fonts,
        plugins: []
    }), "GET"), e.registerRoute((({
        request: e,
        url: s
    }) => s.pathname.includes("/thirdparty/") && ("script" === e.destination || "style" === e.destination)), new e.CacheFirst({
        cacheName: currentCacheNames.thirdparty_script_styles,
        plugins: []
    }), "GET")
}));