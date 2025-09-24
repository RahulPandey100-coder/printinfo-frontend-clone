! function(e, t) {
    "object" == typeof exports && "undefined" != typeof module ? t(exports) : "function" == typeof define && define.amd ? define(["exports"], t) : t((e = "undefined" != typeof globalThis ? globalThis : e || self)["@algolia/autocomplete-js"] = {})
}(this, function(e) {
    "use strict";

    function n(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function q(t) {
        for (var e = 1; e < arguments.length; e++) {
            var r = null != arguments[e] ? arguments[e] : {};
            e % 2 ? n(Object(r), !0).forEach(function(e) {
                m(t, e, r[e])
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : n(Object(r)).forEach(function(e) {
                Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
            })
        }
        return t
    }

    function t(e) {
        return (t = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }

    function m(e, t, r) {
        return (t = "symbol" == typeof(n = function(e) {
            if ("object" != typeof e || null === e) return e;
            var t = e[Symbol.toPrimitive];
            if (void 0 === t) return String(e);
            e = t.call(e, "string");
            if ("object" != typeof e) return e;
            throw new TypeError("@@toPrimitive must return a primitive value.")
        }(t)) ? n : String(n)) in e ? Object.defineProperty(e, t, {
            value: r,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : e[t] = r, e;
        var n
    }

    function _() {
        return (_ = Object.assign ? Object.assign.bind() : function(e) {
            for (var t = 1; t < arguments.length; t++) {
                var r, n = arguments[t];
                for (r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
            }
            return e
        }).apply(this, arguments)
    }

    function T(e, t) {
        if (null == e) return {};
        var r, n = function(e, t) {
            if (null == e) return {};
            for (var r, n = {}, o = Object.keys(e), i = 0; i < o.length; i++) r = o[i], 0 <= t.indexOf(r) || (n[r] = e[r]);
            return n
        }(e, t);
        if (Object.getOwnPropertySymbols)
            for (var o = Object.getOwnPropertySymbols(e), i = 0; i < o.length; i++) r = o[i], 0 <= t.indexOf(r) || Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
        return n
    }

    function d(e) {
        return function(e) {
            if (Array.isArray(e)) return i(e)
        }(e) || function() {
            if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
        }() || o(e) || function() {
            throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
        }()
    }

    function o(e, t) {
        if (e) {
            if ("string" == typeof e) return i(e, t);
            var r = Object.prototype.toString.call(e).slice(8, -1);
            return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? i(e, t) : void 0
        }
    }

    function i(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
        return n
    }

    function S(e) {
        return {
            current: e
        }
    }

    function P(n, o) {
        var i = void 0;
        return function() {
            for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
            i && clearTimeout(i), i = setTimeout(function() {
                return n.apply(void 0, t)
            }, o)
        }
    }

    function j(e) {
        return e.reduce(function(e, t) {
            return e.concat(t)
        }, [])
    }
    var r = 0;

    function N() {
        return "autocomplete-".concat(r++)
    }

    function u(e, t) {
        return t.reduce(function(e, t) {
            return e && e[t]
        }, e)
    }

    function w(e) {
        return 0 === e.collections.length ? 0 : e.collections.reduce(function(e, t) {
            return e + t.items.length
        }, 0)
    }

    function y(e) {
        return e !== Object(e)
    }
    var v = function() {},
        a = "1.17.4",
        c = [{
            segment: "autocomplete-core",
            version: a
        }];

    function b(e) {
        var t = e.item,
            e = e.items,
            e = void 0 === e ? [] : e;
        return {
            index: t.__autocomplete_indexName,
            items: [t],
            positions: [1 + e.findIndex(function(e) {
                return e.objectID === t.objectID
            })],
            queryID: t.__autocomplete_queryID,
            algoliaSource: ["autocomplete"]
        }
    }

    function l(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
        return n
    }
    var s = ["items"],
        f = ["items"];

    function p(e) {
        return (p = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }

    function h(e) {
        return function(e) {
            if (Array.isArray(e)) return g(e)
        }(e) || function() {
            if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
        }() || function(e) {
            if (e) {
                if ("string" == typeof e) return g(e, void 0);
                var t = Object.prototype.toString.call(e).slice(8, -1);
                return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? g(e, void 0) : void 0
            }
        }(e) || function() {
            throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
        }()
    }

    function g(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
        return n
    }

    function O(e, t) {
        if (null == e) return {};
        var r, n = function(e, t) {
            if (null == e) return {};
            for (var r, n = {}, o = Object.keys(e), i = 0; i < o.length; i++) r = o[i], 0 <= t.indexOf(r) || (n[r] = e[r]);
            return n
        }(e, t);
        if (Object.getOwnPropertySymbols)
            for (var o = Object.getOwnPropertySymbols(e), i = 0; i < o.length; i++) r = o[i], 0 <= t.indexOf(r) || Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
        return n
    }

    function I(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function A(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? I(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], (r = function() {
                    var e = function(e) {
                        if ("object" !== p(e) || null === e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 === t) return String(e);
                        e = t.call(e, "string");
                        if ("object" !== p(e)) return e;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }(r);
                    return "symbol" === p(e) ? e : String(e)
                }()) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : I(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }

    function E(e) {
        return e.map(function(e) {
            var t = e.items,
                e = O(e, s);
            return A(A({}, e), {}, {
                objectIDs: (null == t ? void 0 : t.map(function(e) {
                    return e.objectID
                })) || e.objectIDs
            })
        })
    }

    function C(n) {
        var e, t, o = (e = (n.version || "").split(".").map(Number), t = 2, t = (e = function(e) {
            if (Array.isArray(e)) return e
        }(e) || function(e, t) {
            var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
            if (null != r) {
                var n, o, i, u, a = [],
                    c = !0,
                    l = !1;
                try {
                    if (i = (r = r.call(e)).next, 0 === t) {
                        if (Object(r) !== r) return;
                        c = !1
                    } else
                        for (; !(c = (n = i.call(r)).done) && (a.push(n.value), a.length !== t); c = !0);
                } catch (e) {
                    l = !0, o = e
                } finally {
                    try {
                        if (!c && null != r.return && (u = r.return(), Object(u) !== u)) return
                    } finally {
                        if (l) throw o
                    }
                }
                return a
            }
        }(e, t) || function(e, t) {
            if (e) {
                if ("string" == typeof e) return l(e, t);
                var r = Object.prototype.toString.call(e).slice(8, -1);
                return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? l(e, t) : void 0
            }
        }(e, t) || function() {
            throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
        }())[0], e = e[1], 3 <= t || 2 === t && 4 <= e || 1 === t && 10 <= e);

        function i(e, t, r) {
            o && void 0 !== r ? (r = {
                "X-Algolia-Application-Id": (r = r[0].__autocomplete_algoliaCredentials).appId,
                "X-Algolia-API-Key": r.apiKey
            }, n.apply(void 0, [e].concat(h(t), [{
                headers: r
            }]))) : n.apply(void 0, [e].concat(h(t)))
        }
        return {
            init: function(e, t) {
                n("init", {
                    appId: e,
                    apiKey: t
                })
            },
            setAuthenticatedUserToken: function(e) {
                n("setAuthenticatedUserToken", e)
            },
            setUserToken: function(e) {
                n("setUserToken", e)
            },
            clickedObjectIDsAfterSearch: function() {
                for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                0 < t.length && i("clickedObjectIDsAfterSearch", E(t), t[0].items)
            },
            clickedObjectIDs: function() {
                for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                0 < t.length && i("clickedObjectIDs", E(t), t[0].items)
            },
            clickedFilters: function() {
                for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                0 < t.length && n.apply(void 0, ["clickedFilters"].concat(t))
            },
            convertedObjectIDsAfterSearch: function() {
                for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                0 < t.length && i("convertedObjectIDsAfterSearch", E(t), t[0].items)
            },
            convertedObjectIDs: function() {
                for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                0 < t.length && i("convertedObjectIDs", E(t), t[0].items)
            },
            convertedFilters: function() {
                for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                0 < t.length && n.apply(void 0, ["convertedFilters"].concat(t))
            },
            viewedObjectIDs: function() {
                for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                0 < t.length && t.reduce(function(e, t) {
                    var r = t.items,
                        t = O(t, f);
                    return [].concat(h(e), h(function(e, t) {
                        for (var r = 1 < arguments.length && void 0 !== t ? t : 20, n = [], o = 0; o < e.objectIDs.length; o += r) n.push(A(A({}, e), {}, {
                            objectIDs: e.objectIDs.slice(o, o + r)
                        }));
                        return n
                    }(A(A({}, t), {}, {
                        objectIDs: (null == r ? void 0 : r.map(function(e) {
                            return e.objectID
                        })) || t.objectIDs
                    })).map(function(e) {
                        return {
                            items: r,
                            payload: e
                        }
                    })))
                }, []).forEach(function(e) {
                    var t = e.items;
                    return i("viewedObjectIDs", [e.payload], t)
                })
            },
            viewedFilters: function() {
                for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                0 < t.length && n.apply(void 0, ["viewedFilters"].concat(t))
            }
        }
    }

    function D(e) {
        return e.objectID && e.__autocomplete_indexName && e.__autocomplete_queryID
    }

    function k(e) {
        return (k = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }

    function x(e) {
        return function(e) {
            if (Array.isArray(e)) return R(e)
        }(e) || function() {
            if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
        }() || function(e) {
            if (e) {
                if ("string" == typeof e) return R(e, void 0);
                var t = Object.prototype.toString.call(e).slice(8, -1);
                return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? R(e, void 0) : void 0
            }
        }(e) || function() {
            throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
        }()
    }

    function R(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
        return n
    }

    function B(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function F(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? B(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], (r = function() {
                    var e = function(e) {
                        if ("object" !== k(e) || null === e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 === t) return String(e);
                        e = t.call(e, "string");
                        if ("object" !== k(e)) return e;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }(r);
                    return "symbol" === k(e) ? e : String(e)
                }()) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : B(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }
    var L = "2.15.0",
        U = "https://cdn.jsdelivr.net/npm/search-insights@".concat(L, "/dist/search-insights.min.js"),
        M = P(function(e) {
            var t, r = e.onItemsChange,
                n = e.items,
                o = e.insights,
                e = e.state;
            r({
                insights: o,
                insightsEvents: (t = {
                    items: n
                }.items.reduce(function(e, t) {
                    var r;
                    return e[t.__autocomplete_indexName] = (null !== (r = e[t.__autocomplete_indexName]) && void 0 !== r ? r : []).concat(t), e
                }, {}), Object.keys(t).map(function(e) {
                    return {
                        index: e,
                        items: t[e],
                        algoliaSource: ["autocomplete"]
                    }
                }).map(function(e) {
                    return F({
                        eventName: "Items Viewed"
                    }, e)
                })),
                state: e
            })
        }, 400);

    function H(e) {
        var n, o, t = F({
                onItemsChange: function(e) {
                    var t = e.insights,
                        r = e.insightsEvents,
                        n = e.state;
                    t.viewedObjectIDs.apply(t, x(r.map(function(e) {
                        return F(F({}, e), {}, {
                            algoliaSource: V(e.algoliaSource, n.context)
                        })
                    })))
                },
                onSelect: function(e) {
                    var t = e.insights,
                        r = e.insightsEvents,
                        n = e.state;
                    t.clickedObjectIDsAfterSearch.apply(t, x(r.map(function(e) {
                        return F(F({}, e), {}, {
                            algoliaSource: V(e.algoliaSource, n.context)
                        })
                    })))
                },
                onActive: v,
                __autocomplete_clickAnalytics: !0
            }, e),
            r = t.insightsClient,
            i = t.insightsInitParams,
            u = t.onItemsChange,
            a = t.onSelect,
            c = t.onActive,
            l = t.__autocomplete_clickAnalytics,
            s = r;
        if (r || "undefined" != typeof window && ("string" == typeof(o = (n = {
                window: window
            }.window).AlgoliaAnalyticsObject || "aa") && (s = n[o]), s || (n.AlgoliaAnalyticsObject = o, n[o] || (n[o] = function() {
                n[o].queue || (n[o].queue = []);
                for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                n[o].queue.push(t)
            }), n[o].version = L, s = n[o], function(e) {
                var t = "[Autocomplete]: Could not load search-insights.js. Please load it manually following https://alg.li/insights-autocomplete";
                try {
                    var r = e.document.createElement("script");
                    r.async = !0, r.src = U, r.onerror = function() {
                        console.error(t)
                    }, document.body.appendChild(r)
                } catch (e) {
                    console.error(t)
                }
            }(n))), !s) return {};
        i && s("init", F({
            partial: !0
        }, i));
        var f = C(s),
            p = S([]),
            m = P(function(e) {
                var t = e.state;
                t.isOpen && (e = t.collections.reduce(function(e, t) {
                    return [].concat(x(e), x(t.items))
                }, []).filter(D), function e(t, r) {
                    if (t === r) return 1;
                    if (y(t) || y(r) || "function" == typeof t || "function" == typeof r) return t === r;
                    if (Object.keys(t).length === Object.keys(r).length) {
                        for (var n = 0, o = Object.keys(t); n < o.length; n++) {
                            var i = o[n];
                            if (!(i in r)) return;
                            if (!e(t[i], r[i])) return
                        }
                        return 1
                    }
                }(p.current.map(function(e) {
                    return e.objectID
                }), e.map(function(e) {
                    return e.objectID
                })) || 0 < (p.current = e).length && M({
                    onItemsChange: u,
                    items: e,
                    insights: f,
                    state: t
                }))
            }, 0);
        return {
            name: "aa.algoliaInsightsPlugin",
            subscribe: function(e) {
                var t = e.setContext,
                    r = e.onSelect,
                    e = e.onActive,
                    n = !1;

                function o(e) {
                    t({
                        algoliaInsightsPlugin: {
                            __algoliaSearchParameters: F(F({}, l ? {
                                clickAnalytics: !0
                            } : {}), e ? {
                                userToken: "number" == typeof(e = e) ? e.toString() : e
                            } : {}),
                            insights: f
                        }
                    })
                }
                s("addAlgoliaAgent", "insights-plugin"), o(), s("onUserTokenChange", function(e) {
                    n || o(e)
                }), s("getUserToken", null, function(e, t) {
                    n || o(t)
                }), s("onAuthenticatedUserTokenChange", function(e) {
                    e ? (n = !0, o(e)) : (n = !1, s("getUserToken", null, function(e, t) {
                        return o(t)
                    }))
                }), s("getAuthenticatedUserToken", null, function(e, t) {
                    t && (n = !0, o(t))
                }), r(function(e) {
                    var t = e.item,
                        r = e.state,
                        n = e.event,
                        e = e.source;
                    D(t) && a({
                        state: r,
                        event: n,
                        insights: f,
                        item: t,
                        insightsEvents: [F({
                            eventName: "Item Selected"
                        }, b({
                            item: t,
                            items: e.getItems().filter(D)
                        }))]
                    })
                }), e(function(e) {
                    var t = e.item,
                        r = e.source,
                        n = e.state,
                        e = e.event;
                    D(t) && c({
                        state: n,
                        event: e,
                        insights: f,
                        item: t,
                        insightsEvents: [F({
                            eventName: "Item Active"
                        }, b({
                            item: t,
                            items: r.getItems().filter(D)
                        }))]
                    })
                })
            },
            onStateChange: function(e) {
                e = e.state;
                m({
                    state: e
                })
            },
            __autocomplete_pluginOptions: e
        }
    }

    function V(e, t) {
        var e = 0 < arguments.length && void 0 !== e ? e : [],
            t = 1 < arguments.length ? t : void 0;
        return [].concat(x(e), ["autocomplete-internal"], x(null !== (t = t.algoliaInsightsPlugin) && void 0 !== t && t.__automaticInsights ? ["autocomplete-automatic"] : []))
    }

    function W(e) {
        return function r(n, e) {
            var o = e;
            return {
                then: function(e, t) {
                    return r(n.then(Q(e, o, n), Q(t, o, n)), o)
                },
                catch: function(e) {
                    return r(n.catch(Q(e, o, n)), o)
                },
                finally: function(e) {
                    return e && o.onCancelList.push(e), r(n.finally(Q(e && function() {
                        return o.onCancelList = [], e()
                    }, o, n)), o)
                },
                cancel: function() {
                    o.isCanceled = !0;
                    var e = o.onCancelList;
                    o.onCancelList = [], e.forEach(function(e) {
                        e()
                    })
                },
                isCanceled: function() {
                    return !0 === o.isCanceled
                }
            }
        }(e, {
            isCanceled: !1,
            onCancelList: []
        })
    }

    function Q(t, r, e) {
        return t ? function(e) {
            return r.isCanceled ? e : t(e)
        } : e
    }

    function J(e, t, r, n) {
        if (!r) return null;
        if (e < 0 && (null === t || null !== n && 0 === t)) return r + e;
        e = (null === t ? -1 : t) + e;
        return e <= -1 || r <= e ? null === n ? null : 0 : e
    }

    function K(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function z(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? K(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], (r = function() {
                    var e = function(e) {
                        if ("object" !== $(e) || null === e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 === t) return String(e);
                        e = t.call(e, "string");
                        if ("object" !== $(e)) return e;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }(r);
                    return "symbol" === $(e) ? e : String(e)
                }()) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : K(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }

    function $(e) {
        return ($ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }

    function G(e) {
        var r, t = (n = (r = e).collections.map(function(e) {
            return e.items.length
        }).reduce(function(e, t, r) {
            t = (e[r - 1] || 0) + t;
            return e.push(t), e
        }, []).reduce(function(e, t) {
            return t <= r.activeItemId ? e + 1 : e
        }, 0), r.collections[n]);
        if (!t) return null;
        var n = t.items[function(e) {
                for (var t = e.state, r = e.collection, n = !1, o = 0, i = 0; !1 === n;) {
                    var u = t.collections[o];
                    if (u === r) {
                        n = !0;
                        break
                    }
                    i += u.items.length, o++
                }
                return t.activeItemId - i
            }({
                state: e,
                collection: t
            })],
            t = t.source;
        return {
            item: n,
            itemInputValue: t.getItemInputValue({
                item: n,
                state: e
            }),
            itemUrl: t.getItemUrl({
                item: n,
                state: e
            }),
            source: t
        }
    }

    function X(e, t, r) {
        return [e, null == r ? void 0 : r.sourceId, t].filter(Boolean).join("-").replace(/\s/g, "")
    }
    var Y = /((gt|sm)-|galaxy nexus)|samsung[- ]|samsungbrowser/i;

    function Z(e) {
        return e.nativeEvent || e
    }

    function ee(e) {
        return (ee = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }

    function te(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function re(n, o, i) {
        var e, u = o.initialState;
        return {
            getState: function() {
                return u
            },
            dispatch: function(e, t) {
                var r = function(o) {
                    for (var e = 1; e < arguments.length; e++) {
                        var i = null != arguments[e] ? arguments[e] : {};
                        e % 2 ? te(Object(i), !0).forEach(function(e) {
                            var t, r, n;
                            t = o, n = i[r = e], e = function(e) {
                                if ("object" !== ee(e) || null === e) return e;
                                var t = e[Symbol.toPrimitive];
                                if (void 0 === t) return String(e);
                                e = t.call(e, "string");
                                if ("object" !== ee(e)) return e;
                                throw new TypeError("@@toPrimitive must return a primitive value.")
                            }(r), (r = "symbol" === ee(e) ? e : String(e)) in t ? Object.defineProperty(t, r, {
                                value: n,
                                enumerable: !0,
                                configurable: !0,
                                writable: !0
                            }) : t[r] = n
                        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(o, Object.getOwnPropertyDescriptors(i)) : te(Object(i)).forEach(function(e) {
                            Object.defineProperty(o, e, Object.getOwnPropertyDescriptor(i, e))
                        })
                    }
                    return o
                }({}, u);
                u = n(u, {
                    type: e,
                    props: o,
                    payload: t
                }), i({
                    state: u,
                    prevState: r
                })
            },
            pendingRequests: (e = [], {
                add: function(t) {
                    return e.push(t), t.finally(function() {
                        e = e.filter(function(e) {
                            return e !== t
                        })
                    })
                },
                cancelAll: function() {
                    e.forEach(function(e) {
                        return e.cancel()
                    })
                },
                isEmpty: function() {
                    return 0 === e.length
                }
            })
        }
    }

    function ne(e) {
        return (ne = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }

    function oe(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function ie(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? oe(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], (r = function() {
                    var e = function(e) {
                        if ("object" !== ne(e) || null === e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 === t) return String(e);
                        e = t.call(e, "string");
                        if ("object" !== ne(e)) return e;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }(r);
                    return "symbol" === ne(e) ? e : String(e)
                }()) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : oe(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }

    function ue(e) {
        return (ue = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }

    function ae(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
        return n
    }

    function ce(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function le(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? ce(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], (r = function() {
                    var e = function(e) {
                        if ("object" !== ue(e) || null === e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 === t) return String(e);
                        e = t.call(e, "string");
                        if ("object" !== ue(e)) return e;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }(r);
                    return "symbol" === ue(e) ? e : String(e)
                }()) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : ce(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }

    function se(n, o) {
        var e, t = "undefined" != typeof window ? window : {},
            i = n.plugins || [];
        return le(le({
            debug: !1,
            openOnFocus: !1,
            enterKeyHint: void 0,
            ignoreCompositionEvents: !1,
            placeholder: "",
            autoFocus: !1,
            defaultActiveItemId: null,
            stallThreshold: 300,
            insights: void 0,
            environment: t,
            shouldPanelOpen: function(e) {
                return 0 < w(e.state)
            },
            reshape: function(e) {
                return e.sources
            }
        }, n), {}, {
            id: null !== (e = n.id) && void 0 !== e ? e : N(),
            plugins: i,
            initialState: le({
                activeItemId: null,
                query: "",
                completion: null,
                collections: [],
                isOpen: !1,
                status: "idle",
                context: {}
            }, n.initialState),
            onStateChange: function(r) {
                var e;
                null === (e = n.onStateChange) || void 0 === e || e.call(n, r), i.forEach(function(e) {
                    var t;
                    return null === (t = e.onStateChange) || void 0 === t ? void 0 : t.call(e, r)
                })
            },
            onSubmit: function(r) {
                var e;
                null === (e = n.onSubmit) || void 0 === e || e.call(n, r), i.forEach(function(e) {
                    var t;
                    return null === (t = e.onSubmit) || void 0 === t ? void 0 : t.call(e, r)
                })
            },
            onReset: function(r) {
                var e;
                null === (e = n.onReset) || void 0 === e || e.call(n, r), i.forEach(function(e) {
                    var t;
                    return null === (t = e.onReset) || void 0 === t ? void 0 : t.call(e, r)
                })
            },
            getSources: function(t) {
                return Promise.all([].concat(function(e) {
                    if (Array.isArray(e)) return ae(e)
                }(e = i.map(function(e) {
                    return e.getSources
                })) || function() {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }() || function(e) {
                    if (e) {
                        if ("string" == typeof e) return ae(e, void 0);
                        var t = Object.prototype.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? ae(e, void 0) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }(), [n.getSources]).filter(Boolean).map(function(e) {
                    return r = [], Promise.resolve(e(t)).then(function(e) {
                        return Promise.all(e.filter(function(e) {
                            return Boolean(e)
                        }).map(function(e) {
                            if (e.sourceId, r.includes(e.sourceId)) throw new Error("[Autocomplete] The `sourceId` ".concat(JSON.stringify(e.sourceId), " is not unique."));
                            r.push(e.sourceId);
                            var t = {
                                getItemInputValue: function(e) {
                                    return e.state.query
                                },
                                getItemUrl: function() {},
                                onSelect: function(e) {
                                    (0, e.setIsOpen)(!1)
                                },
                                onActive: v,
                                onResolve: v
                            };
                            Object.keys(t).forEach(function(e) {
                                t[e].__default = !0
                            });
                            e = z(z({}, t), e);
                            return Promise.resolve(e)
                        }))
                    });
                    var r
                })).then(j).then(function(e) {
                    return e.map(function(e) {
                        return le(le({}, e), {}, {
                            onSelect: function(r) {
                                e.onSelect(r), o.forEach(function(e) {
                                    var t;
                                    return null === (t = e.onSelect) || void 0 === t ? void 0 : t.call(e, r)
                                })
                            },
                            onActive: function(r) {
                                e.onActive(r), o.forEach(function(e) {
                                    var t;
                                    return null === (t = e.onActive) || void 0 === t ? void 0 : t.call(e, r)
                                })
                            },
                            onResolve: function(r) {
                                e.onResolve(r), o.forEach(function(e) {
                                    var t;
                                    return null === (t = e.onResolve) || void 0 === t ? void 0 : t.call(e, r)
                                })
                            }
                        })
                    })
                });
                var e
            },
            navigator: le({
                navigate: function(e) {
                    e = e.itemUrl;
                    t.location.assign(e)
                },
                navigateNewTab: function(e) {
                    e = e.itemUrl, e = t.open(e, "_blank", "noopener");
                    null == e || e.focus()
                },
                navigateNewWindow: function(e) {
                    e = e.itemUrl;
                    t.open(e, "_blank", "noopener")
                }
            }, n.navigator)
        })
    }

    function fe(e) {
        return (fe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }

    function pe(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function me(t) {
        for (var e = 1; e < arguments.length; e++) {
            var r = null != arguments[e] ? arguments[e] : {};
            e % 2 ? pe(Object(r), !0).forEach(function(e) {
                de(t, e, r[e])
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : pe(Object(r)).forEach(function(e) {
                Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
            })
        }
        return t
    }

    function de(e, t, r) {
        return n = function(e) {
            if ("object" !== fe(e) || null === e) return e;
            var t = e[Symbol.toPrimitive];
            if (void 0 === t) return String(e);
            e = t.call(e, "string");
            if ("object" !== fe(e)) return e;
            throw new TypeError("@@toPrimitive must return a primitive value.")
        }(t), (t = "symbol" === fe(n) ? n : String(n)) in e ? Object.defineProperty(e, t, {
            value: r,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : e[t] = r, e;
        var n
    }

    function ye(e) {
        return (ye = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }

    function ve(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function be(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? ve(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], (r = function() {
                    var e = function(e) {
                        if ("object" !== ye(e) || null === e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 === t) return String(e);
                        e = t.call(e, "string");
                        if ("object" !== ye(e)) return e;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }(r);
                    return "symbol" === ye(e) ? e : String(e)
                }()) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : ve(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }

    function he(e) {
        return function(e) {
            if (Array.isArray(e)) return ge(e)
        }(e) || function() {
            if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
        }() || function(e) {
            if (e) {
                if ("string" == typeof e) return ge(e, void 0);
                var t = Object.prototype.toString.call(e).slice(8, -1);
                return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? ge(e, void 0) : void 0
            }
        }(e) || function() {
            throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
        }()
    }

    function ge(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
        return n
    }

    function Oe(e) {
        return Boolean(e.execute)
    }

    function _e(e) {
        e = e.reduce(function(e, t) {
            if (!Oe(t)) return e.push(t), e;
            var r = t.searchClient,
                n = t.execute,
                o = t.requesterId,
                i = t.requests,
                u = e.find(function(e) {
                    return Oe(t) && Oe(e) && e.searchClient === r && Boolean(o) && e.requesterId === o
                });
            return u ? (u = u.items).push.apply(u, he(i)) : (i = {
                execute: n,
                requesterId: o,
                items: i,
                searchClient: r
            }, e.push(i)), e
        }, []).map(function(e) {
            if (!Oe(e)) return Promise.resolve(e);
            var t = e.execute,
                r = e.items;
            return t({
                searchClient: e.searchClient,
                requests: r
            })
        });
        return Promise.all(e).then(j)
    }

    function Se(e) {
        return (Se = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }
    var Pe = ["event", "nextState", "props", "query", "refresh", "store"];

    function je(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function we(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? je(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], (r = function() {
                    var e = function(e) {
                        if ("object" !== Se(e) || null === e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 === t) return String(e);
                        e = t.call(e, "string");
                        if ("object" !== Se(e)) return e;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }(r);
                    return "symbol" === Se(e) ? e : String(e)
                }()) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : je(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }
    var Ie, Ae, Ee, Ce = null,
        De = (Ae = Ie = -1, Ee = void 0, function(e) {
            var t = ++Ie;
            return Promise.resolve(e).then(function(e) {
                return Ee && t < Ae ? Ee : (Ae = t, Ee = e)
            })
        });

    function ke(e) {
        var o = e.event,
            t = e.nextState,
            i = void 0 === t ? {} : t,
            u = e.props,
            a = e.query,
            c = e.refresh,
            l = e.store,
            s = function(e, t) {
                if (null == e) return {};
                var r, n = function(e, t) {
                    if (null == e) return {};
                    for (var r, n = {}, o = Object.keys(e), i = 0; i < o.length; i++) r = o[i], 0 <= t.indexOf(r) || (n[r] = e[r]);
                    return n
                }(e, t);
                if (Object.getOwnPropertySymbols)
                    for (var o = Object.getOwnPropertySymbols(e), i = 0; i < o.length; i++) r = o[i], 0 <= t.indexOf(r) || Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
                return n
            }(e, Pe);
        Ce && u.environment.clearTimeout(Ce);
        var f = s.setCollections,
            p = s.setIsOpen,
            t = s.setQuery,
            e = s.setActiveItemId,
            m = s.setStatus,
            d = s.setContext;
        if (t(a), e(u.defaultActiveItemId), !a && !1 === u.openOnFocus) {
            var r = l.getState().collections.map(function(e) {
                return we(we({}, e), {}, {
                    items: []
                })
            });
            m("idle"), f(r), p(null !== (e = i.isOpen) && void 0 !== e ? e : u.shouldPanelOpen({
                state: l.getState()
            }));
            r = W(De(r).then(function() {
                return Promise.resolve()
            }));
            return l.pendingRequests.add(r)
        }
        m("loading"), Ce = u.environment.setTimeout(function() {
            m("stalled")
        }, u.stallThreshold);
        r = W(De(u.getSources(we({
            query: a,
            refresh: c,
            state: l.getState()
        }, s)).then(function(n) {
            return Promise.all(n.map(function(t) {
                return Promise.resolve(t.getItems(we({
                    query: a,
                    refresh: c,
                    state: l.getState()
                }, s))).then(function(e) {
                    return function(t, r, n) {
                        if (Boolean(null == t ? void 0 : t.execute)) {
                            var o = "algolia" === t.requesterId ? Object.assign.apply(Object, [{}].concat(he(Object.keys(n.context).map(function(e) {
                                return null === (e = n.context[e]) || void 0 === e ? void 0 : e.__algoliaSearchParameters
                            })))) : {};
                            return be(be({}, t), {}, {
                                requests: t.queries.map(function(e) {
                                    return {
                                        query: "algolia" === t.requesterId ? be(be({}, e), {}, {
                                            params: be(be({}, o), e.params)
                                        }) : e,
                                        sourceId: r,
                                        transformResponse: t.transformResponse
                                    }
                                })
                            })
                        }
                        return {
                            items: t,
                            sourceId: r
                        }
                    }(e, t.sourceId, l.getState())
                })
            })).then(_e).then(function(e) {
                var t, o, i, r = e.some(function(e) {
                    return e = e.items, !Array.isArray(e) && Boolean(null == e ? void 0 : e._automaticInsights)
                });
                return r && d({
                    algoliaInsightsPlugin: we(we({}, (null === (t = l.getState().context) || void 0 === t ? void 0 : t.algoliaInsightsPlugin) || {}), {}, {
                        __automaticInsights: r
                    })
                }), o = e, i = l, n.map(function(t) {
                    var e = o.filter(function(e) {
                            return e.sourceId === t.sourceId
                        }),
                        r = e.map(function(e) {
                            return e.items
                        }),
                        e = e[0].transformResponse,
                        n = e ? e({
                            results: n = r,
                            hits: n.map(function(e) {
                                return e.hits
                            }).filter(Boolean),
                            facetHits: n.map(function(e) {
                                return null === (e = e.facetHits) || void 0 === e ? void 0 : e.map(function(e) {
                                    return {
                                        label: e.value,
                                        count: e.count,
                                        _highlightResult: {
                                            label: {
                                                value: e.highlighted
                                            }
                                        }
                                    }
                                })
                            }).filter(Boolean)
                        }) : r;
                    return t.onResolve({
                        source: t,
                        results: r,
                        items: n,
                        state: i.getState()
                    }), n.every(Boolean), 'The `getItems` function from source "'.concat(t.sourceId, '" must return an array of items but returned ').concat(JSON.stringify(void 0), ".\n\nDid you forget to return items?\n\nSee: https://www.algolia.com/doc/ui-libraries/autocomplete/core-concepts/sources/#param-getitems"), {
                        source: t,
                        items: n
                    }
                })
            }).then(function(e) {
                return t = {
                    collections: e,
                    props: u,
                    state: l.getState()
                }, r = t.props, e = t.state, t = t.collections.reduce(function(e, t) {
                    return me(me({}, e), {}, de({}, t.source.sourceId, me(me({}, t.source), {}, {
                        getItems: function() {
                            return j(t.items)
                        }
                    })))
                }, {}), t = r.plugins.reduce(function(e, t) {
                    return t.reshape ? t.reshape(e) : e
                }, {
                    sourcesBySourceId: t,
                    state: e
                }).sourcesBySourceId, j(r.reshape({
                    sourcesBySourceId: t,
                    sources: Object.values(t),
                    state: e
                })).filter(Boolean).map(function(e) {
                    return {
                        source: e,
                        items: e.getItems()
                    }
                });
                var t, r
            })
        }))).then(function(e) {
            m("idle"), f(e);
            var t = u.shouldPanelOpen({
                state: l.getState()
            });
            p(null !== (r = i.isOpen) && void 0 !== r ? r : u.openOnFocus && !a && t || t);
            var r, n = G(l.getState());
            null !== l.getState().activeItemId && n && (e = n.item, r = n.itemInputValue, t = n.itemUrl, (n = n.source).onActive(we({
                event: o,
                item: e,
                itemInputValue: r,
                itemUrl: t,
                refresh: c,
                source: n,
                state: l.getState()
            }, s)))
        }).finally(function() {
            m("idle"), Ce && u.environment.clearTimeout(Ce)
        });
        return l.pendingRequests.add(r)
    }

    function xe(e) {
        return (xe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }
    var qe = ["event", "props", "refresh", "store"];

    function Te(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function Ne(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? Te(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], (r = function() {
                    var e = function(e) {
                        if ("object" !== xe(e) || null === e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 === t) return String(e);
                        e = t.call(e, "string");
                        if ("object" !== xe(e)) return e;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }(r);
                    return "symbol" === xe(e) ? e : String(e)
                }()) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : Te(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }

    function Re(e) {
        return (Re = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }
    var Be = ["props", "refresh", "store"],
        Fe = ["inputElement", "formElement", "panelElement"],
        Le = ["inputElement"],
        Ue = ["inputElement", "maxLength"],
        Me = ["source"],
        He = ["item", "source"];

    function Ve(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function We(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? Ve(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], (r = function() {
                    var e = function(e) {
                        if ("object" !== Re(e) || null === e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 === t) return String(e);
                        e = t.call(e, "string");
                        if ("object" !== Re(e)) return e;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }(r);
                    return "symbol" === Re(e) ? e : String(e)
                }()) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : Ve(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }

    function Qe(e, t) {
        if (null == e) return {};
        var r, n = function(e, t) {
            if (null == e) return {};
            for (var r, n = {}, o = Object.keys(e), i = 0; i < o.length; i++) r = o[i], 0 <= t.indexOf(r) || (n[r] = e[r]);
            return n
        }(e, t);
        if (Object.getOwnPropertySymbols)
            for (var o = Object.getOwnPropertySymbols(e), i = 0; i < o.length; i++) r = o[i], 0 <= t.indexOf(r) || Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
        return n
    }

    function Je(e) {
        var u = e.props,
            a = e.refresh,
            c = e.store,
            l = Qe(e, Be);
        return {
            getEnvironmentProps: function(e) {
                var t = e.inputElement,
                    n = e.formElement,
                    o = e.panelElement;

                function r(r) {
                    !c.getState().isOpen && c.pendingRequests.isEmpty() || r.target === t || !1 === [n, o].some(function(e) {
                        return e === (t = r.target) || e.contains(t);
                        var t
                    }) && (c.dispatch("blur", null), u.debug || c.pendingRequests.cancelAll())
                }
                return We({
                    onTouchStart: r,
                    onMouseDown: r,
                    onTouchMove: function(e) {
                        !1 !== c.getState().isOpen && t === u.environment.document.activeElement && e.target !== t && t.blur()
                    }
                }, Qe(e, Fe))
            },
            getRootProps: function(e) {
                return We({
                    role: "combobox",
                    "aria-expanded": c.getState().isOpen,
                    "aria-haspopup": "listbox",
                    "aria-owns": c.getState().isOpen ? c.getState().collections.map(function(e) {
                        e = e.source;
                        return X(u.id, "list", e)
                    }).join(" ") : void 0,
                    "aria-labelledby": X(u.id, "label")
                }, e)
            },
            getFormProps: function(t) {
                return t.inputElement, We({
                    action: "",
                    noValidate: !0,
                    role: "search",
                    onSubmit: function(e) {
                        e.preventDefault(), u.onSubmit(We({
                            event: e,
                            refresh: a,
                            state: c.getState()
                        }, l)), c.dispatch("submit", null), null === (e = t.inputElement) || void 0 === e || e.blur()
                    },
                    onReset: function(e) {
                        e.preventDefault(), u.onReset(We({
                            event: e,
                            refresh: a,
                            state: c.getState()
                        }, l)), c.dispatch("reset", null), null === (e = t.inputElement) || void 0 === e || e.focus()
                    }
                }, Qe(t, Le))
            },
            getLabelProps: function(e) {
                return We({
                    htmlFor: X(u.id, "input"),
                    id: X(u.id, "label")
                }, e)
            },
            getInputProps: function(t) {
                function r(e) {
                    (u.openOnFocus || Boolean(c.getState().query)) && ke(We({
                        event: e,
                        props: u,
                        query: c.getState().completion || c.getState().query,
                        refresh: a,
                        store: c
                    }, l)), c.dispatch("focus", null)
                }
                var e = t || {},
                    n = e.maxLength,
                    o = void 0 === n ? 512 : n,
                    i = Qe(e, Ue),
                    n = G(c.getState()),
                    e = (e = (null === (e = u.environment.navigator) || void 0 === e ? void 0 : e.userAgent) || "", Boolean(e && e.match(Y))),
                    e = u.enterKeyHint || (null != n && n.itemUrl && !e ? "go" : "search");
                return We({
                    "aria-autocomplete": "both",
                    "aria-activedescendant": c.getState().isOpen && null !== c.getState().activeItemId ? X(u.id, "item-".concat(c.getState().activeItemId), null == n ? void 0 : n.source) : void 0,
                    "aria-controls": c.getState().isOpen ? c.getState().collections.map(function(e) {
                        e = e.source;
                        return X(u.id, "list", e)
                    }).join(" ") : void 0,
                    "aria-labelledby": X(u.id, "label"),
                    value: c.getState().completion || c.getState().query,
                    id: X(u.id, "input"),
                    autoComplete: "off",
                    autoCorrect: "off",
                    autoCapitalize: "off",
                    enterKeyHint: e,
                    spellCheck: "false",
                    autoFocus: u.autoFocus,
                    placeholder: u.placeholder,
                    maxLength: o,
                    type: "search",
                    onChange: function(e) {
                        var t = e.currentTarget.value;
                        u.ignoreCompositionEvents && Z(e).isComposing ? l.setQuery(t) : ke(We({
                            event: e,
                            props: u,
                            query: t.slice(0, o),
                            refresh: a,
                            store: c
                        }, l))
                    },
                    onCompositionEnd: function(e) {
                        ke(We({
                            event: e,
                            props: u,
                            query: e.currentTarget.value.slice(0, o),
                            refresh: a,
                            store: c
                        }, l))
                    },
                    onKeyDown: function(e) {
                        Z(e).isComposing || function(e) {
                            var o = e.event,
                                t = e.props,
                                i = e.refresh,
                                u = e.store,
                                a = function(e, t) {
                                    if (null == e) return {};
                                    var r, n = function(e, t) {
                                        if (null == e) return {};
                                        for (var r, n = {}, o = Object.keys(e), i = 0; i < o.length; i++) r = o[i], 0 <= t.indexOf(r) || (n[r] = e[r]);
                                        return n
                                    }(e, t);
                                    if (Object.getOwnPropertySymbols)
                                        for (var o = Object.getOwnPropertySymbols(e), i = 0; i < o.length; i++) r = o[i], 0 <= t.indexOf(r) || Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
                                    return n
                                }(e, qe);
                            if ("ArrowUp" === o.key || "ArrowDown" === o.key) {
                                var r = function() {
                                        var e = G(u.getState()),
                                            e = t.environment.document.getElementById(X(t.id, "item-".concat(u.getState().activeItemId), null == e ? void 0 : e.source));
                                        e && (e.scrollIntoViewIfNeeded ? e.scrollIntoViewIfNeeded(!1) : e.scrollIntoView(!1))
                                    },
                                    n = function() {
                                        var e, t, r, n = G(u.getState());
                                        null !== u.getState().activeItemId && n && (e = n.item, t = n.itemInputValue, r = n.itemUrl, (n = n.source).onActive(Ne({
                                            event: o,
                                            item: e,
                                            itemInputValue: t,
                                            itemUrl: r,
                                            refresh: i,
                                            source: n,
                                            state: u.getState()
                                        }, a)))
                                    };
                                o.preventDefault(), !1 === u.getState().isOpen && (t.openOnFocus || Boolean(u.getState().query)) ? ke(Ne({
                                    event: o,
                                    props: t,
                                    query: u.getState().query,
                                    refresh: i,
                                    store: u
                                }, a)).then(function() {
                                    u.dispatch(o.key, {
                                        nextActiveItemId: t.defaultActiveItemId
                                    }), n(), setTimeout(r, 0)
                                }) : (u.dispatch(o.key, {}), n(), r())
                            } else if ("Escape" === o.key) o.preventDefault(), u.dispatch(o.key, null), u.pendingRequests.cancelAll();
                            else if ("Tab" === o.key) u.dispatch("blur", null), u.pendingRequests.cancelAll();
                            else if ("Enter" === o.key) {
                                if (null === u.getState().activeItemId || u.getState().collections.every(function(e) {
                                        return 0 === e.items.length
                                    })) return t.debug || u.pendingRequests.cancelAll();
                                o.preventDefault();
                                var e = G(u.getState()),
                                    c = e.item,
                                    l = e.itemInputValue,
                                    s = e.itemUrl,
                                    f = e.source;
                                if (o.metaKey || o.ctrlKey) void 0 !== s && (f.onSelect(Ne({
                                    event: o,
                                    item: c,
                                    itemInputValue: l,
                                    itemUrl: s,
                                    refresh: i,
                                    source: f,
                                    state: u.getState()
                                }, a)), t.navigator.navigateNewTab({
                                    itemUrl: s,
                                    item: c,
                                    state: u.getState()
                                }));
                                else if (o.shiftKey) void 0 !== s && (f.onSelect(Ne({
                                    event: o,
                                    item: c,
                                    itemInputValue: l,
                                    itemUrl: s,
                                    refresh: i,
                                    source: f,
                                    state: u.getState()
                                }, a)), t.navigator.navigateNewWindow({
                                    itemUrl: s,
                                    item: c,
                                    state: u.getState()
                                }));
                                else if (!o.altKey) {
                                    if (void 0 !== s) return f.onSelect(Ne({
                                        event: o,
                                        item: c,
                                        itemInputValue: l,
                                        itemUrl: s,
                                        refresh: i,
                                        source: f,
                                        state: u.getState()
                                    }, a)), t.navigator.navigate({
                                        itemUrl: s,
                                        item: c,
                                        state: u.getState()
                                    });
                                    ke(Ne({
                                        event: o,
                                        nextState: {
                                            isOpen: !1
                                        },
                                        props: t,
                                        query: l,
                                        refresh: i,
                                        store: u
                                    }, a)).then(function() {
                                        f.onSelect(Ne({
                                            event: o,
                                            item: c,
                                            itemInputValue: l,
                                            itemUrl: s,
                                            refresh: i,
                                            source: f,
                                            state: u.getState()
                                        }, a))
                                    })
                                }
                            }
                        }(We({
                            event: e,
                            props: u,
                            refresh: a,
                            store: c
                        }, l))
                    },
                    onFocus: r,
                    onBlur: v,
                    onClick: function(e) {
                        t.inputElement !== u.environment.document.activeElement || c.getState().isOpen || r(e)
                    }
                }, i)
            },
            getPanelProps: function(e) {
                return We({
                    onMouseDown: function(e) {
                        e.preventDefault()
                    },
                    onMouseLeave: function() {
                        c.dispatch("mouseleave", null)
                    }
                }, e)
            },
            getListProps: function(e) {
                var t = e || {},
                    e = t.source,
                    t = Qe(t, Me);
                return We({
                    role: "listbox",
                    "aria-labelledby": X(u.id, "label"),
                    id: X(u.id, "list", e)
                }, t)
            },
            getItemProps: function(e) {
                var i = e.item,
                    n = e.source,
                    e = Qe(e, He);
                return We({
                    id: X(u.id, "item-".concat(i.__autocomplete_id), n),
                    role: "option",
                    "aria-selected": c.getState().activeItemId === i.__autocomplete_id,
                    onMouseMove: function(e) {
                        var t, r, n, o;
                        i.__autocomplete_id !== c.getState().activeItemId && (c.dispatch("mousemove", i.__autocomplete_id), o = G(c.getState()), null !== c.getState().activeItemId && o && (t = o.item, r = o.itemInputValue, n = o.itemUrl, (o = o.source).onActive(We({
                            event: e,
                            item: t,
                            itemInputValue: r,
                            itemUrl: n,
                            refresh: a,
                            source: o,
                            state: c.getState()
                        }, l))))
                    },
                    onMouseDown: function(e) {
                        e.preventDefault()
                    },
                    onClick: function(e) {
                        var t = n.getItemInputValue({
                                item: i,
                                state: c.getState()
                            }),
                            r = n.getItemUrl({
                                item: i,
                                state: c.getState()
                            });
                        (r ? Promise.resolve() : ke(We({
                            event: e,
                            nextState: {
                                isOpen: !1
                            },
                            props: u,
                            query: t,
                            refresh: a,
                            store: c
                        }, l))).then(function() {
                            n.onSelect(We({
                                event: e,
                                item: i,
                                itemInputValue: t,
                                itemUrl: r,
                                refresh: a,
                                source: n,
                                state: c.getState()
                            }, l))
                        })
                    }
                }, e)
            }
        }
    }

    function Ke(e) {
        return (Ke = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }

    function ze(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function $e(e, t, r) {
        return n = function(e) {
            if ("object" !== Ke(e) || null === e) return e;
            var t = e[Symbol.toPrimitive];
            if (void 0 === t) return String(e);
            e = t.call(e, "string");
            if ("object" !== Ke(e)) return e;
            throw new TypeError("@@toPrimitive must return a primitive value.")
        }(t), (t = "symbol" === Ke(n) ? n : String(n)) in e ? Object.defineProperty(e, t, {
            value: r,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : e[t] = r, e;
        var n
    }

    function Ge(e) {
        var t = e.plugins,
            r = e.options,
            e = null === (e = ((null === (e = r.__autocomplete_metadata) || void 0 === e ? void 0 : e.userAgents) || [])[0]) || void 0 === e ? void 0 : e.segment,
            n = e ? $e({}, e, Object.keys((null === (n = r.__autocomplete_metadata) || void 0 === n ? void 0 : n.options) || {})) : {};
        return {
            plugins: t.map(function(e) {
                return {
                    name: e.name,
                    options: Object.keys(e.__autocomplete_pluginOptions || [])
                }
            }),
            options: function(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var r = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? ze(Object(r), !0).forEach(function(e) {
                        $e(t, e, r[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : ze(Object(r)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
                    })
                }
                return t
            }({
                "autocomplete-core": Object.keys(r)
            }, n),
            ua: c.concat((null === (r = r.__autocomplete_metadata) || void 0 === r ? void 0 : r.userAgents) || [])
        }
    }

    function Xe(e) {
        var e = e.state;
        return !1 !== e.isOpen && null !== e.activeItemId && (null === (e = G(e)) || void 0 === e ? void 0 : e.itemInputValue) || null
    }

    function Ye(e) {
        return (Ye = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }

    function Ze(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function et(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? Ze(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], (r = function() {
                    var e = function(e) {
                        if ("object" !== Ye(e) || null === e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 === t) return String(e);
                        e = t.call(e, "string");
                        if ("object" !== Ye(e)) return e;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }(r);
                    return "symbol" === Ye(e) ? e : String(e)
                }()) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : Ze(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }

    function tt(e, t) {
        switch (t.type) {
            case "setActiveItemId":
            case "mousemove":
                return et(et({}, e), {}, {
                    activeItemId: t.payload
                });
            case "setQuery":
                return et(et({}, e), {}, {
                    query: t.payload,
                    completion: null
                });
            case "setCollections":
                return et(et({}, e), {}, {
                    collections: t.payload
                });
            case "setIsOpen":
                return et(et({}, e), {}, {
                    isOpen: t.payload
                });
            case "setStatus":
                return et(et({}, e), {}, {
                    status: t.payload
                });
            case "setContext":
                return et(et({}, e), {}, {
                    context: et(et({}, e.context), t.payload)
                });
            case "ArrowDown":
                var r = et(et({}, e), {}, {
                    activeItemId: t.payload.hasOwnProperty("nextActiveItemId") ? t.payload.nextActiveItemId : J(1, e.activeItemId, w(e), t.props.defaultActiveItemId)
                });
                return et(et({}, r), {}, {
                    completion: Xe({
                        state: r
                    })
                });
            case "ArrowUp":
                r = et(et({}, e), {}, {
                    activeItemId: J(-1, e.activeItemId, w(e), t.props.defaultActiveItemId)
                });
                return et(et({}, r), {}, {
                    completion: Xe({
                        state: r
                    })
                });
            case "Escape":
                return e.isOpen ? et(et({}, e), {}, {
                    activeItemId: null,
                    isOpen: !1,
                    completion: null
                }) : et(et({}, e), {}, {
                    activeItemId: null,
                    query: "",
                    status: "idle",
                    collections: []
                });
            case "submit":
                return et(et({}, e), {}, {
                    activeItemId: null,
                    isOpen: !1,
                    status: "idle"
                });
            case "reset":
                return et(et({}, e), {}, {
                    activeItemId: !0 === t.props.openOnFocus ? t.props.defaultActiveItemId : null,
                    status: "idle",
                    completion: null,
                    query: ""
                });
            case "focus":
                return et(et({}, e), {}, {
                    activeItemId: t.props.defaultActiveItemId,
                    isOpen: (t.props.openOnFocus || Boolean(e.query)) && t.props.shouldPanelOpen({
                        state: e
                    })
                });
            case "blur":
                return t.props.debug ? e : et(et({}, e), {}, {
                    isOpen: !1,
                    activeItemId: null
                });
            case "mouseleave":
                return et(et({}, e), {}, {
                    activeItemId: t.props.defaultActiveItemId
                });
            default:
                return "The reducer action ".concat(JSON.stringify(t.type), " is not supported."), e
        }
    }

    function rt(e) {
        return (rt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }

    function nt(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function ot(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? nt(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], (r = function() {
                    var e = function(e) {
                        if ("object" !== rt(e) || null === e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 === t) return String(e);
                        e = t.call(e, "string");
                        if ("object" !== rt(e)) return e;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }(r);
                    return "symbol" === rt(e) ? e : String(e)
                }()) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : nt(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }
    var it = function(e, t, r, n) {
            t[0] = 0;
            for (var o = 1; o < t.length; o++) {
                var i = t[o++],
                    u = t[o] ? (t[0] |= i ? 1 : 2, r[t[o++]]) : t[++o];
                3 === i ? n[0] = u : 4 === i ? n[1] = Object.assign(n[1] || {}, u) : 5 === i ? (n[1] = n[1] || {})[t[++o]] = u : 6 === i ? n[1][t[++o]] += u + "" : i ? (i = e.apply(u, it(e, u, r, ["", null])), n.push(i), u[0] ? t[0] |= 2 : (t[o - 2] = 0, t[o] = i)) : n.push(u)
            }
            return n
        },
        ut = new Map;

    function at(e, t) {
        if ("string" != typeof t) return t;
        e = e.document.querySelector(t);
        return "The element ".concat(JSON.stringify(t), " is not in the document."), e
    }
    var ct = function(e) {
        return e && "object" === t(e) && "[object Object]" === Object.prototype.toString.call(e)
    };

    function lt(e, n) {
        return Object.entries(e).reduce(function(e, t) {
            var r, t = (r = 2, function(e) {
                    if (Array.isArray(e)) return e
                }(t = t) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, u, a = [],
                            c = !0,
                            l = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                c = !1
                            } else
                                for (; !(c = (n = i.call(r)).done) && (a.push(n.value), a.length !== t); c = !0);
                        } catch (e) {
                            l = !0, o = e
                        } finally {
                            try {
                                if (!c && null != r.return && (u = r.return(), Object(u) !== u)) return
                            } finally {
                                if (l) throw o
                            }
                        }
                        return a
                    }
                }(t, r) || o(t, r) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()),
                r = t[0],
                t = t[1];
            return n({
                key: r,
                value: t
            }) ? q(q({}, e), {}, m({}, r, t)) : e
        }, {})
    }
    var st = ["ontouchstart", "ontouchend", "ontouchmove", "ontouchcancel"];

    function ft(e) {
        this._listeners[e.type](e)
    }

    function pt(e, t, r) {
        var n, o, i, u, a, c = e[t];
        if ("style" === t)
            if ("string" == typeof r) e.style = r;
            else if (null === r) e.style = "";
        else
            for (t in r) c && r[t] === c[t] || (i = e.style, u = t, a = r[t], i[u] = null === a ? "" : "number" != typeof a ? a : a + "px");
        else "o" === t[0] && "n" === t[1] ? (n = t !== (t = t.replace(/Capture$/, "")), ((o = t.toLowerCase()) in e || st.includes(o)) && (t = o), t = t.slice(2), e._listeners || (e._listeners = {}), (e._listeners[t] = r) ? c || e.addEventListener(t, ft, n) : e.removeEventListener(t, ft, n)) : "list" !== t && "tagName" !== t && "form" !== t && "type" !== t && "size" !== t && "download" !== t && "href" !== t && t in e ? e[t] = null == r ? "" : r : "function" != typeof r && "dangerouslySetInnerHTML" !== t && (null == r || !1 === r && !/^ar/.test(t) ? e.removeAttribute(t) : e.setAttribute(t, r))
    }

    function mt(e) {
        switch (e) {
            case "onChange":
                return "onInput";
            case "onCompositionEnd":
                return "oncompositionend";
            default:
                return e
        }
    }

    function dt(e, t) {
        for (var r in t) pt(e, mt(r), t[r])
    }

    function yt(e, t) {
        for (var r in t) "o" === r[0] && "n" === r[1] || pt(e, mt(r), t[r])
    }
    var vt = ["children"];

    function bt(n) {
        return function(e, t) {
            var r = t.children,
                r = void 0 === r ? [] : r,
                t = T(t, vt),
                e = n.document.createElement(e);
            return dt(e, t), e.append.apply(e, d(r)), e
        }
    }

    function ht(e) {
        var t = e.environment;
        return (e = t.document.createElementNS("http://www.w3.org/2000/svg", "svg")).setAttribute("class", "aa-SubmitIcon"), e.setAttribute("viewBox", "0 0 24 24"), e.setAttribute("width", "20"), e.setAttribute("height", "20"), e.setAttribute("fill", "currentColor"), (t = t.document.createElementNS("http://www.w3.org/2000/svg", "path")).setAttribute("d", "M16.041 15.856c-0.034 0.026-0.067 0.055-0.099 0.087s-0.060 0.064-0.087 0.099c-1.258 1.213-2.969 1.958-4.855 1.958-1.933 0-3.682-0.782-4.95-2.050s-2.050-3.017-2.050-4.95 0.782-3.682 2.050-4.95 3.017-2.050 4.95-2.050 3.682 0.782 4.95 2.050 2.050 3.017 2.050 4.95c0 1.886-0.745 3.597-1.959 4.856zM21.707 20.293l-3.675-3.675c1.231-1.54 1.968-3.493 1.968-5.618 0-2.485-1.008-4.736-2.636-6.364s-3.879-2.636-6.364-2.636-4.736 1.008-6.364 2.636-2.636 3.879-2.636 6.364 1.008 4.736 2.636 6.364 3.879 2.636 6.364 2.636c2.125 0 4.078-0.737 5.618-1.968l3.675 3.675c0.391 0.391 1.024 0.391 1.414 0s0.391-1.024 0-1.414z"), e.appendChild(t), e
    }
    var gt = ["autocompleteScopeApi", "environment", "classNames", "getInputProps", "getInputPropsCore", "isDetached", "state"];
    var Ot, _t, St, Pt, jt, wt, It, At = {},
        Et = [],
        Ct = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;

    function Dt(e, t) {
        for (var r in t) e[r] = t[r];
        return e
    }

    function kt(e) {
        var t = e.parentNode;
        t && t.removeChild(e)
    }

    function xt(e, t, r) {
        var n, o, i, u = {};
        for (i in t) "key" == i ? n = t[i] : "ref" == i ? o = t[i] : u[i] = t[i];
        if (2 < arguments.length && (u.children = 3 < arguments.length ? Ot.call(arguments, 2) : r), "function" == typeof e && null != e.defaultProps)
            for (i in e.defaultProps) void 0 === u[i] && (u[i] = e.defaultProps[i]);
        return qt(e, u, n, o, null)
    }

    function qt(e, t, r, n, o) {
        n = {
            type: e,
            props: t,
            key: r,
            ref: n,
            __k: null,
            __: null,
            __b: 0,
            __e: null,
            __d: void 0,
            __c: null,
            __h: null,
            constructor: void 0,
            __v: null == o ? ++St : o
        };
        return null == o && null != _t.vnode && _t.vnode(n), n
    }

    function Tt(e) {
        return e.children
    }

    function Nt(e, t) {
        this.props = e, this.context = t
    }

    function Rt(e, t) {
        if (null == t) return e.__ ? Rt(e.__, e.__.__k.indexOf(e) + 1) : null;
        for (var r; t < e.__k.length; t++)
            if (null != (r = e.__k[t]) && null != r.__e) return r.__e;
        return "function" == typeof e.type ? Rt(e) : null
    }

    function Bt(e) {
        (!e.__d && (e.__d = !0) && Pt.push(e) && !Ft.__r++ || jt !== _t.debounceRendering) && ((jt = _t.debounceRendering) || wt)(Ft)
    }

    function Ft() {
        var e, t, r, n, o, i, u;
        for (Pt.sort(It); u = Pt.shift();) u.__d && (e = Pt.length, n = void 0, i = (o = (t = u).__v).__e, (u = t.__P) && (r = [], (n = Dt({}, o)).__v = o.__v + 1, Qt(u, o, n, t.__n, void 0 !== u.ownerSVGElement, null != o.__h ? [i] : null, r, null == i ? Rt(o) : i, o.__h), Jt(r, o), o.__e != i && function e(t) {
            var r, n;
            if (null != (t = t.__) && null != t.__c) {
                for (t.__e = t.__c.base = null, r = 0; r < t.__k.length; r++)
                    if (null != (n = t.__k[r]) && null != n.__e) {
                        t.__e = t.__c.base = n.__e;
                        break
                    }
                return e(t)
            }
        }(o)), Pt.length > e && Pt.sort(It));
        Ft.__r = 0
    }

    function Lt(e, t, r, n, o, i, u, a, c, l) {
        var s, f, p, m, d, y, v, b = n && n.__k || Et,
            h = b.length;
        for (r.__k = [], s = 0; s < t.length; s++)
            if (null != (m = r.__k[s] = null == (m = t[s]) || "boolean" == typeof m || "function" == typeof m ? null : "string" == typeof m || "number" == typeof m || "bigint" == typeof m ? qt(null, m, null, null, m) : Array.isArray(m) ? qt(Tt, {
                    children: m
                }, null, null, null) : 0 < m.__b ? qt(m.type, m.props, m.key, m.ref || null, m.__v) : m)) {
                if (m.__ = r, m.__b = r.__b + 1, null === (p = b[s]) || p && m.key == p.key && m.type === p.type) b[s] = void 0;
                else
                    for (f = 0; f < h; f++) {
                        if ((p = b[f]) && m.key == p.key && m.type === p.type) {
                            b[f] = void 0;
                            break
                        }
                        p = null
                    }
                Qt(e, m, p = p || At, o, i, u, a, c, l), d = m.__e, (f = m.ref) && p.ref != f && (v = v || [], p.ref && v.push(p.ref, null, m), v.push(f, m.__c || d, m)), null != d ? (null == y && (y = d), "function" == typeof m.type && m.__k === p.__k ? m.__d = c = function e(t, r, n) {
                    for (var o, i = t.__k, u = 0; i && u < i.length; u++)(o = i[u]) && (o.__ = t, r = "function" == typeof o.type ? e(o, r, n) : Ut(n, o, o, i, o.__e, r));
                    return r
                }(m, c, e) : c = Ut(e, m, p, b, d, c), "function" == typeof r.type && (r.__d = c)) : c && p.__e == c && c.parentNode != e && (c = Rt(p))
            }
        for (r.__e = y, s = h; s--;) null != b[s] && ("function" == typeof r.type && null != b[s].__e && b[s].__e == r.__d && (r.__d = function e(t) {
            var r, n, o;
            if (null == t.type || "string" == typeof t.type) return t.__e;
            if (t.__k)
                for (r = t.__k.length - 1; 0 <= r; r--)
                    if ((n = t.__k[r]) && (o = e(n))) return o;
            return null
        }(n).nextSibling), function e(t, r, n) {
            var o, i;
            if (_t.unmount && _t.unmount(t), (o = t.ref) && (o.current && o.current !== t.__e || Kt(o, null, r)), null != (o = t.__c)) {
                if (o.componentWillUnmount) try {
                    o.componentWillUnmount()
                } catch (t) {
                    _t.__e(t, r)
                }
                o.base = o.__P = null, t.__c = void 0
            }
            if (o = t.__k)
                for (i = 0; i < o.length; i++) o[i] && e(o[i], r, n || "function" != typeof t.type);
            n || null == t.__e || kt(t.__e), t.__ = t.__e = t.__d = void 0
        }(b[s], b[s]));
        if (v)
            for (s = 0; s < v.length; s++) Kt(v[s], v[++s], v[++s])
    }

    function Ut(e, t, r, n, o, i) {
        var u, a, c;
        if (void 0 !== t.__d) u = t.__d, t.__d = void 0;
        else if (null == r || o != i || null == o.parentNode) e: if (null == i || i.parentNode !== e) e.appendChild(o), u = null;
            else {
                for (a = i, c = 0;
                    (a = a.nextSibling) && c < n.length; c += 1)
                    if (a == o) break e;
                e.insertBefore(o, i), u = i
            }
        return void 0 !== u ? u : o.nextSibling
    }

    function Mt(e, t, r) {
        "-" === t[0] ? e.setProperty(t, null == r ? "" : r) : e[t] = null == r ? "" : "number" != typeof r || Ct.test(t) ? r : r + "px"
    }

    function Ht(e, t, r, n, o) {
        var i;
        e: if ("style" === t)
            if ("string" == typeof r) e.style.cssText = r;
            else {
                if ("string" == typeof n && (e.style.cssText = n = ""), n)
                    for (t in n) r && t in r || Mt(e.style, t, "");
                if (r)
                    for (t in r) n && r[t] === n[t] || Mt(e.style, t, r[t])
            }
        else if ("o" === t[0] && "n" === t[1]) i = t !== (t = t.replace(/Capture$/, "")), t = (t.toLowerCase() in e ? t.toLowerCase() : t).slice(2), e.l || (e.l = {}), e.l[t + i] = r, r ? n || e.addEventListener(t, i ? Wt : Vt, i) : e.removeEventListener(t, i ? Wt : Vt, i);
        else if ("dangerouslySetInnerHTML" !== t) {
            if (o) t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
            else if ("width" !== t && "height" !== t && "href" !== t && "list" !== t && "form" !== t && "tabIndex" !== t && "download" !== t && t in e) try {
                e[t] = null == r ? "" : r;
                break e
            } catch (e) {}
            "function" == typeof r || (null == r || !1 === r && "-" !== t[4] ? e.removeAttribute(t) : e.setAttribute(t, r))
        }
    }

    function Vt(e) {
        return this.l[e.type + !1](_t.event ? _t.event(e) : e)
    }

    function Wt(e) {
        return this.l[e.type + !0](_t.event ? _t.event(e) : e)
    }

    function Qt(e, t, r, n, o, i, u, a, c) {
        var l, s, f, p, m, d, y, v, b, h, g, O, _, S, P = t.type;
        if (void 0 === t.constructor) {
            null != r.__h && (c = r.__h, a = t.__e = r.__e, t.__h = null, i = [a]), (l = _t.__b) && l(t);
            try {
                e: if ("function" == typeof P) {
                    if (y = t.props, v = (l = P.contextType) && n[l.__c], b = l ? v ? v.props.value : l.__ : n, r.__c ? d = (s = t.__c = r.__c).__ = s.__E : ("prototype" in P && P.prototype.render ? t.__c = s = new P(y, b) : (t.__c = s = new Nt(y, b), s.constructor = P, s.render = zt), v && v.sub(s), s.props = y, s.state || (s.state = {}), s.context = b, s.__n = n, S = s.__d = !0, s.__h = [], s._sb = []), null == s.__s && (s.__s = s.state), null != P.getDerivedStateFromProps && (s.__s == s.state && (s.__s = Dt({}, s.__s)), Dt(s.__s, P.getDerivedStateFromProps(y, s.__s))), f = s.props, p = s.state, s.__v = t, S) null == P.getDerivedStateFromProps && null != s.componentWillMount && s.componentWillMount(), null != s.componentDidMount && s.__h.push(s.componentDidMount);
                    else {
                        if (null == P.getDerivedStateFromProps && y !== f && null != s.componentWillReceiveProps && s.componentWillReceiveProps(y, b), !s.__e && null != s.shouldComponentUpdate && !1 === s.shouldComponentUpdate(y, s.__s, b) || t.__v === r.__v) {
                            for (t.__v !== r.__v && (s.props = y, s.state = s.__s, s.__d = !1), s.__e = !1, t.__e = r.__e, t.__k = r.__k, t.__k.forEach(function(e) {
                                    e && (e.__ = t)
                                }), h = 0; h < s._sb.length; h++) s.__h.push(s._sb[h]);
                            s._sb = [], s.__h.length && u.push(s);
                            break e
                        }
                        null != s.componentWillUpdate && s.componentWillUpdate(y, s.__s, b), null != s.componentDidUpdate && s.__h.push(function() {
                            s.componentDidUpdate(f, p, m)
                        })
                    }
                    if (s.context = b, s.props = y, s.__P = e, g = _t.__r, O = 0, "prototype" in P && P.prototype.render) {
                        for (s.state = s.__s, s.__d = !1, g && g(t), l = s.render(s.props, s.state, s.context), _ = 0; _ < s._sb.length; _++) s.__h.push(s._sb[_]);
                        s._sb = []
                    } else
                        for (; s.__d = !1, g && g(t), l = s.render(s.props, s.state, s.context), s.state = s.__s, s.__d && ++O < 25;);
                    s.state = s.__s, null != s.getChildContext && (n = Dt(Dt({}, n), s.getChildContext())), S || null == s.getSnapshotBeforeUpdate || (m = s.getSnapshotBeforeUpdate(f, p)), S = null != l && l.type === Tt && null == l.key ? l.props.children : l, Lt(e, Array.isArray(S) ? S : [S], t, r, n, o, i, u, a, c), s.base = t.__e, t.__h = null, s.__h.length && u.push(s), d && (s.__E = s.__ = null), s.__e = !1
                } else null == i && t.__v === r.__v ? (t.__k = r.__k, t.__e = r.__e) : t.__e = function(e, t, r, n, o, i, u, a) {
                    var c, l, s, f = r.props,
                        p = t.props,
                        m = t.type,
                        d = 0;
                    if ("svg" === m && (o = !0), null != i)
                        for (; d < i.length; d++)
                            if ((c = i[d]) && "setAttribute" in c == !!m && (m ? c.localName === m : 3 === c.nodeType)) {
                                e = c, i[d] = null;
                                break
                            }
                    if (null == e) {
                        if (null === m) return document.createTextNode(p);
                        e = o ? document.createElementNS("http://www.w3.org/2000/svg", m) : document.createElement(m, p.is && p), i = null, a = !1
                    }
                    if (null === m) f === p || a && e.data === p || (e.data = p);
                    else {
                        if (i = i && Ot.call(e.childNodes), l = (f = r.props || At).dangerouslySetInnerHTML, s = p.dangerouslySetInnerHTML, !a) {
                            if (null != i)
                                for (f = {}, d = 0; d < e.attributes.length; d++) f[e.attributes[d].name] = e.attributes[d].value;
                            (s || l) && (s && (l && s.__html == l.__html || s.__html === e.innerHTML) || (e.innerHTML = s && s.__html || ""))
                        }
                        if (function(e, t, r, n, o) {
                                for (var i in r) "children" === i || "key" === i || i in t || Ht(e, i, null, r[i], n);
                                for (i in t) o && "function" != typeof t[i] || "children" === i || "key" === i || "value" === i || "checked" === i || r[i] === t[i] || Ht(e, i, t[i], r[i], n)
                            }(e, p, f, o, a), s) t.__k = [];
                        else if (d = t.props.children, Lt(e, Array.isArray(d) ? d : [d], t, r, n, o && "foreignObject" !== m, i, u, i ? i[0] : r.__k && Rt(r, 0), a), null != i)
                            for (d = i.length; d--;) null != i[d] && kt(i[d]);
                        a || ("value" in p && void 0 !== (d = p.value) && (d !== e.value || "progress" === m && !d || "option" === m && d !== f.value) && Ht(e, "value", d, f.value, !1), "checked" in p && void 0 !== (d = p.checked) && d !== e.checked && Ht(e, "checked", d, f.checked, !1))
                    }
                    return e
                }(r.__e, t, r, n, o, i, u, c);
                (l = _t.diffed) && l(t)
            }
            catch (e) {
                t.__v = null, !c && null == i || (t.__e = a, t.__h = !!c, i[i.indexOf(a)] = null), _t.__e(e, t, r)
            }
        }
    }

    function Jt(e, t) {
        _t.__c && _t.__c(t, e), e.some(function(t) {
            try {
                e = t.__h, t.__h = [], e.some(function(e) {
                    e.call(t)
                })
            } catch (e) {
                _t.__e(e, t.__v)
            }
        })
    }

    function Kt(e, t, r) {
        try {
            "function" == typeof e ? e(t) : e.current = t
        } catch (e) {
            _t.__e(e, r)
        }
    }

    function zt(e, t, r) {
        return this.constructor(e, r)
    }
    Ot = Et.slice, _t = {
        __e: function(e, t, r, n) {
            for (var o, i, u; t = t.__;)
                if ((o = t.__c) && !o.__) try {
                    if ((i = o.constructor) && null != i.getDerivedStateFromError && (o.setState(i.getDerivedStateFromError(e)), u = o.__d), null != o.componentDidCatch && (o.componentDidCatch(e, n || {}), u = o.__d), u) return o.__E = o
                } catch (t) {
                    e = t
                }
            throw e
        }
    }, St = 0, Nt.prototype.setState = function(e, t) {
        var r = null != this.__s && this.__s !== this.state ? this.__s : this.__s = Dt({}, this.state);
        "function" == typeof e && (e = e(Dt({}, r), this.props)), e && Dt(r, e), null != e && this.__v && (t && this._sb.push(t), Bt(this))
    }, Nt.prototype.forceUpdate = function(e) {
        this.__v && (this.__e = !0, e && this.__h.push(e), Bt(this))
    }, Nt.prototype.render = Tt, Pt = [], wt = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, It = function(e, t) {
        return e.__v.__b - t.__v.__b
    }, Ft.__r = 0;
    var $t = "__aa-highlight__",
        Gt = "__/aa-highlight__";

    function Xt(e) {
        var t = e.highlightedValue.split($t),
            e = t.shift(),
            r = function(e) {
                var r = 0 < arguments.length && void 0 !== e ? e : [];
                return {
                    get: function() {
                        return r
                    },
                    add: function(e) {
                        var t = r[r.length - 1];
                        (null == t ? void 0 : t.isHighlighted) === e.isHighlighted ? r[r.length - 1] = {
                            value: t.value + e.value,
                            isHighlighted: t.isHighlighted
                        } : r.push(e)
                    }
                }
            }(e ? [{
                value: e,
                isHighlighted: !1
            }] : []);
        return t.forEach(function(e) {
            e = e.split(Gt);
            r.add({
                value: e[0],
                isHighlighted: !0
            }), "" !== e[1] && r.add({
                value: e[1],
                isHighlighted: !1
            })
        }), r.get()
    }

    function Yt(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
        return n
    }

    function Zt(e) {
        var t, r = e.hit,
            n = e.attribute,
            e = Array.isArray(n) ? n : [n],
            n = u(r, ["_highlightResult"].concat(function(e) {
                if (Array.isArray(e)) return Yt(e)
            }(t = e) || function() {
                if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
            }() || function(e) {
                if (e) {
                    if ("string" == typeof e) return Yt(e, void 0);
                    var t = Object.prototype.toString.call(e).slice(8, -1);
                    return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Yt(e, void 0) : void 0
                }
            }(t) || function() {
                throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }(), ["value"]));
        return "string" != typeof n && (n = u(r, e) || ""), Xt({
            highlightedValue: n
        })
    }
    var er = {
            "&amp;": "&",
            "&lt;": "<",
            "&gt;": ">",
            "&quot;": '"',
            "&#39;": "'"
        },
        tr = new RegExp(/\w/i),
        rr = /&(amp|quot|lt|gt|#39);/g,
        nr = RegExp(rr.source);

    function or(e) {
        return (or = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }

    function ir(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function ur(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? ir(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], (r = function() {
                    var e = function(e) {
                        if ("object" !== or(e) || null === e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 === t) return String(e);
                        e = t.call(e, "string");
                        if ("object" !== or(e)) return e;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }(r);
                    return "symbol" === or(e) ? e : String(e)
                }()) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : ir(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }

    function ar(o) {
        return o.some(function(e) {
            return e.isHighlighted
        }) ? o.map(function(e, t) {
            return ur(ur({}, e), {}, {
                isHighlighted: (e = (r = o)[n = t], t = (null === (t = r[n + 1]) || void 0 === t ? void 0 : t.isHighlighted) || !0, n = (null === (r = r[n - 1]) || void 0 === r ? void 0 : r.isHighlighted) || !0, !(tr.test((r = e.value) && nr.test(r) ? r.replace(rr, function(e) {
                    return er[e]
                }) : r) || n !== t ? e.isHighlighted : n))
            });
            var r, n
        }) : o.map(function(e) {
            return ur(ur({}, e), {}, {
                isHighlighted: !1
            })
        })
    }

    function cr(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
        return n
    }

    function lr(e) {
        var t, r = e.hit,
            n = e.attribute,
            e = Array.isArray(n) ? n : [n],
            n = u(r, ["_snippetResult"].concat(function(e) {
                if (Array.isArray(e)) return cr(e)
            }(t = e) || function() {
                if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
            }() || function(e) {
                if (e) {
                    if ("string" == typeof e) return cr(e, void 0);
                    var t = Object.prototype.toString.call(e).slice(8, -1);
                    return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? cr(e, void 0) : void 0
                }
            }(t) || function() {
                throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }(), ["value"]));
        return "string" != typeof n && (n = u(r, e) || ""), Xt({
            highlightedValue: n
        })
    }

    function sr(e) {
        return (sr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }

    function fr(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function pr(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? fr(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], (r = function() {
                    var e = function(e) {
                        if ("object" !== sr(e) || null === e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 === t) return String(e);
                        e = t.call(e, "string");
                        if ("object" !== sr(e)) return e;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }(r);
                    return "symbol" === sr(e) ? e : String(e)
                }()) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : fr(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }

    function mr(e) {
        return (mr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }
    var dr = ["params"];

    function yr(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function vr(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? yr(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], (r = function() {
                    var e = function(e) {
                        if ("object" !== mr(e) || null === e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 === t) return String(e);
                        e = t.call(e, "string");
                        if ("object" !== mr(e)) return e;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }(r);
                    return "symbol" === mr(e) ? e : String(e)
                }()) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : yr(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }

    function br(e) {
        return function(e) {
            if (Array.isArray(e)) return hr(e)
        }(e) || function() {
            if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
        }() || function(e) {
            if (e) {
                if ("string" == typeof e) return hr(e, void 0);
                var t = Object.prototype.toString.call(e).slice(8, -1);
                return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? hr(e, void 0) : void 0
            }
        }(e) || function() {
            throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
        }()
    }

    function hr(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
        return n
    }

    function gr(e, t) {
        var r = e.children;
        (0, e.render)(r, t)
    }
    var Or = ["classNames", "container", "getEnvironmentProps", "getFormProps", "getInputProps", "getItemProps", "getLabelProps", "getListProps", "getPanelProps", "getRootProps", "panelContainer", "panelPlacement", "render", "renderNoResults", "renderer", "detachedMediaQuery", "components", "translations"],
        _r = {
            clearButton: "aa-ClearButton",
            detachedCancelButton: "aa-DetachedCancelButton",
            detachedContainer: "aa-DetachedContainer",
            detachedFormContainer: "aa-DetachedFormContainer",
            detachedOverlay: "aa-DetachedOverlay",
            detachedSearchButton: "aa-DetachedSearchButton",
            detachedSearchButtonIcon: "aa-DetachedSearchButtonIcon",
            detachedSearchButtonPlaceholder: "aa-DetachedSearchButtonPlaceholder",
            detachedSearchButtonQuery: "aa-DetachedSearchButtonQuery",
            form: "aa-Form",
            input: "aa-Input",
            inputWrapper: "aa-InputWrapper",
            inputWrapperPrefix: "aa-InputWrapperPrefix",
            inputWrapperSuffix: "aa-InputWrapperSuffix",
            item: "aa-Item",
            label: "aa-Label",
            list: "aa-List",
            loadingIndicator: "aa-LoadingIndicator",
            panel: "aa-Panel",
            panelLayout: "aa-PanelLayout aa-Panel--scrollable",
            root: "aa-Autocomplete",
            source: "aa-Source",
            sourceFooter: "aa-SourceFooter",
            sourceHeader: "aa-SourceHeader",
            sourceNoResults: "aa-SourceNoResults",
            submitButton: "aa-SubmitButton"
        },
        Sr = {
            createElement: xt,
            Fragment: Tt,
            render: function(e, t, r) {
                var n, o, i;
                _t.__ && _t.__(e, t), o = (n = "function" == typeof r) ? null : r && r.__k || t.__k, i = [], Qt(t, e = (!n && r || t).__k = xt(Tt, null, [e]), o || At, At, void 0 !== t.ownerSVGElement, !n && r ? [r] : !o && t.firstChild ? Ot.call(t.childNodes) : null, i, !n && r ? r : o ? o.__e : t.firstChild, n), Jt(i, e)
            }
        };
    var Pr = [{
            segment: "autocomplete-js",
            version: a
        }],
        jr = ["components"],
        wr = function(t) {
            return function(e) {
                return pr(pr({
                    requesterId: "algolia",
                    execute: Ir
                }, t), e)
            }
        };

    function Ir(r) {
        return function(e) {
            var r = e.searchClient,
                n = e.queries,
                t = e.userAgents,
                o = void 0 === t ? [] : t;
            "function" == typeof r.addAlgoliaAgent && [].concat(br(c), br(o)).forEach(function(e) {
                var t = e.segment,
                    e = e.version;
                r.addAlgoliaAgent(t, e)
            });
            var i, i = (i = r.transporter || {}, e = i.queryParameters || i.baseQueryParameters || {}, {
                    appId: (t = i.headers || i.baseHeaders || {})[o = "x-algolia-application-id"] || e[o],
                    apiKey: t[i = "x-algolia-api-key"] || e[i]
                }),
                u = i.appId,
                a = i.apiKey;
            return r.search(n.map(function(e) {
                var t = e.params;
                return vr(vr({}, function(e, t) {
                    if (null == e) return {};
                    var r, n = function(e, t) {
                        if (null == e) return {};
                        for (var r, n = {}, o = Object.keys(e), i = 0; i < o.length; i++) r = o[i], 0 <= t.indexOf(r) || (n[r] = e[r]);
                        return n
                    }(e, t);
                    if (Object.getOwnPropertySymbols)
                        for (var o = Object.getOwnPropertySymbols(e), i = 0; i < o.length; i++) r = o[i], 0 <= t.indexOf(r) || Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
                    return n
                }(e, dr)), {}, {
                    params: vr({
                        hitsPerPage: 5,
                        highlightPreTag: $t,
                        highlightPostTag: Gt
                    }, t)
                })
            })).then(function(e) {
                return e.results.map(function(t, r) {
                    var e;
                    return vr(vr({}, t), {}, {
                        hits: null === (e = t.hits) || void 0 === e ? void 0 : e.map(function(e) {
                            return vr(vr({}, e), {}, {
                                __autocomplete_indexName: t.index || n[r].indexName,
                                __autocomplete_queryID: t.queryID,
                                __autocomplete_algoliaCredentials: {
                                    appId: u,
                                    apiKey: a
                                }
                            })
                        })
                    })
                })
            })
        }(q(q({}, {
            searchClient: r.searchClient,
            queries: r.requests.map(function(e) {
                return e.query
            })
        }), {}, {
            userAgents: Pr
        })).then(function(e) {
            return e.map(function(e, t) {
                t = r.requests[t];
                return {
                    items: e,
                    sourceId: t.sourceId,
                    transformResponse: t.transformResponse
                }
            })
        })
    }
    a = wr({
        transformResponse: function(e) {
            return e.hits
        }
    });
    e.autocomplete = function(y) {
        var r, t, n, e = (t = [], n = [], {
                runEffect: l,
                cleanupEffects: function() {
                    var e = n;
                    n = [], e.forEach(function(e) {
                        e()
                    })
                },
                runEffects: function() {
                    var e = t;
                    t = [], e.forEach(function(e) {
                        l(e)
                    })
                }
            }),
            o = e.runEffect,
            i = e.cleanupEffects,
            u = e.runEffects,
            a = {
                reactive: function(e) {
                    var t = e(),
                        t = {
                            _fn: e,
                            _ref: {
                                current: t
                            },
                            get value() {
                                return this._ref.current
                            },
                            set value(e) {
                                this._ref.current = e
                            }
                        };
                    return r.push(t), t
                },
                runReactives: function() {
                    r.forEach(function(e) {
                        e._ref.current = e._fn()
                    })
                }
            },
            e = a.reactive,
            c = a.runReactives,
            v = S(!(r = [])),
            b = S(y),
            h = S(void 0),
            I = e(function() {
                return function(e) {
                    var t = e.classNames,
                        r = e.container,
                        n = e.getEnvironmentProps,
                        o = e.getFormProps,
                        i = e.getInputProps,
                        u = e.getItemProps,
                        a = e.getLabelProps,
                        c = e.getListProps,
                        l = e.getPanelProps,
                        s = e.getRootProps,
                        f = e.panelContainer,
                        p = e.panelPlacement,
                        m = e.render,
                        d = e.renderNoResults,
                        y = e.renderer,
                        v = e.detachedMediaQuery,
                        b = e.components,
                        h = e.translations,
                        g = T(e, Or),
                        O = "undefined" != typeof window ? window : {},
                        e = at(O, r);
                    e.tagName;
                    var _, S, P, j, w, I, A, E, r = q(q({}, Sr), y),
                        y = {
                            Highlight: (A = (y = r).createElement, E = y.Fragment, x.__autocomplete_componentName = "Highlight", x),
                            ReverseHighlight: (w = (y = r).createElement, I = y.Fragment, k.__autocomplete_componentName = "ReverseHighlight", k),
                            ReverseSnippet: (P = (y = r).createElement, j = y.Fragment, D.__autocomplete_componentName = "ReverseSnippet", D),
                            Snippet: (_ = (y = r).createElement, S = y.Fragment, C.__autocomplete_componentName = "Snippet", C)
                        };

                    function C(e) {
                        var t = e.hit,
                            r = e.attribute,
                            e = e.tagName,
                            n = void 0 === e ? "mark" : e;
                        return _(S, {}, lr({
                            hit: t,
                            attribute: r
                        }).map(function(e, t) {
                            return e.isHighlighted ? _(n, {
                                key: t
                            }, e.value) : e.value
                        }))
                    }

                    function D(e) {
                        var t = e.hit,
                            r = e.attribute,
                            e = e.tagName,
                            n = void 0 === e ? "mark" : e;
                        return P(j, {}, ar(lr({
                            hit: t,
                            attribute: r
                        })).map(function(e, t) {
                            return e.isHighlighted ? P(n, {
                                key: t
                            }, e.value) : e.value
                        }))
                    }

                    function k(e) {
                        var t = e.hit,
                            r = e.attribute,
                            e = e.tagName,
                            n = void 0 === e ? "mark" : e;
                        return w(I, {}, ar(Zt({
                            hit: t,
                            attribute: r
                        })).map(function(e, t) {
                            return e.isHighlighted ? w(n, {
                                key: t
                            }, e.value) : e.value
                        }))
                    }

                    function x(e) {
                        var t = e.hit,
                            r = e.attribute,
                            e = e.tagName,
                            n = void 0 === e ? "mark" : e;
                        return A(E, {}, Zt({
                            hit: t,
                            attribute: r
                        }).map(function(e, t) {
                            return e.isHighlighted ? A(n, {
                                key: t
                            }, e.value) : e.value
                        }))
                    }
                    return {
                        renderer: {
                            classNames: function() {
                                for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                                return t.reduce(function(n, o) {
                                    return Object.keys(o).forEach(function(e) {
                                        var t = n[e],
                                            r = o[e];
                                        t !== r && (n[e] = [t, r].filter(Boolean).join(" "))
                                    }), n
                                }, {})
                            }(_r, null != t ? t : {}),
                            container: e,
                            getEnvironmentProps: null != n ? n : function(e) {
                                return e.props
                            },
                            getFormProps: null != o ? o : function(e) {
                                return e.props
                            },
                            getInputProps: null != i ? i : function(e) {
                                return e.props
                            },
                            getItemProps: null != u ? u : function(e) {
                                return e.props
                            },
                            getLabelProps: null != a ? a : function(e) {
                                return e.props
                            },
                            getListProps: null != c ? c : function(e) {
                                return e.props
                            },
                            getPanelProps: null != l ? l : function(e) {
                                return e.props
                            },
                            getRootProps: null != s ? s : function(e) {
                                return e.props
                            },
                            panelContainer: f ? at(O, f) : O.document.body,
                            panelPlacement: null != p ? p : "input-wrapper-width",
                            render: null != m ? m : gr,
                            renderNoResults: d,
                            renderer: r,
                            detachedMediaQuery: null != v ? v : getComputedStyle(O.document.documentElement).getPropertyValue("--aa-detached-media-query"),
                            components: q(q({}, y), b),
                            translations: q(q({}, {
                                clearButtonTitle: "Clear",
                                detachedCancelButtonText: "Cancel",
                                detachedSearchButtonTitle: "Search",
                                submitButtonTitle: "Submit"
                            }), h)
                        },
                        core: q(q({}, g), {}, {
                            id: null !== (g = g.id) && void 0 !== g ? g : N(),
                            environment: O
                        })
                    }
                }(b.current)
            }),
            A = e(function() {
                return I.value.core.environment.matchMedia(I.value.renderer.detachedMediaQuery).matches
            }),
            E = e(function() {
                return e = q(q({}, I.value.core), {}, {
                    onStateChange: function(e) {
                        var t, r;
                        v.current = e.state.collections.some(function(e) {
                            return e.source.templates.noResults
                        }), null === (t = h.current) || void 0 === t || t.call(h, e), null === (t = (r = I.value.core).onStateChange) || void 0 === t || t.call(r, e)
                    },
                    shouldPanelOpen: b.current.shouldPanelOpen || function(e) {
                        var t = e.state;
                        if (A.value) return !0;
                        e = 0 < w(t);
                        if (!I.value.core.openOnFocus && !t.query) return e;
                        t = Boolean(v.current || I.value.renderer.renderNoResults);
                        return !e && t || e
                    },
                    __autocomplete_metadata: {
                        userAgents: Pr,
                        options: y
                    }
                }), f = se(e, s = []), p = re(tt, f, function(e) {
                    var t, r, n = e.prevState,
                        e = e.state;
                    f.onStateChange(ot({
                        prevState: n,
                        state: e,
                        refresh: o,
                        navigator: f.navigator
                    }, m)), !u() && null !== (t = e.context) && void 0 !== t && null !== (r = t.algoliaInsightsPlugin) && void 0 !== r && r.__automaticInsights && !1 !== f.insights && (r = H({
                        __autocomplete_clickAnalytics: !1
                    }), f.plugins.push(r), i([r]))
                }), r = {
                    store: p
                }.store, m = {
                    setActiveItemId: function(e) {
                        r.dispatch("setActiveItemId", e)
                    },
                    setQuery: function(e) {
                        r.dispatch("setQuery", e)
                    },
                    setCollections: function(e) {
                        var t = 0,
                            e = e.map(function(e) {
                                return ie(ie({}, e), {}, {
                                    items: j(e.items).map(function(e) {
                                        return ie(ie({}, e), {}, {
                                            __autocomplete_id: t++
                                        })
                                    })
                                })
                            });
                        r.dispatch("setCollections", e)
                    },
                    setIsOpen: function(e) {
                        r.dispatch("setIsOpen", e)
                    },
                    setStatus: function(e) {
                        r.dispatch("setStatus", e)
                    },
                    setContext: function(e) {
                        r.dispatch("setContext", e)
                    }
                }, d = Je(ot({
                    props: f,
                    refresh: o,
                    store: p,
                    navigator: f.navigator
                }, m)), f.insights && !u() && (t = "boolean" == typeof f.insights ? {} : f.insights, f.plugins.push(H(t))), i(f.plugins), t = {
                    metadata: Ge({
                        plugins: f.plugins,
                        options: e
                    }),
                    environment: f.environment
                }, l = t.metadata, null !== (t = (e = t.environment).navigator) && void 0 !== t && null !== (n = t.userAgent) && void 0 !== n && n.includes("Algolia Crawler") && (a = e.document.createElement("meta"), c = e.document.querySelector("head"), a.name = "algolia:metadata", setTimeout(function() {
                    a.content = JSON.stringify(l), c.appendChild(a)
                }, 0)), ot(ot({
                    refresh: o,
                    navigator: f.navigator
                }, d), m);

                function o() {
                    return ke(ot({
                        event: new Event("input"),
                        nextState: {
                            isOpen: p.getState().isOpen
                        },
                        props: f,
                        navigator: f.navigator,
                        query: p.getState().query,
                        refresh: o,
                        store: p
                    }, m))
                }

                function i(e) {
                    e.forEach(function(e) {
                        var t;
                        return null === (t = e.subscribe) || void 0 === t ? void 0 : t.call(e, ot(ot({}, m), {}, {
                            navigator: f.navigator,
                            refresh: o,
                            onSelect: function(e) {
                                s.push({
                                    onSelect: e
                                })
                            },
                            onActive: function(e) {
                                s.push({
                                    onActive: e
                                })
                            },
                            onResolve: function(e) {
                                s.push({
                                    onResolve: e
                                })
                            }
                        }))
                    })
                }

                function u() {
                    return f.plugins.some(function(e) {
                        return "aa.algoliaInsightsPlugin" === e.name
                    })
                }
                var e, r, t, n, a, c, l, s, f, p, m, d
            }),
            C = S(q({
                collections: [],
                completion: null,
                context: {},
                isOpen: !1,
                query: "",
                activeItemId: null,
                status: "idle"
            }, I.value.core.initialState)),
            D = {
                getEnvironmentProps: I.value.renderer.getEnvironmentProps,
                getFormProps: I.value.renderer.getFormProps,
                getInputProps: I.value.renderer.getInputProps,
                getItemProps: I.value.renderer.getItemProps,
                getLabelProps: I.value.renderer.getLabelProps,
                getListProps: I.value.renderer.getListProps,
                getPanelProps: I.value.renderer.getPanelProps,
                getRootProps: I.value.renderer.getRootProps
            },
            k = {
                setActiveItemId: E.value.setActiveItemId,
                setQuery: E.value.setQuery,
                setCollections: E.value.setCollections,
                setIsOpen: E.value.setIsOpen,
                setStatus: E.value.setStatus,
                setContext: E.value.setContext,
                refresh: E.value.refresh,
                navigator: E.value.navigator
            },
            g = e(function() {
                return function(e) {
                    var t = ut.get(this);
                    return t || (t = new Map, ut.set(this, t)), 1 < (t = it(this, t.get(e) || (t.set(e, t = function(e) {
                        for (var t, r, n = 1, o = "", i = "", u = [0], a = function(e) {
                                1 === n && (e || (o = o.replace(/^\s*\n\s*|\s*\n\s*$/g, ""))) ? u.push(0, e, o) : 3 === n && (e || o) ? (u.push(3, e, o), n = 2) : 2 === n && "..." === o && e ? u.push(4, e, 0) : 2 === n && o && !e ? u.push(5, 0, !0, o) : 5 <= n && ((o || !e && 5 === n) && (u.push(n, 0, o, r), n = 6), e && (u.push(n, e, 0, r), n = 6)), o = ""
                            }, c = 0; c < e.length; c++) {
                            c && (1 === n && a(), a(c));
                            for (var l = 0; l < e[c].length; l++) t = e[c][l], 1 === n ? "<" === t ? (a(), u = [u], n = 3) : o += t : 4 === n ? o = "--" === o && ">" === t ? (n = 1, "") : t + o[0] : i ? t === i ? i = "" : o += t : '"' === t || "'" === t ? i = t : ">" === t ? (a(), n = 1) : n && ("=" === t ? (n = 5, r = o, o = "") : "/" === t && (n < 5 || ">" === e[c][l + 1]) ? (a(), 3 === n && (u = u[0]), (u = (n = u)[0]).push(2, 0, n), n = 0) : " " === t || "\t" === t || "\n" === t || "\r" === t ? (a(), n = 2) : o += t), 3 === n && "!--" === o && (n = 4, u = u[0])
                        }
                        return a(), u
                    }(e)), t), arguments, [])).length ? t : t[0]
                }.bind(I.value.renderer.renderer.createElement)
            }),
            O = e(function() {
                return e = {
                    autocomplete: E.value,
                    autocompleteScopeApi: k,
                    classNames: I.value.renderer.classNames,
                    environment: I.value.core.environment,
                    isDetached: A.value,
                    placeholder: I.value.core.placeholder,
                    propGetters: D,
                    setIsModalOpen: x,
                    state: C.current,
                    translations: I.value.renderer.translations
                }, n = e.autocomplete, o = e.autocompleteScopeApi, i = e.classNames, u = e.environment, a = e.isDetached, c = void 0 === (P = e.placeholder) ? "Search" : P, l = e.propGetters, s = e.setIsModalOpen, f = e.state, p = e.translations, m = bt(u), d = l.getRootProps(q({
                    state: f,
                    props: n.getRootProps({})
                }, o)), y = m("div", q({
                    class: i.root
                }, d)), v = m("div", {
                    class: i.detachedContainer,
                    onMouseDown: function(e) {
                        e.stopPropagation()
                    }
                }), b = m("div", {
                    class: i.detachedOverlay,
                    children: [v],
                    onMouseDown: function() {
                        s(!1), n.setIsOpen(!1)
                    }
                }), h = l.getLabelProps(q({
                    state: f,
                    props: n.getLabelProps({})
                }, o)), g = m("button", {
                    class: i.submitButton,
                    type: "submit",
                    title: p.submitButtonTitle,
                    children: [ht({
                        environment: u
                    })]
                }), O = m("label", q({
                    class: i.label,
                    children: [g],
                    ariaLabel: p.submitButtonTitle
                }, h)), _ = m("button", {
                    class: i.clearButton,
                    type: "reset",
                    title: p.clearButtonTitle,
                    children: [function(e) {
                        var t = e.environment,
                            e = t.document.createElementNS("http://www.w3.org/2000/svg", "svg");
                        e.setAttribute("class", "aa-ClearIcon"), e.setAttribute("viewBox", "0 0 24 24"), e.setAttribute("width", "18"), e.setAttribute("height", "18"), e.setAttribute("fill", "currentColor");
                        t = t.document.createElementNS("http://www.w3.org/2000/svg", "path");
                        return t.setAttribute("d", "M5.293 6.707l5.293 5.293-5.293 5.293c-0.391 0.391-0.391 1.024 0 1.414s1.024 0.391 1.414 0l5.293-5.293 5.293 5.293c0.391 0.391 1.024 0.391 1.414 0s0.391-1.024 0-1.414l-5.293-5.293 5.293-5.293c0.391-0.391 0.391-1.024 0-1.414s-1.024-0.391-1.414 0l-5.293 5.293-5.293-5.293c-0.391-0.391-1.024-0.391-1.414 0s-0.391 1.024 0 1.414z"), e.appendChild(t), e
                    }({
                        environment: u
                    })]
                }), S = m("div", {
                    class: i.loadingIndicator,
                    children: [function(e) {
                        e = e.environment.document.createElementNS("http://www.w3.org/2000/svg", "svg");
                        return e.setAttribute("class", "aa-LoadingIcon"), e.setAttribute("viewBox", "0 0 100 100"), e.setAttribute("width", "20"), e.setAttribute("height", "20"), e.innerHTML = '<circle\n  cx="50"\n  cy="50"\n  fill="none"\n  r="35"\n  stroke="currentColor"\n  stroke-dasharray="164.93361431346415 56.97787143782138"\n  stroke-width="6"\n>\n  <animateTransform\n    attributeName="transform"\n    type="rotate"\n    repeatCount="indefinite"\n    dur="1s"\n    values="0 50 50;90 50 50;180 50 50;360 50 50"\n    keyTimes="0;0.40;0.65;1"\n  />\n</circle>', e
                    }({
                        environment: u
                    })]
                }), w = {
                    class: i.input,
                    environment: u,
                    state: f,
                    getInputProps: l.getInputProps,
                    getInputPropsCore: n.getInputProps,
                    autocompleteScopeApi: o,
                    isDetached: a
                }, j = w.autocompleteScopeApi, P = w.getInputProps, e = w.getInputPropsCore, t = w.isDetached, d = w.state, w = bt(w.environment)("input", T(w, gt)), r = P(q({
                    state: d,
                    props: e({
                        inputElement: w
                    }),
                    inputElement: w
                }, j)), dt(w, q(q({}, r), {}, {
                    onKeyDown: function(e) {
                        t && "Tab" === e.key || r.onKeyDown(e)
                    }
                })), P = w, d = m("div", {
                    class: i.inputWrapperPrefix,
                    children: [O, S]
                }), e = m("div", {
                    class: i.inputWrapperSuffix,
                    children: [_]
                }), j = m("div", {
                    class: i.inputWrapper,
                    children: [P]
                }), w = l.getFormProps(q({
                    state: f,
                    props: n.getFormProps({
                        inputElement: P
                    })
                }, o)), w = m("form", q({
                    class: i.form,
                    children: [d, j, e]
                }, w)), l = l.getPanelProps(q({
                    state: f,
                    props: n.getPanelProps({})
                }, o)), o = m("div", q({
                    class: i.panel
                }, l)), l = m("div", {
                    class: i.detachedSearchButtonQuery,
                    textContent: f.query
                }), c = m("div", {
                    class: i.detachedSearchButtonPlaceholder,
                    hidden: Boolean(f.query),
                    textContent: c
                }), a ? (u = m("div", {
                    class: i.detachedSearchButtonIcon,
                    children: [ht({
                        environment: u
                    })]
                }), u = m("button", {
                    type: "button",
                    class: i.detachedSearchButton,
                    title: p.detachedSearchButtonTitle,
                    id: h.id,
                    onClick: function() {
                        s(!0)
                    },
                    children: [u, c, l]
                }), p = m("button", {
                    type: "button",
                    class: i.detachedCancelButton,
                    textContent: p.detachedCancelButtonText,
                    onTouchStart: function(e) {
                        e.stopPropagation()
                    },
                    onClick: function() {
                        n.setIsOpen(!1), s(!1)
                    }
                }), p = m("div", {
                    class: i.detachedFormContainer,
                    children: [w, p]
                }), v.appendChild(p), y.appendChild(u)) : y.appendChild(w), {
                    detachedContainer: v,
                    detachedOverlay: b,
                    detachedSearchButtonQuery: l,
                    detachedSearchButtonPlaceholder: c,
                    inputWrapper: j,
                    input: P,
                    root: y,
                    form: w,
                    label: O,
                    submitButton: g,
                    clearButton: _,
                    loadingIndicator: S,
                    panel: o
                };
                var e, t, r, n, o, i, u, a, c, l, s, f, p, m, d, y, v, b, h, g, O, _, S, P, j, w
            });

        function l(e) {
            t.push(e);
            e = e();
            n.push(e)
        }

        function s() {
            dt(O.value.panel, {
                style: A.value ? {} : function(e) {
                    var t = e.panelPlacement,
                        r = e.container,
                        n = e.form,
                        o = e.environment,
                        i = r.getBoundingClientRect(),
                        u = (o.pageYOffset || o.document.documentElement.scrollTop || o.document.body.scrollTop || 0) + i.top + i.height;
                    switch (t) {
                        case "start":
                            return {
                                top: u,
                                left: i.left
                            };
                        case "end":
                            return {
                                top: u,
                                right: o.document.documentElement.clientWidth - (i.left + i.width)
                            };
                        case "full-width":
                            return {
                                top: u,
                                left: 0,
                                right: 0,
                                width: "unset",
                                maxWidth: "unset"
                            };
                        case "input-wrapper-width":
                            var a = n.getBoundingClientRect();
                            return {
                                top: u,
                                left: a.left,
                                right: o.document.documentElement.clientWidth - (a.left + a.width),
                                width: "unset",
                                maxWidth: "unset"
                            };
                        default:
                            throw new Error("[Autocomplete] The `panelPlacement` value ".concat(JSON.stringify(t), " is not valid."))
                    }
                }({
                    panelPlacement: I.value.renderer.panelPlacement,
                    container: O.value.root,
                    form: O.value.form,
                    environment: I.value.core.environment
                })
            })
        }

        function f(e) {
            C.current = e;
            var n, o, i, u, a, c, l, s, t, r, f, p, m = {
                    autocomplete: E.value,
                    autocompleteScopeApi: k,
                    classNames: I.value.renderer.classNames,
                    components: I.value.renderer.components,
                    container: I.value.renderer.container,
                    html: g.value,
                    dom: O.value,
                    panelContainer: A.value ? O.value.detachedContainer : I.value.renderer.panelContainer,
                    propGetters: D,
                    state: C.current,
                    renderer: I.value.renderer.renderer
                },
                d = !w(e) && !v.current && I.value.renderer.renderNoResults || I.value.renderer.render;
            t = m.autocomplete, r = m.autocompleteScopeApi, f = m.propGetters, p = m.state, yt((e = m.dom).root, f.getRootProps(q({
                state: p,
                props: t.getRootProps({})
            }, r))), yt(e.input, f.getInputProps(q({
                state: p,
                props: t.getInputProps({
                    inputElement: e.input
                }),
                inputElement: e.input
            }, r))), dt(e.label, {
                hidden: "stalled" === p.status
            }), dt(e.loadingIndicator, {
                hidden: "stalled" !== p.status
            }), dt(e.clearButton, {
                hidden: !p.query
            }), dt(e.detachedSearchButtonQuery, {
                textContent: p.query
            }), dt(e.detachedSearchButtonPlaceholder, {
                hidden: Boolean(p.query)
            }), t = d, n = m.autocomplete, o = m.autocompleteScopeApi, i = m.classNames, u = m.html, r = m.dom, e = m.panelContainer, a = m.propGetters, l = m.components, s = m.renderer, (c = m.state).isOpen ? (e.contains(r.panel) || "loading" === c.status || e.appendChild(r.panel), r.panel.classList.toggle("aa-Panel--stalled", "stalled" === c.status), p = c.collections.filter(function(e) {
                var t = e.source,
                    e = e.items;
                return t.templates.noResults || 0 < e.length
            }).map(function(e, t) {
                var r = e.source,
                    e = e.items;
                return s.createElement("section", {
                    key: t,
                    className: i.source,
                    "data-autocomplete-source-id": r.sourceId
                }, r.templates.header && s.createElement("div", {
                    className: i.sourceHeader
                }, r.templates.header({
                    components: l,
                    createElement: s.createElement,
                    Fragment: s.Fragment,
                    items: e,
                    source: r,
                    state: c,
                    html: u
                })), r.templates.noResults && 0 === e.length ? s.createElement("div", {
                    className: i.sourceNoResults
                }, r.templates.noResults({
                    components: l,
                    createElement: s.createElement,
                    Fragment: s.Fragment,
                    source: r,
                    state: c,
                    html: u
                })) : s.createElement("ul", _({
                    className: i.list
                }, a.getListProps(q({
                    state: c,
                    props: n.getListProps({
                        source: r
                    })
                }, o))), e.map(function(e) {
                    var t = n.getItemProps({
                        item: e,
                        source: r
                    });
                    return s.createElement("li", _({
                        key: t.id,
                        className: i.item
                    }, a.getItemProps(q({
                        state: c,
                        props: t
                    }, o))), r.templates.item({
                        components: l,
                        createElement: s.createElement,
                        Fragment: s.Fragment,
                        item: e,
                        state: c,
                        html: u
                    }))
                })), r.templates.footer && s.createElement("div", {
                    className: i.sourceFooter
                }, r.templates.footer({
                    components: l,
                    createElement: s.createElement,
                    Fragment: s.Fragment,
                    items: e,
                    source: r,
                    state: c,
                    html: u
                })))
            }), d = s.createElement(s.Fragment, null, s.createElement("div", {
                className: i.panelLayout
            }, p), s.createElement("div", {
                className: "aa-GradientBottom"
            })), m = p.reduce(function(e, t) {
                return e[t.props["data-autocomplete-source-id"]] = t, e
            }, {}), t(q(q({
                children: d,
                state: c,
                sections: p,
                elements: m
            }, s), {}, {
                components: l,
                html: u
            }, o), r.panel)) : e.contains(r.panel) && e.removeChild(r.panel)
        }

        function p() {
            var e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : {};
            i();
            var t = I.value.renderer,
                r = t.components,
                t = T(t, jr);
            b.current = function i() {
                for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                return t.reduce(function(n, o) {
                    return Object.keys(o).forEach(function(e) {
                        var t = n[e],
                            r = o[e];
                        Array.isArray(t) && Array.isArray(r) ? n[e] = t.concat.apply(t, d(r)) : ct(t) && ct(r) ? n[e] = i(t, r) : n[e] = r
                    }), n
                }, {})
            }(t, I.value.core, {
                components: lt(r, function(e) {
                    return !e.value.hasOwnProperty("__autocomplete_componentName")
                }),
                initialState: C.current
            }, e), c(), u(), E.value.refresh().then(function() {
                f(C.current)
            })
        }

        function x(e) {
            e !== I.value.core.environment.document.body.contains(O.value.detachedOverlay) && (e ? (I.value.core.environment.document.body.appendChild(O.value.detachedOverlay), I.value.core.environment.document.body.classList.add("aa-Detached"), O.value.input.focus()) : (I.value.core.environment.document.body.removeChild(O.value.detachedOverlay), I.value.core.environment.document.body.classList.remove("aa-Detached")))
        }
        return o(function() {
            var e = E.value.getEnvironmentProps({
                formElement: O.value.form,
                panelElement: O.value.panel,
                inputElement: O.value.input
            });
            return dt(I.value.core.environment, e),
                function() {
                    dt(I.value.core.environment, Object.keys(e).reduce(function(e, t) {
                        return q(q({}, e), {}, m({}, t, void 0))
                    }, {}))
                }
        }), o(function() {
            var e = A.value ? I.value.core.environment.document.body : I.value.renderer.panelContainer,
                t = A.value ? O.value.detachedOverlay : O.value.panel;
            return A.value && C.current.isOpen && x(!0), f(C.current),
                function() {
                    e.contains(t) && (e.removeChild(t), e.classList.remove("aa-Detached"))
                }
        }), o(function() {
            var e = I.value.renderer.container;
            return e.appendChild(O.value.root),
                function() {
                    e.removeChild(O.value.root)
                }
        }), o(function() {
            var r = P(function(e) {
                f(e.state)
            }, 0);
            return h.current = function(e) {
                    var t = e.state,
                        e = e.prevState;
                    A.value && e.isOpen !== t.isOpen && x(t.isOpen), A.value || !t.isOpen || e.isOpen || s(), t.query !== e.query && I.value.core.environment.document.querySelectorAll(".aa-Panel--scrollable").forEach(function(e) {
                        0 !== e.scrollTop && (e.scrollTop = 0)
                    }), r({
                        state: t
                    })
                },
                function() {
                    h.current = void 0
                }
        }), o(function() {
            var e = P(function() {
                var e = A.value;
                A.value = I.value.core.environment.matchMedia(I.value.renderer.detachedMediaQuery).matches, e !== A.value ? p({}) : requestAnimationFrame(s)
            }, 20);
            return I.value.core.environment.addEventListener("resize", e),
                function() {
                    I.value.core.environment.removeEventListener("resize", e)
                }
        }), o(function() {
            if (!A.value) return function() {};

            function t(e) {
                O.value.detachedContainer.classList.toggle("aa-DetachedContainer--modal", e)
            }

            function e(e) {
                t(e.matches)
            }
            var r = I.value.core.environment.matchMedia(getComputedStyle(I.value.core.environment.document.documentElement).getPropertyValue("--aa-detached-modal-media-query"));
            t(r.matches);
            var n = Boolean(r.addEventListener);
            return n ? r.addEventListener("change", e) : r.addListener(e),
                function() {
                    n ? r.removeEventListener("change", e) : r.removeListener(e)
                }
        }), o(function() {
            return requestAnimationFrame(s),
                function() {}
        }), q(q({}, k), {}, {
            update: p,
            destroy: function() {
                i()
            }
        })
    }, e.getAlgoliaFacets = function(e) {
        var t = wr({
                transformResponse: function(e) {
                    return e.facetHits
                }
            }),
            r = e.queries.map(function(e) {
                return q(q({}, e), {}, {
                    type: "facet"
                })
            });
        return t(q(q({}, e), {}, {
            queries: r
        }))
    }, e.getAlgoliaResults = a, Object.defineProperty(e, "__esModule", {
        value: !0
    })
}),
function(e, t) {
    "object" == typeof exports && "undefined" != typeof module ? module.exports = t() : "function" == typeof define && define.amd ? define(t) : (e = e || self).algoliasearch = t()
}(this, function() {
    "use strict";

    function t(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function b(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? t(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], r in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : t(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }

    function v(e, t) {
        return function(e) {
            if (Array.isArray(e)) return e
        }(e) || function(e, t) {
            if (Symbol.iterator in Object(e) || "[object Arguments]" === Object.prototype.toString.call(e)) {
                var r = [],
                    n = !0,
                    o = !1,
                    i = void 0;
                try {
                    for (var u, a = e[Symbol.iterator](); !(n = (u = a.next()).done) && (r.push(u.value), !t || r.length !== t); n = !0);
                } catch (e) {
                    o = !0, i = e
                } finally {
                    try {
                        n || null == a.return || a.return()
                    } finally {
                        if (o) throw i
                    }
                }
                return r
            }
        }(e, t) || function() {
            throw new TypeError("Invalid attempt to destructure non-iterable instance")
        }()
    }

    function u(e) {
        return function(e) {
            if (Array.isArray(e)) {
                for (var t = 0, r = new Array(e.length); t < e.length; t++) r[t] = e[t];
                return r
            }
        }(e) || function(e) {
            if (Symbol.iterator in Object(e) || "[object Arguments]" === Object.prototype.toString.call(e)) return Array.from(e)
        }(e) || function() {
            throw new TypeError("Invalid attempt to spread non-iterable instance")
        }()
    }

    function o(o) {
        function n() {
            return void 0 === e && (e = o.localStorage || window.localStorage), e
        }

        function i() {
            return JSON.parse(n().getItem(a) || "{}")
        }

        function u(e) {
            n().setItem(a, JSON.stringify(e))
        }
        var e, a = "algoliasearch-client-js-".concat(o.key);
        return {
            get: function(t, r) {
                var n = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : {
                    miss: function() {
                        return Promise.resolve()
                    }
                };
                return Promise.resolve().then(function() {
                    var r;
                    r = o.timeToLive ? 1e3 * o.timeToLive : null, e = i(), e = Object.fromEntries(Object.entries(e).filter(function(e) {
                        return void 0 !== v(e, 2)[1].timestamp
                    })), u(e), r && (e = Object.fromEntries(Object.entries(e).filter(function(e) {
                        var t = v(e, 2)[1],
                            e = (new Date).getTime();
                        return !(t.timestamp + r < e)
                    })), u(e));
                    var e = JSON.stringify(t);
                    return i()[e]
                }).then(function(e) {
                    return Promise.all([e ? e.value : r(), void 0 !== e])
                }).then(function(e) {
                    var t = v(e, 2),
                        e = t[0],
                        t = t[1];
                    return Promise.all([e, t || n.miss(e)])
                }).then(function(e) {
                    return v(e, 1)[0]
                })
            },
            set: function(t, r) {
                return Promise.resolve().then(function() {
                    var e = i();
                    return e[JSON.stringify(t)] = {
                        timestamp: (new Date).getTime(),
                        value: r
                    }, n().setItem(a, JSON.stringify(e)), r
                })
            },
            delete: function(t) {
                return Promise.resolve().then(function() {
                    var e = i();
                    delete e[JSON.stringify(t)], n().setItem(a, JSON.stringify(e))
                })
            },
            clear: function() {
                return Promise.resolve().then(function() {
                    n().removeItem(a)
                })
            }
        }
    }

    function i(e) {
        var i = 0 < arguments.length && void 0 !== e ? e : {
                serializable: !0
            },
            u = {};
        return {
            get: function(e, t) {
                var r = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : {
                        miss: function() {
                            return Promise.resolve()
                        }
                    },
                    e = JSON.stringify(e);
                if (e in u) return Promise.resolve(i.serializable ? JSON.parse(u[e]) : u[e]);
                var n = t(),
                    o = r && r.miss || function() {
                        return Promise.resolve()
                    };
                return n.then(function(e) {
                    return o(e)
                }).then(function() {
                    return n
                })
            },
            set: function(e, t) {
                return u[JSON.stringify(e)] = i.serializable ? JSON.stringify(t) : t, Promise.resolve(t)
            },
            delete: function(e) {
                return delete u[JSON.stringify(e)], Promise.resolve()
            },
            clear: function() {
                return u = {}, Promise.resolve()
            }
        }
    }

    function h(t, r) {
        return r && Object.keys(r).forEach(function(e) {
            t[e] = r[e](t)
        }), t
    }

    function a(e) {
        for (var t = arguments.length, r = new Array(1 < t ? t - 1 : 0), n = 1; n < t; n++) r[n - 1] = arguments[n];
        var o = 0;
        return e.replace(/%s/g, function() {
            return encodeURIComponent(r[o++])
        })
    }
    var g = 0,
        O = 1;

    function _(e, t) {
        var r = e || {},
            n = r.data || {};
        return Object.keys(r).forEach(function(e) {
            -1 === ["timeout", "headers", "queryParameters", "data", "cacheable"].indexOf(e) && (n[e] = r[e])
        }), {
            data: 0 < Object.entries(n).length ? n : void 0,
            timeout: r.timeout || t,
            headers: r.headers || {},
            queryParameters: r.queryParameters || {},
            cacheable: r.cacheable
        }
    }
    var S = {
            Read: 1,
            Write: 2,
            Any: 3
        },
        c = 1,
        P = 3;

    function j(e, t) {
        t = 1 < arguments.length && void 0 !== t ? t : c;
        return b(b({}, e), {}, {
            status: t,
            lastUpdate: Date.now()
        })
    }

    function w(e) {
        return "string" == typeof e ? {
            protocol: "https",
            url: e,
            accept: S.Any
        } : {
            protocol: e.protocol || "https",
            url: e.url,
            accept: e.accept || S.Any
        }
    }
    var l = "POST";

    function I(t, n) {
        return Promise.all(n.map(function(e) {
            return t.get(e, function() {
                return Promise.resolve(j(e))
            })
        })).then(function(e) {
            var t = e.filter(function(e) {
                    return (e = e).status === c || 12e4 < Date.now() - e.lastUpdate
                }),
                r = e.filter(function(e) {
                    return (e = e).status === P && Date.now() - e.lastUpdate <= 12e4
                }),
                t = [].concat(u(t), u(r));
            return {
                getTimeout: function(e, t) {
                    return (0 === r.length && 0 === e ? 1 : r.length + 3 + e) * t
                },
                statelessHosts: 0 < t.length ? t.map(w) : n
            }
        })
    }

    function A(a, e, c, l) {
        function s(r, n) {
            var o = r.pop();
            if (void 0 === o) throw {
                name: "RetryError",
                message: "Unreachable hosts - your application id may be incorrect. If the error persists, contact support@algolia.com.",
                transporterStackTrace: C(f)
            };

            function i(e) {
                return e = {
                    request: t,
                    response: e,
                    host: o,
                    triesLeft: r.length
                }, f.push(e), e
            }
            var t = {
                    data: p,
                    headers: m,
                    method: d,
                    url: function(e, t, r) {
                        r = E(r), t = "".concat(e.protocol, "://").concat(e.url, "/").concat("/" === t.charAt(0) ? t.substr(1) : t);
                        return r.length && (t += "?".concat(r)), t
                    }(o, c.path, y),
                    connectTimeout: n(v, a.timeouts.connect),
                    responseTimeout: n(v, l.timeout)
                },
                u = {
                    onSuccess: function(t) {
                        try {
                            return JSON.parse(t.content)
                        } catch (e) {
                            throw {
                                name: "DeserializationError",
                                message: e.message,
                                response: t
                            }
                        }
                    },
                    onRetry: function(e) {
                        var t = i(e);
                        return e.isTimedOut && v++, Promise.all([a.logger.info("Retryable failure", D(t)), a.hostsCache.set(o, j(o, e.isTimedOut ? P : 2))]).then(function() {
                            return s(r, n)
                        })
                    },
                    onFail: function(e) {
                        throw i(e),
                            function(e, t) {
                                var r = e.content,
                                    n = e.status,
                                    o = r;
                                try {
                                    o = JSON.parse(r).message
                                } catch (e) {}
                                return {
                                    name: "ApiError",
                                    message: o,
                                    status: n,
                                    transporterStackTrace: t
                                }
                            }(e, C(f))
                    }
                };
            return a.requester.send(t).then(function(e) {
                return r = u, o = (n = t = e).status, n.isTimedOut || (e = n.isTimedOut, n = n.status, !e && 0 == ~~n) || 2 != ~~(o / 100) && 4 != ~~(o / 100) ? r.onRetry(t) : 2 == ~~(t.status / 100) ? r.onSuccess(t) : r.onFail(t);
                var t, r, n, o
            })
        }
        var t, r, n, f = [],
            p = function(e, t) {
                if ("GET" !== e.method && (void 0 !== e.data || void 0 !== t.data)) {
                    t = Array.isArray(e.data) ? e.data : b(b({}, e.data), t.data);
                    return JSON.stringify(t)
                }
            }(c, l),
            m = (t = l, r = b(b({}, a.headers), t.headers), n = {}, Object.keys(r).forEach(function(e) {
                var t = r[e];
                n[e.toLowerCase()] = t
            }), n),
            d = c.method,
            t = "GET" !== c.method ? {} : b(b({}, c.data), l.data),
            y = b(b(b({
                "x-algolia-agent": a.userAgent.value
            }, a.queryParameters), t), l.queryParameters),
            v = 0;
        return I(a.hostsCache, e).then(function(e) {
            return s(u(e.statelessHosts).reverse(), e.getTimeout)
        })
    }

    function E(r) {
        return Object.keys(r).map(function(e) {
            return a("%s=%s", e, (t = r[e], "[object Object]" === Object.prototype.toString.call(t) || "[object Array]" === Object.prototype.toString.call(t) ? JSON.stringify(r[e]) : r[e]));
            var t
        }).join("&")
    }

    function C(e) {
        return e.map(D)
    }

    function D(e) {
        var t = e.request.headers["x-algolia-api-key"] ? {
            "x-algolia-api-key": "*****"
        } : {};
        return b(b({}, e), {}, {
            request: b(b({}, e.request), {}, {
                headers: b(b({}, e.request.headers), t)
            })
        })
    }

    function s(e) {
        var t, r, n, o, i, u, a, c, l, s, f, p, m = e.appId,
            d = (f = void 0 !== e.authMode ? e.authMode : O, p = {
                "x-algolia-api-key": e.apiKey,
                "x-algolia-application-id": m
            }, {
                headers: function() {
                    return f === O ? p : {}
                },
                queryParameters: function() {
                    return f === g ? p : {}
                }
            }),
            y = (t = b(b({
                hosts: [{
                    url: "".concat(m, "-dsn.algolia.net"),
                    accept: S.Read
                }, {
                    url: "".concat(m, ".algolia.net"),
                    accept: S.Write
                }].concat(function(e) {
                    for (var t = e.length - 1; 0 < t; t--) {
                        var r = Math.floor(Math.random() * (t + 1)),
                            n = e[t];
                        e[t] = e[r], e[r] = n
                    }
                    return e
                }([{
                    url: "".concat(m, "-1.algolianet.com")
                }, {
                    url: "".concat(m, "-2.algolianet.com")
                }, {
                    url: "".concat(m, "-3.algolianet.com")
                }]))
            }, e), {}, {
                headers: b(b(b({}, d.headers()), {
                    "content-type": "application/x-www-form-urlencoded"
                }), e.headers),
                queryParameters: b(b({}, d.queryParameters()), e.queryParameters)
            }), r = t.hostsCache, n = t.logger, o = t.requester, i = t.requestsCache, u = t.responsesCache, a = t.timeouts, c = t.userAgent, l = t.hosts, d = t.queryParameters, s = {
                hostsCache: r,
                logger: n,
                requester: o,
                requestsCache: i,
                responsesCache: u,
                timeouts: a,
                userAgent: c,
                headers: t.headers,
                queryParameters: d,
                hosts: l.map(w),
                read: function(e, t) {
                    function r() {
                        return A(s, s.hosts.filter(function(e) {
                            return 0 != (e.accept & S.Read)
                        }), e, n)
                    }
                    var n = _(t, s.timeouts.read);
                    if (!0 !== (void 0 !== n.cacheable ? n : e).cacheable) return r();
                    var o = {
                        request: e,
                        mappedRequestOptions: n,
                        transporter: {
                            queryParameters: s.queryParameters,
                            headers: s.headers
                        }
                    };
                    return s.responsesCache.get(o, function() {
                        return s.requestsCache.get(o, function() {
                            return s.requestsCache.set(o, r()).then(function(e) {
                                return Promise.all([s.requestsCache.delete(o), e])
                            }, function(e) {
                                return Promise.all([s.requestsCache.delete(o), Promise.reject(e)])
                            }).then(function(e) {
                                e = v(e, 2);
                                return e[0], e[1]
                            })
                        })
                    }, {
                        miss: function(e) {
                            return s.responsesCache.set(o, e)
                        }
                    })
                },
                write: function(e, t) {
                    return A(s, s.hosts.filter(function(e) {
                        return 0 != (e.accept & S.Write)
                    }), e, _(t, s.timeouts.write))
                }
            });
        return h({
            transporter: y,
            appId: m,
            addAlgoliaAgent: function(e, t) {
                y.userAgent.add({
                    segment: e,
                    version: t
                })
            },
            clearCache: function() {
                return Promise.all([y.requestsCache.clear(), y.responsesCache.clear()]).then(function() {})
            }
        }, e.methods)
    }

    function f(r) {
        return function(e, t) {
            return "GET" === e.method ? r.transporter.read(e, t) : r.transporter.write(e, t)
        }
    }

    function p(r) {
        return function(e) {
            var t = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : {};
            return h({
                transporter: r.transporter,
                appId: r.appId,
                indexName: e
            }, t.methods)
        }
    }

    function m(r) {
        return function(e, t) {
            e = e.map(function(e) {
                return b(b({}, e), {}, {
                    params: E(e.params || {})
                })
            });
            return r.transporter.read({
                method: l,
                path: "1/indexes/*/queries",
                data: {
                    requests: e
                },
                cacheable: !0
            }, t)
        }
    }

    function d(i) {
        return function(e, o) {
            return Promise.all(e.map(function(e) {
                var t = e.params,
                    r = t.facetName,
                    n = t.facetQuery,
                    t = function(e, t) {
                        if (null == e) return {};
                        var r, n = function(e, t) {
                            if (null == e) return {};
                            for (var r, n = {}, o = Object.keys(e), i = 0; i < o.length; i++) r = o[i], 0 <= t.indexOf(r) || (n[r] = e[r]);
                            return n
                        }(e, t);
                        if (Object.getOwnPropertySymbols)
                            for (var o = Object.getOwnPropertySymbols(e), i = 0; i < o.length; i++) r = o[i], 0 <= t.indexOf(r) || Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
                        return n
                    }(t, ["facetName", "facetQuery"]);
                return p(i)(e.indexName, {
                    methods: {
                        searchForFacetValues: x
                    }
                }).searchForFacetValues(r, n, b(b({}, o), t))
            }))
        }
    }

    function y(n) {
        return function(e, t, r) {
            return n.transporter.read({
                method: l,
                path: a("1/answers/%s/prediction", n.indexName),
                data: {
                    query: e,
                    queryLanguages: t
                },
                cacheable: !0
            }, r)
        }
    }

    function k(r) {
        return function(e, t) {
            return r.transporter.read({
                method: l,
                path: a("1/indexes/%s/query", r.indexName),
                data: {
                    query: e
                },
                cacheable: !0
            }, t)
        }
    }
    var x = function(n) {
        return function(e, t, r) {
            return n.transporter.read({
                method: l,
                path: a("1/indexes/%s/facets/%s/query", n.indexName, e),
                data: {
                    facetQuery: t
                },
                cacheable: !0
            }, r)
        }
    };

    function e(e, t, r) {
        var n, e = {
            appId: e,
            apiKey: t,
            timeouts: {
                connect: 1,
                read: 2,
                write: 30
            },
            requester: {
                send: function(i) {
                    return new Promise(function(r) {
                        var n = new XMLHttpRequest;
                        n.open(i.method, i.url, !0), Object.keys(i.headers).forEach(function(e) {
                            return n.setRequestHeader(e, i.headers[e])
                        });

                        function e(e, t) {
                            return setTimeout(function() {
                                n.abort(), r({
                                    status: 0,
                                    content: t,
                                    isTimedOut: !0
                                })
                            }, 1e3 * e)
                        }
                        var t, o = e(i.connectTimeout, "Connection timeout");
                        n.onreadystatechange = function() {
                            n.readyState > n.OPENED && void 0 === t && (clearTimeout(o), t = e(i.responseTimeout, "Socket timeout"))
                        }, n.onerror = function() {
                            0 === n.status && (clearTimeout(o), clearTimeout(t), r({
                                content: n.responseText || "Network request failed",
                                status: n.status,
                                isTimedOut: !1
                            }))
                        }, n.onload = function() {
                            clearTimeout(o), clearTimeout(t), r({
                                content: n.responseText,
                                status: n.status,
                                isTimedOut: !1
                            })
                        }, n.send(i.data)
                    })
                }
            },
            logger: {
                debug: function(e, t) {
                    return Promise.resolve()
                },
                info: function(e, t) {
                    return Promise.resolve()
                },
                error: function(e, t) {
                    return console.error(e, t), Promise.resolve()
                }
            },
            responsesCache: i(),
            requestsCache: i({
                serializable: !1
            }),
            hostsCache: function n(e) {
                var o = u(e.caches),
                    i = o.shift();
                return void 0 === i ? {
                    get: function(e, t) {
                        var r = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : {
                            miss: function() {
                                return Promise.resolve()
                            }
                        };
                        return t().then(function(e) {
                            return Promise.all([e, r.miss(e)])
                        }).then(function(e) {
                            return v(e, 1)[0]
                        })
                    },
                    set: function(e, t) {
                        return Promise.resolve(t)
                    },
                    delete: function(e) {
                        return Promise.resolve()
                    },
                    clear: function() {
                        return Promise.resolve()
                    }
                } : {
                    get: function(e, t) {
                        var r = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : {
                            miss: function() {
                                return Promise.resolve()
                            }
                        };
                        return i.get(e, t, r).catch(function() {
                            return n({
                                caches: o
                            }).get(e, t, r)
                        })
                    },
                    set: function(e, t) {
                        return i.set(e, t).catch(function() {
                            return n({
                                caches: o
                            }).set(e, t)
                        })
                    },
                    delete: function(e) {
                        return i.delete(e).catch(function() {
                            return n({
                                caches: o
                            }).delete(e)
                        })
                    },
                    clear: function() {
                        return i.clear().catch(function() {
                            return n({
                                caches: o
                            }).clear()
                        })
                    }
                }
            }({
                caches: [o({
                    key: "".concat("4.22.1", "-").concat(e)
                }), i()]
            }),
            userAgent: (n = {
                value: "Algolia for JavaScript (".concat("4.22.1", ")"),
                add: function(e) {
                    e = "; ".concat(e.segment).concat(void 0 !== e.version ? " (".concat(e.version, ")") : "");
                    return -1 === n.value.indexOf(e) && (n.value = "".concat(n.value).concat(e)), n
                }
            }).add({
                segment: "Browser",
                version: "lite"
            }),
            authMode: g
        };
        return s(b(b(b({}, e), r), {}, {
            methods: {
                search: m,
                searchForFacetValues: d,
                multipleQueries: m,
                multipleSearchForFacetValues: d,
                customRequest: f,
                initIndex: function(t) {
                    return function(e) {
                        return p(t)(e, {
                            methods: {
                                search: k,
                                searchForFacetValues: x,
                                findAnswers: y
                            }
                        })
                    }
                }
            }
        }))
    }
    return e.version = "4.22.1", e
}),
function(e, t) {
    "object" == typeof exports && "undefined" != typeof module ? t(exports) : "function" == typeof define && define.amd ? define(["exports"], t) : t((e = "undefined" != typeof globalThis ? globalThis : e || self)["@algolia/autocomplete-plugin-query-suggestions"] = {})
}(this, function(e) {
    "use strict";

    function t(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function m(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? t(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], (r = function() {
                    var e = function(e) {
                        if ("object" != typeof e || null === e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 === t) return String(e);
                        e = t.call(e, "string");
                        if ("object" != typeof e) return e;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }(r);
                    return "symbol" == typeof e ? e : String(e)
                }()) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : t(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }

    function d(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
        return n
    }
    var c = [{
        segment: "autocomplete-core",
        version: "1.17.4"
    }];

    function i(e) {
        return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }

    function r(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function n(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? r(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], (r = function() {
                    var e = function(e) {
                        if ("object" !== i(e) || null === e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 === t) return String(e);
                        e = t.call(e, "string");
                        if ("object" !== i(e)) return e;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }(r);
                    return "symbol" === i(e) ? e : String(e)
                }()) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : r(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }

    function u(e) {
        return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }
    var l = ["params"];

    function a(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function s(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? a(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], (r = function() {
                    var e = function(e) {
                        if ("object" !== u(e) || null === e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 === t) return String(e);
                        e = t.call(e, "string");
                        if ("object" !== u(e)) return e;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }(r);
                    return "symbol" === u(e) ? e : String(e)
                }()) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : a(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }

    function f(e) {
        return function(e) {
            if (Array.isArray(e)) return o(e)
        }(e) || function() {
            if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
        }() || function(e) {
            if (e) {
                if ("string" == typeof e) return o(e, void 0);
                var t = Object.prototype.toString.call(e).slice(8, -1);
                return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? o(e, void 0) : void 0
            }
        }(e) || function() {
            throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
        }()
    }

    function o(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
        return n
    }
    var p = [{
        segment: "autocomplete-js",
        version: "1.17.4"
    }];

    function y(e) {
        return (y = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        })(e)
    }

    function v(t, e) {
        var r, n = Object.keys(t);
        return Object.getOwnPropertySymbols && (r = Object.getOwnPropertySymbols(t), e && (r = r.filter(function(e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable
        })), n.push.apply(n, r)), n
    }

    function b(n) {
        for (var e = 1; e < arguments.length; e++) {
            var o = null != arguments[e] ? arguments[e] : {};
            e % 2 ? v(Object(o), !0).forEach(function(e) {
                var t, r;
                t = n, e = o[r = e], (r = function() {
                    var e = function(e) {
                        if ("object" !== y(e) || null === e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 === t) return String(e);
                        e = t.call(e, "string");
                        if ("object" !== y(e)) return e;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }(r);
                    return "symbol" === y(e) ? e : String(e)
                }()) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)) : v(Object(o)).forEach(function(e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(o, e))
            })
        }
        return n
    }
    var h = function(t) {
        return function(e) {
            return n(n({
                requesterId: "algolia",
                execute: g
            }, t), e)
        }
    }({
        transformResponse: function(e) {
            return e.hits
        }
    });

    function g(r) {
        return function(e) {
            var r = e.searchClient,
                n = e.queries,
                t = e.userAgents,
                o = void 0 === t ? [] : t;
            "function" == typeof r.addAlgoliaAgent && [].concat(f(c), f(o)).forEach(function(e) {
                var t = e.segment,
                    e = e.version;
                r.addAlgoliaAgent(t, e)
            });
            var i, i = (i = r.transporter || {}, e = i.queryParameters || i.baseQueryParameters || {}, {
                    appId: (t = i.headers || i.baseHeaders || {})[o = "x-algolia-application-id"] || e[o],
                    apiKey: t[i = "x-algolia-api-key"] || e[i]
                }),
                u = i.appId,
                a = i.apiKey;
            return r.search(n.map(function(e) {
                var t = e.params;
                return s(s({}, function(e, t) {
                    if (null == e) return {};
                    var r, n = function(e, t) {
                        if (null == e) return {};
                        for (var r, n = {}, o = Object.keys(e), i = 0; i < o.length; i++) r = o[i], 0 <= t.indexOf(r) || (n[r] = e[r]);
                        return n
                    }(e, t);
                    if (Object.getOwnPropertySymbols)
                        for (var o = Object.getOwnPropertySymbols(e), i = 0; i < o.length; i++) r = o[i], 0 <= t.indexOf(r) || Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
                    return n
                }(e, l)), {}, {
                    params: s({
                        hitsPerPage: 5,
                        highlightPreTag: "__aa-highlight__",
                        highlightPostTag: "__/aa-highlight__"
                    }, t)
                })
            })).then(function(e) {
                return e.results.map(function(t, r) {
                    var e;
                    return s(s({}, t), {}, {
                        hits: null === (e = t.hits) || void 0 === e ? void 0 : e.map(function(e) {
                            return s(s({}, e), {}, {
                                __autocomplete_indexName: t.index || n[r].indexName,
                                __autocomplete_queryID: t.queryID,
                                __autocomplete_algoliaCredentials: {
                                    appId: u,
                                    apiKey: a
                                }
                            })
                        })
                    })
                })
            })
        }(b(b({}, {
            searchClient: r.searchClient,
            queries: r.requests.map(function(e) {
                return e.query
            })
        }), {}, {
            userAgents: p
        })).then(function(e) {
            return e.map(function(e, t) {
                t = r.requests[t];
                return {
                    items: e,
                    sourceId: t.sourceId,
                    transformResponse: t.transformResponse
                }
            })
        })
    }

    function O(e) {
        var n = e.onTapAhead;
        return {
            item: function(e) {
                var t = e.item,
                    r = e.createElement,
                    e = e.components;
                return t.__autocomplete_qsCategory ? r("div", {
                    className: "aa-ItemWrapper"
                }, r("div", {
                    className: "aa-ItemContent aa-ItemContent--indented"
                }, r("div", {
                    className: "aa-ItemContentSubtitle aa-ItemContentSubtitle--standalone"
                }, r("span", {
                    className: "aa-ItemContentSubtitleIcon"
                }), r("span", null, "in", " ", r("span", {
                    className: "aa-ItemContentSubtitleCategory"
                }, t.__autocomplete_qsCategory))))) : r("div", {
                    className: "aa-ItemWrapper"
                }, r("div", {
                    className: "aa-ItemContent"
                }, r("div", {
                    className: "aa-ItemIcon aa-ItemIcon--noBorder"
                }, r("svg", {
                    viewBox: "0 0 24 24",
                    fill: "currentColor"
                }, r("path", {
                    d: "M16.041 15.856c-0.034 0.026-0.067 0.055-0.099 0.087s-0.060 0.064-0.087 0.099c-1.258 1.213-2.969 1.958-4.855 1.958-1.933 0-3.682-0.782-4.95-2.050s-2.050-3.017-2.050-4.95 0.782-3.682 2.050-4.95 3.017-2.050 4.95-2.050 3.682 0.782 4.95 2.050 2.050 3.017 2.050 4.95c0 1.886-0.745 3.597-1.959 4.856zM21.707 20.293l-3.675-3.675c1.231-1.54 1.968-3.493 1.968-5.618 0-2.485-1.008-4.736-2.636-6.364s-3.879-2.636-6.364-2.636-4.736 1.008-6.364 2.636-2.636 3.879-2.636 6.364 1.008 4.736 2.636 6.364 3.879 2.636 6.364 2.636c2.125 0 4.078-0.737 5.618-1.968l3.675 3.675c0.391 0.391 1.024 0.391 1.414 0s0.391-1.024 0-1.414z"
                }))), r("div", {
                    className: "aa-ItemContentBody"
                }, r("div", {
                    className: "aa-ItemContentTitle"
                }, r(e.ReverseHighlight, {
                    hit: t,
                    attribute: "query"
                })))), r("div", {
                    className: "aa-ItemActions"
                }, r("button", {
                    className: "aa-ItemActionButton",
                    title: 'Fill query with "'.concat(t.query, '"'),
                    onClick: function(e) {
                        e.preventDefault(), e.stopPropagation(), n(t)
                    }
                }, r("svg", {
                    viewBox: "0 0 24 24",
                    fill: "currentColor"
                }, r("path", {
                    d: "M8 17v-7.586l8.293 8.293c0.391 0.391 1.024 0.391 1.414 0s0.391-1.024 0-1.414l-8.293-8.293h7.586c0.552 0 1-0.448 1-1s-0.448-1-1-1h-10c-0.552 0-1 0.448-1 1v10c0 0.552 0.448 1 1 1s1-0.448 1-1z"
                })))))
            }
        }
    }
    e.createQuerySuggestionsPlugin = function(e) {
        var t = m({
                getSearchParams: function() {
                    return {}
                },
                transformSource: function(e) {
                    return e.source
                },
                itemsWithCategories: 1,
                categoriesPerItem: 1
            }, e),
            u = t.searchClient,
            a = t.indexName,
            c = t.getSearchParams,
            l = t.transformSource,
            s = t.categoryAttribute,
            f = t.itemsWithCategories,
            p = t.categoriesPerItem;
        return {
            name: "aa.querySuggestionsPlugin",
            getSources: function(e) {
                var t = e.query,
                    r = e.setQuery,
                    n = e.refresh,
                    o = e.state;

                function i(e) {
                    r("".concat(e.query, " ")), n()
                }
                return [l({
                    source: {
                        sourceId: "querySuggestionsPlugin",
                        getItemInputValue: function(e) {
                            return e.item.query
                        },
                        getItems: function() {
                            return h({
                                searchClient: u,
                                queries: [{
                                    indexName: a,
                                    query: t,
                                    params: c({
                                        state: o
                                    })
                                }],
                                transformResponse: function(e) {
                                    e = e.hits[0];
                                    if (!t || !s) return e;
                                    var u = 0;
                                    return e.reduce(function(e, t) {
                                        var r = [t];
                                        if (u < f) {
                                            var n = (n = t, ((Array.isArray(s) ? s : [s]).reduce(function(e, t) {
                                                return e && e[t]
                                            }, n) || []).map(function(e) {
                                                return e.value
                                            }).slice(0, p));
                                            0 < n.length && u++;
                                            var o = function(e, t) {
                                                var r = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                                                if (!r) {
                                                    if (Array.isArray(e) || (r = function(e) {
                                                            if (e) {
                                                                if ("string" == typeof e) return d(e, void 0);
                                                                var t = Object.prototype.toString.call(e).slice(8, -1);
                                                                return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? d(e, void 0) : void 0
                                                            }
                                                        }(e)) || t && e && "number" == typeof e.length) {
                                                        r && (e = r);
                                                        var n = 0,
                                                            t = function() {};
                                                        return {
                                                            s: t,
                                                            n: function() {
                                                                return n >= e.length ? {
                                                                    done: !0
                                                                } : {
                                                                    done: !1,
                                                                    value: e[n++]
                                                                }
                                                            },
                                                            e: function(e) {
                                                                throw e
                                                            },
                                                            f: t
                                                        }
                                                    }
                                                    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                                                }
                                                var o, i = !0,
                                                    u = !1;
                                                return {
                                                    s: function() {
                                                        r = r.call(e)
                                                    },
                                                    n: function() {
                                                        var e = r.next();
                                                        return i = e.done, e
                                                    },
                                                    e: function(e) {
                                                        u = !0, o = e
                                                    },
                                                    f: function() {
                                                        try {
                                                            i || null == r.return || r.return()
                                                        } finally {
                                                            if (u) throw o
                                                        }
                                                    }
                                                }
                                            }(n);
                                            try {
                                                for (o.s(); !(i = o.n()).done;) {
                                                    var i = i.value;
                                                    r.push(m({
                                                        __autocomplete_qsCategory: i
                                                    }, t))
                                                }
                                            } catch (e) {
                                                o.e(e)
                                            } finally {
                                                o.f()
                                            }
                                        }
                                        return e.push.apply(e, r), e
                                    }, [])
                                }
                            })
                        },
                        templates: O({
                            onTapAhead: i
                        })
                    },
                    onTapAhead: i,
                    state: o
                })]
            },
            __autocomplete_pluginOptions: e
        }
    }, e.getTemplates = O, Object.defineProperty(e, "__esModule", {
        value: !0
    })
});