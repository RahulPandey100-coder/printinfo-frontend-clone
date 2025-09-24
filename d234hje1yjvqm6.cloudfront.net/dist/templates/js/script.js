! function(e) {
    function t() {
        l.setAttribute("content", p), u = !0
    }
    var a = navigator.userAgent;
    if (/iPhone|iPad|iPod/.test(navigator.platform) && /OS [1-9]_[0-9_]* like Mac OS X/i.test(a) && a.indexOf("AppleWebKit") > -1) {
        var n = e.document;
        if (n.querySelector) {
            var o, i, s, r, l = n.querySelector("meta[name=viewport]"),
                d = l && l.getAttribute("content"),
                c = d + ",maximum-scale=1",
                p = d + ",maximum-scale=10",
                u = !0;
            l && (e.addEventListener("orientationchange", t, !1), e.addEventListener("devicemotion", (function(a) {
                r = a.accelerationIncludingGravity, o = Math.abs(r.x), i = Math.abs(r.y), s = Math.abs(r.z), e.orientation && 180 !== e.orientation || !(o > 7 || (s > 6 && i < 8 || s < 8 && i > 6) && o > 5) ? u || t() : u && (l.setAttribute("content", c), u = !1)
            }), !1))
        }
    }
}(this);
var qq, ios = !1,
    isTextboxSearch = !0,
    classPrepend = "";

function loadNoPreviewImage(e, t) {
    if (t && t.length > 0) {
        t[0].remove();
        const e = t[1].srcset.split(","),
            a = new Image;
        a.addEventListener("error", (function() {
            t[1].remove()
        })), e.some((function(e) {
            return a.src = e, a.complete && !a.error
        }))
    }
    const a = e.parentNode;
    let n, o, i, {
            clientWidth: s,
            clientWidth: r
        } = a,
        l = parseInt(e.getAttribute("width")),
        d = parseInt(e.getAttribute("height"));
    0 !== d && !1 === isNaN(d) && (s = d), 0 !== l && !1 === isNaN(l) && (r = l), "rect" === e.getAttribute("data-image-shape") && (s = r / 2), n = r <= 150 || s <= 150 ? Math.min(r / 180, s / 180) : Math.min(r / 600, s / 600), o = (r - 600 * n) / 2, i = (s - 600 * n) / 2;
    let c = "",
        p = e.getAttribute("data-image-ext-type"),
        u = e.getAttribute("data-product-size");
    if (u) {
        c = `<svg width="${r}" height="${s}" xmlns="http://www.w3.org/2000/svg" >\n      <rect width="100%" height="100%" fill="#eae8e8"/>\n      <g transform="translate(50%, 50%) scale(${n})">\n      <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" style="fill:#808990;font-family:Arial;" font-size="${.166666667*r}px">\n      ${u.toUpperCase()}\n      </text>\n      </g>\n    </svg>`
    } else c = p ? `\n      <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" width="${r}" height="${s}" viewBox="0 0 ${r} ${s}">\n      <path style="stroke-width:0;fill:#eae8e8" d="M0 0h600v600H0z"/>\n      <g transform="translate(${o}, ${i}) scale(${n})">\n      <path d="m336.1 283.5-32.9-32.8c-.3-.3-.7-.5-1.2-.5h-38.8c-3.5 0-6.4 2.8-6.4 6.4v87.2c0 3.5 2.8 6.4 6.4 6.4h24.9c.9 0 1.6-.7 1.6-1.6s-.7-1.6-1.6-1.6h-24.9c-1.7 0-3.1-1.3-3.1-3.1v-87.2c0-1.7 1.3-3.1 3.1-3.1h36.4v26.6c0 3.4 2.8 6.2 6.2 6.2h27.5v29.5c0 .9.7 1.6 1.6 1.6s1.6-.7 1.6-1.6v-31.1c0-.4-.2-.9-.5-1.2Zm-33.1-3.6v-25l28 28h-25.1c-1.6 0-2.9-1.3-2.9-2.9Z" style="stroke-width:0;fill:#808990"/>\n      <g style="isolation:isolate" >\n        <text transform="translate(298.2 350)" style="isolation:isolate;fill:#808990;font-family:Arial;font-size:36.6px;font-weight:700"><tspan x="0" y="0">${p.toUpperCase()}</tspan></text>\n      </g>\n      </g>\n    </svg>\n    ` : `\n    <svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${s}" viewBox="0 0 ${r} ${s}">\n      <rect width="100%" height="100%" fill="#eae8e8" />\n      <g id="path-group" transform="translate(${o}, ${i}) scale(${n})">\n        <path fill="#808990" d="M314.5,271.6c4.4,0,7.9,3.6,7.9,7.9s-3.6,7.9-7.9,7.9-7.9-3.6-7.9-7.9,3.6-7.9,7.9-7.9ZM337.4,264v44.4l-12.7,9.9,14.6,14.6h0s1.4,1.6,1.4,1.6v-73.8h-72.6l3.3,3.4h65.9ZM333.5,341.4h-2s1,0,1,0h-72.6v-75.7l3.4,3.5v44.8l20-20,28.4,36.6,6-5.5,15.9,16.3ZM348.7,347.5l-2.4,2.4-8.5-8.7-16.8-17.2-57.7-59.1-3.4-3.5-8.7-8.9,2.4-2.3,10.2,10.4,3.3,3.4,56.6,57.9,14.5,14.8,10.6,10.8Z" />\n      </g>\n    </svg>\n  `;
    e.setAttribute("data-original-src", e.src);
    const m = new Blob([c], {
        type: "image/svg+xml"
    });
    e.src = URL.createObjectURL(m)
}

function initializeImagePlaceholders() {
    const e = document.querySelectorAll("img"),
        t = {
            attributes: !0,
            attributeFilter: ["src"]
        },
        a = new MutationObserver((e => {
            for (const t of e)
                if ("attributes" === t.type && "src" === t.attributeName) {
                    const e = t.target;
                    e.dataset.errorHandled && (e.dataset.errorHandled = "")
                }
        })),
        n = new IntersectionObserver(((e, n) => {
            e.forEach((e => {
                if (e.isIntersecting) {
                    const o = e.target,
                        i = o.closest("picture"),
                        s = i ? Array.from(i.querySelectorAll("source")) : [],
                        r = () => {
                            o.dataset.errorHandled || (loadNoPreviewImage(o, s), o.dataset.errorHandled = "true")
                        };
                    if (o.addEventListener("error", r), a.observe(o, t), o.complete && 0 === o.naturalWidth) {
                        let e = !0;
                        /\.svg(?:\?.*)?$/i.test(o.src) && /firefox|fxios/i.test(navigator.userAgent) && (e = !1), e && r()
                    }
                    n.unobserve(o)
                }
            }))
        }), {
            root: null,
            rootMargin: "200px",
            threshold: 0
        });
    e.forEach((e => {
        e.dataset.errorHandled || n.observe(e)
    }))
}
/iPhone|iPad|iPod/.test(navigator.platform) && /OS [1-9]_[0-9_]* like Mac OS X/i.test(navigator.userAgent) && navigator.userAgent.indexOf("AppleWebKit") > -1 && (ios = !0), jQuery(document).ready((function(e) {
    function t() {
        e(".selectpicker").selectpicker(), e("[data-toggle=tooltip]").tooltip({
            container: "body",
            trigger: ios ? "click" : "hover"
        }).on("shown.bs.tooltip", (function() {
            if (ios) {
                var t = e(this);
                setTimeout((function() {
                    t.tooltip("hide")
                }), 2e3)
            }
        })), a("popover"), n(), init_flipbook(), e(".form-control").each((function() {
            "" != e(this).val() && e(this).addClass("input-valid")
        })), initializeImagePlaceholders()
    }

    function a(t) {
        e("[data-bs-toggle=" + t + "]").popover({
            html: !0,
            sanitize: !1,
            content: function() {
                return e("#" + this.id + "_content").html()
            }
        }).on("shown.bs.popover", (function(o) {
            if ("popover-inner" != t) {
                var s = o.target;
                e(".opspop-loaded").each((function() {
                    this !== s && (e(this).removeClass("opspop-loaded"), e(this).trigger("click"))
                }))
            }
            e(this).addClass("opspop-loaded"), "undefined" != typeof Placeholders && Placeholders.enable(), e(".popover.show form").length && e(".popover.show").each((function() {
                e(this).find("form").validate(), i()
            })), n(), a("popover-inner")
        })).on("hide.bs.popover", (function(t) {
            var a = t.target;
            e(a).removeClass("opspop-loaded")
        })), e("html").on("mouseup", (function(a) {
            e(a.target).data("toggle") == t || e(a.target).closest("." + t).length || e(a.target).parent("[data-bs-toggle=" + t + "]").length || e(".opspop-loaded[data-bs-toggle=" + t + "]").trigger("click")
        }))
    }

    function n() {
        if (Fancybox.defaults.Hash = !1, Fancybox.defaults.on = {
                destroy: t => {
                    e("body").hasClass("fancybox-active") && e("body").removeClass("fancybox-active")
                }
            }, e('[data-fancybox-type="iframe"]').attr("data-bs-toggle", ""), Fancybox.bind("[data-bs-toggle=fancybox]", {
                Hash: !1,
                dragToClose: !1
            }), e(".fancybox").length > 0) var t = !1;
        null != e(".fancybox").attr("data-options") && "" != e(".fancybox").attr("data-options") && (t = !0), void 0 === ALLOW_FANCYBOX_THUMBNAIL || ALLOW_FANCYBOX_THUMBNAIL || (t = !1);
        var a = 0;
        Fancybox.bind("[data-fancybox]", {
            idleTime: !1,
            preventCaptionOverlap: !1,
            Hash: !1,
            infobar: !1,
            thumbs: {
                hideOnClose: !1,
                autoStart: t
            },
            clickOutside: !1,
            clickSlide: !1,
            touch: {
                vertical: "auto"
            },
            Toolbar: !1,
            loop: !1,
            click: !1,
            dragToClose: !1,
            closeButton: !1,
            Thumbs: {
                type: "classic",
                thumbTpl: (e, t, n) => {
                    var o = void 0 !== e.instance.slides[a] && void 0 !== e.instance.slides[a].pageLabel ? e.instance.slides[a].pageLabel : "";
                    return a++, '<button class="f-thumbs__slide__button" tabindex="0" type="button" aria-label="{{GOTO}}" data-carousel-index="%i"><img class="f-thumbs__slide__img" data-lazy-src="{{%s}}"  /></button><span class="custom_layout_page_title">' + o + "</span>"
                }
            },
            on: {
                init: t => {
                    const a = t.options.triggerEl;
                    if (a) {
                        const n = e(a).data("selected-index");
                        void 0 !== n && "" !== n && (t.options.startIndex = n)
                    }
                },
                "Carousel.selectSlide": (a, n, o) => {
                    if (element = o.triggerEl, title = "", t || (title = ""), page_label = e(element).data("page-label"), attribute_label = e(element).data("attribute-name"), text = caption_html = t = "", null != o.options && "" != o.options && (slideOptions = JSON.parse(o.options), t = slideOptions.baseClass), null != t && "" != t) {
                        "" != attribute_label && null != attribute_label && (text += attribute_label);
                        var i = e(element).next("div.fancydetails").html();
                        "" != i && null != i && (text += i), "" != e("#tempcontent_" + e(element).data("id")).html() && null != e("#tempcontent_" + e(element).data("id")).html() && (text += e("#tempcontent_" + e(element).data("id")).html()), "" != text && "&nbsp;" != text ? (caption_html += title, caption_html += text) : caption_html += title
                    } else caption_html = title;
                    "" != text && "<br>" !== caption_html && (document.querySelector(".fancybox__start-panel").innerHTML = caption_html)
                },
                initCarousel: (a, n) => {
                    if (title = "", element = a.options.triggerEl, t || (title = ""), page_label = e(element).data("page-label"), attribute_label = e(element).data("attribute-name"), text = caption_html = t = "", null != a.options && "" != a.options && (t = a.options), null != t && "" != t) {
                        "" != attribute_label && null != attribute_label && (text += attribute_label);
                        var o = e(element).next("div.fancydetails").html();
                        "" != o && null != o && (text += o), "" != e("#tempcontent_" + e(element).data("id")).html() && null != e("#tempcontent_" + e(element).data("id")).html() && (text += e("#tempcontent_" + e(element).data("id")).html()), "" != text && "&nbsp;" != text ? (caption_html += title, caption_html += text) : caption_html += title
                    } else caption_html = title;
                    if ("" != text) {
                        const e = document.createElement("div");
                        e.classList.add("fancybox__main-panel", "custom-fancybox-preview");
                        const t = document.createElement("div");
                        t.classList.add("fancybox__start-panel"), "<br>" !== caption_html && (t.innerHTML = caption_html, e.appendChild(t)), e.appendChild(a.carousel.container), e.appendChild(a.footer);
                        a.carousel.container.insertAdjacentHTML("afterend", '<span class="fancyboxPreviewFull btn bg-white py-2"><i class="fancybox-custom-preview fa-regular fa-expand"></i></span>'), a.container.append(e)
                    }
                    const i = document.createElement("div");
                    i.innerHTML = a.options.tpl.closeButton, a.carousel.container.after(i), e(".fancybox__content").css("height", "auto")
                },
                destroy: e => {
                    a = 0
                }
            }
        })
    }
    if (updateCSRFToken(), window.init_plugins = t, t(), e(document).on("click", ".common-post-action", (function(t) {
            t.preventDefault();
            let a = e(this).data("target"),
                n = e(this).data("param"),
                o = e(this);
            if (o.hasClass("reorder") || o.hasClass("reorder_design")) {
                if (o.data("clicked")) return;
                o.data("clicked", !0).append('<span class="ld ld-ring ld-spin ms-2" role="presentation"></span>')
            }
            n.startsWith("?") && (n = n.substring(1)), e.ajax({
                url: a,
                type: "POST",
                data: n,
                success: function(e) {
                    let t = JSON.parse(e);
                    void 0 !== t.redirect_page && "" != t.redirect_page ? window.location.href = t.redirect_page : location.reload()
                }
            })
        })), e("body").on("focus", "input.form-control, textarea.form-control", (function() {
            e(this).addClass("input-valid")
        })).on("focusout", "input.form-control, textarea.form-control", (function() {
            "" == e(this).val() && e(this).removeClass("input-valid")
        })).on("click", (function(t) {
            var a = e("#navbarText").hasClass("show");
            e(t.target).closest("#navbarText").length || e(t.target).is("#navbarText") || !0 !== a || e("#navbarText").collapse("toggle")
        })).on("click", ".bootboxconfirmcommon", (function(t) {
            return t.preventDefault(), msg = e(this).data("bootboxconfirm"), href = e(this).attr("href"), bootbox.confirm({
                message: msg,
                buttons: {
                    confirm: {
                        label: COMMON_OK,
                        className: "btn-primary"
                    },
                    cancel: {
                        label: COMMON_CANCEL,
                        className: "btn-secondary"
                    }
                },
                callback: function(e) {
                    e && (window.location = href)
                }
            })
        })).on("click", ".common-delete-action", (function(t) {
            t.preventDefault();
            let a = e(this).data("bootboxconfirm"),
                n = e(this).data("target"),
                o = e(this).data("param");
            o.startsWith("?") && (o = o.substring(1));
            let i = e(this).data("callback");
            return bootbox.confirm({
                message: a,
                buttons: {
                    confirm: {
                        label: COMMON_OK,
                        className: "btn-primary"
                    },
                    cancel: {
                        label: COMMON_CANCEL,
                        className: "btn-secondary"
                    }
                },
                callback: function(t) {
                    t && e.ajax({
                        url: n,
                        type: "POST",
                        data: o,
                        success: function(e) {
                            let t = JSON.parse(e);
                            if ("function" == typeof window[i]) return window[i](t), !1;
                            void 0 !== t.redirect_page && "" != t.redirect_page ? window.location.href = t.redirect_page : location.reload()
                        }
                    })
                }
            })
        })), e("body").on("click", ".password_toggle", (function(t) {
            var a = e(this).siblings('input[type="password"]').attr("type");
            e(this).find(".pwd-icon").toggleClass("fa-eye fa-eye-slash"), "password" == a ? e(this).siblings('input[type="password"]').attr("type", "text") : e(this).siblings('input[type="text"]').attr("type", "password"), t.stopPropagation()
        })), e(".date").each((function() {
            var t = e(this),
                a = "YYYY-MM-DD",
                n = {
                    ignoreReadonly: !0,
                    allowInputToggle: !0,
                    useCurrent: !1,
                    locale: FRONT_DATE_LOCALE
                };
            void 0 !== t.data("date-format") && (a = t.data("date-format"), n.format = a), null != t.find(".datetimepicker-input").val() && (n.date = moment(t.find(".datetimepicker-input").val(), a)), null != t.data("min-date") && (n.minDate = moment(t.data("min-date"), a)), null != t.data("max-date") && (n.maxDate = moment(t.data("max-date"))), void 0 !== t.data("disable-dates") && (n.disabledDates = t.data("disable-dates").split(",").map((e => moment(e, a)))), void 0 !== t.data("disable-days-week") && (n.daysOfWeekDisabled = t.data("disable-days-week").toString().split(",")), t.datetimepicker(n)
        })), e(".dropdown-submenu").hover((function() {
            e(this).addClass("active")
        }), (function() {
            e(this).removeClass("active")
        })), 0 == IS_ADVANCE_SEARCH_ENABLE) {
        var o = new Bloodhound({
            datumTokenizer: Bloodhound.tokenizers.obj.whitespace("name"),
            queryTokenizer: Bloodhound.tokenizers.whitespace,
            remote: {
                url: "/search.php?q=%QUERY",
                wildcard: "%QUERY",
                filter: function(e) {
                    return window.redirection_link = e[0].redirect_link, window.search_query = e[0].search_query, e
                }
            }
        });
        e(".typeahead").on("keyup", (function(t) {
            if (13 == t.which) {
                let t = e(".tt-more").attr("href");
                "" != t && null != t && (window.location.href = t)
            }
        })), e(".typeahead").typeahead({
            hint: !0,
            highlight: !0,
            minLength: 3,
            classNames: {
                menu: "tt-dropdown-menu",
                cursor: "tt-is-under-cursor"
            }
        }, {
            name: "products",
            display: "name",
            source: o,
            templates: {
                suggestion: function(e) {
                    return '<div><a href="' + e.link + '">' + e.name + "</a></div>"
                },
                footer: function(e) {
                    return '<div style="border-top:1px solid #ccc;" class="tt-suggestion tt-selectable"><a href="/advance_search.php?search_section=1&amp;search_val=' + e.query + '" class="tt-more" style="white-space: normal;">' + MORE_SEARCH + e.query + "</a></div>"
                },
                notFound: function(e) {
                    return '<div style="border-top:1px solid #ccc;" class="tt-suggestion tt-selectable"><a href="/advance_search.php?search_section=1&amp;search_val=' + e.query + '" class="tt-more" style="white-space: normal;">' + MORE_SEARCH + e.query + " </a></div>"
                }
            }
        }).bind("typeahead:select", (function(e, t) {
            window.location.href = t.link
        })).on("keypress", (function(t) {
            13 == t.which && e(".tt-more").length > 0 && (window.location.href = e(".tt-more").attr("href"))
        }))
    }

    function i() {
        e("[type=password]").keypress((function(t) {
            var a = e(this),
                n = e(".tooltip").is(":visible"),
                o = String.fromCharCode(t.which);
            o.toUpperCase() !== o || o.toLowerCase() === o || t.shiftKey ? n && a.tooltip("hide") : n || a.tooltip("show"), a.blur((function(e) {
                a.tooltip("hide")
            }))
        }))
    }
    if (i(), window.subscriber_validate = function(t) {
            e("#user_subscribe_" + t).validate({
                submitHandler: function(a) {
                    if (("1" == ENABLE_TERM_CONDITION_CHECKBOX_WITH_VALUE || "2" == ENABLE_TERM_CONDITION_CHECKBOX_WITH_VALUE) && 0 == validate_term_agree_checkbox(!0, "comment_agree_chk")) return !1;
                    var n = e("#sub_emailAddress_" + t);
                    if (n.html('<i class="fa fa-refresh fa-spin"></i>'), "", void 0 !== e("#subfirst_name_" + t).val()) e("#subfirst_name_" + t).val();
                    if ("", void 0 !== e("#sublast_name_" + t).val()) e("#sublast_name_" + t).val();
                    e.ajax({
                        type: "POST",
                        data: {
                            email: e("#subemail_address_" + t).val(),
                            firstname: e("#subfirst_name_" + t).val(),
                            lastname: e("#sublast_name_" + t).val()
                        },
                        url: "/subscription_action.php",
                        success: function(a) {
                            "1" == a ? n.removeClass("text-danger error-block").addClass("success-block text-success").html("<span>" + COMMON_EMAIL_ADDED + "</span>").fadeOut(5e3).fadeIn(1e3, (function() {
                                n.removeClass("text-success").html("&nbsp;")
                            })) : n.html("<span>" + a + "</span>"), "2" == ENABLE_TERM_CONDITION_CHECKBOX_WITH_VALUE && e("#comment_agree_chk").prop("checked", !1), "1" == ENABLE_TERM_CONDITION_CHECKBOX_WITH_VALUE && e("#comment_agree_chk").prop("checked", !0), e("#subfirst_name_" + t).val("").focus(), e("#sublast_name_" + t).val(""), e("#subemail_address_" + t).val(""), e("#subfirst_name_" + t).parents(".form-group").removeClass("has-success"), e("#sublast_name_" + t).parents(".form-group").removeClass("has-success"), e("#subemail_address_" + t).parents(".form-group").removeClass("has-success")
                        }
                    })
                }
            })
        }, e.cookie("OPEN_DEPT_MODAL") && e("#defaultaddModal").length) new bootstrap.Modal(document.getElementById("defaultaddModal"), {}).show();
    if (e.cookie("notallow_checkout") && (e.bootstrapGrowl(MANAGER_NOT_ALLOWED_TO_CHECKOUT, {
            type: "danger",
            delay: 3e3
        }), e.removeCookie("notallow_checkout", {
            path: "/"
        })), e.cookie("OPEN_DEPT_APPROVAL_PENDING_ORDER_MODAL")) {
        if (e("#defaultaddModal").length) new bootstrap.Modal(document.getElementById("defaultaddModal"), {}).show();
        e.removeCookie("OPEN_DEPT_APPROVAL_PENDING_ORDER_MODAL")
    }
    if (e.cookie("OPEN_ORDER_REVIEW_MODAL")) {
        if (e("#orderReview").length) new bootstrap.Modal(document.getElementById("orderReview"), {}).show();
        e.removeCookie("OPEN_ORDER_REVIEW_MODAL")
    }
    if (e.cookie("OPEN_COMPANY_INFORMATION_MODAL")) {
        if (e("#companyInformation").length) new bootstrap.Modal(document.getElementById("companyInformation"), {}).show();
        e.removeCookie("OPEN_COMPANY_INFORMATION_MODAL")
    }
    if (e.cookie("OPEN_SSO_EMAIL_ID_CONFIRM_MODAL")) {
        if (e("#sso_vspagy_emailid").length) new bootstrap.Modal(document.getElementById("sso_vspagy_emailid"), {}).show();
        e.removeCookie("OPEN_SSO_EMAIL_ID_CONFIRM_MODAL")
    }
    if (e.cookie("not_pricefound")) {
        var s = e.cookie("not_pricefound");
        e.bootstrapGrowl(s, {
            type: "danger",
            delay: 3e3
        }), e.removeCookie("not_pricefound", {
            path: "/"
        })
    }
    if (e(".email_validate").on("blur change", (function(t) {
            var a = e.trim(e(this).val());
            e(this).val(a)
        })), "Yes" == BOTTOM_TO_TOP_ARROW && (e(".scroll-top").click((function() {
            return e("body,html").animate({
                scrollTop: 0
            }, 1e3), !1
        })).hide(), e(window).scroll((function() {
            e(this).scrollTop() > 0 ? e(".scroll-top").fadeIn() : e(".scroll-top").fadeOut()
        }))), e.cookie("flashmsg") && (e.each(e.parseJSON(e.cookie("flashmsg")), (function(t, a) {
            e.each(a, (function(a, n) {
                if (-1 == t.indexOf("_inline")) {
                    var o = 3e3;
                    "danger" == t && (o = -1), e.bootstrapGrowl(n, {
                        type: t,
                        delay: o
                    })
                } else html = '<div class="mt12 alert alert-' + t.split("_")[0] + '" role="alert"><button type="button" class="close" data-bs-dismiss="alert" aria-label="Close"><span aria-hidden="true">&times;</span></button>' + n + "</div>", e(html).insertBefore(".page-header")
            }))
        })), e.removeCookie("flashmsg", {
            path: "/"
        })), e("body").on("click", "#search-toggle-btn", (function() {
            if (classPrepend = "modal-", 0 == IS_ADVANCE_SEARCH_ENABLE) e(".search-toggle").fadeToggle();
            else {
                if ("none" == TRENDING_SEARCH_CONFIGURATION) e("#" + classPrepend + "after-search").removeClass("d-none");
                else {
                    let t = "#" + classPrepend + "before-search ." + classPrepend + "search-products-result";
                    e(t + " ." + classPrepend + "products-list").is(":empty") && 0 == e(t + " .no-result").length && (e(t + " ." + classPrepend + "products-list").html(""), e(t + " .categories-list").html(""), getTrendingProductsData(), showHideSearchData("before")), 0 == e(t + " .no-result").length || e(t + " ." + classPrepend + "products-list").is(":empty") || showHideSearchData("before")
                }
                e("#advanceSearch").modal("show"), e("#searchModalTabs span:first").tab("show")
            }
            isTextboxSearch = !1
        })), e("body").delegate(".fancybox-calendar-split-preview .fancybox-thumbs ul > li", "click", (function(t) {
            t.preventDefault(), e(".fancybox-thumbs ul li").removeClass("fancybox-thumbs-active"), e(this).addClass("fancybox-thumbs-active");
            var a = e(this).parents(".fancybox-thumbs").siblings(".fancybox-inner").find(".bb-nav-next").parents("nav").siblings(".bb-bookblock"),
                n = e(this).data("index");
            return a.bookblock("jump", n + 1), !1
        })), e("body").delegate(".fancybox-calendar-split-preview .fancybox-inner .fancybox-navigation .fancybox-arrow", "click", (function(t) {
            t.preventDefault();
            var a = e(this).parents(".fancybox-inner").find(".bb-nav-next").parents("nav").siblings(".bb-bookblock"),
                n = "prev";
            e(this).hasClass("fancybox-arrow--right") && (n = "next", e(this).siblings(".fancybox-arrow--left").removeAttr("disabled"));
            var o = a.children(".bb-item");
            return e.each(o, (function() {
                if ("block" == e(this).css("display")) {
                    var t = e(this).attr("class"),
                        a = 1;
                    if ("" != (t = t.trim("bb-item"))) a = t.split("-")[2];
                    "prev" == n && (a -= 2), e(".fancybox-calendar-split-preview .fancybox-thumbs ul li[data-index=" + a + "]").trigger("click")
                }
            })), !1
        })), e(".canvas2dthumb").on("load", (function() {
            $leftRatio = e(this).parents("a:first").find(".leftratio").val(), $topRatio = e(this).parents("a:first").find(".topratio").val(), $imgW = e(this).width(), $imgH = e(this).height(), $newLeft = $leftRatio * $imgW, $newtop = $topRatio * $imgH, e(this).parents("a:first").find(".thumbCanvasMax").css({
                "--x": $newLeft + "px",
                "--y": $newtop + "px",
                opacity: "1"
            })
        })).each((function() {
            e(this).addClass("thumbCanvasbox"), this.complete && e(this).trigger("load")
        })), e(".canvas2dLarge").on("click", (function() {
            var t = e(this);
            setTimeout((function() {
                $leftRatio = t.find(".leftratio").val(), $topRatio = t.find(".topratio").val(), $imgW = e(".fancybox__image").width(), $imgH = e(".fancybox__image").height(), $newLeft = $leftRatio * $imgW, $newtop = $topRatio * $imgH, e(".fancybox__image").addClass("thumbCanvasbox"), e(".fancybox__image").css({
                    "--x": $newLeft + "px",
                    "--y": $newtop + "px",
                    opacity: "1"
                })
            }), 150)
        })), e("form").submit((function() {
            e(this).valid() && e(".datetimepicker-input, .date").length > 0 && e(".datetimepicker-input, .date").each((function() {
                let t = this.value;
                if ("" != t) {
                    let a = e(this).attr("data-date-format");
                    void 0 === a && (a = "YYYY-MM-DD"), this.value = moment(t, a).locale("en").format(a)
                }
            }))
        })), e("#thechoices, #order_status_search,#show_fav, #date_filter, .favoritebtn, #department_name").on("change", (function() {
            e(".search_btn").click()
        })), e(".input_reset").on("click", (function() {
            e(".search_txt").val(""), e(".search_btn").click()
        })), e(".search_txt").on("keyup", (function() {
            this.value.length > 0 ? e(".input_reset").removeClass("d-none") : e(".input_reset").addClass("d-none")
        })), e("body").on("keypress", "#order_search", (function(t) {
            13 === t.which && (t.preventDefault(), e(".search_btn").click())
        })), e("body").on("click", ".fancyboxPreviewFull", (function() {
            e(".fancybox-custom-preview").hasClass("fa-expand") ? (e(".fancybox__main-panel").addClass("fancybox-full-preview"), e(".fancybox-custom-preview").removeClass("fa-expand"), e(".fancybox-custom-preview").addClass("fa-compress fa-lg")) : (e(".fancybox__main-panel").removeClass("fancybox-full-preview"), e(".fancybox-custom-preview").removeClass("fa-compress fa-lg"), e(".fancybox-custom-preview").addClass("fa-expand"))
        })), e(document).on("click", '[data-fancybox-type="iframe"]', (function(t) {
            t.preventDefault();
            let a = e(this).attr("href");
            Fancybox.show([{
                src: a,
                type: "iframe",
                autoSize: !1
            }])
        })), "undefined" != typeof recent_view && 1 == recent_view && userID > 0 && loadRecentlyViewedProducts(userID), 1 == PHONE_NUMBER_VALIDATION) {
        var r = PHONE_NUB_REQUIRED.split("-")[1];
        e.validator.addMethod("validatePhone", (function(t, a) {
            if (2 == r && "" == t) return !0;
            var n = window.intlTelInput.getInstance(a);
            if (void 0 !== n.getSelectedCountryData().dialCode && n.isValidNumber()) {
                var o = n.getNumber(),
                    i = n.getSelectedCountryData().dialCode,
                    s = new RegExp("^(\\+*)(" + i + ")"),
                    l = o.replace(s, "");
                return e(a).val(l), !0
            }
            return e.isEmptyObject(n.getSelectedCountryData()), !1
        }), e.validator.format(INVALID_PHONE_NUMBER))
    } else e.validator.addMethod("validatePhone", (function(e, t) {
        return !0
    }));
    if ("1" == billing_address_editable && "1" == shipping_address_editable && e.cookie("shopping_accordion", "shipping"), e(document).on("click", (function(t) {
            e(".opspop-loaded").each((function() {
                const a = e(this),
                    n = e(".popover");
                a.is(t.target) || 0 !== a.has(t.target).length || 0 !== n.has(t.target).length || bootstrap.Popover.getInstance(this) ? .hide()
            }))
        })), "undefined" != typeof autocomplete && "undefined" != typeof getAlgoliaResults && "undefined" != typeof createQuerySuggestionsPlugin && "undefined" != typeof ALGOLIA_QUERIES_FILTERS && "" != ALGOLIA_QUERIES_FILTERS) {
        e(window).width() < 1024 && e(".search_dynamic").remove();
        const t = algoliasearch("CC18AURPJQ", "5cda598abd9718e53445ea2609d1285b"),
            a = ALGOLIA_QUERIES_FILTERS.replace(/product/g, "category");
        var l = new URL(window.location.href).origin + "/";
        const n = createQuerySuggestionsPlugin({
                searchClient: t,
                indexName: "printstop_index_query_suggestions",
                getSearchParams: ({
                    state: e
                }) => ({
                    hitsPerPage: e.query ? 5 : 10
                }),
                transformSource: ({
                    source: e,
                    onTapAhead: t
                }) => ({ ...e,
                    getItemUrl: ({
                        item: e
                    }) => l + `advance_search.php?search=${e.query}`,
                    templates: { ...e.templates,
                        item(t) {
                            const {
                                item: a,
                                html: n
                            } = t;
                            return n `<a
                      class="aa-ItemLink"
                      href="${l}advance_search.php?search=${a.query}">
                      ${e.templates.item(t).props.children}
                    </a>`
                        }
                    }
                })
            }),
            o = window.location.protocol + "//" + window.location.hostname + "/";
        autocomplete({
            container: "#autocomplete",
            placeholder: "Search",
            insights: !0,
            plugins: [n],
            onSubmit({
                state: e,
                event: t
            }) {
                t.preventDefault(), "" != e.query && (window.location.href = l + `advance_search.php?search=${e.query}`)
            },
            getSources: ({
                query: e
            }) => [{
                sourceId: "products",
                getItems: () => getAlgoliaResults({
                    searchClient: t,
                    queries: [{
                        indexName: "printstop_index",
                        query: e,
                        filters: ALGOLIA_QUERIES_FILTERS
                    }]
                }),
                templates: {
                    header: ({
                        html: e
                    }) => e `
                              <span className="aa-SourceHeaderTitle">Products </span>
                              <div className="aa-SourceHeaderLine" />`,
                    item({
                        item: e,
                        components: t,
                        html: a
                    }) {
                        var n = a `<div class="aa-ItemWrapper">
                                  <a className="aa-ItemLink" href="${o+e.url}" >
                                  <div class="aa-ItemContent">
                                      <div class="aa-ItemIcon aa-ItemIcon--picture aa-ItemIcon--alignTop" >
                                      <img src="${e.image}" alt="${e.name}" width="40" height="40" />
                                      </div>
  
                                      <div class="aa-ItemContentBody">
                                      <div class="aa-ItemContentTitle">
                                      <strong>${e.name}</strong>${" - "} ${e.long_description}
                                      </div>
                                      <div class="aa-ItemContentDescription">
                                          By <strong>${e.brand_name}</strong> in ${" "}
                                          <strong>${e.categories[0]}</strong>
                                      </div>
                                      <div class="aa-ItemContentDescription">
                                          <strong> Rs  : ${e.price}</strong>
                                      </div>
                                      </div>
                                  </div>
                                  </a>
                                  </div>`;
                        if ("" == e.brand_name) n = a `<div class="aa-ItemWrapper">
                                  <a className="aa-ItemLink" href="${o+e.url}" >
                                  <div class="aa-ItemContent">
                                      <div class="aa-ItemIcon aa-ItemIcon--picture aa-ItemIcon--alignTop" >
                                      <img src="${e.image}" alt="${e.name}" width="40" height="40" />
                                      </div>
  
                                      <div class="aa-ItemContentBody">
                                      <div class="aa-ItemContentTitle">
                                      <strong>${e.name}</strong>${" - "} ${e.long_description}
                                      </div>
                                      <div class="aa-ItemContentDescription">
                                          <strong>${e.categories[0]}</strong>
                                      </div>
                                      <div class="aa-ItemContentDescription">
                                          <strong> Rs  : ${e.price}</strong>
                                      </div>
                                      </div>
                                  </div>
                                  </a>
                                  </div>`;
                        return n
                    },
                    noResults: () => "No products for this query."
                }
            }, {
                sourceId: "category",
                getItems: () => getAlgoliaResults({
                    searchClient: t,
                    queries: [{
                        indexName: "printstop_index",
                        query: e,
                        params: {
                            hitsPerPage: 3,
                            attributesToSnippet: ["name:3"],
                            snippetEllipsisText: "…",
                            filters: a
                        }
                    }]
                }),
                templates: {
                    header: ({
                        html: e
                    }) => e `
                              <span className="aa-SourceHeaderTitle">Products Categories</span>
                              <div className="aa-SourceHeaderLine" />`,
                    item: ({
                        item: e,
                        components: t,
                        html: a
                    }) => a `
                                  <a className="aa-ItemLink" href="${o+e.url}" >
                                  <div class="aa-ItemWrapper">
                                  <div class="aa-ItemContent">
                                      <div class="aa-ItemContentBody">
                                      <div class="aa-ItemContentDescription">                   
                                          <strong>${e.name}</strong>
                                      </div>
                                      </div>
                                  </div>
                                  </div> </a>`
                }
            }],
            render({
                children: e,
                render: t,
                html: a
            }, n) {
                t(a `<div class="aa-SomeResults">${e}</div>`, n)
            },
            renderNoResults({
                children: e,
                render: t,
                html: a
            }, n) {
                t(a `<div class="aa-NoResults">${e}</div>`, n)
            }
        })
    }
    e(document).on("click", "#saveCompanyDetails", (function(t) {
        if (t.preventDefault(), !e("#FrmCompanyInfo").valid()) return !1;
        var a = e("#companysize").val(),
            n = e("#company_name").val(),
            o = e("#phone_profile").val(),
            i = e("#countryIsoCodeProfile").val(),
            s = new URLSearchParams(window.location.search),
            r = !1;
        if (s.has("backurl")) r = s.get("backurl");
        jQuery.ajax({
            type: "POST",
            url: "/user_login.php",
            data: {
                company_size: a,
                company_name: n,
                action: "saveCompanyDetails",
                phone_number: o,
                country_iso_code: i
            },
            success: function(t) {
                "success" == t && (e.bootstrapGrowl(PS_COMPANY_DETAILS_MESSAGE, {
                    type: "success",
                    delay: 3e3
                }), 0 != r ? window.location.href = r : window.location.reload(!0))
            }
        })
    })), e("body").on("click", "#saveSsoEmailConfirm", (function(t) {
        t.preventDefault(), e("#FrmSsoEmailConfirm").valid() && e.ajax({
            url: SITE_URL + FILE_PROFILE,
            type: "POST",
            async: !1,
            dataType: "json",
            data: "sso_email=" + e("#sso_email").val() + "&updateSsoEmail=true",
            success: function(t) {
                "success" == t.msg ? (e.bootstrapGrowl(t.response, {
                    type: "success",
                    delay: 3e3
                }), setTimeout((function() {
                    e.removeCookie("OPEN_SSO_EMAIL_ID_CONFIRM_MODAL"), location.reload()
                }), 500)) : "error" == t.msg && e.bootstrapGrowl(t.response, {
                    type: "danger",
                    delay: 3e3
                })
            }
        })
    }))
}));
var oldOpen = XMLHttpRequest.prototype.open,
    oldSend = XMLHttpRequest.prototype.send;

function updateCSRFToken() {
    $(document).find("form").each((function() {
        if (void 0 !== $(this).attr("method") && "POST" === $(this).attr("method").toUpperCase())
            if (0 === $(this).find("input[name='" + CSRF_TOKEN_NAME + "']").length) {
                let e = $("<input>").attr("type", "hidden").attr("name", CSRF_TOKEN_NAME).attr("value", getCSRFToken());
                $(this).append(e)
            } else $(this).find("input[name='" + CSRF_TOKEN_NAME + "']").val(getCSRFToken())
    }))
}

function getCSRFToken() {
    return document.querySelector('meta[name="csrf-token"]').getAttribute("content")
}

function getCookie(e) {
    const t = encodeURIComponent(e) + "=",
        a = document.cookie ? document.cookie.split(";") : [];
    for (let e = 0; e < a.length; e++) {
        let n = a[e].trim();
        if (0 === n.indexOf(t)) return decodeURIComponent(n.substring(t.length))
    }
    return null
}

function trim(e) {
    if (e) {
        for (;
            " " == e.substring(0, 1);) e = e.substring(1, e.length);
        for (;
            " " == e.substring(e.length - 1, e.length);) e = e.substring(0, e.length - 1)
    }
    return e
}

function NumericValidation(e) {
    var t;
    if (8 != (t = e.keyCode ? e.keyCode : e.Which ? e.Which : e.charCode) && 9 != t) return !(t < 48 || t > 57) || 37 == t || 39 == t || 13 == t || 35 == t || 36 == t || 46 == t
}

function default_on_submit() {
    var e, t = new Array;
    for (t = getElementByClass("qq-upload-fail"), e = 0; e < t.lenght; e++) t[e].style.display = "none"
}

function getElementByClass(e, t) {
    t || (t = document.getElementsByTagName("body")[0]);
    for (var a = [], n = new RegExp("\\b" + e + "\\b"), o = t.getElementsByTagName("*"), i = 0, s = o.length; i < s; i++) n.test(o[i].className) && a.push(o[i]);
    return a
}

function removeFile(e, t, a) {
    "" != e && "" != t || bootbox.alert("Not enough parameters");
    var n = $("#" + t).val();
    "" == n && bootbox.alert("File name not found"), bootbox.confirm(COMMON_ALERT_DELETE, (function(o) {
        if (o) {
            extraparam = "";
            var i = t.split("_");
            void 0 !== a && "yes" == a && (extraparam = "&file_type=cloud", "quote_design_upload" == e && (extraparam += "&extra_id=" + i[3])), "quote_design_upload" == e && (extraparam += "&element_id=" + i[2]), $.ajax({
                url: "/" + SITE_UPLOAD_AJAX_DIRECTORY + FILE_COMMON_UPLOAD,
                data: "file_name=" + n + "&page=" + e + "&action=delete" + extraparam,
                success: function(n) {
                    "quote_design_upload" == e ? (void 0 !== a && "yes" == a ? ($(".uppyTopUpload_" + i[2] + "_" + i[3]).addClass("d-none"), $(".uppyAddFile_" + i[2] + "_" + i[3]).find(".uppy-Dashboard-browse").prepend($("#clfile_" + i[2] + "_" + i[3])), $(".uppyTopUpload_" + i[2] + "_" + i[3]).find(".top-upload #clfile_" + i[2] + "_" + i[3]).remove(), $("#showuploadfile" + i[2] + "_" + i[3]).html(""), $(".uppyAddFile_" + i[2] + "_" + i[3]).attr("style", "display: unset"), $(".uppyList_" + i[2] + "_" + i[3]).attr("style", "display: none"), $(".success_msg_" + i[2] + "_" + i[3]).html(""), "1" == i[3] && $("#upload_file_" + i[2]).val("")) : ($("#filename_" + i[2]).html(""), $("#upload_file_" + i[2]).val(""), $("#optfiles_" + i[2]).val(""), $("#showuploadfile").html(""), $("#upload_quote_" + i[2]).find(".uppy_DashboardContent_bar, .showuploadfile").addClass("d-none"), $("#upload_quote_" + i[2]).find(".uppy-Dashboard-AddFiles-title").removeClass("d-none")), $("#upload_quote_" + i[2] + " .fileUploadQueue").html(""), $("#upload_quote_" + i[2] + " .showuploadfile").html(""), jQuery("#dragdrop_upload_quote_" + i[2]).length > 0 && jQuery("#dragdrop_upload_quote_" + i[2]).removeClass("d-none")) : (jQuery("#dragdrop_select_file").removeClass("d-none"), $(".qq-upload-list").html(""), $("#showuploadfile").html("")), $("#" + t).val("")
                }
            })
        }
    }))
}
XMLHttpRequest.prototype.open = function(e, t, a, n, o) {
    this._method = e, this._url = t, this.isSameOrigin(this._url) && "GET" === e && t.startsWith("blob:") && (a = !0), oldOpen.call(this, e, t, a, n, o)
}, XMLHttpRequest.prototype.send = function(e) {
    this.isSameOrigin(this._url) && ("POST" === this._method.toUpperCase() && this.setRequestHeader("x-csrf-token", getCSRFToken()), this.addEventListener("loadend", (function() {
        updateCSRFToken()
    }))), oldSend.call(this, e)
}, XMLHttpRequest.prototype.isSameOrigin = function(e) {
    try {
        return new URL(e, window.location.origin).origin === window.location.origin
    } catch (e) {
        return !1
    }
};
var digitsOnly = /[1234567890]/g,
    floatOnly = /[0-9\.-]/g,
    floatminusOnly = /[-\0-9\.-]/g,
    alphaOnly = /[^0-9]+$/,
    alphanum_uscore = /[A-Za-z0-9_`~!@#$%^*()\-+{}:?|\/\\\[\]\.]/g;

function restrictCharacters(e, t, a) {
    if (!t) t = window.event;
    t.keyCode ? code = t.keyCode : t.which && (code = t.which);
    var n = String.fromCharCode(code),
        o = t.keyCode,
        i = t.charCode,
        s = "8,9,13,16,17,20,27,33,34,35,36,37,38,39,40,45,46,144";
    return !!(-1 != (s = "," + s + ",").indexOf("," + o + ",") && 0 == i || n.match(a))
}

function isNumber(e, t) {
    for (numdecs = 0, i = 0; i < e.length; i++) {
        if (mychar = e.charAt(i), !(mychar >= "0" && mychar <= "9" || "." == mychar)) return t;
        "." == mychar && numdecs++
    }
    return numdecs > 1 ? t : ""
}

function CurrencyFormat(e, t) {
    if (IS_PRICE_VISIBLE) {
        var a, n, o = leftSymbol;
        "ship" != t && e < 0 && (e = 0), a = e, priceValue > 0 && (a = priceValue * e);
        var i = (n = (a = Number(a)).numberFormat(JS_FORMAT)).split(".");
        if (IntAmount = i[0].replace(/\,/g, ""), "ship" == t ? IntAmount > 0 ? (i[0] = i[0].replace(/\,/g, thousandSeprator), i[0] = i[0].replace(/^[0]+/g, "")) : 0 == IntAmount ? i[0] = 0 : (i[0] = i[0].replace(/\,/g, thousandSeprator), i[0] = i[0].replace(/^[0]+/g, "")) : IntAmount > 0 ? (i[0] = i[0].replace(/\,/g, thousandSeprator), i[0] = i[0].replace(/^[0]+/g, "")) : i[0] = 0, (n = i.join(decimalSeperator)) < 0 && "ship" == t) {
            var s = n.split("-");
            tamount = s[1], tamount = tamount.replace(/^[0]+/g, ""), DisplayAmount = "-" + o + tamount + rightSymbol
        } else DisplayAmount = o + n + rightSymbol;
        return DisplayAmount
    }
    return CORPORATE_PRICE_TEXT
}

function htmlDecode(e) {
    return jQuery("<div/>").html(e).text()
}

function isCurrencyNumber(e) {
    for (numdecs = 0, i = 0; i < e.length; i++) {
        if (mychar = e.charAt(i), !(mychar >= "0" && mychar <= "9" || mychar == COMMON_CURRENCY_DECIMAL_POINT || "." == mychar)) return !1;
        mychar != COMMON_CURRENCY_DECIMAL_POINT && "." != mychar || numdecs++
    }
    return !(numdecs > 1)
}

function createS3Uploader(e, t, a, n, o, i, s, r, l) {
    t.oncomplete = o, t.uploaderOnsubmit = n, t.onAllComplete = l;
    var d = "{" + t.params + "}",
        c = (d = "{" + t.params + ',"element_id":"' + e + '"}', $("#rdo_size").val());
    if ("" != c && null != c) d = "{" + t.params + ',"element_id":"' + e + '","size_id":"' + c + '"}';
    var p = {},
        u = jQuery.parseJSON(d);
    for (var m in t.uploaderParams) p[m] = $(t.uploaderParams[m]).val();
    for (var m in p.s3params = function() {
            return u
        }, t.uploaderParams) $(t.uploaderParams[m]).change((function() {
        p[m] = $(t.uploaderParams[m]).val(), uploader[e].setParams(p)
    }));
    let h = {
        element: document.getElementById(e),
        configuration: t
    };
    e.data = t, void 0 === window.uploader && (window.uploader = []), window.uploader[e] = new opsUploader(h, 2), window.uploader[e].init(), window.uploader[e].generateUi()
}

function createUploader(e, t, a, n, o, i, s, r) {
    if (void 0 !== t.s3Enable && t.s3Enable) uploaderParams = {}, createS3Uploader(e, t, uploaderParams, a, n, o, i, s, r);
    else {
        var l = t.params,
            d = [],
            c = "";
        for (var p in t.uploaderParams) d[p] = $(t.uploaderParams[p]).val();
        if (null != t.uploaderParams)
            for (var u in d) $(t.uploaderParams[u]).length > 0 && (c = c + ',"' + u + '":"' + $(t.uploaderParams[u]).val() + '"');
        var m = "{" + l + c + ',"element_id":"' + e + '"}',
            h = $("#rdo_size").val();
        if ("" != h && null != h) m = "{" + l + c + ',"element_id":"' + e + '","size_id":"' + h + '"}';
        var f = jQuery.parseJSON(m);
        for (var p in t.uploaderParams) {
            c = "";
            $(t.uploaderParams[p]).change((function() {
                for (var a in t.uploaderParams) d[a] = $(t.uploaderParams[a]).val();
                for (var n in d) c = c + ',"' + n + '":"' + $(t.uploaderParams[n]).val() + '"';
                m = "{" + l + c + ',"element_id":"' + e + '"}', "" != h && null != h && (m = "{" + l + c + ',"element_id":"' + e + '","size_id":"' + h + '"}'), f = jQuery.parseJSON(m)
            }))
        }
        t.element_id = e, t.oncomplete = n, t.uploaderOnsubmit = a, t.onAllComplete = r;
        let o = {
            element: document.getElementById(e),
            configuration: t
        };
        void 0 === window.uploader && (window.uploader = []), window.uploader[e] = new opsUploader(o, 2), window.uploader[e].init(), window.uploader[e].generateUi(), window.uploader[e].setExtraParams(f)
    }
}

function init_flipbook() {
    var e = $(".real3dflipbook");
    $.each(e, (function() {
        var e = $(this).attr("id"),
            t = window["real3dflipbook_" + e],
            a = t.replace(/&quot;/g, '"');
        (t = jQuery.parseJSON(a)).assets = {
                preloader: t.rootFolder + "images/preloader.jpg",
                left: t.rootFolder + "images/left.png",
                overlay: t.rootFolder + "images/overlay.jpg",
                shadowPng: t.rootFolder + "images/shadow.png",
                spinner: t.rootFolder + "images/spinner.gif"
            }, t.pdfjsworkerSrc = t.rootFolder + "js/pdf.worker.min.js",
            function e(t) {
                $.each(t, (function(a, n) {
                    "object" == typeof n || "array" == typeof n ? e(n) : isNaN(n) ? "true" == n ? t[a] = !0 : "false" == n && (t[a] = !1) : "" === t[a] ? delete t[a] : t[a] = Number(n)
                }))
            }(t);
        for (var n = 0; n < t.pages.length; n++) void 0 !== t.pages[n].htmlContent && "" != t.pages[n].htmlContent && "undefined" != t.pages[n].htmlContent ? t.pages[n].htmlContent = unescape(t.pages[n].htmlContent) : delete t.pages[n].htmlContent;
        t.social = [], "" == t.facebook && delete t.facebook, "" == t.twitter && delete t.twitter, "" == t.google_plus && delete t.google_plus, "" == t.pinterest && delete t.pinterest, "" == t.email && delete t.email, "" == t.pageWidth && delete t.pageWidth, "" == t.pageHeight && delete t.pageHeight, void 0 !== t.btnShare && t.btnShare || (t.btnShare = {
            enabled: !1
        }), void 0 !== t.btnNext && t.btnNext || (t.btnNext = {
            enabled: !1
        }), void 0 !== t.btnPrev && t.btnPrev || (t.btnPrev = {
            enabled: !1
        }), void 0 !== t.btnZoomIn && t.btnZoomIn || (t.btnZoomIn = {
            enabled: !1
        }), void 0 !== t.btnZoomOut && t.btnZoomOut || (t.btnZoomOut = {
            enabled: !1
        }), void 0 !== t.btnToc && t.btnToc || (t.btnToc = {
            enabled: !1
        }), void 0 !== t.btnThumbs && t.btnThumbs || (t.btnThumbs = {
            enabled: !1
        }), void 0 !== t.btnDownloadPages && t.btnDownloadPages || (t.btnDownloadPages = {
            enabled: !1
        }), void 0 !== t.btnDownloadPdf && t.btnDownloadPdf || (t.btnDownloadPdf = {
            enabled: !1
        }), void 0 !== t.btnExpand && t.btnExpand || (t.btnExpand = {
            enabled: !1
        }), void 0 !== t.btnExpandLightbox && t.btnExpandLightbox || (t.btnExpandLightbox = {
            enabled: !1
        }), void 0 !== t.btnSound && t.btnSound || (t.btnSound = {
            enabled: !1
        }), void 0 !== t.btnShare.icon && "" != t.btnShare.icon || (t.btnShare.icon = "fa-share"), void 0 !== t.btnShare.title && "" != t.btnShare.title || (t.btnShare.title = "Share"), void 0 !== t.btnNext.icon && "" != t.btnNext.icon || (t.btnNext.icon = "fa-chevron-right"), void 0 !== t.btnNext.title && "" != t.btnNext.title || (t.btnNext.title = "Next page"), void 0 !== t.btnPrev.icon && "" != t.btnPrev.icon || (t.btnPrev.icon = "fa-chevron-left"), void 0 !== t.btnPrev.title && "" != t.btnPrev.title || (t.btnPrev.title = "Previous page"), void 0 !== t.btnZoomIn.icon && "" != t.btnZoomIn.icon || (t.btnZoomIn.icon = "fa-plus"), void 0 !== t.btnZoomIn.title && "" != t.btnZoomIn.title || (t.btnZoomIn.title = "Zoom in"), void 0 !== t.btnZoomOut.icon && "" != t.btnZoomOut.icon || (t.btnZoomOut.icon = "fa-minus"), void 0 !== t.btnZoomOut.title && "" != t.btnZoomOut.title || (t.btnZoomOut.title = "Zoom out"), void 0 !== t.btnToc.icon && "" != t.btnToc.icon || (t.btnToc.icon = "fa-list-ol"), void 0 !== t.btnToc.title && "" != t.btnToc.title || (t.btnToc.title = "Table of content"), void 0 !== t.btnThumbs.icon && "" != t.btnThumbs.icon || (t.btnThumbs.icon = "fa-th-large"), void 0 !== t.btnThumbs.title && "" != t.btnThumbs.title || (t.btnThumbs.title = "Pages"), void 0 !== t.btnDownloadPages.icon && "" != t.btnDownloadPages.icon || (t.btnDownloadPages.icon = "fa-download"), void 0 !== t.btnDownloadPages.title && "" != t.btnDownloadPages.title || (t.btnDownloadPages.title = "Download pages"), void 0 !== t.btnDownloadPdf.icon && "" != t.btnDownloadPdf.icon || (t.btnDownloadPdf.icon = "fa-file"), void 0 !== t.btnDownloadPdf.title && "" != t.btnDownloadPdf.title || (t.btnDownloadPdf.title = "Download PDF"), void 0 !== t.btnExpand.icon && "" != t.btnExpand.icon || (t.btnExpand.icon = "fa-expand"), void 0 !== t.btnExpand.iconAlt && "" != t.btnExpand.iconAlt || (t.btnExpand.iconAlt = "fa-compress"), void 0 !== t.btnExpand.title && "" != t.btnExpand.title || (t.btnExpand.title = "Toggle fullscreen"), void 0 !== t.btnExpandLightbox.icon && "" != t.btnExpandLightbox.icon || (t.btnExpandLightbox.icon = "fa-expand"), void 0 !== t.btnExpandLightbox.iconAlt && "" != t.btnExpandLightbox.iconAlt || (t.btnExpandLightbox.iconAlt = "fa-compress"), void 0 !== t.btnExpandLightbox.title && "" != t.btnExpandLightbox.title || (t.btnExpandLightbox.title = "Toggle fullscreen"), void 0 !== t.btnSound.icon && "" != t.btnSound.icon || (t.btnSound.icon = "fa-volume-up"), void 0 !== t.btnSound.title && "" != t.btnSound.title || (t.btnSound.title = "Sound"), void 0 === t.viewMode && (t.viewMode = "webgl"), t.btnDownloadPages.url ? t.btnDownloadPages.url = t.btnDownloadPages.url.replace(/\\/g, "/") : t.btnDownloadPages.enabled = !1, t.btnDownloadPdfUrl ? t.btnDownloadPdf.url = t.btnDownloadPdfUrl.replace(/\\/g, "/") : t.btnDownloadPdf.url ? t.btnDownloadPdf.url = t.btnDownloadPdf.url.replace(/\\/g, "/") : t.pdfUrl ? t.btnDownloadPdf.url = t.pdfUrl.replace(/\\/g, "/") : t.btnDownloadPdf.enabled = !1;
        var o = $(this);
        switch (t.mode) {
            case "normal":
                var i = o.attr("class"),
                    s = o.attr("id");
                if (o.removeClass(i).addClass(i + "-" + s), t.lightBox = !1, o.css("position", "relative").css("display", "block").css("height", String(t.height) + "px"), o.flipBook(t), void 0 !== t.responsiveHeight && t.responsiveHeight) {
                    function r() {
                        o.width() > 0 && o.css("height", String(o.width() / t.aspectRatio) + "px")
                    }
                    jQuery(window).resize((function() {
                        r()
                    })), r()
                } else if (t.fitToWindow) {
                    function l() {
                        o.css("width", String($(window).width()) + "px"), o.css("height", String($(window).height()) + "px")
                    }
                    window.onresize = function(e) {
                        l()
                    }, l()
                } else if (t.fitToParent) {
                    function d() {
                        var e = function e(t) {
                            return t.parent().width() > 0 && t.parent().height() > 0 ? t.parent() : e(t.parent())
                        }(o);
                        o.css("width", String(e.width()) + "px"), o.css("height", String(e.height()) + "px")
                    }
                    window.onresize = function(e) {
                        d()
                    }, d()
                } else if (t.fitToHeight) {
                    function c() {
                        $(window).height() < t.height + o.offset().top ? o.css("height", String($(window).height() - o.offset().top) + "px") : o.css("height", String(t.height) + "px")
                    }
                    window.onresize = function(e) {
                        c()
                    }, c()
                }
                break;
            case "lightbox":
                o.css("display", "inline"), t.lightBox = !0;
                i = "real3dflipbook-" + o.attr("id");
                var p = $("<div class='" + i + " thumbnail border'>");
                if (p.attr("style", t.lightboxContainerCSS), o.before(p), o.remove(), t.lightboxThumbnailUrl && "" != t.lightboxThumbnailUrl) {
                    var u = $("<img ></img>").attr({
                        src: t.lightboxThumbnailUrl,
                        width: t.thumbWidth,
                        height: t.thumbHeight
                    }).appendTo(p);
                    $('<div class="zoom"><i class="fa fa-search"></i></div>').appendTo(p), u.attr("style", t.lightboxThumbnailUrlCSS)
                }
                if (t.lightboxText && "" != t.lightboxText) {
                    var m = $("<a/>").text(t.lightboxText);
                    "top" == t.lightboxTextPosition ? m.prependTo(p) : m.appendTo(p), m.attr("style", t.lightboxTextCSS)
                }
                p.flipBook(t), t.lightboxCssClass && "" != t.lightboxCssClass && $("." + t.lightboxCssClass).length > 0 && $("." + t.lightboxCssClass).flipBook(t);
                break;
            case "fullscreen":
                t.lightBox = !1;
                if (o.appendTo("body").css("position", "fixed").css("bottom", "0").css("left", "0").css("right", "0").css("top", t.offsetTop + "px").css("z-index", t.zIndex || "2147483647"), o.flipBook(t), $("body").css("overflow", "hidden"), t.menuSelector) {
                    var h = $(t.menuSelector);
                    o.css("top", h.height() + "px"), window.onresize = function(e) {
                        o.css("top", h.height() + "px")
                    }
                }
        }
    }))
}

function openlink(e) {
    return window.open(e, "_blank", "resizable=yes,width=500,height=500,left=100,top=100"), !1
}
if (1 == PHONE_NUMBER_VALIDATION) {
    function applyIntlTelInputcss() {
        $(".iti input").focus((function() {
            $(this).parents(".iti").addClass("input-valid")
        })), $(".iti input").focusout((function() {
            "" == $(this).val() && $(this).parents(".iti").removeClass("input-valid")
        }))
    }

    function addCssOnchangeofCountry(e) {
        "" != $("#" + e).val() && $(".iti").addClass("input-valid")
    }
}

function downloadPrintFile(e, t, a, n) {
    var o = e;
    0 == o && null == a ? o = "" : 0 == o && null != a && (o = a), null == a && (a = "");
    var i = $("#prdid" + a).val(),
        s = $("#prdsize" + a + " option:selected").val();
    null == s && (s = $("#prductsize" + a + " input[name=prdsize][type=radio][checked=checked]").val()), null == s && (s = $("#prductsize" + a + " input[name=prdsize][type=hidden]").val()), null == n && (n = "#downloadprintready" + o), $.fileDownload("/download_printfile.php", {
        httpMethod: "POST",
        data: "tempId=" + e + "&tempType=" + t + "&sizeId=" + s + "&prdId=" + i + "&downloadaction=downloadfile",
        prepareCallback: function() {
            $(n).html('<span class="ld ld-ring ld-spin" role="presentation"></span>'), $(n).addClass("disabled")
        },
        successCallback: function() {
            $(n).html("<i class='fal fa-download'></i>"), $(n).removeClass("disabled")
        },
        failCallback: function() {
            $.bootstrapGrowl("Requested file is not available.", {
                type: "danger",
                align: "center"
            }), $(n).removeClass("disabled"), $(n).html("<i class='fal fa-download'></i>")
        }
    })
}

function validate_term_agree_checkbox(e, t) {
    if (1 != $("#" + t).prop("checked")) return 1 == e ? ($("#" + t).parent("div").siblings(".term-error").removeClass("d-none"), $("#" + t).parent("div").siblings(".term-error").html('<div class="col-12 alert alert-danger">' + COMMON_TERM_CONDITION_ALERT + "</div>")) : $("#" + t).parent("div").siblings(".term-error").html('<div class=""></div>'), !1;
    $("#" + t).parent("div").siblings(".term-error").addClass("d-none")
}

function checkMultipleOfNumber(e, t) {
    var a = new RegExp(/^(?:\d+|\d*\.\d+)$/);
    a.test(t);
    if (a.test(t)) {
        var n = "" + +e,
            o = n.indexOf(".");
        o = o < 0 ? 0 : n.length - o - 1;
        var i = "" + +t,
            s = i.indexOf(".");
        if (o > (s = s < 0 ? 0 : i.length - s - 1)) return !1;
        var r = Math.pow(10, s);
        return Math.round(r * e) % Math.round(r * t) == 0
    }
    return !0
}
if (1 == IS_ADVANCE_SEARCH_ENABLE) {
    var minlength = 3,
        isSearchDeleteClick = !1,
        timeout = null;

    function showHideSearchData(e) {
        "after" == e ? (1 == $("#" + classPrepend + "before-search").length && $("#" + classPrepend + "before-search").addClass("d-none").fadeOut(), $("#" + classPrepend + "after-search").removeClass("d-none").fadeIn("slow")) : ($("#" + classPrepend + "after-search").addClass("d-none").fadeOut(), 1 == $("#" + classPrepend + "before-search").length && $("#" + classPrepend + "before-search").removeClass("d-none").fadeIn("slow"))
    }

    function recentSearchHistory() {
        let e = "#" + classPrepend + "before-search ." + classPrepend + "search-products-result";
        ($(e + " ." + classPrepend + "products-list").is(":empty") && 0 != $(e + " .no-result").length || "none" == TRENDING_SEARCH_CONFIGURATION) && (isTextboxSearch ? (getRecentSearch(!0), $("#search-textbox-content").hide(), $("#recentSearchHistoryList").is(":empty") || $("#recentSearchHistoryList").show()) : showHideSearchData("after"))
    }

    function clearSearchRecords() {
        let e = "#" + classPrepend + "after-search ." + classPrepend + "search-result-content";
        $(e + " ." + classPrepend + "products-list").html(""), $(e + " .categories-list").html(""), $(e + " .categories-data").addClass("d-none")
    }
    $("#search-box").keyup((function(e) {
        8 != e.keyCode && 46 != e.keyCode || (isSearchDeleteClick = !0);
        let t = stripedString($(this).val()),
            a = $(this).attr("data-searched");
        t != a && (clearTimeout(timeout), timeout = setTimeout((() => {
            initiateSearch(t, !0)
        }), 1e3), $(this).attr("data-searched", t)), t.length >= minlength && showHideSearchData("after"), (0 == t.length || t.length < minlength) && (showHideSearchData("before"), recentSearchHistory()), 0 == t.length && (clearSearchRecords(), $(this).attr("data-searched", ""), $("." + classPrepend + "no-result").html(""), $("." + classPrepend + "view-more-result").hide())
    }));
    const e = document.getElementById("recentSearchHistoryList");

    function initiateSearch(e, t) {
        if (e.length >= minlength) {
            if ("undefined" != typeof enabledServices && -1 !== $.inArray("googletagmanager", enabledServices)) {
                var a = $.parseJSON(digitalServiceDetails.googletagmanager); - 1 !== $.inArray("10", a.gtm_event) && gtag("event", "search", {
                    search_term: e
                }), logDMEEventData({
                    event: "search",
                    search_term: e
                }, "googletagmanager")
            }
            t ? ($("#remove-search-text").show(), $(".search-result").fadeIn("slow")) : ($("#search-textbox-content").show(), $("#search-textbox-content #after-search").removeClass("d-none"), "none" == TRENDING_SEARCH_CONFIGURATION ? $("#search-textbox-content").fadeIn() : showHideSearchData("after")), getSearchData(e)
        } else $("#dropdownSearchTabs span:first").tab("show"), $("#remove-search-text").hide(), $("." + classPrepend + "view-more-result").hide()
    }

    function renderCategoryResult(e, t) {
        if (PRODUCT_CATEGORY_ENABLED) {
            let a = [],
                n = "",
                o = "#" + classPrepend + t + " ." + classPrepend + "search-products-result .categories-list";
            for (let t = 0; t < e.length; t++) void 0 !== e[t].item.category && "" != e[t].item.category && void 0 !== e[t].item.category_url && "" != e[t].item.category_url && "-1" == a.indexOf(e[t].item.category) && (a.push(e[t].item.category), n += '<li class="mb-2"><a href="' + e[t].item.category_url + '" target="_blank" class="category-url d-flex"> <i class="far fa-angle-right me-2 pt-1 text-muted"></i>' + e[t].item.category + "</a></li>");
            0 != a.length ? ($("#" + classPrepend + t + " .categories-data").removeClass("d-none"), $(o).append('<ul class="list-unstyled">' + n + "</ul>")) : $(o).parent().addClass("d-none")
        }
    }

    function renderSearchResult(e, t, a = !1, n = "after-search") {
        const o = document.getElementById(t + "-block");
        if (null != o) {
            "products" == t && renderCategoryResult(e, n);
            const i = "" != CORPORATE_CUSTOMER_ASSIGNED_PRODUCTS ? CORPORATE_CUSTOMER_ASSIGNED_PRODUCTS.split(",").map((e => +e)) : [];
            for (let s = 0; s < e.length; s++) {
                if (Array.isArray(i) && i.length > 0 && !i.includes(e[s].item.id)) return !0;
                const r = o.cloneNode(!0);
                r.removeAttribute("id"), r.removeAttribute("style");
                r.querySelectorAll("." + t + "-url").forEach((t => {
                    t.href = e[s].item.url
                }));
                const l = document.createElement("img");
                let d = newSrc = "";
                const c = e[s].item.image_path ? e[s].item.image_path.split(".").pop().toLowerCase() : "",
                    p = "" !== optimized_source_tag && "products" == t && !["svg", "gif"].includes(c);
                if (p) {
                    d = document.createElement("picture"), d.innerHTML = optimized_source_tag.sourcetag;
                    d.querySelectorAll("source").forEach((t => {
                        const a = t.getAttribute("type"),
                            n = t.getAttribute("srcset");
                        if ("image/webp" === a) {
                            const a = n.replace("productsImagePath", e[s].item.image_path);
                            t.setAttribute("srcset", a)
                        }
                        if ("image/" === a) {
                            t.setAttribute("type", "image/" + c);
                            const a = n.replace("productsImagePath", e[s].item.image_path);
                            t.setAttribute("srcset", a)
                        }
                    })), l.setAttribute("height", "70"), l.setAttribute("width", "80"), d.appendChild(l)
                }
                r.querySelector("." + t + "-name").innerText = e[s].item.title;
                const u = r.querySelector("." + t + "-size");
                r.querySelector("span.sr-only." + t + "-name").innerHTML = e[s].item.title;
                const m = e[s].item.sizes,
                    h = Array.isArray(m) ? m.join(" | ") : m;
                if (u.innerText = h, l.setAttribute("class", "img-fluid"), l.setAttribute("loading", "lazy"), "templates" == t) {
                    r.querySelector("." + t + "-product-name").innerText = e[s].item.product_title;
                    let a = "M" == e[s].item.template_type ? DIR_HTTP_IMAGES_SITE_DEFAULTTEMPLATE : DIR_HTTP_IMAGES_SITE_MASTERTEMPLATE;
                    newSrc = e[s].item.image_path ? a + e[s].item.id + "/" + e[s].item.image_path : ""
                } else {
                    const a = r.querySelector("." + t + "-category-name");
                    null != a && (void 0 !== e[s].item.category && "" != e[s].item.category ? a.innerText = e[s].item.category : a.parentNode.remove()), newSrc = p ? optimized_source_tag.resize_image.replace("productsImagePath", e[s].item.image_path) : DIR_HTTP_IMAGES_PRODUCT + e[s].item.image_path
                }
                if (l.setAttribute("src", newSrc), l.setAttribute("alt", e[s].item.title), r.querySelector(".searchable-img").append(p ? d : l), a) {
                    let a = s == e.length - 1 ? t + "_last_record" : "";
                    "" != a && r.classList.add(a), $("#advance-search-" + t + "-result").append(r)
                } else {
                    let e = "#" + classPrepend + n + " ." + classPrepend + "search-" + t + "-result";
                    "products" == t && (e = "#" + classPrepend + n + " ." + classPrepend + "search-" + t + "-result ." + classPrepend + t + "-list"), $(e).append(r)
                }
                initializeImagePlaceholders()
            }
        }
    }

    function getTrendingProductsData() {
        initSearchLoader("on", !1), $.ajax({
            type: "GET",
            url: SITE_URL + FILE_ADVANCE_SEARCH + "?trending_product=1",
            success: function(e) {
                let t = JSON.parse(e);
                0 != t.length ? ($("#" + classPrepend + "before-search .trending-product-data-div").removeClass("d-none"), renderSearchResult(t, "products", !1, "before-search")) : $("#" + classPrepend + "before-search #" + classPrepend + "search-products-result").append("<div class='no-result d-none'></div>")
            }
        }).done((function() {
            recentSearchHistory(), initSearchLoader("off", !1)
        }))
    }
    async function getSearchData(e) {
        initSearchLoader("on", !1);
        try {
            const t = await search(e);
            t.status ? Object.keys(t.data).forEach((function(a) {
                $("#" + classPrepend + "no-" + a + "-result").hide();
                let n = "#" + classPrepend + "after-search ." + classPrepend + "search-" + a + "-result";
                if ($(n).show(), "products" == a ? ($(n + " ." + classPrepend + "products-list").html(""), $(n + " .categories-list").html("")) : $(n).html(""), null != t.data[a].result && t.data[a].result.length > 0) renderSearchResult(t.data[a].result, a);
                else {
                    $(n).hide();
                    let t = COMMON_SEARCH_NO_RESULT_FOUND.replace("{search_string}", e);
                    t = t.replace("{section_name}", a), $("#" + classPrepend + "no-" + a + "-result").html(t).show()
                }
            })) : $("." + classPrepend + "no-result").html("<b>" + t.msg + "</b>").fadeIn("slow"), $("." + classPrepend + "view-more-result").each((function() {
                var t = $(this).data("url") + "&search_val=" + encodeURIComponent(e);
                $(this).attr("href", t).show()
            })), storeRecentSearch(e), getRecentSearch()
        } catch (e) {
            503 == e.status && ($("." + classPrepend + "view-more-result").hide(), $("." + classPrepend + "no-result").html("<b>" + e.statusText + "</b>").fadeIn("slow"))
        }
        initSearchLoader("off", !1)
    }

    function storeRecentSearch(e) {
        if (e = encodeURIComponent(e), null != localStorage.getItem("history")) {
            t = (t = (t = localStorage.getItem("history")) ? t.split(",") : []).filter(((a, n) => t.indexOf(a) === n && t.indexOf(e) != n));
            for (let a = 1; a < e.length - 2; a++) str = e.substring(0, e.length - a), t.includes(str) && t.splice(t.indexOf(str), 1);
            isSearchDeleteClick && null != t[t.length - 1] && t[t.length - 1].includes(e) && (t.splice(t.length - 1, 1), isSearchDeleteClick = !1), t.splice(0, t.length - 10), t.push(e), localStorage.setItem("history", t.toString())
        } else {
            var t = e;
            localStorage.setItem("history", t)
        }
    }

    function getRecentSearch(e = !1) {
        if (null != localStorage.getItem("history")) {
            var t = localStorage.getItem("history");
            let o = t.split(",");
            var a = t.split(",").reverse();
            htmlData = "";
            for (var n = 0; n <= 9; n++)
                if (a[n]) {
                    let t = decodeURIComponent(a[n]),
                        i = o.indexOf(a[n]);
                    htmlData += e ? '<li class="d-flex"><a href="javascript:void(0);" data-item="' + a[n] + '" class="recent-search w-100"><p class="mb-0 me-3 text-muted"><i class="fal fa-history text-muted pe-1 fa-sm"></i>' + t + '</p></a><a href="javascript:void(0)" class="text-muted" onclick="deleteRecentSearch(\'' + i + '\', true)" aria-label="' + COMMON_REMOVE + '"><i class="fal fa-times"></i></a></li>' : '<div class="d-flex align-items-center me-3 mb-1 position-relative"><span class="me-1"><a href="javascript:void(0);" data-item="' + a[n] + '" class="recent-search"><small class="text-muted"><i class="fal fa-history text-muted pe-1 fa-sm"></i>' + t + '</small></a></span><a href="javascript:void(0)" class="text-muted" onclick="deleteRecentSearch(\'' + i + '\')" aria-label="' + COMMON_REMOVE + '"><small><i class="fal fa-times"></i></small></a></div>'
                }
            e ? ($("#recentSearchHistoryList").html(htmlData), "" == htmlData && $("#recentSearchHistoryList").hide()) : $("#" + classPrepend + "recent-search-history").html(htmlData)
        } else e ? ($("#recentSearchHistoryList").html(""), $("#recentSearchHistoryList").hide()) : $("#" + classPrepend + "recent-search-history").html("")
    }

    function initSearchLoader(e, t) {
        let a = '<div class="w-100 text-center my-3 advance-search-loader"><div id="search_loader' + t + '" class="ld ld-ring ld-spin ld-ring-medium mx-auto my-3" role="presentation"></div></div>';
        "on" == e ? t ? $(".advance-search-result").append(a) : $("." + classPrepend + "search-result-content").append(a) : $(".advance-search-loader").remove()
    }
    $(".typeahead#top_search").focus((function() {
        let t = $(this).closest(".header-search"),
            a = stripedString($(this).val()),
            n = "#search-textbox-content #before-search";
        0 == t.find("#search-textbox-content").length && $("#search-textbox-content").appendTo(t), 0 == t.find("#recentSearchHistoryList").length && $(e).appendTo($(this).parents(".twitter-typeahead")), "none" == TRENDING_SEARCH_CONFIGURATION ? getRecentSearch(!0) : 0 == a.length && ($(n + " .products-list").is(":empty") && 0 == $(n + " .no-result").length && getTrendingProductsData(), showHideSearchData("before"), getRecentSearch(!1)), a.length >= minlength ? (e.style.display = "none", 0 != t.find("#search-textbox-content #before-search").length && $("#search-textbox-content #before-search").fadeOut(), $("#search-textbox-content").fadeIn("slow")) : "none" == TRENDING_SEARCH_CONFIGURATION ? null != localStorage.getItem("history") && "" != localStorage.getItem("history") && (e.style.display = "block") : 0 != $(n + " .no-result").length && $(n + " .products-list").is(":empty") ? recentSearchHistory() : (showHideSearchData("before"), $("#search-textbox-content").fadeIn("slow"))
    })), $(".typeahead#top_search").keyup((function(t) {
        let a = stripedString($(this).val()),
            n = $(this).attr("data-searched");
        a.length < minlength ? ("none" == TRENDING_SEARCH_CONFIGURATION ? $("#search-textbox-content").fadeOut() : showHideSearchData("before"), recentSearchHistory(), $("." + classPrepend + "no-result").hide()) : e.style.display = "none", 8 != t.keyCode && 46 != t.keyCode || (isSearchDeleteClick = !0), a != n && (clearTimeout(timeout), timeout = setTimeout((() => {
            initiateSearch(a, !1)
        }), 1e3), $(this).attr("data-searched", a))
    })), $("#advanceSearch").on("shown.bs.modal", (function() {
        $("#search-box").focus(), getRecentSearch()
    })), $("#remove-search-text").click((function() {
        $("#search-box").val(""), showHideSearchData("before"), recentSearchHistory(), clearSearchRecords(), $("." + classPrepend + "no-result").html(""), $("." + classPrepend + "view-more-result").hide(), $(this).fadeOut("slow")
    })), $(document).on("click", ".recent-search", (function() {
        let e = decodeURIComponent($(this).data("item"));
        isTextboxSearch ? $(".typeahead#top_search").val(e).keyup() : $("#search-box").val(e).keyup()
    })), $(document).mouseup((function(e) {
        var t = $("#search-textbox-content");
        let a = $(".header-search");
        t.is(e.target) || 0 !== t.has(e.target).length || a.is(e.target) || 0 !== a.has(e.target).length || (t.hide(), $("#recentSearchHistoryList").hide())
    }))
}
async function search(e, t = !1) {
    let a = {
            q: e,
            store: SEARCH_DOMAIN_DIRECTORY,
            lang: LANGUAGE_SHORTNAME.toLowerCase(),
            is_advance_search: t,
            section: "both" == ADVANCE_SEARCH_SECTIONS ? "" : ADVANCE_SEARCH_SECTIONS,
            limit: isTextboxSearch ? 9 : 21,
            s3_prefix: AMAZON_PREFIX,
            s3_bucket: AMAZON_BUCKET,
            department_id: DEPARTMENT_ID
        },
        n = {
            qfs: window.btoa(encodeURIComponent(JSON.stringify(a)))
        };
    return $.ajax({
        type: "GET",
        url: IS_S3_ENABLE ? SEARCH_API_LAMBDA_FUNCTION_URL : "/search",
        data: n,
        dataType: "json"
    })
}

function stripedString(e) {
    return (e = (e = trim(e)).replace(/</g, "")).replace(/>/g, "")
}
const searchTextBox = document.querySelector(".typeahead#top_search");

function deleteRecentSearch(e, t = !1) {
    if (null != localStorage.getItem("history")) {
        var a = localStorage.getItem("history");
        "undefined" !== (a = a ? a.split(",") : [])[e] && a.splice(e, 1), a.length > 0 ? localStorage.setItem("history", a.toString()) : localStorage.removeItem("history"), getRecentSearch(t)
    }
}
searchTextBox && searchTextBox.addEventListener("mouseup", (function(e) {
    1 === e.button && (e.stopPropagation(), setTimeout((function() {
        recentSearchHistoryList.style.display = "none", initiateSearch($(".typeahead#top_search").val(), 0)
    }), 100))
}));
const searchBoxHeader = $(".typeahead#top_search"),
    suggestionsList = $("#recentSearchHistoryList");
let selectedSuggestion = -1;

function copyToClipBoard(e, t = 0, a = "") {
    if (t) var n = "fa fa-check-circle text-success";
    else n = "fa fa-check-circle text-success float-end";
    if (window.isSecureContext) {
        if ("" != a) var o = document.getElementById(a).innerText;
        else o = document.getElementsByClassName("popover-body")[0].innerText;
        return navigator.clipboard.writeText(o), e.setAttribute("class", n), e.setAttribute("title", "Data Copied"), !0
    }
    console.log("%c Please Enable https to enable on clipboard :(", "font-size:20px; color:red;")
}

function onloadCaptchaCallbackFunction() {
    jQuery(".g-recaptcha").each((function(e, t) {
        var a = grecaptcha.render(t, {
            sitekey: jQuery(t).attr("data-sitekey")
        });
        jQuery(this).attr("data-widget-id", a)
    }))
}

function resize3DModel(e) {
    let t = $(".fancybox__content").parent().css("width"),
        a = t.replace("px", ""),
        n = $(".fancybox__content").parent().css("height"),
        o = n.replace("px", "");
    0 == e ? ($(".fancybox__content").css("height", 70 * o / 100 + "px"), $(".fancybox__content").css("width", 70 * a / 100 + "px"), $(".fancybox__content").removeClass("fullScreenModel")) : ($(".fancybox__content").css("height", n), $(".fancybox__content").css("width", t), $(".fancybox__content").addClass("fullScreenModel"))
}

function googleRecaptchaV3Initialization(e) {
    CAPTCHA_SERVICE_ENABLE && "v3" == CAPTCHA_VERSION && grecaptcha.ready((function() {
        grecaptcha.execute(CAPTCHA_SITE_KEY, {
            action: "submit_form"
        }).then((function(t) {
            t = null != t || null != t ? t : "", $(e).prepend('<input type="hidden" name="g-recaptcha-response" id="g-recaptcha-response" value="' + t + '">')
        }))
    }))
}

function captchaValidation(e) {
    var t = null != e.form_id ? e.form_id : "",
        a = null != e.display_loader ? e.display_loader : "";
    if (CAPTCHA_SERVICE_ENABLE && "" != t) {
        let e = !1;
        if ("cloudflare" == CAPTCHA_SERVICE_TYPE && $(".cf-turnstile, #guest_user_captcha, #additional_login_user_captcha", t).length > 0) {
            let a = $(".cf-turnstile, #guest_user_captcha, #additional_login_user_captcha", t).find('input[name="cf-turnstile-response"]').val();
            "" != a && null != a && null != a || (e = !0)
        } else if ($(".g-recaptcha", t).length > 0) {
            let a = $(".g-recaptcha", t).attr("data-widget-id");
            a = null != a && null != a && "" != a ? a : 0;
            var n = grecaptcha.getResponse(a);
            "" != n && null != n && 0 != n.length || (e = !0)
        } else "v3" == CAPTCHA_VERSION && (0 != $("#g-recaptcha-response", t).length && "" != $("#g-recaptcha-response", t).val() || (e = !0));
        if (e) return $(".captcha_error", t).html(CAPTCHA_INVALID), "y" == a && ($("#loader").html(""), $(".submit").removeClass("disabled")), !1;
        $(".captcha_error", t).html("")
    }
    return !0
}

function initializeDatepickerOptions() {
    $(".opt_datepicker").each((function() {
        var e = $(this),
            t = e.data("date-format"),
            a = e.find(".datetimepicker-input").val(),
            n = {
                format: t,
                allowInputToggle: !0,
                useCurrent: !1,
                locale: FRONT_DATE_LOCALE
            };
        null != e.data("min-date") && (n.minDate = moment(e.data("min-date"), t)), null != e.data("max-date") && (n.maxDate = moment(e.data("max-date"))), void 0 !== e.data("disable-dates") && (n.disabledDates = e.data("disable-dates").split(",").map((e => moment(e, t)))), null != a && (n.date = moment(a, t)), $(this).datetimepicker(n)
    }))
}

function addRecentlyViewed(e, t) {
    let a = JSON.parse(localStorage.getItem("recently_viewed_" + t)) || [];
    a = a.filter((t => t !== e)), a.unshift(e), a.length > 5 && a.pop(), localStorage.setItem("recently_viewed_" + t, JSON.stringify(a))
}

function loadRecentlyViewedProducts(e) {
    let t = JSON.parse(localStorage.getItem("recently_viewed_" + e)) || [],
        a = "undefined" != typeof newRecentView ? newRecentView : 0,
        n = "1" == a ? "div#slick-recent" : "div.recent_view";
    t && 0 !== t.length ? $.ajax({
        url: SITE_URL + FILE_CMS,
        type: "POST",
        data: {
            recent_viewed_products: t,
            new_recent_view: a
        },
        success: function(e) {
            if (e) {
                var t = JSON.parse(e);
                $(n).replaceWith(t.recent_view_content), initProductSliders()
            }
        }
    }) : $(n).replaceWith("")
}

function seeMoreLess(e, t = 80, a = 150, n = "fs-4") {
    $("." + e).each((function() {
        var e = $(this),
            t = e.find(".read-toggle");
        if (t.length) {
            var o = t.html().trim(),
                i = t.text().trim();
            if (i.length <= a) return;
            var s = i.substring(0, a).replace(/\s+\S*$/, ""),
                r = '<br /><button class="read-more ps-0 btn btn-link mt-2 mt-md-12 fw-medium" role="button">' + READ_MORE + "</button>",
                l = ' <button class="read-less ps-0 btn btn-link mt-12 fw-medium" role="button">' + READ_LESS + "</button>",
                d = '<p class="m-0 ' + n + '">' + s + "..." + r + "</p>";
            t.html(d), e.addClass("less-content"), e.off("click").on("click", ".read-more", (function() {
                t.html(o + l), e.removeClass("less-content")
            })), e.on("click", ".read-less", (function() {
                t.html(d), e.addClass("less-content")
            }))
        }
    }))
}

function openDrawer(e, t, a = "") {
    $(e).data("id");
    var n = $(e).attr("aria-controls"),
        o = '<iframe width="100%" height="100%" src="' + t + '" frameborder="0" style="display:none;"></iframe>',
        i = $("#" + n + " .offcanvas-body");
    "" != a && $("#" + n + " .offcanvas-header .offcanvas-title").text(a), i.html('<div class="loading-spinner"><div class="loader"></div></div>' + o), i.find("iframe").on("load", (function() {
        i.find(".loading-spinner").remove(), $(this).show()
    }))
}
searchBoxHeader.on("keydown", (function(e) {
    const t = suggestionsList.find("li");
    if ("ArrowDown" === e.key && selectedSuggestion < t.length - 1) selectedSuggestion++, t.removeClass("selected"), $(t[selectedSuggestion]).addClass("selected");
    else if ("ArrowUp" === e.key && selectedSuggestion > 0) selectedSuggestion--, t.removeClass("selected"), $(t[selectedSuggestion]).addClass("selected");
    else if ("Enter" === e.key && selectedSuggestion > -1) {
        e.preventDefault();
        const a = $(t[selectedSuggestion]).text();
        searchBoxHeader.val(a), suggestionsList.empty()
    }
}));
var prodimgCarousel = $("#product_images");
if (prodimgCarousel.length > 0) {
    var carouselThumbs = $("#product_images").find(".carousel-thumbs a");
    carouselThumbs.length > 0 && prodimgCarousel.on("slide.bs.carousel", (function(e) {
        carouselThumbs.each(((e, t) => $(t).removeClass("active")));
        var t = e.to;
        carouselThumbs[t] && $(carouselThumbs[t]).addClass("active")
    }))
}

function updateQueryParamAndReload(e, t) {
    var a = new URL(window.location.href);
    a.searchParams.set(e, t), window.location.href = a.toString()
}

function getCookie(e = "") {
    var t, a, n, o = document.cookie.split(";");
    for (t = 0; t < o.length; t++)
        if (a = o[t].substr(0, o[t].indexOf("=")), n = o[t].substr(o[t].indexOf("=") + 1), (a = a.replace(/^\s+|\s+$/g, "")) == e) return unescape(n)
}

function displayNotification() {
    var e = "<div id='cookiewarning' class='align-items-center justify-content-between flex-wrap flex-md-nowrap gap-3 bg-light shadow-none border-top border-dark px-12 px-lg-6'>";
    e = (e = (e = (e += " <div class='cookie-content fs-5 mb-md-0'>") + "<h5 class='fw-bold'>" + COOKIE_WARNING_TITLE + "</h5>") + COOKIE_WARNING + "</div>") + "<div class='cookie-btn d-flex align-items-center justify-content-center flex-wrap flex-md-nowrap gap-2'><button class='btn btn-sm btn-primary order-1 order-md-2' onClick='JavaScript:setCookie(\"jsCookieCheck\",\"accept\",365);'>" + COOKIE_WARNING_ACCEPT + "</button></div>", e += "</div>", document.getElementById("showcookie") && (document.getElementById("showcookie").innerHTML = e)
}

function setCookie(e = "", t = "", a = 0) {
    var n = new Date;
    n.setDate(n.getDate() + a);
    var o = escape(t) + (null == a ? "" : "; expires=" + n.toUTCString());
    document.cookie = e + "=" + o + ";path=/", document.getElementById("cookiewarning") && $("#cookiewarning").addClass("d-none")
}

function checkCookie() {
    var e = "jsCookieCheck",
        t = getCookie(e);
    null != t && "" != t ? setCookie(e, t, 365) : displayNotification()
}

function denyCookie() {
    $("#cookiewarning").toggle()
}
checkCookie(), jQuery(document).ready((function(e) {
    function t() {
        "undefined" != typeof promo_id && (Fancybox.bind("#promopopup", {
            scrolling: "no",
            type: "inline",
            closeButton: !0,
            on: {
                reveal: function(t, a) {
                    IS_MOBILE_DEVICE || e("#promonational_message").css({
                        width: "" != promo_popup_setting_width ? promo_popup_setting_width : "'auto'",
                        height: "" != promo_popup_setting_height ? promo_popup_setting_height : "'auto'",
                        padding: 10
                    })
                },
                destroy: function() {
                    "" != promoCookieTimePopup && function(t) {
                        var a = "";
                        if (1 == USER_TYPE) a = "ret";
                        else if (2 == USER_TYPE) a = "corp";
                        var n = new Date,
                            o = t;
                        if (n.setTime(n.getTime() + 60 * o * 1e3), "undefined" != typeof allPromoPopup && -1 != e.inArray(allPromoPopup, ["12", "13", "14"])) {
                            var i = "/";
                            a = "all" + allPromoPopup + a
                        } else i = window.location.pathname;
                        e.cookie(a + "_promo", promoCookiePopoup, {
                            expires: n,
                            path: i
                        })
                    }(promoCookieTimePopup)
                },
                initCarousel: e => {}
            }
        }), jQuery("#promopopup")[0].click())
    }
    "undefined" == typeof promo_delay_time && (promo_delay_time = ""), "undefined" != typeof promoDelayTimePopup && setTimeout((function() {
        t()
    }), 1e3 * promoDelayTimePopup), "undefined" != typeof promoDelayTimeToggler && setTimeout((function() {
        "undefined" != typeof tog_left_right && ("right" == tog_left_right && (e("#effect").addClass("toggle-cls-element-right"), e("#effect").removeClass("toggle-cls-element")), e(document).height() <= e(window).height() && (promo_toggler_setting, e("#effect").animate({
            width: "toggle"
        }), setTimeout((function() {
            promo_toggler_setting,
            e("#effect").animate({
                width: "toggle"
            })
        }), 1e4)), e(window).on("scroll", (function(t) {
            var a = e(window).scrollTop(),
                n = e.cookie(),
                o = !1;
            for (var i in n) n.hasOwnProperty(i) && n[i] === promoCookieToggler && (o = !0);
            "undefined" != typeof promoCookieToggler && 0 == o && (a > 50 && !e(".toggler").hasClass("called") ? (e("#effect").width(e("#effect > .panel-body ").contents().innerWidth() < 250 ? 280 : e("#effect > .panel-body ").contents().innerWidth() + 40), promo_toggler_setting, e("#effect").animate({
                width: "toggle"
            }), e(".awesome-bar").addClass("show"), e(".toggler").addClass("called")) : a < 50 && (e(".awesome-bar").removeClass("show"), e(".toggler").hasClass("called") && (promo_toggler_setting, e("#effect").animate({
                width: "toggle"
            })), e(".toggler").removeClass("called")))
        })))
    }), 1e3 * promoDelayTimeToggler), "undefined" != typeof promoDelayTimeTopHeader && (e(".awesome-bar").addClass("d-none"), setTimeout((function() {
        e(".awesome-bar").removeClass("d-none"), p = e(".awesome-bar").detach(), e("body").prepend(p)
    }), 1e3 * promoDelayTimeTopHeader)), "undefined" != typeof promoDelayTimeSlider && setTimeout((function() {
        e(".main span,.main_left span,.main_right span").replaceWith((function() {
            return e(this).removeClass("d-none"), '<div class="slideOutTip panel panel-info ' + e(this).attr("class") + '" style="' + e(this).attr("style") + '"><div class="tipVisible"><div class="btn-primary tipIcon"><div class="plusIcon"></div></div><p class="h5 tipTitle text-info">' + e(this).attr("title") + '</p></div><div class="slideOutContent"><p>' + e(this).html() + "</p></div></div>"
        })), e(".slideOutTip").each((function() {
            e(this).width(40 + e(this).find(".tipTitle").width())
        })), e(".tipVisible").bind("click", (function() {
            var t = e(this).parent();
            if (t.is(":animated")) return !1;
            "none" == t.find(".slideOutContent").css("display") ? t.trigger("slideOut") : t.trigger("slideIn")
        })), e(".slideOutTip").bind("slideOut", (function() {
            var t = e(this),
                a = t.find(".slideOutContent");
            e(".slideOutTip.isOpened").trigger("slideIn"), t.data("dataIsSet") || (t.data("origWidth", t.width()).data("origHeight", 28).data("dataIsSet", !0), t.hasClass("openTop") && (t.css({
                bottom: t.parent().height() - (t.position().top + t.outerHeight()),
                top: "auto"
            }), t.find(".tipVisible").css({
                position: "absolute",
                bottom: 3
            }), t.find(".slideOutContent").remove().prependTo(t)), t.hasClass("openLeft") && (t.css({
                right: Math.abs(t.parent().outerWidth() - (t.position().left + t.outerWidth())),
                left: "auto"
            }), t.find(".tipVisible").css({
                position: "absolute",
                right: 3
            }))), t.addClass("isOpened").animate({
                width: Math.max(a.outerWidth(), t.data("origWidth")),
                height: a.outerHeight() + t.data("origHeight")
            }, (function() {
                a.fadeIn()
            }))
        })).bind("slideIn", (function() {
            var t = e(this);
            t.find(".slideOutContent").fadeOut("fast", (function() {
                t.animate({
                    width: t.data("origWidth"),
                    height: t.data("origHeight")
                }, (function() {
                    t.removeClass("isOpened")
                }))
            }))
        }))
    }), 1e3 * promoDelayTimeSlider), e(".toogle-bar_close").on("click", (function() {
        if ("undefined" != typeof promoCookieTimeToggler) {
            var t = "";
            if (1 == USER_TYPE) t = "ret";
            else if (2 == USER_TYPE) t = "corp";
            var a = new Date,
                n = promoCookieTimeToggler;
            if (a.setTime(a.getTime() + 60 * n * 1e3), "undefined" != typeof allPromoToggler && -1 != e.inArray(allPromoToggler, ["12", "13", "14"])) {
                var o = "/";
                t = "all" + allPromoToggler + t
            } else o = window.location.pathname;
            e.cookie(t + "_promo", promoCookieToggler, {
                expires: a,
                path: o
            })
        }
        if ("undefined" != typeof tog_left_right) {
            tog_left_right;
            e("#effect").animate({
                width: "toggle"
            })
        }
        "undefined" != typeof promoCookieTimeToggler ? e(".toggler").removeClass("called") : setTimeout((function() {
            e(".toggler").addClass("d-none")
        }), 500)
    })), e(".awesome-bar_close").on("click", (function() {
        if ("undefined" != typeof promoCookieTimeTopHeader) {
            var t = "";
            if (1 == USER_TYPE) t = "ret";
            else if (2 == USER_TYPE) t = "corp";
            var a = new Date,
                n = promoCookieTimeTopHeader;
            if (a.setTime(a.getTime() + 60 * n * 1e3), "undefined" != typeof allPromoTopHeader && -1 != e.inArray(allPromoTopHeader, ["12", "13", "14"])) {
                var o = "/";
                t = "all" + allPromoTopHeader + t
            } else o = window.location.pathname;
            e.cookie(t + "_promo", promoCookieTopHeader, {
                expires: a,
                path: o
            })
        }
        setTimeout((function() {
            e(".awesome-bar").fadeOut()
        }), 500)
    }))
}));
var currentKitProduct = 0,
    isSubmit = !1;

function toggleButton() {
    const e = $("#company_name").val().trim(),
        t = $("#companysize").val().trim(),
        a = $("#phone_profile").val().trim();
    "" !== e && "" !== t && "" !== a ? $("#saveCompanyDetails").removeClass("disabled") : $("#saveCompanyDetails").addClass("disabled")
}

function setPreviousElement(e) {
    $("#prevElement").val(e)
}

function showPreviousElement(e, t, a = null) {
    if (e.preventDefault(), null == a || "undefined" == a) a = $("#prevElement").val();
    $(t).addClass("d-none"), $(a).removeClass("d-none")
}

function validateEmail(e) {
    e.preventDefault(), $("#btnlogin").addClass("disabled");
    var t = $("#opt_userid").val(),
        a = $("#btnlogin").val();
    setPreviousElement(".login_basic"), "undefined" != a && "login_with_password" == a && jQuery.ajax({
        type: "POST",
        url: "/user_login.php",
        data: {
            email_signup: t,
            action: "vatidateEmail"
        },
        success: function(e) {
            "email_authenticate_successfully" == (e = JSON.parse(e)).response ? ($("#signopt_userid").val(t), $(".login_basic").addClass("d-none"), $(".otpBtnHelp").text(DONT_WANT_TO_USE_PASSWORD), $(".sign_register").removeClass("d-none"), $("#user_fullname_required").val(""), $(".signup_user_fullname_div").addClass("d-none"), "yes" === e.response_fullname_required && ($(".signup_user_fullname_div").removeClass("d-none"), $("#user_fullname_required").val("yes")), $("#signup_user_firstname").val(""), $("#signup_user_lastname").val(""), "" != e.response_fullname_data.firstname && "undefined" != e.response_fullname_data.firstname && $("#signup_user_firstname").val(e.response_fullname_data.firstname), "" != e.response_fullname_data.lastname && "undefined" != e.response_fullname_data.lastname && $("#signup_user_lastname").val(e.response_fullname_data.lastname)) : "user_register_authenticate" == e.response ? ($("#user_email").val(t), $(".login_basic").addClass("d-none"), $(".otpBtnHelp").text(DONT_WANT_TO_CREATE_PASSWORD), $(".user_register_with_password_div").removeClass("d-none")) : ($("#btnlogin").removeClass("disabled"), $.bootstrapGrowl(e.error, {
                type: "danger",
                delay: 0
            }))
        }
    })
}

function loginRegister(e, t) {
    e.preventDefault();
    var a = "",
        n = new URLSearchParams(window.location.search),
        o = !1;
    if (n.has("backurl")) o = n.get("backurl");
    if ("undefined" != t && "register_using_password" == t) {
        $("#btnsubmitregisterpassword").addClass("disabled");
        var i = $("#user_email").val(),
            s = $("#user_firstname").val().trim(),
            r = $("#user_lastname").val().trim();
        a = {
            email_signup: i,
            userpassword: $("#userpassword").val(),
            userconfirmpassword: $("#userconfirmpassword").val(),
            action: t,
            user_firstname: s,
            user_lastname: r
        }
    } else if ("undefined" != t && "login_using_password" == t) {
        $("#btnsubmitloginpassword").addClass("disabled");
        i = $("#signopt_userid").val(), s = "", r = "";
        if ("yes" == $("#user_fullname_required").val()) s = $("#signup_user_firstname").val().trim(), r = $("#signup_user_lastname").val().trim();
        a = {
            email_signup: i,
            password_signup: $("#opt_passwordid").val(),
            action: t,
            signup_user_firstname: s,
            signup_user_lastname: r
        }
    }
    0 != o && (a.backurl = o), a.isAjax = "yes", jQuery.ajax({
        type: "POST",
        url: "/user_login.php",
        data: a,
        dataType: "json",
        success: function(e) {
            "register_using_password" == t && "success" == e.status ? ($.bootstrapGrowl(REGISTERED_SUCCESSFULLY, {
                type: "success",
                delay: 3e3
            }), "" != e.redirect && "undefined" != e.redirect && "yes" == e.redirect ? window.location.href = o : window.location.reload(!0)) : "login_using_password" == t && "success" == e.status ? ($.bootstrapGrowl(LOGGED_IN_SUCCESSFULLY, {
                type: "success",
                delay: 3e3
            }), "" != e.redirect && "undefined" != e.redirect && "yes" == e.redirect ? window.location.href = o : window.location.reload(!0)) : (msg = "", "" !== e.msg.invalid && void 0 !== e.msg.invalid && void 0 !== e.msg.invalid ? msg = e.msg.invalid : msg = e.msg, "login_using_password" == t ? $("#opt_passwordid").addClass("is-invalid") : "register_using_password" == t && $("#btnsubmitregisterpassword").removeClass("disabled"), $.bootstrapGrowl(msg, {
                type: "danger",
                delay: 3e3
            }))
        }
    })
}

function otpLoginRegister(e, t) {
    e.preventDefault(), $(".login_register_loader").removeClass("d-none");
    var a = $("#opt_userid").val();
    setPreviousElement("." + t), jQuery.ajax({
        type: "POST",
        url: "/user_login.php",
        data: {
            email_signup: a,
            action: "OTPSend"
        },
        success: function(e) {
            "opt_send_successfully" == (e = JSON.parse(e)).response && ($(".login_register_loader").addClass("d-none"), $.bootstrapGrowl(OTP_SENT_TO_YOUR_EMAIL_ADDRESS, {
                type: "success",
                delay: 3e3
            }), $("#otpopt_userid").val(a), $(".otp_verification_div").removeClass("d-none"), $(".sign_register").addClass("d-none"), $(".user_register_with_password_div").addClass("d-none"), $("#otp_fullname_required").val(""), $(".otp_user_fullname_div").addClass("d-none"), "yes" === e.response_fullname_required && ($(".otp_user_fullname_div").removeClass("d-none"), $("#otp_fullname_required").val("yes")), $("#otp_user_firstname").val(""), $("#otp_user_lastname").val(""), "" != e.response_fullname_data.firstname && "undefined" != e.response_fullname_data.firstname && $("#otp_user_firstname").val(e.response_fullname_data.firstname), "" != e.response_fullname_data.lastname && "undefined" != e.response_fullname_data.lastname && $("#otp_user_lastname").val(e.response_fullname_data.lastname), handleResendClick())
        }
    })
}

function verifyOTP() {
    var e = $("#otpopt_userid").val(),
        t = $(".otp-input").map((function() {
            return $(this).val()
        })).get().join("");
    $("#btnsubmitloginOtp").addClass("disabled");
    var a = new URLSearchParams(window.location.search),
        n = "";
    if (a.has("backurl")) n = a.get("backurl");
    var o = "",
        i = "";
    if ("yes" == $("#otp_fullname_required").val()) o = $("#otp_user_firstname").val().trim(), i = $("#otp_user_lastname").val().trim();
    var s = $("#prevElement").val();
    jQuery.ajax({
        type: "POST",
        url: "/user_login.php",
        data: {
            email_signup: e,
            otpcode: t,
            action: "OTPVerify",
            backurl: n,
            otp_user_firstname: o,
            otp_user_lastname: i
        },
        success: function(e) {
            "success" == (e = JSON.parse(e)).response ? ("undefined" != s && ".user_register_with_password_div" == s ? $.bootstrapGrowl(REGISTERED_SUCCESSFULLY, {
                type: "success",
                delay: 3e3
            }) : $.bootstrapGrowl(LOGGED_IN_SUCCESSFULLY, {
                type: "success",
                delay: 3e3
            }), "" != e.redirect && "undefined" != e.redirect && "yes" == e.redirect ? window.location.href = n : window.location.reload(!0)) : ($(".otp-input").val(""), $(".otp-input").addClass("is-invalid"), $.bootstrapGrowl(e.error, {
                type: "danger",
                delay: 0
            }))
        }
    })
}

function SendMailToCustomerProductDisabled(e) {
    var t = $("#email_id").val(),
        a = $("#product_id").val();
    if ("pricecalc" == e) {
        var n = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(t);
        if (!n) return bootbox.alert(message_invalid), n
    }
    return $("#" + e).addClass("running disabled"), $.ajax({
        url: "/product_mailcalc.php",
        type: "POST",
        data: "email=" + t + "&product_id=" + a + "&csrf_token_name=" + $("#csrf_token_pricecalc").val() + "&productnotification=" + $("#productnotification").val(),
        success: function(t) {
            "fail" == t ? ($.bootstrapGrowl(MESSAGE_DOMAIN_ERROR, {
                type: "danger",
                delay: 0
            }), $("#" + e).removeClass("running disabled")) : ($.bootstrapGrowl(t), $("#" + e).removeClass("running disabled"))
        }
    }), !1
}

function validate_guest() {
    var e = 1;
    ($("#opt_userid").addClass("ignore"), $("#opt_passwordid").addClass("ignore"), jQuery("#txtEmailGuest").valid() || (e = 0), "1" != ENABLE_TERM_CONDITION_CHECKBOX_WITH_VALUE && "2" != ENABLE_TERM_CONDITION_CHECKBOX_WITH_VALUE || 1 != e) || 0 == validate_term_agree_checkbox(!0, "comment_agreee") && (e = 0);
    if ("undefined" != typeof captchaEnable && CAPTCHA_VERSION && 1 == e && ("v3" == CAPTCHA_VERSION && (0 != $("#g-recaptcha-response").length && "" != $("#g-recaptcha-response").val() || 0 == $("#captcha_error").length && ($(".error_div").append('<div class="row"><div class="col-lg-12 alert alert-danger" id="captcha_error">' + CAPTCHA_INVALID + "</div></div>"), e = 0)), "v2" == CAPTCHA_VERSION && $(".g-recaptcha").length > 0)) {
        var t = grecaptcha.getResponse();
        "" != t && null != t && 0 != t.length || ($(".g-recaptcha").siblings(".error-block").html("<span>" + CAPTCHA_INVALID + "</span>"), e = 0)
    }
    "cart_page" != $("#cart_page").val() && ("1" != PREDEFINED_PRODUCT_TYPE || "1" == PREDEFINED_PRODUCT_TYPE && 1 == SITE_VAR_PREDEFINED_PRODUCT_CHECKBOX) && "product_add_info" == SITE_VAR_CART_AGREE_CHECKBOX && (jQuery("#comment_guestagree").valid() || (e = 0));
    var a = jQuery("#txtEmailGuest").val(),
        n = $('input[id="newsLetter"]:checked').length > 0 ? $("#newsLetter").val() : "",
        o = $("#txtEmailGuest").closest("form").attr("id"),
        i = "",
        s = "",
        r = $("#g-recaptcha-response").val();
    return $("#cart_page").length && "cart_page" == $("#cart_page").val() && (s = "cart_page", i = "&login_frm=cart_page"), e && jQuery.ajax({
        type: "POST",
        url: SITE_DIRECTORY + FILE_EXPRESS_ADDTIONAL_INFO,
        data: "imgGuest_x=12&txtEmailGuest=" + a + "&newsLetter=" + n + "&form_name=" + o + i + "&g-recaptcha-response=" + r,
        success: function(e) {
            if ("success" == e || "success_reload" == e) return jQuery("#additiona_login_box").html(""), "frmadditionallogin" == o || "frmpredefinedlogin" == o ? ($("#div_addinfo_action_box").html(""), "cart_page" == s ? window.location.reload(!0) : 1 == $('button[name="SubmitData"]').length && ("undefined" == typeof MAILING_PRODUCT_FLAG || "undefined" != typeof MAILING_PRODUCT_FLAG && 1 != MAILING_PRODUCT_FLAG) && $('button[name="SubmitData"]').trigger("click")) : "undefined" != typeof MAILING_PRODUCT_FLAG && 1 == MAILING_PRODUCT_FLAG ? jQuery("#" + o).get(0).submit() : jQuery("#" + o).submit(), !1;
            jQuery("#txtEmailGuest").closest(".form-group").find(".error-block").html("<span>" + e + "</span>")
        }
    }), !1
}

function validate_additional_login(e) {
    $("#opt_userid").removeClass("ignore"), $("#opt_passwordid").removeClass("ignore");
    var t = 1;
    jQuery("#opt_userid").valid() || (t = 0, $("#opt_userid").focus()), "login_with_password" == e && (jQuery("#opt_passwordid").valid() || (t = 0));
    var a = "add_opt";
    $("#cart_page").length && "cart_page" == $("#cart_page").val() && (a = "cart_page");
    var n = jQuery("#opt_userid").val(),
        o = jQuery("#opt_passwordid").val();
    return t && jQuery.ajax({
        type: "POST",
        dataType: "json",
        url: "/user_login.php",
        data: {
            email_signup: n,
            password_signup: o,
            login_frm: a,
            btnlogin_x: 1,
            btnlogin_y: 1,
            csrf_token_name: jQuery('[id^="csrf_"]').val(),
            btnlogin: e
        },
        success: function(e) {
            "success" == e ? (login_success(), 1 == $('button[name="SubmitData"]').length && ("undefined" == typeof MAILING_PRODUCT_FLAG || "undefined" != typeof MAILING_PRODUCT_FLAG && 1 != MAILING_PRODUCT_FLAG) && $('button[name="SubmitData"]').trigger("click"), 1 != $('button[name="SubmitBtn"]').length || "undefined" != typeof MAILING_PRODUCT_FLAG && ("undefined" == typeof MAILING_PRODUCT_FLAG || 1 == MAILING_PRODUCT_FLAG) || $('button[name="SubmitBtn"]').hasClass("disabled") || $('button[name="SubmitBtn"]').trigger("click")) : "success_reload" == e ? 1 == $('button[name="SubmitData"]').length && ("undefined" == typeof MAILING_PRODUCT_FLAG || "undefined" != typeof MAILING_PRODUCT_FLAG && 1 != MAILING_PRODUCT_FLAG) ? (login_success(), $('button[name="SubmitData"]').trigger("click")) : window.location.reload(!0) : "success_add_opt" == e ? login_success_pritnstop("PWD") : "undefined" != e.response && "opt_send_successfully" == e.response ? ($(".other_login_div").hide(), $(".otp_authentication_div").hide(), $(".otp_verification_div").show(), handleResendClick()) : "undefined" != e.response && "email_authenticate_successfully" == e.response ? ($(".other_login_div").hide(), $(".otp_authentication_div").hide(), $(".otp_verification_div").hide(), $(".user_password_div").show(), $(".user_login_with_password_div").show()) : "undefined" != e.response && "user_register_authenticate" == e.response ? ($(".other_login_div").hide(), $(".otp_authentication_div").hide(), $(".otp_verification_div").hide(), $(".user_password_div").show(), $(".user_register_with_password_div").show()) : "undefined" != e.error ? jQuery("#opt_userid").parent().siblings(".error-block").html(e.error) : jQuery("#opt_userid").parent().siblings(".error-block").html(e)
        }
    }), !1
}

function login_success() {
    jQuery("#instructions_comments_user").show().removeClass("hide"), parent.Fancybox.getInstance().close(), jQuery("#comment_agree").parent("div").parent("div").parent("div").parent("div").removeClass("hide"), jQuery("#div_addinfo_save_box").show().removeClass("hide"), jQuery("#div_addinfo_action_box").html(""), "undefined" != typeof PREDEFINED_PRODUCT_TYPE && "undefined" != typeof CANVAS_PRODUCT && PREDEFINED_PRODUCT_TYPE == CANVAS_PRODUCT && saveCall()
}

function validate_checkout() {
    var e = jQuery('[name="prdqty"]').length ? jQuery('input[name="prdqty"]').val() : jQuery("#quantity").val();
    if (0 == e || "" == e) return !1;
    if (3 == jQuery("#price_define_method").val()) return !0;
    var t = parseInt($("#minqty").val()),
        a = parseInt($("#maxqty").val());
    if (e < t || e > a) {
        var n = PLEASE_ENTER_QUANTITY_BETWEEN,
            o = MIN_MAX_QUANTITY;
        return n = (n = n.replace("%d", t)).replace("%d", a), o = (o = o.replace("%d", t)).replace("%d", a), !1
    }
}

function validate_agree_checkbox() {
    if (("1" != PREDEFINED_PRODUCT_TYPE || "1" == PREDEFINED_PRODUCT_TYPE && 1 == SITE_VAR_PREDEFINED_PRODUCT_CHECKBOX) && "product_add_info" == SITE_VAR_CART_AGREE_CHECKBOX) {
        if (!$("#comment_agree").prop("checked") && !$("#comment_guestagree").prop("checked")) return 0 == $("#instructions_comments_user .bootstrap-growl").length && $.bootstrapGrowl(PRODUCT_DESIGN_VERIFICATION_ALERT, {
            ele: "#instructions_comments_user",
            type: "danger",
            align: "left",
            delay: 0,
            allow_dismiss: !1
        }), $("#comment_agree").focus(), $(".bootstrap-growl").addClass("text-end"), !1;
        $("#comment_agree").parent("div").removeClass("has-error")
    }
}

function loginPopup(e) {
    if ($("#div_addinfo_action_box").length > 0 && "" != $("#div_addinfo_action_box").html()) {
        $("#div_addinfo_action_box").removeClass("d-none"), void 0 !== e && e.preventDefault(), $("#guest_comment_agree").hide(), Fancybox.close(), new Fancybox([{
            src: "#div_addinfo_action_box"
        }], {
            touch: !1,
            dragToClose: !1,
            on: {
                reveal: (e, t, a) => {
                    $("body").addClass("fancybox-active")
                },
                closing: () => {
                    var e = $(".fancybox_checkout_triger").attr("href");
                    null != e && "" != e && jQuery(".fancybox_checkout_triger")[0].click()
                },
                destroy: (e, t) => {
                    $("body").removeClass("fancybox-active"), resetLoginPopupFormErrors(), window.location.reload()
                }
            }
        });
        $(".fancybox-inner").find("#div_addinfo_action_box").css({
            minHeight: "700px",
            width: "auto",
            height: "70%"
        })
    }
}

function processLogin(e) {
    if (jQuery("#additiona_login_box").find(".error-message").empty(), jQuery(".show_captcha").find(".captcha_error").empty(), void 0 !== e.is_show_captcha && "1" == e.is_show_captcha ? jQuery(".show_captcha").removeClass("d-none") : jQuery(".show_captcha").addClass("d-none"), 1 == e.success) login_success(), 1 == $('button[name="SubmitData"]').length && ("undefined" == typeof MAILING_PRODUCT_FLAG || "undefined" != typeof MAILING_PRODUCT_FLAG && 1 != MAILING_PRODUCT_FLAG) && $('button[name="SubmitData"]').trigger("click"), 1 != $('button[name="SubmitBtn"]').length || "undefined" != typeof MAILING_PRODUCT_FLAG && ("undefined" == typeof MAILING_PRODUCT_FLAG || 1 == MAILING_PRODUCT_FLAG) || $('button[name="SubmitBtn"]').hasClass("disabled") || $('button[name="SubmitBtn"]').trigger("click");
    else if (1 == e.success_reload) 1 == $('button[name="SubmitData"]').length && ("undefined" == typeof MAILING_PRODUCT_FLAG || "undefined" != typeof MAILING_PRODUCT_FLAG && 1 != MAILING_PRODUCT_FLAG) ? (login_success(), $('button[name="SubmitData"]').trigger("click")) : window.location.reload(!0);
    else if (void 0 !== e.captcha_code_error && "" != e.captcha_code_error) jQuery(".show_captcha").find(".captcha_error").html(e.captcha_code_error);
    else if (void 0 !== e.pending_approval && "" != e.pending_approval) jQuery("#additiona_login_box").find(".error-message").html('<span class="alert alert-warning d-block mb-4">' + e.pending_approval + "</span>");
    else if (void 0 !== e.many_login_attempts || void 0 !== e.remaining_attempts && 0 == e.remaining_attempts) jQuery("#opt_userid").parent().siblings(".error-block").empty(), jQuery("#additiona_login_box").find(".error-message").html('<span class="alert alert-danger d-block mb-4">' + TOO_MANY_LOGIN_ATTEMPTS_ERROR.replace("%s", e.block_until) + "</span>");
    else if (void 0 !== e.remaining_attempts && 0 != e.remaining_attempts && e.remaining_attempts <= 2) jQuery("#additiona_login_box").find(".error-message").html('<span class="alert alert-warning d-block mb-4">' + REMAINING_ATTEMPTS_FOR_LOGIN_ERROR.replace("%s", e.remaining_attempts) + "</span>");
    else if (void 0 !== e.error_email) {
        var t = e.error_email;
        jQuery("#opt_userid").parent().siblings(".error-block").html(t)
    } else if (void 0 !== e.invalid) {
        t = e.invalid;
        jQuery("#opt_userid").parent().siblings(".error-block").empty(), jQuery("#additiona_login_box").find(".error-message").html('<span class="alert alert-danger d-block mb-4">' + t + "</span>")
    }
}

function login_success_pritnstop(e) {
    var t = new URLSearchParams(window.location.search),
        a = "";
    if (t.has("pdc")) a = t.get("pdc");
    if ("undefined" != typeof FILE_FILENAME_WITHOUT_EXT && ("product_info" == FILE_FILENAME_WITHOUT_EXT && "yes" == a || "express_product_additional_info" == FILE_FILENAME_WITHOUT_EXT)) jQuery("#instructions_comments_user").show().removeClass("hide"), "OTP" == e ? Fancybox.close() : parent.Fancybox.getInstance().close(), jQuery("#comment_agree").parent("div").parent("div").parent("div").parent("div").removeClass("hide"), jQuery("#div_addinfo_save_box").show().removeClass("hide"), jQuery("#div_addinfo_action_box").html(""), "undefined" != typeof PREDEFINED_PRODUCT_TYPE && "undefined" != typeof CANVAS_PRODUCT && PREDEFINED_PRODUCT_TYPE == CANVAS_PRODUCT && saveCall(), 1 == $('button[name="SubmitData"]').length && ("undefined" == typeof MAILING_PRODUCT_FLAG || "undefined" != typeof MAILING_PRODUCT_FLAG && 1 != MAILING_PRODUCT_FLAG) && $('button[name="SubmitData"]').trigger("click"), 1 != $('button[name="SubmitBtn"]').length || "undefined" != typeof MAILING_PRODUCT_FLAG && ("undefined" == typeof MAILING_PRODUCT_FLAG || 1 == MAILING_PRODUCT_FLAG) || $('button[name="SubmitBtn"]').hasClass("disabled") || $('button[name="SubmitBtn"]').trigger("click");
    else {
        var n = !0;
        if (t.has("backurl")) n = t.get("backurl");
        "OTP" == e ? parent.parent.location.reload(n) : parent.location.reload(n), Fancybox.close()
    }
}
let count_login, counter_login;
jQuery(document).ready((function(e) {
    e(".bulkUpload, .triggerBulkUpload").removeClass("disabled"), e(".triggerBulkUpload").click((function(t) {
        t.preventDefault();
        var a = e(this).data("pos");
        parent.$('[data-itempos="' + a + '"].bulkUpload').trigger("click")
    })), e("#txtEmailGuest").keypress((function(e) {
        if (13 === e.keyCode) return validate_guest(), !1
    })), "undefined" != typeof captchaEnable && "v3" == CAPTCHA_VERSION && grecaptcha.ready((function() {
        grecaptcha.execute(CAPTCHA_SITE_KEY, {
            action: "submit_form"
        }).then((function(t) {
            e("#frmadditionallogin, #frmpredefinedlogin").prepend('<input type="hidden" name="g-recaptcha-response" id="g-recaptcha-response" value="' + t + '">')
        }))
    })), e("#sendmail").on("click", "#product_not_available", (function(e) {
        SendMailToCustomerProductDisabled("pricecalc")
    })), e("#frmadditionalinfo").validate({
        ignore: '.ignore, :hidden:not(:checkbox):not(:radio):not(".filereqire")',
        errorPlacement: function(e, t) {
            t.is(":checkbox") || t.is(":radio") || t.is(":file") ? t.parent(".input-group").length ? t.parents(".input-group:first").siblings(".text-danger").append(e) : e.addClass("text-danger").insertAfter(t.parents(".input-group:first")) : t.parent(".input-group").length ? e.addClass("text-danger").insertAfter(t.parent()) : e.addClass("text-danger").insertAfter(t.parents(".input-group:first"))
        },
        submitHandler: function(t) {
            var a = !0,
                n = "";
            if (e('.additional_option_div input[type="text"], .additional_option_div textarea').each((function() {
                    var t = e(this).attr("id"),
                        o = '<label id="' + t + '-error" class="text-danger" for="' + t + '">' + PRODUCT_ADDITIONAL_OPTION_REQUIRED_ERROR + "</label>",
                        i = e("#" + t + "-error");
                    "" == e.trim(e(this).val()) ? ("" == n && e(this).focus(), i.length ? (i.html(PRODUCT_ADDITIONAL_OPTION_REQUIRED_ERROR), i.css("display", "block")) : e(this).parent(".ops_customclass").parent().append(o), n = e(this), a = !1) : void 0 !== i && i.length && i.remove()
                })), !a) return !1;
            var o = e("#kitprd").val();
            if ((1 != o || void 0 === o) && 0 == validate_checkout()) return !1;
            if (1 == o && 1 == ALLOW_KIT_PARTIAL && e("input[name^='includeinkit']:checked").length <= 0) return e.bootstrapGrowl(SELECT_AT_LEAST_ONE_PRODUCT, {
                type: "danger",
                align: "center",
                delay: 0,
                allow_dismiss: !0
            }), !1;
            if (("" == e("#additiona_login_box").html() && e("#div_addinfo_save_box").removeClass("hide").show(), "undefined" != typeof predefined_product_type && "2" == predefined_product_type) && 0 == validate_book_checkout()) return !1;
            if (1 == o) {
                if (!1 === e("#frmkitinfo").validate().valid() || "" == e("#no_of_kit").val()) return e("#frmkitinfo").submit(), !1;
                if (e("#kitquantity").val(e("#no_of_kit").val()), 0 == validate_agree_checkbox()) return !1;
                if (currentKitProduct < totalkitproduct) {
                    var i = e(".kitproduct:eq(" + currentKitProduct + ")").attr("id");
                    i.split("_")[2];
                    void 0 !== i && (isSubmit = !0)
                }
            }
            if ("string" == typeof dfd && "" == dfd || null == typeof dfd) {
                if (0 == validate_agree_checkbox()) return !1;
                if (e("#SubmitData").val("1"), e("#SubmitBtn").addClass("running disabled"), "undefined" != typeof PREDEFINED_PRODUCT_TYPE && "undefined" != typeof PHOTOPRINT_PRODUCT && PREDEFINED_PRODUCT_TYPE == PHOTOPRINT_PRODUCT) return submitPrintImages(), !1;
                t.submit()
            } else "object" == typeof dfd && dfd.done((function(a) {
                return 0 != validate_agree_checkbox() && (e("#SubmitData").val("1"), e("#SubmitBtn").addClass("running disabled"), "undefined" != typeof PREDEFINED_PRODUCT_TYPE && "undefined" != typeof PHOTOPRINT_PRODUCT && PREDEFINED_PRODUCT_TYPE == PHOTOPRINT_PRODUCT ? (submitPrintImages(), !1) : void t.submit())
            }))
        }
    }), e("#frmkitinfo").validate(), e("body").on("keyup change", "#no_of_kit", (function(e) {
        getkitamount()
    }));
    let t = document.querySelector("#btnresendotp");
    t && t.addEventListener("click", handleResendClick), e(".login_basic").removeClass("d-none"), e(".sign_register").addClass("d-none"), e(".user_login_with_password_div").addClass("d-none"), e(".otp_verification_div").addClass("d-none"), e("body").on("input", "#opt_userid", (function() {
        e(this).val().trim().length > 0 ? e("#btnlogin").removeClass("disabled") : e("#btnlogin").addClass("disabled")
    })), e("body").on("keypress", "#opt_userid", (function(t) {
        13 === t.which && (t.preventDefault(), e(this).val().trim().length > 0 && e("#btnlogin").trigger("click"))
    })), e("body").on("keypress", "#opt_passwordid", (function(t) {
        13 === t.which && (t.preventDefault(), e(this).val().trim().length > 0 && e("#btnsubmitloginpassword").trigger("click"))
    })), e("body").on("input", "#opt_passwordid", (function() {
        e(this).removeClass("is-invalid");
        const t = e("#signup_user_firstname").val().trim(),
            a = e("#signup_user_lastname").val().trim(),
            n = e("#user_fullname_required").val();
        e(this).val().trim().length > 0 ? (e("#btnsubmitloginpassword").removeClass("disabled"), "yes" == n && "" == t && "" == a && e("#btnsubmitloginpassword").addClass("disabled")) : e("#btnsubmitloginpassword").addClass("disabled")
    })), e("body").on("input change", "#company_name, #companysize, #phone_profile", toggleButton), e(document).on("keydown input paste", ".otp-input", (function(t) {
        const a = t.which || t.keyCode;
        if ("paste" === t.type) {
            const a = t.originalEvent.clipboardData.getData("text").trim();
            if (/^\d{6}$/.test(a)) {
                const t = a.split("");
                e(".otp-input").each((function(a) {
                    e(this).val(t[a] || "")
                }))
            }
            t.preventDefault()
        }
        setTimeout((function() {
            e(".otp-input").removeClass("is-invalid");
            const n = e(".otp-input").toArray().every((t => "" !== e(t).val().trim())),
                o = e("#btnsubmitloginOtp"),
                i = e("#otp_user_firstname").val().trim(),
                s = e("#otp_user_lastname").val().trim(),
                r = e("#otp_fullname_required").val();
            n ? (o.removeClass("disabled").prop("disabled", !1), "yes" == r && "" == i && "" == s && o.addClass("disabled").prop("disabled", !0)) : o.addClass("disabled").prop("disabled", !0), "keydown" === t.type && 13 === a && n && !o.hasClass("disabled") && (t.preventDefault(), o.trigger("click"))
        }), 10)
    })), e("body").on("click", "#btnPasswordlogin", (function(e) {
        e.preventDefault(), showPreviousElement(e, ".otp_verification_div"), setPreviousElement(".login_basic")
    })), e("body").on("click", "#mainpage_forgot", (function(t) {
        jQuery.ajax({
            type: "POST",
            url: "/user_login.php",
            data: {
                login_frm: "forgot_password",
                csrf_token_name: jQuery('[id^="csrf_"]').val()
            },
            success: function(t) {
                var a = e("#opt_userid").val();
                e("#forgotPassMail").text(a), e(".sign_register").hide(), e(".user_forgot_password_div").show(), e(".user_forgot_password_div").addClass("user_forgot_password_open")
            }
        })
    })), e("#btnsubmitregisterpassword").addClass("disabled"), e("body").on("click", "#companyDetailModalClose", (function(e) {
        e.preventDefault(), window.location.reload(!0)
    })), e("body").on("click", ".bulkUpload.cartDesign", (function(t) {
        t.preventDefault();
        var a = e(this).attr("href");
        e(".templateImages").html(""), e(this).parents(".cart_listing_card").find("a.fancybox").each((function() {
            var t = e('<img class="w-100">');
            t.attr("src", e(this).attr("href")), e(".templateImages").append(t)
        }));
        var n = e(this).data("id"),
            o = (e(this).data("folder"), e(this).attr("title")),
            i = e(this).data("pid"),
            s = e(this).data("usertemp"),
            r = e(this).data("itempos"),
            l = e(this).parent().find(".designProductTitle").text();
        t.preventDefault(), url = e(this).attr("data-src"), Fancybox.show([{
            src: SITE_URL + FILE_PRODUCT_XLS_UPLOAD + "?pid=" + i + "&templateId=" + n + "&usertemp=" + s + "&itempos=" + r,
            type: "iframe",
            touch: !1,
            toolbar: !1
        }], {
            on: {
                done: function(t) {
                    e("#preButtons").removeClass("d-none"), e("#actionBlock").addClass("d-none"), e("#templateStudioLink").val(a), e("#templateId").val(n), e("#templateTitle").text(o), e("#productTitle").text(l)
                }
            }
        })
    }))
}));
let countdownResendEnabled, isResendEnabled = !0;

function handleResendClick() {
    if (isResendEnabled) {
        isResendEnabled = !1;
        let e = document.getElementById("btnresendotp"),
            t = document.getElementById("resendotp_timer");
        e.disabled = !0;
        let a = 30;
        t.innerText = "Resend in (" + a + "s)", countdownResendEnabled = setInterval((function() {
            a--, t.innerText = "Resend in (" + a + "s)", a <= 0 && (clearInterval(countdownResendEnabled), t.innerText = "", e.disabled = !1, isResendEnabled = !0)
        }), 1e3)
    }
}

function resetInputFieldError(e) {
    e.val(""), e.focus().blur(), e.parent().parent("div").removeClass("has-error"), e.parent().parent("div").removeClass("has-success"), e.removeClass("is-invalid"), e.removeAttr("aria-invalid", "false"), e.next(".error-block").html("&nbsp;"), e.parent().siblings(".error-block").html("&nbsp;")
}

function resetLoginPopupFormErrors() {
    resetInputFieldError($("#opt_userid")), resetInputFieldError($("#otpcode")), $(".other_login_div").show(), $(".otp_authentication_div").show(), $(".otp_verification_div").hide(), $(".otp_error_msg_div").hide(), clearInterval(counter_login), clearInterval(countdownResendEnabled);
    let e = document.getElementById("btnresendotp"),
        t = document.getElementById("resendotp_timer");
    e.disabled = !1, t.innerText = "", isResendEnabled = !0, resetInputFieldError($("#opt_passwordid")), resetInputFieldError($("#userpassword")), resetInputFieldError($("#userconfirmpassword")), $(".user_password_div").hide(), $(".user_login_with_password_div").hide(), $(".user_register_with_password_div").hide(), $(".otp_error_msg_div").hide(), $(".user_login_error_msg_div").hide(), $(".user_register_error_msg_div").hide(), $(".user_forgot_password_div").hide(), $(".user_forgot_password_div").removeClass("user_forgot_password_open")
}
if ($("body").on("click", "#btnresendotp", (function(e) {
        jQuery.ajax({
            type: "POST",
            url: "/user_login.php",
            data: {
                resendotp: "yes"
            },
            success: function(e) {
                "success" == e && handleResendClick()
            }
        })
    })), $("#btnsubmitotp").click((function() {
        let e = $("#otpcode"),
            t = 1;
        if (jQuery("#otpcode").valid() || (t = 0, e.focus()), t) {
            let t = jQuery("#otpcode").val();
            jQuery.ajax({
                type: "POST",
                url: "/user_login.php",
                dataType: "json",
                data: {
                    otpcode: t,
                    csrf_token_name: jQuery('[id^="csrf_"]').val()
                },
                beforeSend: function() {
                    $("#btnsubmitotp").addClass("running disabled")
                },
                success: function(t) {
                    if ("undefined" != t.response && ("timeout" == t.response || "nocodematch" == t.response)) {
                        resetInputFieldError(e);
                        let a = '<div class="alert alert-danger"><a href="#" class="close" data-bs-dismiss="alert" aria-label="close">&times;</a> ' + t.msg + " </div>";
                        return $(".otp_error_msg_div").show(), $(".otp_error_msg_div").html(a), $("#btnsubmitotp").removeClass("running disabled"), !1
                    }
                    "undefined" != t.response && "success" == t.response && login_success_pritnstop("OTP")
                }
            })
        }
    })), $(document).on("keyup", "#userpassword", (function() {
        const e = $(this).val();
        $("#lengthCheck").toggleClass("text-dark", e.length >= 6).toggleClass("text-muted", e.length < 6).find("i").toggleClass("fa-check-fill", e.length >= 6).toggleClass("fa-check-onfill", e.length < 6), $("#uppercaseCheck").toggleClass("text-dark", /[A-Z]/.test(e)).toggleClass("text-muted", !/[A-Z]/.test(e)).find("i").toggleClass("fa-check-fill", /[A-Z]/.test(e)).toggleClass("fa-check-onfill", !/[A-Z]/.test(e)), $("#numberCheck").toggleClass("text-dark", /\d/.test(e)).toggleClass("text-muted", !/\d/.test(e)).find("i").toggleClass("fa-check-fill", /\d/.test(e)).toggleClass("fa-check-onfill", !/\d/.test(e)), $("#specialCharCheck").toggleClass("text-dark", /[_@./#&+!-]/.test(e)).toggleClass("text-muted", !/[_@./#&+!-]/.test(e)).find("i").toggleClass("fa-check-fill", /[_@./#&+!-]/.test(e)).toggleClass("fa-check-onfill", !/[_@./#&+!-]/.test(e))
    })), $(document).on("keyup", "#userconfirmpassword", (function(e) {
        const t = $("#userpassword").val().trim(),
            a = $("#userconfirmpassword").val().trim();
        let n = !1;
        const o = $("#user_firstname").val().trim(),
            i = $("#user_lastname").val().trim();
        t !== a ? ($("#userconfirmpassword").addClass("is-invalid"), $(".userconfirmpasswordError").text("Passwords do not match").show()) : ($("#userconfirmpassword").removeClass("is-invalid"), $(".userconfirmpasswordError").text("").hide(), n = !0), "" !== t && "" !== a && n && "" != o && "" != i ? ($("#btnsubmitregisterpassword").removeClass("disabled").prop("disabled", !1), 13 === e.which && (e.preventDefault(), $("#btnsubmitregisterpassword").trigger("click"))) : $("#btnsubmitregisterpassword").addClass("disabled").prop("disabled", !0)
    })), $(document).on("keydown", "#companysize", (function(e) {
        9 !== e.which || e.shiftKey || (e.preventDefault(), $("#saveCompanyDetails").focus())
    })), $("#FrmCompanyInfo").length > 0) {
    var defaultcountry = $("#countryIsoCodeProfile").val(),
        onlyCountries = jQuery.parseJSON($("#countryJsonProfile").val()),
        phone = document.querySelector("#phone_profile"),
        countries = onlyCountries.length > 1 ? [defaultcountry] : [];
    null != phone && (iti = window.intlTelInput(phone, {
        preferredCountries: countries,
        onlyCountries: onlyCountries
    }), phone.addEventListener("countrychange", (function(e) {
        var t = iti.getSelectedCountryData();
        $("#countryIsoCodeProfile").val(t.iso2)
    })), iti.setCountry(defaultcountry))
}
$("body").on("input", "#user_firstname, #user_lastname", (function() {
    const e = $("#user_firstname").val().trim(),
        t = $("#user_lastname").val().trim(),
        a = $("#userpassword").val().trim(),
        n = $("#userconfirmpassword").val().trim();
    "" != e && "" != t && "" !== a && "" !== n && a == n ? $("#btnsubmitregisterpassword").removeClass("disabled").prop("disabled", !1) : $("#btnsubmitregisterpassword").addClass("disabled").prop("disabled", !0)
})), $("body").on("input", "#otp_user_firstname, #otp_user_lastname", (function() {
    const e = $(".otp-input").toArray().every((e => "" !== $(e).val().trim())),
        t = $("#otp_user_firstname").val().trim(),
        a = $("#otp_user_lastname").val().trim();
    e && "" != t && "" != a ? $("#btnsubmitloginOtp").removeClass("disabled").prop("disabled", !1) : $("#btnsubmitloginOtp").addClass("disabled").prop("disabled", !0)
})), $("body").on("input", "#signup_user_firstname, #signup_user_lastname", (function() {
    const e = $("#signup_user_firstname").val().trim(),
        t = $("#signup_user_lastname").val().trim(),
        a = $("#opt_passwordid").val().trim();
    "" != e && "" != t && "" != a ? $("#btnsubmitloginpassword").removeClass("disabled") : $("#btnsubmitloginpassword").addClass("disabled")
}));