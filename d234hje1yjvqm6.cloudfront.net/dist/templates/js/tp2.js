! function(e) {
    "function" == typeof define && define.amd ? define(["jquery"], e) : "object" == typeof module && module.exports ? module.exports = e(require("jquery")) : e(jQuery)
}((function(e) {
    e.extend(e.fn, {
        validate: function(t) {
            if (this.length) {
                var i = e.data(this[0], "validator");
                return i || (this.attr("novalidate", "novalidate"), i = new e.validator(t, this[0]), e.data(this[0], "validator", i), i.settings.onsubmit && (this.on("click.validate", ":submit", (function(t) {
                    i.submitButton = t.currentTarget, e(this).hasClass("cancel") && (i.cancelSubmit = !0), void 0 !== e(this).attr("formnovalidate") && (i.cancelSubmit = !0)
                })), this.on("submit.validate", (function(t) {
                    function s() {
                        var s, n;
                        return i.submitButton && (i.settings.submitHandler || i.formSubmitted) && (s = e("<input type='hidden'/>").attr("name", i.submitButton.name).val(e(i.submitButton).val()).appendTo(i.currentForm)), !(i.settings.submitHandler && !i.settings.debug) || (n = i.settings.submitHandler.call(i, i.currentForm, t), s && s.remove(), void 0 !== n && n)
                    }
                    return i.settings.debug && t.preventDefault(), i.cancelSubmit ? (i.cancelSubmit = !1, s()) : i.form() ? i.pendingRequest ? (i.formSubmitted = !0, !1) : s() : (i.focusInvalid(), !1)
                }))), i)
            }
            t && t.debug && window.console && console.warn("Nothing selected, can't validate, returning nothing.")
        },
        valid: function() {
            var t, i, s;
            return e(this[0]).is("form") ? t = this.validate().form() : (s = [], t = !0, i = e(this[0].form).validate(), this.each((function() {
                (t = i.element(this) && t) || (s = s.concat(i.errorList))
            })), i.errorList = s), t
        },
        rules: function(t, i) {
            var s, n, o, a, r, l, d = this[0],
                c = void 0 !== this.attr("contenteditable") && "false" !== this.attr("contenteditable");
            if (null != d && (!d.form && c && (d.form = this.closest("form")[0], d.name = this.attr("name")), null != d.form)) {
                if (t) switch (n = (s = e.data(d.form, "validator").settings).rules, o = e.validator.staticRules(d), t) {
                    case "add":
                        e.extend(o, e.validator.normalizeRule(i)), delete o.messages, n[d.name] = o, i.messages && (s.messages[d.name] = e.extend(s.messages[d.name], i.messages));
                        break;
                    case "remove":
                        return i ? (l = {}, e.each(i.split(/\s/), (function(e, t) {
                            l[t] = o[t], delete o[t]
                        })), l) : (delete n[d.name], o)
                }
                return (a = e.validator.normalizeRules(e.extend({}, e.validator.classRules(d), e.validator.attributeRules(d), e.validator.dataRules(d), e.validator.staticRules(d)), d)).required && (r = a.required, delete a.required, a = e.extend({
                    required: r
                }, a)), a.remote && (r = a.remote, delete a.remote, a = e.extend(a, {
                    remote: r
                })), a
            }
        }
    });
    var t, i = function(e) {
        return e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "")
    };
    e.extend(e.expr.pseudos || e.expr[":"], {
        blank: function(t) {
            return !i("" + e(t).val())
        },
        filled: function(t) {
            var s = e(t).val();
            return null !== s && !!i("" + s)
        },
        unchecked: function(t) {
            return !e(t).prop("checked")
        }
    }), e.validator = function(t, i) {
        this.settings = e.extend(!0, {}, e.validator.defaults, t), this.currentForm = i, this.init()
    }, e.validator.format = function(t, i) {
        return 1 === arguments.length ? function() {
            var i = e.makeArray(arguments);
            return i.unshift(t), e.validator.format.apply(this, i)
        } : (void 0 === i || (arguments.length > 2 && i.constructor !== Array && (i = e.makeArray(arguments).slice(1)), i.constructor !== Array && (i = [i]), e.each(i, (function(e, i) {
            t = t.replace(new RegExp("\\{" + e + "\\}", "g"), (function() {
                return i
            }))
        }))), t)
    }, e.extend(e.validator, {
        defaults: {
            messages: {},
            groups: {},
            rules: {},
            errorClass: "error",
            pendingClass: "pending",
            validClass: "valid",
            errorElement: "label",
            focusCleanup: !1,
            focusInvalid: !0,
            errorContainer: e([]),
            errorLabelContainer: e([]),
            afterValidate: function() {},
            onsubmit: !0,
            ignore: ":hidden",
            ignoreTitle: !1,
            onfocusin: function(e) {
                this.lastActive = e, this.settings.focusCleanup && (this.settings.unhighlight && this.settings.unhighlight.call(this, e, this.settings.errorClass, this.settings.validClass), this.hideThese(this.errorsFor(e)))
            },
            onfocusout: function(e) {
                this.checkable(e) || !(e.name in this.submitted) && this.optional(e) || this.element(e)
            },
            onkeyup: function(t, i) {
                9 === i.which && "" === this.elementValue(t) || -1 !== e.inArray(i.keyCode, [16, 17, 18, 20, 35, 36, 37, 38, 39, 40, 45, 144, 225]) || (t.name in this.submitted || t.name in this.invalid) && this.element(t)
            },
            onclick: function(e) {
                e.name in this.submitted ? this.element(e) : e.parentNode.name in this.submitted && this.element(e.parentNode)
            },
            highlight: function(t, i, s) {
                "radio" === t.type ? this.findByName(t.name).addClass(i).removeClass(s) : e(t).addClass(i).removeClass(s)
            },
            unhighlight: function(t, i, s) {
                "radio" === t.type ? this.findByName(t.name).removeClass(i).addClass(s) : e(t).removeClass(i).addClass(s)
            }
        },
        setDefaults: function(t) {
            e.extend(e.validator.defaults, t)
        },
        messages: {
            required: "This field is required.",
            remote: "Please fix this field.",
            email: "Please enter a valid email address.",
            url: "Please enter a valid URL.",
            date: "Please enter a valid date.",
            dateISO: "Please enter a valid date (ISO).",
            number: "Please enter a valid number.",
            digits: "Please enter only digits.",
            equalTo: "Please enter the same value again.",
            maxlength: e.validator.format("Please enter no more than {0} characters."),
            minlength: e.validator.format("Please enter at least {0} characters."),
            rangelength: e.validator.format("Please enter a value between {0} and {1} characters long."),
            range: e.validator.format("Please enter a value between {0} and {1}."),
            max: e.validator.format("Please enter a value less than or equal to {0}."),
            min: e.validator.format("Please enter a value greater than or equal to {0}."),
            step: e.validator.format("Please enter a multiple of {0}.")
        },
        autoCreateRanges: !1,
        prototype: {
            init: function() {
                this.labelContainer = e(this.settings.errorLabelContainer), this.errorContext = this.labelContainer.length && this.labelContainer || e(this.currentForm), this.containers = e(this.settings.errorContainer).add(this.settings.errorLabelContainer), this.submitted = {}, this.valueCache = {}, this.pendingRequest = 0, this.pending = {}, this.invalid = {}, this.reset();
                var t, i = this.currentForm,
                    s = this.groups = {};

                function n(t) {
                    var s = void 0 !== e(this).attr("contenteditable") && "false" !== e(this).attr("contenteditable");
                    if (!this.form && s && (this.form = e(this).closest("form")[0], this.name = e(this).attr("name")), i === this.form) {
                        var n = e.data(this.form, "validator"),
                            o = "on" + t.type.replace(/^validate/, ""),
                            a = n.settings;
                        a[o] && !e(this).is(a.ignore) && a[o].call(n, this, t)
                    }
                }
                e.each(this.settings.groups, (function(t, i) {
                    "string" == typeof i && (i = i.split(/\s/)), e.each(i, (function(e, i) {
                        s[i] = t
                    }))
                })), t = this.settings.rules, e.each(t, (function(i, s) {
                    t[i] = e.validator.normalizeRule(s)
                })), e(this.currentForm).on("focusin.validate focusout.validate keyup.validate", ":text, [type='password'], [type='file'], select, textarea, [type='number'], [type='search'], [type='tel'], [type='url'], [type='email'], [type='datetime'], [type='date'], [type='month'], [type='week'], [type='time'], [type='datetime-local'], [type='range'], [type='color'], [type='radio'], [type='checkbox'], [contenteditable], [type='button']", n).on("click.validate", "select, option, [type='radio'], [type='checkbox']", n), this.settings.invalidHandler && e(this.currentForm).on("invalid-form.validate", this.settings.invalidHandler)
            },
            form: function() {
                return this.checkForm(), e.extend(this.submitted, this.errorMap), this.invalid = e.extend({}, this.errorMap), this.valid() || e(this.currentForm).triggerHandler("invalid-form", [this]), this.showErrors(), this.valid()
            },
            checkForm: function() {
                this.prepareForm();
                for (var e = 0, t = this.currentElements = this.elements(); t[e]; e++) this.check(t[e]);
                return this.valid()
            },
            element: function(t) {
                var i, s, n = this.clean(t),
                    o = this.validationTargetFor(n),
                    a = this,
                    r = !0;
                return void 0 === o ? delete this.invalid[n.name] : (this.prepareElement(o), this.currentElements = e(o), (s = this.groups[o.name]) && e.each(this.groups, (function(e, t) {
                    t === s && e !== o.name && (n = a.validationTargetFor(a.clean(a.findByName(e)))) && n.name in a.invalid && (a.currentElements.push(n), r = a.check(n) && r)
                })), i = !1 !== this.check(o), r = r && i, this.invalid[o.name] = !i, this.numberOfInvalids() || (this.toHide = this.toHide.add(this.containers)), this.showErrors(), e(t).attr("aria-invalid", !i)), r
            },
            showErrors: function(t) {
                if (t) {
                    var i = this;
                    e.extend(this.errorMap, t), this.errorList = e.map(this.errorMap, (function(e, t) {
                        return {
                            message: e,
                            element: i.findByName(t)[0]
                        }
                    })), this.successList = e.grep(this.successList, (function(e) {
                        return !(e.name in t)
                    }))
                }
                this.settings.showErrors ? this.settings.showErrors.call(this, this.errorMap, this.errorList) : this.defaultShowErrors(), this.settings.afterValidate.call(this, this.errorList, this.elements())
            },
            resetForm: function() {
                e.fn.resetForm && e(this.currentForm).resetForm(), this.invalid = {}, this.submitted = {}, this.prepareForm(), this.hideErrors();
                var t = this.elements().removeData("previousValue").removeAttr("aria-invalid");
                this.resetElements(t)
            },
            resetElements: function(e) {
                var t;
                if (this.settings.unhighlight)
                    for (t = 0; e[t]; t++) this.settings.unhighlight.call(this, e[t], this.settings.errorClass, ""), this.findByName(e[t].name).removeClass(this.settings.validClass);
                else e.removeClass(this.settings.errorClass).removeClass(this.settings.validClass)
            },
            numberOfInvalids: function() {
                return this.objectLength(this.invalid)
            },
            objectLength: function(e) {
                var t, i = 0;
                for (t in e) void 0 !== e[t] && null !== e[t] && !1 !== e[t] && i++;
                return i
            },
            hideErrors: function() {
                this.hideThese(this.toHide)
            },
            hideThese: function(e) {
                e.not(this.containers).text(""), this.addWrapper(e).hide()
            },
            valid: function() {
                return 0 === this.size()
            },
            size: function() {
                return this.errorList.length
            },
            focusInvalid: function() {
                if (this.settings.focusInvalid) try {
                    e(this.findLastActive() || this.errorList.length && this.errorList[0].element || []).filter(":visible").trigger("focus").trigger("focusin")
                } catch (e) {}
            },
            findLastActive: function() {
                var t = this.lastActive;
                return t && 1 === e.grep(this.errorList, (function(e) {
                    return e.element.name === t.name
                })).length && t
            },
            elements: function() {
                var t = this,
                    i = {};
                return e(this.currentForm).find("input, select, textarea, [contenteditable]").not(":submit, :reset, :image, :disabled").not(this.settings.ignore).filter((function() {
                    var s = this.name || e(this).attr("name"),
                        n = void 0 !== e(this).attr("contenteditable") && "false" !== e(this).attr("contenteditable");
                    return !s && t.settings.debug && window.console && console.error("%o has no name assigned", this), n && (this.form = e(this).closest("form")[0], this.name = s), this.form === t.currentForm && (!(s in i || !t.objectLength(e(this).rules())) && (i[s] = !0, !0))
                }))
            },
            clean: function(t) {
                return e(t)[0]
            },
            errors: function() {
                var t = this.settings.errorClass.split(" ").join(".");
                return e(this.settings.errorElement + "." + t, this.errorContext)
            },
            resetInternals: function() {
                this.successList = [], this.errorList = [], this.errorMap = {}, this.toShow = e([]), this.toHide = e([])
            },
            reset: function() {
                this.resetInternals(), this.currentElements = e([])
            },
            prepareForm: function() {
                this.reset(), this.toHide = this.errors().add(this.containers)
            },
            prepareElement: function(e) {
                this.reset(), this.toHide = this.errorsFor(e)
            },
            elementValue: function(t) {
                var i, s, n = e(t),
                    o = t.type,
                    a = void 0 !== n.attr("contenteditable") && "false" !== n.attr("contenteditable");
                return "radio" === o || "checkbox" === o ? this.findByName(t.name).filter(":checked").val() : "number" === o && void 0 !== t.validity ? t.validity.badInput ? "NaN" : n.val() : (i = a ? n.text() : n.val(), i = t.hasAttribute("contenteditable") ? n.text() : n.val(), "file" === o ? "C:\\fakepath\\" === i.substr(0, 12) ? i.substr(12) : (s = i.lastIndexOf("/")) >= 0 || (s = i.lastIndexOf("\\")) >= 0 ? i.substr(s + 1) : i : "string" == typeof i ? i.replace(/\r/g, "") : i)
            },
            check: function(t) {
                t = this.validationTargetFor(this.clean(t));
                var i, s, n, o, a = e(t).rules(),
                    r = e.map(a, (function(e, t) {
                        return t
                    })).length,
                    l = !1,
                    d = this.elementValue(t);
                for (s in "function" == typeof a.normalizer ? o = a.normalizer : "function" == typeof this.settings.normalizer && (o = this.settings.normalizer), o && (d = o.call(t, d), delete a.normalizer), a) {
                    n = {
                        method: s,
                        parameters: a[s]
                    };
                    try {
                        if ("dependency-mismatch" === (i = e.validator.methods[s].call(this, d, t, n.parameters)) && 1 === r) {
                            l = !0;
                            continue
                        }
                        if (l = !1, "pending" === i) return void(this.toHide = this.toHide.not(this.errorsFor(t)));
                        if (!i) return this.formatAndAdd(t, n), !1
                    } catch (e) {
                        throw this.settings.debug && window.console && console.log("Exception occurred when checking element " + t.id + ", check the '" + n.method + "' method.", e), e instanceof TypeError && (e.message += ".  Exception occurred when checking element " + t.id + ", check the '" + n.method + "' method."), e
                    }
                }
                if (!l) return this.objectLength(a) && this.successList.push(t), !0
            },
            customDataMessage: function(t, i) {
                return e(t).data("msg" + i.charAt(0).toUpperCase() + i.substring(1).toLowerCase()) || e(t).data("msg")
            },
            customMessage: function(e, t) {
                var i = this.settings.messages[e];
                return i && (i.constructor === String ? i : i[t])
            },
            findDefined: function() {
                for (var e = 0; e < arguments.length; e++)
                    if (void 0 !== arguments[e]) return arguments[e]
            },
            defaultMessage: function(t, i) {
                "string" == typeof i && (i = {
                    method: i
                });
                var s = this.findDefined(this.customMessage(t.name, i.method), this.customDataMessage(t, i.method), !this.settings.ignoreTitle && t.title || void 0, e.validator.messages[i.method], "<strong>Warning: No message defined for " + t.name + "</strong>"),
                    n = /\$?\{(\d+)\}/g;
                return "function" == typeof s ? s = s.call(this, i.parameters, t) : n.test(s) && (s = e.validator.format(s.replace(n, "{$1}"), i.parameters)), s
            },
            formatAndAdd: function(e, t) {
                var i = this.defaultMessage(e, t);
                this.errorList.push({
                    message: i,
                    element: e,
                    method: t.method
                }), this.errorMap[e.name] = i, this.submitted[e.name] = i
            },
            addWrapper: function(e) {
                return this.settings.wrapper && (e = e.add(e.parent(this.settings.wrapper))), e
            },
            defaultShowErrors: function() {
                var e, t, i;
                for (e = 0; this.errorList[e]; e++) i = this.errorList[e], this.settings.highlight && this.settings.highlight.call(this, i.element, this.settings.errorClass, this.settings.validClass), this.showLabel(i.element, i.message);
                if (this.errorList.length && (this.toShow = this.toShow.add(this.containers)), this.settings.success)
                    for (e = 0; this.successList[e]; e++) this.showLabel(this.successList[e]);
                if (this.settings.unhighlight)
                    for (e = 0, t = this.validElements(); t[e]; e++) this.settings.unhighlight.call(this, t[e], this.settings.errorClass, this.settings.validClass);
                this.toHide = this.toHide.not(this.toShow), this.hideErrors(), this.addWrapper(this.toShow).show()
            },
            validElements: function() {
                return this.currentElements.not(this.invalidElements())
            },
            invalidElements: function() {
                return e(this.errorList).map((function() {
                    return this.element
                }))
            },
            showLabel: function(t, i) {
                var s, n, o, a, r = this.errorsFor(t),
                    l = this.idOrName(t),
                    d = e(t).attr("aria-describedby");
                r.length ? (r.removeClass(this.settings.validClass).addClass(this.settings.errorClass), r.html(i)) : (s = r = e("<" + this.settings.errorElement + ">").attr("id", l + "-error").addClass(this.settings.errorClass).html(i || ""), this.settings.wrapper && (s = r.hide().show().wrap("<" + this.settings.wrapper + "/>").parent()), this.labelContainer.length ? this.labelContainer.append(s) : this.settings.errorPlacement ? this.settings.errorPlacement.call(this, s, e(t)) : s.insertAfter(t), r.is("label") ? r.attr("for", l) : 0 === r.parents("label[for='" + this.escapeCssMeta(l) + "']").length && (o = r.attr("id"), d ? d.match(new RegExp("\\b" + this.escapeCssMeta(o) + "\\b")) || (d += " " + o) : d = o, e(t).attr("aria-describedby", d), (n = this.groups[t.name]) && (a = this, e.each(a.groups, (function(t, i) {
                    i === n && e("[name='" + a.escapeCssMeta(t) + "']", a.currentForm).attr("aria-describedby", r.attr("id"))
                }))))), !i && this.settings.success && (r.text(""), "string" == typeof this.settings.success ? r.addClass(this.settings.success) : this.settings.success(r, t)), this.toShow = this.toShow.add(r)
            },
            errorsFor: function(t) {
                var i = this.escapeCssMeta(this.idOrName(t)),
                    s = e(t).attr("aria-describedby"),
                    n = "label[for='" + i + "'], label[for='" + i + "'] *";
                return s && (n = n + ", #" + this.escapeCssMeta(s).replace(/\s+/g, ", #")), this.errors().filter(n)
            },
            escapeCssMeta: function(e) {
                return void 0 === e ? "" : e.replace(/([\\!"#$%&'()*+,./:;<=>?@\[\]^`{|}~])/g, "\\$1")
            },
            idOrName: function(e) {
                return this.groups[e.name] || (this.checkable(e) ? e.name : e.id || e.name)
            },
            validationTargetFor: function(t) {
                return this.checkable(t) && (t = this.findByName(t.name)), e(t).not(this.settings.ignore)[0]
            },
            checkable: function(e) {
                return /radio|checkbox/i.test(e.type)
            },
            findByName: function(t) {
                return e(this.currentForm).find("[name='" + this.escapeCssMeta(t) + "']")
            },
            getLength: function(t, i) {
                switch (i.nodeName.toLowerCase()) {
                    case "select":
                        return e("option:selected", i).length;
                    case "input":
                        if (this.checkable(i)) return this.findByName(i.name).filter(":checked").length
                }
                return t.length
            },
            depend: function(e, t) {
                return !this.dependTypes[typeof e] || this.dependTypes[typeof e](e, t)
            },
            dependTypes: {
                boolean: function(e) {
                    return e
                },
                string: function(t, i) {
                    return !!e(t, i.form).length
                },
                function: function(e, t) {
                    return e(t)
                }
            },
            optional: function(t) {
                var i = this.elementValue(t);
                return !e.validator.methods.required.call(this, i, t) && "dependency-mismatch"
            },
            startRequest: function(t) {
                this.pending[t.name] || (this.pendingRequest++, e(t).addClass(this.settings.pendingClass), this.pending[t.name] = !0)
            },
            stopRequest: function(t, i) {
                this.pendingRequest--, this.pendingRequest < 0 && (this.pendingRequest = 0), delete this.pending[t.name], e(t).removeClass(this.settings.pendingClass), i && 0 === this.pendingRequest && this.formSubmitted && this.form() && 0 === this.pendingRequest ? (e(this.currentForm).trigger("submit"), this.submitButton && e("input:hidden[name='" + this.submitButton.name + "']", this.currentForm).remove(), this.formSubmitted = !1) : !i && 0 === this.pendingRequest && this.formSubmitted && (e(this.currentForm).triggerHandler("invalid-form", [this]), this.formSubmitted = !1)
            },
            previousValue: function(t, i) {
                return i = "string" == typeof i && i || "remote", e.data(t, "previousValue") || e.data(t, "previousValue", {
                    old: null,
                    valid: !0,
                    message: this.defaultMessage(t, {
                        method: i
                    })
                })
            },
            destroy: function() {
                this.resetForm(), e(this.currentForm).off(".validate").removeData("validator").find(".validate-equalTo-blur").off(".validate-equalTo").removeClass("validate-equalTo-blur").find(".validate-lessThan-blur").off(".validate-lessThan").removeClass("validate-lessThan-blur").find(".validate-lessThanEqual-blur").off(".validate-lessThanEqual").removeClass("validate-lessThanEqual-blur").find(".validate-greaterThanEqual-blur").off(".validate-greaterThanEqual").removeClass("validate-greaterThanEqual-blur").find(".validate-greaterThan-blur").off(".validate-greaterThan").removeClass("validate-greaterThan-blur")
            }
        },
        classRuleSettings: {
            required: {
                required: !0
            },
            email: {
                email: !0
            },
            url: {
                url: !0
            },
            date: {
                date: !0
            },
            dateISO: {
                dateISO: !0
            },
            number: {
                number: !0
            },
            digits: {
                digits: !0
            },
            creditcard: {
                creditcard: !0
            }
        },
        addClassRules: function(t, i) {
            t.constructor === String ? this.classRuleSettings[t] = i : e.extend(this.classRuleSettings, t)
        },
        classRules: function(t) {
            var i = {},
                s = e(t).attr("class");
            return s && e.each(s.split(" "), (function() {
                this in e.validator.classRuleSettings && e.extend(i, e.validator.classRuleSettings[this])
            })), i
        },
        normalizeAttributeRule: function(e, t, i, s) {
            /min|max|step/.test(i) && (null === t || /number|range|text/.test(t)) && (s = Number(s), isNaN(s) && (s = void 0)), s || 0 === s ? e[i] = s : t === i && "range" !== t && (e["date" === t ? "dateISO" : i] = !0)
        },
        attributeRules: function(t) {
            var i, s, n = {},
                o = e(t),
                a = t.getAttribute("type");
            for (i in e.validator.methods) "required" === i ? ("" === (s = t.getAttribute(i)) && (s = !0), s = !!s) : s = o.attr(i), this.normalizeAttributeRule(n, a, i, s);
            return n.maxlength && /-1|2147483647|524288/.test(n.maxlength) && delete n.maxlength, n
        },
        dataRules: function(t) {
            var i, s, n = {},
                o = e(t),
                a = t.getAttribute("type");
            for (i in e.validator.methods) "" === (s = o.data("rule" + i.charAt(0).toUpperCase() + i.substring(1).toLowerCase())) && (s = !0), this.normalizeAttributeRule(n, a, i, s);
            return n
        },
        staticRules: function(t) {
            var i = {},
                s = e.data(t.form, "validator");
            return s.settings.rules && (i = e.validator.normalizeRule(s.settings.rules[t.name]) || {}), i
        },
        normalizeRules: function(t, i) {
            return e.each(t, (function(s, n) {
                if (!1 !== n) {
                    if (n.param || n.depends) {
                        var o = !0;
                        switch (typeof n.depends) {
                            case "string":
                                o = !!e(n.depends, i.form).length;
                                break;
                            case "function":
                                o = n.depends.call(i, i)
                        }
                        o ? t[s] = void 0 === n.param || n.param : (e.data(i.form, "validator").resetElements(e(i)), delete t[s])
                    }
                } else delete t[s]
            })), e.each(t, (function(e, s) {
                t[e] = "function" == typeof s && "normalizer" !== e ? s(i) : s
            })), e.each(["minlength", "maxlength"], (function() {
                t[this] && (t[this] = Number(t[this]))
            })), e.each(["rangelength", "range"], (function() {
                var e;
                t[this] && (Array.isArray(t[this]) ? t[this] = [Number(t[this][0]), Number(t[this][1])] : "string" == typeof t[this] && (e = t[this].replace(/[\[\]]/g, "").split(/[\s,]+/), t[this] = [Number(e[0]), Number(e[1])]))
            })), e.validator.autoCreateRanges && (null != t.min && null != t.max && (t.range = [t.min, t.max], delete t.min, delete t.max), null != t.minlength && null != t.maxlength && (t.rangelength = [t.minlength, t.maxlength], delete t.minlength, delete t.maxlength)), t
        },
        normalizeRule: function(t) {
            if ("string" == typeof t) {
                var i = {};
                e.each(t.split(/\s/), (function() {
                    i[this] = !0
                })), t = i
            }
            return t
        },
        addMethod: function(t, i, s) {
            e.validator.methods[t] = i, e.validator.messages[t] = void 0 !== s ? s : e.validator.messages[t], i.length < 3 && e.validator.addClassRules(t, e.validator.normalizeRule(t))
        },
        methods: {
            required: function(t, i, s) {
                if (!this.depend(s, i)) return "dependency-mismatch";
                if ("select" === i.nodeName.toLowerCase()) {
                    var n = e(i).val();
                    return n && n.length > 0
                }
                return this.checkable(i) ? this.getLength(t, i) > 0 : null != t && t.length > 0
            },
            email: function(e, t) {
                return this.optional(t) || /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(e)
            },
            url: function(e, t) {
                return this.optional(t) || /^(?:(?:(?:https?|ftp):)?\/\/)(?:(?:[^\]\[?\/<~#`!@$^&*()+=}|:";',>{ ]|%[0-9A-Fa-f]{2})+(?::(?:[^\]\[?\/<~#`!@$^&*()+=}|:";',>{ ]|%[0-9A-Fa-f]{2})*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u00a1-\uffff][a-z0-9\u00a1-\uffff_-]{0,62})?[a-z0-9\u00a1-\uffff]\.)+(?:[a-z\u00a1-\uffff]{2,}\.?))(?::\d{2,5})?(?:[/?#]\S*)?$/i.test(e)
            },
            date: (t = !1, function(e, i) {
                return t || (t = !0, this.settings.debug && window.console && console.warn("The `date` method is deprecated and will be removed in version '2.0.0'.\nPlease don't use it, since it relies on the Date constructor, which\nbehaves very differently across browsers and locales. Use `dateISO`\ninstead or one of the locale specific methods in `localizations/`\nand `additional-methods.js`.")), this.optional(i) || !/Invalid|NaN/.test(new Date(e).toString())
            }),
            dateISO: function(e, t) {
                return this.optional(t) || /^\d{4}[\/\-](0?[1-9]|1[012])[\/\-](0?[1-9]|[12][0-9]|3[01])$/.test(e)
            },
            number: function(e, t) {
                return this.optional(t) || /^(?:-?\d+|-?\d{1,3}(?:,\d{3})+)?(?:\.\d+)?$/.test(e)
            },
            digits: function(e, t) {
                return this.optional(t) || /^\d+$/.test(e)
            },
            minlength: function(e, t, i) {
                var s = Array.isArray(e) ? e.length : this.getLength(e, t);
                return this.optional(t) || s >= i
            },
            maxlength: function(e, t, i) {
                var s = Array.isArray(e) ? e.length : this.getLength(e, t);
                return this.optional(t) || s <= i
            },
            rangelength: function(e, t, i) {
                var s = Array.isArray(e) ? e.length : this.getLength(e, t);
                return this.optional(t) || s >= i[0] && s <= i[1]
            },
            min: function(e, t, i) {
                return this.optional(t) || e >= i
            },
            max: function(e, t, i) {
                return this.optional(t) || e <= i
            },
            range: function(e, t, i) {
                return this.optional(t) || e >= i[0] && e <= i[1]
            },
            step: function(t, i, s) {
                var n, o = e(i).attr("type"),
                    a = "Step attribute on input type " + o + " is not supported.",
                    r = new RegExp("\\b" + o + "\\b"),
                    l = function(e) {
                        var t = ("" + e).match(/(?:\.(\d+))?$/);
                        return t && t[1] ? t[1].length : 0
                    },
                    d = function(e) {
                        return Math.round(e * Math.pow(10, n))
                    },
                    c = !0;
                if (o && !r.test(["text", "number", "range"].join())) throw new Error(a);
                return n = l(s), (l(t) > n || d(t) % d(s) != 0) && (c = !1), this.optional(i) || c
            },
            equalTo: function(t, i, s) {
                var n = e(s);
                return this.settings.onfocusout && n.not(".validate-equalTo-blur").length && n.addClass("validate-equalTo-blur").on("blur.validate-equalTo", (function() {
                    e(i).valid()
                })), t === n.val()
            },
            remote: function(t, i, s, n) {
                if (this.optional(i)) return "dependency-mismatch";
                n = "string" == typeof n && n || "remote";
                var o, a, r, l = this.previousValue(i, n);
                return this.settings.messages[i.name] || (this.settings.messages[i.name] = {}), l.originalMessage = l.originalMessage || this.settings.messages[i.name][n], this.settings.messages[i.name][n] = l.message, s = "string" == typeof s && {
                    url: s
                } || s, r = e.param(e.extend({
                    data: t
                }, s.data)), l.old === r ? l.valid : (l.old = r, o = this, this.startRequest(i), (a = {})[i.name] = t, e.ajax(e.extend(!0, {
                    mode: "abort",
                    port: "validate" + i.name,
                    dataType: "json",
                    data: a,
                    context: o.currentForm,
                    success: function(e) {
                        var s, a, r, d = !0 === e || "true" === e;
                        o.settings.messages[i.name][n] = l.originalMessage, d ? (r = o.formSubmitted, o.resetInternals(), o.toHide = o.errorsFor(i), o.formSubmitted = r, o.successList.push(i), o.invalid[i.name] = !1, o.showErrors()) : (s = {}, a = e || o.defaultMessage(i, {
                            method: n,
                            parameters: t
                        }), s[i.name] = l.message = a, o.invalid[i.name] = !0, o.showErrors(s)), l.valid = d, o.stopRequest(i, d)
                    }
                }, s)), "pending")
            }
        }
    });
    var s, n = {};
    return e.ajaxPrefilter ? e.ajaxPrefilter((function(e, t, i) {
        var s = e.port;
        "abort" === e.mode && (n[s] && n[s].abort(), n[s] = i)
    })) : (s = e.ajax, e.ajax = function(t) {
        var i = ("mode" in t ? t : e.ajaxSettings).mode,
            o = ("port" in t ? t : e.ajaxSettings).port;
        return "abort" === i ? (n[o] && n[o].abort(), n[o] = s.apply(this, arguments), n[o]) : s.apply(this, arguments)
    }), e
})),
function(e) {
    "function" == typeof define && define.amd ? define(["jquery", "./jquery.validate"], e) : "object" == typeof module && module.exports ? module.exports = e(require("jquery")) : e(jQuery)
}((function(e) {
    return function() {
        function t(e) {
            return e.replace(/<.[^<>]*?>/g, " ").replace(/&nbsp;|&#160;/gi, " ").replace(/[.(),;:!?%#$'\"_+=\/\-“”’]*/g, "")
        }
        e.validator.addMethod("maxWords", (function(e, i, s) {
            return this.optional(i) || t(e).match(/\b\w+\b/g).length <= s
        }), e.validator.format("Please enter {0} words or less.")), e.validator.addMethod("minWords", (function(e, i, s) {
            return this.optional(i) || t(e).match(/\b\w+\b/g).length >= s
        }), e.validator.format("Please enter at least {0} words.")), e.validator.addMethod("rangeWords", (function(e, i, s) {
            var n = t(e),
                o = /\b\w+\b/g;
            return this.optional(i) || n.match(o).length >= s[0] && n.match(o).length <= s[1]
        }), e.validator.format("Please enter between {0} and {1} words."))
    }(), e.validator.addMethod("abaRoutingNumber", (function(e) {
        var t = 0,
            i = e.split(""),
            s = i.length;
        if (9 !== s) return !1;
        for (var n = 0; n < s; n += 3) t += 3 * parseInt(i[n], 10) + 7 * parseInt(i[n + 1], 10) + parseInt(i[n + 2], 10);
        return 0 !== t && t % 10 == 0
    }), "Please enter a valid routing number."), e.validator.addMethod("accept", (function(t, i, s) {
        var n, o, a = "string" == typeof s ? s.replace(/\s/g, "") : "image/*",
            r = this.optional(i);
        if (r) return r;
        if ("file" === e(i).attr("type") && (a = a.replace(/[\-\[\]\/\{\}\(\)\+\?\.\\\^\$\|]/g, "\\$&").replace(/,/g, "|").replace(/\/\*/g, "/.*"), i.files && i.files.length))
            for (o = new RegExp(".?(" + a + ")$", "i"), n = 0; n < i.files.length; n++)
                if (!i.files[n].type.match(o)) return !1;
        return !0
    }), e.validator.format("Please enter a value with a valid mimetype.")), e.validator.addMethod("alphanumeric", (function(e, t) {
        return this.optional(t) || /^\w+$/i.test(e)
    }), "Letters, numbers, and underscores only please."), e.validator.addMethod("bankaccountNL", (function(e, t) {
        if (this.optional(t)) return !0;
        if (!/^[0-9]{9}|([0-9]{2} ){3}[0-9]{3}$/.test(e)) return !1;
        var i, s = e.replace(/ /g, ""),
            n = 0,
            o = s.length;
        for (i = 0; i < o; i++) n += (o - i) * s.substring(i, i + 1);
        return n % 11 == 0
    }), "Please specify a valid bank account number."), e.validator.addMethod("bankorgiroaccountNL", (function(t, i) {
        return this.optional(i) || e.validator.methods.bankaccountNL.call(this, t, i) || e.validator.methods.giroaccountNL.call(this, t, i)
    }), "Please specify a valid bank or giro account number."), e.validator.addMethod("bic", (function(e, t) {
        return this.optional(t) || /^([A-Z]{6}[A-Z2-9][A-NP-Z1-9])(X{3}|[A-WY-Z0-9][A-Z0-9]{2})?$/.test(e.toUpperCase())
    }), "Please specify a valid BIC code."), e.validator.addMethod("cifES", (function(e, t) {
        "use strict";
        if (this.optional(t)) return !0;
        var i, s, n, o, a = new RegExp(/^([ABCDEFGHJKLMNPQRSUVW])(\d{7})([0-9A-J])$/gi),
            r = e.substring(0, 1),
            l = e.substring(1, 8),
            d = e.substring(8, 9),
            c = 0,
            u = 0;

        function p(e) {
            return e % 2 == 0
        }
        if (9 !== e.length || !a.test(e)) return !1;
        for (i = 0; i < l.length; i++) s = parseInt(l[i], 10), p(i) ? u += (s *= 2) < 10 ? s : s - 9 : c += s;
        return n = (10 - (c + u).toString().substr(-1)).toString(), n = parseInt(n, 10) > 9 ? "0" : n, o = "JABCDEFGHI".substr(n, 1).toString(), r.match(/[ABEH]/) ? d === n : r.match(/[KPQS]/) ? d === o : d === n || d === o
    }), "Please specify a valid CIF number."), e.validator.addMethod("cnhBR", (function(e) {
        if (11 !== (e = e.replace(/([~!@#$%^&*()_+=`{}\[\]\-|\\:;'<>,.\/? ])+/g, "")).length) return !1;
        var t, i, s, n, o, a = 0,
            r = 0;
        if (t = e.charAt(0), new Array(12).join(t) === e) return !1;
        for (n = 0, o = 9, 0; n < 9; ++n, --o) a += +e.charAt(n) * o;
        for ((i = a % 11) >= 10 && (i = 0, r = 2), a = 0, n = 0, o = 1, 0; n < 9; ++n, ++o) a += +e.charAt(n) * o;
        return (s = a % 11) >= 10 ? s = 0 : s -= r, String(i).concat(s) === e.substr(-2)
    }), "Please specify a valid CNH number."), e.validator.addMethod("cnpjBR", (function(e, t) {
        "use strict";
        if (this.optional(t)) return !0;
        if (14 !== (e = e.replace(/[^\d]+/g, "")).length) return !1;
        if ("00000000000000" === e || "11111111111111" === e || "22222222222222" === e || "33333333333333" === e || "44444444444444" === e || "55555555555555" === e || "66666666666666" === e || "77777777777777" === e || "88888888888888" === e || "99999999999999" === e) return !1;
        for (var i = e.length - 2, s = e.substring(0, i), n = e.substring(i), o = 0, a = i - 7, r = i; r >= 1; r--) o += s.charAt(i - r) * a--, a < 2 && (a = 9);
        var l = o % 11 < 2 ? 0 : 11 - o % 11;
        if (l !== parseInt(n.charAt(0), 10)) return !1;
        i += 1, s = e.substring(0, i), o = 0, a = i - 7;
        for (var d = i; d >= 1; d--) o += s.charAt(i - d) * a--, a < 2 && (a = 9);
        return (l = o % 11 < 2 ? 0 : 11 - o % 11) === parseInt(n.charAt(1), 10)
    }), "Please specify a CNPJ value number."), e.validator.addMethod("cpfBR", (function(e, t) {
        "use strict";
        if (this.optional(t)) return !0;
        if (11 !== (e = e.replace(/([~!@#$%^&*()_+=`{}\[\]\-|\\:;'<>,.\/? ])+/g, "")).length) return !1;
        var i, s, n, o, a = 0;
        if (i = parseInt(e.substring(9, 10), 10), s = parseInt(e.substring(10, 11), 10), n = function(e, t) {
                var i = 10 * e % 11;
                return 10 !== i && 11 !== i || (i = 0), i === t
            }, "" === e || "00000000000" === e || "11111111111" === e || "22222222222" === e || "33333333333" === e || "44444444444" === e || "55555555555" === e || "66666666666" === e || "77777777777" === e || "88888888888" === e || "99999999999" === e) return !1;
        for (o = 1; o <= 9; o++) a += parseInt(e.substring(o - 1, o), 10) * (11 - o);
        if (n(a, i)) {
            for (a = 0, o = 1; o <= 10; o++) a += parseInt(e.substring(o - 1, o), 10) * (12 - o);
            return n(a, s)
        }
        return !1
    }), "Please specify a valid CPF number."), e.validator.addMethod("creditcard", (function(e, t) {
        if (this.optional(t)) return "dependency-mismatch";
        if (/[^0-9 \-]+/.test(e)) return !1;
        var i, s, n = 0,
            o = 0,
            a = !1;
        if ((e = e.replace(/\D/g, "")).length < 13 || e.length > 19) return !1;
        for (i = e.length - 1; i >= 0; i--) s = e.charAt(i), o = parseInt(s, 10), a && (o *= 2) > 9 && (o -= 9), n += o, a = !a;
        return n % 10 == 0
    }), "Please enter a valid credit card number."), e.validator.addMethod("creditcardtypes", (function(e, t, i) {
        if (/[^0-9\-]+/.test(e)) return !1;
        e = e.replace(/\D/g, "");
        var s = 0;
        return i.mastercard && (s |= 1), i.visa && (s |= 2), i.amex && (s |= 4), i.dinersclub && (s |= 8), i.enroute && (s |= 16), i.discover && (s |= 32), i.jcb && (s |= 64), i.unknown && (s |= 128), i.all && (s = 255), 1 & s && (/^(5[12345])/.test(e) || /^(2[234567])/.test(e)) || 2 & s && /^(4)/.test(e) ? 16 === e.length : 4 & s && /^(3[47])/.test(e) ? 15 === e.length : 8 & s && /^(3(0[012345]|[68]))/.test(e) ? 14 === e.length : 16 & s && /^(2(014|149))/.test(e) ? 15 === e.length : 32 & s && /^(6011)/.test(e) || 64 & s && /^(3)/.test(e) ? 16 === e.length : 64 & s && /^(2131|1800)/.test(e) ? 15 === e.length : !!(128 & s)
    }), "Please enter a valid credit card number."), e.validator.addMethod("currency", (function(e, t, i) {
        var s, n = "string" == typeof i,
            o = n ? i : i[0],
            a = !!n || i[1];
        return o = o.replace(/,/g, ""), s = "^[" + (o = a ? o + "]" : o + "]?") + "([1-9]{1}[0-9]{0,2}(\\,[0-9]{3})*(\\.[0-9]{0,2})?|[1-9]{1}[0-9]{0,}(\\.[0-9]{0,2})?|0(\\.[0-9]{0,2})?|(\\.[0-9]{1,2})?)$", s = new RegExp(s), this.optional(t) || s.test(e)
    }), "Please specify a valid currency."), e.validator.addMethod("dateFA", (function(e, t) {
        return this.optional(t) || /^[1-4]\d{3}\/((0?[1-6]\/((3[0-1])|([1-2][0-9])|(0?[1-9])))|((1[0-2]|(0?[7-9]))\/(30|([1-2][0-9])|(0?[1-9]))))$/.test(e)
    }), e.validator.messages.date), e.validator.addMethod("dateITA", (function(e, t) {
        var i, s, n, o, a, r = !1;
        return /^\d{1,2}\/\d{1,2}\/\d{4}$/.test(e) ? (i = e.split("/"), s = parseInt(i[0], 10), n = parseInt(i[1], 10), o = parseInt(i[2], 10), r = (a = new Date(Date.UTC(o, n - 1, s, 12, 0, 0, 0))).getUTCFullYear() === o && a.getUTCMonth() === n - 1 && a.getUTCDate() === s) : r = !1, this.optional(t) || r
    }), e.validator.messages.date), e.validator.addMethod("dateNL", (function(e, t) {
        return this.optional(t) || /^(0?[1-9]|[12]\d|3[01])[\.\/\-](0?[1-9]|1[012])[\.\/\-]([12]\d)?(\d\d)$/.test(e)
    }), e.validator.messages.date), e.validator.addMethod("extension", (function(e, t, i) {
        return i = "string" == typeof i ? i.replace(/,/g, "|") : "png|jpe?g|gif", this.optional(t) || e.match(new RegExp("\\.(" + i + ")$", "i"))
    }), e.validator.format("Please enter a value with a valid extension.")), e.validator.addMethod("giroaccountNL", (function(e, t) {
        return this.optional(t) || /^[0-9]{1,7}$/.test(e)
    }), "Please specify a valid giro account number."), e.validator.addMethod("greaterThan", (function(t, i, s) {
        var n = e(s);
        return this.settings.onfocusout && n.not(".validate-greaterThan-blur").length && n.addClass("validate-greaterThan-blur").on("blur.validate-greaterThan", (function() {
            e(i).valid()
        })), "" == t || "" == n.val() || parseFloat(t) > parseFloat(n.val())
    }), "Please enter a greater value."), e.validator.addMethod("greaterThanEqual", (function(t, i, s) {
        var n = e(s);
        return this.settings.onfocusout && n.not(".validate-greaterThanEqual-blur").length && n.addClass("validate-greaterThanEqual-blur").on("blur.validate-greaterThanEqual", (function() {
            e(i).valid()
        })), t >= n.val()
    }), "Please enter a greater value."), e.validator.addMethod("iban", (function(e, t) {
        if (this.optional(t)) return !0;
        var i, s, n, o, a, r = e.replace(/ /g, "").toUpperCase(),
            l = "",
            d = !0,
            c = "";
        if (r.length < 5) return !1;
        if (void 0 !== (n = {
                AL: "\\d{8}[\\dA-Z]{16}",
                AD: "\\d{8}[\\dA-Z]{12}",
                AT: "\\d{16}",
                AZ: "[\\dA-Z]{4}\\d{20}",
                BE: "\\d{12}",
                BH: "[A-Z]{4}[\\dA-Z]{14}",
                BA: "\\d{16}",
                BR: "\\d{23}[A-Z][\\dA-Z]",
                BG: "[A-Z]{4}\\d{6}[\\dA-Z]{8}",
                CR: "\\d{17}",
                HR: "\\d{17}",
                CY: "\\d{8}[\\dA-Z]{16}",
                CZ: "\\d{20}",
                DK: "\\d{14}",
                DO: "[A-Z]{4}\\d{20}",
                EE: "\\d{16}",
                FO: "\\d{14}",
                FI: "\\d{14}",
                FR: "\\d{10}[\\dA-Z]{11}\\d{2}",
                GE: "[\\dA-Z]{2}\\d{16}",
                DE: "\\d{18}",
                GI: "[A-Z]{4}[\\dA-Z]{15}",
                GR: "\\d{7}[\\dA-Z]{16}",
                GL: "\\d{14}",
                GT: "[\\dA-Z]{4}[\\dA-Z]{20}",
                HU: "\\d{24}",
                IS: "\\d{22}",
                IE: "[\\dA-Z]{4}\\d{14}",
                IL: "\\d{19}",
                IT: "[A-Z]\\d{10}[\\dA-Z]{12}",
                KZ: "\\d{3}[\\dA-Z]{13}",
                KW: "[A-Z]{4}[\\dA-Z]{22}",
                LV: "[A-Z]{4}[\\dA-Z]{13}",
                LB: "\\d{4}[\\dA-Z]{20}",
                LI: "\\d{5}[\\dA-Z]{12}",
                LT: "\\d{16}",
                LU: "\\d{3}[\\dA-Z]{13}",
                MK: "\\d{3}[\\dA-Z]{10}\\d{2}",
                MT: "[A-Z]{4}\\d{5}[\\dA-Z]{18}",
                MR: "\\d{23}",
                MU: "[A-Z]{4}\\d{19}[A-Z]{3}",
                MC: "\\d{10}[\\dA-Z]{11}\\d{2}",
                MD: "[\\dA-Z]{2}\\d{18}",
                ME: "\\d{18}",
                NL: "[A-Z]{4}\\d{10}",
                NO: "\\d{11}",
                PK: "[\\dA-Z]{4}\\d{16}",
                PS: "[\\dA-Z]{4}\\d{21}",
                PL: "\\d{24}",
                PT: "\\d{21}",
                RO: "[A-Z]{4}[\\dA-Z]{16}",
                SM: "[A-Z]\\d{10}[\\dA-Z]{12}",
                SA: "\\d{2}[\\dA-Z]{18}",
                RS: "\\d{18}",
                SK: "\\d{20}",
                SI: "\\d{15}",
                ES: "\\d{20}",
                SE: "\\d{20}",
                CH: "\\d{5}[\\dA-Z]{12}",
                TN: "\\d{20}",
                TR: "\\d{5}[\\dA-Z]{17}",
                AE: "\\d{3}\\d{16}",
                GB: "[A-Z]{4}\\d{14}",
                VG: "[\\dA-Z]{4}\\d{16}"
            }[r.substring(0, 2)]) && !new RegExp("^[A-Z]{2}\\d{2}" + n + "$", "").test(r)) return !1;
        for (i = r.substring(4, r.length) + r.substring(0, 4), o = 0; o < i.length; o++) "0" !== (s = i.charAt(o)) && (d = !1), d || (l += "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ".indexOf(s));
        for (a = 0; a < l.length; a++) c = ("" + c + l.charAt(a)) % 97;
        return 1 === c
    }), "Please specify a valid IBAN."), e.validator.addMethod("integer", (function(e, t) {
        return this.optional(t) || /^-?\d+$/.test(e)
    }), "A positive or negative non-decimal number please."), e.validator.addMethod("ipv4", (function(e, t) {
        return this.optional(t) || /^(25[0-5]|2[0-4]\d|[01]?\d\d?)\.(25[0-5]|2[0-4]\d|[01]?\d\d?)\.(25[0-5]|2[0-4]\d|[01]?\d\d?)\.(25[0-5]|2[0-4]\d|[01]?\d\d?)$/i.test(e)
    }), "Please enter a valid IP v4 address."), e.validator.addMethod("ipv6", (function(e, t) {
        return this.optional(t) || /^((([0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){6}:[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){5}:([0-9A-Fa-f]{1,4}:)?[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){4}:([0-9A-Fa-f]{1,4}:){0,2}[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){3}:([0-9A-Fa-f]{1,4}:){0,3}[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){2}:([0-9A-Fa-f]{1,4}:){0,4}[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){6}((\b((25[0-5])|(1\d{2})|(2[0-4]\d)|(\d{1,2}))\b)\.){3}(\b((25[0-5])|(1\d{2})|(2[0-4]\d)|(\d{1,2}))\b))|(([0-9A-Fa-f]{1,4}:){0,5}:((\b((25[0-5])|(1\d{2})|(2[0-4]\d)|(\d{1,2}))\b)\.){3}(\b((25[0-5])|(1\d{2})|(2[0-4]\d)|(\d{1,2}))\b))|(::([0-9A-Fa-f]{1,4}:){0,5}((\b((25[0-5])|(1\d{2})|(2[0-4]\d)|(\d{1,2}))\b)\.){3}(\b((25[0-5])|(1\d{2})|(2[0-4]\d)|(\d{1,2}))\b))|([0-9A-Fa-f]{1,4}::([0-9A-Fa-f]{1,4}:){0,5}[0-9A-Fa-f]{1,4})|(::([0-9A-Fa-f]{1,4}:){0,6}[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){1,7}:))$/i.test(e)
    }), "Please enter a valid IP v6 address."), e.validator.addMethod("lessThan", (function(t, i, s) {
        var n = e(s);
        return this.settings.onfocusout && n.not(".validate-lessThan-blur").length && n.addClass("validate-lessThan-blur").on("blur.validate-lessThan", (function() {
            e(i).valid()
        })), "" == t || "" == n.val() || parseFloat(t) < parseFloat(n.val())
    }), "Please enter a lesser value."), e.validator.addMethod("lessThanEqual", (function(t, i, s) {
        var n = e(s);
        return this.settings.onfocusout && n.not(".validate-lessThanEqual-blur").length && n.addClass("validate-lessThanEqual-blur").on("blur.validate-lessThanEqual", (function() {
            e(i).valid()
        })), t <= n.val()
    }), "Please enter a lesser value."), e.validator.addMethod("lettersonly", (function(e, t) {
        return this.optional(t) || /^[a-z]+$/i.test(e)
    }), "Letters only please."), e.validator.addMethod("letterswithbasicpunc", (function(e, t) {
        return this.optional(t) || /^[a-z\-.,()'"\s]+$/i.test(e)
    }), "Letters or punctuation only please."), e.validator.addMethod("maxfiles", (function(t, i, s) {
        return !!this.optional(i) || !("file" === e(i).attr("type") && i.files && i.files.length > s)
    }), e.validator.format("Please select no more than {0} files.")), e.validator.addMethod("maxsize", (function(t, i, s) {
        if (this.optional(i)) return !0;
        if ("file" === e(i).attr("type") && i.files && i.files.length)
            for (var n = 0; n < i.files.length; n++)
                if (i.files[n].size > s) return !1;
        return !0
    }), e.validator.format("File size must not exceed {0} bytes each.")), e.validator.addMethod("maxsizetotal", (function(t, i, s) {
        if (this.optional(i)) return !0;
        if ("file" === e(i).attr("type") && i.files && i.files.length)
            for (var n = 0, o = 0; o < i.files.length; o++)
                if ((n += i.files[o].size) > s) return !1;
        return !0
    }), e.validator.format("Total size of all files must not exceed {0} bytes.")), e.validator.addMethod("mobileNL", (function(e, t) {
        return this.optional(t) || /^((\+|00(\s|\s?\-\s?)?)31(\s|\s?\-\s?)?(\(0\)[\-\s]?)?|0)6((\s|\s?\-\s?)?[0-9]){8}$/.test(e)
    }), "Please specify a valid mobile number."), e.validator.addMethod("mobileRU", (function(e, t) {
        var i = e.replace(/\(|\)|\s+|-/g, "");
        return this.optional(t) || i.length > 9 && /^((\+7|7|8)+([0-9]){10})$/.test(i)
    }), "Please specify a valid mobile number."), e.validator.addMethod("mobileUK", (function(e, t) {
        return e = e.replace(/\(|\)|\s+|-/g, ""), this.optional(t) || e.length > 9 && e.match(/^(?:(?:(?:00\s?|\+)44\s?|0)7(?:[1345789]\d{2}|624)\s?\d{3}\s?\d{3})$/)
    }), "Please specify a valid mobile number."), e.validator.addMethod("netmask", (function(e, t) {
        return this.optional(t) || /^(254|252|248|240|224|192|128)\.0\.0\.0|255\.(254|252|248|240|224|192|128|0)\.0\.0|255\.255\.(254|252|248|240|224|192|128|0)\.0|255\.255\.255\.(254|252|248|240|224|192|128|0)/i.test(e)
    }), "Please enter a valid netmask."), e.validator.addMethod("nieES", (function(e, t) {
        "use strict";
        if (this.optional(t)) return !0;
        var i, s = new RegExp(/^[MXYZ]{1}[0-9]{7,8}[TRWAGMYFPDXBNJZSQVHLCKET]{1}$/gi),
            n = e.substr(e.length - 1).toUpperCase();
        return !((e = e.toString().toUpperCase()).length > 10 || e.length < 9 || !s.test(e)) && (i = 9 === (e = e.replace(/^[X]/, "0").replace(/^[Y]/, "1").replace(/^[Z]/, "2")).length ? e.substr(0, 8) : e.substr(0, 9), "TRWAGMYFPDXBNJZSQVHLCKET".charAt(parseInt(i, 10) % 23) === n)
    }), "Please specify a valid NIE number."), e.validator.addMethod("nifES", (function(e, t) {
        "use strict";
        return !!this.optional(t) || !!(e = e.toUpperCase()).match("((^[A-Z]{1}[0-9]{7}[A-Z0-9]{1}$|^[T]{1}[A-Z0-9]{8}$)|^[0-9]{8}[A-Z]{1}$)") && (/^[0-9]{8}[A-Z]{1}$/.test(e) ? "TRWAGMYFPDXBNJZSQVHLCKE".charAt(e.substring(8, 0) % 23) === e.charAt(8) : !!/^[KLM]{1}/.test(e) && e[8] === "TRWAGMYFPDXBNJZSQVHLCKE".charAt(e.substring(8, 1) % 23))
    }), "Please specify a valid NIF number."), e.validator.addMethod("nipPL", (function(e) {
        "use strict";
        if (10 !== (e = e.replace(/[^0-9]/g, "")).length) return !1;
        for (var t = [6, 5, 7, 2, 3, 4, 5, 6, 7], i = 0, s = 0; s < 9; s++) i += t[s] * e[s];
        var n = i % 11;
        return (10 === n ? 0 : n) === parseInt(e[9], 10)
    }), "Please specify a valid NIP number."), e.validator.addMethod("nisBR", (function(e) {
        var t, i, s, n, o, a = 0;
        if (11 !== (e = e.replace(/([~!@#$%^&*()_+=`{}\[\]\-|\\:;'<>,.\/? ])+/g, "")).length) return !1;
        for (i = parseInt(e.substring(10, 11), 10), t = parseInt(e.substring(0, 10), 10), n = 2; n < 12; n++) o = n, 10 === n && (o = 2), 11 === n && (o = 3), a += t % 10 * o, t = parseInt(t / 10, 10);
        return i === (s = (s = a % 11) > 1 ? 11 - s : 0)
    }), "Please specify a valid NIS/PIS number."), e.validator.addMethod("notEqualTo", (function(t, i, s) {
        return this.optional(i) || !e.validator.methods.equalTo.call(this, t, i, s)
    }), "Please enter a different value, values must not be the same."), e.validator.addMethod("nowhitespace", (function(e, t) {
        return this.optional(t) || /^\S+$/i.test(e)
    }), "No white space please."), e.validator.addMethod("pattern", (function(e, t, i) {
        return !!this.optional(t) || ("string" == typeof i && (i = new RegExp("^(?:" + i + ")$")), i.test(e))
    }), "Invalid format."), e.validator.addMethod("regex", (function(e, t, i) {
        return "string" == typeof i && (i = new RegExp("^(?:" + i + ")$")), i.test(e)
    }), "Invalid format."), e.validator.addMethod("phoneNL", (function(e, t) {
        return this.optional(t) || /^((\+|00(\s|\s?\-\s?)?)31(\s|\s?\-\s?)?(\(0\)[\-\s]?)?|0)[1-9]((\s|\s?\-\s?)?[0-9]){8}$/.test(e)
    }), "Please specify a valid phone number."), e.validator.addMethod("phonePL", (function(e, t) {
        e = e.replace(/\s+/g, "");
        return this.optional(t) || /^(?:(?:(?:\+|00)?48)|(?:\(\+?48\)))?(?:1[2-8]|2[2-69]|3[2-49]|4[1-68]|5[0-9]|6[0-35-9]|[7-8][1-9]|9[145])\d{7}$/.test(e)
    }), "Please specify a valid phone number."), e.validator.addMethod("phonesUK", (function(e, t) {
        return e = e.replace(/\(|\)|\s+|-/g, ""), this.optional(t) || e.length > 9 && e.match(/^(?:(?:(?:00\s?|\+)44\s?|0)(?:1\d{8,9}|[23]\d{9}|7(?:[1345789]\d{8}|624\d{6})))$/)
    }), "Please specify a valid uk phone number."), e.validator.addMethod("phoneUK", (function(e, t) {
        return e = e.replace(/\(|\)|\s+|-/g, ""), this.optional(t) || e.length > 9 && e.match(/^(?:(?:(?:00\s?|\+)44\s?)|(?:\(?0))(?:\d{2}\)?\s?\d{4}\s?\d{4}|\d{3}\)?\s?\d{3}\s?\d{3,4}|\d{4}\)?\s?(?:\d{5}|\d{3}\s?\d{3})|\d{5}\)?\s?\d{4,5})$/)
    }), "Please specify a valid phone number."), e.validator.addMethod("phoneUS", (function(e, t) {
        return e = e.replace(/\s+/g, ""), this.optional(t) || e.length > 9 && e.match(/^(\+?1-?)?(\([2-9]([02-9]\d|1[02-9])\)|[2-9]([02-9]\d|1[02-9]))-?[2-9]\d{2}-?\d{4}$/)
    }), "Please specify a valid phone number."), e.validator.addMethod("postalcodeBR", (function(e, t) {
        return this.optional(t) || /^\d{2}.\d{3}-\d{3}?$|^\d{5}-?\d{3}?$/.test(e)
    }), "Informe um CEP válido."), e.validator.addMethod("postalCodeCA", (function(e, t) {
        return this.optional(t) || /^[ABCEGHJKLMNPRSTVXY]\d[ABCEGHJKLMNPRSTVWXYZ] *\d[ABCEGHJKLMNPRSTVWXYZ]\d$/i.test(e)
    }), "Please specify a valid postal code."), e.validator.addMethod("postalcodeIT", (function(e, t) {
        return this.optional(t) || /^\d{5}$/.test(e)
    }), "Please specify a valid postal code."), e.validator.addMethod("postalcodeNL", (function(e, t) {
        return this.optional(t) || /^[1-9][0-9]{3}\s?[a-zA-Z]{2}$/.test(e)
    }), "Please specify a valid postal code."), e.validator.addMethod("postcodeUK", (function(e, t) {
        return this.optional(t) || /^((([A-PR-UWYZ][0-9])|([A-PR-UWYZ][0-9][0-9])|([A-PR-UWYZ][A-HK-Y][0-9])|([A-PR-UWYZ][A-HK-Y][0-9][0-9])|([A-PR-UWYZ][0-9][A-HJKSTUW])|([A-PR-UWYZ][A-HK-Y][0-9][ABEHMNPRVWXY]))\s?([0-9][ABD-HJLNP-UW-Z]{2})|(GIR)\s?(0AA))$/i.test(e)
    }), "Please specify a valid UK postcode."), e.validator.addMethod("require_from_group", (function(t, i, s) {
        var n = e(s[1], i.form),
            o = n.eq(0),
            a = o.data("valid_req_grp") ? o.data("valid_req_grp") : e.extend({}, this),
            r = n.filter((function() {
                return a.elementValue(this)
            })).length >= s[0];
        return o.data("valid_req_grp", a), e(i).data("being_validated") || (n.data("being_validated", !0), n.each((function() {
            a.element(this)
        })), n.data("being_validated", !1)), r
    }), e.validator.format("Please fill at least {0} of these fields.")), e.validator.addMethod("skip_or_fill_minimum", (function(t, i, s) {
        var n = e(s[1], i.form),
            o = n.eq(0),
            a = o.data("valid_skip") ? o.data("valid_skip") : e.extend({}, this),
            r = n.filter((function() {
                return a.elementValue(this)
            })).length,
            l = 0 === r || r >= s[0];
        return o.data("valid_skip", a), e(i).data("being_validated") || (n.data("being_validated", !0), n.each((function() {
            a.element(this)
        })), n.data("being_validated", !1)), l
    }), e.validator.format("Please either skip these fields or fill at least {0} of them.")), e.validator.addMethod("stateUS", (function(e, t, i) {
        var s, n = void 0 === i,
            o = !n && void 0 !== i.caseSensitive && i.caseSensitive,
            a = !n && void 0 !== i.includeTerritories && i.includeTerritories,
            r = !n && void 0 !== i.includeMilitary && i.includeMilitary;
        return s = a || r ? a && r ? "^(A[AEKLPRSZ]|C[AOT]|D[CE]|FL|G[AU]|HI|I[ADLN]|K[SY]|LA|M[ADEINOPST]|N[CDEHJMVY]|O[HKR]|P[AR]|RI|S[CD]|T[NX]|UT|V[AIT]|W[AIVY])$" : a ? "^(A[KLRSZ]|C[AOT]|D[CE]|FL|G[AU]|HI|I[ADLN]|K[SY]|LA|M[ADEINOPST]|N[CDEHJMVY]|O[HKR]|P[AR]|RI|S[CD]|T[NX]|UT|V[AIT]|W[AIVY])$" : "^(A[AEKLPRZ]|C[AOT]|D[CE]|FL|GA|HI|I[ADLN]|K[SY]|LA|M[ADEINOST]|N[CDEHJMVY]|O[HKR]|PA|RI|S[CD]|T[NX]|UT|V[AT]|W[AIVY])$" : "^(A[KLRZ]|C[AOT]|D[CE]|FL|GA|HI|I[ADLN]|K[SY]|LA|M[ADEINOST]|N[CDEHJMVY]|O[HKR]|PA|RI|S[CD]|T[NX]|UT|V[AT]|W[AIVY])$", s = o ? new RegExp(s) : new RegExp(s, "i"), this.optional(t) || s.test(e)
    }), "Please specify a valid state."), e.validator.addMethod("strippedminlength", (function(t, i, s) {
        return e(t).text().length >= s
    }), e.validator.format("Please enter at least {0} characters.")), e.validator.addMethod("time", (function(e, t) {
        return this.optional(t) || /^([01]\d|2[0-3]|[0-9])(:[0-5]\d){1,2}$/.test(e)
    }), "Please enter a valid time, between 00:00 and 23:59."), e.validator.addMethod("time12h", (function(e, t) {
        return this.optional(t) || /^((0?[1-9]|1[012])(:[0-5]\d){1,2}(\ ?[AP]M))$/i.test(e)
    }), "Please enter a valid time in 12-hour am/pm format."), e.validator.addMethod("url2", (function(e, t) {
        return this.optional(t) || /^(?:(?:(?:https?|ftp):)?\/\/)(?:(?:[^\]\[?\/<~#`!@$^&*()+=}|:";',>{ ]|%[0-9A-Fa-f]{2})+(?::(?:[^\]\[?\/<~#`!@$^&*()+=}|:";',>{ ]|%[0-9A-Fa-f]{2})*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u00a1-\uffff][a-z0-9\u00a1-\uffff_-]{0,62})?[a-z0-9\u00a1-\uffff]\.)+(?:[a-z\u00a1-\uffff]{2,}\.?)|(?:(?:[a-z0-9\u00a1-\uffff][a-z0-9\u00a1-\uffff_-]{0,62})?[a-z0-9\u00a1-\uffff])|(?:(?:[a-z0-9\u00a1-\uffff][a-z0-9\u00a1-\uffff_-]{0,62}\.)))(?::\d{2,5})?(?:[/?#]\S*)?$/i.test(e)
    }), e.validator.messages.url), e.validator.addMethod("vinUS", (function(e) {
        if (17 !== e.length) return !1;
        var t, i, s, n, o, a, r = ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K", "L", "M", "N", "P", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"],
            l = [1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 7, 9, 2, 3, 4, 5, 6, 7, 8, 9],
            d = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2],
            c = 0;
        for (t = 0; t < 17; t++) {
            if (n = d[t], s = e.slice(t, t + 1), 8 === t && (a = s), isNaN(s)) {
                for (i = 0; i < r.length; i++)
                    if (s.toUpperCase() === r[i]) {
                        s = l[i], s *= n, isNaN(a) && 8 === i && (a = r[i]);
                        break
                    }
            } else s *= n;
            c += s
        }
        return 10 === (o = c % 11) && (o = "X"), o === a
    }), "The specified vehicle identification number (VIN) is invalid."), e.validator.addMethod("zipcodeUS", (function(e, t) {
        return this.optional(t) || /^\d{5}(-\d{4})?$/.test(e)
    }), "The specified US ZIP Code is invalid."), e.validator.addMethod("ziprange", (function(e, t) {
        return this.optional(t) || /^90[2-5]\d\{2\}-\d{4}$/.test(e)
    }), "Your ZIP-code must be in the range 902xx-xxxx to 905xx-xxxx."), e.validator.addMethod("validpassword", (function(e, t) {
        return this.optional(t) || /^[a-z0-9A-Z_ `~,!@#$%^&*()\-+{}:<>"'?|\/\\\[\]\.-]+$/.test(e)
    }), "Enter only Alphanumeric, dash or underscore"), e.validator.addMethod("greaterthanzero", (function(e, t) {
        return this.optional(t) || parseFloat(e) > 0
    }), "* Amount must be greater than zero"), e.validator.addMethod("datecompare", (function(e, t, i) {
        var s = i[0].toLowerCase(),
            n = new Date(i[1]),
            o = new Date(i[2]);
        switch (s) {
            case "gt":
                return n > o;
            case "ge":
                return n >= o;
            case "eq":
                return o;
            case "le":
                return n <= o;
            case "lt":
                return n < o;
            default:
                return !1
        }
    }), "Please select valid date"), e.validator.addMethod("notequalTo", (function(t, i, s) {
        return (s = s.split(",")).forEach((t => {
            var i = e(t).val();
            null != typeof i && "" != i ? s[s.indexOf(t)] = i : delete s[s.indexOf(t)]
        })), -1 === s.indexOf(t)
    }), "Value cannot be same"), e.validator.addMethod("alphanumberspace", (function(e, t) {
        return this.optional(t) || /^[a-z0-9\-\s]+$/i.test(e)
    }), "Letters, numbers, and space only please"), e.validator.addMethod("validatePassword", (function(t, i, s) {
        var n = e(i).data("password-strength") ? ? s.password_strength,
            o = "";
        try {
            if ("M" == n && !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/.test(t)) throw "undefined" != typeof PASSWORD_MEDIUM_ERROR_MSG ? PASSWORD_MEDIUM_ERROR_MSG : s.strength_message;
            if ("S" == n && !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()\-_+=]).{8,}$/.test(t)) throw "undefined" != typeof PASSWORD_STRONG_ERROR_MSG ? PASSWORD_STRONG_ERROR_MSG : s.strength_message;
            let a = "";
            if ("object" == typeof s && "string" == typeof s.compare ? a = s.compare : "string" == typeof s && (a = s), a) {
                a.split(",").forEach((n => {
                    var o = e(n).val();
                    if (o && "" !== o && ((n.match("mail") || n.match("email")) && (o = o.split("@")[0]), o === t)) throw e(i).data("customer") ? USERNAME_PASSWORD_IDENTICAL_ERROR_MSG : "undefined" != typeof USERNAME_PASSWORD_IDENTICAL_ADMIN_ERROR_MSG ? USERNAME_PASSWORD_IDENTICAL_ADMIN_ERROR_MSG : s.compare_message
                }))
            }
        } catch (e) {
            o = e
        } finally {
            return e.validator.messages.validatePassword = o, "" == o
        }
    }), e.validator.format(e.validator.messages.validatePassword)), e
})),
function(e, t) {
    "object" == typeof exports && "undefined" != typeof module ? t(exports) : "function" == typeof define && define.amd ? define(["exports"], t) : t((e = "undefined" != typeof globalThis ? globalThis : e || self).window = e.window || {})
}(this, (function(e) {
    "use strict";
    const t = (e, t = 1e4) => (e = parseFloat(e + "") || 0, Math.round((e + Number.EPSILON) * t) / t),
        i = function(e) {
            if (!(e && e instanceof Element && e.offsetParent)) return !1;
            const t = e.scrollHeight > e.clientHeight,
                i = window.getComputedStyle(e).overflowY,
                s = -1 !== i.indexOf("hidden"),
                n = -1 !== i.indexOf("visible");
            return t && !s && !n
        },
        s = function(e, t) {
            return !(!e || e === document.body || t && e === t) && (i(e) ? e : s(e.parentElement, t))
        },
        n = function(e) {
            var t = (new DOMParser).parseFromString(e, "text/html").body;
            if (t.childElementCount > 1) {
                for (var i = document.createElement("div"); t.firstChild;) i.appendChild(t.firstChild);
                return i
            }
            return t.firstChild
        },
        o = e => `${e||""}`.split(" ").filter((e => !!e)),
        a = (e, t, i) => {
            e && o(t).forEach((t => {
                e.classList.toggle(t, i || !1)
            }))
        };
    class r {
        constructor(e) {
            Object.defineProperty(this, "pageX", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: void 0
            }), Object.defineProperty(this, "pageY", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: void 0
            }), Object.defineProperty(this, "clientX", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: void 0
            }), Object.defineProperty(this, "clientY", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: void 0
            }), Object.defineProperty(this, "id", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: void 0
            }), Object.defineProperty(this, "time", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: void 0
            }), Object.defineProperty(this, "nativePointer", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: void 0
            }), this.nativePointer = e, this.pageX = e.pageX, this.pageY = e.pageY, this.clientX = e.clientX, this.clientY = e.clientY, this.id = self.Touch && e instanceof Touch ? e.identifier : -1, this.time = Date.now()
        }
    }
    const l = {
        passive: !1
    };
    class d {
        constructor(e, {
            start: t = (() => !0),
            move: i = (() => {}),
            end: s = (() => {})
        }) {
            Object.defineProperty(this, "element", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: void 0
            }), Object.defineProperty(this, "startCallback", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: void 0
            }), Object.defineProperty(this, "moveCallback", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: void 0
            }), Object.defineProperty(this, "endCallback", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: void 0
            }), Object.defineProperty(this, "currentPointers", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: []
            }), Object.defineProperty(this, "startPointers", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: []
            }), this.element = e, this.startCallback = t, this.moveCallback = i, this.endCallback = s;
            for (const e of ["onPointerStart", "onTouchStart", "onMove", "onTouchEnd", "onPointerEnd", "onWindowBlur"]) this[e] = this[e].bind(this);
            this.element.addEventListener("mousedown", this.onPointerStart, l), this.element.addEventListener("touchstart", this.onTouchStart, l), this.element.addEventListener("touchmove", this.onMove, l), this.element.addEventListener("touchend", this.onTouchEnd), this.element.addEventListener("touchcancel", this.onTouchEnd)
        }
        onPointerStart(e) {
            if (!e.buttons || 0 !== e.button) return;
            const t = new r(e);
            this.currentPointers.some((e => e.id === t.id)) || this.triggerPointerStart(t, e) && (window.addEventListener("mousemove", this.onMove), window.addEventListener("mouseup", this.onPointerEnd), window.addEventListener("blur", this.onWindowBlur))
        }
        onTouchStart(e) {
            for (const t of Array.from(e.changedTouches || [])) this.triggerPointerStart(new r(t), e);
            window.addEventListener("blur", this.onWindowBlur)
        }
        onMove(e) {
            const t = this.currentPointers.slice(),
                i = "changedTouches" in e ? Array.from(e.changedTouches || []).map((e => new r(e))) : [new r(e)],
                s = [];
            for (const e of i) {
                const t = this.currentPointers.findIndex((t => t.id === e.id));
                t < 0 || (s.push(e), this.currentPointers[t] = e)
            }
            s.length && this.moveCallback(e, this.currentPointers.slice(), t)
        }
        onPointerEnd(e) {
            e.buttons > 0 && 0 !== e.button || (this.triggerPointerEnd(e, new r(e)), window.removeEventListener("mousemove", this.onMove), window.removeEventListener("mouseup", this.onPointerEnd), window.removeEventListener("blur", this.onWindowBlur))
        }
        onTouchEnd(e) {
            for (const t of Array.from(e.changedTouches || [])) this.triggerPointerEnd(e, new r(t))
        }
        triggerPointerStart(e, t) {
            return !!this.startCallback(t, e, this.currentPointers.slice()) && (this.currentPointers.push(e), this.startPointers.push(e), !0)
        }
        triggerPointerEnd(e, t) {
            const i = this.currentPointers.findIndex((e => e.id === t.id));
            i < 0 || (this.currentPointers.splice(i, 1), this.startPointers.splice(i, 1), this.endCallback(e, t, this.currentPointers.slice()))
        }
        onWindowBlur() {
            this.clear()
        }
        clear() {
            for (; this.currentPointers.length;) {
                const e = this.currentPointers[this.currentPointers.length - 1];
                this.currentPointers.splice(this.currentPointers.length - 1, 1), this.startPointers.splice(this.currentPointers.length - 1, 1), this.endCallback(new Event("touchend", {
                    bubbles: !0,
                    cancelable: !0,
                    clientX: e.clientX,
                    clientY: e.clientY
                }), e, this.currentPointers.slice())
            }
        }
        stop() {
            this.element.removeEventListener("mousedown", this.onPointerStart, l), this.element.removeEventListener("touchstart", this.onTouchStart, l), this.element.removeEventListener("touchmove", this.onMove, l), this.element.removeEventListener("touchend", this.onTouchEnd), this.element.removeEventListener("touchcancel", this.onTouchEnd), window.removeEventListener("mousemove", this.onMove), window.removeEventListener("mouseup", this.onPointerEnd), window.removeEventListener("blur", this.onWindowBlur)
        }
    }

    function c(e, t) {
        return t ? Math.sqrt(Math.pow(t.clientX - e.clientX, 2) + Math.pow(t.clientY - e.clientY, 2)) : 0
    }

    function u(e, t) {
        return t ? {
            clientX: (e.clientX + t.clientX) / 2,
            clientY: (e.clientY + t.clientY) / 2
        } : e
    }
    const p = e => "object" == typeof e && null !== e && e.constructor === Object && "[object Object]" === Object.prototype.toString.call(e),
        h = (e, ...t) => {
            const i = t.length;
            for (let s = 0; s < i; s++) {
                const i = t[s] || {};
                Object.entries(i).forEach((([t, i]) => {
                    const s = Array.isArray(i) ? [] : {};
                    e[t] || Object.assign(e, {
                        [t]: s
                    }), p(i) ? Object.assign(e[t], h(s, i)) : Array.isArray(i) ? Object.assign(e, {
                        [t]: [...i]
                    }) : Object.assign(e, {
                        [t]: i
                    })
                }))
            }
            return e
        },
        f = function(e, t) {
            return e.split(".").reduce(((e, t) => "object" == typeof e ? e[t] : void 0), t)
        };
    class m {
        constructor(e = {}) {
            Object.defineProperty(this, "options", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: e
            }), Object.defineProperty(this, "events", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: new Map
            }), this.setOptions(e);
            for (const e of Object.getOwnPropertyNames(Object.getPrototypeOf(this))) e.startsWith("on") && "function" == typeof this[e] && (this[e] = this[e].bind(this))
        }
        setOptions(e) {
            this.options = e ? h({}, this.constructor.defaults, e) : {};
            for (const [e, t] of Object.entries(this.option("on") || {})) this.on(e, t)
        }
        option(e, ...t) {
            let i = f(e, this.options);
            return i && "function" == typeof i && (i = i.call(this, this, ...t)), i
        }
        optionFor(e, t, i, ...s) {
            let n = f(t, e);
            var o;
            "string" != typeof(o = n) || isNaN(o) || isNaN(parseFloat(o)) || (n = parseFloat(n)), "true" === n && (n = !0), "false" === n && (n = !1), n && "function" == typeof n && (n = n.call(this, this, e, ...s));
            let a = f(t, this.options);
            return a && "function" == typeof a ? n = a.call(this, this, e, ...s, n) : void 0 === n && (n = a), void 0 === n ? i : n
        }
        cn(e) {
            const t = this.options.classes;
            return t && t[e] || ""
        }
        localize(e, t = []) {
            e = String(e).replace(/\{\{(\w+).?(\w+)?\}\}/g, ((e, t, i) => {
                let s = "";
                return i ? s = this.option(`${t[0]+t.toLowerCase().substring(1)}.l10n.${i}`) : t && (s = this.option(`l10n.${t}`)), s || (s = e), s
            }));
            for (let i = 0; i < t.length; i++) e = e.split(t[i][0]).join(t[i][1]);
            return e.replace(/\{\{(.*?)\}\}/g, ((e, t) => t))
        }
        on(e, t) {
            let i = [];
            "string" == typeof e ? i = e.split(" ") : Array.isArray(e) && (i = e), this.events || (this.events = new Map), i.forEach((e => {
                let i = this.events.get(e);
                i || (this.events.set(e, []), i = []), i.includes(t) || i.push(t), this.events.set(e, i)
            }))
        }
        off(e, t) {
            let i = [];
            "string" == typeof e ? i = e.split(" ") : Array.isArray(e) && (i = e), i.forEach((e => {
                const i = this.events.get(e);
                if (Array.isArray(i)) {
                    const e = i.indexOf(t);
                    e > -1 && i.splice(e, 1)
                }
            }))
        }
        emit(e, ...t) {
            [...this.events.get(e) || []].forEach((e => e(this, ...t))), "*" !== e && this.emit("*", e, ...t)
        }
    }
    Object.defineProperty(m, "version", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: "5.0.36"
    }), Object.defineProperty(m, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {}
    });
    class g extends m {
        constructor(e = {}) {
            super(e), Object.defineProperty(this, "plugins", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: {}
            })
        }
        attachPlugins(e = {}) {
            const t = new Map;
            for (const [i, s] of Object.entries(e)) {
                const e = this.option(i),
                    n = this.plugins[i];
                n || !1 === e ? n && !1 === e && (n.detach(), delete this.plugins[i]) : t.set(i, new s(this, e || {}))
            }
            for (const [e, i] of t) this.plugins[e] = i, i.attach()
        }
        detachPlugins(e) {
            e = e || Object.keys(this.plugins);
            for (const t of e) {
                const e = this.plugins[t];
                e && e.detach(), delete this.plugins[t]
            }
            return this.emit("detachPlugins"), this
        }
    }
    var v;
    ! function(e) {
        e[e.Init = 0] = "Init", e[e.Error = 1] = "Error", e[e.Ready = 2] = "Ready", e[e.Panning = 3] = "Panning", e[e.Mousemove = 4] = "Mousemove", e[e.Destroy = 5] = "Destroy"
    }(v || (v = {}));
    const b = ["a", "b", "c", "d", "e", "f"],
        y = {
            PANUP: "Move up",
            PANDOWN: "Move down",
            PANLEFT: "Move left",
            PANRIGHT: "Move right",
            ZOOMIN: "Zoom in",
            ZOOMOUT: "Zoom out",
            TOGGLEZOOM: "Toggle zoom level",
            TOGGLE1TO1: "Toggle zoom level",
            ITERATEZOOM: "Toggle zoom level",
            ROTATECCW: "Rotate counterclockwise",
            ROTATECW: "Rotate clockwise",
            FLIPX: "Flip horizontally",
            FLIPY: "Flip vertically",
            FITX: "Fit horizontally",
            FITY: "Fit vertically",
            RESET: "Reset",
            TOGGLEFS: "Toggle fullscreen"
        },
        w = {
            content: null,
            width: "auto",
            height: "auto",
            panMode: "drag",
            touch: !0,
            dragMinThreshold: 3,
            lockAxis: !1,
            mouseMoveFactor: 1,
            mouseMoveFriction: .12,
            zoom: !0,
            pinchToZoom: !0,
            panOnlyZoomed: "auto",
            minScale: 1,
            maxScale: 2,
            friction: .25,
            dragFriction: .35,
            decelFriction: .05,
            click: "toggleZoom",
            dblClick: !1,
            wheel: "zoom",
            wheelLimit: 7,
            spinner: !0,
            bounds: "auto",
            infinite: !1,
            rubberband: !0,
            bounce: !0,
            maxVelocity: 75,
            transformParent: !1,
            classes: {
                content: "f-panzoom__content",
                isLoading: "is-loading",
                canZoomIn: "can-zoom_in",
                canZoomOut: "can-zoom_out",
                isDraggable: "is-draggable",
                isDragging: "is-dragging",
                inFullscreen: "in-fullscreen",
                htmlHasFullscreen: "with-panzoom-in-fullscreen"
            },
            l10n: y
        },
        x = '<circle cx="25" cy="25" r="20"></circle>',
        T = '<div class="f-spinner"><svg viewBox="0 0 50 50">' + x + x + "</svg></div>",
        S = e => e && null !== e && e instanceof Element && "nodeType" in e,
        C = (e, t) => {
            e && o(t).forEach((t => {
                e.classList.remove(t)
            }))
        },
        E = (e, t) => {
            e && o(t).forEach((t => {
                e.classList.add(t)
            }))
        },
        M = {
            a: 1,
            b: 0,
            c: 0,
            d: 1,
            e: 0,
            f: 0
        },
        k = 1e4,
        $ = "mousemove",
        P = "drag",
        A = "content",
        O = "auto";
    let L = null,
        z = null;
    class I extends g {
        get fits() {
            return this.contentRect.width - this.contentRect.fitWidth < 1 && this.contentRect.height - this.contentRect.fitHeight < 1
        }
        get isTouchDevice() {
            return null === z && (z = window.matchMedia("(hover: none)").matches), z
        }
        get isMobile() {
            return null === L && (L = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)), L
        }
        get panMode() {
            return this.options.panMode !== $ || this.isTouchDevice ? P : $
        }
        get panOnlyZoomed() {
            const e = this.options.panOnlyZoomed;
            return e === O ? this.isTouchDevice : e
        }
        get isInfinite() {
            return this.option("infinite")
        }
        get angle() {
            return 180 * Math.atan2(this.current.b, this.current.a) / Math.PI || 0
        }
        get targetAngle() {
            return 180 * Math.atan2(this.target.b, this.target.a) / Math.PI || 0
        }
        get scale() {
            const {
                a: e,
                b: t
            } = this.current;
            return Math.sqrt(e * e + t * t) || 1
        }
        get targetScale() {
            const {
                a: e,
                b: t
            } = this.target;
            return Math.sqrt(e * e + t * t) || 1
        }
        get minScale() {
            return this.option("minScale") || 1
        }
        get fullScale() {
            const {
                contentRect: e
            } = this;
            return e.fullWidth / e.fitWidth || 1
        }
        get maxScale() {
            return this.fullScale * (this.option("maxScale") || 1) || 1
        }
        get coverScale() {
            const {
                containerRect: e,
                contentRect: t
            } = this, i = Math.max(e.height / t.fitHeight, e.width / t.fitWidth) || 1;
            return Math.min(this.fullScale, i)
        }
        get isScaling() {
            return Math.abs(this.targetScale - this.scale) > 1e-5 && !this.isResting
        }
        get isContentLoading() {
            const e = this.content;
            return !!(e && e instanceof HTMLImageElement) && !e.complete
        }
        get isResting() {
            if (this.isBouncingX || this.isBouncingY) return !1;
            for (const e of b) {
                const t = "e" == e || "f" === e ? 1e-4 : 1e-5;
                if (Math.abs(this.target[e] - this.current[e]) > t) return !1
            }
            return !(!this.ignoreBounds && !this.checkBounds().inBounds)
        }
        constructor(e, t = {}, i = {}) {
            var s;
            if (super(t), Object.defineProperty(this, "pointerTracker", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: null
                }), Object.defineProperty(this, "resizeObserver", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: null
                }), Object.defineProperty(this, "updateTimer", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: null
                }), Object.defineProperty(this, "clickTimer", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: null
                }), Object.defineProperty(this, "rAF", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: null
                }), Object.defineProperty(this, "isTicking", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: !1
                }), Object.defineProperty(this, "ignoreBounds", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: !1
                }), Object.defineProperty(this, "isBouncingX", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: !1
                }), Object.defineProperty(this, "isBouncingY", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: !1
                }), Object.defineProperty(this, "clicks", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: 0
                }), Object.defineProperty(this, "trackingPoints", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: []
                }), Object.defineProperty(this, "pwt", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: 0
                }), Object.defineProperty(this, "cwd", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: 0
                }), Object.defineProperty(this, "pmme", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: void 0
                }), Object.defineProperty(this, "friction", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: 0
                }), Object.defineProperty(this, "state", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: v.Init
                }), Object.defineProperty(this, "isDragging", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: !1
                }), Object.defineProperty(this, "container", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: void 0
                }), Object.defineProperty(this, "content", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: void 0
                }), Object.defineProperty(this, "spinner", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: null
                }), Object.defineProperty(this, "containerRect", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: {
                        width: 0,
                        height: 0,
                        innerWidth: 0,
                        innerHeight: 0
                    }
                }), Object.defineProperty(this, "contentRect", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: {
                        top: 0,
                        right: 0,
                        bottom: 0,
                        left: 0,
                        fullWidth: 0,
                        fullHeight: 0,
                        fitWidth: 0,
                        fitHeight: 0,
                        width: 0,
                        height: 0
                    }
                }), Object.defineProperty(this, "dragStart", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: {
                        x: 0,
                        y: 0,
                        top: 0,
                        left: 0,
                        time: 0
                    }
                }), Object.defineProperty(this, "dragOffset", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: {
                        x: 0,
                        y: 0,
                        time: 0
                    }
                }), Object.defineProperty(this, "current", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: Object.assign({}, M)
                }), Object.defineProperty(this, "target", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: Object.assign({}, M)
                }), Object.defineProperty(this, "velocity", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: {
                        a: 0,
                        b: 0,
                        c: 0,
                        d: 0,
                        e: 0,
                        f: 0
                    }
                }), Object.defineProperty(this, "lockedAxis", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: !1
                }), !e) throw new Error("Container Element Not Found");
            this.container = e, this.initContent(), this.attachPlugins(Object.assign(Object.assign({}, I.Plugins), i)), this.emit("attachPlugins"), this.emit("init");
            const o = this.content;
            if (o.addEventListener("load", this.onLoad), o.addEventListener("error", this.onError), this.isContentLoading) {
                if (this.option("spinner")) {
                    e.classList.add(this.cn("isLoading"));
                    const t = n(T);
                    !e.contains(o) || o.parentElement instanceof HTMLPictureElement ? this.spinner = e.appendChild(t) : this.spinner = (null === (s = o.parentElement) || void 0 === s ? void 0 : s.insertBefore(t, o)) || null
                }
                this.emit("beforeLoad")
            } else queueMicrotask((() => {
                this.enable()
            }))
        }
        initContent() {
            const {
                container: e
            } = this, t = this.cn(A);
            let i = this.option(A) || e.querySelector(`.${t}`);
            if (i || (i = e.querySelector("img,picture") || e.firstElementChild, i && E(i, t)), i instanceof HTMLPictureElement && (i = i.querySelector("img")), !i) throw new Error("No content found");
            this.content = i
        }
        onLoad() {
            const {
                spinner: e,
                container: t,
                state: i
            } = this;
            e && (e.remove(), this.spinner = null), this.option("spinner") && t.classList.remove(this.cn("isLoading")), this.emit("afterLoad"), i === v.Init ? this.enable() : this.updateMetrics()
        }
        onError() {
            this.state !== v.Destroy && (this.spinner && (this.spinner.remove(), this.spinner = null), this.stop(), this.detachEvents(), this.state = v.Error, this.emit("error"))
        }
        getNextScale(e) {
            const {
                fullScale: t,
                targetScale: i,
                coverScale: s,
                maxScale: n,
                minScale: o
            } = this;
            let a = o;
            switch (e) {
                case "toggleMax":
                    a = i - o < .5 * (n - o) ? n : o;
                    break;
                case "toggleCover":
                    a = i - o < .5 * (s - o) ? s : o;
                    break;
                case "toggleZoom":
                    a = i - o < .5 * (t - o) ? t : o;
                    break;
                case "iterateZoom":
                    let e = [1, t, n].sort(((e, t) => e - t)),
                        r = e.findIndex((e => e > i + 1e-5));
                    a = e[r] || 1
            }
            return a
        }
        attachObserver() {
            var e;
            const t = () => {
                const {
                    container: e,
                    containerRect: t
                } = this;
                return Math.abs(t.width - e.getBoundingClientRect().width) > .1 || Math.abs(t.height - e.getBoundingClientRect().height) > .1
            };
            this.resizeObserver || void 0 === window.ResizeObserver || (this.resizeObserver = new ResizeObserver((() => {
                this.updateTimer || (t() ? (this.onResize(), this.isMobile && (this.updateTimer = setTimeout((() => {
                    t() && this.onResize(), this.updateTimer = null
                }), 500))) : this.updateTimer && (clearTimeout(this.updateTimer), this.updateTimer = null))
            }))), null === (e = this.resizeObserver) || void 0 === e || e.observe(this.container)
        }
        detachObserver() {
            var e;
            null === (e = this.resizeObserver) || void 0 === e || e.disconnect()
        }
        attachEvents() {
            const {
                container: e
            } = this;
            e.addEventListener("click", this.onClick, {
                passive: !1,
                capture: !1
            }), e.addEventListener("wheel", this.onWheel, {
                passive: !1
            }), this.pointerTracker = new d(e, {
                start: this.onPointerDown,
                move: this.onPointerMove,
                end: this.onPointerUp
            }), document.addEventListener($, this.onMouseMove)
        }
        detachEvents() {
            var e;
            const {
                container: t
            } = this;
            t.removeEventListener("click", this.onClick, {
                passive: !1,
                capture: !1
            }), t.removeEventListener("wheel", this.onWheel, {
                passive: !1
            }), null === (e = this.pointerTracker) || void 0 === e || e.stop(), this.pointerTracker = null, document.removeEventListener($, this.onMouseMove), document.removeEventListener("keydown", this.onKeydown, !0), this.clickTimer && (clearTimeout(this.clickTimer), this.clickTimer = null), this.updateTimer && (clearTimeout(this.updateTimer), this.updateTimer = null)
        }
        animate() {
            this.setTargetForce();
            const e = this.friction,
                t = this.option("maxVelocity");
            for (const i of b) e ? (this.velocity[i] *= 1 - e, t && !this.isScaling && (this.velocity[i] = Math.max(Math.min(this.velocity[i], t), -1 * t)), this.current[i] += this.velocity[i]) : this.current[i] = this.target[i];
            this.setTransform(), this.setEdgeForce(), !this.isResting || this.isDragging ? this.rAF = requestAnimationFrame((() => this.animate())) : this.stop("current")
        }
        setTargetForce() {
            for (const e of b) "e" === e && this.isBouncingX || "f" === e && this.isBouncingY || (this.velocity[e] = (1 / (1 - this.friction) - 1) * (this.target[e] - this.current[e]))
        }
        checkBounds(e = 0, t = 0) {
            const {
                current: i
            } = this, s = i.e + e, n = i.f + t, o = this.getBounds(), {
                x: a,
                y: r
            } = o, l = a.min, d = a.max, c = r.min, u = r.max;
            let p = 0,
                h = 0;
            return l !== 1 / 0 && s < l ? p = l - s : d !== 1 / 0 && s > d && (p = d - s), c !== 1 / 0 && n < c ? h = c - n : u !== 1 / 0 && n > u && (h = u - n), Math.abs(p) < 1e-4 && (p = 0), Math.abs(h) < 1e-4 && (h = 0), Object.assign(Object.assign({}, o), {
                xDiff: p,
                yDiff: h,
                inBounds: !p && !h
            })
        }
        clampTargetBounds() {
            const {
                target: e
            } = this, {
                x: t,
                y: i
            } = this.getBounds();
            t.min !== 1 / 0 && (e.e = Math.max(e.e, t.min)), t.max !== 1 / 0 && (e.e = Math.min(e.e, t.max)), i.min !== 1 / 0 && (e.f = Math.max(e.f, i.min)), i.max !== 1 / 0 && (e.f = Math.min(e.f, i.max))
        }
        calculateContentDim(e = this.current) {
            const {
                content: t,
                contentRect: i
            } = this, {
                fitWidth: s,
                fitHeight: n,
                fullWidth: o,
                fullHeight: a
            } = i;
            let r = o,
                l = a;
            if (this.option("zoom") || 0 !== this.angle) {
                const i = !(t instanceof HTMLImageElement || "none" !== window.getComputedStyle(t).maxWidth && "none" !== window.getComputedStyle(t).maxHeight),
                    d = i ? o : s,
                    c = i ? a : n,
                    u = this.getMatrix(e),
                    p = new DOMPoint(0, 0).matrixTransform(u),
                    h = new DOMPoint(0 + d, 0).matrixTransform(u),
                    f = new DOMPoint(0 + d, 0 + c).matrixTransform(u),
                    m = new DOMPoint(0, 0 + c).matrixTransform(u),
                    g = Math.abs(f.x - p.x),
                    v = Math.abs(f.y - p.y),
                    b = Math.abs(m.x - h.x),
                    y = Math.abs(m.y - h.y);
                r = Math.max(g, b), l = Math.max(v, y)
            }
            return {
                contentWidth: r,
                contentHeight: l
            }
        }
        setEdgeForce() {
            if (this.ignoreBounds || this.isDragging || this.panMode === $ || this.targetScale < this.scale) return this.isBouncingX = !1, void(this.isBouncingY = !1);
            const {
                target: e
            } = this, {
                x: t,
                y: i,
                xDiff: s,
                yDiff: n
            } = this.checkBounds(), o = this.option("maxVelocity");
            let a = this.velocity.e,
                r = this.velocity.f;
            0 !== s ? (this.isBouncingX = !0, s * a <= 0 ? a += .14 * s : (a = .14 * s, t.min !== 1 / 0 && (this.target.e = Math.max(e.e, t.min)), t.max !== 1 / 0 && (this.target.e = Math.min(e.e, t.max))), o && (a = Math.max(Math.min(a, o), -1 * o))) : this.isBouncingX = !1, 0 !== n ? (this.isBouncingY = !0, n * r <= 0 ? r += .14 * n : (r = .14 * n, i.min !== 1 / 0 && (this.target.f = Math.max(e.f, i.min)), i.max !== 1 / 0 && (this.target.f = Math.min(e.f, i.max))), o && (r = Math.max(Math.min(r, o), -1 * o))) : this.isBouncingY = !1, this.isBouncingX && (this.velocity.e = a), this.isBouncingY && (this.velocity.f = r)
        }
        enable() {
            const {
                content: e
            } = this, t = new DOMMatrixReadOnly(window.getComputedStyle(e).transform);
            for (const e of b) this.current[e] = this.target[e] = t[e];
            this.updateMetrics(), this.attachObserver(), this.attachEvents(), this.state = v.Ready, this.emit("ready")
        }
        onClick(e) {
            var t;
            "click" === e.type && 0 === e.detail && (this.dragOffset.x = 0, this.dragOffset.y = 0), this.isDragging && (null === (t = this.pointerTracker) || void 0 === t || t.clear(), this.trackingPoints = [], this.startDecelAnim());
            const i = e.target;
            if (!i || e.defaultPrevented) return;
            if (i.hasAttribute("disabled")) return e.preventDefault(), void e.stopPropagation();
            if ((() => {
                    const e = window.getSelection();
                    return e && "Range" === e.type
                })() && !i.closest("button")) return;
            const s = i.closest("[data-panzoom-action]"),
                n = i.closest("[data-panzoom-change]"),
                o = s || n,
                a = o && S(o) ? o.dataset : null;
            if (a) {
                const t = a.panzoomChange,
                    i = a.panzoomAction;
                if ((t || i) && e.preventDefault(), t) {
                    let i = {};
                    try {
                        i = JSON.parse(t)
                    } catch (e) {
                        console && console.warn("The given data was not valid JSON")
                    }
                    return void this.applyChange(i)
                }
                if (i) return void(this[i] && this[i]())
            }
            if (Math.abs(this.dragOffset.x) > 3 || Math.abs(this.dragOffset.y) > 3) return e.preventDefault(), void e.stopPropagation();
            if (i.closest("[data-fancybox]")) return;
            const r = this.content.getBoundingClientRect(),
                l = this.dragStart;
            if (l.time && !this.canZoomOut() && (Math.abs(r.x - l.x) > 2 || Math.abs(r.y - l.y) > 2)) return;
            this.dragStart.time = 0;
            const d = t => {
                    this.option("zoom", e) && t && "string" == typeof t && /(iterateZoom)|(toggle(Zoom|Full|Cover|Max)|(zoomTo(Fit|Cover|Max)))/.test(t) && "function" == typeof this[t] && (e.preventDefault(), this[t]({
                        event: e
                    }))
                },
                c = this.option("click", e),
                u = this.option("dblClick", e);
            u ? (this.clicks++, 1 == this.clicks && (this.clickTimer = setTimeout((() => {
                1 === this.clicks ? (this.emit("click", e), !e.defaultPrevented && c && d(c)) : (this.emit("dblClick", e), e.defaultPrevented || d(u)), this.clicks = 0, this.clickTimer = null
            }), 350))) : (this.emit("click", e), !e.defaultPrevented && c && d(c))
        }
        addTrackingPoint(e) {
            const t = this.trackingPoints.filter((e => e.time > Date.now() - 100));
            t.push(e), this.trackingPoints = t
        }
        onPointerDown(e, t, i) {
            var s;
            if (!1 === this.option("touch", e)) return !1;
            this.pwt = 0, this.dragOffset = {
                x: 0,
                y: 0,
                time: 0
            }, this.trackingPoints = [];
            const n = this.content.getBoundingClientRect();
            if (this.dragStart = {
                    x: n.x,
                    y: n.y,
                    top: n.top,
                    left: n.left,
                    time: Date.now()
                }, this.clickTimer) return !1;
            if (this.panMode === $ && this.targetScale > 1) return e.preventDefault(), e.stopPropagation(), !1;
            const o = e.composedPath()[0];
            if (!i.length) {
                if (["TEXTAREA", "OPTION", "INPUT", "SELECT", "VIDEO", "IFRAME"].includes(o.nodeName) || o.closest("[contenteditable],[data-selectable],[data-draggable],[data-clickable],[data-panzoom-change],[data-panzoom-action]")) return !1;
                null === (s = window.getSelection()) || void 0 === s || s.removeAllRanges()
            }
            if ("mousedown" === e.type)["A", "BUTTON"].includes(o.nodeName) || e.preventDefault();
            else if (Math.abs(this.velocity.a) > .3) return !1;
            return this.target.e = this.current.e, this.target.f = this.current.f, this.stop(), this.isDragging || (this.isDragging = !0, this.addTrackingPoint(t), this.emit("touchStart", e)), !0
        }
        onPointerMove(e, i, n) {
            if (!1 === this.option("touch", e)) return;
            if (!this.isDragging) return;
            if (i.length < 2 && this.panOnlyZoomed && t(this.targetScale) <= t(this.minScale)) return;
            if (this.emit("touchMove", e), e.defaultPrevented) return;
            this.addTrackingPoint(i[0]);
            const {
                content: o
            } = this, a = u(n[0], n[1]), r = u(i[0], i[1]);
            let l = 0,
                d = 0;
            if (i.length > 1) {
                const e = o.getBoundingClientRect();
                l = a.clientX - e.left - .5 * e.width, d = a.clientY - e.top - .5 * e.height
            }
            const p = c(n[0], n[1]),
                h = c(i[0], i[1]);
            let f = p ? h / p : 1,
                m = r.clientX - a.clientX,
                g = r.clientY - a.clientY;
            this.dragOffset.x += m, this.dragOffset.y += g, this.dragOffset.time = Date.now() - this.dragStart.time;
            let v = t(this.targetScale) === t(this.minScale) && this.option("lockAxis");
            if (v && !this.lockedAxis)
                if ("xy" === v || "y" === v || "touchmove" === e.type) {
                    if (Math.abs(this.dragOffset.x) < 6 && Math.abs(this.dragOffset.y) < 6) return void e.preventDefault();
                    const t = Math.abs(180 * Math.atan2(this.dragOffset.y, this.dragOffset.x) / Math.PI);
                    this.lockedAxis = t > 45 && t < 135 ? "y" : "x", this.dragOffset.x = 0, this.dragOffset.y = 0, m = 0, g = 0
                } else this.lockedAxis = v;
            if (s(e.target, this.content) && (v = "x", this.dragOffset.y = 0), v && "xy" !== v && this.lockedAxis !== v && t(this.targetScale) === t(this.minScale)) return;
            e.cancelable && e.preventDefault(), this.container.classList.add(this.cn("isDragging"));
            const b = this.checkBounds(m, g);
            this.option("rubberband") ? ("x" !== this.isInfinite && (b.xDiff > 0 && m < 0 || b.xDiff < 0 && m > 0) && (m *= Math.max(0, .5 - Math.abs(.75 / this.contentRect.fitWidth * b.xDiff))), "y" !== this.isInfinite && (b.yDiff > 0 && g < 0 || b.yDiff < 0 && g > 0) && (g *= Math.max(0, .5 - Math.abs(.75 / this.contentRect.fitHeight * b.yDiff)))) : (b.xDiff && (m = 0), b.yDiff && (g = 0));
            const y = this.targetScale,
                w = this.minScale,
                x = this.maxScale;
            y < .5 * w && (f = Math.max(f, w)), y > 1.5 * x && (f = Math.min(f, x)), "y" === this.lockedAxis && t(y) === t(w) && (m = 0), "x" === this.lockedAxis && t(y) === t(w) && (g = 0), this.applyChange({
                originX: l,
                originY: d,
                panX: m,
                panY: g,
                scale: f,
                friction: this.option("dragFriction"),
                ignoreBounds: !0
            })
        }
        onPointerUp(e, t, i) {
            if (i.length) return this.dragOffset.x = 0, this.dragOffset.y = 0, void(this.trackingPoints = []);
            this.container.classList.remove(this.cn("isDragging")), this.isDragging && (this.addTrackingPoint(t), this.panOnlyZoomed && this.contentRect.width - this.contentRect.fitWidth < 1 && this.contentRect.height - this.contentRect.fitHeight < 1 && (this.trackingPoints = []), s(e.target, this.content) && "y" === this.lockedAxis && (this.trackingPoints = []), this.emit("touchEnd", e), this.isDragging = !1, this.lockedAxis = !1, this.state !== v.Destroy && (e.defaultPrevented || this.startDecelAnim()))
        }
        startDecelAnim() {
            var e;
            const i = this.isScaling;
            this.rAF && (cancelAnimationFrame(this.rAF), this.rAF = null), this.isBouncingX = !1, this.isBouncingY = !1;
            for (const e of b) this.velocity[e] = 0;
            this.target.e = this.current.e, this.target.f = this.current.f, C(this.container, "is-scaling"), C(this.container, "is-animating"), this.isTicking = !1;
            const {
                trackingPoints: s
            } = this, n = s[0], o = s[s.length - 1];
            let a = 0,
                r = 0,
                l = 0;
            o && n && (a = o.clientX - n.clientX, r = o.clientY - n.clientY, l = o.time - n.time);
            const d = (null === (e = window.visualViewport) || void 0 === e ? void 0 : e.scale) || 1;
            1 !== d && (a *= d, r *= d);
            let c = 0,
                u = 0,
                p = 0,
                h = 0,
                f = this.option("decelFriction");
            const m = this.targetScale;
            if (l > 0) {
                p = Math.abs(a) > 3 ? a / (l / 30) : 0, h = Math.abs(r) > 3 ? r / (l / 30) : 0;
                const e = this.option("maxVelocity");
                e && (p = Math.max(Math.min(p, e), -1 * e), h = Math.max(Math.min(h, e), -1 * e))
            }
            p && (c = p / (1 / (1 - f) - 1)), h && (u = h / (1 / (1 - f) - 1)), ("y" === this.option("lockAxis") || "xy" === this.option("lockAxis") && "y" === this.lockedAxis && t(m) === this.minScale) && (c = p = 0), ("x" === this.option("lockAxis") || "xy" === this.option("lockAxis") && "x" === this.lockedAxis && t(m) === this.minScale) && (u = h = 0);
            const g = this.dragOffset.x,
                v = this.dragOffset.y,
                y = this.option("dragMinThreshold") || 0;
            Math.abs(g) < y && Math.abs(v) < y && (c = u = 0, p = h = 0), (this.option("zoom") && (m < this.minScale - 1e-5 || m > this.maxScale + 1e-5) || i && !c && !u) && (f = .35), this.applyChange({
                panX: c,
                panY: u,
                friction: f
            }), this.emit("decel", p, h, g, v)
        }
        onWheel(e) {
            var t = [-e.deltaX || 0, -e.deltaY || 0, -e.detail || 0].reduce((function(e, t) {
                return Math.abs(t) > Math.abs(e) ? t : e
            }));
            const i = Math.max(-1, Math.min(1, t));
            if (this.emit("wheel", e, i), this.panMode === $) return;
            if (e.defaultPrevented) return;
            const s = this.option("wheel");
            "pan" === s ? (e.preventDefault(), this.panOnlyZoomed && !this.canZoomOut() || this.applyChange({
                panX: 2 * -e.deltaX,
                panY: 2 * -e.deltaY,
                bounce: !1
            })) : "zoom" === s && !1 !== this.option("zoom") && this.zoomWithWheel(e)
        }
        onMouseMove(e) {
            this.panWithMouse(e)
        }
        onKeydown(e) {
            "Escape" === e.key && this.toggleFS()
        }
        onResize() {
            this.updateMetrics(), this.checkBounds().inBounds || this.requestTick()
        }
        setTransform() {
            this.emit("beforeTransform");
            const {
                current: e,
                target: i,
                content: s,
                contentRect: n
            } = this, o = Object.assign({}, M);
            for (const s of b) {
                const n = "e" == s || "f" === s ? k : 1e5;
                o[s] = t(e[s], n), Math.abs(i[s] - e[s]) < ("e" == s || "f" === s ? .51 : .001) && (e[s] = i[s])
            }
            let {
                a: a,
                b: r,
                c: l,
                d: d,
                e: c,
                f: u
            } = o, p = `matrix(${a}, ${r}, ${l}, ${d}, ${c}, ${u})`, h = s.parentElement instanceof HTMLPictureElement ? s.parentElement : s;
            if (this.option("transformParent") && (h = h.parentElement || h), h.style.transform === p) return;
            h.style.transform = p;
            const {
                contentWidth: f,
                contentHeight: m
            } = this.calculateContentDim();
            n.width = f, n.height = m, this.emit("afterTransform")
        }
        updateMetrics(e = !1) {
            var i;
            if (!this || this.state === v.Destroy) return;
            if (this.isContentLoading) return;
            const s = Math.max(1, (null === (i = window.visualViewport) || void 0 === i ? void 0 : i.scale) || 1),
                {
                    container: n,
                    content: o
                } = this,
                a = o instanceof HTMLImageElement,
                r = n.getBoundingClientRect(),
                l = getComputedStyle(this.container);
            let d = r.width * s,
                c = r.height * s;
            const u = parseFloat(l.paddingTop) + parseFloat(l.paddingBottom),
                p = d - (parseFloat(l.paddingLeft) + parseFloat(l.paddingRight)),
                h = c - u;
            this.containerRect = {
                width: d,
                height: c,
                innerWidth: p,
                innerHeight: h
            };
            const f = parseFloat(o.dataset.width || "") || (e => {
                    let t = 0;
                    return t = e instanceof HTMLImageElement ? e.naturalWidth : e instanceof SVGElement ? e.width.baseVal.value : Math.max(e.offsetWidth, e.scrollWidth), t || 0
                })(o),
                m = parseFloat(o.dataset.height || "") || (e => {
                    let t = 0;
                    return t = e instanceof HTMLImageElement ? e.naturalHeight : e instanceof SVGElement ? e.height.baseVal.value : Math.max(e.offsetHeight, e.scrollHeight), t || 0
                })(o);
            let g = this.option("width", f) || O,
                b = this.option("height", m) || O;
            const y = g === O,
                w = b === O;
            "number" != typeof g && (g = f), "number" != typeof b && (b = m), y && (g = f * (b / m)), w && (b = m / (f / g));
            let x = o.parentElement instanceof HTMLPictureElement ? o.parentElement : o;
            this.option("transformParent") && (x = x.parentElement || x);
            const T = x.getAttribute("style") || "";
            x.style.setProperty("transform", "none", "important"), a && (x.style.width = "", x.style.height = ""), x.offsetHeight;
            const S = o.getBoundingClientRect();
            let C = S.width * s,
                E = S.height * s,
                M = C,
                k = E;
            C = Math.min(C, g), E = Math.min(E, b), a ? ({
                width: C,
                height: E
            } = ((e, t, i, s) => {
                const n = i / e,
                    o = s / t,
                    a = Math.min(n, o);
                return {
                    width: e *= a,
                    height: t *= a
                }
            })(g, b, C, E)) : (C = Math.min(C, g), E = Math.min(E, b));
            let $ = .5 * (k - E),
                P = .5 * (M - C);
            this.contentRect = Object.assign(Object.assign({}, this.contentRect), {
                top: S.top - r.top + $,
                bottom: r.bottom - S.bottom + $,
                left: S.left - r.left + P,
                right: r.right - S.right + P,
                fitWidth: C,
                fitHeight: E,
                width: C,
                height: E,
                fullWidth: g,
                fullHeight: b
            }), x.style.cssText = T, a && (x.style.width = `${C}px`, x.style.height = `${E}px`), this.setTransform(), !0 !== e && this.emit("refresh"), this.ignoreBounds || (t(this.targetScale) < t(this.minScale) ? this.zoomTo(this.minScale, {
                friction: 0
            }) : this.targetScale > this.maxScale ? this.zoomTo(this.maxScale, {
                friction: 0
            }) : this.state === v.Init || this.checkBounds().inBounds || this.requestTick()), this.updateControls()
        }
        calculateBounds() {
            const {
                contentWidth: e,
                contentHeight: i
            } = this.calculateContentDim(this.target), {
                targetScale: s,
                lockedAxis: n
            } = this, {
                fitWidth: o,
                fitHeight: a
            } = this.contentRect;
            let r = 0,
                l = 0,
                d = 0,
                c = 0;
            const u = this.option("infinite");
            if (!0 === u || n && u === n) r = -1 / 0, d = 1 / 0, l = -1 / 0, c = 1 / 0;
            else {
                let {
                    containerRect: n,
                    contentRect: u
                } = this, p = t(o * s, k), h = t(a * s, k), {
                    innerWidth: f,
                    innerHeight: m
                } = n;
                if (n.width === p && (f = n.width), n.width === h && (m = n.height), e > f) {
                    d = .5 * (e - f), r = -1 * d;
                    let t = .5 * (u.right - u.left);
                    r += t, d += t
                }
                if (o > f && e < f && (r -= .5 * (o - f), d -= .5 * (o - f)), i > m) {
                    c = .5 * (i - m), l = -1 * c;
                    let e = .5 * (u.bottom - u.top);
                    l += e, c += e
                }
                a > m && i < m && (r -= .5 * (a - m), d -= .5 * (a - m))
            }
            return {
                x: {
                    min: r,
                    max: d
                },
                y: {
                    min: l,
                    max: c
                }
            }
        }
        getBounds() {
            const e = this.option("bounds");
            return e !== O ? e : this.calculateBounds()
        }
        updateControls() {
            const e = this,
                i = e.container,
                {
                    panMode: s,
                    contentRect: n,
                    targetScale: o,
                    minScale: r
                } = e;
            let l = r,
                d = e.option("click") || !1;
            d && (l = e.getNextScale(d));
            let c = e.canZoomIn(),
                u = e.canZoomOut(),
                p = s === P && !!this.option("touch"),
                h = u && p;
            if (p && (t(o) < t(r) && !this.panOnlyZoomed && (h = !0), (t(n.width, 1) > t(n.fitWidth, 1) || t(n.height, 1) > t(n.fitHeight, 1)) && (h = !0)), t(n.width * o, 1) < t(n.fitWidth, 1) && (h = !1), s === $ && (h = !1), a(i, this.cn("isDraggable"), h), !this.option("zoom")) return;
            let f = c && t(l) > t(o),
                m = !f && !h && u && t(l) < t(o);
            a(i, this.cn("canZoomIn"), f), a(i, this.cn("canZoomOut"), m);
            for (const e of i.querySelectorAll("[data-panzoom-action]")) {
                let t = !1,
                    i = !1;
                switch (e.dataset.panzoomAction) {
                    case "zoomIn":
                        c ? t = !0 : i = !0;
                        break;
                    case "zoomOut":
                        u ? t = !0 : i = !0;
                        break;
                    case "toggleZoom":
                    case "iterateZoom":
                        c || u ? t = !0 : i = !0;
                        const s = e.querySelector("g");
                        s && (s.style.display = c ? "" : "none")
                }
                t ? (e.removeAttribute("disabled"), e.removeAttribute("tabindex")) : i && (e.setAttribute("disabled", ""), e.setAttribute("tabindex", "-1"))
            }
        }
        panTo({
            x: e = this.target.e,
            y: t = this.target.f,
            scale: i = this.targetScale,
            friction: s = this.option("friction"),
            angle: n = 0,
            originX: o = 0,
            originY: a = 0,
            flipX: r = !1,
            flipY: l = !1,
            ignoreBounds: d = !1
        }) {
            this.state !== v.Destroy && this.applyChange({
                panX: e - this.target.e,
                panY: t - this.target.f,
                scale: i / this.targetScale,
                angle: n,
                originX: o,
                originY: a,
                friction: s,
                flipX: r,
                flipY: l,
                ignoreBounds: d
            })
        }
        applyChange({
            panX: e = 0,
            panY: i = 0,
            scale: s = 1,
            angle: n = 0,
            originX: o = -this.current.e,
            originY: a = -this.current.f,
            friction: r = this.option("friction"),
            flipX: l = !1,
            flipY: d = !1,
            ignoreBounds: c = !1,
            bounce: u = this.option("bounce")
        }) {
            const p = this.state;
            if (p === v.Destroy) return;
            this.rAF && (cancelAnimationFrame(this.rAF), this.rAF = null), this.friction = r || 0, this.ignoreBounds = c;
            const {
                current: h
            } = this, f = h.e, m = h.f, g = this.getMatrix(this.target);
            let y = (new DOMMatrix).translate(f, m).translate(o, a).translate(e, i);
            if (this.option("zoom")) {
                if (!c) {
                    const e = this.targetScale,
                        t = this.minScale,
                        i = this.maxScale;
                    e * s < t && (s = t / e), e * s > i && (s = i / e)
                }
                y = y.scale(s)
            }
            y = y.translate(-o, -a).translate(-f, -m).multiply(g), n && (y = y.rotate(n)), l && (y = y.scale(-1, 1)), d && (y = y.scale(1, -1));
            for (const e of b) "e" !== e && "f" !== e && (y[e] > this.minScale + 1e-5 || y[e] < this.minScale - 1e-5) ? this.target[e] = y[e] : this.target[e] = t(y[e], k);
            (this.targetScale < this.scale || Math.abs(s - 1) > .1 || this.panMode === $ || !1 === u) && !c && this.clampTargetBounds(), p === v.Init ? this.animate() : this.isResting || (this.state = v.Panning, this.requestTick())
        }
        stop(e = !1) {
            if (this.state === v.Init || this.state === v.Destroy) return;
            const t = this.isTicking;
            this.rAF && (cancelAnimationFrame(this.rAF), this.rAF = null), this.isBouncingX = !1, this.isBouncingY = !1;
            for (const t of b) this.velocity[t] = 0, "current" === e ? this.current[t] = this.target[t] : "target" === e && (this.target[t] = this.current[t]);
            this.setTransform(), C(this.container, "is-scaling"), C(this.container, "is-animating"), this.isTicking = !1, this.state = v.Ready, t && (this.emit("endAnimation"), this.updateControls())
        }
        requestTick() {
            this.isTicking || (this.emit("startAnimation"), this.updateControls(), E(this.container, "is-animating"), this.isScaling && E(this.container, "is-scaling")), this.isTicking = !0, this.rAF || (this.rAF = requestAnimationFrame((() => this.animate())))
        }
        panWithMouse(e, i = this.option("mouseMoveFriction")) {
            if (this.pmme = e, this.panMode !== $ || !e) return;
            if (t(this.targetScale) <= t(this.minScale)) return;
            this.emit("mouseMove", e);
            const {
                container: s,
                containerRect: n,
                contentRect: o
            } = this, a = n.width, r = n.height, l = s.getBoundingClientRect(), d = (e.clientX || 0) - l.left, c = (e.clientY || 0) - l.top;
            let {
                contentWidth: u,
                contentHeight: p
            } = this.calculateContentDim(this.target);
            const h = this.option("mouseMoveFactor");
            h > 1 && (u !== a && (u *= h), p !== r && (p *= h));
            let f = .5 * (u - a) - d / a * 100 / 100 * (u - a);
            f += .5 * (o.right - o.left);
            let m = .5 * (p - r) - c / r * 100 / 100 * (p - r);
            m += .5 * (o.bottom - o.top), this.applyChange({
                panX: f - this.target.e,
                panY: m - this.target.f,
                friction: i
            })
        }
        zoomWithWheel(e) {
            if (this.state === v.Destroy || this.state === v.Init) return;
            const i = Date.now();
            if (i - this.pwt < 45) return void e.preventDefault();
            this.pwt = i;
            var s = [-e.deltaX || 0, -e.deltaY || 0, -e.detail || 0].reduce((function(e, t) {
                return Math.abs(t) > Math.abs(e) ? t : e
            }));
            const n = Math.max(-1, Math.min(1, s)),
                {
                    targetScale: o,
                    maxScale: a,
                    minScale: r
                } = this;
            let l = o * (100 + 45 * n) / 100;
            t(l) < t(r) && t(o) <= t(r) ? (this.cwd += Math.abs(n), l = r) : t(l) > t(a) && t(o) >= t(a) ? (this.cwd += Math.abs(n), l = a) : (this.cwd = 0, l = Math.max(Math.min(l, a), r)), this.cwd > this.option("wheelLimit") || (e.preventDefault(), t(l) !== t(o) && this.zoomTo(l, {
                event: e
            }))
        }
        canZoomIn() {
            return this.option("zoom") && (t(this.contentRect.width, 1) < t(this.contentRect.fitWidth, 1) || t(this.targetScale) < t(this.maxScale))
        }
        canZoomOut() {
            return this.option("zoom") && t(this.targetScale) > t(this.minScale)
        }
        zoomIn(e = 1.25, t) {
            this.zoomTo(this.targetScale * e, t)
        }
        zoomOut(e = .8, t) {
            this.zoomTo(this.targetScale * e, t)
        }
        zoomToFit(e) {
            this.zoomTo("fit", e)
        }
        zoomToCover(e) {
            this.zoomTo("cover", e)
        }
        zoomToFull(e) {
            this.zoomTo("full", e)
        }
        zoomToMax(e) {
            this.zoomTo("max", e)
        }
        toggleZoom(e) {
            this.zoomTo(this.getNextScale("toggleZoom"), e)
        }
        toggleMax(e) {
            this.zoomTo(this.getNextScale("toggleMax"), e)
        }
        toggleCover(e) {
            this.zoomTo(this.getNextScale("toggleCover"), e)
        }
        iterateZoom(e) {
            this.zoomTo("next", e)
        }
        zoomTo(e = 1, {
            friction: t = O,
            originX: i = O,
            originY: s = O,
            event: n
        } = {}) {
            if (this.isContentLoading || this.state === v.Destroy) return;
            const {
                targetScale: o,
                fullScale: a,
                maxScale: r,
                coverScale: l
            } = this;
            if (this.stop(), this.panMode === $ && (n = this.pmme || n), n || i === O || s === O) {
                const e = this.content.getBoundingClientRect(),
                    t = this.container.getBoundingClientRect(),
                    o = n ? n.clientX : t.left + .5 * t.width,
                    a = n ? n.clientY : t.top + .5 * t.height;
                i = o - e.left - .5 * e.width, s = a - e.top - .5 * e.height
            }
            let d = 1;
            "number" == typeof e ? d = e : "full" === e ? d = a : "cover" === e ? d = l : "max" === e ? d = r : "fit" === e ? d = 1 : "next" === e && (d = this.getNextScale("iterateZoom")), d = d / o || 1, t = t === O ? d > 1 ? .15 : .25 : t, this.applyChange({
                scale: d,
                originX: i,
                originY: s,
                friction: t
            }), n && this.panMode === $ && this.panWithMouse(n, t)
        }
        rotateCCW() {
            this.applyChange({
                angle: -90
            })
        }
        rotateCW() {
            this.applyChange({
                angle: 90
            })
        }
        flipX() {
            this.applyChange({
                flipX: !0
            })
        }
        flipY() {
            this.applyChange({
                flipY: !0
            })
        }
        fitX() {
            this.stop("target");
            const {
                containerRect: e,
                contentRect: t,
                target: i
            } = this;
            this.applyChange({
                panX: .5 * e.width - (t.left + .5 * t.fitWidth) - i.e,
                panY: .5 * e.height - (t.top + .5 * t.fitHeight) - i.f,
                scale: e.width / t.fitWidth / this.targetScale,
                originX: 0,
                originY: 0,
                ignoreBounds: !0
            })
        }
        fitY() {
            this.stop("target");
            const {
                containerRect: e,
                contentRect: t,
                target: i
            } = this;
            this.applyChange({
                panX: .5 * e.width - (t.left + .5 * t.fitWidth) - i.e,
                panY: .5 * e.innerHeight - (t.top + .5 * t.fitHeight) - i.f,
                scale: e.height / t.fitHeight / this.targetScale,
                originX: 0,
                originY: 0,
                ignoreBounds: !0
            })
        }
        toggleFS() {
            const {
                container: e
            } = this, t = this.cn("inFullscreen"), i = this.cn("htmlHasFullscreen");
            e.classList.toggle(t);
            const s = e.classList.contains(t);
            s ? (document.documentElement.classList.add(i), document.addEventListener("keydown", this.onKeydown, !0)) : (document.documentElement.classList.remove(i), document.removeEventListener("keydown", this.onKeydown, !0)), this.updateMetrics(), this.emit(s ? "enterFS" : "exitFS")
        }
        getMatrix(e = this.current) {
            const {
                a: t,
                b: i,
                c: s,
                d: n,
                e: o,
                f: a
            } = e;
            return new DOMMatrix([t, i, s, n, o, a])
        }
        reset(e) {
            if (this.state !== v.Init && this.state !== v.Destroy) {
                this.stop("current");
                for (const e of b) this.target[e] = M[e];
                this.target.a = this.minScale, this.target.d = this.minScale, this.clampTargetBounds(), this.isResting || (this.friction = void 0 === e ? this.option("friction") : e, this.state = v.Panning, this.requestTick())
            }
        }
        destroy() {
            this.stop(), this.state = v.Destroy, this.detachEvents(), this.detachObserver();
            const {
                container: e,
                content: t
            } = this, i = this.option("classes") || {};
            for (const t of Object.values(i)) e.classList.remove(t + "");
            t && (t.removeEventListener("load", this.onLoad), t.removeEventListener("error", this.onError)), this.detachPlugins()
        }
    }
    Object.defineProperty(I, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: w
    }), Object.defineProperty(I, "Plugins", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {}
    });
    const R = function(e, t) {
            let i = !0;
            return (...s) => {
                i && (i = !1, e(...s), setTimeout((() => {
                    i = !0
                }), t))
            }
        },
        D = (e, t) => {
            let i = [];
            return e.childNodes.forEach((e => {
                e.nodeType !== Node.ELEMENT_NODE || t && !e.matches(t) || i.push(e)
            })), i
        };
    var N;
    ! function(e) {
        e[e.Init = 0] = "Init", e[e.Ready = 1] = "Ready", e[e.Destroy = 2] = "Destroy"
    }(N || (N = {}));
    const F = e => {
            if ("string" == typeof e || e instanceof HTMLElement) e = {
                html: e
            };
            else {
                const t = e.thumb;
                void 0 !== t && ("string" == typeof t && (e.thumbSrc = t), t instanceof HTMLImageElement && (e.thumbEl = t, e.thumbElSrc = t.src, e.thumbSrc = t.src), delete e.thumb)
            }
            return Object.assign({
                html: "",
                el: null,
                isDom: !1,
                class: "",
                customClass: "",
                index: -1,
                dim: 0,
                gap: 0,
                pos: 0,
                transition: !1
            }, e)
        },
        H = (e = {}) => Object.assign({
            index: -1,
            slides: [],
            dim: 0,
            pos: -1
        }, e);
    class _ extends m {
        constructor(e, t) {
            super(t), Object.defineProperty(this, "instance", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: e
            })
        }
        attach() {}
        detach() {}
    }
    class j extends _ {
        constructor() {
            super(...arguments), Object.defineProperty(this, "isDynamic", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: !1
            }), Object.defineProperty(this, "list", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            })
        }
        onRefresh() {
            this.refresh()
        }
        build() {
            let e = this.list;
            if (!e) {
                e = document.createElement("ul"), E(e, this.cn("list")), e.setAttribute("role", "tablist");
                const t = this.instance.container;
                t.appendChild(e), E(t, this.cn("hasDots")), this.list = e
            }
            return e
        }
        refresh() {
            var e;
            const t = this.instance.pages.length,
                i = Math.min(2, this.option("minCount")),
                s = Math.max(2e3, this.option("maxCount")),
                n = this.option("dynamicFrom");
            if (t < i || t > s) return void this.cleanup();
            const o = "number" == typeof n && t > 5 && t >= n,
                r = !this.list || this.isDynamic !== o || this.list.children.length !== t;
            r && this.cleanup();
            const l = this.build();
            if (a(l, this.cn("isDynamic"), !!o), r)
                for (let e = 0; e < t; e++) l.append(this.createItem(e));
            let d, c = 0;
            for (const t of [...l.children]) {
                const i = c === this.instance.page;
                i && (d = t), a(t, this.cn("isCurrent"), i), null === (e = t.children[0]) || void 0 === e || e.setAttribute("aria-selected", i ? "true" : "false");
                for (const e of ["isBeforePrev", "isPrev", "isNext", "isAfterNext"]) C(t, this.cn(e));
                c++
            }
            if (d = d || l.firstChild, o && d) {
                const e = d.previousElementSibling,
                    t = e && e.previousElementSibling;
                E(e, this.cn("isPrev")), E(t, this.cn("isBeforePrev"));
                const i = d.nextElementSibling,
                    s = i && i.nextElementSibling;
                E(i, this.cn("isNext")), E(s, this.cn("isAfterNext"))
            }
            this.isDynamic = o
        }
        createItem(e = 0) {
            var t;
            const i = document.createElement("li");
            i.setAttribute("role", "presentation");
            const s = n(this.instance.localize(this.option("dotTpl"), [
                ["%d", e + 1]
            ]).replace(/\%i/g, e + ""));
            return i.appendChild(s), null === (t = i.children[0]) || void 0 === t || t.setAttribute("role", "tab"), i
        }
        cleanup() {
            this.list && (this.list.remove(), this.list = null), this.isDynamic = !1, C(this.instance.container, this.cn("hasDots"))
        }
        attach() {
            this.instance.on(["refresh", "change"], this.onRefresh)
        }
        detach() {
            this.instance.off(["refresh", "change"], this.onRefresh), this.cleanup()
        }
    }
    Object.defineProperty(j, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {
            classes: {
                list: "f-carousel__dots",
                isDynamic: "is-dynamic",
                hasDots: "has-dots",
                dot: "f-carousel__dot",
                isBeforePrev: "is-before-prev",
                isPrev: "is-prev",
                isCurrent: "is-current",
                isNext: "is-next",
                isAfterNext: "is-after-next"
            },
            dotTpl: '<button type="button" data-carousel-page="%i" aria-label="{{GOTO}}"><span class="f-carousel__dot" aria-hidden="true"></span></button>',
            dynamicFrom: 11,
            maxCount: 1 / 0,
            minCount: 2
        }
    });
    const B = "disabled",
        q = "next",
        W = "prev";
    class Y extends _ {
        constructor() {
            super(...arguments), Object.defineProperty(this, "container", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            }), Object.defineProperty(this, "prev", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            }), Object.defineProperty(this, "next", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            }), Object.defineProperty(this, "isDom", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: !1
            })
        }
        onRefresh() {
            const e = this.instance,
                t = e.pages.length,
                i = e.page;
            if (t < 2) return void this.cleanup();
            this.build();
            let s = this.prev,
                n = this.next;
            s && n && (s.removeAttribute(B), n.removeAttribute(B), e.isInfinite || (i <= 0 && s.setAttribute(B, ""), i >= t - 1 && n.setAttribute(B, "")))
        }
        addBtn(e) {
            var t;
            const i = this.instance,
                s = document.createElement("button");
            s.setAttribute("tabindex", "0"), s.setAttribute("title", i.localize(`{{${e.toUpperCase()}}}`)), E(s, this.cn("button") + " " + this.cn(e === q ? "isNext" : "isPrev"));
            const n = i.isRTL ? e === q ? W : q : e;
            var o;
            return s.innerHTML = i.localize(this.option(`${n}Tpl`)), s.dataset[`carousel${o=e,o?o.match("^[a-z]")?o.charAt(0).toUpperCase()+o.substring(1):o:""}`] = "true", null === (t = this.container) || void 0 === t || t.appendChild(s), s
        }
        build() {
            const e = this.instance.container,
                t = this.cn("container");
            let {
                container: i,
                prev: s,
                next: n
            } = this;
            i || (i = e.querySelector("." + t), this.isDom = !!i), i || (i = document.createElement("div"), E(i, t), e.appendChild(i)), this.container = i, n || (n = i.querySelector("[data-carousel-next]")), n || (n = this.addBtn(q)), this.next = n, s || (s = i.querySelector("[data-carousel-prev]")), s || (s = this.addBtn(W)), this.prev = s
        }
        cleanup() {
            this.isDom || (this.prev && this.prev.remove(), this.next && this.next.remove(), this.container && this.container.remove()), this.prev = null, this.next = null, this.container = null, this.isDom = !1
        }
        attach() {
            this.instance.on(["refresh", "change"], this.onRefresh)
        }
        detach() {
            this.instance.off(["refresh", "change"], this.onRefresh), this.cleanup()
        }
    }
    Object.defineProperty(Y, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {
            classes: {
                container: "f-carousel__nav",
                button: "f-button",
                isNext: "is-next",
                isPrev: "is-prev"
            },
            nextTpl: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" tabindex="-1"><path d="M9 3l9 9-9 9"/></svg>',
            prevTpl: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" tabindex="-1"><path d="M15 3l-9 9 9 9"/></svg>'
        }
    });
    class X extends _ {
        constructor() {
            super(...arguments), Object.defineProperty(this, "selectedIndex", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            }), Object.defineProperty(this, "target", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            }), Object.defineProperty(this, "nav", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            })
        }
        addAsTargetFor(e) {
            this.target = this.instance, this.nav = e, this.attachEvents()
        }
        addAsNavFor(e) {
            this.nav = this.instance, this.target = e, this.attachEvents()
        }
        attachEvents() {
            const {
                nav: e,
                target: t
            } = this;
            e && t && (e.options.initialSlide = t.options.initialPage, e.state === N.Ready ? this.onNavReady(e) : e.on("ready", this.onNavReady), t.state === N.Ready ? this.onTargetReady(t) : t.on("ready", this.onTargetReady))
        }
        onNavReady(e) {
            e.on("createSlide", this.onNavCreateSlide), e.on("Panzoom.click", this.onNavClick), e.on("Panzoom.touchEnd", this.onNavTouch), this.onTargetChange()
        }
        onTargetReady(e) {
            e.on("change", this.onTargetChange), e.on("Panzoom.refresh", this.onTargetChange), this.onTargetChange()
        }
        onNavClick(e, t, i) {
            this.onNavTouch(e, e.panzoom, i)
        }
        onNavTouch(e, t, i) {
            var s, n;
            if (Math.abs(t.dragOffset.x) > 3 || Math.abs(t.dragOffset.y) > 3) return;
            const o = i.target,
                {
                    nav: a,
                    target: r
                } = this;
            if (!a || !r || !o) return;
            const l = o.closest("[data-index]");
            if (i.stopPropagation(), i.preventDefault(), !l) return;
            const d = parseInt(l.dataset.index || "", 10) || 0,
                c = r.getPageForSlide(d),
                u = a.getPageForSlide(d);
            a.slideTo(u), r.slideTo(c, {
                friction: (null === (n = null === (s = this.nav) || void 0 === s ? void 0 : s.plugins) || void 0 === n ? void 0 : n.Sync.option("friction")) || 0
            }), this.markSelectedSlide(d)
        }
        onNavCreateSlide(e, t) {
            t.index === this.selectedIndex && this.markSelectedSlide(t.index)
        }
        onTargetChange() {
            var e, t;
            const {
                target: i,
                nav: s
            } = this;
            if (!i || !s) return;
            if (s.state !== N.Ready || i.state !== N.Ready) return;
            const n = null === (t = null === (e = i.pages[i.page]) || void 0 === e ? void 0 : e.slides[0]) || void 0 === t ? void 0 : t.index,
                o = s.getPageForSlide(n);
            this.markSelectedSlide(n), s.slideTo(o, null === s.prevPage && null === i.prevPage ? {
                friction: 0
            } : void 0)
        }
        markSelectedSlide(e) {
            const t = this.nav;
            t && t.state === N.Ready && (this.selectedIndex = e, [...t.slides].map((t => {
                t.el && t.el.classList[t.index === e ? "add" : "remove"]("is-nav-selected")
            })))
        }
        attach() {
            const e = this;
            let t = e.options.target,
                i = e.options.nav;
            t ? e.addAsNavFor(t) : i && e.addAsTargetFor(i)
        }
        detach() {
            const e = this,
                t = e.nav,
                i = e.target;
            t && (t.off("ready", e.onNavReady), t.off("createSlide", e.onNavCreateSlide), t.off("Panzoom.click", e.onNavClick), t.off("Panzoom.touchEnd", e.onNavTouch)), e.nav = null, i && (i.off("ready", e.onTargetReady), i.off("refresh", e.onTargetChange), i.off("change", e.onTargetChange)), e.target = null
        }
    }
    Object.defineProperty(X, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {
            friction: .35
        }
    });
    const G = {
            Navigation: Y,
            Dots: j,
            Sync: X
        },
        U = "animationend",
        V = "isSelected",
        Z = "slide";
    class K extends g {
        get axis() {
            return this.isHorizontal ? "e" : "f"
        }
        get isEnabled() {
            return this.state === N.Ready
        }
        get isInfinite() {
            let e = !1;
            const {
                contentDim: t,
                viewportDim: i,
                pages: s,
                slides: n
            } = this, o = n[0];
            return s.length >= 2 && o && t + o.dim >= i && (e = this.option("infinite")), e
        }
        get isRTL() {
            return "rtl" === this.option("direction")
        }
        get isHorizontal() {
            return "x" === this.option("axis")
        }
        constructor(e, t = {}, i = {}) {
            if (super(), Object.defineProperty(this, "bp", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: ""
                }), Object.defineProperty(this, "lp", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: 0
                }), Object.defineProperty(this, "userOptions", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: {}
                }), Object.defineProperty(this, "userPlugins", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: {}
                }), Object.defineProperty(this, "state", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: N.Init
                }), Object.defineProperty(this, "page", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: 0
                }), Object.defineProperty(this, "prevPage", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: null
                }), Object.defineProperty(this, "container", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: void 0
                }), Object.defineProperty(this, "viewport", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: null
                }), Object.defineProperty(this, "track", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: null
                }), Object.defineProperty(this, "slides", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: []
                }), Object.defineProperty(this, "pages", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: []
                }), Object.defineProperty(this, "panzoom", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: null
                }), Object.defineProperty(this, "inTransition", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: new Set
                }), Object.defineProperty(this, "contentDim", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: 0
                }), Object.defineProperty(this, "viewportDim", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: 0
                }), "string" == typeof e && (e = document.querySelector(e)), !e || !S(e)) throw new Error("No Element found");
            this.container = e, this.slideNext = R(this.slideNext.bind(this), 150), this.slidePrev = R(this.slidePrev.bind(this), 150), this.userOptions = t, this.userPlugins = i, queueMicrotask((() => {
                this.processOptions()
            }))
        }
        processOptions() {
            var e, t;
            const i = h({}, K.defaults, this.userOptions);
            let s = "";
            const n = i.breakpoints;
            if (n && p(n))
                for (const [e, t] of Object.entries(n)) window.matchMedia(e).matches && p(t) && (s += e, h(i, t));
            s === this.bp && this.state !== N.Init || (this.bp = s, this.state === N.Ready && (i.initialSlide = (null === (t = null === (e = this.pages[this.page]) || void 0 === e ? void 0 : e.slides[0]) || void 0 === t ? void 0 : t.index) || 0), this.state !== N.Init && this.destroy(), super.setOptions(i), !1 === this.option("enabled") ? this.attachEvents() : setTimeout((() => {
                this.init()
            }), 0))
        }
        init() {
            this.state = N.Init, this.emit("init"), this.attachPlugins(Object.assign(Object.assign({}, K.Plugins), this.userPlugins)), this.emit("attachPlugins"), this.initLayout(), this.initSlides(), this.updateMetrics(), this.setInitialPosition(), this.initPanzoom(), this.attachEvents(), this.state = N.Ready, this.emit("ready")
        }
        initLayout() {
            const {
                container: e
            } = this, t = this.option("classes");
            E(e, this.cn("container")), a(e, t.isLTR, !this.isRTL), a(e, t.isRTL, this.isRTL), a(e, t.isVertical, !this.isHorizontal), a(e, t.isHorizontal, this.isHorizontal);
            let i = this.option("viewport") || e.querySelector(`.${t.viewport}`);
            i || (i = document.createElement("div"), E(i, t.viewport), i.append(...D(e, `.${t.slide}`)), e.prepend(i)), i.addEventListener("scroll", this.onScroll);
            let s = this.option("track") || e.querySelector(`.${t.track}`);
            s || (s = document.createElement("div"), E(s, t.track), s.append(...Array.from(i.childNodes))), s.setAttribute("aria-live", "polite"), i.contains(s) || i.prepend(s), this.viewport = i, this.track = s, this.emit("initLayout")
        }
        initSlides() {
            const {
                track: e
            } = this;
            if (!e) return;
            const t = [...this.slides],
                i = [];
            [...D(e, `.${this.cn(Z)}`)].forEach((e => {
                if (S(e)) {
                    const t = F({
                        el: e,
                        isDom: !0,
                        index: this.slides.length
                    });
                    i.push(t)
                }
            }));
            for (let e of [...this.option("slides", []) || [], ...t]) i.push(F(e));
            this.slides = i;
            for (let e = 0; e < this.slides.length; e++) this.slides[e].index = e;
            for (const e of i) this.emit("beforeInitSlide", e, e.index), this.emit("initSlide", e, e.index);
            this.emit("initSlides")
        }
        setInitialPage() {
            const e = this.option("initialSlide");
            this.page = "number" == typeof e ? this.getPageForSlide(e) : parseInt(this.option("initialPage", 0) + "", 10) || 0
        }
        setInitialPosition() {
            const {
                track: e,
                pages: t,
                isHorizontal: i
            } = this;
            if (!e || !t.length) return;
            let s = this.page;
            t[s] || (this.page = s = 0);
            const n = (t[s].pos || 0) * (this.isRTL && i ? 1 : -1),
                o = i ? `${n}px` : "0",
                a = i ? "0" : `${n}px`;
            e.style.transform = `translate3d(${o}, ${a}, 0) scale(1)`, this.option("adaptiveHeight") && this.setViewportHeight()
        }
        initPanzoom() {
            this.panzoom && (this.panzoom.destroy(), this.panzoom = null);
            const e = this.option("Panzoom") || {};
            this.panzoom = new I(this.viewport, h({}, {
                content: this.track,
                zoom: !1,
                panOnlyZoomed: !1,
                lockAxis: this.isHorizontal ? "x" : "y",
                infinite: this.isInfinite,
                click: !1,
                dblClick: !1,
                touch: e => !(this.pages.length < 2 && !e.options.infinite),
                bounds: () => this.getBounds(),
                maxVelocity: e => Math.abs(e.target[this.axis] - e.current[this.axis]) < 2 * this.viewportDim ? 100 : 0
            }, e)), this.panzoom.on("*", ((e, t, ...i) => {
                this.emit(`Panzoom.${t}`, e, ...i)
            })), this.panzoom.on("decel", this.onDecel), this.panzoom.on("refresh", this.onRefresh), this.panzoom.on("beforeTransform", this.onBeforeTransform), this.panzoom.on("endAnimation", this.onEndAnimation)
        }
        attachEvents() {
            const e = this.container;
            e && (e.addEventListener("click", this.onClick, {
                passive: !1,
                capture: !1
            }), e.addEventListener("slideTo", this.onSlideTo)), window.addEventListener("resize", this.onResize)
        }
        createPages() {
            let e = [];
            const {
                contentDim: t,
                viewportDim: i
            } = this;
            let s = this.option("slidesPerPage");
            s = ("auto" === s || t <= i) && !1 !== this.option("fill") ? 1 / 0 : parseFloat(s + "");
            let n = 0,
                o = 0,
                a = 0;
            for (const t of this.slides)(!e.length || o + t.dim - i > .05 || a >= s) && (e.push(H()), n = e.length - 1, o = 0, a = 0), e[n].slides.push(t), o += t.dim + t.gap, a++;
            return e
        }
        processPages() {
            const e = this.pages,
                {
                    contentDim: i,
                    viewportDim: s,
                    isInfinite: n
                } = this,
                o = this.option("center"),
                a = this.option("fill"),
                r = a && o && i > s && !n;
            if (e.forEach(((e, t) => {
                    var n;
                    e.index = t, e.pos = (null === (n = e.slides[0]) || void 0 === n ? void 0 : n.pos) || 0, e.dim = 0;
                    for (const [t, i] of e.slides.entries()) e.dim += i.dim, t < e.slides.length - 1 && (e.dim += i.gap);
                    r && e.pos + .5 * e.dim < .5 * s ? e.pos = 0 : r && e.pos + .5 * e.dim >= i - .5 * s ? e.pos = i - s : o && (e.pos += -.5 * (s - e.dim))
                })), e.forEach((e => {
                    a && !n && i > s && (e.pos = Math.max(e.pos, 0), e.pos = Math.min(e.pos, i - s)), e.pos = t(e.pos, 1e3), e.dim = t(e.dim, 1e3), Math.abs(e.pos) <= .1 && (e.pos = 0)
                })), n) return e;
            const l = [];
            let d;
            return e.forEach((e => {
                const t = Object.assign({}, e);
                d && t.pos === d.pos ? (d.dim += t.dim, d.slides = [...d.slides, ...t.slides]) : (t.index = l.length, d = t, l.push(t))
            })), l
        }
        getPageFromIndex(e = 0) {
            const t = this.pages.length;
            let i;
            return e = parseInt((e || 0).toString()) || 0, i = this.isInfinite ? (e % t + t) % t : Math.max(Math.min(e, t - 1), 0), i
        }
        getSlideMetrics(e) {
            var i, s;
            const n = this.isHorizontal ? "width" : "height";
            let o = 0,
                a = 0,
                r = e.el;
            const l = !(!r || r.parentNode);
            if (r ? o = parseFloat(r.dataset[n] || "") || 0 : (r = document.createElement("div"), r.style.visibility = "hidden", (this.track || document.body).prepend(r)), E(r, this.cn(Z) + " " + e.class + " " + e.customClass), o) r.style[n] = `${o}px`, r.style["width" === n ? "height" : "width"] = "";
            else {
                l && (this.track || document.body).prepend(r), o = r.getBoundingClientRect()[n] * Math.max(1, (null === (i = window.visualViewport) || void 0 === i ? void 0 : i.scale) || 1);
                let e = r[this.isHorizontal ? "offsetWidth" : "offsetHeight"];
                e - 1 > o && (o = e)
            }
            const d = getComputedStyle(r);
            return "content-box" === d.boxSizing && (this.isHorizontal ? (o += parseFloat(d.paddingLeft) || 0, o += parseFloat(d.paddingRight) || 0) : (o += parseFloat(d.paddingTop) || 0, o += parseFloat(d.paddingBottom) || 0)), a = parseFloat(d[this.isHorizontal ? "marginRight" : "marginBottom"]) || 0, l ? null === (s = r.parentElement) || void 0 === s || s.removeChild(r) : e.el || r.remove(), {
                dim: t(o, 1e3),
                gap: t(a, 1e3)
            }
        }
        getBounds() {
            const {
                isInfinite: e,
                isRTL: t,
                isHorizontal: i,
                pages: s
            } = this;
            let n = {
                min: 0,
                max: 0
            };
            if (e) n = {
                min: -1 / 0,
                max: 1 / 0
            };
            else if (s.length) {
                const e = s[0].pos,
                    o = s[s.length - 1].pos;
                n = t && i ? {
                    min: e,
                    max: o
                } : {
                    min: -1 * o,
                    max: -1 * e
                }
            }
            return {
                x: i ? n : {
                    min: 0,
                    max: 0
                },
                y: i ? {
                    min: 0,
                    max: 0
                } : n
            }
        }
        repositionSlides() {
            let e, {
                    isHorizontal: i,
                    isRTL: s,
                    isInfinite: n,
                    viewport: o,
                    viewportDim: a,
                    contentDim: r,
                    page: l,
                    pages: d,
                    slides: c,
                    panzoom: u
                } = this,
                p = 0,
                h = 0,
                f = 0,
                m = 0;
            u ? m = -1 * u.current[this.axis] : d[l] && (m = d[l].pos || 0), e = i ? s ? "right" : "left" : "top", s && i && (m *= -1);
            for (const i of c) {
                const s = i.el;
                s ? ("top" === e ? (s.style.right = "", s.style.left = "") : s.style.top = "", i.index !== p ? s.style[e] = 0 === h ? "" : `${t(h,1e3)}px` : s.style[e] = "", f += i.dim + i.gap, p++) : h += i.dim + i.gap
            }
            if (n && f && o) {
                let s = getComputedStyle(o),
                    n = "padding",
                    l = i ? "Right" : "Bottom",
                    d = parseFloat(s[n + (i ? "Left" : "Top")]);
                m -= d, a += d, a += parseFloat(s[n + l]);
                for (const i of c) i.el && (t(i.pos) < t(a) && t(i.pos + i.dim + i.gap) < t(m) && t(m) > t(r - a) && (i.el.style[e] = `${t(h+f,1e3)}px`), t(i.pos + i.gap) >= t(r - a) && t(i.pos) > t(m + a) && t(m) < t(a) && (i.el.style[e] = `-${t(f,1e3)}px`))
            }
            let g, v, b = [...this.inTransition];
            if (b.length > 1 && (g = d[b[0]], v = d[b[1]]), g && v) {
                let i = 0;
                for (const s of c) s.el ? this.inTransition.has(s.index) && g.slides.indexOf(s) < 0 && (s.el.style[e] = `${t(i+(g.pos-v.pos),1e3)}px`) : i += s.dim + s.gap
            }
        }
        createSlideEl(e) {
            const {
                track: t,
                slides: i
            } = this;
            if (!t || !e) return;
            if (e.el && e.el.parentNode) return;
            const s = e.el || document.createElement("div");
            E(s, this.cn(Z)), E(s, e.class), E(s, e.customClass);
            const n = e.html;
            n && (n instanceof HTMLElement ? s.appendChild(n) : s.innerHTML = e.html + "");
            const o = [];
            i.forEach(((e, t) => {
                e.el && o.push(t)
            }));
            const a = e.index;
            let r = null;
            o.length && (r = i[o.reduce(((e, t) => Math.abs(t - a) < Math.abs(e - a) ? t : e))]);
            const l = r && r.el && r.el.parentNode ? r.index < e.index ? r.el.nextSibling : r.el : null;
            t.insertBefore(s, t.contains(l) ? l : null), e.el = s, this.emit("createSlide", e)
        }
        removeSlideEl(e, t = !1) {
            const i = null == e ? void 0 : e.el;
            if (!i || !i.parentNode) return;
            const s = this.cn(V);
            if (i.classList.contains(s) && (C(i, s), this.emit("unselectSlide", e)), e.isDom && !t) return i.removeAttribute("aria-hidden"), i.removeAttribute("data-index"), void(i.style.left = "");
            this.emit("removeSlide", e);
            const n = new CustomEvent(U);
            i.dispatchEvent(n), e.el && (e.el.remove(), e.el = null)
        }
        transitionTo(e = 0, t = this.option("transition")) {
            var i, s, n, o;
            if (!t) return !1;
            const a = this.page,
                {
                    pages: r,
                    panzoom: l
                } = this;
            e = parseInt((e || 0).toString()) || 0;
            const d = this.getPageFromIndex(e);
            if (!l || !r[d] || r.length < 2 || Math.abs(((null === (s = null === (i = r[a]) || void 0 === i ? void 0 : i.slides[0]) || void 0 === s ? void 0 : s.dim) || 0) - this.viewportDim) > 1) return !1;
            let c = e > a ? 1 : -1;
            this.isInfinite && (0 === a && e === r.length - 1 && (c = -1), a === r.length - 1 && 0 === e && (c = 1));
            const u = r[d].pos * (this.isRTL ? 1 : -1);
            if (a === d && Math.abs(u - l.target[this.axis]) < 1) return !1;
            this.clearTransitions();
            const p = l.isResting;
            E(this.container, this.cn("inTransition"));
            const h = (null === (n = r[a]) || void 0 === n ? void 0 : n.slides[0]) || null,
                f = (null === (o = r[d]) || void 0 === o ? void 0 : o.slides[0]) || null;
            this.inTransition.add(f.index), this.createSlideEl(f);
            let m = h.el,
                g = f.el;
            p || t === Z || (t = "fadeFast", m = null);
            const v = this.isRTL ? "next" : "prev",
                b = this.isRTL ? "prev" : "next";
            return m && (this.inTransition.add(h.index), h.transition = t, m.addEventListener(U, this.onAnimationEnd), m.classList.add(`f-${t}Out`, `to-${c>0?b:v}`)), g && (f.transition = t, g.addEventListener(U, this.onAnimationEnd), g.classList.add(`f-${t}In`, `from-${c>0?v:b}`)), l.current[this.axis] = u, l.target[this.axis] = u, l.requestTick(), this.onChange(d), !0
        }
        manageSlideVisiblity() {
            const e = new Set,
                t = new Set,
                i = this.getVisibleSlides(parseFloat(this.option("preload", 0) + "") || 0);
            for (const s of this.slides) i.has(s) ? e.add(s) : t.add(s);
            for (const t of this.inTransition) e.add(this.slides[t]);
            for (const t of e) this.createSlideEl(t), this.lazyLoadSlide(t);
            for (const i of t) e.has(i) || this.removeSlideEl(i);
            this.markSelectedSlides(), this.repositionSlides()
        }
        markSelectedSlides() {
            if (!this.pages[this.page] || !this.pages[this.page].slides) return;
            const e = "aria-hidden";
            let t = this.cn(V);
            if (t)
                for (const i of this.slides) {
                    const s = i.el;
                    s && (s.dataset.index = `${i.index}`, s.classList.contains("f-thumbs__slide") ? this.getVisibleSlides(0).has(i) ? s.removeAttribute(e) : s.setAttribute(e, "true") : this.pages[this.page].slides.includes(i) ? (s.classList.contains(t) || (E(s, t), this.emit("selectSlide", i)), s.removeAttribute(e)) : (s.classList.contains(t) && (C(s, t), this.emit("unselectSlide", i)), s.setAttribute(e, "true")))
                }
        }
        flipInfiniteTrack() {
            const {
                axis: e,
                isHorizontal: t,
                isInfinite: i,
                isRTL: s,
                viewportDim: n,
                contentDim: o
            } = this, a = this.panzoom;
            if (!a || !i) return;
            let r = a.current[e],
                l = a.target[e] - r,
                d = 0,
                c = .5 * n;
            s && t ? (r < -c && (d = -1, r += o), r > o - c && (d = 1, r -= o)) : (r > c && (d = 1, r -= o), r < -o + c && (d = -1, r += o)), d && (a.current[e] = r, a.target[e] = r + l)
        }
        lazyLoadImg(e, t) {
            const i = this,
                s = "f-fadeIn",
                o = "is-preloading";
            let a = !1,
                r = null;
            const l = () => {
                a || (a = !0, r && (r.remove(), r = null), C(t, o), t.complete && (E(t, s), setTimeout((() => {
                    C(t, s)
                }), 350)), this.option("adaptiveHeight") && e.el && this.pages[this.page].slides.indexOf(e) > -1 && (i.updateMetrics(), i.setViewportHeight()), this.emit("load", e))
            };
            E(t, o), t.src = t.dataset.lazySrcset || t.dataset.lazySrc || "", delete t.dataset.lazySrc, delete t.dataset.lazySrcset, t.addEventListener("error", (() => {
                l()
            })), t.addEventListener("load", (() => {
                l()
            })), setTimeout((() => {
                const i = t.parentNode;
                i && e.el && (t.complete ? l() : a || (r = n(T), i.insertBefore(r, t)))
            }), 300)
        }
        lazyLoadSlide(e) {
            const t = e && e.el;
            if (!t) return;
            const i = new Set;
            let s = Array.from(t.querySelectorAll("[data-lazy-src],[data-lazy-srcset]"));
            t.dataset.lazySrc && s.push(t), s.map((e => {
                e instanceof HTMLImageElement ? i.add(e) : e instanceof HTMLElement && e.dataset.lazySrc && (e.style.backgroundImage = `url('${e.dataset.lazySrc}')`, delete e.dataset.lazySrc)
            }));
            for (const t of i) this.lazyLoadImg(e, t)
        }
        onAnimationEnd(e) {
            var t;
            const i = e.target,
                s = i ? parseInt(i.dataset.index || "", 10) || 0 : -1,
                n = this.slides[s],
                o = e.animationName;
            if (!i || !n || !o) return;
            const a = !!this.inTransition.has(s) && n.transition;
            a && o.substring(0, a.length + 2) === `f-${a}` && this.inTransition.delete(s), this.inTransition.size || this.clearTransitions(), s === this.page && (null === (t = this.panzoom) || void 0 === t ? void 0 : t.isResting) && this.emit("settle")
        }
        onDecel(e, t = 0, i = 0, s = 0, n = 0) {
            if (this.option("dragFree")) return void this.setPageFromPosition();
            const {
                isRTL: o,
                isHorizontal: a,
                axis: r,
                pages: l
            } = this, d = l.length, c = Math.abs(Math.atan2(i, t) / (Math.PI / 180));
            let u = 0;
            if (u = c > 45 && c < 135 ? a ? 0 : i : a ? t : 0, !d) return;
            let p = this.page,
                h = o && a ? 1 : -1;
            const f = e.current[r] * h;
            let {
                pageIndex: m
            } = this.getPageFromPosition(f);
            Math.abs(u) > 5 ? (l[p].dim < document.documentElement["client" + (this.isHorizontal ? "Width" : "Height")] - 1 && (p = m), p = o && a ? u < 0 ? p - 1 : p + 1 : u < 0 ? p + 1 : p - 1) : p = 0 === s && 0 === n ? p : m, this.slideTo(p, {
                transition: !1,
                friction: e.option("decelFriction")
            })
        }
        onClick(e) {
            const t = e.target,
                i = t && S(t) ? t.dataset : null;
            let s, n;
            i && (void 0 !== i.carouselPage ? (n = "slideTo", s = i.carouselPage) : void 0 !== i.carouselNext ? n = "slideNext" : void 0 !== i.carouselPrev && (n = "slidePrev")), n ? (e.preventDefault(), e.stopPropagation(), t && !t.hasAttribute("disabled") && this[n](s)) : this.emit("click", e)
        }
        onSlideTo(e) {
            const t = e.detail || 0;
            this.slideTo(this.getPageForSlide(t), {
                friction: 0
            })
        }
        onChange(e, t = 0) {
            const i = this.page;
            this.prevPage = i, this.page = e, this.option("adaptiveHeight") && this.setViewportHeight(), e !== i && (this.markSelectedSlides(), this.emit("change", e, i, t))
        }
        onRefresh() {
            let e = this.contentDim,
                t = this.viewportDim;
            this.updateMetrics(), this.contentDim === e && this.viewportDim === t || this.slideTo(this.page, {
                friction: 0,
                transition: !1
            })
        }
        onScroll() {
            var e;
            null === (e = this.viewport) || void 0 === e || e.scroll(0, 0)
        }
        onResize() {
            this.option("breakpoints") && this.processOptions()
        }
        onBeforeTransform(e) {
            this.lp !== e.current[this.axis] && (this.flipInfiniteTrack(), this.manageSlideVisiblity()), this.lp = e.current.e
        }
        onEndAnimation() {
            this.inTransition.size || this.emit("settle")
        }
        reInit(e = null, t = null) {
            this.destroy(), this.state = N.Init, this.prevPage = null, this.userOptions = e || this.userOptions, this.userPlugins = t || this.userPlugins, this.processOptions()
        }
        slideTo(e = 0, {
            friction: t = this.option("friction"),
            transition: i = this.option("transition")
        } = {}) {
            if (this.state === N.Destroy) return;
            e = parseInt((e || 0).toString()) || 0;
            const s = this.getPageFromIndex(e),
                {
                    axis: n,
                    isHorizontal: o,
                    isRTL: a,
                    pages: r,
                    panzoom: l
                } = this,
                d = r.length,
                c = a && o ? 1 : -1;
            if (!l || !d) return;
            if (this.page !== s) {
                const t = new Event("beforeChange", {
                    bubbles: !0,
                    cancelable: !0
                });
                if (this.emit("beforeChange", t, e), t.defaultPrevented) return
            }
            if (this.transitionTo(e, i)) return;
            let u = r[s].pos;
            if (this.isInfinite) {
                const t = this.contentDim,
                    i = l.target[n] * c;
                2 === d ? u += t * Math.floor(parseFloat(e + "") / 2) : u = [u, u - t, u + t].reduce((function(e, t) {
                    return Math.abs(t - i) < Math.abs(e - i) ? t : e
                }))
            }
            u *= c, Math.abs(l.target[n] - u) < 1 || (l.panTo({
                x: o ? u : 0,
                y: o ? 0 : u,
                friction: t
            }), this.onChange(s))
        }
        slideToClosest(e) {
            if (this.panzoom) {
                const {
                    pageIndex: t
                } = this.getPageFromPosition();
                this.slideTo(t, e)
            }
        }
        slideNext() {
            this.slideTo(this.page + 1)
        }
        slidePrev() {
            this.slideTo(this.page - 1)
        }
        clearTransitions() {
            this.inTransition.clear(), C(this.container, this.cn("inTransition"));
            const e = ["to-prev", "to-next", "from-prev", "from-next"];
            for (const t of this.slides) {
                const i = t.el;
                if (i) {
                    i.removeEventListener(U, this.onAnimationEnd), i.classList.remove(...e);
                    const s = t.transition;
                    s && i.classList.remove(`f-${s}Out`, `f-${s}In`)
                }
            }
            this.manageSlideVisiblity()
        }
        addSlide(e, t) {
            var i, s, n, o;
            const a = this.panzoom,
                r = (null === (i = this.pages[this.page]) || void 0 === i ? void 0 : i.pos) || 0,
                l = (null === (s = this.pages[this.page]) || void 0 === s ? void 0 : s.dim) || 0,
                d = this.contentDim < this.viewportDim;
            let c = Array.isArray(t) ? t : [t];
            const u = [];
            for (const e of c) u.push(F(e));
            this.slides.splice(e, 0, ...u);
            for (let e = 0; e < this.slides.length; e++) this.slides[e].index = e;
            for (const e of u) this.emit("beforeInitSlide", e, e.index);
            if (this.page >= e && (this.page += u.length), this.updateMetrics(), a) {
                const t = (null === (n = this.pages[this.page]) || void 0 === n ? void 0 : n.pos) || 0,
                    i = (null === (o = this.pages[this.page]) || void 0 === o ? void 0 : o.dim) || 0,
                    s = this.pages.length || 1,
                    c = this.isRTL ? l - i : i - l,
                    u = this.isRTL ? r - t : t - r;
                d && 1 === s ? (e <= this.page && (a.current[this.axis] -= c, a.target[this.axis] -= c), a.panTo({
                    [this.isHorizontal ? "x" : "y"]: -1 * t
                })) : u && e <= this.page && (a.target[this.axis] -= u, a.current[this.axis] -= u, a.requestTick())
            }
            for (const e of u) this.emit("initSlide", e, e.index)
        }
        prependSlide(e) {
            this.addSlide(0, e)
        }
        appendSlide(e) {
            this.addSlide(this.slides.length, e)
        }
        removeSlide(e) {
            const t = this.slides.length;
            e = (e % t + t) % t;
            const i = this.slides[e];
            if (i) {
                this.removeSlideEl(i, !0), this.slides.splice(e, 1);
                for (let e = 0; e < this.slides.length; e++) this.slides[e].index = e;
                this.updateMetrics(), this.slideTo(this.page, {
                    friction: 0,
                    transition: !1
                }), this.emit("destroySlide", i)
            }
        }
        updateMetrics() {
            const {
                panzoom: e,
                viewport: i,
                track: s,
                slides: n,
                isHorizontal: o,
                isInfinite: a
            } = this;
            if (!s) return;
            const r = o ? "width" : "height",
                l = o ? "offsetWidth" : "offsetHeight";
            if (i) {
                let e = Math.max(i[l], t(i.getBoundingClientRect()[r], 1e3)),
                    s = getComputedStyle(i),
                    n = "padding",
                    a = o ? "Right" : "Bottom";
                e -= parseFloat(s[n + (o ? "Left" : "Top")]) + parseFloat(s[n + a]), this.viewportDim = e
            }
            let d, c = 0;
            for (const [e, i] of n.entries()) {
                let s = 0,
                    o = 0;
                !i.el && d ? (s = d.dim, o = d.gap) : (({
                    dim: s,
                    gap: o
                } = this.getSlideMetrics(i)), d = i), s = t(s, 1e3), o = t(o, 1e3), i.dim = s, i.gap = o, i.pos = c, c += s, (a || e < n.length - 1) && (c += o)
            }
            c = t(c, 1e3), this.contentDim = c, e && (e.contentRect[r] = c, e.contentRect[o ? "fullWidth" : "fullHeight"] = c), this.pages = this.createPages(), this.pages = this.processPages(), this.state === N.Init && this.setInitialPage(), this.page = Math.max(0, Math.min(this.page, this.pages.length - 1)), this.manageSlideVisiblity(), this.emit("refresh")
        }
        getProgress(e, i = !1, s = !1) {
            void 0 === e && (e = this.page);
            const n = this,
                o = n.panzoom,
                a = n.contentDim,
                r = n.pages[e] || 0;
            if (!r || !o) return e > this.page ? -1 : 1;
            let l = -1 * o.current.e,
                d = t((l - r.pos) / (1 * r.dim), 1e3),
                c = d,
                u = d;
            this.isInfinite && !0 !== s && (c = t((l - r.pos + a) / (1 * r.dim), 1e3), u = t((l - r.pos - a) / (1 * r.dim), 1e3));
            let p = [d, c, u].reduce((function(e, t) {
                return Math.abs(t) < Math.abs(e) ? t : e
            }));
            return i ? p : p > 1 ? 1 : p < -1 ? -1 : p
        }
        setViewportHeight() {
            const {
                page: e,
                pages: t,
                viewport: i,
                isHorizontal: s
            } = this;
            if (!i || !t[e]) return;
            let n = 0;
            s && this.track && (this.track.style.height = "auto", t[e].slides.forEach((e => {
                e.el && (n = Math.max(n, e.el.offsetHeight))
            }))), i.style.height = n ? `${n}px` : ""
        }
        getPageForSlide(e) {
            for (const t of this.pages)
                for (const i of t.slides)
                    if (i.index === e) return t.index;
            return -1
        }
        getVisibleSlides(e = 0) {
            var t;
            const i = new Set;
            let {
                panzoom: s,
                contentDim: n,
                viewportDim: o,
                pages: a,
                page: r
            } = this;
            if (o) {
                n = n + (null === (t = this.slides[this.slides.length - 1]) || void 0 === t ? void 0 : t.gap) || 0;
                let l = 0;
                l = s && s.state !== v.Init && s.state !== v.Destroy ? -1 * s.current[this.axis] : a[r] && a[r].pos || 0, this.isInfinite && (l -= Math.floor(l / n) * n), this.isRTL && this.isHorizontal && (l *= -1);
                const d = l - o * e,
                    c = l + o * (e + 1),
                    u = this.isInfinite ? [-1, 0, 1] : [0];
                for (const e of this.slides)
                    for (const t of u) {
                        const s = e.pos + t * n,
                            o = s + e.dim + e.gap;
                        s < c && o > d && i.add(e)
                    }
            }
            return i
        }
        getPageFromPosition(e) {
            const {
                viewportDim: t,
                contentDim: i,
                slides: s,
                pages: n,
                panzoom: o
            } = this, a = n.length, r = s.length, l = s[0], d = s[r - 1], c = this.option("center");
            let u = 0,
                p = 0,
                h = 0,
                f = void 0 === e ? -1 * ((null == o ? void 0 : o.target[this.axis]) || 0) : e;
            c && (f += .5 * t), this.isInfinite ? (f < l.pos - .5 * d.gap && (f -= i, h = -1), f > d.pos + d.dim + .5 * d.gap && (f -= i, h = 1)) : f = Math.max(l.pos || 0, Math.min(f, d.pos));
            let m = d,
                g = s.find((e => {
                    const t = e.pos - .5 * m.gap,
                        i = e.pos + e.dim + .5 * e.gap;
                    return m = e, f >= t && f < i
                }));
            return g || (g = d), p = this.getPageForSlide(g.index), u = p + h * a, {
                page: u,
                pageIndex: p
            }
        }
        setPageFromPosition() {
            const {
                pageIndex: e
            } = this.getPageFromPosition();
            this.onChange(e)
        }
        destroy() {
            if ([N.Destroy].includes(this.state)) return;
            this.state = N.Destroy;
            const {
                container: e,
                viewport: t,
                track: i,
                slides: s,
                panzoom: n
            } = this, o = this.option("classes");
            e.removeEventListener("click", this.onClick, {
                passive: !1,
                capture: !1
            }), e.removeEventListener("slideTo", this.onSlideTo), window.removeEventListener("resize", this.onResize), n && (n.destroy(), this.panzoom = null), s && s.forEach((e => {
                this.removeSlideEl(e)
            })), this.detachPlugins(), t && (t.removeEventListener("scroll", this.onScroll), t.offsetParent && i && i.offsetParent && t.replaceWith(...i.childNodes));
            for (const [t, i] of Object.entries(o)) "container" !== t && i && e.classList.remove(i);
            this.track = null, this.viewport = null, this.page = 0, this.slides = [];
            const a = this.events.get("ready");
            this.events = new Map, a && this.events.set("ready", a)
        }
    }
    Object.defineProperty(K, "Panzoom", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: I
    }), Object.defineProperty(K, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {
            viewport: null,
            track: null,
            enabled: !0,
            slides: [],
            axis: "x",
            transition: "fade",
            preload: 1,
            slidesPerPage: "auto",
            initialPage: 0,
            friction: .12,
            Panzoom: {
                decelFriction: .12
            },
            center: !0,
            infinite: !0,
            fill: !0,
            dragFree: !1,
            adaptiveHeight: !1,
            direction: "ltr",
            classes: {
                container: "f-carousel",
                viewport: "f-carousel__viewport",
                track: "f-carousel__track",
                slide: "f-carousel__slide",
                isLTR: "is-ltr",
                isRTL: "is-rtl",
                isHorizontal: "is-horizontal",
                isVertical: "is-vertical",
                inTransition: "in-transition",
                isSelected: "is-selected"
            },
            l10n: {
                NEXT: "Next slide",
                PREV: "Previous slide",
                GOTO: "Go to slide #%d"
            }
        }
    }), Object.defineProperty(K, "Plugins", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: G
    });
    const J = function(e) {
            if (!S(e)) return 0;
            const t = window.scrollY,
                i = window.innerHeight,
                s = t + i,
                n = e.getBoundingClientRect(),
                o = n.y + t,
                a = n.height,
                r = o + a;
            if (t > r || s < o) return 0;
            if (t < o && s > r) return 100;
            if (o < t && r > s) return 100;
            let l = a;
            o < t && (l -= t - o), r > s && (l -= r - s);
            const d = l / i * 100;
            return Math.round(d)
        },
        Q = !("undefined" == typeof window || !window.document || !window.document.createElement);
    let ee;
    const te = ["a[href]", "area[href]", 'input:not([disabled]):not([type="hidden"]):not([aria-hidden])', "select:not([disabled]):not([aria-hidden])", "textarea:not([disabled]):not([aria-hidden])", "button:not([disabled]):not([aria-hidden]):not(.fancybox-focus-guard)", "iframe", "object", "embed", "video", "audio", "[contenteditable]", '[tabindex]:not([tabindex^="-"]):not([disabled]):not([aria-hidden])'].join(","),
        ie = e => {
            if (e && Q) {
                void 0 === ee && document.createElement("div").focus({
                    get preventScroll() {
                        return ee = !0, !1
                    }
                });
                try {
                    if (ee) e.focus({
                        preventScroll: !0
                    });
                    else {
                        const t = window.scrollY || document.body.scrollTop,
                            i = window.scrollX || document.body.scrollLeft;
                        e.focus(), document.body.scrollTo({
                            top: t,
                            left: i,
                            behavior: "auto"
                        })
                    }
                } catch (e) {}
            }
        },
        se = () => {
            const e = document;
            let t, i = "",
                s = "",
                n = "";
            return e.fullscreenEnabled ? (i = "requestFullscreen", s = "exitFullscreen", n = "fullscreenElement") : e.webkitFullscreenEnabled && (i = "webkitRequestFullscreen", s = "webkitExitFullscreen", n = "webkitFullscreenElement"), i && (t = {
                request: function(t = e.documentElement) {
                    return "webkitRequestFullscreen" === i ? t[i](Element.ALLOW_KEYBOARD_INPUT) : t[i]()
                },
                exit: function() {
                    return e[n] && e[s]()
                },
                isFullscreen: function() {
                    return e[n]
                }
            }), t
        },
        ne = {
            animated: !0,
            autoFocus: !0,
            backdropClick: "close",
            Carousel: {
                classes: {
                    container: "fancybox__carousel",
                    viewport: "fancybox__viewport",
                    track: "fancybox__track",
                    slide: "fancybox__slide"
                }
            },
            closeButton: "auto",
            closeExisting: !1,
            commonCaption: !1,
            compact: () => window.matchMedia("(max-width: 578px), (max-height: 578px)").matches,
            contentClick: "toggleZoom",
            contentDblClick: !1,
            defaultType: "image",
            defaultDisplay: "flex",
            dragToClose: !0,
            Fullscreen: {
                autoStart: !1
            },
            groupAll: !1,
            groupAttr: "data-fancybox",
            hideClass: "f-fadeOut",
            hideScrollbar: !0,
            idle: 3500,
            keyboard: {
                Escape: "close",
                Delete: "close",
                Backspace: "close",
                PageUp: "next",
                PageDown: "prev",
                ArrowUp: "prev",
                ArrowDown: "next",
                ArrowRight: "next",
                ArrowLeft: "prev"
            },
            l10n: Object.assign(Object.assign({}, y), {
                CLOSE: "Close",
                NEXT: "Next",
                PREV: "Previous",
                MODAL: "You can close this modal content with the ESC key",
                ERROR: "Something Went Wrong, Please Try Again Later",
                IMAGE_ERROR: "Image Not Found",
                ELEMENT_NOT_FOUND: "HTML Element Not Found",
                AJAX_NOT_FOUND: "Error Loading AJAX : Not Found",
                AJAX_FORBIDDEN: "Error Loading AJAX : Forbidden",
                IFRAME_ERROR: "Error Loading Page",
                TOGGLE_ZOOM: "Toggle zoom level",
                TOGGLE_THUMBS: "Toggle thumbnails",
                TOGGLE_SLIDESHOW: "Toggle slideshow",
                TOGGLE_FULLSCREEN: "Toggle full-screen mode",
                DOWNLOAD: "Download"
            }),
            parentEl: null,
            placeFocusBack: !0,
            showClass: "f-zoomInUp",
            startIndex: 0,
            tpl: {
                closeButton: '<button data-fancybox-close class="f-button is-close-btn" title="{{CLOSE}}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" tabindex="-1"><path d="M20 20L4 4m16 0L4 20"/></svg></button>',
                main: '<div class="fancybox__container" role="dialog" aria-modal="true" aria-label="{{MODAL}}" tabindex="-1">\n    <div class="fancybox__backdrop"></div>\n    <div class="fancybox__carousel"></div>\n    <div class="fancybox__footer"></div>\n  </div>'
            },
            trapFocus: !0,
            wheel: "zoom"
        };
    var oe, ae;
    ! function(e) {
        e[e.Init = 0] = "Init", e[e.Ready = 1] = "Ready", e[e.Closing = 2] = "Closing", e[e.CustomClosing = 3] = "CustomClosing", e[e.Destroy = 4] = "Destroy"
    }(oe || (oe = {})),
    function(e) {
        e[e.Loading = 0] = "Loading", e[e.Opening = 1] = "Opening", e[e.Ready = 2] = "Ready", e[e.Closing = 3] = "Closing"
    }(ae || (ae = {}));
    let re = "",
        le = !1,
        de = !1,
        ce = null;
    const ue = () => {
            let e = "",
                t = "";
            const i = Ct.getInstance();
            if (i) {
                const s = i.carousel,
                    n = i.getSlide();
                if (s && n) {
                    let o = n.slug || void 0,
                        a = n.triggerEl || void 0;
                    t = o || i.option("slug") || "", !t && a && a.dataset && (t = a.dataset.fancybox || ""), t && "true" !== t && (e = "#" + t + (!o && s.slides.length > 1 ? "-" + (n.index + 1) : ""))
                }
            }
            return {
                hash: e,
                slug: t,
                index: 1
            }
        },
        pe = () => {
            const e = new URL(document.URL).hash,
                t = e.slice(1).split("-"),
                i = t[t.length - 1],
                s = i && /^\+?\d+$/.test(i) && parseInt(t.pop() || "1", 10) || 1;
            return {
                hash: e,
                slug: t.join("-"),
                index: s
            }
        },
        he = () => {
            const {
                slug: e,
                index: t
            } = pe();
            if (!e) return;
            let i = document.querySelector(`[data-slug="${e}"]`);
            if (i && i.dispatchEvent(new CustomEvent("click", {
                    bubbles: !0,
                    cancelable: !0
                })), Ct.getInstance()) return;
            const s = document.querySelectorAll(`[data-fancybox="${e}"]`);
            s.length && (i = s[t - 1], i && i.dispatchEvent(new CustomEvent("click", {
                bubbles: !0,
                cancelable: !0
            })))
        },
        fe = () => {
            if (!1 === Ct.defaults.Hash) return;
            const e = Ct.getInstance();
            if (!1 === (null == e ? void 0 : e.options.Hash)) return;
            const {
                slug: t,
                index: i
            } = pe(), {
                slug: s
            } = ue();
            e && (t === s ? e.jumpTo(i - 1) : (le = !0, e.close())), he()
        },
        me = () => {
            ce && clearTimeout(ce), queueMicrotask((() => {
                fe()
            }))
        },
        ge = () => {
            window.addEventListener("hashchange", me, !1), setTimeout((() => {
                fe()
            }), 500)
        };
    Q && (/complete|interactive|loaded/.test(document.readyState) ? ge() : document.addEventListener("DOMContentLoaded", ge));
    const ve = "is-zooming-in";
    class be extends _ {
        onCreateSlide(e, t, i) {
            const s = this.instance.optionFor(i, "src") || "";
            i.el && "image" === i.type && "string" == typeof s && this.setImage(i, s)
        }
        onRemoveSlide(e, t, i) {
            i.panzoom && i.panzoom.destroy(), i.panzoom = void 0, i.imageEl = void 0
        }
        onChange(e, t, i, s) {
            C(this.instance.container, ve);
            for (const e of t.slides) {
                const t = e.panzoom;
                t && e.index !== i && t.reset(.35)
            }
        }
        onClose() {
            var e;
            const t = this.instance,
                i = t.container,
                s = t.getSlide();
            if (!i || !i.parentElement || !s) return;
            const {
                el: n,
                contentEl: o,
                panzoom: a,
                thumbElSrc: r
            } = s;
            if (!n || !r || !o || !a || a.isContentLoading || a.state === v.Init || a.state === v.Destroy) return;
            a.updateMetrics();
            let l = this.getZoomInfo(s);
            if (!l) return;
            this.instance.state = oe.CustomClosing, i.classList.remove(ve), i.classList.add("is-zooming-out"), o.style.backgroundImage = `url('${r}')`;
            const d = i.getBoundingClientRect();
            1 === ((null === (e = window.visualViewport) || void 0 === e ? void 0 : e.scale) || 1) && Object.assign(i.style, {
                position: "absolute",
                top: `${i.offsetTop+window.scrollY}px`,
                left: `${i.offsetLeft+window.scrollX}px`,
                bottom: "auto",
                right: "auto",
                width: `${d.width}px`,
                height: `${d.height}px`,
                overflow: "hidden"
            });
            const {
                x: c,
                y: u,
                scale: p,
                opacity: h
            } = l;
            if (h) {
                const e = ((e, t, i, s) => {
                    const n = t - e;
                    return t => 1 + ((t - e) / n * -1 || 0)
                })(a.scale, p);
                a.on("afterTransform", (() => {
                    o.style.opacity = e(a.scale) + ""
                }))
            }
            a.on("endAnimation", (() => {
                t.destroy()
            })), a.target.a = p, a.target.b = 0, a.target.c = 0, a.target.d = p, a.panTo({
                x: c,
                y: u,
                scale: p,
                friction: h ? .2 : .33,
                ignoreBounds: !0
            }), a.isResting && t.destroy()
        }
        setImage(e, t) {
            const i = this.instance;
            e.src = t, this.process(e, t).then((t => {
                const {
                    contentEl: s,
                    imageEl: n,
                    thumbElSrc: o,
                    el: a
                } = e;
                if (i.isClosing() || !s || !n) return;
                s.offsetHeight;
                const r = !!i.isOpeningSlide(e) && this.getZoomInfo(e);
                if (this.option("protected") && a) {
                    a.addEventListener("contextmenu", (e => {
                        e.preventDefault()
                    }));
                    const e = document.createElement("div");
                    E(e, "fancybox-protected"), s.appendChild(e)
                }
                if (o && r) {
                    const n = t.contentRect,
                        a = Math.max(n.fullWidth, n.fullHeight);
                    let d = null;
                    !r.opacity && a > 1200 && (d = document.createElement("img"), E(d, "fancybox-ghost"), d.src = o, s.appendChild(d));
                    const c = () => {
                        d && (E(d, "f-fadeFastOut"), setTimeout((() => {
                            d && (d.remove(), d = null)
                        }), 200))
                    };
                    (l = o, new Promise(((e, t) => {
                        const i = new Image;
                        i.onload = e, i.onerror = t, i.src = l
                    }))).then((() => {
                        i.hideLoading(e), e.state = ae.Opening, this.instance.emit("reveal", e), this.zoomIn(e).then((() => {
                            c(), this.instance.done(e)
                        }), (() => {})), d && setTimeout((() => {
                            c()
                        }), a > 2500 ? 800 : 200)
                    }), (() => {
                        i.hideLoading(e), i.revealContent(e)
                    }))
                } else {
                    const s = this.optionFor(e, "initialSize"),
                        n = this.optionFor(e, "zoom"),
                        o = {
                            event: i.prevMouseMoveEvent || i.options.event,
                            friction: n ? .12 : 0
                        };
                    let a = i.optionFor(e, "showClass") || void 0,
                        r = !0;
                    i.isOpeningSlide(e) && ("full" === s ? t.zoomToFull(o) : "cover" === s ? t.zoomToCover(o) : "max" === s ? t.zoomToMax(o) : r = !1, t.stop("current")), r && a && (a = t.isDragging ? "f-fadeIn" : ""), i.hideLoading(e), i.revealContent(e, a)
                }
                var l
            }), (() => {
                i.setError(e, "{{IMAGE_ERROR}}")
            }))
        }
        process(e, t) {
            return new Promise(((i, s) => {
                var o;
                const a = this.instance,
                    r = e.el;
                a.clearContent(e), a.showLoading(e);
                let l = this.optionFor(e, "content");
                if ("string" == typeof l && (l = n(l)), !l || !S(l)) {
                    if (l = document.createElement("img"), l instanceof HTMLImageElement) {
                        let i = "",
                            s = e.caption;
                        i = "string" == typeof s && s ? s.replace(/<[^>]+>/gi, "").substring(0, 1e3) : `Image ${e.index+1} of ${(null===(o=a.carousel)||void 0===o?void 0:o.pages.length)||1}`, l.src = t || "", l.alt = i, l.draggable = !1, e.srcset && l.setAttribute("srcset", e.srcset), this.instance.isOpeningSlide(e) && (l.fetchPriority = "high")
                    }
                    e.sizes && l.setAttribute("sizes", e.sizes)
                }
                E(l, "fancybox-image"), e.imageEl = l, a.setContent(e, l, !1), e.panzoom = new I(r, h({
                    transformParent: !0
                }, this.option("Panzoom") || {}, {
                    content: l,
                    width: (t, i) => a.optionFor(e, "width", "auto", i) || "auto",
                    height: (t, i) => a.optionFor(e, "height", "auto", i) || "auto",
                    wheel: () => {
                        const e = a.option("wheel");
                        return ("zoom" === e || "pan" == e) && e
                    },
                    click: (t, i) => {
                        var s, n;
                        if (a.isCompact || a.isClosing()) return !1;
                        if (e.index !== (null === (s = a.getSlide()) || void 0 === s ? void 0 : s.index)) return !1;
                        if (i) {
                            const e = i.composedPath()[0];
                            if (["A", "BUTTON", "TEXTAREA", "OPTION", "INPUT", "SELECT", "VIDEO"].includes(e.nodeName)) return !1
                        }
                        let o = !i || i.target && (null === (n = e.contentEl) || void 0 === n ? void 0 : n.contains(i.target));
                        return a.option(o ? "contentClick" : "backdropClick") || !1
                    },
                    dblClick: () => a.isCompact ? "toggleZoom" : a.option("contentDblClick") || !1,
                    spinner: !1,
                    panOnlyZoomed: !0,
                    wheelLimit: 1 / 0,
                    on: {
                        ready: e => {
                            i(e)
                        },
                        error: () => {
                            s()
                        },
                        destroy: () => {
                            s()
                        }
                    }
                }))
            }))
        }
        zoomIn(e) {
            return new Promise(((t, i) => {
                const s = this.instance,
                    n = s.container,
                    {
                        panzoom: o,
                        contentEl: a,
                        el: r
                    } = e;
                o && o.updateMetrics();
                const l = this.getZoomInfo(e);
                if (!(l && r && a && o && n)) return void i();
                const {
                    x: d,
                    y: c,
                    scale: u,
                    opacity: p
                } = l, h = () => {
                    e.state !== ae.Closing && (p && (a.style.opacity = Math.max(Math.min(1, 1 - (1 - o.scale) / (1 - u)), 0) + ""), o.scale >= 1 && o.scale > o.targetScale - .1 && t(o))
                }, f = e => {
                    (e.scale < .99 || e.scale > 1.01) && !e.isDragging || (C(n, ve), a.style.opacity = "", e.off("endAnimation", f), e.off("touchStart", f), e.off("afterTransform", h), t(e))
                };
                o.on("endAnimation", f), o.on("touchStart", f), o.on("afterTransform", h), o.on(["error", "destroy"], (() => {
                    i()
                })), o.panTo({
                    x: d,
                    y: c,
                    scale: u,
                    friction: 0,
                    ignoreBounds: !0
                }), o.stop("current");
                const m = {
                        event: "mousemove" === o.panMode ? s.prevMouseMoveEvent || s.options.event : void 0
                    },
                    g = this.optionFor(e, "initialSize");
                E(n, ve), s.hideLoading(e), "full" === g ? o.zoomToFull(m) : "cover" === g ? o.zoomToCover(m) : "max" === g ? o.zoomToMax(m) : o.reset(.172)
            }))
        }
        getZoomInfo(e) {
            const {
                el: t,
                imageEl: i,
                thumbEl: s,
                panzoom: n
            } = e, o = this.instance, a = o.container;
            if (!t || !i || !s || !n || J(s) < 3 || !this.optionFor(e, "zoom") || !a || o.state === oe.Destroy) return !1;
            if ("0" === getComputedStyle(a).getPropertyValue("--f-images-zoom")) return !1;
            const r = window.visualViewport || null;
            if (1 !== (r ? r.scale : 1)) return !1;
            let {
                top: l,
                left: d,
                width: c,
                height: u
            } = s.getBoundingClientRect(), {
                top: p,
                left: h,
                fitWidth: f,
                fitHeight: m
            } = n.contentRect;
            if (!(c && u && f && m)) return !1;
            const g = n.container.getBoundingClientRect();
            h += g.left, p += g.top;
            const v = -1 * (h + .5 * f - (d + .5 * c)),
                b = -1 * (p + .5 * m - (l + .5 * u)),
                y = c / f;
            let w = this.option("zoomOpacity") || !1;
            return "auto" === w && (w = Math.abs(c / u - f / m) > .1), {
                x: v,
                y: b,
                scale: y,
                opacity: w
            }
        }
        attach() {
            const e = this,
                t = e.instance;
            t.on("Carousel.change", e.onChange), t.on("Carousel.createSlide", e.onCreateSlide), t.on("Carousel.removeSlide", e.onRemoveSlide), t.on("close", e.onClose)
        }
        detach() {
            const e = this,
                t = e.instance;
            t.off("Carousel.change", e.onChange), t.off("Carousel.createSlide", e.onCreateSlide), t.off("Carousel.removeSlide", e.onRemoveSlide), t.off("close", e.onClose)
        }
    }
    Object.defineProperty(be, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {
            initialSize: "fit",
            Panzoom: {
                maxScale: 1
            },
            protected: !1,
            zoom: !0,
            zoomOpacity: "auto"
        }
    }), "function" == typeof SuppressedError && SuppressedError;
    const ye = "html",
        we = "image",
        xe = "map",
        Te = "youtube",
        Se = "vimeo",
        Ce = "html5video",
        Ee = (e, t = {}) => {
            const i = new URL(e),
                s = new URLSearchParams(i.search),
                n = new URLSearchParams;
            for (const [e, i] of [...s, ...Object.entries(t)]) {
                let t = i + "";
                if ("t" === e) {
                    let e = t.match(/((\d*)m)?(\d*)s?/);
                    e && n.set("start", 60 * parseInt(e[2] || "0") + parseInt(e[3] || "0") + "")
                } else n.set(e, t)
            }
            let o = n + "",
                a = e.match(/#t=((.*)?\d+s)/);
            return a && (o += `#t=${a[1]}`), o
        },
        Me = ["image", "html", "ajax", "inline", "clone", "iframe", "map", "pdf", "html5video", "youtube", "vimeo"];
    class ke extends _ {
        onBeforeInitSlide(e, t, i) {
            this.processType(i)
        }
        onCreateSlide(e, t, i) {
            this.setContent(i)
        }
        onClearContent(e, t) {
            t.xhr && (t.xhr.abort(), t.xhr = null);
            const i = t.iframeEl;
            i && (i.onload = i.onerror = null, i.src = "//about:blank", t.iframeEl = null);
            const s = t.contentEl,
                n = t.placeholderEl;
            if ("inline" === t.type && s && n) s.classList.remove("fancybox__content"), "none" !== getComputedStyle(s).getPropertyValue("display") && (s.style.display = "none"), setTimeout((() => {
                n && (s && n.parentNode && n.parentNode.insertBefore(s, n), n.remove())
            }), 0), t.contentEl = void 0, t.placeholderEl = void 0;
            else
                for (; t.el && t.el.firstChild;) t.el.removeChild(t.el.firstChild)
        }
        onSelectSlide(e, t, i) {
            i.state === ae.Ready && this.playVideo()
        }
        onUnselectSlide(e, t, i) {
            var s, n;
            if (i.type === Ce) {
                try {
                    null === (n = null === (s = i.el) || void 0 === s ? void 0 : s.querySelector("video")) || void 0 === n || n.pause()
                } catch (e) {}
                return
            }
            let o;
            i.type === Se ? o = {
                method: "pause",
                value: "true"
            } : i.type === Te && (o = {
                event: "command",
                func: "pauseVideo"
            }), o && i.iframeEl && i.iframeEl.contentWindow && i.iframeEl.contentWindow.postMessage(JSON.stringify(o), "*"), i.poller && clearTimeout(i.poller)
        }
        onDone(e, t) {
            e.isCurrentSlide(t) && !e.isClosing() && this.playVideo()
        }
        onRefresh(e, t) {
            t.slides.forEach((e => {
                e.el && (this.resizeIframe(e), this.setAspectRatio(e))
            }))
        }
        onMessage(e) {
            try {
                let t = JSON.parse(e.data);
                if ("https://player.vimeo.com" === e.origin) {
                    if ("ready" === t.event)
                        for (let t of Array.from(document.getElementsByClassName("fancybox__iframe"))) t instanceof HTMLIFrameElement && t.contentWindow === e.source && (t.dataset.ready = "true")
                } else if (e.origin.match(/^https:\/\/(www.)?youtube(-nocookie)?.com$/) && "onReady" === t.event) {
                    const e = document.getElementById(t.id);
                    e && (e.dataset.ready = "true")
                }
            } catch (e) {}
        }
        loadAjaxContent(e) {
            const t = this.instance.optionFor(e, "src") || "";
            this.instance.showLoading(e);
            const i = this.instance,
                s = new XMLHttpRequest;
            i.showLoading(e), s.onreadystatechange = function() {
                s.readyState === XMLHttpRequest.DONE && i.state === oe.Ready && (i.hideLoading(e), 200 === s.status ? i.setContent(e, s.responseText) : i.setError(e, 404 === s.status ? "{{AJAX_NOT_FOUND}}" : "{{AJAX_FORBIDDEN}}"))
            };
            const n = e.ajax || null;
            s.open(n ? "POST" : "GET", t + ""), s.setRequestHeader("Content-Type", "application/x-www-form-urlencoded"), s.setRequestHeader("X-Requested-With", "XMLHttpRequest"), s.send(n), e.xhr = s
        }
        setInlineContent(e) {
            let t = null;
            if (S(e.src)) t = e.src;
            else if ("string" == typeof e.src) {
                const i = e.src.split("#", 2).pop();
                t = i ? document.getElementById(i) : null
            }
            if (t) {
                if ("clone" === e.type || t.closest(".fancybox__slide")) {
                    t = t.cloneNode(!0);
                    const i = t.dataset.animationName;
                    i && (t.classList.remove(i), delete t.dataset.animationName);
                    let s = t.getAttribute("id");
                    s = s ? `${s}--clone` : `clone-${this.instance.id}-${e.index}`, t.setAttribute("id", s)
                } else if (t.parentNode) {
                    const i = document.createElement("div");
                    i.classList.add("fancybox-placeholder"), t.parentNode.insertBefore(i, t), e.placeholderEl = i
                }
                this.instance.setContent(e, t)
            } else this.instance.setError(e, "{{ELEMENT_NOT_FOUND}}")
        }
        setIframeContent(e) {
            const {
                src: t,
                el: i
            } = e;
            if (!t || "string" != typeof t || !i) return;
            i.classList.add("is-loading");
            const s = this.instance,
                n = document.createElement("iframe");
            n.className = "fancybox__iframe", n.setAttribute("id", `fancybox__iframe_${s.id}_${e.index}`);
            for (const [t, i] of Object.entries(this.optionFor(e, "iframeAttr") || {})) n.setAttribute(t, i);
            n.onerror = () => {
                s.setError(e, "{{IFRAME_ERROR}}")
            }, e.iframeEl = n;
            const o = this.optionFor(e, "preload");
            if ("iframe" !== e.type || !1 === o) return n.setAttribute("src", e.src + ""), s.setContent(e, n, !1), this.resizeIframe(e), void s.revealContent(e);
            s.showLoading(e), n.onload = () => {
                if (!n.src.length) return;
                const t = "true" !== n.dataset.ready;
                n.dataset.ready = "true", this.resizeIframe(e), t ? s.revealContent(e) : s.hideLoading(e)
            }, n.setAttribute("src", t), s.setContent(e, n, !1)
        }
        resizeIframe(e) {
            const {
                type: t,
                iframeEl: i
            } = e;
            if (t === Te || t === Se) return;
            const s = null == i ? void 0 : i.parentElement;
            if (!i || !s) return;
            let n = e.autoSize;
            void 0 === n && (n = this.optionFor(e, "autoSize"));
            let o = e.width || 0,
                a = e.height || 0;
            o && a && (n = !1);
            const r = s && s.style;
            if (!1 !== e.preload && !1 !== n && r) try {
                const e = window.getComputedStyle(s),
                    t = parseFloat(e.paddingLeft) + parseFloat(e.paddingRight),
                    n = parseFloat(e.paddingTop) + parseFloat(e.paddingBottom),
                    l = i.contentWindow;
                if (l) {
                    const e = l.document,
                        i = e.getElementsByTagName(ye)[0],
                        s = e.body;
                    r.width = "", s.style.overflow = "hidden", o = o || i.scrollWidth + t, r.width = `${o}px`, s.style.overflow = "", r.flex = "0 0 auto", r.height = `${s.scrollHeight}px`, a = i.scrollHeight + n
                }
            } catch (e) {}
            if (o || a) {
                const e = {
                    flex: "0 1 auto",
                    width: "",
                    height: ""
                };
                o && "auto" !== o && (e.width = `${o}px`), a && "auto" !== a && (e.height = `${a}px`), Object.assign(r, e)
            }
        }
        playVideo() {
            const e = this.instance.getSlide();
            if (!e) return;
            const {
                el: t
            } = e;
            if (!t || !t.offsetParent) return;
            if (!this.optionFor(e, "videoAutoplay")) return;
            if (e.type === Ce) try {
                const e = t.querySelector("video");
                if (e) {
                    const t = e.play();
                    void 0 !== t && t.then((() => {})).catch((t => {
                        e.muted = !0, e.play()
                    }))
                }
            } catch (e) {}
            if (e.type !== Te && e.type !== Se) return;
            const i = () => {
                if (e.iframeEl && e.iframeEl.contentWindow) {
                    let t;
                    if ("true" === e.iframeEl.dataset.ready) return t = e.type === Te ? {
                        event: "command",
                        func: "playVideo"
                    } : {
                        method: "play",
                        value: "true"
                    }, t && e.iframeEl.contentWindow.postMessage(JSON.stringify(t), "*"), void(e.poller = void 0);
                    e.type === Te && (t = {
                        event: "listening",
                        id: e.iframeEl.getAttribute("id")
                    }, e.iframeEl.contentWindow.postMessage(JSON.stringify(t), "*"))
                }
                e.poller = setTimeout(i, 250)
            };
            i()
        }
        processType(e) {
            if (e.html) return e.type = ye, e.src = e.html, void(e.html = "");
            const t = this.instance.optionFor(e, "src", "");
            if (!t || "string" != typeof t) return;
            let i = e.type,
                s = null;
            if (s = t.match(/(youtube\.com|youtu\.be|youtube\-nocookie\.com)\/(?:watch\?(?:.*&)?v=|v\/|u\/|shorts\/|embed\/?)?(videoseries\?list=(?:.*)|[\w-]{11}|\?listType=(?:.*)&list=(?:.*))(?:.*)/i)) {
                const n = this.optionFor(e, Te),
                    {
                        nocookie: o
                    } = n,
                    a = function(e, t) {
                        var i = {};
                        for (var s in e) Object.prototype.hasOwnProperty.call(e, s) && t.indexOf(s) < 0 && (i[s] = e[s]);
                        if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                            var n = 0;
                            for (s = Object.getOwnPropertySymbols(e); n < s.length; n++) t.indexOf(s[n]) < 0 && Object.prototype.propertyIsEnumerable.call(e, s[n]) && (i[s[n]] = e[s[n]])
                        }
                        return i
                    }(n, ["nocookie"]),
                    r = `www.youtube${o?"-nocookie":""}.com`,
                    l = Ee(t, a),
                    d = encodeURIComponent(s[2]);
                e.videoId = d, e.src = `https://${r}/embed/${d}?${l}`, e.thumbSrc = e.thumbSrc || `https://i.ytimg.com/vi/${d}/mqdefault.jpg`, i = Te
            } else if (s = t.match(/^.+vimeo.com\/(?:\/)?([\d]+)((\/|\?h=)([a-z0-9]+))?(.*)?/)) {
                const n = Ee(t, this.optionFor(e, Se)),
                    o = encodeURIComponent(s[1]),
                    a = s[4] || "";
                e.videoId = o, e.src = `https://player.vimeo.com/video/${o}?${a?`h=${a}${n?"&":""}`:""}${n}`, i = Se
            }
            if (!i && e.triggerEl) {
                const t = e.triggerEl.dataset.type;
                Me.includes(t) && (i = t)
            }
            i || "string" == typeof t && ("#" === t.charAt(0) ? i = "inline" : (s = t.match(/\.(mp4|mov|ogv|webm)((\?|#).*)?$/i)) ? (i = Ce, e.videoFormat = e.videoFormat || "video/" + ("ogv" === s[1] ? "ogg" : s[1])) : t.match(/(^data:image\/[a-z0-9+\/=]*,)|(\.(jp(e|g|eg)|gif|png|bmp|webp|svg|ico)((\?|#).*)?$)/i) ? i = we : t.match(/\.(pdf)((\?|#).*)?$/i) && (i = "pdf")), (s = t.match(/(?:maps\.)?google\.([a-z]{2,3}(?:\.[a-z]{2})?)\/(?:(?:(?:maps\/(?:place\/(?:.*)\/)?\@(.*),(\d+.?\d+?)z))|(?:\?ll=))(.*)?/i)) ? (e.src = `https://maps.google.${s[1]}/?ll=${(s[2]?s[2]+"&z="+Math.floor(parseFloat(s[3]))+(s[4]?s[4].replace(/^\//,"&"):""):s[4]+"").replace(/\?/,"&")}&output=${s[4]&&s[4].indexOf("layer=c")>0?"svembed":"embed"}`, i = xe) : (s = t.match(/(?:maps\.)?google\.([a-z]{2,3}(?:\.[a-z]{2})?)\/(?:maps\/search\/)(.*)/i)) && (e.src = `https://maps.google.${s[1]}/maps?q=${s[2].replace("query=","q=").replace("api=1","")}&output=embed`, i = xe), i = i || this.instance.option("defaultType"), e.type = i, i === we && (e.thumbSrc = e.thumbSrc || e.src)
        }
        setContent(e) {
            const t = this.instance.optionFor(e, "src") || "";
            if (e && e.type && t) {
                switch (e.type) {
                    case ye:
                        this.instance.setContent(e, t);
                        break;
                    case Ce:
                        const i = this.option("videoTpl");
                        i && this.instance.setContent(e, i.replace(/\{\{src\}\}/gi, t + "").replace(/\{\{format\}\}/gi, this.optionFor(e, "videoFormat") || "").replace(/\{\{poster\}\}/gi, e.poster || e.thumbSrc || ""));
                        break;
                    case "inline":
                    case "clone":
                        this.setInlineContent(e);
                        break;
                    case "ajax":
                        this.loadAjaxContent(e);
                        break;
                    case "pdf":
                    case xe:
                    case Te:
                    case Se:
                        e.preload = !1;
                    case "iframe":
                        this.setIframeContent(e)
                }
                this.setAspectRatio(e)
            }
        }
        setAspectRatio(e) {
            const t = e.contentEl;
            if (!(e.el && t && e.type && [Te, Se, Ce].includes(e.type))) return;
            let i, s = e.width || "auto",
                n = e.height || "auto";
            if ("auto" === s || "auto" === n) {
                i = this.optionFor(e, "videoRatio");
                const t = (i + "").match(/(\d+)\s*\/\s?(\d+)/);
                i = t && t.length > 2 ? parseFloat(t[1]) / parseFloat(t[2]) : parseFloat(i + "")
            } else s && n && (i = s / n);
            if (!i) return;
            t.style.aspectRatio = "", t.style.width = "", t.style.height = "", t.offsetHeight;
            const o = t.getBoundingClientRect(),
                a = o.width || 1,
                r = o.height || 1;
            t.style.aspectRatio = i + "", i < a / r ? (n = "auto" === n ? r : Math.min(r, n), t.style.width = "auto", t.style.height = `${n}px`) : (s = "auto" === s ? a : Math.min(a, s), t.style.width = `${s}px`, t.style.height = "auto")
        }
        attach() {
            const e = this,
                t = e.instance;
            t.on("Carousel.beforeInitSlide", e.onBeforeInitSlide), t.on("Carousel.createSlide", e.onCreateSlide), t.on("Carousel.selectSlide", e.onSelectSlide), t.on("Carousel.unselectSlide", e.onUnselectSlide), t.on("Carousel.Panzoom.refresh", e.onRefresh), t.on("done", e.onDone), t.on("clearContent", e.onClearContent), window.addEventListener("message", e.onMessage)
        }
        detach() {
            const e = this,
                t = e.instance;
            t.off("Carousel.beforeInitSlide", e.onBeforeInitSlide), t.off("Carousel.createSlide", e.onCreateSlide), t.off("Carousel.selectSlide", e.onSelectSlide), t.off("Carousel.unselectSlide", e.onUnselectSlide), t.off("Carousel.Panzoom.refresh", e.onRefresh), t.off("done", e.onDone), t.off("clearContent", e.onClearContent), window.removeEventListener("message", e.onMessage)
        }
    }
    Object.defineProperty(ke, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {
            ajax: null,
            autoSize: !0,
            iframeAttr: {
                allow: "autoplay; fullscreen",
                scrolling: "auto"
            },
            preload: !0,
            videoAutoplay: !0,
            videoRatio: 16 / 9,
            videoTpl: '<video class="fancybox__html5video" playsinline controls controlsList="nodownload" poster="{{poster}}">\n  <source src="{{src}}" type="{{format}}" />Sorry, your browser doesn\'t support embedded videos.</video>',
            videoFormat: "",
            vimeo: {
                byline: 1,
                color: "00adef",
                controls: 1,
                dnt: 1,
                muted: 0
            },
            youtube: {
                controls: 1,
                enablejsapi: 1,
                nocookie: 1,
                rel: 0,
                fs: 1
            }
        }
    });
    const $e = "play",
        Pe = "pause",
        Ae = "ready";
    class Oe extends _ {
        constructor() {
            super(...arguments), Object.defineProperty(this, "state", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: Ae
            }), Object.defineProperty(this, "inHover", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: !1
            }), Object.defineProperty(this, "timer", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            }), Object.defineProperty(this, "progressBar", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            })
        }
        get isActive() {
            return this.state !== Ae
        }
        onReady(e) {
            this.option("autoStart") && (e.isInfinite || e.page < e.pages.length - 1) && this.start()
        }
        onChange() {
            this.removeProgressBar(), this.pause()
        }
        onSettle() {
            this.resume()
        }
        onVisibilityChange() {
            "visible" === document.visibilityState ? this.resume() : this.pause()
        }
        onMouseEnter() {
            this.inHover = !0, this.pause()
        }
        onMouseLeave() {
            var e;
            this.inHover = !1, (null === (e = this.instance.panzoom) || void 0 === e ? void 0 : e.isResting) && this.resume()
        }
        onTimerEnd() {
            const e = this.instance;
            "play" === this.state && (e.isInfinite || e.page !== e.pages.length - 1 ? e.slideNext() : e.slideTo(0))
        }
        removeProgressBar() {
            this.progressBar && (this.progressBar.remove(), this.progressBar = null)
        }
        createProgressBar() {
            var e;
            if (!this.option("showProgress")) return null;
            this.removeProgressBar();
            const t = this.instance,
                i = (null === (e = t.pages[t.page]) || void 0 === e ? void 0 : e.slides) || [];
            let s = this.option("progressParentEl");
            if (s || (s = (1 === i.length ? i[0].el : null) || t.viewport), !s) return null;
            const n = document.createElement("div");
            return E(n, "f-progress"), s.prepend(n), this.progressBar = n, n.offsetHeight, n
        }
        set() {
            const e = this,
                t = e.instance;
            if (t.pages.length < 2) return;
            if (e.timer) return;
            const i = e.option("timeout");
            e.state = $e, E(t.container, "has-autoplay");
            let s = e.createProgressBar();
            s && (s.style.transitionDuration = `${i}ms`, s.style.transform = "scaleX(1)"), e.timer = setTimeout((() => {
                e.timer = null, e.inHover || e.onTimerEnd()
            }), i), e.emit("set")
        }
        clear() {
            const e = this;
            e.timer && (clearTimeout(e.timer), e.timer = null), e.removeProgressBar()
        }
        start() {
            const e = this;
            if (e.set(), e.state !== Ae) {
                if (e.option("pauseOnHover")) {
                    const t = e.instance.container;
                    t.addEventListener("mouseenter", e.onMouseEnter, !1), t.addEventListener("mouseleave", e.onMouseLeave, !1)
                }
                document.addEventListener("visibilitychange", e.onVisibilityChange, !1), e.emit("start")
            }
        }
        stop() {
            const e = this,
                t = e.state,
                i = e.instance.container;
            e.clear(), e.state = Ae, i.removeEventListener("mouseenter", e.onMouseEnter, !1), i.removeEventListener("mouseleave", e.onMouseLeave, !1), document.removeEventListener("visibilitychange", e.onVisibilityChange, !1), C(i, "has-autoplay"), t !== Ae && e.emit("stop")
        }
        pause() {
            const e = this;
            e.state === $e && (e.state = Pe, e.clear(), e.emit(Pe))
        }
        resume() {
            const e = this,
                t = e.instance;
            if (t.isInfinite || t.page !== t.pages.length - 1)
                if (e.state !== $e) {
                    if (e.state === Pe && !e.inHover) {
                        const t = new Event("resume", {
                            bubbles: !0,
                            cancelable: !0
                        });
                        e.emit("resume", t), t.defaultPrevented || e.set()
                    }
                } else e.set();
            else e.stop()
        }
        toggle() {
            this.state === $e || this.state === Pe ? this.stop() : this.start()
        }
        attach() {
            const e = this,
                t = e.instance;
            t.on("ready", e.onReady), t.on("Panzoom.startAnimation", e.onChange), t.on("Panzoom.endAnimation", e.onSettle), t.on("Panzoom.touchMove", e.onChange)
        }
        detach() {
            const e = this,
                t = e.instance;
            t.off("ready", e.onReady), t.off("Panzoom.startAnimation", e.onChange), t.off("Panzoom.endAnimation", e.onSettle), t.off("Panzoom.touchMove", e.onChange), e.stop()
        }
    }
    Object.defineProperty(Oe, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {
            autoStart: !0,
            pauseOnHover: !0,
            progressParentEl: null,
            showProgress: !0,
            timeout: 3e3
        }
    });
    class Le extends _ {
        constructor() {
            super(...arguments), Object.defineProperty(this, "ref", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            })
        }
        onPrepare(e) {
            const t = e.carousel;
            if (!t) return;
            const i = e.container;
            i && (t.options.Autoplay = h({
                autoStart: !1
            }, this.option("Autoplay") || {}, {
                pauseOnHover: !1,
                timeout: this.option("timeout"),
                progressParentEl: () => this.option("progressParentEl") || null,
                on: {
                    start: () => {
                        e.emit("startSlideshow")
                    },
                    set: t => {
                        var s;
                        i.classList.add("has-slideshow"), (null === (s = e.getSlide()) || void 0 === s ? void 0 : s.state) !== ae.Ready && t.pause()
                    },
                    stop: () => {
                        i.classList.remove("has-slideshow"), e.isCompact || e.endIdle(), e.emit("endSlideshow")
                    },
                    resume: (t, i) => {
                        var s, n, o;
                        !i || !i.cancelable || (null === (s = e.getSlide()) || void 0 === s ? void 0 : s.state) === ae.Ready && (null === (o = null === (n = e.carousel) || void 0 === n ? void 0 : n.panzoom) || void 0 === o ? void 0 : o.isResting) || i.preventDefault()
                    }
                }
            }), t.attachPlugins({
                Autoplay: Oe
            }), this.ref = t.plugins.Autoplay)
        }
        onReady(e) {
            const t = e.carousel,
                i = this.ref;
            i && t && this.option("playOnStart") && (t.isInfinite || t.page < t.pages.length - 1) && i.start()
        }
        onDone(e, t) {
            const i = this.ref,
                s = e.carousel;
            if (!i || !s) return;
            const n = t.panzoom;
            n && n.on("startAnimation", (() => {
                e.isCurrentSlide(t) && i.stop()
            })), e.isCurrentSlide(t) && i.resume()
        }
        onKeydown(e, t) {
            var i;
            const s = this.ref;
            s && t === this.option("key") && "BUTTON" !== (null === (i = document.activeElement) || void 0 === i ? void 0 : i.nodeName) && s.toggle()
        }
        attach() {
            const e = this,
                t = e.instance;
            t.on("Carousel.init", e.onPrepare), t.on("Carousel.ready", e.onReady), t.on("done", e.onDone), t.on("keydown", e.onKeydown)
        }
        detach() {
            const e = this,
                t = e.instance;
            t.off("Carousel.init", e.onPrepare), t.off("Carousel.ready", e.onReady), t.off("done", e.onDone), t.off("keydown", e.onKeydown)
        }
    }
    Object.defineProperty(Le, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {
            key: " ",
            playOnStart: !1,
            progressParentEl: e => {
                var t;
                return (null === (t = e.instance.container) || void 0 === t ? void 0 : t.querySelector(".fancybox__toolbar [data-fancybox-toggle-slideshow]")) || e.instance.container
            },
            timeout: 3e3
        }
    });
    const ze = {
        classes: {
            container: "f-thumbs f-carousel__thumbs",
            viewport: "f-thumbs__viewport",
            track: "f-thumbs__track",
            slide: "f-thumbs__slide",
            isResting: "is-resting",
            isSelected: "is-selected",
            isLoading: "is-loading",
            hasThumbs: "has-thumbs"
        },
        minCount: 2,
        parentEl: null,
        thumbTpl: '<button class="f-thumbs__slide__button" tabindex="0" type="button" aria-label="{{GOTO}}" data-carousel-index="%i"><img class="f-thumbs__slide__img" data-lazy-src="{{%s}}" alt="" /></button>',
        type: "modern"
    };
    var Ie;
    ! function(e) {
        e[e.Init = 0] = "Init", e[e.Ready = 1] = "Ready", e[e.Hidden = 2] = "Hidden"
    }(Ie || (Ie = {}));
    const Re = "isResting",
        De = "thumbWidth",
        Ne = "thumbHeight",
        Fe = "thumbClipWidth";
    let He = class extends _ {
        constructor() {
            super(...arguments), Object.defineProperty(this, "type", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: "modern"
            }), Object.defineProperty(this, "container", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            }), Object.defineProperty(this, "track", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            }), Object.defineProperty(this, "carousel", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            }), Object.defineProperty(this, "thumbWidth", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: 0
            }), Object.defineProperty(this, "thumbClipWidth", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: 0
            }), Object.defineProperty(this, "thumbHeight", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: 0
            }), Object.defineProperty(this, "thumbGap", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: 0
            }), Object.defineProperty(this, "thumbExtraGap", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: 0
            }), Object.defineProperty(this, "state", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: Ie.Init
            })
        }
        get isModern() {
            return "modern" === this.type
        }
        onInitSlide(e, t) {
            const i = t.el ? t.el.dataset : void 0;
            i && (t.thumbSrc = i.thumbSrc || t.thumbSrc || "", t[Fe] = parseFloat(i[Fe] || "") || t[Fe] || 0, t[Ne] = parseFloat(i.thumbHeight || "") || t[Ne] || 0), this.addSlide(t)
        }
        onInitSlides() {
            this.build()
        }
        onChange() {
            var e;
            if (!this.isModern) return;
            const t = this.container,
                i = this.instance,
                s = i.panzoom,
                n = this.carousel,
                o = n ? n.panzoom : null,
                r = i.page;
            if (s && n && o) {
                if (s.isDragging) {
                    C(t, this.cn(Re));
                    let s = (null === (e = n.pages[r]) || void 0 === e ? void 0 : e.pos) || 0;
                    s += i.getProgress(r) * (this[Fe] + this.thumbGap);
                    let a = o.getBounds(); - 1 * s > a.x.min && -1 * s < a.x.max && o.panTo({
                        x: -1 * s,
                        friction: .12
                    })
                } else a(t, this.cn(Re), s.isResting);
                this.shiftModern()
            }
        }
        onRefresh() {
            this.updateProps();
            for (const e of this.instance.slides || []) this.resizeModernSlide(e);
            this.shiftModern()
        }
        isDisabled() {
            const e = this.option("minCount") || 0;
            if (e) {
                const t = this.instance;
                let i = 0;
                for (const e of t.slides || []) e.thumbSrc && i++;
                if (i < e) return !0
            }
            const t = this.option("type");
            return ["modern", "classic"].indexOf(t) < 0
        }
        getThumb(e) {
            const t = this.option("thumbTpl") || "";
            return {
                html: this.instance.localize(t, [
                    ["%i", e.index],
                    ["%d", e.index + 1],
                    ["%s", e.thumbSrc || "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"]
                ])
            }
        }
        addSlide(e) {
            const t = this.carousel;
            t && t.addSlide(e.index, this.getThumb(e))
        }
        getSlides() {
            const e = [];
            for (const t of this.instance.slides || []) e.push(this.getThumb(t));
            return e
        }
        resizeModernSlide(e) {
            this.isModern && (e[De] = e[Fe] && e[Ne] ? Math.round(this[Ne] * (e[Fe] / e[Ne])) : this[De])
        }
        updateProps() {
            const e = this.container;
            if (!e) return;
            const t = t => parseFloat(getComputedStyle(e).getPropertyValue("--f-thumb-" + t)) || 0;
            this.thumbGap = t("gap"), this.thumbExtraGap = t("extra-gap"), this[De] = t("width") || 40, this[Fe] = t("clip-width") || 40, this[Ne] = t("height") || 40
        }
        build() {
            const e = this;
            if (e.state !== Ie.Init) return;
            if (e.isDisabled()) return void e.emit("disabled");
            const t = e.instance,
                i = t.container,
                s = e.getSlides(),
                n = e.option("type");
            e.type = n;
            const o = e.option("parentEl"),
                a = e.cn("container"),
                r = e.cn("track");
            let l = null == o ? void 0 : o.querySelector("." + a);
            l || (l = document.createElement("div"), E(l, a), o ? o.appendChild(l) : i.after(l)), E(l, `is-${n}`), E(i, e.cn("hasThumbs")), e.container = l, e.updateProps();
            let d = l.querySelector("." + r);
            d || (d = document.createElement("div"), E(d, e.cn("track")), l.appendChild(d)), e.track = d;
            const c = h({}, {
                    track: d,
                    infinite: !1,
                    center: !0,
                    fill: "classic" === n,
                    dragFree: !0,
                    slidesPerPage: 1,
                    transition: !1,
                    preload: .25,
                    friction: .12,
                    Panzoom: {
                        maxVelocity: 0
                    },
                    Dots: !1,
                    Navigation: !1,
                    classes: {
                        container: "f-thumbs",
                        viewport: "f-thumbs__viewport",
                        track: "f-thumbs__track",
                        slide: "f-thumbs__slide"
                    }
                }, e.option("Carousel") || {}, {
                    Sync: {
                        target: t
                    },
                    slides: s
                }),
                u = new t.constructor(l, c);
            u.on("createSlide", ((t, i) => {
                e.setProps(i.index), e.emit("createSlide", i, i.el)
            })), u.on("ready", (() => {
                e.shiftModern(), e.emit("ready")
            })), u.on("refresh", (() => {
                e.shiftModern()
            })), u.on("Panzoom.click", ((t, i, s) => {
                e.onClick(s)
            })), e.carousel = u, e.state = Ie.Ready
        }
        onClick(e) {
            e.preventDefault(), e.stopPropagation();
            const t = this.instance,
                {
                    pages: i,
                    page: s
                } = t,
                n = e => {
                    if (e) {
                        const t = e.closest("[data-carousel-index]");
                        if (t) return [parseInt(t.dataset.carouselIndex || "", 10) || 0, t]
                    }
                    return [-1, void 0]
                },
                o = (e, t) => {
                    const i = document.elementFromPoint(e, t);
                    return i ? n(i) : [-1, void 0]
                };
            let [a, r] = n(e.target);
            if (a > -1) return;
            const l = this[Fe],
                d = e.clientX,
                c = e.clientY;
            let [u, p] = o(d - l, c), [h, f] = o(d + l, c);
            p && f ? (a = Math.abs(d - p.getBoundingClientRect().right) < Math.abs(d - f.getBoundingClientRect().left) ? u : h, a === s && (a = a === u ? h : u)) : p ? a = u : f && (a = h), a > -1 && i[a] && t.slideTo(a)
        }
        getShift(e) {
            var t;
            const i = this,
                {
                    instance: s
                } = i,
                n = i.carousel;
            if (!s || !n) return 0;
            const o = i[De],
                a = i[Fe],
                r = i.thumbGap,
                l = i.thumbExtraGap;
            if (!(null === (t = n.slides[e]) || void 0 === t ? void 0 : t.el)) return 0;
            const d = .5 * (o - a),
                c = s.pages.length - 1;
            let u = s.getProgress(0),
                p = s.getProgress(c),
                h = s.getProgress(e, !1, !0),
                f = 0,
                m = d + l + r;
            const g = u < 0 && u > -1,
                v = p > 0 && p < 1;
            return 0 === e ? (f = m * Math.abs(u), v && 1 === u && (f -= m * Math.abs(p))) : e === c ? (f = m * Math.abs(p) * -1, g && -1 === p && (f += m * Math.abs(u))) : g || v ? (f = -1 * m, f += m * Math.abs(u), f += m * (1 - Math.abs(p))) : f = m * h, f
        }
        setProps(e) {
            var i;
            const s = this;
            if (!s.isModern) return;
            const {
                instance: n
            } = s, o = s.carousel;
            if (n && o) {
                const a = null === (i = o.slides[e]) || void 0 === i ? void 0 : i.el;
                if (a && a.childNodes.length) {
                    let i = t(1 - Math.abs(n.getProgress(e))),
                        o = t(s.getShift(e));
                    a.style.setProperty("--progress", i ? i + "" : ""), a.style.setProperty("--shift", o + "")
                }
            }
        }
        shiftModern() {
            const e = this;
            if (!e.isModern) return;
            const {
                instance: t,
                track: i
            } = e, s = t.panzoom, n = e.carousel;
            if (!(t && i && s && n)) return;
            if (s.state === v.Init || s.state === v.Destroy) return;
            for (const i of t.slides) e.setProps(i.index);
            let o = (e[Fe] + e.thumbGap) * (n.slides.length || 0);
            i.style.setProperty("--width", o + "")
        }
        cleanup() {
            const e = this;
            e.carousel && e.carousel.destroy(), e.carousel = null, e.container && e.container.remove(), e.container = null, e.track && e.track.remove(), e.track = null, e.state = Ie.Init, C(e.instance.container, e.cn("hasThumbs"))
        }
        attach() {
            const e = this,
                t = e.instance;
            t.on("initSlide", e.onInitSlide), t.state === N.Init ? t.on("initSlides", e.onInitSlides) : e.onInitSlides(), t.on(["change", "Panzoom.afterTransform"], e.onChange), t.on("Panzoom.refresh", e.onRefresh)
        }
        detach() {
            const e = this,
                t = e.instance;
            t.off("initSlide", e.onInitSlide), t.off("initSlides", e.onInitSlides), t.off(["change", "Panzoom.afterTransform"], e.onChange), t.off("Panzoom.refresh", e.onRefresh), e.cleanup()
        }
    };
    Object.defineProperty(He, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: ze
    });
    const _e = Object.assign(Object.assign({}, ze), {
            key: "t",
            showOnStart: !0,
            parentEl: null
        }),
        je = "is-masked",
        Be = "aria-hidden";
    class qe extends _ {
        constructor() {
            super(...arguments), Object.defineProperty(this, "ref", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            }), Object.defineProperty(this, "hidden", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: !1
            })
        }
        get isEnabled() {
            const e = this.ref;
            return e && !e.isDisabled()
        }
        get isHidden() {
            return this.hidden
        }
        onClick(e, t) {
            t.stopPropagation()
        }
        onCreateSlide(e, t) {
            var i, s, n;
            const o = (null === (n = null === (s = null === (i = this.instance) || void 0 === i ? void 0 : i.carousel) || void 0 === s ? void 0 : s.slides[t.index]) || void 0 === n ? void 0 : n.type) || "",
                a = t.el;
            if (a && o) {
                let e = `for-${o}`;
                ["video", "youtube", "vimeo", "html5video"].includes(o) && (e += " for-video"), E(a, e)
            }
        }
        onInit() {
            var e;
            const t = this,
                i = t.instance,
                s = i.carousel;
            if (t.ref || !s) return;
            const n = t.option("parentEl") || i.footer || i.container;
            if (!n) return;
            const o = h({}, t.options, {
                parentEl: n,
                classes: {
                    container: "f-thumbs fancybox__thumbs"
                },
                Carousel: {
                    Sync: {
                        friction: i.option("Carousel.friction") || 0
                    }
                },
                on: {
                    ready: e => {
                        const i = e.container;
                        i && this.hidden && (t.refresh(), i.style.transition = "none", t.hide(), i.offsetHeight, queueMicrotask((() => {
                            i.style.transition = "", t.show()
                        })))
                    }
                }
            });
            o.Carousel = o.Carousel || {}, o.Carousel.on = h((null === (e = t.options.Carousel) || void 0 === e ? void 0 : e.on) || {}, {
                click: this.onClick,
                createSlide: this.onCreateSlide
            }), s.options.Thumbs = o, s.attachPlugins({
                Thumbs: He
            }), t.ref = s.plugins.Thumbs, t.option("showOnStart") || (t.ref.state = Ie.Hidden, t.hidden = !0)
        }
        onResize() {
            var e;
            const t = null === (e = this.ref) || void 0 === e ? void 0 : e.container;
            t && (t.style.maxHeight = "")
        }
        onKeydown(e, t) {
            const i = this.option("key");
            i && i === t && this.toggle()
        }
        toggle() {
            const e = this.ref;
            if (e && !e.isDisabled()) return e.state === Ie.Hidden ? (e.state = Ie.Init, void e.build()) : void(this.hidden ? this.show() : this.hide())
        }
        show() {
            const e = this.ref;
            if (!e || e.isDisabled()) return;
            const t = e.container;
            t && (this.refresh(), t.offsetHeight, t.removeAttribute(Be), t.classList.remove(je), this.hidden = !1)
        }
        hide() {
            const e = this.ref,
                t = e && e.container;
            t && (this.refresh(), t.offsetHeight, t.classList.add(je), t.setAttribute(Be, "true")), this.hidden = !0
        }
        refresh() {
            const e = this.ref;
            if (!e || !e.state) return;
            const t = e.container,
                i = (null == t ? void 0 : t.firstChild) || null;
            t && i && i.childNodes.length && (t.style.maxHeight = `${i.getBoundingClientRect().height}px`)
        }
        attach() {
            const e = this,
                t = e.instance;
            t.state === oe.Init ? t.on("Carousel.init", e.onInit) : e.onInit(), t.on("resize", e.onResize), t.on("keydown", e.onKeydown)
        }
        detach() {
            var e;
            const t = this,
                i = t.instance;
            i.off("Carousel.init", t.onInit), i.off("resize", t.onResize), i.off("keydown", t.onKeydown), null === (e = i.carousel) || void 0 === e || e.detachPlugins(["Thumbs"]), t.ref = null
        }
    }
    Object.defineProperty(qe, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: _e
    });
    const We = {
        panLeft: {
            icon: '<svg><path d="M5 12h14M5 12l6 6M5 12l6-6"/></svg>',
            change: {
                panX: -100
            }
        },
        panRight: {
            icon: '<svg><path d="M5 12h14M13 18l6-6M13 6l6 6"/></svg>',
            change: {
                panX: 100
            }
        },
        panUp: {
            icon: '<svg><path d="M12 5v14M18 11l-6-6M6 11l6-6"/></svg>',
            change: {
                panY: -100
            }
        },
        panDown: {
            icon: '<svg><path d="M12 5v14M18 13l-6 6M6 13l6 6"/></svg>',
            change: {
                panY: 100
            }
        },
        zoomIn: {
            icon: '<svg><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.35-4.35M11 8v6M8 11h6"/></svg>',
            action: "zoomIn"
        },
        zoomOut: {
            icon: '<svg><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.35-4.35M8 11h6"/></svg>',
            action: "zoomOut"
        },
        toggle1to1: {
            icon: '<svg><path d="M3.51 3.07c5.74.02 11.48-.02 17.22.02 1.37.1 2.34 1.64 2.18 3.13 0 4.08.02 8.16 0 12.23-.1 1.54-1.47 2.64-2.79 2.46-5.61-.01-11.24.02-16.86-.01-1.36-.12-2.33-1.65-2.17-3.14 0-4.07-.02-8.16 0-12.23.1-1.36 1.22-2.48 2.42-2.46Z"/><path d="M5.65 8.54h1.49v6.92m8.94-6.92h1.49v6.92M11.5 9.4v.02m0 5.18v0"/></svg>',
            action: "toggleZoom"
        },
        toggleZoom: {
            icon: '<svg><g><line x1="11" y1="8" x2="11" y2="14"></line></g><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.35-4.35M8 11h6"/></svg>',
            action: "toggleZoom"
        },
        iterateZoom: {
            icon: '<svg><g><line x1="11" y1="8" x2="11" y2="14"></line></g><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.35-4.35M8 11h6"/></svg>',
            action: "iterateZoom"
        },
        rotateCCW: {
            icon: '<svg><path d="M15 4.55a8 8 0 0 0-6 14.9M9 15v5H4M18.37 7.16v.01M13 19.94v.01M16.84 18.37v.01M19.37 15.1v.01M19.94 11v.01"/></svg>',
            action: "rotateCCW"
        },
        rotateCW: {
            icon: '<svg><path d="M9 4.55a8 8 0 0 1 6 14.9M15 15v5h5M5.63 7.16v.01M4.06 11v.01M4.63 15.1v.01M7.16 18.37v.01M11 19.94v.01"/></svg>',
            action: "rotateCW"
        },
        flipX: {
            icon: '<svg style="stroke-width: 1.3"><path d="M12 3v18M16 7v10h5L16 7M8 7v10H3L8 7"/></svg>',
            action: "flipX"
        },
        flipY: {
            icon: '<svg style="stroke-width: 1.3"><path d="M3 12h18M7 16h10L7 21v-5M7 8h10L7 3v5"/></svg>',
            action: "flipY"
        },
        fitX: {
            icon: '<svg><path d="M4 12V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6M10 18H3M21 18h-7M6 15l-3 3 3 3M18 15l3 3-3 3"/></svg>',
            action: "fitX"
        },
        fitY: {
            icon: '<svg><path d="M12 20H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h6M18 14v7M18 3v7M15 18l3 3 3-3M15 6l3-3 3 3"/></svg>',
            action: "fitY"
        },
        reset: {
            icon: '<svg><path d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>',
            action: "reset"
        },
        toggleFS: {
            icon: '<svg><g><path d="M14.5 9.5 21 3m0 0h-6m6 0v6M3 21l6.5-6.5M3 21v-6m0 6h6"/></g><g><path d="m14 10 7-7m-7 7h6m-6 0V4M3 21l7-7m0 0v6m0-6H4"/></g></svg>',
            action: "toggleFS"
        }
    };
    var Ye;
    ! function(e) {
        e[e.Init = 0] = "Init", e[e.Ready = 1] = "Ready", e[e.Disabled = 2] = "Disabled"
    }(Ye || (Ye = {}));
    const Xe = {
            tabindex: "-1",
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            xmlns: "http://www.w3.org/2000/svg"
        },
        Ge = "has-toolbar",
        Ue = "fancybox__toolbar";
    class Ve extends _ {
        constructor() {
            super(...arguments), Object.defineProperty(this, "state", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: Ye.Init
            }), Object.defineProperty(this, "container", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            })
        }
        onReady(e) {
            var t;
            if (!e.carousel) return;
            let i = this.option("display"),
                s = this.option("absolute"),
                n = this.option("enabled");
            if ("auto" === n) {
                const e = this.instance.carousel;
                let t = 0;
                if (e)
                    for (const i of e.slides)(i.panzoom || "image" === i.type) && t++;
                t || (n = !1)
            }
            n || (i = void 0);
            let o = 0;
            const a = {
                left: [],
                middle: [],
                right: []
            };
            if (i)
                for (const e of ["left", "middle", "right"])
                    for (const s of i[e]) {
                        const i = this.createEl(s);
                        i && (null === (t = a[e]) || void 0 === t || t.push(i), o++)
                    }
            let r = null;
            if (o && (r = this.createContainer()), r) {
                for (const [e, t] of Object.entries(a)) {
                    const i = document.createElement("div");
                    E(i, Ue + "__column is-" + e);
                    for (const e of t) i.appendChild(e);
                    "auto" !== s || "middle" !== e || t.length || (s = !0), r.appendChild(i)
                }!0 === s && E(r, "is-absolute"), this.state = Ye.Ready, this.onRefresh()
            } else this.state = Ye.Disabled
        }
        onClick(e) {
            var t, i;
            const s = this.instance,
                n = s.getSlide(),
                o = null == n ? void 0 : n.panzoom,
                a = e.target,
                r = a && S(a) ? a.dataset : null;
            if (!r) return;
            if (void 0 !== r.fancyboxToggleThumbs) return e.preventDefault(), e.stopPropagation(), void(null === (t = s.plugins.Thumbs) || void 0 === t || t.toggle());
            if (void 0 !== r.fancyboxToggleFullscreen) return e.preventDefault(), e.stopPropagation(), void this.instance.toggleFullscreen();
            if (void 0 !== r.fancyboxToggleSlideshow) {
                e.preventDefault(), e.stopPropagation();
                const t = null === (i = s.carousel) || void 0 === i ? void 0 : i.plugins.Autoplay;
                let n = t.isActive;
                return o && "mousemove" === o.panMode && !n && o.reset(), void(n ? t.stop() : t.start())
            }
            const l = r.panzoomAction,
                d = r.panzoomChange;
            if ((d || l) && (e.preventDefault(), e.stopPropagation()), d) {
                let t = {};
                try {
                    t = JSON.parse(d)
                } catch (e) {}
                o && o.applyChange(t)
            } else l && o && o[l] && o[l]()
        }
        onChange() {
            this.onRefresh()
        }
        onRefresh() {
            if (this.instance.isClosing()) return;
            const e = this.container;
            if (!e) return;
            const t = this.instance.getSlide();
            if (!t || t.state !== ae.Ready) return;
            const i = t && !t.error && t.panzoom;
            for (const t of e.querySelectorAll("[data-panzoom-action]")) i ? (t.removeAttribute("disabled"), t.removeAttribute("tabindex")) : (t.setAttribute("disabled", ""), t.setAttribute("tabindex", "-1"));
            let s = i && i.canZoomIn(),
                n = i && i.canZoomOut();
            for (const t of e.querySelectorAll('[data-panzoom-action="zoomIn"]')) s ? (t.removeAttribute("disabled"), t.removeAttribute("tabindex")) : (t.setAttribute("disabled", ""), t.setAttribute("tabindex", "-1"));
            for (const t of e.querySelectorAll('[data-panzoom-action="zoomOut"]')) n ? (t.removeAttribute("disabled"), t.removeAttribute("tabindex")) : (t.setAttribute("disabled", ""), t.setAttribute("tabindex", "-1"));
            for (const t of e.querySelectorAll('[data-panzoom-action="toggleZoom"],[data-panzoom-action="iterateZoom"]')) {
                n || s ? (t.removeAttribute("disabled"), t.removeAttribute("tabindex")) : (t.setAttribute("disabled", ""), t.setAttribute("tabindex", "-1"));
                const e = t.querySelector("g");
                e && (e.style.display = s ? "" : "none")
            }
        }
        onDone(e, t) {
            var i;
            null === (i = t.panzoom) || void 0 === i || i.on("afterTransform", (() => {
                this.instance.isCurrentSlide(t) && this.onRefresh()
            })), this.instance.isCurrentSlide(t) && this.onRefresh()
        }
        createContainer() {
            const e = this.instance.container;
            if (!e) return null;
            const t = this.option("parentEl") || e;
            let i = t.querySelector("." + Ue);
            return i || (i = document.createElement("div"), E(i, Ue), t.prepend(i)), i.addEventListener("click", this.onClick, {
                passive: !1,
                capture: !0
            }), e && E(e, Ge), this.container = i, i
        }
        createEl(e) {
            const t = this.instance,
                i = t.carousel;
            if (!i) return null;
            if ("toggleFS" === e) return null;
            if ("fullscreen" === e && !se()) return null;
            let s = null;
            const o = i.slides.length || 0;
            let a = 0,
                r = 0;
            for (const e of i.slides)(e.panzoom || "image" === e.type) && a++, ("image" === e.type || e.downloadSrc) && r++;
            if (o < 2 && ["infobar", "prev", "next"].includes(e)) return s;
            if (void 0 !== We[e] && !a) return null;
            if ("download" === e && !r) return null;
            if ("thumbs" === e) {
                const e = t.plugins.Thumbs;
                if (!e || !e.isEnabled) return null
            }
            if ("slideshow" === e && (!i.plugins.Autoplay || o < 2)) return null;
            if (void 0 !== We[e]) {
                const t = We[e];
                s = document.createElement("button"), s.setAttribute("title", this.instance.localize(`{{${e.toUpperCase()}}}`)), E(s, "f-button"), t.action && (s.dataset.panzoomAction = t.action), t.change && (s.dataset.panzoomChange = JSON.stringify(t.change)), s.appendChild(n(this.instance.localize(t.icon)))
            } else {
                const t = (this.option("items") || [])[e];
                t && (s = n(this.instance.localize(t.tpl)), "function" == typeof t.click && s.addEventListener("click", (e => {
                    e.preventDefault(), e.stopPropagation(), "function" == typeof t.click && t.click.call(this, this, e)
                })))
            }
            const l = null == s ? void 0 : s.querySelector("svg");
            if (l)
                for (const [e, t] of Object.entries(Xe)) l.getAttribute(e) || l.setAttribute(e, String(t));
            return s
        }
        removeContainer() {
            const e = this.container;
            e && e.remove(), this.container = null, this.state = Ye.Disabled;
            const t = this.instance.container;
            t && C(t, Ge)
        }
        attach() {
            const e = this,
                t = e.instance;
            t.on("Carousel.initSlides", e.onReady), t.on("done", e.onDone), t.on(["reveal", "Carousel.change"], e.onChange), e.onReady(e.instance)
        }
        detach() {
            const e = this,
                t = e.instance;
            t.off("Carousel.initSlides", e.onReady), t.off("done", e.onDone), t.off(["reveal", "Carousel.change"], e.onChange), e.removeContainer()
        }
    }
    Object.defineProperty(Ve, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {
            absolute: "auto",
            display: {
                left: ["infobar"],
                middle: [],
                right: ["iterateZoom", "slideshow", "fullscreen", "thumbs", "close"]
            },
            enabled: "auto",
            items: {
                infobar: {
                    tpl: '<div class="fancybox__infobar" tabindex="-1"><span data-fancybox-current-index></span>/<span data-fancybox-count></span></div>'
                },
                download: {
                    tpl: '<a class="f-button" title="{{DOWNLOAD}}" data-fancybox-download href="javasript:;"><svg><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M7 11l5 5 5-5M12 4v12"/></svg></a>'
                },
                prev: {
                    tpl: '<button class="f-button" title="{{PREV}}" data-fancybox-prev><svg><path d="m15 6-6 6 6 6"/></svg></button>'
                },
                next: {
                    tpl: '<button class="f-button" title="{{NEXT}}" data-fancybox-next><svg><path d="m9 6 6 6-6 6"/></svg></button>'
                },
                slideshow: {
                    tpl: '<button class="f-button" title="{{TOGGLE_SLIDESHOW}}" data-fancybox-toggle-slideshow><svg><g><path d="M8 4v16l13 -8z"></path></g><g><path d="M8 4v15M17 4v15"/></g></svg></button>'
                },
                fullscreen: {
                    tpl: '<button class="f-button" title="{{TOGGLE_FULLSCREEN}}" data-fancybox-toggle-fullscreen><svg><g><path d="M4 8V6a2 2 0 0 1 2-2h2M4 16v2a2 2 0 0 0 2 2h2M16 4h2a2 2 0 0 1 2 2v2M16 20h2a2 2 0 0 0 2-2v-2"/></g><g><path d="M15 19v-2a2 2 0 0 1 2-2h2M15 5v2a2 2 0 0 0 2 2h2M5 15h2a2 2 0 0 1 2 2v2M5 9h2a2 2 0 0 0 2-2V5"/></g></svg></button>'
                },
                thumbs: {
                    tpl: '<button class="f-button" title="{{TOGGLE_THUMBS}}" data-fancybox-toggle-thumbs><svg><circle cx="5.5" cy="5.5" r="1"/><circle cx="12" cy="5.5" r="1"/><circle cx="18.5" cy="5.5" r="1"/><circle cx="5.5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18.5" cy="12" r="1"/><circle cx="5.5" cy="18.5" r="1"/><circle cx="12" cy="18.5" r="1"/><circle cx="18.5" cy="18.5" r="1"/></svg></button>'
                },
                close: {
                    tpl: '<button class="f-button" title="{{CLOSE}}" data-fancybox-close><svg><path d="m19.5 4.5-15 15M4.5 4.5l15 15"/></svg></button>'
                }
            },
            parentEl: null
        }
    });
    const Ze = {
            Hash: class extends _ {
                onReady() {
                    le = !1
                }
                onChange(e) {
                    ce && clearTimeout(ce);
                    const {
                        hash: t
                    } = ue(), {
                        hash: i
                    } = pe(), s = e.isOpeningSlide(e.getSlide());
                    s && (re = i === t ? "" : i), t && t !== i && (ce = setTimeout((() => {
                        try {
                            if (e.state === oe.Ready) {
                                let e = "replaceState";
                                s && !de && (e = "pushState", de = !0), window.history[e]({}, document.title, window.location.pathname + window.location.search + t)
                            }
                        } catch (e) {}
                    }), 300))
                }
                onClose(e) {
                    if (ce && clearTimeout(ce), !le && de) return de = !1, le = !1, void window.history.back();
                    if (!le) try {
                        window.history.replaceState({}, document.title, window.location.pathname + window.location.search + (re || ""))
                    } catch (e) {}
                }
                attach() {
                    const e = this.instance;
                    e.on("ready", this.onReady), e.on(["Carousel.ready", "Carousel.change"], this.onChange), e.on("close", this.onClose)
                }
                detach() {
                    const e = this.instance;
                    e.off("ready", this.onReady), e.off(["Carousel.ready", "Carousel.change"], this.onChange), e.off("close", this.onClose)
                }
                static parseURL() {
                    return pe()
                }
                static startFromUrl() {
                    he()
                }
                static destroy() {
                    window.removeEventListener("hashchange", me, !1)
                }
            },
            Html: ke,
            Images: be,
            Slideshow: Le,
            Thumbs: qe,
            Toolbar: Ve
        },
        Ke = "with-fancybox",
        Je = "hide-scrollbar",
        Qe = "--fancybox-scrollbar-compensate",
        et = "--fancybox-body-margin",
        tt = "aria-hidden",
        it = "is-using-tab",
        st = "is-animated",
        nt = "is-compact",
        ot = "is-loading",
        at = "is-opening",
        rt = "has-caption",
        lt = "disabled",
        dt = "tabindex",
        ct = "download",
        ut = "href",
        pt = "src",
        ht = e => "string" == typeof e,
        ft = function() {
            var e = window.getSelection();
            return !!e && "Range" === e.type
        };
    let mt, gt = null,
        vt = null,
        bt = 0,
        yt = 0,
        wt = 0,
        xt = 0;
    const Tt = new Map;
    let St = 0;
    class Ct extends g {
        get isIdle() {
            return this.idle
        }
        get isCompact() {
            return this.option("compact")
        }
        constructor(e = [], t = {}, i = {}) {
            super(t), Object.defineProperty(this, "userSlides", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: []
            }), Object.defineProperty(this, "userPlugins", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: {}
            }), Object.defineProperty(this, "idle", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: !1
            }), Object.defineProperty(this, "idleTimer", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            }), Object.defineProperty(this, "clickTimer", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            }), Object.defineProperty(this, "pwt", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: 0
            }), Object.defineProperty(this, "ignoreFocusChange", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: !1
            }), Object.defineProperty(this, "startedFs", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: !1
            }), Object.defineProperty(this, "state", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: oe.Init
            }), Object.defineProperty(this, "id", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: 0
            }), Object.defineProperty(this, "container", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            }), Object.defineProperty(this, "caption", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            }), Object.defineProperty(this, "footer", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            }), Object.defineProperty(this, "carousel", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            }), Object.defineProperty(this, "lastFocus", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: null
            }), Object.defineProperty(this, "prevMouseMoveEvent", {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: void 0
            }), mt || (mt = se()), this.id = t.id || ++St, Tt.set(this.id, this), this.userSlides = e, this.userPlugins = i, queueMicrotask((() => {
                this.init()
            }))
        }
        init() {
            if (this.state === oe.Destroy) return;
            this.state = oe.Init, this.attachPlugins(Object.assign(Object.assign({}, Ct.Plugins), this.userPlugins)), this.emit("init"), this.emit("attachPlugins"), !0 === this.option("hideScrollbar") && (() => {
                if (!Q) return;
                const e = document,
                    t = e.body,
                    i = e.documentElement;
                if (t.classList.contains(Je)) return;
                let s = window.innerWidth - i.getBoundingClientRect().width;
                const n = parseFloat(window.getComputedStyle(t).marginRight);
                s < 0 && (s = 0), i.style.setProperty(Qe, `${s}px`), n && t.style.setProperty(et, `${n}px`), t.classList.add(Je)
            })(), this.initLayout(), this.scale();
            const e = () => {
                this.initCarousel(this.userSlides), this.state = oe.Ready, this.attachEvents(), this.emit("ready"), setTimeout((() => {
                    this.container && this.container.setAttribute(tt, "false")
                }), 16)
            };
            this.option("Fullscreen.autoStart") && mt && !mt.isFullscreen() ? mt.request().then((() => {
                this.startedFs = !0, e()
            })).catch((() => e())) : e()
        }
        initLayout() {
            var e, t;
            const i = this.option("parentEl") || document.body,
                s = n(this.localize(this.option("tpl.main") || ""));
            if (s) {
                if (s.setAttribute("id", `fancybox-${this.id}`), s.setAttribute("aria-label", this.localize("{{MODAL}}")), s.classList.toggle(nt, this.isCompact), E(s, this.option("mainClass") || ""), E(s, at), this.container = s, this.footer = s.querySelector(".fancybox__footer"), i.appendChild(s), E(document.documentElement, Ke), gt && vt || (gt = document.createElement("span"), E(gt, "fancybox-focus-guard"), gt.setAttribute(dt, "0"), gt.setAttribute(tt, "true"), gt.setAttribute("aria-label", "Focus guard"), vt = gt.cloneNode(), null === (e = s.parentElement) || void 0 === e || e.insertBefore(gt, s), null === (t = s.parentElement) || void 0 === t || t.append(vt)), s.addEventListener("mousedown", (e => {
                        bt = e.pageX, yt = e.pageY, C(s, it)
                    })), this.option("closeExisting"))
                    for (const e of Tt.values()) e.id !== this.id && e.close();
                else this.option("animated") && (E(s, st), setTimeout((() => {
                    this.isClosing() || C(s, st)
                }), 350));
                this.emit("initLayout")
            }
        }
        initCarousel(e) {
            const t = this.container;
            if (!t) return;
            const s = t.querySelector(".fancybox__carousel");
            if (!s) return;
            const n = this.carousel = new K(s, h({}, {
                slides: e,
                transition: "fade",
                Panzoom: {
                    lockAxis: this.option("dragToClose") ? "xy" : "x",
                    infinite: !!this.option("dragToClose") && "y"
                },
                Dots: !1,
                Navigation: {
                    classes: {
                        container: "fancybox__nav",
                        button: "f-button",
                        isNext: "is-next",
                        isPrev: "is-prev"
                    }
                },
                initialPage: this.option("startIndex"),
                l10n: this.option("l10n")
            }, this.option("Carousel") || {}));
            n.on("*", ((e, t, ...i) => {
                this.emit(`Carousel.${t}`, e, ...i)
            })), n.on(["ready", "change"], (() => {
                this.manageCaption()
            })), this.on("Carousel.removeSlide", ((e, t, i) => {
                this.clearContent(i), i.state = void 0
            })), n.on("Panzoom.touchStart", (() => {
                var e, t;
                this.isCompact || this.endIdle(), (null === (e = document.activeElement) || void 0 === e ? void 0 : e.closest(".f-thumbs")) && (null === (t = this.container) || void 0 === t || t.focus())
            })), n.on("settle", (() => {
                this.idleTimer || this.isCompact || !this.option("idle") || this.setIdle(), this.option("autoFocus") && !this.isClosing && this.checkFocus()
            })), this.option("dragToClose") && (n.on("Panzoom.afterTransform", ((e, t) => {
                const s = this.getSlide();
                if (s && i(s.el)) return;
                const n = this.container;
                if (n) {
                    const e = Math.abs(t.current.f),
                        i = e < 1 ? "" : Math.max(.5, Math.min(1, 1 - e / t.contentRect.fitHeight * 1.5));
                    n.style.setProperty("--fancybox-ts", i ? "0s" : ""), n.style.setProperty("--fancybox-opacity", i + "")
                }
            })), n.on("Panzoom.touchEnd", ((e, t, s) => {
                var n;
                const o = this.getSlide();
                if (o && i(o.el)) return;
                if (t.isMobile && document.activeElement && -1 !== ["TEXTAREA", "INPUT"].indexOf(null === (n = document.activeElement) || void 0 === n ? void 0 : n.nodeName)) return;
                const a = Math.abs(t.dragOffset.y);
                "y" === t.lockedAxis && (a >= 200 || a >= 50 && t.dragOffset.time < 300) && (s && s.cancelable && s.preventDefault(), this.close(s, "f-throwOut" + (t.current.f < 0 ? "Up" : "Down")))
            }))), n.on("change", (e => {
                var t;
                let i = null === (t = this.getSlide()) || void 0 === t ? void 0 : t.triggerEl;
                if (i) {
                    const t = new CustomEvent("slideTo", {
                        bubbles: !0,
                        cancelable: !0,
                        detail: e.page
                    });
                    i.dispatchEvent(t)
                }
            })), n.on(["refresh", "change"], (e => {
                const t = this.container;
                if (!t) return;
                for (const i of t.querySelectorAll("[data-fancybox-current-index]")) i.innerHTML = e.page + 1;
                for (const i of t.querySelectorAll("[data-fancybox-count]")) i.innerHTML = e.pages.length;
                if (!e.isInfinite) {
                    for (const i of t.querySelectorAll("[data-fancybox-next]")) e.page < e.pages.length - 1 ? (i.removeAttribute(lt), i.removeAttribute(dt)) : (i.setAttribute(lt, ""), i.setAttribute(dt, "-1"));
                    for (const i of t.querySelectorAll("[data-fancybox-prev]")) e.page > 0 ? (i.removeAttribute(lt), i.removeAttribute(dt)) : (i.setAttribute(lt, ""), i.setAttribute(dt, "-1"))
                }
                const i = this.getSlide();
                if (!i) return;
                let s = i.downloadSrc || "";
                s || "image" !== i.type || i.error || !ht(i.src) || (s = i.src);
                for (const e of t.querySelectorAll("[data-fancybox-download]")) {
                    const t = i.downloadFilename;
                    s ? (e.removeAttribute(lt), e.removeAttribute(dt), e.setAttribute(ut, s), e.setAttribute(ct, t || s), e.setAttribute("target", "_blank")) : (e.setAttribute(lt, ""), e.setAttribute(dt, "-1"), e.removeAttribute(ut), e.removeAttribute(ct))
                }
            })), this.emit("initCarousel")
        }
        attachEvents() {
            const e = this,
                t = e.container;
            if (!t) return;
            t.addEventListener("click", e.onClick, {
                passive: !1,
                capture: !1
            }), t.addEventListener("wheel", e.onWheel, {
                passive: !1,
                capture: !1
            }), document.addEventListener("keydown", e.onKeydown, {
                passive: !1,
                capture: !0
            }), document.addEventListener("visibilitychange", e.onVisibilityChange, !1), document.addEventListener("mousemove", e.onMousemove), e.option("trapFocus") && document.addEventListener("focus", e.onFocus, !0), window.addEventListener("resize", e.onResize);
            const i = window.visualViewport;
            i && (i.addEventListener("scroll", e.onResize), i.addEventListener("resize", e.onResize))
        }
        detachEvents() {
            const e = this,
                t = e.container;
            if (!t) return;
            document.removeEventListener("keydown", e.onKeydown, {
                passive: !1,
                capture: !0
            }), t.removeEventListener("wheel", e.onWheel, {
                passive: !1,
                capture: !1
            }), t.removeEventListener("click", e.onClick, {
                passive: !1,
                capture: !1
            }), document.removeEventListener("mousemove", e.onMousemove), window.removeEventListener("resize", e.onResize);
            const i = window.visualViewport;
            i && (i.removeEventListener("resize", e.onResize), i.removeEventListener("scroll", e.onResize)), document.removeEventListener("visibilitychange", e.onVisibilityChange, !1), document.removeEventListener("focus", e.onFocus, !0)
        }
        scale() {
            const e = this.container;
            if (!e) return;
            const t = window.visualViewport,
                i = Math.max(1, (null == t ? void 0 : t.scale) || 1);
            let s = "",
                n = "",
                o = "";
            if (t && i > 1) {
                let e = `${t.offsetLeft}px`,
                    a = `${t.offsetTop}px`;
                s = t.width * i + "px", n = t.height * i + "px", o = `translate3d(${e}, ${a}, 0) scale(${1/i})`
            }
            e.style.transform = o, e.style.width = s, e.style.height = n
        }
        onClick(e) {
            var t;
            const {
                container: i,
                isCompact: s
            } = this;
            if (!i || this.isClosing()) return;
            !s && this.option("idle") && this.resetIdle();
            const n = e.composedPath()[0];
            if (n.closest(".fancybox-spinner") || n.closest("[data-fancybox-close]")) return e.preventDefault(), void this.close(e);
            if (n.closest("[data-fancybox-prev]")) return e.preventDefault(), void this.prev();
            if (n.closest("[data-fancybox-next]")) return e.preventDefault(), void this.next();
            if ("click" === e.type && 0 === e.detail) return;
            if (Math.abs(e.pageX - bt) > 30 || Math.abs(e.pageY - yt) > 30) return;
            const o = document.activeElement;
            if (ft() && o && i.contains(o)) return;
            if (s && "image" === (null === (t = this.getSlide()) || void 0 === t ? void 0 : t.type)) return void(this.clickTimer ? (clearTimeout(this.clickTimer), this.clickTimer = null) : this.clickTimer = setTimeout((() => {
                this.toggleIdle(), this.clickTimer = null
            }), 350));
            if (this.emit("click", e), e.defaultPrevented) return;
            let a = !1;
            if (n.closest(".fancybox__content")) {
                if (o) {
                    if (o.closest("[contenteditable]")) return;
                    n.matches(te) || o.blur()
                }
                if (ft()) return;
                a = this.option("contentClick")
            } else n.closest(".fancybox__carousel") && !n.matches(te) && (a = this.option("backdropClick"));
            "close" === a ? (e.preventDefault(), this.close(e)) : "next" === a ? (e.preventDefault(), this.next()) : "prev" === a && (e.preventDefault(), this.prev())
        }
        onWheel(e) {
            const t = e.target;
            let i = this.option("wheel", e);
            t.closest(".fancybox__thumbs") && (i = "slide");
            const n = "slide" === i,
                o = [-e.deltaX || 0, -e.deltaY || 0, -e.detail || 0].reduce((function(e, t) {
                    return Math.abs(t) > Math.abs(e) ? t : e
                })),
                a = Math.max(-1, Math.min(1, o)),
                r = Date.now();
            this.pwt && r - this.pwt < 300 ? n && e.preventDefault() : (this.pwt = r, this.emit("wheel", e, a), e.defaultPrevented || ("close" === i ? (e.preventDefault(), this.close(e)) : "slide" === i && (s(t) || (e.preventDefault(), this[a > 0 ? "prev" : "next"]()))))
        }
        onScroll() {
            window.scrollTo(wt, xt)
        }
        onKeydown(e) {
            if (!this.isTopmost()) return;
            this.isCompact || !this.option("idle") || this.isClosing() || this.resetIdle();
            const t = e.key,
                i = this.option("keyboard");
            if (!i) return;
            const s = e.composedPath()[0],
                n = document.activeElement && document.activeElement.classList,
                o = n && n.contains("f-button") || s.dataset.carouselPage || s.dataset.carouselIndex;
            if ("Escape" !== t && !o && S(s) && (s.isContentEditable || -1 !== ["TEXTAREA", "OPTION", "INPUT", "SELECT", "VIDEO"].indexOf(s.nodeName))) return;
            if ("Tab" === e.key ? E(this.container, it) : C(this.container, it), e.ctrlKey || e.altKey || e.shiftKey) return;
            this.emit("keydown", t, e);
            const a = i[t];
            a && "function" == typeof this[a] && (e.preventDefault(), this[a]())
        }
        onResize() {
            const e = this.container;
            if (!e) return;
            const t = this.isCompact;
            e.classList.toggle(nt, t), this.manageCaption(this.getSlide()), this.isCompact ? this.clearIdle() : this.endIdle(), this.scale(), this.emit("resize")
        }
        onFocus(e) {
            this.isTopmost() && this.checkFocus(e)
        }
        onMousemove(e) {
            this.prevMouseMoveEvent = e, !this.isCompact && this.option("idle") && this.resetIdle()
        }
        onVisibilityChange() {
            "visible" === document.visibilityState ? this.checkFocus() : this.endIdle()
        }
        manageCloseBtn(e) {
            const t = this.optionFor(e, "closeButton") || !1;
            if ("auto" === t) {
                const e = this.plugins.Toolbar;
                if (e && e.state === Ye.Ready) return
            }
            if (!t) return;
            if (!e.contentEl || e.closeBtnEl) return;
            const i = this.option("tpl.closeButton");
            if (i) {
                const t = n(this.localize(i));
                e.closeBtnEl = e.contentEl.appendChild(t), e.el && E(e.el, "has-close-btn")
            }
        }
        manageCaption(e) {
            var t, i;
            const s = "fancybox__caption",
                n = this.container;
            if (!n) return;
            C(n, rt);
            const o = this.isCompact || this.option("commonCaption"),
                a = !o;
            if (this.caption && this.stop(this.caption), a && this.caption && (this.caption.remove(), this.caption = null), o && !this.caption)
                for (const e of (null === (t = this.carousel) || void 0 === t ? void 0 : t.slides) || []) e.captionEl && (e.captionEl.remove(), e.captionEl = void 0, C(e.el, rt), null === (i = e.el) || void 0 === i || i.removeAttribute("aria-labelledby"));
            if (e || (e = this.getSlide()), !e || o && !this.isCurrentSlide(e)) return;
            const r = e.el;
            let l = this.optionFor(e, "caption", "");
            if (!l) return void(o && this.caption && this.animate(this.caption, "f-fadeOut", (() => {
                this.caption && (this.caption.innerHTML = "")
            })));
            let d = null;
            if (a) {
                if (d = e.captionEl || null, r && !d) {
                    const t = `fancybox__caption_${this.id}_${e.index}`;
                    d = document.createElement("div"), E(d, s), d.setAttribute("id", t), e.captionEl = r.appendChild(d), E(r, rt), r.setAttribute("aria-labelledby", t)
                }
            } else d = this.caption, d || (d = n.querySelector("." + s)), d || (d = document.createElement("div"), d.dataset.fancyboxCaption = "", E(d, s), (this.footer || n).prepend(d)), E(n, rt), this.caption = d;
            d && (d.innerHTML = "", ht(l) || "number" == typeof l ? d.innerHTML = l + "" : l instanceof HTMLElement && d.appendChild(l))
        }
        checkFocus(e) {
            this.focus(e)
        }
        focus(e) {
            var t;
            if (this.ignoreFocusChange) return;
            const i = document.activeElement || null,
                s = (null == e ? void 0 : e.target) || null,
                n = this.container,
                o = null === (t = this.carousel) || void 0 === t ? void 0 : t.viewport;
            if (!n || !o) return;
            if (!e && i && n.contains(i)) return;
            const a = this.getSlide(),
                r = a && a.state === ae.Ready ? a.el : null;
            if (!r || r.contains(i) || n === i) return;
            e && e.cancelable && e.preventDefault(), this.ignoreFocusChange = !0;
            const l = Array.from(n.querySelectorAll(te));
            let d = [],
                c = null;
            for (let e of l) {
                const t = !e.offsetParent || !!e.closest('[aria-hidden="true"]'),
                    i = r && r.contains(e),
                    s = !o.contains(e);
                if (e === n || (i || s) && !t) {
                    d.push(e);
                    const t = e.dataset.origTabindex;
                    void 0 !== t && t && (e.tabIndex = parseFloat(t)), e.removeAttribute("data-orig-tabindex"), !e.hasAttribute("autoFocus") && c || (c = e)
                } else {
                    const t = void 0 === e.dataset.origTabindex ? e.getAttribute("tabindex") || "" : e.dataset.origTabindex;
                    t && (e.dataset.origTabindex = t), e.tabIndex = -1
                }
            }
            let u = null;
            e ? (!s || d.indexOf(s) < 0) && (u = c || n, d.length && (i === vt ? u = d[0] : this.lastFocus !== n && i !== gt || (u = d[d.length - 1]))) : u = a && "image" === a.type ? n : c || n, u && ie(u), this.lastFocus = document.activeElement, this.ignoreFocusChange = !1
        }
        next() {
            const e = this.carousel;
            e && e.pages.length > 1 && e.slideNext()
        }
        prev() {
            const e = this.carousel;
            e && e.pages.length > 1 && e.slidePrev()
        }
        jumpTo(...e) {
            this.carousel && this.carousel.slideTo(...e)
        }
        isTopmost() {
            var e;
            return (null === (e = Ct.getInstance()) || void 0 === e ? void 0 : e.id) == this.id
        }
        animate(e = null, t = "", i) {
            if (!e || !t) return void(i && i());
            this.stop(e);
            const s = n => {
                n.target === e && e.dataset.animationName && (e.removeEventListener("animationend", s), delete e.dataset.animationName, i && i(), C(e, t))
            };
            e.dataset.animationName = t, e.addEventListener("animationend", s), E(e, t)
        }
        stop(e) {
            e && e.dispatchEvent(new CustomEvent("animationend", {
                bubbles: !1,
                cancelable: !0,
                currentTarget: e
            }))
        }
        setContent(e, t = "", i = !0) {
            if (this.isClosing()) return;
            const s = e.el;
            if (!s) return;
            let o = null;
            if (S(t) ? o = t : (o = n(t + ""), S(o) || (o = document.createElement("div"), o.innerHTML = t + "")), ["img", "picture", "iframe", "video", "audio"].includes(o.nodeName.toLowerCase())) {
                const e = document.createElement("div");
                e.appendChild(o), o = e
            }
            S(o) && e.filter && !e.error && (o = o.querySelector(e.filter)), o && S(o) ? (E(o, "fancybox__content"), e.id && o.setAttribute("id", e.id), s.classList.add(`has-${e.error?"error":e.type||"unknown"}`), s.prepend(o), "none" === o.style.display && (o.style.display = ""), "none" === getComputedStyle(o).getPropertyValue("display") && (o.style.display = e.display || this.option("defaultDisplay") || "flex"), e.contentEl = o, i && this.revealContent(e), this.manageCloseBtn(e), this.manageCaption(e)) : this.setError(e, "{{ELEMENT_NOT_FOUND}}")
        }
        revealContent(e, t) {
            const i = e.el,
                s = e.contentEl;
            i && s && (this.emit("reveal", e), this.hideLoading(e), e.state = ae.Opening, (t = this.isOpeningSlide(e) ? void 0 === t ? this.optionFor(e, "showClass") : t : "f-fadeIn") ? this.animate(s, t, (() => {
                this.done(e)
            })) : this.done(e))
        }
        done(e) {
            this.isClosing() || (e.state = ae.Ready, this.emit("done", e), E(e.el, "is-done"), this.isCurrentSlide(e) && this.option("autoFocus") && queueMicrotask((() => {
                var t;
                null === (t = e.panzoom) || void 0 === t || t.updateControls(), this.option("autoFocus") && this.focus()
            })), this.isOpeningSlide(e) && (C(this.container, at), !this.isCompact && this.option("idle") && this.setIdle()))
        }
        isCurrentSlide(e) {
            const t = this.getSlide();
            return !(!e || !t) && t.index === e.index
        }
        isOpeningSlide(e) {
            var t, i;
            return null === (null === (t = this.carousel) || void 0 === t ? void 0 : t.prevPage) && e && e.index === (null === (i = this.getSlide()) || void 0 === i ? void 0 : i.index)
        }
        showLoading(e) {
            e.state = ae.Loading;
            const t = e.el;
            t && (E(t, ot), this.emit("loading", e), e.spinnerEl || setTimeout((() => {
                if (!this.isClosing() && !e.spinnerEl && e.state === ae.Loading) {
                    let i = n(T);
                    E(i, "fancybox-spinner"), e.spinnerEl = i, t.prepend(i), this.animate(i, "f-fadeIn")
                }
            }), 250))
        }
        hideLoading(e) {
            const t = e.el;
            if (!t) return;
            const i = e.spinnerEl;
            this.isClosing() ? null == i || i.remove() : (C(t, ot), i && this.animate(i, "f-fadeOut", (() => {
                i.remove()
            })), e.state === ae.Loading && (this.emit("loaded", e), e.state = ae.Ready))
        }
        setError(e, t) {
            if (this.isClosing()) return;
            const i = new Event("error", {
                bubbles: !0,
                cancelable: !0
            });
            if (this.emit("error", i, e), i.defaultPrevented) return;
            e.error = t, this.hideLoading(e), this.clearContent(e);
            const s = document.createElement("div");
            s.classList.add("fancybox-error"), s.innerHTML = this.localize(t || "<p>{{ERROR}}</p>"), this.setContent(e, s)
        }
        clearContent(e) {
            if (void 0 === e.state) return;
            this.emit("clearContent", e), e.contentEl && (e.contentEl.remove(), e.contentEl = void 0);
            const t = e.el;
            t && (C(t, "has-error"), C(t, "has-unknown"), C(t, `has-${e.type||"unknown"}`)), e.closeBtnEl && e.closeBtnEl.remove(), e.closeBtnEl = void 0, e.captionEl && e.captionEl.remove(), e.captionEl = void 0, e.spinnerEl && e.spinnerEl.remove(), e.spinnerEl = void 0
        }
        getSlide() {
            var e;
            const t = this.carousel;
            return (null === (e = null == t ? void 0 : t.pages[null == t ? void 0 : t.page]) || void 0 === e ? void 0 : e.slides[0]) || void 0
        }
        close(e, t) {
            if (this.isClosing()) return;
            const i = new Event("shouldClose", {
                bubbles: !0,
                cancelable: !0
            });
            if (this.emit("shouldClose", i, e), i.defaultPrevented) return;
            e && e.cancelable && (e.preventDefault(), e.stopPropagation());
            const s = () => {
                this.proceedClose(e, t)
            };
            this.startedFs && mt && mt.isFullscreen() ? Promise.resolve(mt.exit()).then((() => s())) : s()
        }
        clearIdle() {
            this.idleTimer && clearTimeout(this.idleTimer), this.idleTimer = null
        }
        setIdle(e = !1) {
            const t = () => {
                this.clearIdle(), this.idle = !0, E(this.container, "is-idle"), this.emit("setIdle")
            };
            if (this.clearIdle(), !this.isClosing())
                if (e) t();
                else {
                    const e = this.option("idle");
                    e && (this.idleTimer = setTimeout(t, e))
                }
        }
        endIdle() {
            this.clearIdle(), this.idle && !this.isClosing() && (this.idle = !1, C(this.container, "is-idle"), this.emit("endIdle"))
        }
        resetIdle() {
            this.endIdle(), this.setIdle()
        }
        toggleIdle() {
            this.idle ? this.endIdle() : this.setIdle(!0)
        }
        toggleFullscreen() {
            mt && (mt.isFullscreen() ? mt.exit() : mt.request().then((() => {
                this.startedFs = !0
            })))
        }
        isClosing() {
            return [oe.Closing, oe.CustomClosing, oe.Destroy].includes(this.state)
        }
        proceedClose(e, t) {
            var i, s;
            this.state = oe.Closing, this.clearIdle(), this.detachEvents();
            const n = this.container,
                o = this.carousel,
                a = this.getSlide(),
                r = a && this.option("placeFocusBack") ? a.triggerEl || this.option("triggerEl") : null;
            if (r && (J(r) ? ie(r) : r.focus()), n && (C(n, at), E(n, "is-closing"), n.setAttribute(tt, "true"), this.option("animated") && E(n, st), n.style.pointerEvents = "none"), o) {
                o.clearTransitions(), null === (i = o.panzoom) || void 0 === i || i.destroy(), null === (s = o.plugins.Navigation) || void 0 === s || s.detach();
                for (const e of o.slides) {
                    e.state = ae.Closing, this.hideLoading(e);
                    const t = e.contentEl;
                    t && this.stop(t);
                    const i = null == e ? void 0 : e.panzoom;
                    i && (i.stop(), i.detachEvents(), i.detachObserver()), this.isCurrentSlide(e) || o.emit("removeSlide", e)
                }
            }
            wt = window.scrollX, xt = window.scrollY, window.addEventListener("scroll", this.onScroll), this.emit("close", e), this.state !== oe.CustomClosing ? (void 0 === t && a && (t = this.optionFor(a, "hideClass")), t && a ? (this.animate(a.contentEl, t, (() => {
                o && o.emit("removeSlide", a)
            })), setTimeout((() => {
                this.destroy()
            }), 500)) : this.destroy()) : setTimeout((() => {
                this.destroy()
            }), 500)
        }
        destroy() {
            var e;
            if (this.state === oe.Destroy) return;
            window.removeEventListener("scroll", this.onScroll), this.state = oe.Destroy, null === (e = this.carousel) || void 0 === e || e.destroy();
            const t = this.container;
            t && t.remove(), Tt.delete(this.id);
            const i = Ct.getInstance();
            i ? i.focus() : (gt && (gt.remove(), gt = null), vt && (vt.remove(), vt = null), C(document.documentElement, Ke), (() => {
                if (!Q) return;
                const e = document,
                    t = e.body;
                t.classList.remove(Je), t.style.setProperty(et, ""), e.documentElement.style.setProperty(Qe, "")
            })(), this.emit("destroy"))
        }
        static bind(e, t, i) {
            if (!Q) return;
            let s, n = "",
                o = {};
            if (void 0 === e ? s = document.body : ht(e) ? (s = document.body, n = e, "object" == typeof t && (o = t || {})) : (s = e, ht(t) && (n = t), "object" == typeof i && (o = i || {})), !s || !S(s)) return;
            n = n || "[data-fancybox]";
            const a = Ct.openers.get(s) || new Map;
            a.set(n, o), Ct.openers.set(s, a), 1 === a.size && s.addEventListener("click", Ct.fromEvent)
        }
        static unbind(e, t) {
            let i, s = "";
            if (ht(e) ? (i = document.body, s = e) : (i = e, ht(t) && (s = t)), !i) return;
            const n = Ct.openers.get(i);
            n && s && n.delete(s), s && n || (Ct.openers.delete(i), i.removeEventListener("click", Ct.fromEvent))
        }
        static destroy() {
            let e;
            for (; e = Ct.getInstance();) e.destroy();
            for (const e of Ct.openers.keys()) e.removeEventListener("click", Ct.fromEvent);
            Ct.openers = new Map
        }
        static fromEvent(e) {
            if (e.defaultPrevented) return;
            if (e.button && 0 !== e.button) return;
            if (e.ctrlKey || e.metaKey || e.shiftKey) return;
            let t = e.composedPath()[0];
            const i = t.closest("[data-fancybox-trigger]");
            if (i) {
                const e = i.dataset.fancyboxTrigger || "",
                    s = document.querySelectorAll(`[data-fancybox="${e}"]`),
                    n = parseInt(i.dataset.fancyboxIndex || "", 10) || 0;
                t = s[n] || t
            }
            if (!(t && t instanceof Element)) return;
            let s, n, o, a;
            if ([...Ct.openers].reverse().find((([e, i]) => !(!e.contains(t) || ![...i].reverse().find((([i, r]) => {
                    let l = t.closest(i);
                    return !!l && (s = e, n = i, o = l, a = r, !0)
                }))))), !s || !n || !o) return;
            a = a || {}, e.preventDefault(), t = o;
            let r = [],
                l = h({}, ne, a);
            l.event = e, l.triggerEl = t, l.delegate = i;
            const d = l.groupAll,
                c = l.groupAttr,
                u = c && t ? t.getAttribute(`${c}`) : "";
            if ((!t || u || d) && (r = [].slice.call(s.querySelectorAll(n))), t && !d && (r = u ? r.filter((e => e.getAttribute(`${c}`) === u)) : [t]), !r.length) return;
            const p = Ct.getInstance();
            return p && p.options.triggerEl && r.indexOf(p.options.triggerEl) > -1 ? void 0 : (t && (l.startIndex = r.indexOf(t)), Ct.fromNodes(r, l))
        }
        static fromSelector(e, t, i) {
            let s = null,
                n = "",
                o = {};
            if (ht(e) ? (s = document.body, n = e, "object" == typeof t && (o = t || {})) : e instanceof HTMLElement && ht(t) && (s = e, n = t, "object" == typeof i && (o = i || {})), !s || !n) return !1;
            const a = Ct.openers.get(s);
            return !!a && (o = h({}, a.get(n) || {}, o), !!o && Ct.fromNodes(Array.from(s.querySelectorAll(n)), o))
        }
        static fromNodes(e, t) {
            t = h({}, ne, t || {});
            const i = [];
            for (const s of e) {
                const e = s.dataset || {},
                    n = e.src || s.getAttribute(ut) || s.getAttribute("currentSrc") || s.getAttribute(pt) || void 0;
                let o;
                const a = t.delegate;
                let r;
                a && i.length === t.startIndex && (o = a instanceof HTMLImageElement ? a : a.querySelector("img:not([aria-hidden])")), o || (o = s instanceof HTMLImageElement ? s : s.querySelector("img:not([aria-hidden])")), o && (r = o.currentSrc || o.src || void 0, !r && o.dataset && (r = o.dataset.lazySrc || o.dataset.src || void 0));
                const l = {
                    src: n,
                    triggerEl: s,
                    thumbEl: o,
                    thumbElSrc: r,
                    thumbSrc: r
                };
                for (const t in e) {
                    let i = e[t] + "";
                    i = "false" !== i && ("true" === i || i), l[t] = i
                }
                i.push(l)
            }
            return new Ct(i, t)
        }
        static getInstance(e) {
            return e ? Tt.get(e) : Array.from(Tt.values()).reverse().find((e => !e.isClosing() && e)) || null
        }
        static getSlide() {
            var e;
            return (null === (e = Ct.getInstance()) || void 0 === e ? void 0 : e.getSlide()) || null
        }
        static show(e = [], t = {}) {
            return new Ct(e, t)
        }
        static next() {
            const e = Ct.getInstance();
            e && e.next()
        }
        static prev() {
            const e = Ct.getInstance();
            e && e.prev()
        }
        static close(e = !0, ...t) {
            if (e)
                for (const e of Tt.values()) e.close(...t);
            else {
                const e = Ct.getInstance();
                e && e.close(...t)
            }
        }
    }
    Object.defineProperty(Ct, "version", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: "5.0.36"
    }), Object.defineProperty(Ct, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: ne
    }), Object.defineProperty(Ct, "Plugins", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ze
    }), Object.defineProperty(Ct, "openers", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: new Map
    }), e.Carousel = K, e.Fancybox = Ct, e.Panzoom = I
})),
function(e) {
    var t;
    if ("function" == typeof define && define.amd) define(["jquery"], e);
    else if ("object" == typeof exports) {
        try {
            t = require("jquery")
        } catch (e) {}
        module.exports = e(t)
    } else {
        var i = window.Cookies,
            s = window.Cookies = e(window.jQuery);
        s.noConflict = function() {
            return window.Cookies = i, s
        }
    }
}((function(e) {
    var t = /\+/g;

    function i(e) {
        return l.raw ? e : encodeURIComponent(e)
    }

    function s(e) {
        return l.raw ? e : decodeURIComponent(e)
    }

    function n(e) {
        return i(l.json ? JSON.stringify(e) : String(e))
    }

    function o(e, i) {
        var s = l.raw ? e : function(e) {
            0 === e.indexOf('"') && (e = e.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, "\\"));
            try {
                return e = decodeURIComponent(e.replace(t, " ")), l.json ? JSON.parse(e) : e
            } catch (e) {}
        }(e);
        return r(i) ? i(s) : s
    }

    function a() {
        for (var e, t, i = 0, s = {}; i < arguments.length; i++)
            for (e in t = arguments[i]) s[e] = t[e];
        return s
    }

    function r(e) {
        return "[object Function]" === Object.prototype.toString.call(e)
    }
    var l = function(e, t, d) {
        if (arguments.length > 1 && !r(t)) {
            if ("number" == typeof(d = a(l.defaults, d)).expires) {
                var c = d.expires,
                    u = d.expires = new Date;
                u.setMilliseconds(u.getMilliseconds() + 864e5 * c)
            }
            return document.cookie = [i(e), "=", n(t), d.expires ? "; expires=" + d.expires.toUTCString() : "", d.path ? "; path=" + d.path : "", d.domain ? "; domain=" + d.domain : "", d.secure ? "; secure" : ""].join("")
        }
        for (var p = e ? void 0 : {}, h = document.cookie ? document.cookie.split("; ") : [], f = 0, m = h.length; f < m; f++) {
            var g = h[f].split("="),
                v = s(g.shift()),
                b = g.join("=");
            if (e === v) {
                p = o(b, t);
                break
            }
            e || void 0 === (b = o(b)) || (p[v] = b)
        }
        return p
    };
    return l.get = l.set = l, l.defaults = {}, l.remove = function(e, t) {
        return l(e, "", a(t, {
            expires: -1
        })), !l(e)
    }, e && (e.cookie = l, e.removeCookie = l.remove), l
})), Number.formatFunctions = {
        count: 0
    }, Number.prototype.NaNstring = "NaN", Number.prototype.posInfinity = "Infinity", Number.prototype.negInfinity = "-Infinity", Number.prototype.conditionRE = /\[(>=|<=|=|>|<)([0-9\.]+)\]/, Number.prototype.numberFormat = function(e, t) {
        return isNaN(this) ? Number.prototype.NaNstring : this == 1 / 0 ? Number.prototype.posInfinity : this == -1 / 0 ? Number.prototype.negInfinity : (null == Number.formatFunctions[e] && Number.createNewFormat(e), this[Number.formatFunctions[e]](t))
    }, Number.createNewFormat = function(format) {
        var funcName = "format" + Number.formatFunctions.count++;
        Number.formatFunctions[format] = funcName;
        var code = "Number.prototype." + funcName + " = function(context){\n",
            formats = format.split(";"),
            equalConditionsCode = "",
            otherConditionsCode = "",
            rulesWithoutConditionsCount = 0,
            defaultRuleFormat = "###.##";
        if (formats.length < 2 && null == format.match(Number.prototype.conditionRE)) code += Number.createTerminalFormat(format);
        else {
            for (var i = 0, format; format = formats[i]; i++)
                if (null !== (result = format.match(Number.prototype.conditionRE))) {
                    var newFormat = format.replace(result[0], "");
                    "=" == result[1] ? equalConditionsCode += Number.createConditionCode(result[1], result[2], newFormat) : otherConditionsCode += Number.createConditionCode(result[1], result[2], newFormat)
                } else {
                    switch (rulesWithoutConditionsCount) {
                        case 0:
                            defaultRuleFormat = format, otherConditionsCode += Number.createConditionCode(">=", 0, format);
                            break;
                        case 1:
                            otherConditionsCode += Number.createConditionCode("<", 0, format);
                            break;
                        case 2:
                            equalConditionsCode += Number.createConditionCode("=", 0, format);
                            break;
                        default:
                            equalConditionsCode = "throw 'Too many semicolons in format string';" + equalConditionsCode
                    }
                    rulesWithoutConditionsCount++
                }
            1 == rulesWithoutConditionsCount ? otherConditionsCode += Number.createConditionCode("<", 0, defaultRuleFormat) : 0 == rulesWithoutConditionsCount && (otherConditionsCode += Number.createConditionCode("all", 0, defaultRuleFormat)), code += equalConditionsCode + otherConditionsCode
        }
        code += "}", eval(code)
    }, Number.createConditionCode = function(e, t, i) {
        var s = "";
        if ("all" == e) return "\nreturn this.numberFormat('" + String.escape(i) + "', 1);";
        switch (e) {
            case "=":
                s = "==";
                break;
            case ">":
                s = "> ";
                break;
            case "<":
                s = "< ";
                break;
            case ">=":
                s = ">=";
                break;
            case "<=":
                s = "<=";
                break;
            default:
                throw "Error! Unrecognized condition format!"
        }
        return "\nif (this " + s + " " + parseFloat(t, 10) + ") {return this.numberFormat('" + String.escape(i) + "', 1);}"
    }, Number.createTerminalFormat = function(e) {
        if (e.length > 0 && -1 == e.search(/[0#?]/)) return "return '" + String.escape(e) + "';\n";
        var t = "var val = (context == null) ? new Number(this) : Math.abs(this);\n",
            i = !1,
            s = e,
            n = "",
            o = 0,
            a = 0,
            r = 0,
            l = !1,
            d = "";
        (c = e.match(/\..*(e)([+-]?)(0+)/i)) && (d = c[1], l = "+" == c[2], r = c[3].length, e = e.replace(/(e)([+-]?)(0+)/i, ""));
        var c = e.match(/^([^.]*)\.(.*)$/);
        return c && (s = c[1].replace(/\./g, ""), n = c[2].replace(/\./g, "")), e.indexOf("%") >= 0 && (t += "val *= 100;\n"), (c = s.match(/(,+)(?:$|[^0#?,])/)) && (t += "val /= " + Math.pow(1e3, c[1].length) + "\n;"), s.search(/[0#?],[0#?]/) >= 0 && (i = !0), (c || i) && (s = s.replace(/,/g, "")), (c = s.match(/0[0#?]*/)) && (o = c[0].length), (c = n.match(/[0#?]*/)) && (a = c[0].length), r > 0 ? t += "var sci = Number.toScientific(val," + o + ", " + a + ", " + r + ", " + l + ");\nvar arr = [sci.l, sci.r];\n" : (e.indexOf(".") < 0 && (t += "var sign = (this < 0 && context == null) ? -1 : 1;\n", t += "val = Math.round(val*sign)*sign;\n"), t += "var arr = val.round(" + a + ").toFixed(" + a + ").split('.');\n", t += "arr[0] = (val < 0 ? '-' : '') + String.leftPad((val < 0 ? arr[0].substring(1) : arr[0]), " + o + ", '0');\n"), i && (t += "arr[0] = Number.addSeparators(arr[0]);\n"), t += "arr[0] = Number.injectIntoFormat(arr[0].reverse(), '" + String.escape(s.reverse()) + "', true).reverse();\n", a > 0 && (t += "arr[1] = Number.injectIntoFormat(arr[1], '" + String.escape(n) + "', false);\n"), r > 0 && (t += "arr[1] = arr[1].replace(/(\\d{" + a + "})/, '$1" + d + "' + sci.s);\n"), t + "return arr.join('.');\n"
    }, Number.toScientific = function(e, t, i, s, n) {
        var o = {
                l: "",
                r: "",
                s: ""
            },
            a = "",
            r = Math.abs(e).toFixed(t + i + 1).trim("0"),
            l = Math.round(new Number(r.replace(".", "").replace(new RegExp("(\\d{" + (t + i) + "})(.*)"), "$1.$2"))).toFixed(0);
        return l.length >= t ? l = l.substring(0, t) + "." + l.substring(t) : l += ".", o.s = r.indexOf(".") - r.search(/[1-9]/) - l.indexOf("."), o.s < 0 && o.s++, o.l = (e < 0 ? "-" : "") + String.leftPad(l.substring(0, l.indexOf(".")), t, "0"), o.r = l.substring(l.indexOf(".") + 1), o.s < 0 ? a = "-" : n && (a = "+"), o.s = a + String.leftPad(Math.abs(o.s).toFixed(0), s, "0"), o
    }, Number.prototype.round = function(e) {
        if (e > 0) {
            decimalPrecision = Math.min(e + 10, 20);
            var t = this.toFixed(decimalPrecision).match(new RegExp("(-?\\d*).(\\d{" + e + "})(\\d)\\d*$"));
            if (t && t.length) {
                var i = "-" == t[1].charAt(0) ? -1 : 1,
                    s = String.leftPad(Math.round(t[2] + "." + t[3]), e, "0");
                return s.length > e ? new Number(t[1]) + i : new Number(t[1] + "." + s)
            }
        }
        return this
    }, Number.injectIntoFormat = function(e, t, i) {
        var s = 0,
            n = 0,
            o = "",
            a = "-" == e.charAt(e.length - 1);
        for (a && (e = e.substring(0, e.length - 1)); s < t.length && n < e.length && t.substring(s).search(/[0#?]/) >= 0;) t.charAt(s).match(/[0#?]/) ? ("-" != e.charAt(n) ? o += e.charAt(n) : o += "0", n++) : o += t.charAt(s), ++s;
        return a && n == e.length && (o += "-"), n < e.length && (i && (o += e.substring(n)), a && (o += "-")), s < t.length && (o += t.substring(s)), o.replace(/#/g, "").replace(/\?/g, " ")
    }, Number.addSeparators = function(e) {
        return e.reverse().replace(/(\d{3})/g, "$1,").reverse().replace(/^(-)?,/, "$1")
    }, String.prototype.reverse = function() {
        for (var e = "", t = this.length; t > 0; --t) e += this.charAt(t - 1);
        return e
    }, String.prototype.trim = function(e) {
        return e || (e = " "), this.replace(new RegExp("^" + e + "+|" + e + "+$", "g"), "")
    }, String.leftPad = function(e, t, i) {
        var s = new String(e);
        for (null == i && (i = " "); s.length < t;) s = i + s;
        return s
    }, String.escape = function(e) {
        return e.replace(/(')/g, "\\$1").replace(/[\r\n]/g, "")
    },
    function(e, t) {
        "object" == typeof exports && "undefined" != typeof module ? module.exports = t() : "function" == typeof define && define.amd ? define(t) : (e = "undefined" != typeof globalThis ? globalThis : e || self).DOMPurify = t()
    }(this, (function() {
        "use strict";
        const {
            entries: e,
            setPrototypeOf: t,
            isFrozen: i,
            getPrototypeOf: s,
            getOwnPropertyDescriptor: n
        } = Object;
        let {
            freeze: o,
            seal: a,
            create: r
        } = Object, {
            apply: l,
            construct: d
        } = "undefined" != typeof Reflect && Reflect;
        o || (o = function(e) {
            return e
        }), a || (a = function(e) {
            return e
        }), l || (l = function(e, t, i) {
            return e.apply(t, i)
        }), d || (d = function(e, t) {
            return new e(...t)
        });
        const c = S(Array.prototype.forEach),
            u = S(Array.prototype.pop),
            p = S(Array.prototype.push),
            h = S(String.prototype.toLowerCase),
            f = S(String.prototype.toString),
            m = S(String.prototype.match),
            g = S(String.prototype.replace),
            v = S(String.prototype.indexOf),
            b = S(String.prototype.trim),
            y = S(Object.prototype.hasOwnProperty),
            w = S(RegExp.prototype.test),
            x = (T = TypeError, function() {
                for (var e = arguments.length, t = new Array(e), i = 0; i < e; i++) t[i] = arguments[i];
                return d(T, t)
            });
        var T;

        function S(e) {
            return function(t) {
                for (var i = arguments.length, s = new Array(i > 1 ? i - 1 : 0), n = 1; n < i; n++) s[n - 1] = arguments[n];
                return l(e, t, s)
            }
        }

        function C(e, s) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : h;
            t && t(e, null);
            let o = s.length;
            for (; o--;) {
                let t = s[o];
                if ("string" == typeof t) {
                    const e = n(t);
                    e !== t && (i(s) || (s[o] = e), t = e)
                }
                e[t] = !0
            }
            return e
        }

        function E(e) {
            for (let t = 0; t < e.length; t++) y(e, t) || (e[t] = null);
            return e
        }

        function M(t) {
            const i = r(null);
            for (const [s, n] of e(t)) y(t, s) && (Array.isArray(n) ? i[s] = E(n) : n && "object" == typeof n && n.constructor === Object ? i[s] = M(n) : i[s] = n);
            return i
        }

        function k(e, t) {
            for (; null !== e;) {
                const i = n(e, t);
                if (i) {
                    if (i.get) return S(i.get);
                    if ("function" == typeof i.value) return S(i.value)
                }
                e = s(e)
            }
            return function() {
                return null
            }
        }
        const $ = o(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "section", "select", "shadow", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]),
            P = o(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]),
            A = o(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]),
            O = o(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]),
            L = o(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]),
            z = o(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]),
            I = o(["#text"]),
            R = o(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns", "slot"]),
            D = o(["accent-height", "accumulate", "additive", "alignment-baseline", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]),
            N = o(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]),
            F = o(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]),
            H = a(/\{\{[\w\W]*|[\w\W]*\}\}/gm),
            _ = a(/<%[\w\W]*|[\w\W]*%>/gm),
            j = a(/\${[\w\W]*}/gm),
            B = a(/^data-[\-\w.\u00B7-\uFFFF]/),
            q = a(/^aria-[\-\w]+$/),
            W = a(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),
            Y = a(/^(?:\w+script|data):/i),
            X = a(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),
            G = a(/^html$/i),
            U = a(/^[a-z][.\w]*(-[.\w]+)+$/i);
        var V = Object.freeze({
            __proto__: null,
            MUSTACHE_EXPR: H,
            ERB_EXPR: _,
            TMPLIT_EXPR: j,
            DATA_ATTR: B,
            ARIA_ATTR: q,
            IS_ALLOWED_URI: W,
            IS_SCRIPT_OR_DATA: Y,
            ATTR_WHITESPACE: X,
            DOCTYPE_NAME: G,
            CUSTOM_ELEMENT: U
        });
        const Z = function() {
            return "undefined" == typeof window ? null : window
        };
        var K = function t() {
            let i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Z();
            const s = e => t(e);
            if (s.version = "3.1.5", s.removed = [], !i || !i.document || 9 !== i.document.nodeType) return s.isSupported = !1, s;
            let {
                document: n
            } = i;
            const a = n,
                l = a.currentScript,
                {
                    DocumentFragment: d,
                    HTMLTemplateElement: T,
                    Node: S,
                    Element: E,
                    NodeFilter: H,
                    NamedNodeMap: _ = i.NamedNodeMap || i.MozNamedAttrMap,
                    HTMLFormElement: j,
                    DOMParser: B,
                    trustedTypes: q
                } = i,
                Y = E.prototype,
                X = k(Y, "cloneNode"),
                U = k(Y, "nextSibling"),
                K = k(Y, "childNodes"),
                J = k(Y, "parentNode");
            if ("function" == typeof T) {
                const e = n.createElement("template");
                e.content && e.content.ownerDocument && (n = e.content.ownerDocument)
            }
            let Q, ee = "";
            const {
                implementation: te,
                createNodeIterator: ie,
                createDocumentFragment: se,
                getElementsByTagName: ne
            } = n, {
                importNode: oe
            } = a;
            let ae = {};
            s.isSupported = "function" == typeof e && "function" == typeof J && te && void 0 !== te.createHTMLDocument;
            const {
                MUSTACHE_EXPR: re,
                ERB_EXPR: le,
                TMPLIT_EXPR: de,
                DATA_ATTR: ce,
                ARIA_ATTR: ue,
                IS_SCRIPT_OR_DATA: pe,
                ATTR_WHITESPACE: he,
                CUSTOM_ELEMENT: fe
            } = V;
            let {
                IS_ALLOWED_URI: me
            } = V, ge = null;
            const ve = C({}, [...$, ...P, ...A, ...L, ...I]);
            let be = null;
            const ye = C({}, [...R, ...D, ...N, ...F]);
            let we = Object.seal(r(null, {
                    tagNameCheck: {
                        writable: !0,
                        configurable: !1,
                        enumerable: !0,
                        value: null
                    },
                    attributeNameCheck: {
                        writable: !0,
                        configurable: !1,
                        enumerable: !0,
                        value: null
                    },
                    allowCustomizedBuiltInElements: {
                        writable: !0,
                        configurable: !1,
                        enumerable: !0,
                        value: !1
                    }
                })),
                xe = null,
                Te = null,
                Se = !0,
                Ce = !0,
                Ee = !1,
                Me = !0,
                ke = !1,
                $e = !0,
                Pe = !1,
                Ae = !1,
                Oe = !1,
                Le = !1,
                ze = !1,
                Ie = !1,
                Re = !0,
                De = !1,
                Ne = !0,
                Fe = !1,
                He = {},
                _e = null;
            const je = C({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]);
            let Be = null;
            const qe = C({}, ["audio", "video", "img", "source", "image", "track"]);
            let We = null;
            const Ye = C({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]),
                Xe = "http://www.w3.org/1998/Math/MathML",
                Ge = "http://www.w3.org/2000/svg",
                Ue = "http://www.w3.org/1999/xhtml";
            let Ve = Ue,
                Ze = !1,
                Ke = null;
            const Je = C({}, [Xe, Ge, Ue], f);
            let Qe = null;
            const et = ["application/xhtml+xml", "text/html"];
            let tt = null,
                it = null;
            const st = n.createElement("form"),
                nt = function(e) {
                    return e instanceof RegExp || e instanceof Function
                },
                ot = function() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    if (!it || it !== e) {
                        if (e && "object" == typeof e || (e = {}), e = M(e), Qe = -1 === et.indexOf(e.PARSER_MEDIA_TYPE) ? "text/html" : e.PARSER_MEDIA_TYPE, tt = "application/xhtml+xml" === Qe ? f : h, ge = y(e, "ALLOWED_TAGS") ? C({}, e.ALLOWED_TAGS, tt) : ve, be = y(e, "ALLOWED_ATTR") ? C({}, e.ALLOWED_ATTR, tt) : ye, Ke = y(e, "ALLOWED_NAMESPACES") ? C({}, e.ALLOWED_NAMESPACES, f) : Je, We = y(e, "ADD_URI_SAFE_ATTR") ? C(M(Ye), e.ADD_URI_SAFE_ATTR, tt) : Ye, Be = y(e, "ADD_DATA_URI_TAGS") ? C(M(qe), e.ADD_DATA_URI_TAGS, tt) : qe, _e = y(e, "FORBID_CONTENTS") ? C({}, e.FORBID_CONTENTS, tt) : je, xe = y(e, "FORBID_TAGS") ? C({}, e.FORBID_TAGS, tt) : {}, Te = y(e, "FORBID_ATTR") ? C({}, e.FORBID_ATTR, tt) : {}, He = !!y(e, "USE_PROFILES") && e.USE_PROFILES, Se = !1 !== e.ALLOW_ARIA_ATTR, Ce = !1 !== e.ALLOW_DATA_ATTR, Ee = e.ALLOW_UNKNOWN_PROTOCOLS || !1, Me = !1 !== e.ALLOW_SELF_CLOSE_IN_ATTR, ke = e.SAFE_FOR_TEMPLATES || !1, $e = !1 !== e.SAFE_FOR_XML, Pe = e.WHOLE_DOCUMENT || !1, Le = e.RETURN_DOM || !1, ze = e.RETURN_DOM_FRAGMENT || !1, Ie = e.RETURN_TRUSTED_TYPE || !1, Oe = e.FORCE_BODY || !1, Re = !1 !== e.SANITIZE_DOM, De = e.SANITIZE_NAMED_PROPS || !1, Ne = !1 !== e.KEEP_CONTENT, Fe = e.IN_PLACE || !1, me = e.ALLOWED_URI_REGEXP || W, Ve = e.NAMESPACE || Ue, we = e.CUSTOM_ELEMENT_HANDLING || {}, e.CUSTOM_ELEMENT_HANDLING && nt(e.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (we.tagNameCheck = e.CUSTOM_ELEMENT_HANDLING.tagNameCheck), e.CUSTOM_ELEMENT_HANDLING && nt(e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (we.attributeNameCheck = e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), e.CUSTOM_ELEMENT_HANDLING && "boolean" == typeof e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements && (we.allowCustomizedBuiltInElements = e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), ke && (Ce = !1), ze && (Le = !0), He && (ge = C({}, I), be = [], !0 === He.html && (C(ge, $), C(be, R)), !0 === He.svg && (C(ge, P), C(be, D), C(be, F)), !0 === He.svgFilters && (C(ge, A), C(be, D), C(be, F)), !0 === He.mathMl && (C(ge, L), C(be, N), C(be, F))), e.ADD_TAGS && (ge === ve && (ge = M(ge)), C(ge, e.ADD_TAGS, tt)), e.ADD_ATTR && (be === ye && (be = M(be)), C(be, e.ADD_ATTR, tt)), e.ADD_URI_SAFE_ATTR && C(We, e.ADD_URI_SAFE_ATTR, tt), e.FORBID_CONTENTS && (_e === je && (_e = M(_e)), C(_e, e.FORBID_CONTENTS, tt)), Ne && (ge["#text"] = !0), Pe && C(ge, ["html", "head", "body"]), ge.table && (C(ge, ["tbody"]), delete xe.tbody), e.TRUSTED_TYPES_POLICY) {
                            if ("function" != typeof e.TRUSTED_TYPES_POLICY.createHTML) throw x('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
                            if ("function" != typeof e.TRUSTED_TYPES_POLICY.createScriptURL) throw x('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
                            Q = e.TRUSTED_TYPES_POLICY, ee = Q.createHTML("")
                        } else void 0 === Q && (Q = function(e, t) {
                            if ("object" != typeof e || "function" != typeof e.createPolicy) return null;
                            let i = null;
                            const s = "data-tt-policy-suffix";
                            t && t.hasAttribute(s) && (i = t.getAttribute(s));
                            const n = "dompurify" + (i ? "#" + i : "");
                            try {
                                return e.createPolicy(n, {
                                    createHTML: e => e,
                                    createScriptURL: e => e
                                })
                            } catch (e) {
                                return console.warn("TrustedTypes policy " + n + " could not be created."), null
                            }
                        }(q, l)), null !== Q && "string" == typeof ee && (ee = Q.createHTML(""));
                        o && o(e), it = e
                    }
                },
                at = C({}, ["mi", "mo", "mn", "ms", "mtext"]),
                rt = C({}, ["foreignobject", "annotation-xml"]),
                lt = C({}, ["title", "style", "font", "a", "script"]),
                dt = C({}, [...P, ...A, ...O]),
                ct = C({}, [...L, ...z]),
                ut = function(e) {
                    p(s.removed, {
                        element: e
                    });
                    try {
                        e.parentNode.removeChild(e)
                    } catch (t) {
                        e.remove()
                    }
                },
                pt = function(e, t) {
                    try {
                        p(s.removed, {
                            attribute: t.getAttributeNode(e),
                            from: t
                        })
                    } catch (e) {
                        p(s.removed, {
                            attribute: null,
                            from: t
                        })
                    }
                    if (t.removeAttribute(e), "is" === e && !be[e])
                        if (Le || ze) try {
                            ut(t)
                        } catch (e) {} else try {
                            t.setAttribute(e, "")
                        } catch (e) {}
                },
                ht = function(e) {
                    let t = null,
                        i = null;
                    if (Oe) e = "<remove></remove>" + e;
                    else {
                        const t = m(e, /^[\r\n\t ]+/);
                        i = t && t[0]
                    }
                    "application/xhtml+xml" === Qe && Ve === Ue && (e = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + e + "</body></html>");
                    const s = Q ? Q.createHTML(e) : e;
                    if (Ve === Ue) try {
                        t = (new B).parseFromString(s, Qe)
                    } catch (e) {}
                    if (!t || !t.documentElement) {
                        t = te.createDocument(Ve, "template", null);
                        try {
                            t.documentElement.innerHTML = Ze ? ee : s
                        } catch (e) {}
                    }
                    const o = t.body || t.documentElement;
                    return e && i && o.insertBefore(n.createTextNode(i), o.childNodes[0] || null), Ve === Ue ? ne.call(t, Pe ? "html" : "body")[0] : Pe ? t.documentElement : o
                },
                ft = function(e) {
                    return ie.call(e.ownerDocument || e, e, H.SHOW_ELEMENT | H.SHOW_COMMENT | H.SHOW_TEXT | H.SHOW_PROCESSING_INSTRUCTION | H.SHOW_CDATA_SECTION, null)
                },
                mt = function(e) {
                    return e instanceof j && ("string" != typeof e.nodeName || "string" != typeof e.textContent || "function" != typeof e.removeChild || !(e.attributes instanceof _) || "function" != typeof e.removeAttribute || "function" != typeof e.setAttribute || "string" != typeof e.namespaceURI || "function" != typeof e.insertBefore || "function" != typeof e.hasChildNodes)
                },
                gt = function(e) {
                    return "function" == typeof S && e instanceof S
                },
                vt = function(e, t, i) {
                    ae[e] && c(ae[e], (e => {
                        e.call(s, t, i, it)
                    }))
                },
                bt = function(e) {
                    let t = null;
                    if (vt("beforeSanitizeElements", e, null), mt(e)) return ut(e), !0;
                    const i = tt(e.nodeName);
                    if (vt("uponSanitizeElement", e, {
                            tagName: i,
                            allowedTags: ge
                        }), e.hasChildNodes() && !gt(e.firstElementChild) && w(/<[/\w]/g, e.innerHTML) && w(/<[/\w]/g, e.textContent)) return ut(e), !0;
                    if (7 === e.nodeType) return ut(e), !0;
                    if ($e && 8 === e.nodeType && w(/<[/\w]/g, e.data)) return ut(e), !0;
                    if (!ge[i] || xe[i]) {
                        if (!xe[i] && wt(i)) {
                            if (we.tagNameCheck instanceof RegExp && w(we.tagNameCheck, i)) return !1;
                            if (we.tagNameCheck instanceof Function && we.tagNameCheck(i)) return !1
                        }
                        if (Ne && !_e[i]) {
                            const t = J(e) || e.parentNode,
                                i = K(e) || e.childNodes;
                            if (i && t)
                                for (let s = i.length - 1; s >= 0; --s) {
                                    const n = X(i[s], !0);
                                    n.__removalCount = (e.__removalCount || 0) + 1, t.insertBefore(n, U(e))
                                }
                        }
                        return ut(e), !0
                    }
                    return e instanceof E && ! function(e) {
                        let t = J(e);
                        t && t.tagName || (t = {
                            namespaceURI: Ve,
                            tagName: "template"
                        });
                        const i = h(e.tagName),
                            s = h(t.tagName);
                        return !!Ke[e.namespaceURI] && (e.namespaceURI === Ge ? t.namespaceURI === Ue ? "svg" === i : t.namespaceURI === Xe ? "svg" === i && ("annotation-xml" === s || at[s]) : Boolean(dt[i]) : e.namespaceURI === Xe ? t.namespaceURI === Ue ? "math" === i : t.namespaceURI === Ge ? "math" === i && rt[s] : Boolean(ct[i]) : e.namespaceURI === Ue ? !(t.namespaceURI === Ge && !rt[s]) && !(t.namespaceURI === Xe && !at[s]) && !ct[i] && (lt[i] || !dt[i]) : !("application/xhtml+xml" !== Qe || !Ke[e.namespaceURI]))
                    }(e) ? (ut(e), !0) : "noscript" !== i && "noembed" !== i && "noframes" !== i || !w(/<\/no(script|embed|frames)/i, e.innerHTML) ? (ke && 3 === e.nodeType && (t = e.textContent, c([re, le, de], (e => {
                        t = g(t, e, " ")
                    })), e.textContent !== t && (p(s.removed, {
                        element: e.cloneNode()
                    }), e.textContent = t)), vt("afterSanitizeElements", e, null), !1) : (ut(e), !0)
                },
                yt = function(e, t, i) {
                    if (Re && ("id" === t || "name" === t) && (i in n || i in st)) return !1;
                    if (Ce && !Te[t] && w(ce, t));
                    else if (Se && w(ue, t));
                    else if (!be[t] || Te[t]) {
                        if (!(wt(e) && (we.tagNameCheck instanceof RegExp && w(we.tagNameCheck, e) || we.tagNameCheck instanceof Function && we.tagNameCheck(e)) && (we.attributeNameCheck instanceof RegExp && w(we.attributeNameCheck, t) || we.attributeNameCheck instanceof Function && we.attributeNameCheck(t)) || "is" === t && we.allowCustomizedBuiltInElements && (we.tagNameCheck instanceof RegExp && w(we.tagNameCheck, i) || we.tagNameCheck instanceof Function && we.tagNameCheck(i)))) return !1
                    } else if (We[t]);
                    else if (w(me, g(i, he, "")));
                    else if ("src" !== t && "xlink:href" !== t && "href" !== t || "script" === e || 0 !== v(i, "data:") || !Be[e])
                        if (Ee && !w(pe, g(i, he, "")));
                        else if (i) return !1;
                    return !0
                },
                wt = function(e) {
                    return "annotation-xml" !== e && m(e, fe)
                },
                xt = function(e) {
                    vt("beforeSanitizeAttributes", e, null);
                    const {
                        attributes: t
                    } = e;
                    if (!t) return;
                    const i = {
                        attrName: "",
                        attrValue: "",
                        keepAttr: !0,
                        allowedAttributes: be
                    };
                    let n = t.length;
                    for (; n--;) {
                        const o = t[n],
                            {
                                name: a,
                                namespaceURI: r,
                                value: l
                            } = o,
                            d = tt(a);
                        let p = "value" === a ? l : b(l);
                        if (i.attrName = d, i.attrValue = p, i.keepAttr = !0, i.forceKeepAttr = void 0, vt("uponSanitizeAttribute", e, i), p = i.attrValue, $e && w(/((--!?|])>)|<\/(style|title)/i, p)) {
                            pt(a, e);
                            continue
                        }
                        if (i.forceKeepAttr) continue;
                        if (pt(a, e), !i.keepAttr) continue;
                        if (!Me && w(/\/>/i, p)) {
                            pt(a, e);
                            continue
                        }
                        ke && c([re, le, de], (e => {
                            p = g(p, e, " ")
                        }));
                        const h = tt(e.nodeName);
                        if (yt(h, d, p)) {
                            if (!De || "id" !== d && "name" !== d || (pt(a, e), p = "user-content-" + p), Q && "object" == typeof q && "function" == typeof q.getAttributeType)
                                if (r);
                                else switch (q.getAttributeType(h, d)) {
                                    case "TrustedHTML":
                                        p = Q.createHTML(p);
                                        break;
                                    case "TrustedScriptURL":
                                        p = Q.createScriptURL(p)
                                }
                            try {
                                r ? e.setAttributeNS(r, a, p) : e.setAttribute(a, p), mt(e) ? ut(e) : u(s.removed)
                            } catch (e) {}
                        }
                    }
                    vt("afterSanitizeAttributes", e, null)
                },
                Tt = function e(t) {
                    let i = null;
                    const s = ft(t);
                    for (vt("beforeSanitizeShadowDOM", t, null); i = s.nextNode();) vt("uponSanitizeShadowNode", i, null), bt(i) || (i.content instanceof d && e(i.content), xt(i));
                    vt("afterSanitizeShadowDOM", t, null)
                };
            return s.sanitize = function(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    i = null,
                    n = null,
                    o = null,
                    r = null;
                if (Ze = !e, Ze && (e = "\x3c!--\x3e"), "string" != typeof e && !gt(e)) {
                    if ("function" != typeof e.toString) throw x("toString is not a function");
                    if ("string" != typeof(e = e.toString())) throw x("dirty is not a string, aborting")
                }
                if (!s.isSupported) return e;
                if (Ae || ot(t), s.removed = [], "string" == typeof e && (Fe = !1), Fe) {
                    if (e.nodeName) {
                        const t = tt(e.nodeName);
                        if (!ge[t] || xe[t]) throw x("root node is forbidden and cannot be sanitized in-place")
                    }
                } else if (e instanceof S) i = ht("\x3c!----\x3e"), n = i.ownerDocument.importNode(e, !0), 1 === n.nodeType && "BODY" === n.nodeName || "HTML" === n.nodeName ? i = n : i.appendChild(n);
                else {
                    if (!Le && !ke && !Pe && -1 === e.indexOf("<")) return Q && Ie ? Q.createHTML(e) : e;
                    if (i = ht(e), !i) return Le ? null : Ie ? ee : ""
                }
                i && Oe && ut(i.firstChild);
                const l = ft(Fe ? e : i);
                for (; o = l.nextNode();) bt(o) || (o.content instanceof d && Tt(o.content), xt(o));
                if (Fe) return e;
                if (Le) {
                    if (ze)
                        for (r = se.call(i.ownerDocument); i.firstChild;) r.appendChild(i.firstChild);
                    else r = i;
                    return (be.shadowroot || be.shadowrootmode) && (r = oe.call(a, r, !0)), r
                }
                let u = Pe ? i.outerHTML : i.innerHTML;
                return Pe && ge["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && w(G, i.ownerDocument.doctype.name) && (u = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + u), ke && c([re, le, de], (e => {
                    u = g(u, e, " ")
                })), Q && Ie ? Q.createHTML(u) : u
            }, s.setConfig = function() {
                ot(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}), Ae = !0
            }, s.clearConfig = function() {
                it = null, Ae = !1
            }, s.isValidAttribute = function(e, t, i) {
                it || ot({});
                const s = tt(e),
                    n = tt(t);
                return yt(s, n, i)
            }, s.addHook = function(e, t) {
                "function" == typeof t && (ae[e] = ae[e] || [], p(ae[e], t))
            }, s.removeHook = function(e) {
                if (ae[e]) return u(ae[e])
            }, s.removeHooks = function(e) {
                ae[e] && (ae[e] = [])
            }, s.removeAllHooks = function() {
                ae = {}
            }, s
        }();
        return K
    })),
    function(e, t) {
        "use strict";
        "function" == typeof define && define.amd ? define(["jquery"], t) : "object" == typeof exports ? module.exports = t(require("jquery")) : e.bootbox = t(e.jQuery)
    }(this, (function e(t, i) {
        "use strict";
        let s = {};
        s.VERSION = "6.0.0";
        let n = {
                en: {
                    OK: "OK",
                    CANCEL: "Cancel",
                    CONFIRM: "OK"
                }
            },
            o = {};
        "undefined" != typeof IS_ADMIN && !0 === IS_ADMIN ? (o.dialog = '<div class="bootbox modal" tabindex="-1" role="dialog" aria-hidden="true"><div class="modal-dialog"><div class="modal-content"><div class="modal-body"><div class="bootbox-body"></div></div></div></div></div>', o.footer = '<div class="modal-footer"></div>', o.button = '<button type="button" class="btn"></button>', o.closeButton = '<button type="button" class="bootbox-close-button close btn-close" aria-hidden="true" aria-label="Close"></button>') : (o.dialog = '<div class="bootbox modal" tabindex="-1" role="dialog" aria-hidden="true"><div class="modal-dialog"><div class="modal-content"><div class="modal-body d-flex flex-row-reverse justify-content-between"><div class="bootbox-body"></div></div></div></div></div>', o.footer = '<div class="modal-footer flex-nowrap gap-2"></div>', o.button = '<button type="button" class="btn w-50 btn-lg w-100 m-0 fs-5"></button>', o.closeButton = '<button type="button" class="bootbox-close-button btn-close" aria-hidden="true" aria-label="Close"></button>'), o.header = '<div class="modal-header"><h5 class="modal-title"></h5></div>', o.form = '<form class="bootbox-form"></form>', o.option = '<option value=""></option>', o.promptMessage = '<div class="bootbox-prompt-message"></div>', o.inputs = {
            text: '<input class="bootbox-input bootbox-input-text form-control" autocomplete="off" type="text" />',
            textarea: '<textarea class="bootbox-input bootbox-input-textarea form-control"></textarea>',
            email: '<input class="bootbox-input bootbox-input-email form-control" autocomplete="off" type="email" />',
            select: '<select class="bootbox-input bootbox-input-select form-select"></select>',
            checkbox: '<div class="form-check checkbox"><label class="form-check-label"><input class="form-check-input bootbox-input bootbox-input-checkbox" type="checkbox" /></label></div>',
            radio: '<div class="form-check radio"><label class="form-check-label"><input class="form-check-input bootbox-input bootbox-input-radio" type="radio" name="bootbox-radio" /></label></div>',
            date: '<input class="bootbox-input bootbox-input-date form-control" autocomplete="off" type="date" />',
            time: '<input class="bootbox-input bootbox-input-time form-control" autocomplete="off" type="time" />',
            number: '<input class="bootbox-input bootbox-input-number form-control" autocomplete="off" type="number" />',
            password: '<input class="bootbox-input bootbox-input-password form-control" autocomplete="off" type="password" />',
            range: '<input class="bootbox-input bootbox-input-range form-control-range" autocomplete="off" type="range" />'
        };
        let a = {
            locale: "en",
            backdrop: "static",
            animate: !0,
            className: null,
            closeButton: !0,
            show: !0,
            container: "body",
            value: "",
            inputType: "text",
            errorMessage: null,
            swapButtonOrder: !1,
            centerVertical: !1,
            multiple: !1,
            scrollable: !1,
            reusable: !1,
            relatedTarget: null,
            size: null,
            id: null
        };

        function r(e, i, s) {
            return t.extend(!0, {}, e, function(e, t) {
                let i = e.length,
                    s = {};
                if (i < 1 || i > 2) throw new Error("Invalid argument length");
                return 2 === i || "string" == typeof e[0] ? (s[t[0]] = e[0], s[t[1]] = e[1]) : s = e[0], s
            }(i, s))
        }

        function l(e, t, s, n) {
            let o;
            if (n && n[0]) {
                o = n[0].locale || a.locale, (n[0].swapButtonOrder || a.swapButtonOrder) && (t = t.reverse())
            }
            return function(e, t) {
                let s = {};
                return p(t, (function(e, t) {
                    s[t] = !0
                })), p(e.buttons, (function(e) {
                    if (s[e] === i) throw new Error('button key "' + e + '" is not allowed (options are ' + t.join(" ") + ")")
                })), e
            }(r({
                className: "bootbox-" + e,
                buttons: d(t, o)
            }, n, s), t)
        }

        function d(e, t) {
            let i = {};
            for (let s = 0, n = e.length; s < n; s++) {
                let n = e[s],
                    o = n.toLowerCase(),
                    a = n.toUpperCase();
                i[o] = {
                    label: c(a, t)
                }
            }
            return i
        }

        function c(e, t) {
            let i = n[t];
            return i ? i[e] : n.en[e]
        }

        function u(e) {
            return Object.keys(e).length
        }

        function p(e, i) {
            let s = 0;
            t.each(e, (function(e, t) {
                i(e, t, s++)
            }))
        }

        function h(e) {
            e.data.dialog.find(".bootbox-accept").first().trigger("focus")
        }

        function f(e) {
            e.target === e.data.dialog[0] && e.data.dialog.remove()
        }

        function m(e) {
            e.target === e.data.dialog[0] && (e.data.dialog.off("escape.close.bb"), e.data.dialog.off("click"))
        }

        function g(e, t, i) {
            e.stopPropagation(), e.preventDefault(), "function" == typeof i && !1 === i.call(t, e) || t.modal("hide")
        }

        function v(e, t, s) {
            let n = !1,
                o = !0,
                a = !0;
            if ("date" === e) t === i || (o = y(t)) ? s === i || (a = y(s)) || console.warn('Browsers which natively support the "date" input type expect date values to be of the form "YYYY-MM-DD" (see ISO-8601 https://www.iso.org/iso-8601-date-and-time-format.html). Bootbox does not enforce this rule, but your max value may not be enforced by this browser.') : console.warn('Browsers which natively support the "date" input type expect date values to be of the form "YYYY-MM-DD" (see ISO-8601 https://www.iso.org/iso-8601-date-and-time-format.html). Bootbox does not enforce this rule, but your min value may not be enforced by this browser.');
            else if ("time" === e) {
                if (t !== i && !(o = b(t))) throw new Error('"min" is not a valid time. See https://www.w3.org/TR/2012/WD-html-markup-20120315/datatypes.html#form.data.time for more information.');
                if (s !== i && !(a = b(s))) throw new Error('"max" is not a valid time. See https://www.w3.org/TR/2012/WD-html-markup-20120315/datatypes.html#form.data.time for more information.')
            } else {
                if (t !== i && isNaN(t)) throw o = !1, new Error('"min" must be a valid number. See https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attr-min for more information.');
                if (s !== i && isNaN(s)) throw a = !1, new Error('"max" must be a valid number. See https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attr-max for more information.')
            }
            if (o && a) {
                if (s <= t) throw new Error('"max" must be greater than "min". See https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attr-max for more information.');
                n = !0
            }
            return n
        }

        function b(e) {
            return /([01][0-9]|2[0-3]):[0-5][0-9]?:[0-5][0-9]/.test(e)
        }

        function y(e) {
            return /(\d{4})-(\d{2})-(\d{2})/.test(e)
        }
        return s.locales = function(e) {
            return e ? n[e] : n
        }, s.addLocale = function(e, i) {
            return t.each(["OK", "CANCEL", "CONFIRM"], (function(e, t) {
                if (!i[t]) throw new Error('Please supply a translation for "' + t + '"')
            })), n[e] = {
                OK: i.OK,
                CANCEL: i.CANCEL,
                CONFIRM: i.CONFIRM
            }, s
        }, s.removeLocale = function(e) {
            if ("en" === e) throw new Error('"en" is used as the default and fallback locale and cannot be removed.');
            return delete n[e], s
        }, s.setLocale = function(e) {
            return s.setDefaults("locale", e)
        }, s.setDefaults = function() {
            let e = {};
            return 2 === arguments.length ? e[arguments[0]] = arguments[1] : e = arguments[0], t.extend(a, e), s
        }, s.hideAll = function() {
            return t(".bootbox").modal("hide"), s
        }, s.init = function(i) {
            return e(i || t)
        }, s.dialog = function(e) {
            if (t.fn.modal === i) throw new Error('"$.fn.modal" is not defined; please double check you have included the Bootstrap JavaScript library. See https://getbootstrap.com/docs/5.1/getting-started/introduction/ for more details.');
            if (e = function(e) {
                    let i, s;
                    if ("object" != typeof e) throw new Error("Please supply an object of options");
                    if (!e.message) throw new Error('"message" option must not be null or an empty string.');
                    (e = t.extend({}, a, e)).backdrop ? e.backdrop = "string" != typeof e.backdrop || "static" !== e.backdrop.toLowerCase() || "static" : e.backdrop = !1 !== e.backdrop && 0 !== e.backdrop && "static";
                    e.buttons || (e.buttons = {});
                    return i = e.buttons, s = u(i), p(i, (function(t, n, o) {
                        if ("function" == typeof n && (n = i[t] = {
                                callback: n
                            }), "object" != typeof n) throw new Error('button with key "' + t + '" must be an object');
                        if (n.label || (n.label = t), !n.className) {
                            let t = !1;
                            t = e.swapButtonOrder ? 0 === o : o === s - 1, n.className = s <= 2 && t ? "btn-primary" : "btn-secondary btn-default"
                        }
                    })), e
                }(e), t.fn.modal.Constructor.VERSION) {
                e.fullBootstrapVersion = t.fn.modal.Constructor.VERSION;
                let i = e.fullBootstrapVersion.indexOf(".");
                e.bootstrap = e.fullBootstrapVersion.substring(0, i)
            } else e.bootstrap = "2", e.fullBootstrapVersion = "2.3.2", console.warn("Bootbox will *mostly* work with Bootstrap 2, but we do not officially support it. Please upgrade, if possible.");
            let s = t(o.dialog),
                n = s.find(".modal-dialog"),
                r = s.find(".modal-body"),
                l = t(o.header),
                d = t(o.footer),
                c = e.buttons,
                v = {
                    onEscape: e.onEscape
                };
            if (r.find(".bootbox-body").html(e.message), u(e.buttons) > 0 && (p(c, (function(e, i) {
                    let s = t(o.button);
                    switch (s.data("bb-handler", e), s.addClass(i.className), e) {
                        case "ok":
                        case "confirm":
                            s.addClass("bootbox-accept");
                            break;
                        case "cancel":
                            s.addClass("bootbox-cancel")
                    }
                    s.html(i.label), i.id && s.attr({
                        id: i.id
                    }), !0 === i.disabled && s.prop({
                        disabled: !0
                    }), d.append(s), v[e] = i.callback
                })), r.after(d)), !0 === e.animate && s.addClass("fade"), e.className && s.addClass(e.className), e.id && s.attr({
                    id: e.id
                }), e.size) switch (e.fullBootstrapVersion.substring(0, 3) < "3.1" && console.warn('"size" requires Bootstrap 3.1.0 or higher. You appear to be using ' + e.fullBootstrapVersion + ". Please upgrade to use this option."), e.size) {
                case "small":
                case "sm":
                    n.addClass("modal-sm");
                    break;
                case "large":
                case "lg":
                    n.addClass("modal-lg");
                    break;
                case "extra-large":
                case "xl":
                    n.addClass("modal-xl"), e.fullBootstrapVersion.substring(0, 3) < "4.2" && console.warn('Using size "xl"/"extra-large" requires Bootstrap 4.2.0 or higher. You appear to be using ' + e.fullBootstrapVersion + ". Please upgrade to use this option.")
            }
            if (e.scrollable && (n.addClass("modal-dialog-scrollable"), e.fullBootstrapVersion.substring(0, 3) < "4.3" && console.warn('Using "scrollable" requires Bootstrap 4.3.0 or higher. You appear to be using ' + e.fullBootstrapVersion + ". Please upgrade to use this option.")), e.title || e.closeButton) {
                if (e.title ? l.find(".modal-title").html(e.title) : l.addClass("border-0"), e.closeButton) {
                    let i = t(o.closeButton);
                    e.bootstrap < 5 && i.html("&times;"), e.bootstrap < 4 ? l.prepend(i) : "bootbox-confirm" == e.className || "bootbox-alert" == e.className ? r.prepend(i) : l.append(i)
                }
                "bootbox-confirm" != e.className && "bootbox-alert" != e.className && r.before(l)
            }
            if (e.centerVertical && (n.addClass("modal-dialog-centered"), e.fullBootstrapVersion < "4.0.0" && console.warn('"centerVertical" requires Bootstrap 4.0.0-beta.3 or higher. You appear to be using ' + e.fullBootstrapVersion + ". Please upgrade to use this option.")), e.reusable || (s.one("hide.bs.modal", {
                    dialog: s
                }, m), s.one("hidden.bs.modal", {
                    dialog: s
                }, f)), e.onHide) {
                if ("function" != typeof e.onHide) throw new Error('Argument supplied to "onHide" must be a function');
                s.on("hide.bs.modal", e.onHide)
            }
            if (e.onHidden) {
                if ("function" != typeof e.onHidden) throw new Error('Argument supplied to "onHidden" must be a function');
                s.on("hidden.bs.modal", e.onHidden)
            }
            if (e.onShow) {
                if ("function" != typeof e.onShow) throw new Error('Argument supplied to "onShow" must be a function');
                s.on("show.bs.modal", e.onShow)
            }
            if (s.one("shown.bs.modal", {
                    dialog: s
                }, h), e.onShown) {
                if ("function" != typeof e.onShown) throw new Error('Argument supplied to "onShown" must be a function');
                s.on("shown.bs.modal", e.onShown)
            }
            if (!0 === e.backdrop) {
                let e = !1;
                s.on("mousedown", ".modal-content", (function(t) {
                    t.stopPropagation(), e = !0
                })), s.on("click.dismiss.bs.modal", (function(t) {
                    e || t.target !== t.currentTarget || s.trigger("escape.close.bb")
                }))
            }
            return s.on("escape.close.bb", (function(e) {
                v.onEscape && g(e, s, v.onEscape)
            })), s.on("click", ".modal-footer button:not(.disabled)", (function(e) {
                let n = t(this).data("bb-handler");
                n !== i && g(e, s, v[n])
            })), s.on("click", ".bootbox-close-button", (function(e) {
                g(e, s, v.onEscape)
            })), s.on("keyup", (function(e) {
                27 === e.which && s.trigger("escape.close.bb")
            })), t(e.container).append(s), s.modal({
                backdrop: e.backdrop,
                keyboard: !1,
                show: !1
            }), e.show && s.modal("show", e.relatedTarget), s
        }, s.alert = function() {
            let e;
            if (e = l("alert", ["ok"], ["message", "callback"], arguments), e.callback && "function" != typeof e.callback) throw new Error('alert requires the "callback" property to be a function when provided');
            return e.buttons.ok.callback = e.onEscape = function() {
                return "function" != typeof e.callback || e.callback.call(this)
            }, s.dialog(e)
        }, s.confirm = function() {
            let e;
            if (e = l("confirm", ["cancel", "confirm"], ["message", "callback"], arguments), "function" != typeof e.callback) throw new Error("confirm requires a callback");
            return e.buttons.cancel.callback = e.onEscape = function() {
                return e.callback.call(this, !1)
            }, e.buttons.confirm.callback = function() {
                return e.callback.call(this, !0)
            }, s.dialog(e)
        }, s.prompt = function() {
            let e, n, r, d, c, u;
            if (r = t(o.form), e = l("prompt", ["cancel", "confirm"], ["title", "callback"], arguments), e.value || (e.value = a.value), e.inputType || (e.inputType = a.inputType), c = e.show === i ? a.show : e.show, e.show = !1, e.buttons.cancel.callback = e.onEscape = function() {
                    return e.callback.call(this, null)
                }, e.buttons.confirm.callback = function() {
                    let i;
                    if ("checkbox" === e.inputType) i = d.find("input:checked").map((function() {
                        return t(this).val()
                    })).get();
                    else if ("radio" === e.inputType) i = d.find("input:checked").val();
                    else {
                        let s = d[0];
                        if (e.errorMessage && s.setCustomValidity(""), s.checkValidity && !s.checkValidity()) return e.errorMessage && s.setCustomValidity(e.errorMessage), s.reportValidity && s.reportValidity(), !1;
                        i = "select" === e.inputType && !0 === e.multiple ? d.find("option:selected").map((function() {
                            return t(this).val()
                        })).get() : d.val()
                    }
                    return e.callback.call(this, i)
                }, !e.title) throw new Error("prompt requires a title");
            if ("function" != typeof e.callback) throw new Error("prompt requires a callback");
            if (!o.inputs[e.inputType]) throw new Error("Invalid prompt type");
            switch (d = t(o.inputs[e.inputType]), e.inputType) {
                case "text":
                case "textarea":
                case "email":
                case "password":
                    d.val(e.value), e.placeholder && d.attr("placeholder", e.placeholder), e.pattern && d.attr("pattern", e.pattern), e.maxlength && d.attr("maxlength", e.maxlength), e.required && d.prop({
                        required: !0
                    }), e.rows && !isNaN(parseInt(e.rows)) && "textarea" === e.inputType && d.attr({
                        rows: e.rows
                    });
                    break;
                case "date":
                case "time":
                case "number":
                case "range":
                    if (d.val(e.value), e.placeholder && d.attr("placeholder", e.placeholder), e.pattern ? d.attr("pattern", e.pattern) : "date" === e.inputType ? d.attr("pattern", "d{4}-d{2}-d{2}") : "time" === e.inputType && d.attr("pattern", "d{2}:d{2}"), e.required && d.prop({
                            required: !0
                        }), "date" !== e.inputType && e.step) {
                        if (!("any" === e.step || !isNaN(e.step) && parseFloat(e.step) > 0)) throw new Error('"step" must be a valid positive number or the value "any". See https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attr-step for more information.');
                        d.attr("step", e.step)
                    }
                    v(e.inputType, e.min, e.max) && (e.min !== i && d.attr("min", e.min), e.max !== i && d.attr("max", e.max));
                    break;
                case "select":
                    let s = {};
                    if (u = e.inputOptions || [], !Array.isArray(u)) throw new Error("Please pass an array of input options");
                    if (!u.length) throw new Error('prompt with "inputType" set to "select" requires at least one option');
                    e.required && d.prop({
                        required: !0
                    }), e.multiple && d.prop({
                        multiple: !0
                    }), p(u, (function(e, n) {
                        let a = d;
                        if (n.value === i || n.text === i) throw new Error('each option needs a "value" property and a "text" property');
                        n.group && (s[n.group] || (s[n.group] = t("<optgroup />").attr("label", n.group)), a = s[n.group]);
                        let r = t(o.option);
                        r.attr("value", n.value).text(n.text), a.append(r)
                    })), p(s, (function(e, t) {
                        d.append(t)
                    })), d.val(e.value), e.bootstrap < 5 && d.removeClass("form-select").addClass("form-control");
                    break;
                case "checkbox":
                    let n = Array.isArray(e.value) ? e.value : [e.value];
                    if (u = e.inputOptions || [], !u.length) throw new Error('prompt with "inputType" set to "checkbox" requires at least one option');
                    d = t('<div class="bootbox-checkbox-list"></div>'), p(u, (function(s, a) {
                        if (a.value === i || a.text === i) throw new Error('each option needs a "value" property and a "text" property');
                        let r = t(o.inputs[e.inputType]);
                        r.find("input").attr("value", a.value), r.find("label").append("\n" + a.text), p(n, (function(e, t) {
                            t === a.value && r.find("input").prop("checked", !0)
                        })), d.append(r)
                    }));
                    break;
                case "radio":
                    if (e.value !== i && Array.isArray(e.value)) throw new Error('prompt with "inputType" set to "radio" requires a single, non-array value for "value"');
                    if (u = e.inputOptions || [], !u.length) throw new Error('prompt with "inputType" set to "radio" requires at least one option');
                    d = t('<div class="bootbox-radiobutton-list"></div>');
                    let a = !0;
                    p(u, (function(s, n) {
                        if (n.value === i || n.text === i) throw new Error('each option needs a "value" property and a "text" property');
                        let r = t(o.inputs[e.inputType]);
                        r.find("input").attr("value", n.value), r.find("label").append("\n" + n.text), e.value !== i && n.value === e.value && (r.find("input").prop("checked", !0), a = !1), d.append(r)
                    })), a && d.find('input[type="radio"]').first().prop("checked", !0)
            }
            if (r.append(d), r.on("submit", (function(e) {
                    e.preventDefault(), e.stopPropagation(), n.find(".bootbox-accept").trigger("click")
                })), e.message && "" !== e.message.trim()) {
                let i = t(o.promptMessage).html(e.message);
                r.prepend(i), e.message = r
            } else e.message = r;
            return n = s.dialog(e), n.off("shown.bs.modal", h), n.on("shown.bs.modal", (function() {
                d.focus()
            })), !0 === c && n.modal("show"), n
        }, s
    })),
    function(e) {
        "use strict";
        "function" == typeof define && define.amd ? define(["jquery"], e) : "undefined" != typeof exports ? module.exports = e(require("jquery")) : e(jQuery)
    }((function(e) {
        "use strict";
        var t, i = window.Slick || {};
        t = 0, (i = function(i, s) {
            var n, o = this;
            o.defaults = {
                accessibility: !0,
                adaptiveHeight: !1,
                appendArrows: e(i),
                appendDots: e(i),
                arrows: !0,
                asNavFor: null,
                prevArrow: '<button class="slick-prev" aria-label="Previous" type="button">Previous</button>',
                nextArrow: '<button class="slick-next" aria-label="Next" type="button">Next</button>',
                autoplay: !1,
                autoplaySpeed: 3e3,
                centerMode: !1,
                centerPadding: "50px",
                cssEase: "ease",
                customPaging: function(t, i) {
                    return e('<button type="button" />').text(i + 1)
                },
                dots: !1,
                dotsClass: "slick-dots",
                draggable: !0,
                easing: "linear",
                edgeFriction: .35,
                fade: !1,
                focusOnSelect: !1,
                focusOnChange: !1,
                infinite: !0,
                initialSlide: 0,
                lazyLoad: "ondemand",
                mobileFirst: !1,
                pauseOnHover: !0,
                pauseOnFocus: !0,
                pauseOnDotsHover: !1,
                respondTo: "window",
                responsive: null,
                rows: 1,
                rtl: !1,
                slide: "",
                slidesPerRow: 1,
                slidesToShow: 1,
                slidesToScroll: 1,
                speed: 500,
                swipe: !0,
                swipeToSlide: !1,
                touchMove: !0,
                touchThreshold: 5,
                useCSS: !0,
                useTransform: !0,
                variableWidth: !1,
                vertical: !1,
                verticalSwiping: !1,
                waitForAnimate: !0,
                zIndex: 1e3
            }, o.initials = {
                animating: !1,
                dragging: !1,
                autoPlayTimer: null,
                currentDirection: 0,
                currentLeft: null,
                currentSlide: 0,
                direction: 1,
                $dots: null,
                listWidth: null,
                listHeight: null,
                loadIndex: 0,
                $nextArrow: null,
                $prevArrow: null,
                scrolling: !1,
                slideCount: null,
                slideWidth: null,
                $slideTrack: null,
                $slides: null,
                sliding: !1,
                slideOffset: 0,
                swipeLeft: null,
                swiping: !1,
                $list: null,
                touchObject: {},
                transformsEnabled: !1,
                unslicked: !1
            }, e.extend(o, o.initials), o.activeBreakpoint = null, o.animType = null, o.animProp = null, o.breakpoints = [], o.breakpointSettings = [], o.cssTransitions = !1, o.focussed = !1, o.interrupted = !1, o.hidden = "hidden", o.paused = !0, o.positionProp = null, o.respondTo = null, o.rowCount = 1, o.shouldClick = !0, o.$slider = e(i), o.$slidesCache = null, o.transformType = null, o.transitionType = null, o.visibilityChange = "visibilitychange", o.windowWidth = 0, o.windowTimer = null, n = e(i).data("slick") || {}, o.options = e.extend({}, o.defaults, s, n), o.currentSlide = o.options.initialSlide, o.originalSettings = o.options, void 0 !== document.mozHidden ? (o.hidden = "mozHidden", o.visibilityChange = "mozvisibilitychange") : void 0 !== document.webkitHidden && (o.hidden = "webkitHidden", o.visibilityChange = "webkitvisibilitychange"), o.autoPlay = e.proxy(o.autoPlay, o), o.autoPlayClear = e.proxy(o.autoPlayClear, o), o.autoPlayIterator = e.proxy(o.autoPlayIterator, o), o.changeSlide = e.proxy(o.changeSlide, o), o.clickHandler = e.proxy(o.clickHandler, o), o.selectHandler = e.proxy(o.selectHandler, o), o.setPosition = e.proxy(o.setPosition, o), o.swipeHandler = e.proxy(o.swipeHandler, o), o.dragHandler = e.proxy(o.dragHandler, o), o.keyHandler = e.proxy(o.keyHandler, o), o.instanceUid = t++, o.htmlExpr = /^(?:\s*(<[\w\W]+>)[^>]*)$/, o.registerBreakpoints(), o.init(!0)
        }).prototype.activateADA = function() {
            this.$slideTrack.find(".slick-active").attr({
                "aria-hidden": "false"
            }).find("a, input, button, select").attr({
                tabindex: "0"
            })
        }, i.prototype.addSlide = i.prototype.slickAdd = function(t, i, s) {
            var n = this;
            if ("boolean" == typeof i) s = i, i = null;
            else if (i < 0 || i >= n.slideCount) return !1;
            n.unload(), "number" == typeof i ? 0 === i && 0 === n.$slides.length ? e(t).appendTo(n.$slideTrack) : s ? e(t).insertBefore(n.$slides.eq(i)) : e(t).insertAfter(n.$slides.eq(i)) : !0 === s ? e(t).prependTo(n.$slideTrack) : e(t).appendTo(n.$slideTrack), n.$slides = n.$slideTrack.children(this.options.slide), n.$slideTrack.children(this.options.slide).detach(), n.$slideTrack.append(n.$slides), n.$slides.each((function(t, i) {
                e(i).attr("data-slick-index", t)
            })), n.$slidesCache = n.$slides, n.reinit()
        }, i.prototype.animateHeight = function() {
            var e = this;
            if (1 === e.options.slidesToShow && !0 === e.options.adaptiveHeight && !1 === e.options.vertical) {
                var t = e.$slides.eq(e.currentSlide).outerHeight(!0);
                e.$list.animate({
                    height: t
                }, e.options.speed)
            }
        }, i.prototype.animateSlide = function(t, i) {
            var s = {},
                n = this;
            n.animateHeight(), !0 === n.options.rtl && !1 === n.options.vertical && (t = -t), !1 === n.transformsEnabled ? !1 === n.options.vertical ? n.$slideTrack.animate({
                left: t
            }, n.options.speed, n.options.easing, i) : n.$slideTrack.animate({
                top: t
            }, n.options.speed, n.options.easing, i) : !1 === n.cssTransitions ? (!0 === n.options.rtl && (n.currentLeft = -n.currentLeft), e({
                animStart: n.currentLeft
            }).animate({
                animStart: t
            }, {
                duration: n.options.speed,
                easing: n.options.easing,
                step: function(e) {
                    e = Math.ceil(e), !1 === n.options.vertical ? (s[n.animType] = "translate(" + e + "px, 0px)", n.$slideTrack.css(s)) : (s[n.animType] = "translate(0px," + e + "px)", n.$slideTrack.css(s))
                },
                complete: function() {
                    i && i.call()
                }
            })) : (n.applyTransition(), t = Math.ceil(t), !1 === n.options.vertical ? s[n.animType] = "translate3d(" + t + "px, 0px, 0px)" : s[n.animType] = "translate3d(0px," + t + "px, 0px)", n.$slideTrack.css(s), i && setTimeout((function() {
                n.disableTransition(), i.call()
            }), n.options.speed))
        }, i.prototype.getNavTarget = function() {
            var t = this.options.asNavFor;
            return t && null !== t && (t = e(t).not(this.$slider)), t
        }, i.prototype.asNavFor = function(t) {
            var i = this.getNavTarget();
            null !== i && "object" == typeof i && i.each((function() {
                var i = e(this).slick("getSlick");
                i.unslicked || i.slideHandler(t, !0)
            }))
        }, i.prototype.applyTransition = function(e) {
            var t = this,
                i = {};
            !1 === t.options.fade ? i[t.transitionType] = t.transformType + " " + t.options.speed + "ms " + t.options.cssEase : i[t.transitionType] = "opacity " + t.options.speed + "ms " + t.options.cssEase, !1 === t.options.fade ? t.$slideTrack.css(i) : t.$slides.eq(e).css(i)
        }, i.prototype.autoPlay = function() {
            var e = this;
            e.autoPlayClear(), e.slideCount > e.options.slidesToShow && (e.autoPlayTimer = setInterval(e.autoPlayIterator, e.options.autoplaySpeed))
        }, i.prototype.autoPlayClear = function() {
            this.autoPlayTimer && clearInterval(this.autoPlayTimer)
        }, i.prototype.autoPlayIterator = function() {
            var e = this,
                t = e.currentSlide + e.options.slidesToScroll;
            e.paused || e.interrupted || e.focussed || (!1 === e.options.infinite && (1 === e.direction && e.currentSlide + 1 === e.slideCount - 1 ? e.direction = 0 : 0 === e.direction && (t = e.currentSlide - e.options.slidesToScroll, e.currentSlide - 1 == 0 && (e.direction = 1))), e.slideHandler(t))
        }, i.prototype.buildArrows = function() {
            var t = this;
            !0 === t.options.arrows && (t.$prevArrow = e(t.options.prevArrow).addClass("slick-arrow"), t.$nextArrow = e(t.options.nextArrow).addClass("slick-arrow"), t.slideCount > t.options.slidesToShow ? (t.$prevArrow.removeClass("slick-hidden").removeAttr("aria-hidden tabindex"), t.$nextArrow.removeClass("slick-hidden").removeAttr("aria-hidden tabindex"), t.htmlExpr.test(t.options.prevArrow) && t.$prevArrow.prependTo(t.options.appendArrows), t.htmlExpr.test(t.options.nextArrow) && t.$nextArrow.appendTo(t.options.appendArrows), !0 !== t.options.infinite && t.$prevArrow.addClass("slick-disabled").attr("aria-disabled", "true")) : t.$prevArrow.add(t.$nextArrow).addClass("slick-hidden").attr({
                "aria-disabled": "true",
                tabindex: "-1"
            }))
        }, i.prototype.buildDots = function() {
            var t, i, s = this;
            if (!0 === s.options.dots && s.slideCount > s.options.slidesToShow) {
                for (s.$slider.addClass("slick-dotted"), i = e("<ul />").addClass(s.options.dotsClass), t = 0; t <= s.getDotCount(); t += 1) i.append(e("<li />").append(s.options.customPaging.call(this, s, t)));
                s.$dots = i.appendTo(s.options.appendDots), s.$dots.find("li").first().addClass("slick-active")
            }
        }, i.prototype.buildOut = function() {
            var t = this;
            t.$slides = t.$slider.children(t.options.slide + ":not(.slick-cloned)").addClass("slick-slide"), t.slideCount = t.$slides.length, t.$slides.each((function(t, i) {
                e(i).attr("data-slick-index", t).data("originalStyling", e(i).attr("style") || "")
            })), t.$slider.addClass("slick-slider"), t.$slideTrack = 0 === t.slideCount ? e('<div class="slick-track"/>').appendTo(t.$slider) : t.$slides.wrapAll('<div class="slick-track"/>').parent(), t.$list = t.$slideTrack.wrap('<div class="slick-list"/>').parent(), t.$slideTrack.css("opacity", 0), !0 !== t.options.centerMode && !0 !== t.options.swipeToSlide || (t.options.slidesToScroll = 1), e("img[data-lazy]", t.$slider).not("[src]").addClass("slick-loading"), t.setupInfinite(), t.buildArrows(), t.buildDots(), t.updateDots(), t.setSlideClasses("number" == typeof t.currentSlide ? t.currentSlide : 0), !0 === t.options.draggable && t.$list.addClass("draggable")
        }, i.prototype.buildRows = function() {
            var e, t, i, s, n, o, a, r = this;
            if (s = document.createDocumentFragment(), o = r.$slider.children(), r.options.rows > 0) {
                for (a = r.options.slidesPerRow * r.options.rows, n = Math.ceil(o.length / a), e = 0; e < n; e++) {
                    var l = document.createElement("div");
                    for (t = 0; t < r.options.rows; t++) {
                        var d = document.createElement("div");
                        for (i = 0; i < r.options.slidesPerRow; i++) {
                            var c = e * a + (t * r.options.slidesPerRow + i);
                            o.get(c) && d.appendChild(o.get(c))
                        }
                        l.appendChild(d)
                    }
                    s.appendChild(l)
                }
                r.$slider.empty().append(s), r.$slider.children().children().children().css({
                    width: 100 / r.options.slidesPerRow + "%",
                    display: "inline-block"
                })
            }
        }, i.prototype.checkResponsive = function(t, i) {
            var s, n, o, a = this,
                r = !1,
                l = a.$slider.width(),
                d = window.innerWidth || e(window).width();
            if ("window" === a.respondTo ? o = d : "slider" === a.respondTo ? o = l : "min" === a.respondTo && (o = Math.min(d, l)), a.options.responsive && a.options.responsive.length && null !== a.options.responsive) {
                for (s in n = null, a.breakpoints) a.breakpoints.hasOwnProperty(s) && (!1 === a.originalSettings.mobileFirst ? o < a.breakpoints[s] && (n = a.breakpoints[s]) : o > a.breakpoints[s] && (n = a.breakpoints[s]));
                null !== n ? null !== a.activeBreakpoint ? (n !== a.activeBreakpoint || i) && (a.activeBreakpoint = n, "unslick" === a.breakpointSettings[n] ? a.unslick(n) : (a.options = e.extend({}, a.originalSettings, a.breakpointSettings[n]), !0 === t && (a.currentSlide = a.options.initialSlide), a.refresh(t)), r = n) : (a.activeBreakpoint = n, "unslick" === a.breakpointSettings[n] ? a.unslick(n) : (a.options = e.extend({}, a.originalSettings, a.breakpointSettings[n]), !0 === t && (a.currentSlide = a.options.initialSlide), a.refresh(t)), r = n) : null !== a.activeBreakpoint && (a.activeBreakpoint = null, a.options = a.originalSettings, !0 === t && (a.currentSlide = a.options.initialSlide), a.refresh(t), r = n), t || !1 === r || a.$slider.trigger("breakpoint", [a, r])
            }
        }, i.prototype.changeSlide = function(t, i) {
            var s, n, o = this,
                a = e(t.currentTarget);
            switch (a.is("a") && t.preventDefault(), a.is("li") || (a = a.closest("li")), s = o.slideCount % o.options.slidesToScroll != 0 ? 0 : (o.slideCount - o.currentSlide) % o.options.slidesToScroll, t.data.message) {
                case "previous":
                    n = 0 === s ? o.options.slidesToScroll : o.options.slidesToShow - s, o.slideCount > o.options.slidesToShow && o.slideHandler(o.currentSlide - n, !1, i);
                    break;
                case "next":
                    n = 0 === s ? o.options.slidesToScroll : s, o.slideCount > o.options.slidesToShow && o.slideHandler(o.currentSlide + n, !1, i);
                    break;
                case "index":
                    var r = 0 === t.data.index ? 0 : t.data.index || a.index() * o.options.slidesToScroll;
                    o.slideHandler(o.checkNavigable(r), !1, i), a.children().trigger("focus");
                    break;
                default:
                    return
            }
        }, i.prototype.checkNavigable = function(e) {
            var t, i;
            if (i = 0, e > (t = this.getNavigableIndexes())[t.length - 1]) e = t[t.length - 1];
            else
                for (var s in t) {
                    if (e < t[s]) {
                        e = i;
                        break
                    }
                    i = t[s]
                }
            return e
        }, i.prototype.cleanUpEvents = function() {
            var t = this;
            t.options.dots && null !== t.$dots && (e("li", t.$dots).off("click.slick", t.changeSlide).off("mouseenter.slick", e.proxy(t.interrupt, t, !0)).off("mouseleave.slick", e.proxy(t.interrupt, t, !1)), !0 === t.options.accessibility && t.$dots.off("keydown.slick", t.keyHandler)), t.$slider.off("focus.slick blur.slick"), !0 === t.options.arrows && t.slideCount > t.options.slidesToShow && (t.$prevArrow && t.$prevArrow.off("click.slick", t.changeSlide), t.$nextArrow && t.$nextArrow.off("click.slick", t.changeSlide), !0 === t.options.accessibility && (t.$prevArrow && t.$prevArrow.off("keydown.slick", t.keyHandler), t.$nextArrow && t.$nextArrow.off("keydown.slick", t.keyHandler))), t.$list.off("touchstart.slick mousedown.slick", t.swipeHandler), t.$list.off("touchmove.slick mousemove.slick", t.swipeHandler), t.$list.off("touchend.slick mouseup.slick", t.swipeHandler), t.$list.off("touchcancel.slick mouseleave.slick", t.swipeHandler), t.$list.off("click.slick", t.clickHandler), e(document).off(t.visibilityChange, t.visibility), t.cleanUpSlideEvents(), !0 === t.options.accessibility && t.$list.off("keydown.slick", t.keyHandler), !0 === t.options.focusOnSelect && e(t.$slideTrack).children().off("click.slick", t.selectHandler), e(window).off("orientationchange.slick.slick-" + t.instanceUid, t.orientationChange), e(window).off("resize.slick.slick-" + t.instanceUid, t.resize), e("[draggable!=true]", t.$slideTrack).off("dragstart", t.preventDefault), e(window).off("load.slick.slick-" + t.instanceUid, t.setPosition)
        }, i.prototype.cleanUpSlideEvents = function() {
            var t = this;
            t.$list.off("mouseenter.slick", e.proxy(t.interrupt, t, !0)), t.$list.off("mouseleave.slick", e.proxy(t.interrupt, t, !1))
        }, i.prototype.cleanUpRows = function() {
            var e, t = this;
            t.options.rows > 0 && ((e = t.$slides.children().children()).removeAttr("style"), t.$slider.empty().append(e))
        }, i.prototype.clickHandler = function(e) {
            !1 === this.shouldClick && (e.stopImmediatePropagation(), e.stopPropagation(), e.preventDefault())
        }, i.prototype.destroy = function(t) {
            var i = this;
            i.autoPlayClear(), i.touchObject = {}, i.cleanUpEvents(), e(".slick-cloned", i.$slider).detach(), i.$dots && i.$dots.remove(), i.$prevArrow && i.$prevArrow.length && (i.$prevArrow.removeClass("slick-disabled slick-arrow slick-hidden").removeAttr("aria-hidden aria-disabled tabindex").css("display", ""), i.htmlExpr.test(i.options.prevArrow) && i.$prevArrow.remove()), i.$nextArrow && i.$nextArrow.length && (i.$nextArrow.removeClass("slick-disabled slick-arrow slick-hidden").removeAttr("aria-hidden aria-disabled tabindex").css("display", ""), i.htmlExpr.test(i.options.nextArrow) && i.$nextArrow.remove()), i.$slides && (i.$slides.removeClass("slick-slide slick-active slick-center slick-visible slick-current").removeAttr("aria-hidden").removeAttr("data-slick-index").each((function() {
                e(this).attr("style", e(this).data("originalStyling"))
            })), i.$slideTrack.children(this.options.slide).detach(), i.$slideTrack.detach(), i.$list.detach(), i.$slider.append(i.$slides)), i.cleanUpRows(), i.$slider.removeClass("slick-slider"), i.$slider.removeClass("slick-initialized"), i.$slider.removeClass("slick-dotted"), i.unslicked = !0, t || i.$slider.trigger("destroy", [i])
        }, i.prototype.disableTransition = function(e) {
            var t = this,
                i = {};
            i[t.transitionType] = "", !1 === t.options.fade ? t.$slideTrack.css(i) : t.$slides.eq(e).css(i)
        }, i.prototype.fadeSlide = function(e, t) {
            var i = this;
            !1 === i.cssTransitions ? (i.$slides.eq(e).css({
                zIndex: i.options.zIndex
            }), i.$slides.eq(e).animate({
                opacity: 1
            }, i.options.speed, i.options.easing, t)) : (i.applyTransition(e), i.$slides.eq(e).css({
                opacity: 1,
                zIndex: i.options.zIndex
            }), t && setTimeout((function() {
                i.disableTransition(e), t.call()
            }), i.options.speed))
        }, i.prototype.fadeSlideOut = function(e) {
            var t = this;
            !1 === t.cssTransitions ? t.$slides.eq(e).animate({
                opacity: 0,
                zIndex: t.options.zIndex - 2
            }, t.options.speed, t.options.easing) : (t.applyTransition(e), t.$slides.eq(e).css({
                opacity: 0,
                zIndex: t.options.zIndex - 2
            }))
        }, i.prototype.filterSlides = i.prototype.slickFilter = function(e) {
            var t = this;
            null !== e && (t.$slidesCache = t.$slides, t.unload(), t.$slideTrack.children(this.options.slide).detach(), t.$slidesCache.filter(e).appendTo(t.$slideTrack), t.reinit())
        }, i.prototype.focusHandler = function() {
            var t = this;
            t.$slider.off("focus.slick blur.slick").on("focus.slick", "*", (function(i) {
                var s = e(this);
                setTimeout((function() {
                    t.options.pauseOnFocus && s.is(":focus") && (t.focussed = !0, t.autoPlay())
                }), 0)
            })).on("blur.slick", "*", (function(i) {
                e(this);
                t.options.pauseOnFocus && (t.focussed = !1, t.autoPlay())
            }))
        }, i.prototype.getCurrent = i.prototype.slickCurrentSlide = function() {
            return this.currentSlide
        }, i.prototype.getDotCount = function() {
            var e = this,
                t = 0,
                i = 0,
                s = 0;
            if (!0 === e.options.infinite)
                if (e.slideCount <= e.options.slidesToShow) ++s;
                else
                    for (; t < e.slideCount;) ++s, t = i + e.options.slidesToScroll, i += e.options.slidesToScroll <= e.options.slidesToShow ? e.options.slidesToScroll : e.options.slidesToShow;
            else if (!0 === e.options.centerMode) s = e.slideCount;
            else if (e.options.asNavFor)
                for (; t < e.slideCount;) ++s, t = i + e.options.slidesToScroll, i += e.options.slidesToScroll <= e.options.slidesToShow ? e.options.slidesToScroll : e.options.slidesToShow;
            else s = 1 + Math.ceil((e.slideCount - e.options.slidesToShow) / e.options.slidesToScroll);
            return s - 1
        }, i.prototype.getLeft = function(e) {
            var t, i, s, n, o = this,
                a = 0;
            return o.slideOffset = 0, i = o.$slides.first().outerHeight(!0), !0 === o.options.infinite ? (o.slideCount > o.options.slidesToShow && (o.slideOffset = o.slideWidth * o.options.slidesToShow * -1, n = -1, !0 === o.options.vertical && !0 === o.options.centerMode && (2 === o.options.slidesToShow ? n = -1.5 : 1 === o.options.slidesToShow && (n = -2)), a = i * o.options.slidesToShow * n), o.slideCount % o.options.slidesToScroll != 0 && e + o.options.slidesToScroll > o.slideCount && o.slideCount > o.options.slidesToShow && (e > o.slideCount ? (o.slideOffset = (o.options.slidesToShow - (e - o.slideCount)) * o.slideWidth * -1, a = (o.options.slidesToShow - (e - o.slideCount)) * i * -1) : (o.slideOffset = o.slideCount % o.options.slidesToScroll * o.slideWidth * -1, a = o.slideCount % o.options.slidesToScroll * i * -1))) : e + o.options.slidesToShow > o.slideCount && (o.slideOffset = (e + o.options.slidesToShow - o.slideCount) * o.slideWidth, a = (e + o.options.slidesToShow - o.slideCount) * i), o.slideCount <= o.options.slidesToShow && (o.slideOffset = 0, a = 0), !0 === o.options.centerMode && o.slideCount <= o.options.slidesToShow ? o.slideOffset = o.slideWidth * Math.floor(o.options.slidesToShow) / 2 - o.slideWidth * o.slideCount / 2 : !0 === o.options.centerMode && !0 === o.options.infinite ? o.slideOffset += o.slideWidth * Math.floor(o.options.slidesToShow / 2) - o.slideWidth : !0 === o.options.centerMode && (o.slideOffset = 0, o.slideOffset += o.slideWidth * Math.floor(o.options.slidesToShow / 2)), t = !1 === o.options.vertical ? e * o.slideWidth * -1 + o.slideOffset : e * i * -1 + a, !0 === o.options.variableWidth && (s = o.slideCount <= o.options.slidesToShow || !1 === o.options.infinite ? o.$slideTrack.children(".slick-slide").eq(e) : o.$slideTrack.children(".slick-slide").eq(e + o.options.slidesToShow), t = !0 === o.options.rtl ? s[0] ? -1 * (o.$slideTrack.width() - s[0].offsetLeft - s.width()) : 0 : s[0] ? -1 * s[0].offsetLeft : 0, !0 === o.options.centerMode && (s = o.slideCount <= o.options.slidesToShow || !1 === o.options.infinite ? o.$slideTrack.children(".slick-slide").eq(e) : o.$slideTrack.children(".slick-slide").eq(e + o.options.slidesToShow + 1), t = !0 === o.options.rtl ? s[0] ? -1 * (o.$slideTrack.width() - s[0].offsetLeft - s.width()) : 0 : s[0] ? -1 * s[0].offsetLeft : 0, t += (o.$list.width() - s.outerWidth()) / 2)), t
        }, i.prototype.getOption = i.prototype.slickGetOption = function(e) {
            return this.options[e]
        }, i.prototype.getNavigableIndexes = function() {
            var e, t = this,
                i = 0,
                s = 0,
                n = [];
            for (!1 === t.options.infinite ? e = t.slideCount : (i = -1 * t.options.slidesToScroll, s = -1 * t.options.slidesToScroll, e = 2 * t.slideCount); i < e;) n.push(i), i = s + t.options.slidesToScroll, s += t.options.slidesToScroll <= t.options.slidesToShow ? t.options.slidesToScroll : t.options.slidesToShow;
            return n
        }, i.prototype.getSlick = function() {
            return this
        }, i.prototype.getSlideCount = function() {
            var t, i, s, n = this;
            return s = !0 === n.options.centerMode ? Math.floor(n.$list.width() / 2) : 0, i = -1 * n.swipeLeft + s, !0 === n.options.swipeToSlide ? (n.$slideTrack.find(".slick-slide").each((function(s, o) {
                var a, r;
                if (a = e(o).outerWidth(), r = o.offsetLeft, !0 !== n.options.centerMode && (r += a / 2), i < r + a) return t = o, !1
            })), Math.abs(e(t).attr("data-slick-index") - n.currentSlide) || 1) : n.options.slidesToScroll
        }, i.prototype.goTo = i.prototype.slickGoTo = function(e, t) {
            this.changeSlide({
                data: {
                    message: "index",
                    index: parseInt(e)
                }
            }, t)
        }, i.prototype.init = function(t) {
            var i = this;
            e(i.$slider).hasClass("slick-initialized") || (e(i.$slider).addClass("slick-initialized"), i.buildRows(), i.buildOut(), i.setProps(), i.startLoad(), i.loadSlider(), i.initializeEvents(), i.updateArrows(), i.updateDots(), i.checkResponsive(!0), i.focusHandler()), t && i.$slider.trigger("init", [i]), !0 === i.options.accessibility && i.initADA(), i.options.autoplay && (i.paused = !1, i.autoPlay())
        }, i.prototype.initADA = function() {
            var t = this,
                i = Math.ceil(t.slideCount / t.options.slidesToShow),
                s = t.getNavigableIndexes().filter((function(e) {
                    return e >= 0 && e < t.slideCount
                }));
            t.$slides.add(t.$slideTrack.find(".slick-cloned")).attr({
                "aria-hidden": "true",
                tabindex: "-1"
            }).find("a, input, button, select").attr({
                tabindex: "-1"
            }), null !== t.$dots && (t.$slides.not(t.$slideTrack.find(".slick-cloned")).each((function(i) {
                var n = s.indexOf(i);
                if (e(this).attr({
                        role: "tabpanel",
                        id: "slick-slide" + t.instanceUid + i,
                        tabindex: -1
                    }), -1 !== n) {
                    var o = "slick-slide-control" + t.instanceUid + n;
                    e("#" + o).length && e(this).attr({
                        "aria-describedby": o
                    })
                }
            })), t.$dots.attr("role", "tablist").find("li").each((function(n) {
                var o = s[n];
                e(this).attr({
                    role: "presentation"
                }), e(this).find("button").first().attr({
                    role: "tab",
                    id: "slick-slide-control" + t.instanceUid + n,
                    "aria-controls": "slick-slide" + t.instanceUid + o,
                    "aria-label": n + 1 + " of " + i,
                    "aria-selected": null,
                    tabindex: "-1"
                })
            })).eq(t.currentSlide).find("button").attr({
                "aria-selected": "true",
                tabindex: "0"
            }).end());
            for (var n = t.currentSlide, o = n + t.options.slidesToShow; n < o; n++) t.options.focusOnChange ? t.$slides.eq(n).attr({
                tabindex: "0"
            }) : t.$slides.eq(n).removeAttr("tabindex");
            t.activateADA()
        }, i.prototype.initArrowEvents = function() {
            var e = this;
            !0 === e.options.arrows && e.slideCount > e.options.slidesToShow && (e.$prevArrow.off("click.slick").on("click.slick", {
                message: "previous"
            }, e.changeSlide), e.$nextArrow.off("click.slick").on("click.slick", {
                message: "next"
            }, e.changeSlide), !0 === e.options.accessibility && (e.$prevArrow.on("keydown.slick", e.keyHandler), e.$nextArrow.on("keydown.slick", e.keyHandler)))
        }, i.prototype.initDotEvents = function() {
            var t = this;
            !0 === t.options.dots && t.slideCount > t.options.slidesToShow && (e("li", t.$dots).on("click.slick", {
                message: "index"
            }, t.changeSlide), !0 === t.options.accessibility && t.$dots.on("keydown.slick", t.keyHandler)), !0 === t.options.dots && !0 === t.options.pauseOnDotsHover && t.slideCount > t.options.slidesToShow && e("li", t.$dots).on("mouseenter.slick", e.proxy(t.interrupt, t, !0)).on("mouseleave.slick", e.proxy(t.interrupt, t, !1))
        }, i.prototype.initSlideEvents = function() {
            var t = this;
            t.options.pauseOnHover && (t.$list.on("mouseenter.slick", e.proxy(t.interrupt, t, !0)), t.$list.on("mouseleave.slick", e.proxy(t.interrupt, t, !1)))
        }, i.prototype.initializeEvents = function() {
            var t = this;
            t.initArrowEvents(), t.initDotEvents(), t.initSlideEvents(), t.$list.on("touchstart.slick mousedown.slick", {
                action: "start"
            }, t.swipeHandler), t.$list.on("touchmove.slick mousemove.slick", {
                action: "move"
            }, t.swipeHandler), t.$list.on("touchend.slick mouseup.slick", {
                action: "end"
            }, t.swipeHandler), t.$list.on("touchcancel.slick mouseleave.slick", {
                action: "end"
            }, t.swipeHandler), t.$list.on("click.slick", t.clickHandler), e(document).on(t.visibilityChange, e.proxy(t.visibility, t)), !0 === t.options.accessibility && t.$list.on("keydown.slick", t.keyHandler), !0 === t.options.focusOnSelect && e(t.$slideTrack).children().on("click.slick", t.selectHandler), e(window).on("orientationchange.slick.slick-" + t.instanceUid, e.proxy(t.orientationChange, t)), e(window).on("resize.slick.slick-" + t.instanceUid, e.proxy(t.resize, t)), e("[draggable!=true]", t.$slideTrack).on("dragstart", t.preventDefault), e(window).on("load.slick.slick-" + t.instanceUid, t.setPosition), e(t.setPosition)
        }, i.prototype.initUI = function() {
            var e = this;
            !0 === e.options.arrows && e.slideCount > e.options.slidesToShow && (e.$prevArrow.show(), e.$nextArrow.show()), !0 === e.options.dots && e.slideCount > e.options.slidesToShow && e.$dots.show()
        }, i.prototype.keyHandler = function(e) {
            var t = this;
            e.target.tagName.match("TEXTAREA|INPUT|SELECT") || (37 === e.keyCode && !0 === t.options.accessibility ? t.changeSlide({
                data: {
                    message: !0 === t.options.rtl ? "next" : "previous"
                }
            }) : 39 === e.keyCode && !0 === t.options.accessibility && t.changeSlide({
                data: {
                    message: !0 === t.options.rtl ? "previous" : "next"
                }
            }))
        }, i.prototype.lazyLoad = function() {
            var t, i, s, n = this;

            function o(t) {
                e("img[data-lazy]", t).each((function() {
                    var t = e(this),
                        i = e(this).attr("data-lazy"),
                        s = e(this).attr("data-srcset"),
                        o = e(this).attr("data-sizes") || n.$slider.attr("data-sizes"),
                        a = document.createElement("img");
                    a.onload = function() {
                        t.animate({
                            opacity: 0
                        }, 100, (function() {
                            s && (t.attr("srcset", s), o && t.attr("sizes", o)), t.attr("src", i).animate({
                                opacity: 1
                            }, 200, (function() {
                                t.removeAttr("data-lazy data-srcset data-sizes").removeClass("slick-loading")
                            })), n.$slider.trigger("lazyLoaded", [n, t, i])
                        }))
                    }, a.onerror = function() {
                        t.removeAttr("data-lazy").removeClass("slick-loading").addClass("slick-lazyload-error"), n.$slider.trigger("lazyLoadError", [n, t, i])
                    }, a.src = i
                }))
            }
            if (!0 === n.options.centerMode ? !0 === n.options.infinite ? s = (i = n.currentSlide + (n.options.slidesToShow / 2 + 1)) + n.options.slidesToShow + 2 : (i = Math.max(0, n.currentSlide - (n.options.slidesToShow / 2 + 1)), s = n.options.slidesToShow / 2 + 1 + 2 + n.currentSlide) : (i = n.options.infinite ? n.options.slidesToShow + n.currentSlide : n.currentSlide, s = Math.ceil(i + n.options.slidesToShow), !0 === n.options.fade && (i > 0 && i--, s <= n.slideCount && s++)), t = n.$slider.find(".slick-slide").slice(i, s), "anticipated" === n.options.lazyLoad)
                for (var a = i - 1, r = s, l = n.$slider.find(".slick-slide"), d = 0; d < n.options.slidesToScroll; d++) a < 0 && (a = n.slideCount - 1), t = (t = t.add(l.eq(a))).add(l.eq(r)), a--, r++;
            o(t), n.slideCount <= n.options.slidesToShow ? o(n.$slider.find(".slick-slide")) : n.currentSlide >= n.slideCount - n.options.slidesToShow ? o(n.$slider.find(".slick-cloned").slice(0, n.options.slidesToShow)) : 0 === n.currentSlide && o(n.$slider.find(".slick-cloned").slice(-1 * n.options.slidesToShow))
        }, i.prototype.loadSlider = function() {
            var e = this;
            e.setPosition(), e.$slideTrack.css({
                opacity: 1
            }), e.$slider.removeClass("slick-loading"), e.initUI(), "progressive" === e.options.lazyLoad && e.progressiveLazyLoad()
        }, i.prototype.next = i.prototype.slickNext = function() {
            this.changeSlide({
                data: {
                    message: "next"
                }
            })
        }, i.prototype.orientationChange = function() {
            this.checkResponsive(), this.setPosition()
        }, i.prototype.pause = i.prototype.slickPause = function() {
            this.autoPlayClear(), this.paused = !0
        }, i.prototype.play = i.prototype.slickPlay = function() {
            var e = this;
            e.autoPlay(), e.options.autoplay = !0, e.paused = !1, e.focussed = !1, e.interrupted = !1
        }, i.prototype.postSlide = function(t) {
            var i = this;
            i.unslicked || (i.$slider.trigger("afterChange", [i, t]), i.animating = !1, i.slideCount > i.options.slidesToShow && i.setPosition(), i.swipeLeft = null, i.options.autoplay && i.autoPlay(), !0 === i.options.accessibility && (i.initADA(), i.options.focusOnChange && e(i.$slides.get(i.currentSlide)).attr("tabindex", 0).focus()))
        }, i.prototype.prev = i.prototype.slickPrev = function() {
            this.changeSlide({
                data: {
                    message: "previous"
                }
            })
        }, i.prototype.preventDefault = function(e) {
            e.preventDefault()
        }, i.prototype.progressiveLazyLoad = function(t) {
            t = t || 1;
            var i, s, n, o, a, r = this,
                l = e("img[data-lazy]", r.$slider);
            l.length ? (i = l.first(), s = i.attr("data-lazy"), n = i.attr("data-srcset"), o = i.attr("data-sizes") || r.$slider.attr("data-sizes"), (a = document.createElement("img")).onload = function() {
                n && (i.attr("srcset", n), o && i.attr("sizes", o)), i.attr("src", s).removeAttr("data-lazy data-srcset data-sizes").removeClass("slick-loading"), !0 === r.options.adaptiveHeight && r.setPosition(), r.$slider.trigger("lazyLoaded", [r, i, s]), r.progressiveLazyLoad()
            }, a.onerror = function() {
                t < 3 ? setTimeout((function() {
                    r.progressiveLazyLoad(t + 1)
                }), 500) : (i.removeAttr("data-lazy").removeClass("slick-loading").addClass("slick-lazyload-error"), r.$slider.trigger("lazyLoadError", [r, i, s]), r.progressiveLazyLoad())
            }, a.src = s) : r.$slider.trigger("allImagesLoaded", [r])
        }, i.prototype.refresh = function(t) {
            var i, s, n = this;
            s = n.slideCount - n.options.slidesToShow, !n.options.infinite && n.currentSlide > s && (n.currentSlide = s), n.slideCount <= n.options.slidesToShow && (n.currentSlide = 0), i = n.currentSlide, n.destroy(!0), e.extend(n, n.initials, {
                currentSlide: i
            }), n.init(), t || n.changeSlide({
                data: {
                    message: "index",
                    index: i
                }
            }, !1)
        }, i.prototype.registerBreakpoints = function() {
            var t, i, s, n = this,
                o = n.options.responsive || null;
            if ("array" === e.type(o) && o.length) {
                for (t in n.respondTo = n.options.respondTo || "window", o)
                    if (s = n.breakpoints.length - 1, o.hasOwnProperty(t)) {
                        for (i = o[t].breakpoint; s >= 0;) n.breakpoints[s] && n.breakpoints[s] === i && n.breakpoints.splice(s, 1), s--;
                        n.breakpoints.push(i), n.breakpointSettings[i] = o[t].settings
                    }
                n.breakpoints.sort((function(e, t) {
                    return n.options.mobileFirst ? e - t : t - e
                }))
            }
        }, i.prototype.reinit = function() {
            var t = this;
            t.$slides = t.$slideTrack.children(t.options.slide).addClass("slick-slide"), t.slideCount = t.$slides.length, t.currentSlide >= t.slideCount && 0 !== t.currentSlide && (t.currentSlide = t.currentSlide - t.options.slidesToScroll), t.slideCount <= t.options.slidesToShow && (t.currentSlide = 0), t.registerBreakpoints(), t.setProps(), t.setupInfinite(), t.buildArrows(), t.updateArrows(), t.initArrowEvents(), t.buildDots(), t.updateDots(), t.initDotEvents(), t.cleanUpSlideEvents(), t.initSlideEvents(), t.checkResponsive(!1, !0), !0 === t.options.focusOnSelect && e(t.$slideTrack).children().on("click.slick", t.selectHandler), t.setSlideClasses("number" == typeof t.currentSlide ? t.currentSlide : 0), t.setPosition(), t.focusHandler(), t.paused = !t.options.autoplay, t.autoPlay(), t.$slider.trigger("reInit", [t])
        }, i.prototype.resize = function() {
            var t = this;
            e(window).width() !== t.windowWidth && (clearTimeout(t.windowDelay), t.windowDelay = window.setTimeout((function() {
                t.windowWidth = e(window).width(), t.checkResponsive(), t.unslicked || t.setPosition()
            }), 50))
        }, i.prototype.removeSlide = i.prototype.slickRemove = function(e, t, i) {
            var s = this;
            if (e = "boolean" == typeof e ? !0 === (t = e) ? 0 : s.slideCount - 1 : !0 === t ? --e : e, s.slideCount < 1 || e < 0 || e > s.slideCount - 1) return !1;
            s.unload(), !0 === i ? s.$slideTrack.children().remove() : s.$slideTrack.children(this.options.slide).eq(e).remove(), s.$slides = s.$slideTrack.children(this.options.slide), s.$slideTrack.children(this.options.slide).detach(), s.$slideTrack.append(s.$slides), s.$slidesCache = s.$slides, s.reinit()
        }, i.prototype.setCSS = function(e) {
            var t, i, s = this,
                n = {};
            !0 === s.options.rtl && (e = -e), t = "left" == s.positionProp ? Math.ceil(e) + "px" : "0px", i = "top" == s.positionProp ? Math.ceil(e) + "px" : "0px", n[s.positionProp] = e, !1 === s.transformsEnabled ? s.$slideTrack.css(n) : (n = {}, !1 === s.cssTransitions ? (n[s.animType] = "translate(" + t + ", " + i + ")", s.$slideTrack.css(n)) : (n[s.animType] = "translate3d(" + t + ", " + i + ", 0px)", s.$slideTrack.css(n)))
        }, i.prototype.setDimensions = function() {
            var e = this;
            !1 === e.options.vertical ? !0 === e.options.centerMode && e.$list.css({
                padding: "0px " + e.options.centerPadding
            }) : (e.$list.height(e.$slides.first().outerHeight(!0) * e.options.slidesToShow), !0 === e.options.centerMode && e.$list.css({
                padding: e.options.centerPadding + " 0px"
            })), e.listWidth = e.$list.width(), e.listHeight = e.$list.height(), !1 === e.options.vertical && !1 === e.options.variableWidth ? (e.slideWidth = Math.ceil(e.listWidth / e.options.slidesToShow), e.$slideTrack.width(Math.ceil(e.slideWidth * e.$slideTrack.children(".slick-slide").length))) : !0 === e.options.variableWidth ? e.$slideTrack.width(5e3 * e.slideCount) : (e.slideWidth = Math.ceil(e.listWidth), e.$slideTrack.height(Math.ceil(e.$slides.first().outerHeight(!0) * e.$slideTrack.children(".slick-slide").length)));
            var t = e.$slides.first().outerWidth(!0) - e.$slides.first().width();
            !1 === e.options.variableWidth && e.$slideTrack.children(".slick-slide").width(e.slideWidth - t)
        }, i.prototype.setFade = function() {
            var t, i = this;
            i.$slides.each((function(s, n) {
                t = i.slideWidth * s * -1, !0 === i.options.rtl ? e(n).css({
                    position: "relative",
                    right: t,
                    top: 0,
                    zIndex: i.options.zIndex - 2,
                    opacity: 0
                }) : e(n).css({
                    position: "relative",
                    left: t,
                    top: 0,
                    zIndex: i.options.zIndex - 2,
                    opacity: 0
                })
            })), i.$slides.eq(i.currentSlide).css({
                zIndex: i.options.zIndex - 1,
                opacity: 1
            })
        }, i.prototype.setHeight = function() {
            var e = this;
            if (1 === e.options.slidesToShow && !0 === e.options.adaptiveHeight && !1 === e.options.vertical) {
                var t = e.$slides.eq(e.currentSlide).outerHeight(!0);
                e.$list.css("height", t)
            }
        }, i.prototype.setOption = i.prototype.slickSetOption = function() {
            var t, i, s, n, o, a = this,
                r = !1;
            if ("object" === e.type(arguments[0]) ? (s = arguments[0], r = arguments[1], o = "multiple") : "string" === e.type(arguments[0]) && (s = arguments[0], n = arguments[1], r = arguments[2], "responsive" === arguments[0] && "array" === e.type(arguments[1]) ? o = "responsive" : void 0 !== arguments[1] && (o = "single")), "single" === o) a.options[s] = n;
            else if ("multiple" === o) e.each(s, (function(e, t) {
                a.options[e] = t
            }));
            else if ("responsive" === o)
                for (i in n)
                    if ("array" !== e.type(a.options.responsive)) a.options.responsive = [n[i]];
                    else {
                        for (t = a.options.responsive.length - 1; t >= 0;) a.options.responsive[t].breakpoint === n[i].breakpoint && a.options.responsive.splice(t, 1), t--;
                        a.options.responsive.push(n[i])
                    }
            r && (a.unload(), a.reinit())
        }, i.prototype.setPosition = function() {
            var e = this;
            e.setDimensions(), e.setHeight(), !1 === e.options.fade ? e.setCSS(e.getLeft(e.currentSlide)) : e.setFade(), e.$slider.trigger("setPosition", [e])
        }, i.prototype.setProps = function() {
            var e = this,
                t = document.body.style;
            e.positionProp = !0 === e.options.vertical ? "top" : "left", "top" === e.positionProp ? e.$slider.addClass("slick-vertical") : e.$slider.removeClass("slick-vertical"), void 0 === t.WebkitTransition && void 0 === t.MozTransition && void 0 === t.msTransition || !0 === e.options.useCSS && (e.cssTransitions = !0), e.options.fade && ("number" == typeof e.options.zIndex ? e.options.zIndex < 3 && (e.options.zIndex = 3) : e.options.zIndex = e.defaults.zIndex), void 0 !== t.OTransform && (e.animType = "OTransform", e.transformType = "-o-transform", e.transitionType = "OTransition", void 0 === t.perspectiveProperty && void 0 === t.webkitPerspective && (e.animType = !1)), void 0 !== t.MozTransform && (e.animType = "MozTransform", e.transformType = "-moz-transform", e.transitionType = "MozTransition", void 0 === t.perspectiveProperty && void 0 === t.MozPerspective && (e.animType = !1)), void 0 !== t.webkitTransform && (e.animType = "webkitTransform", e.transformType = "-webkit-transform", e.transitionType = "webkitTransition", void 0 === t.perspectiveProperty && void 0 === t.webkitPerspective && (e.animType = !1)), void 0 !== t.msTransform && (e.animType = "msTransform", e.transformType = "-ms-transform", e.transitionType = "msTransition", void 0 === t.msTransform && (e.animType = !1)), void 0 !== t.transform && !1 !== e.animType && (e.animType = "transform", e.transformType = "transform", e.transitionType = "transition"), e.transformsEnabled = e.options.useTransform && null !== e.animType && !1 !== e.animType
        }, i.prototype.setSlideClasses = function(e) {
            var t, i, s, n, o = this;
            if (i = o.$slider.find(".slick-slide").removeClass("slick-active slick-center slick-current").attr("aria-hidden", "true"), o.$slides.eq(e).addClass("slick-current"), !0 === o.options.centerMode) {
                var a = o.options.slidesToShow % 2 == 0 ? 1 : 0;
                t = Math.floor(o.options.slidesToShow / 2), !0 === o.options.infinite && (e >= t && e <= o.slideCount - 1 - t ? o.$slides.slice(e - t + a, e + t + 1).addClass("slick-active").attr("aria-hidden", "false") : (s = o.options.slidesToShow + e, i.slice(s - t + 1 + a, s + t + 2).addClass("slick-active").attr("aria-hidden", "false")), 0 === e ? i.eq(o.options.slidesToShow + o.slideCount + 1).addClass("slick-center") : e === o.slideCount - 1 && i.eq(o.options.slidesToShow).addClass("slick-center")), o.$slides.eq(e).addClass("slick-center")
            } else e >= 0 && e <= o.slideCount - o.options.slidesToShow ? o.$slides.slice(e, e + o.options.slidesToShow).addClass("slick-active").attr("aria-hidden", "false") : i.length <= o.options.slidesToShow ? i.addClass("slick-active").attr("aria-hidden", "false") : (n = o.slideCount % o.options.slidesToShow, s = !0 === o.options.infinite ? o.options.slidesToShow + e : e, o.options.slidesToShow == o.options.slidesToScroll && o.slideCount - e < o.options.slidesToShow ? i.slice(s - (o.options.slidesToShow - n), s + n).addClass("slick-active").attr("aria-hidden", "false") : i.slice(s, s + o.options.slidesToShow).addClass("slick-active").attr("aria-hidden", "false"));
            "ondemand" !== o.options.lazyLoad && "anticipated" !== o.options.lazyLoad || o.lazyLoad()
        }, i.prototype.setupInfinite = function() {
            var t, i, s, n = this;
            if (!0 === n.options.fade && (n.options.centerMode = !1), !0 === n.options.infinite && !1 === n.options.fade && (i = null, n.slideCount > n.options.slidesToShow)) {
                for (s = !0 === n.options.centerMode ? n.options.slidesToShow + 1 : n.options.slidesToShow, t = n.slideCount; t > n.slideCount - s; t -= 1) i = t - 1, e(n.$slides[i]).clone(!0).attr("id", "").attr("data-slick-index", i - n.slideCount).prependTo(n.$slideTrack).addClass("slick-cloned");
                for (t = 0; t < s + n.slideCount; t += 1) i = t, e(n.$slides[i]).clone(!0).attr("id", "").attr("data-slick-index", i + n.slideCount).appendTo(n.$slideTrack).addClass("slick-cloned");
                n.$slideTrack.find(".slick-cloned").find("[id]").each((function() {
                    e(this).attr("id", "")
                }))
            }
        }, i.prototype.interrupt = function(e) {
            e || this.autoPlay(), this.interrupted = e
        }, i.prototype.selectHandler = function(t) {
            var i = this,
                s = e(t.target).is(".slick-slide") ? e(t.target) : e(t.target).parents(".slick-slide"),
                n = parseInt(s.attr("data-slick-index"));
            n || (n = 0), i.slideCount <= i.options.slidesToShow ? i.slideHandler(n, !1, !0) : i.slideHandler(n)
        }, i.prototype.slideHandler = function(e, t, i) {
            var s, n, o, a, r, l, d = this;
            if (t = t || !1, !(!0 === d.animating && !0 === d.options.waitForAnimate || !0 === d.options.fade && d.currentSlide === e))
                if (!1 === t && d.asNavFor(e), s = e, r = d.getLeft(s), a = d.getLeft(d.currentSlide), d.currentLeft = null === d.swipeLeft ? a : d.swipeLeft, !1 === d.options.infinite && !1 === d.options.centerMode && (e < 0 || e > d.getDotCount() * d.options.slidesToScroll)) !1 === d.options.fade && (s = d.currentSlide, !0 !== i && d.slideCount > d.options.slidesToShow ? d.animateSlide(a, (function() {
                    d.postSlide(s)
                })) : d.postSlide(s));
                else if (!1 === d.options.infinite && !0 === d.options.centerMode && (e < 0 || e > d.slideCount - d.options.slidesToScroll)) !1 === d.options.fade && (s = d.currentSlide, !0 !== i && d.slideCount > d.options.slidesToShow ? d.animateSlide(a, (function() {
                d.postSlide(s)
            })) : d.postSlide(s));
            else {
                if (d.options.autoplay && clearInterval(d.autoPlayTimer), n = s < 0 ? d.slideCount % d.options.slidesToScroll != 0 ? d.slideCount - d.slideCount % d.options.slidesToScroll : d.slideCount + s : s >= d.slideCount ? d.slideCount % d.options.slidesToScroll != 0 ? 0 : s - d.slideCount : s, d.animating = !0, d.$slider.trigger("beforeChange", [d, d.currentSlide, n]), o = d.currentSlide, d.currentSlide = n, d.setSlideClasses(d.currentSlide), d.options.asNavFor && (l = (l = d.getNavTarget()).slick("getSlick")).slideCount <= l.options.slidesToShow && l.setSlideClasses(d.currentSlide), d.updateDots(), d.updateArrows(), !0 === d.options.fade) return !0 !== i ? (d.fadeSlideOut(o), d.fadeSlide(n, (function() {
                    d.postSlide(n)
                }))) : d.postSlide(n), void d.animateHeight();
                !0 !== i && d.slideCount > d.options.slidesToShow ? d.animateSlide(r, (function() {
                    d.postSlide(n)
                })) : d.postSlide(n)
            }
        }, i.prototype.startLoad = function() {
            var e = this;
            !0 === e.options.arrows && e.slideCount > e.options.slidesToShow && (e.$prevArrow.hide(), e.$nextArrow.hide()), !0 === e.options.dots && e.slideCount > e.options.slidesToShow && e.$dots.hide(), e.$slider.addClass("slick-loading")
        }, i.prototype.swipeDirection = function() {
            var e, t, i, s, n = this;
            return e = n.touchObject.startX - n.touchObject.curX, t = n.touchObject.startY - n.touchObject.curY, i = Math.atan2(t, e), (s = Math.round(180 * i / Math.PI)) < 0 && (s = 360 - Math.abs(s)), s <= 45 && s >= 0 || s <= 360 && s >= 315 ? !1 === n.options.rtl ? "left" : "right" : s >= 135 && s <= 225 ? !1 === n.options.rtl ? "right" : "left" : !0 === n.options.verticalSwiping ? s >= 35 && s <= 135 ? "down" : "up" : "vertical"
        }, i.prototype.swipeEnd = function(e) {
            var t, i, s = this;
            if (s.dragging = !1, s.swiping = !1, s.scrolling) return s.scrolling = !1, !1;
            if (s.interrupted = !1, s.shouldClick = !(s.touchObject.swipeLength > 10), void 0 === s.touchObject.curX) return !1;
            if (!0 === s.touchObject.edgeHit && s.$slider.trigger("edge", [s, s.swipeDirection()]), s.touchObject.swipeLength >= s.touchObject.minSwipe) {
                switch (i = s.swipeDirection()) {
                    case "left":
                    case "down":
                        t = s.options.swipeToSlide ? s.checkNavigable(s.currentSlide + s.getSlideCount()) : s.currentSlide + s.getSlideCount(), s.currentDirection = 0;
                        break;
                    case "right":
                    case "up":
                        t = s.options.swipeToSlide ? s.checkNavigable(s.currentSlide - s.getSlideCount()) : s.currentSlide - s.getSlideCount(), s.currentDirection = 1
                }
                "vertical" != i && (s.slideHandler(t), s.touchObject = {}, s.$slider.trigger("swipe", [s, i]))
            } else s.touchObject.startX !== s.touchObject.curX && (s.slideHandler(s.currentSlide), s.touchObject = {})
        }, i.prototype.swipeHandler = function(e) {
            var t = this;
            if (!(!1 === t.options.swipe || "ontouchend" in document && !1 === t.options.swipe || !1 === t.options.draggable && -1 !== e.type.indexOf("mouse"))) switch (t.touchObject.fingerCount = e.originalEvent && void 0 !== e.originalEvent.touches ? e.originalEvent.touches.length : 1, t.touchObject.minSwipe = t.listWidth / t.options.touchThreshold, !0 === t.options.verticalSwiping && (t.touchObject.minSwipe = t.listHeight / t.options.touchThreshold), e.data.action) {
                case "start":
                    t.swipeStart(e);
                    break;
                case "move":
                    t.swipeMove(e);
                    break;
                case "end":
                    t.swipeEnd(e)
            }
        }, i.prototype.swipeMove = function(e) {
            var t, i, s, n, o, a, r = this;
            return o = void 0 !== e.originalEvent ? e.originalEvent.touches : null, !(!r.dragging || r.scrolling || o && 1 !== o.length) && (t = r.getLeft(r.currentSlide), r.touchObject.curX = void 0 !== o ? o[0].pageX : e.clientX, r.touchObject.curY = void 0 !== o ? o[0].pageY : e.clientY, r.touchObject.swipeLength = Math.round(Math.sqrt(Math.pow(r.touchObject.curX - r.touchObject.startX, 2))), a = Math.round(Math.sqrt(Math.pow(r.touchObject.curY - r.touchObject.startY, 2))), !r.options.verticalSwiping && !r.swiping && a > 4 ? (r.scrolling = !0, !1) : (!0 === r.options.verticalSwiping && (r.touchObject.swipeLength = a), i = r.swipeDirection(), void 0 !== e.originalEvent && r.touchObject.swipeLength > 4 && (r.swiping = !0, e.preventDefault()), n = (!1 === r.options.rtl ? 1 : -1) * (r.touchObject.curX > r.touchObject.startX ? 1 : -1), !0 === r.options.verticalSwiping && (n = r.touchObject.curY > r.touchObject.startY ? 1 : -1), s = r.touchObject.swipeLength, r.touchObject.edgeHit = !1, !1 === r.options.infinite && (0 === r.currentSlide && "right" === i || r.currentSlide >= r.getDotCount() && "left" === i) && (s = r.touchObject.swipeLength * r.options.edgeFriction, r.touchObject.edgeHit = !0), !1 === r.options.vertical ? r.swipeLeft = t + s * n : r.swipeLeft = t + s * (r.$list.height() / r.listWidth) * n, !0 === r.options.verticalSwiping && (r.swipeLeft = t + s * n), !0 !== r.options.fade && !1 !== r.options.touchMove && (!0 === r.animating ? (r.swipeLeft = null, !1) : void r.setCSS(r.swipeLeft))))
        }, i.prototype.swipeStart = function(e) {
            var t, i = this;
            if (i.interrupted = !0, 1 !== i.touchObject.fingerCount || i.slideCount <= i.options.slidesToShow) return i.touchObject = {}, !1;
            void 0 !== e.originalEvent && void 0 !== e.originalEvent.touches && (t = e.originalEvent.touches[0]), i.touchObject.startX = i.touchObject.curX = void 0 !== t ? t.pageX : e.clientX, i.touchObject.startY = i.touchObject.curY = void 0 !== t ? t.pageY : e.clientY, i.dragging = !0
        }, i.prototype.unfilterSlides = i.prototype.slickUnfilter = function() {
            var e = this;
            null !== e.$slidesCache && (e.unload(), e.$slideTrack.children(this.options.slide).detach(), e.$slidesCache.appendTo(e.$slideTrack), e.reinit())
        }, i.prototype.unload = function() {
            var t = this;
            e(".slick-cloned", t.$slider).remove(), t.$dots && t.$dots.remove(), t.$prevArrow && t.htmlExpr.test(t.options.prevArrow) && t.$prevArrow.remove(), t.$nextArrow && t.htmlExpr.test(t.options.nextArrow) && t.$nextArrow.remove(), t.$slides.removeClass("slick-slide slick-active slick-visible slick-current").attr("aria-hidden", "true").css("width", "")
        }, i.prototype.unslick = function(e) {
            var t = this;
            t.$slider.trigger("unslick", [t, e]), t.destroy()
        }, i.prototype.updateArrows = function() {
            var e = this;
            Math.floor(e.options.slidesToShow / 2), !0 === e.options.arrows && e.slideCount > e.options.slidesToShow && !e.options.infinite && (e.$prevArrow.removeClass("slick-disabled").attr("aria-disabled", "false"), e.$nextArrow.removeClass("slick-disabled").attr("aria-disabled", "false"), 0 === e.currentSlide ? (e.$prevArrow.addClass("slick-disabled").attr("aria-disabled", "true"), e.$nextArrow.removeClass("slick-disabled").attr("aria-disabled", "false")) : (e.currentSlide >= e.slideCount - e.options.slidesToShow && !1 === e.options.centerMode || e.currentSlide >= e.slideCount - 1 && !0 === e.options.centerMode) && (e.$nextArrow.addClass("slick-disabled").attr("aria-disabled", "true"), e.$prevArrow.removeClass("slick-disabled").attr("aria-disabled", "false")))
        }, i.prototype.updateDots = function() {
            var e = this;
            null !== e.$dots && (e.$dots.find("li").removeClass("slick-active").end(), e.$dots.find("li").eq(Math.floor(e.currentSlide / e.options.slidesToScroll)).addClass("slick-active"))
        }, i.prototype.visibility = function() {
            var e = this;
            e.options.autoplay && (document[e.hidden] ? e.interrupted = !0 : e.interrupted = !1)
        }, e.fn.slick = function() {
            var e, t, s = this,
                n = arguments[0],
                o = Array.prototype.slice.call(arguments, 1),
                a = s.length;
            for (e = 0; e < a; e++)
                if ("object" == typeof n || void 0 === n ? s[e].slick = new i(s[e], n) : t = s[e].slick[n].apply(s[e].slick, o), void 0 !== t) return t;
            return s
        }
    })),
    function(e, t) {
        "object" == typeof exports && "undefined" != typeof module ? module.exports = t() : "function" == typeof define && define.amd ? define(t) : (e = "undefined" != typeof globalThis ? globalThis : e || self).Swiper = t()
    }(this, (function() {
        "use strict";

        function e(e) {
            return null !== e && "object" == typeof e && "constructor" in e && e.constructor === Object
        }

        function t(i, s) {
            void 0 === i && (i = {}), void 0 === s && (s = {}), Object.keys(s).forEach((n => {
                void 0 === i[n] ? i[n] = s[n] : e(s[n]) && e(i[n]) && Object.keys(s[n]).length > 0 && t(i[n], s[n])
            }))
        }
        const i = {
            body: {},
            addEventListener() {},
            removeEventListener() {},
            activeElement: {
                blur() {},
                nodeName: ""
            },
            querySelector: () => null,
            querySelectorAll: () => [],
            getElementById: () => null,
            createEvent: () => ({
                initEvent() {}
            }),
            createElement: () => ({
                children: [],
                childNodes: [],
                style: {},
                setAttribute() {},
                getElementsByTagName: () => []
            }),
            createElementNS: () => ({}),
            importNode: () => null,
            location: {
                hash: "",
                host: "",
                hostname: "",
                href: "",
                origin: "",
                pathname: "",
                protocol: "",
                search: ""
            }
        };

        function s() {
            const e = "undefined" != typeof document ? document : {};
            return t(e, i), e
        }
        const n = {
            document: i,
            navigator: {
                userAgent: ""
            },
            location: {
                hash: "",
                host: "",
                hostname: "",
                href: "",
                origin: "",
                pathname: "",
                protocol: "",
                search: ""
            },
            history: {
                replaceState() {},
                pushState() {},
                go() {},
                back() {}
            },
            CustomEvent: function() {
                return this
            },
            addEventListener() {},
            removeEventListener() {},
            getComputedStyle: () => ({
                getPropertyValue: () => ""
            }),
            Image() {},
            Date() {},
            screen: {},
            setTimeout() {},
            clearTimeout() {},
            matchMedia: () => ({}),
            requestAnimationFrame: e => "undefined" == typeof setTimeout ? (e(), null) : setTimeout(e, 0),
            cancelAnimationFrame(e) {
                "undefined" != typeof setTimeout && clearTimeout(e)
            }
        };

        function o() {
            const e = "undefined" != typeof window ? window : {};
            return t(e, n), e
        }
        class a extends Array {
            constructor(e) {
                "number" == typeof e ? super(e) : (super(...e || []), function(e) {
                    const t = e.__proto__;
                    Object.defineProperty(e, "__proto__", {
                        get: () => t,
                        set(e) {
                            t.__proto__ = e
                        }
                    })
                }(this))
            }
        }

        function r(e) {
            void 0 === e && (e = []);
            const t = [];
            return e.forEach((e => {
                Array.isArray(e) ? t.push(...r(e)) : t.push(e)
            })), t
        }

        function l(e, t) {
            return Array.prototype.filter.call(e, t)
        }

        function d(e, t) {
            const i = o(),
                n = s();
            let r = [];
            if (!t && e instanceof a) return e;
            if (!e) return new a(r);
            if ("string" == typeof e) {
                const i = e.trim();
                if (i.indexOf("<") >= 0 && i.indexOf(">") >= 0) {
                    let e = "div";
                    0 === i.indexOf("<li") && (e = "ul"), 0 === i.indexOf("<tr") && (e = "tbody"), 0 !== i.indexOf("<td") && 0 !== i.indexOf("<th") || (e = "tr"), 0 === i.indexOf("<tbody") && (e = "table"), 0 === i.indexOf("<option") && (e = "select");
                    const t = n.createElement(e);
                    t.innerHTML = i;
                    for (let e = 0; e < t.childNodes.length; e += 1) r.push(t.childNodes[e])
                } else r = function(e, t) {
                    if ("string" != typeof e) return [e];
                    const i = [],
                        s = t.querySelectorAll(e);
                    for (let e = 0; e < s.length; e += 1) i.push(s[e]);
                    return i
                }(e.trim(), t || n)
            } else if (e.nodeType || e === i || e === n) r.push(e);
            else if (Array.isArray(e)) {
                if (e instanceof a) return e;
                r = e
            }
            return new a(function(e) {
                const t = [];
                for (let i = 0; i < e.length; i += 1) - 1 === t.indexOf(e[i]) && t.push(e[i]);
                return t
            }(r))
        }
        d.fn = a.prototype;
        const c = {
            addClass: function() {
                for (var e = arguments.length, t = new Array(e), i = 0; i < e; i++) t[i] = arguments[i];
                const s = r(t.map((e => e.split(" "))));
                return this.forEach((e => {
                    e.classList.add(...s)
                })), this
            },
            removeClass: function() {
                for (var e = arguments.length, t = new Array(e), i = 0; i < e; i++) t[i] = arguments[i];
                const s = r(t.map((e => e.split(" "))));
                return this.forEach((e => {
                    e.classList.remove(...s)
                })), this
            },
            hasClass: function() {
                for (var e = arguments.length, t = new Array(e), i = 0; i < e; i++) t[i] = arguments[i];
                const s = r(t.map((e => e.split(" "))));
                return l(this, (e => s.filter((t => e.classList.contains(t))).length > 0)).length > 0
            },
            toggleClass: function() {
                for (var e = arguments.length, t = new Array(e), i = 0; i < e; i++) t[i] = arguments[i];
                const s = r(t.map((e => e.split(" "))));
                this.forEach((e => {
                    s.forEach((t => {
                        e.classList.toggle(t)
                    }))
                }))
            },
            attr: function(e, t) {
                if (1 === arguments.length && "string" == typeof e) return this[0] ? this[0].getAttribute(e) : void 0;
                for (let i = 0; i < this.length; i += 1)
                    if (2 === arguments.length) this[i].setAttribute(e, t);
                    else
                        for (const t in e) this[i][t] = e[t], this[i].setAttribute(t, e[t]);
                return this
            },
            removeAttr: function(e) {
                for (let t = 0; t < this.length; t += 1) this[t].removeAttribute(e);
                return this
            },
            transform: function(e) {
                for (let t = 0; t < this.length; t += 1) this[t].style.transform = e;
                return this
            },
            transition: function(e) {
                for (let t = 0; t < this.length; t += 1) this[t].style.transitionDuration = "string" != typeof e ? `${e}ms` : e;
                return this
            },
            on: function() {
                for (var e = arguments.length, t = new Array(e), i = 0; i < e; i++) t[i] = arguments[i];
                let [s, n, o, a] = t;

                function r(e) {
                    const t = e.target;
                    if (!t) return;
                    const i = e.target.dom7EventData || [];
                    if (i.indexOf(e) < 0 && i.unshift(e), d(t).is(n)) o.apply(t, i);
                    else {
                        const e = d(t).parents();
                        for (let t = 0; t < e.length; t += 1) d(e[t]).is(n) && o.apply(e[t], i)
                    }
                }

                function l(e) {
                    const t = e && e.target && e.target.dom7EventData || [];
                    t.indexOf(e) < 0 && t.unshift(e), o.apply(this, t)
                }
                "function" == typeof t[1] && ([s, o, a] = t, n = void 0), a || (a = !1);
                const c = s.split(" ");
                let u;
                for (let e = 0; e < this.length; e += 1) {
                    const t = this[e];
                    if (n)
                        for (u = 0; u < c.length; u += 1) {
                            const e = c[u];
                            t.dom7LiveListeners || (t.dom7LiveListeners = {}), t.dom7LiveListeners[e] || (t.dom7LiveListeners[e] = []), t.dom7LiveListeners[e].push({
                                listener: o,
                                proxyListener: r
                            }), t.addEventListener(e, r, a)
                        } else
                            for (u = 0; u < c.length; u += 1) {
                                const e = c[u];
                                t.dom7Listeners || (t.dom7Listeners = {}), t.dom7Listeners[e] || (t.dom7Listeners[e] = []), t.dom7Listeners[e].push({
                                    listener: o,
                                    proxyListener: l
                                }), t.addEventListener(e, l, a)
                            }
                }
                return this
            },
            off: function() {
                for (var e = arguments.length, t = new Array(e), i = 0; i < e; i++) t[i] = arguments[i];
                let [s, n, o, a] = t;
                "function" == typeof t[1] && ([s, o, a] = t, n = void 0), a || (a = !1);
                const r = s.split(" ");
                for (let e = 0; e < r.length; e += 1) {
                    const t = r[e];
                    for (let e = 0; e < this.length; e += 1) {
                        const i = this[e];
                        let s;
                        if (!n && i.dom7Listeners ? s = i.dom7Listeners[t] : n && i.dom7LiveListeners && (s = i.dom7LiveListeners[t]), s && s.length)
                            for (let e = s.length - 1; e >= 0; e -= 1) {
                                const n = s[e];
                                o && n.listener === o || o && n.listener && n.listener.dom7proxy && n.listener.dom7proxy === o ? (i.removeEventListener(t, n.proxyListener, a), s.splice(e, 1)) : o || (i.removeEventListener(t, n.proxyListener, a), s.splice(e, 1))
                            }
                    }
                }
                return this
            },
            trigger: function() {
                const e = o();
                for (var t = arguments.length, i = new Array(t), s = 0; s < t; s++) i[s] = arguments[s];
                const n = i[0].split(" "),
                    a = i[1];
                for (let t = 0; t < n.length; t += 1) {
                    const s = n[t];
                    for (let t = 0; t < this.length; t += 1) {
                        const n = this[t];
                        if (e.CustomEvent) {
                            const t = new e.CustomEvent(s, {
                                detail: a,
                                bubbles: !0,
                                cancelable: !0
                            });
                            n.dom7EventData = i.filter(((e, t) => t > 0)), n.dispatchEvent(t), n.dom7EventData = [], delete n.dom7EventData
                        }
                    }
                }
                return this
            },
            transitionEnd: function(e) {
                const t = this;
                return e && t.on("transitionend", (function i(s) {
                    s.target === this && (e.call(this, s), t.off("transitionend", i))
                })), this
            },
            outerWidth: function(e) {
                if (this.length > 0) {
                    if (e) {
                        const e = this.styles();
                        return this[0].offsetWidth + parseFloat(e.getPropertyValue("margin-right")) + parseFloat(e.getPropertyValue("margin-left"))
                    }
                    return this[0].offsetWidth
                }
                return null
            },
            outerHeight: function(e) {
                if (this.length > 0) {
                    if (e) {
                        const e = this.styles();
                        return this[0].offsetHeight + parseFloat(e.getPropertyValue("margin-top")) + parseFloat(e.getPropertyValue("margin-bottom"))
                    }
                    return this[0].offsetHeight
                }
                return null
            },
            styles: function() {
                const e = o();
                return this[0] ? e.getComputedStyle(this[0], null) : {}
            },
            offset: function() {
                if (this.length > 0) {
                    const e = o(),
                        t = s(),
                        i = this[0],
                        n = i.getBoundingClientRect(),
                        a = t.body,
                        r = i.clientTop || a.clientTop || 0,
                        l = i.clientLeft || a.clientLeft || 0,
                        d = i === e ? e.scrollY : i.scrollTop,
                        c = i === e ? e.scrollX : i.scrollLeft;
                    return {
                        top: n.top + d - r,
                        left: n.left + c - l
                    }
                }
                return null
            },
            css: function(e, t) {
                const i = o();
                let s;
                if (1 === arguments.length) {
                    if ("string" != typeof e) {
                        for (s = 0; s < this.length; s += 1)
                            for (const t in e) this[s].style[t] = e[t];
                        return this
                    }
                    if (this[0]) return i.getComputedStyle(this[0], null).getPropertyValue(e)
                }
                if (2 === arguments.length && "string" == typeof e) {
                    for (s = 0; s < this.length; s += 1) this[s].style[e] = t;
                    return this
                }
                return this
            },
            each: function(e) {
                return e ? (this.forEach(((t, i) => {
                    e.apply(t, [t, i])
                })), this) : this
            },
            html: function(e) {
                if (void 0 === e) return this[0] ? this[0].innerHTML : null;
                for (let t = 0; t < this.length; t += 1) this[t].innerHTML = e;
                return this
            },
            text: function(e) {
                if (void 0 === e) return this[0] ? this[0].textContent.trim() : null;
                for (let t = 0; t < this.length; t += 1) this[t].textContent = e;
                return this
            },
            is: function(e) {
                const t = o(),
                    i = s(),
                    n = this[0];
                let r, l;
                if (!n || void 0 === e) return !1;
                if ("string" == typeof e) {
                    if (n.matches) return n.matches(e);
                    if (n.webkitMatchesSelector) return n.webkitMatchesSelector(e);
                    if (n.msMatchesSelector) return n.msMatchesSelector(e);
                    for (r = d(e), l = 0; l < r.length; l += 1)
                        if (r[l] === n) return !0;
                    return !1
                }
                if (e === i) return n === i;
                if (e === t) return n === t;
                if (e.nodeType || e instanceof a) {
                    for (r = e.nodeType ? [e] : e, l = 0; l < r.length; l += 1)
                        if (r[l] === n) return !0;
                    return !1
                }
                return !1
            },
            index: function() {
                let e, t = this[0];
                if (t) {
                    for (e = 0; null !== (t = t.previousSibling);) 1 === t.nodeType && (e += 1);
                    return e
                }
            },
            eq: function(e) {
                if (void 0 === e) return this;
                const t = this.length;
                if (e > t - 1) return d([]);
                if (e < 0) {
                    const i = t + e;
                    return d(i < 0 ? [] : [this[i]])
                }
                return d([this[e]])
            },
            append: function() {
                let e;
                const t = s();
                for (let i = 0; i < arguments.length; i += 1) {
                    e = i < 0 || arguments.length <= i ? void 0 : arguments[i];
                    for (let i = 0; i < this.length; i += 1)
                        if ("string" == typeof e) {
                            const s = t.createElement("div");
                            for (s.innerHTML = e; s.firstChild;) this[i].appendChild(s.firstChild)
                        } else if (e instanceof a)
                        for (let t = 0; t < e.length; t += 1) this[i].appendChild(e[t]);
                    else this[i].appendChild(e)
                }
                return this
            },
            prepend: function(e) {
                const t = s();
                let i, n;
                for (i = 0; i < this.length; i += 1)
                    if ("string" == typeof e) {
                        const s = t.createElement("div");
                        for (s.innerHTML = e, n = s.childNodes.length - 1; n >= 0; n -= 1) this[i].insertBefore(s.childNodes[n], this[i].childNodes[0])
                    } else if (e instanceof a)
                    for (n = 0; n < e.length; n += 1) this[i].insertBefore(e[n], this[i].childNodes[0]);
                else this[i].insertBefore(e, this[i].childNodes[0]);
                return this
            },
            next: function(e) {
                return this.length > 0 ? e ? this[0].nextElementSibling && d(this[0].nextElementSibling).is(e) ? d([this[0].nextElementSibling]) : d([]) : this[0].nextElementSibling ? d([this[0].nextElementSibling]) : d([]) : d([])
            },
            nextAll: function(e) {
                const t = [];
                let i = this[0];
                if (!i) return d([]);
                for (; i.nextElementSibling;) {
                    const s = i.nextElementSibling;
                    e ? d(s).is(e) && t.push(s) : t.push(s), i = s
                }
                return d(t)
            },
            prev: function(e) {
                if (this.length > 0) {
                    const t = this[0];
                    return e ? t.previousElementSibling && d(t.previousElementSibling).is(e) ? d([t.previousElementSibling]) : d([]) : t.previousElementSibling ? d([t.previousElementSibling]) : d([])
                }
                return d([])
            },
            prevAll: function(e) {
                const t = [];
                let i = this[0];
                if (!i) return d([]);
                for (; i.previousElementSibling;) {
                    const s = i.previousElementSibling;
                    e ? d(s).is(e) && t.push(s) : t.push(s), i = s
                }
                return d(t)
            },
            parent: function(e) {
                const t = [];
                for (let i = 0; i < this.length; i += 1) null !== this[i].parentNode && (e ? d(this[i].parentNode).is(e) && t.push(this[i].parentNode) : t.push(this[i].parentNode));
                return d(t)
            },
            parents: function(e) {
                const t = [];
                for (let i = 0; i < this.length; i += 1) {
                    let s = this[i].parentNode;
                    for (; s;) e ? d(s).is(e) && t.push(s) : t.push(s), s = s.parentNode
                }
                return d(t)
            },
            closest: function(e) {
                let t = this;
                return void 0 === e ? d([]) : (t.is(e) || (t = t.parents(e).eq(0)), t)
            },
            find: function(e) {
                const t = [];
                for (let i = 0; i < this.length; i += 1) {
                    const s = this[i].querySelectorAll(e);
                    for (let e = 0; e < s.length; e += 1) t.push(s[e])
                }
                return d(t)
            },
            children: function(e) {
                const t = [];
                for (let i = 0; i < this.length; i += 1) {
                    const s = this[i].children;
                    for (let i = 0; i < s.length; i += 1) e && !d(s[i]).is(e) || t.push(s[i])
                }
                return d(t)
            },
            filter: function(e) {
                return d(l(this, e))
            },
            remove: function() {
                for (let e = 0; e < this.length; e += 1) this[e].parentNode && this[e].parentNode.removeChild(this[e]);
                return this
            }
        };

        function u(e, t) {
            return void 0 === t && (t = 0), setTimeout(e, t)
        }

        function p() {
            return Date.now()
        }

        function h(e, t) {
            void 0 === t && (t = "x");
            const i = o();
            let s, n, a;
            const r = function(e) {
                const t = o();
                let i;
                return t.getComputedStyle && (i = t.getComputedStyle(e, null)), !i && e.currentStyle && (i = e.currentStyle), i || (i = e.style), i
            }(e);
            return i.WebKitCSSMatrix ? (n = r.transform || r.webkitTransform, n.split(",").length > 6 && (n = n.split(", ").map((e => e.replace(",", "."))).join(", ")), a = new i.WebKitCSSMatrix("none" === n ? "" : n)) : (a = r.MozTransform || r.OTransform || r.MsTransform || r.msTransform || r.transform || r.getPropertyValue("transform").replace("translate(", "matrix(1, 0, 0, 1,"), s = a.toString().split(",")), "x" === t && (n = i.WebKitCSSMatrix ? a.m41 : 16 === s.length ? parseFloat(s[12]) : parseFloat(s[4])), "y" === t && (n = i.WebKitCSSMatrix ? a.m42 : 16 === s.length ? parseFloat(s[13]) : parseFloat(s[5])), n || 0
        }

        function f(e) {
            return "object" == typeof e && null !== e && e.constructor && "Object" === Object.prototype.toString.call(e).slice(8, -1)
        }

        function m(e) {
            return "undefined" != typeof window && void 0 !== window.HTMLElement ? e instanceof HTMLElement : e && (1 === e.nodeType || 11 === e.nodeType)
        }

        function g() {
            const e = Object(arguments.length <= 0 ? void 0 : arguments[0]),
                t = ["__proto__", "constructor", "prototype"];
            for (let i = 1; i < arguments.length; i += 1) {
                const s = i < 0 || arguments.length <= i ? void 0 : arguments[i];
                if (null != s && !m(s)) {
                    const i = Object.keys(Object(s)).filter((e => t.indexOf(e) < 0));
                    for (let t = 0, n = i.length; t < n; t += 1) {
                        const n = i[t],
                            o = Object.getOwnPropertyDescriptor(s, n);
                        void 0 !== o && o.enumerable && (f(e[n]) && f(s[n]) ? s[n].__swiper__ ? e[n] = s[n] : g(e[n], s[n]) : !f(e[n]) && f(s[n]) ? (e[n] = {}, s[n].__swiper__ ? e[n] = s[n] : g(e[n], s[n])) : e[n] = s[n])
                    }
                }
            }
            return e
        }

        function v(e, t, i) {
            e.style.setProperty(t, i)
        }

        function b(e) {
            let {
                swiper: t,
                targetPosition: i,
                side: s
            } = e;
            const n = o(),
                a = -t.translate;
            let r, l = null;
            const d = t.params.speed;
            t.wrapperEl.style.scrollSnapType = "none", n.cancelAnimationFrame(t.cssModeFrameID);
            const c = i > a ? "next" : "prev",
                u = (e, t) => "next" === c && e >= t || "prev" === c && e <= t,
                p = () => {
                    r = (new Date).getTime(), null === l && (l = r);
                    const e = Math.max(Math.min((r - l) / d, 1), 0),
                        o = .5 - Math.cos(e * Math.PI) / 2;
                    let c = a + o * (i - a);
                    if (u(c, i) && (c = i), t.wrapperEl.scrollTo({
                            [s]: c
                        }), u(c, i)) return t.wrapperEl.style.overflow = "hidden", t.wrapperEl.style.scrollSnapType = "", setTimeout((() => {
                        t.wrapperEl.style.overflow = "", t.wrapperEl.scrollTo({
                            [s]: c
                        })
                    })), void n.cancelAnimationFrame(t.cssModeFrameID);
                    t.cssModeFrameID = n.requestAnimationFrame(p)
                };
            p()
        }
        let y, w, x;

        function T() {
            return y || (y = function() {
                const e = o(),
                    t = s();
                return {
                    smoothScroll: t.documentElement && "scrollBehavior" in t.documentElement.style,
                    touch: !!("ontouchstart" in e || e.DocumentTouch && t instanceof e.DocumentTouch),
                    passiveListener: function() {
                        let t = !1;
                        try {
                            const i = Object.defineProperty({}, "passive", {
                                get() {
                                    t = !0
                                }
                            });
                            e.addEventListener("testPassiveListener", null, i)
                        } catch (e) {}
                        return t
                    }(),
                    gestures: "ongesturestart" in e
                }
            }()), y
        }

        function S(e) {
            return void 0 === e && (e = {}), w || (w = function(e) {
                let {
                    userAgent: t
                } = void 0 === e ? {} : e;
                const i = T(),
                    s = o(),
                    n = s.navigator.platform,
                    a = t || s.navigator.userAgent,
                    r = {
                        ios: !1,
                        android: !1
                    },
                    l = s.screen.width,
                    d = s.screen.height,
                    c = a.match(/(Android);?[\s\/]+([\d.]+)?/);
                let u = a.match(/(iPad).*OS\s([\d_]+)/);
                const p = a.match(/(iPod)(.*OS\s([\d_]+))?/),
                    h = !u && a.match(/(iPhone\sOS|iOS)\s([\d_]+)/),
                    f = "Win32" === n;
                let m = "MacIntel" === n;
                return !u && m && i.touch && ["1024x1366", "1366x1024", "834x1194", "1194x834", "834x1112", "1112x834", "768x1024", "1024x768", "820x1180", "1180x820", "810x1080", "1080x810"].indexOf(`${l}x${d}`) >= 0 && (u = a.match(/(Version)\/([\d.]+)/), u || (u = [0, 1, "13_0_0"]), m = !1), c && !f && (r.os = "android", r.android = !0), (u || h || p) && (r.os = "ios", r.ios = !0), r
            }(e)), w
        }

        function C() {
            return x || (x = function() {
                const e = o();
                return {
                    isSafari: function() {
                        const t = e.navigator.userAgent.toLowerCase();
                        return t.indexOf("safari") >= 0 && t.indexOf("chrome") < 0 && t.indexOf("android") < 0
                    }(),
                    isWebView: /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(e.navigator.userAgent)
                }
            }()), x
        }
        Object.keys(c).forEach((e => {
            Object.defineProperty(d.fn, e, {
                value: c[e],
                writable: !0
            })
        }));
        var E = {
                on(e, t, i) {
                    const s = this;
                    if (!s.eventsListeners || s.destroyed) return s;
                    if ("function" != typeof t) return s;
                    const n = i ? "unshift" : "push";
                    return e.split(" ").forEach((e => {
                        s.eventsListeners[e] || (s.eventsListeners[e] = []), s.eventsListeners[e][n](t)
                    })), s
                },
                once(e, t, i) {
                    const s = this;
                    if (!s.eventsListeners || s.destroyed) return s;
                    if ("function" != typeof t) return s;

                    function n() {
                        s.off(e, n), n.__emitterProxy && delete n.__emitterProxy;
                        for (var i = arguments.length, o = new Array(i), a = 0; a < i; a++) o[a] = arguments[a];
                        t.apply(s, o)
                    }
                    return n.__emitterProxy = t, s.on(e, n, i)
                },
                onAny(e, t) {
                    const i = this;
                    if (!i.eventsListeners || i.destroyed) return i;
                    if ("function" != typeof e) return i;
                    const s = t ? "unshift" : "push";
                    return i.eventsAnyListeners.indexOf(e) < 0 && i.eventsAnyListeners[s](e), i
                },
                offAny(e) {
                    const t = this;
                    if (!t.eventsListeners || t.destroyed) return t;
                    if (!t.eventsAnyListeners) return t;
                    const i = t.eventsAnyListeners.indexOf(e);
                    return i >= 0 && t.eventsAnyListeners.splice(i, 1), t
                },
                off(e, t) {
                    const i = this;
                    return !i.eventsListeners || i.destroyed ? i : i.eventsListeners ? (e.split(" ").forEach((e => {
                        void 0 === t ? i.eventsListeners[e] = [] : i.eventsListeners[e] && i.eventsListeners[e].forEach(((s, n) => {
                            (s === t || s.__emitterProxy && s.__emitterProxy === t) && i.eventsListeners[e].splice(n, 1)
                        }))
                    })), i) : i
                },
                emit() {
                    const e = this;
                    if (!e.eventsListeners || e.destroyed) return e;
                    if (!e.eventsListeners) return e;
                    let t, i, s;
                    for (var n = arguments.length, o = new Array(n), a = 0; a < n; a++) o[a] = arguments[a];
                    return "string" == typeof o[0] || Array.isArray(o[0]) ? (t = o[0], i = o.slice(1, o.length), s = e) : (t = o[0].events, i = o[0].data, s = o[0].context || e), i.unshift(s), (Array.isArray(t) ? t : t.split(" ")).forEach((t => {
                        e.eventsAnyListeners && e.eventsAnyListeners.length && e.eventsAnyListeners.forEach((e => {
                            e.apply(s, [t, ...i])
                        })), e.eventsListeners && e.eventsListeners[t] && e.eventsListeners[t].forEach((e => {
                            e.apply(s, i)
                        }))
                    })), e
                }
            },
            M = {
                updateSize: function() {
                    const e = this;
                    let t, i;
                    const s = e.$el;
                    t = void 0 !== e.params.width && null !== e.params.width ? e.params.width : s[0].clientWidth, i = void 0 !== e.params.height && null !== e.params.height ? e.params.height : s[0].clientHeight, 0 === t && e.isHorizontal() || 0 === i && e.isVertical() || (t = t - parseInt(s.css("padding-left") || 0, 10) - parseInt(s.css("padding-right") || 0, 10), i = i - parseInt(s.css("padding-top") || 0, 10) - parseInt(s.css("padding-bottom") || 0, 10), Number.isNaN(t) && (t = 0), Number.isNaN(i) && (i = 0), Object.assign(e, {
                        width: t,
                        height: i,
                        size: e.isHorizontal() ? t : i
                    }))
                },
                updateSlides: function() {
                    const e = this;

                    function t(t) {
                        return e.isHorizontal() ? t : {
                            width: "height",
                            "margin-top": "margin-left",
                            "margin-bottom ": "margin-right",
                            "margin-left": "margin-top",
                            "margin-right": "margin-bottom",
                            "padding-left": "padding-top",
                            "padding-right": "padding-bottom",
                            marginRight: "marginBottom"
                        }[t]
                    }

                    function i(e, i) {
                        return parseFloat(e.getPropertyValue(t(i)) || 0)
                    }
                    const s = e.params,
                        {
                            $wrapperEl: n,
                            size: o,
                            rtlTranslate: a,
                            wrongRTL: r
                        } = e,
                        l = e.virtual && s.virtual.enabled,
                        d = l ? e.virtual.slides.length : e.slides.length,
                        c = n.children(`.${e.params.slideClass}`),
                        u = l ? e.virtual.slides.length : c.length;
                    let p = [];
                    const h = [],
                        f = [];
                    let m = s.slidesOffsetBefore;
                    "function" == typeof m && (m = s.slidesOffsetBefore.call(e));
                    let g = s.slidesOffsetAfter;
                    "function" == typeof g && (g = s.slidesOffsetAfter.call(e));
                    const b = e.snapGrid.length,
                        y = e.slidesGrid.length;
                    let w = s.spaceBetween,
                        x = -m,
                        T = 0,
                        S = 0;
                    if (void 0 === o) return;
                    "string" == typeof w && w.indexOf("%") >= 0 && (w = parseFloat(w.replace("%", "")) / 100 * o), e.virtualSize = -w, a ? c.css({
                        marginLeft: "",
                        marginBottom: "",
                        marginTop: ""
                    }) : c.css({
                        marginRight: "",
                        marginBottom: "",
                        marginTop: ""
                    }), s.centeredSlides && s.cssMode && (v(e.wrapperEl, "--swiper-centered-offset-before", ""), v(e.wrapperEl, "--swiper-centered-offset-after", ""));
                    const C = s.grid && s.grid.rows > 1 && e.grid;
                    let E;
                    C && e.grid.initSlides(u);
                    const M = "auto" === s.slidesPerView && s.breakpoints && Object.keys(s.breakpoints).filter((e => void 0 !== s.breakpoints[e].slidesPerView)).length > 0;
                    for (let n = 0; n < u; n += 1) {
                        E = 0;
                        const a = c.eq(n);
                        if (C && e.grid.updateSlide(n, a, u, t), "none" !== a.css("display")) {
                            if ("auto" === s.slidesPerView) {
                                M && (c[n].style[t("width")] = "");
                                const o = getComputedStyle(a[0]),
                                    r = a[0].style.transform,
                                    l = a[0].style.webkitTransform;
                                if (r && (a[0].style.transform = "none"), l && (a[0].style.webkitTransform = "none"), s.roundLengths) E = e.isHorizontal() ? a.outerWidth(!0) : a.outerHeight(!0);
                                else {
                                    const e = i(o, "width"),
                                        t = i(o, "padding-left"),
                                        s = i(o, "padding-right"),
                                        n = i(o, "margin-left"),
                                        r = i(o, "margin-right"),
                                        l = o.getPropertyValue("box-sizing");
                                    if (l && "border-box" === l) E = e + n + r;
                                    else {
                                        const {
                                            clientWidth: i,
                                            offsetWidth: o
                                        } = a[0];
                                        E = e + t + s + n + r + (o - i)
                                    }
                                }
                                r && (a[0].style.transform = r), l && (a[0].style.webkitTransform = l), s.roundLengths && (E = Math.floor(E))
                            } else E = (o - (s.slidesPerView - 1) * w) / s.slidesPerView, s.roundLengths && (E = Math.floor(E)), c[n] && (c[n].style[t("width")] = `${E}px`);
                            c[n] && (c[n].swiperSlideSize = E), f.push(E), s.centeredSlides ? (x = x + E / 2 + T / 2 + w, 0 === T && 0 !== n && (x = x - o / 2 - w), 0 === n && (x = x - o / 2 - w), Math.abs(x) < .001 && (x = 0), s.roundLengths && (x = Math.floor(x)), S % s.slidesPerGroup == 0 && p.push(x), h.push(x)) : (s.roundLengths && (x = Math.floor(x)), (S - Math.min(e.params.slidesPerGroupSkip, S)) % e.params.slidesPerGroup == 0 && p.push(x), h.push(x), x = x + E + w), e.virtualSize += E + w, T = E, S += 1
                        }
                    }
                    if (e.virtualSize = Math.max(e.virtualSize, o) + g, a && r && ("slide" === s.effect || "coverflow" === s.effect) && n.css({
                            width: `${e.virtualSize+s.spaceBetween}px`
                        }), s.setWrapperSize && n.css({
                            [t("width")]: `${e.virtualSize+s.spaceBetween}px`
                        }), C && e.grid.updateWrapperSize(E, p, t), !s.centeredSlides) {
                        const t = [];
                        for (let i = 0; i < p.length; i += 1) {
                            let n = p[i];
                            s.roundLengths && (n = Math.floor(n)), p[i] <= e.virtualSize - o && t.push(n)
                        }
                        p = t, Math.floor(e.virtualSize - o) - Math.floor(p[p.length - 1]) > 1 && p.push(e.virtualSize - o)
                    }
                    if (0 === p.length && (p = [0]), 0 !== s.spaceBetween) {
                        const i = e.isHorizontal() && a ? "marginLeft" : t("marginRight");
                        c.filter(((e, t) => !s.cssMode || t !== c.length - 1)).css({
                            [i]: `${w}px`
                        })
                    }
                    if (s.centeredSlides && s.centeredSlidesBounds) {
                        let e = 0;
                        f.forEach((t => {
                            e += t + (s.spaceBetween ? s.spaceBetween : 0)
                        })), e -= s.spaceBetween;
                        const t = e - o;
                        p = p.map((e => e < 0 ? -m : e > t ? t + g : e))
                    }
                    if (s.centerInsufficientSlides) {
                        let e = 0;
                        if (f.forEach((t => {
                                e += t + (s.spaceBetween ? s.spaceBetween : 0)
                            })), e -= s.spaceBetween, e < o) {
                            const t = (o - e) / 2;
                            p.forEach(((e, i) => {
                                p[i] = e - t
                            })), h.forEach(((e, i) => {
                                h[i] = e + t
                            }))
                        }
                    }
                    if (Object.assign(e, {
                            slides: c,
                            snapGrid: p,
                            slidesGrid: h,
                            slidesSizesGrid: f
                        }), s.centeredSlides && s.cssMode && !s.centeredSlidesBounds) {
                        v(e.wrapperEl, "--swiper-centered-offset-before", -p[0] + "px"), v(e.wrapperEl, "--swiper-centered-offset-after", e.size / 2 - f[f.length - 1] / 2 + "px");
                        const t = -e.snapGrid[0],
                            i = -e.slidesGrid[0];
                        e.snapGrid = e.snapGrid.map((e => e + t)), e.slidesGrid = e.slidesGrid.map((e => e + i))
                    }
                    if (u !== d && e.emit("slidesLengthChange"), p.length !== b && (e.params.watchOverflow && e.checkOverflow(), e.emit("snapGridLengthChange")), h.length !== y && e.emit("slidesGridLengthChange"), s.watchSlidesProgress && e.updateSlidesOffset(), !(l || s.cssMode || "slide" !== s.effect && "fade" !== s.effect)) {
                        const t = `${s.containerModifierClass}backface-hidden`,
                            i = e.$el.hasClass(t);
                        u <= s.maxBackfaceHiddenSlides ? i || e.$el.addClass(t) : i && e.$el.removeClass(t)
                    }
                },
                updateAutoHeight: function(e) {
                    const t = this,
                        i = [],
                        s = t.virtual && t.params.virtual.enabled;
                    let n, o = 0;
                    "number" == typeof e ? t.setTransition(e) : !0 === e && t.setTransition(t.params.speed);
                    const a = e => s ? t.slides.filter((t => parseInt(t.getAttribute("data-swiper-slide-index"), 10) === e))[0] : t.slides.eq(e)[0];
                    if ("auto" !== t.params.slidesPerView && t.params.slidesPerView > 1)
                        if (t.params.centeredSlides)(t.visibleSlides || d([])).each((e => {
                            i.push(e)
                        }));
                        else
                            for (n = 0; n < Math.ceil(t.params.slidesPerView); n += 1) {
                                const e = t.activeIndex + n;
                                if (e > t.slides.length && !s) break;
                                i.push(a(e))
                            } else i.push(a(t.activeIndex));
                    for (n = 0; n < i.length; n += 1)
                        if (void 0 !== i[n]) {
                            const e = i[n].offsetHeight;
                            o = e > o ? e : o
                        }(o || 0 === o) && t.$wrapperEl.css("height", `${o}px`)
                },
                updateSlidesOffset: function() {
                    const e = this,
                        t = e.slides;
                    for (let i = 0; i < t.length; i += 1) t[i].swiperSlideOffset = e.isHorizontal() ? t[i].offsetLeft : t[i].offsetTop
                },
                updateSlidesProgress: function(e) {
                    void 0 === e && (e = this && this.translate || 0);
                    const t = this,
                        i = t.params,
                        {
                            slides: s,
                            rtlTranslate: n,
                            snapGrid: o
                        } = t;
                    if (0 === s.length) return;
                    void 0 === s[0].swiperSlideOffset && t.updateSlidesOffset();
                    let a = -e;
                    n && (a = e), s.removeClass(i.slideVisibleClass), t.visibleSlidesIndexes = [], t.visibleSlides = [];
                    for (let e = 0; e < s.length; e += 1) {
                        const r = s[e];
                        let l = r.swiperSlideOffset;
                        i.cssMode && i.centeredSlides && (l -= s[0].swiperSlideOffset);
                        const d = (a + (i.centeredSlides ? t.minTranslate() : 0) - l) / (r.swiperSlideSize + i.spaceBetween),
                            c = (a - o[0] + (i.centeredSlides ? t.minTranslate() : 0) - l) / (r.swiperSlideSize + i.spaceBetween),
                            u = -(a - l),
                            p = u + t.slidesSizesGrid[e];
                        (u >= 0 && u < t.size - 1 || p > 1 && p <= t.size || u <= 0 && p >= t.size) && (t.visibleSlides.push(r), t.visibleSlidesIndexes.push(e), s.eq(e).addClass(i.slideVisibleClass)), r.progress = n ? -d : d, r.originalProgress = n ? -c : c
                    }
                    t.visibleSlides = d(t.visibleSlides)
                },
                updateProgress: function(e) {
                    const t = this;
                    if (void 0 === e) {
                        const i = t.rtlTranslate ? -1 : 1;
                        e = t && t.translate && t.translate * i || 0
                    }
                    const i = t.params,
                        s = t.maxTranslate() - t.minTranslate();
                    let {
                        progress: n,
                        isBeginning: o,
                        isEnd: a
                    } = t;
                    const r = o,
                        l = a;
                    0 === s ? (n = 0, o = !0, a = !0) : (n = (e - t.minTranslate()) / s, o = n <= 0, a = n >= 1), Object.assign(t, {
                        progress: n,
                        isBeginning: o,
                        isEnd: a
                    }), (i.watchSlidesProgress || i.centeredSlides && i.autoHeight) && t.updateSlidesProgress(e), o && !r && t.emit("reachBeginning toEdge"), a && !l && t.emit("reachEnd toEdge"), (r && !o || l && !a) && t.emit("fromEdge"), t.emit("progress", n)
                },
                updateSlidesClasses: function() {
                    const e = this,
                        {
                            slides: t,
                            params: i,
                            $wrapperEl: s,
                            activeIndex: n,
                            realIndex: o
                        } = e,
                        a = e.virtual && i.virtual.enabled;
                    let r;
                    t.removeClass(`${i.slideActiveClass} ${i.slideNextClass} ${i.slidePrevClass} ${i.slideDuplicateActiveClass} ${i.slideDuplicateNextClass} ${i.slideDuplicatePrevClass}`), r = a ? e.$wrapperEl.find(`.${i.slideClass}[data-swiper-slide-index="${n}"]`) : t.eq(n), r.addClass(i.slideActiveClass), i.loop && (r.hasClass(i.slideDuplicateClass) ? s.children(`.${i.slideClass}:not(.${i.slideDuplicateClass})[data-swiper-slide-index="${o}"]`).addClass(i.slideDuplicateActiveClass) : s.children(`.${i.slideClass}.${i.slideDuplicateClass}[data-swiper-slide-index="${o}"]`).addClass(i.slideDuplicateActiveClass));
                    let l = r.nextAll(`.${i.slideClass}`).eq(0).addClass(i.slideNextClass);
                    i.loop && 0 === l.length && (l = t.eq(0), l.addClass(i.slideNextClass));
                    let d = r.prevAll(`.${i.slideClass}`).eq(0).addClass(i.slidePrevClass);
                    i.loop && 0 === d.length && (d = t.eq(-1), d.addClass(i.slidePrevClass)), i.loop && (l.hasClass(i.slideDuplicateClass) ? s.children(`.${i.slideClass}:not(.${i.slideDuplicateClass})[data-swiper-slide-index="${l.attr("data-swiper-slide-index")}"]`).addClass(i.slideDuplicateNextClass) : s.children(`.${i.slideClass}.${i.slideDuplicateClass}[data-swiper-slide-index="${l.attr("data-swiper-slide-index")}"]`).addClass(i.slideDuplicateNextClass), d.hasClass(i.slideDuplicateClass) ? s.children(`.${i.slideClass}:not(.${i.slideDuplicateClass})[data-swiper-slide-index="${d.attr("data-swiper-slide-index")}"]`).addClass(i.slideDuplicatePrevClass) : s.children(`.${i.slideClass}.${i.slideDuplicateClass}[data-swiper-slide-index="${d.attr("data-swiper-slide-index")}"]`).addClass(i.slideDuplicatePrevClass)), e.emitSlidesClasses()
                },
                updateActiveIndex: function(e) {
                    const t = this,
                        i = t.rtlTranslate ? t.translate : -t.translate,
                        {
                            slidesGrid: s,
                            snapGrid: n,
                            params: o,
                            activeIndex: a,
                            realIndex: r,
                            snapIndex: l
                        } = t;
                    let d, c = e;
                    if (void 0 === c) {
                        for (let e = 0; e < s.length; e += 1) void 0 !== s[e + 1] ? i >= s[e] && i < s[e + 1] - (s[e + 1] - s[e]) / 2 ? c = e : i >= s[e] && i < s[e + 1] && (c = e + 1) : i >= s[e] && (c = e);
                        o.normalizeSlideIndex && (c < 0 || void 0 === c) && (c = 0)
                    }
                    if (n.indexOf(i) >= 0) d = n.indexOf(i);
                    else {
                        const e = Math.min(o.slidesPerGroupSkip, c);
                        d = e + Math.floor((c - e) / o.slidesPerGroup)
                    }
                    if (d >= n.length && (d = n.length - 1), c === a) return void(d !== l && (t.snapIndex = d, t.emit("snapIndexChange")));
                    const u = parseInt(t.slides.eq(c).attr("data-swiper-slide-index") || c, 10);
                    Object.assign(t, {
                        snapIndex: d,
                        realIndex: u,
                        previousIndex: a,
                        activeIndex: c
                    }), t.emit("activeIndexChange"), t.emit("snapIndexChange"), r !== u && t.emit("realIndexChange"), (t.initialized || t.params.runCallbacksOnInit) && t.emit("slideChange")
                },
                updateClickedSlide: function(e) {
                    const t = this,
                        i = t.params,
                        s = d(e).closest(`.${i.slideClass}`)[0];
                    let n, o = !1;
                    if (s)
                        for (let e = 0; e < t.slides.length; e += 1)
                            if (t.slides[e] === s) {
                                o = !0, n = e;
                                break
                            }
                    if (!s || !o) return t.clickedSlide = void 0, void(t.clickedIndex = void 0);
                    t.clickedSlide = s, t.virtual && t.params.virtual.enabled ? t.clickedIndex = parseInt(d(s).attr("data-swiper-slide-index"), 10) : t.clickedIndex = n, i.slideToClickedSlide && void 0 !== t.clickedIndex && t.clickedIndex !== t.activeIndex && t.slideToClickedSlide()
                }
            },
            k = {
                getTranslate: function(e) {
                    void 0 === e && (e = this.isHorizontal() ? "x" : "y");
                    const {
                        params: t,
                        rtlTranslate: i,
                        translate: s,
                        $wrapperEl: n
                    } = this;
                    if (t.virtualTranslate) return i ? -s : s;
                    if (t.cssMode) return s;
                    let o = h(n[0], e);
                    return i && (o = -o), o || 0
                },
                setTranslate: function(e, t) {
                    const i = this,
                        {
                            rtlTranslate: s,
                            params: n,
                            $wrapperEl: o,
                            wrapperEl: a,
                            progress: r
                        } = i;
                    let l, d = 0,
                        c = 0;
                    i.isHorizontal() ? d = s ? -e : e : c = e, n.roundLengths && (d = Math.floor(d), c = Math.floor(c)), n.cssMode ? a[i.isHorizontal() ? "scrollLeft" : "scrollTop"] = i.isHorizontal() ? -d : -c : n.virtualTranslate || o.transform(`translate3d(${d}px, ${c}px, 0px)`), i.previousTranslate = i.translate, i.translate = i.isHorizontal() ? d : c;
                    const u = i.maxTranslate() - i.minTranslate();
                    l = 0 === u ? 0 : (e - i.minTranslate()) / u, l !== r && i.updateProgress(e), i.emit("setTranslate", i.translate, t)
                },
                minTranslate: function() {
                    return -this.snapGrid[0]
                },
                maxTranslate: function() {
                    return -this.snapGrid[this.snapGrid.length - 1]
                },
                translateTo: function(e, t, i, s, n) {
                    void 0 === e && (e = 0), void 0 === t && (t = this.params.speed), void 0 === i && (i = !0), void 0 === s && (s = !0);
                    const o = this,
                        {
                            params: a,
                            wrapperEl: r
                        } = o;
                    if (o.animating && a.preventInteractionOnTransition) return !1;
                    const l = o.minTranslate(),
                        d = o.maxTranslate();
                    let c;
                    if (c = s && e > l ? l : s && e < d ? d : e, o.updateProgress(c), a.cssMode) {
                        const e = o.isHorizontal();
                        if (0 === t) r[e ? "scrollLeft" : "scrollTop"] = -c;
                        else {
                            if (!o.support.smoothScroll) return b({
                                swiper: o,
                                targetPosition: -c,
                                side: e ? "left" : "top"
                            }), !0;
                            r.scrollTo({
                                [e ? "left" : "top"]: -c,
                                behavior: "smooth"
                            })
                        }
                        return !0
                    }
                    return 0 === t ? (o.setTransition(0), o.setTranslate(c), i && (o.emit("beforeTransitionStart", t, n), o.emit("transitionEnd"))) : (o.setTransition(t), o.setTranslate(c), i && (o.emit("beforeTransitionStart", t, n), o.emit("transitionStart")), o.animating || (o.animating = !0, o.onTranslateToWrapperTransitionEnd || (o.onTranslateToWrapperTransitionEnd = function(e) {
                        o && !o.destroyed && e.target === this && (o.$wrapperEl[0].removeEventListener("transitionend", o.onTranslateToWrapperTransitionEnd), o.$wrapperEl[0].removeEventListener("webkitTransitionEnd", o.onTranslateToWrapperTransitionEnd), o.onTranslateToWrapperTransitionEnd = null, delete o.onTranslateToWrapperTransitionEnd, i && o.emit("transitionEnd"))
                    }), o.$wrapperEl[0].addEventListener("transitionend", o.onTranslateToWrapperTransitionEnd), o.$wrapperEl[0].addEventListener("webkitTransitionEnd", o.onTranslateToWrapperTransitionEnd))), !0
                }
            };

        function $(e) {
            let {
                swiper: t,
                runCallbacks: i,
                direction: s,
                step: n
            } = e;
            const {
                activeIndex: o,
                previousIndex: a
            } = t;
            let r = s;
            if (r || (r = o > a ? "next" : o < a ? "prev" : "reset"), t.emit(`transition${n}`), i && o !== a) {
                if ("reset" === r) return void t.emit(`slideResetTransition${n}`);
                t.emit(`slideChangeTransition${n}`), "next" === r ? t.emit(`slideNextTransition${n}`) : t.emit(`slidePrevTransition${n}`)
            }
        }
        var P = {
                slideTo: function(e, t, i, s, n) {
                    if (void 0 === e && (e = 0), void 0 === t && (t = this.params.speed), void 0 === i && (i = !0), "number" != typeof e && "string" != typeof e) throw new Error(`The 'index' argument cannot have type other than 'number' or 'string'. [${typeof e}] given.`);
                    if ("string" == typeof e) {
                        const t = parseInt(e, 10);
                        if (!isFinite(t)) throw new Error(`The passed-in 'index' (string) couldn't be converted to 'number'. [${e}] given.`);
                        e = t
                    }
                    const o = this;
                    let a = e;
                    a < 0 && (a = 0);
                    const {
                        params: r,
                        snapGrid: l,
                        slidesGrid: d,
                        previousIndex: c,
                        activeIndex: u,
                        rtlTranslate: p,
                        wrapperEl: h,
                        enabled: f
                    } = o;
                    if (o.animating && r.preventInteractionOnTransition || !f && !s && !n) return !1;
                    const m = Math.min(o.params.slidesPerGroupSkip, a);
                    let g = m + Math.floor((a - m) / o.params.slidesPerGroup);
                    g >= l.length && (g = l.length - 1);
                    const v = -l[g];
                    if (r.normalizeSlideIndex)
                        for (let e = 0; e < d.length; e += 1) {
                            const t = -Math.floor(100 * v),
                                i = Math.floor(100 * d[e]),
                                s = Math.floor(100 * d[e + 1]);
                            void 0 !== d[e + 1] ? t >= i && t < s - (s - i) / 2 ? a = e : t >= i && t < s && (a = e + 1) : t >= i && (a = e)
                        }
                    if (o.initialized && a !== u) {
                        if (!o.allowSlideNext && v < o.translate && v < o.minTranslate()) return !1;
                        if (!o.allowSlidePrev && v > o.translate && v > o.maxTranslate() && (u || 0) !== a) return !1
                    }
                    let y;
                    if (a !== (c || 0) && i && o.emit("beforeSlideChangeStart"), o.updateProgress(v), y = a > u ? "next" : a < u ? "prev" : "reset", p && -v === o.translate || !p && v === o.translate) return o.updateActiveIndex(a), r.autoHeight && o.updateAutoHeight(), o.updateSlidesClasses(), "slide" !== r.effect && o.setTranslate(v), "reset" !== y && (o.transitionStart(i, y), o.transitionEnd(i, y)), !1;
                    if (r.cssMode) {
                        const e = o.isHorizontal(),
                            i = p ? v : -v;
                        if (0 === t) {
                            const t = o.virtual && o.params.virtual.enabled;
                            t && (o.wrapperEl.style.scrollSnapType = "none", o._immediateVirtual = !0), h[e ? "scrollLeft" : "scrollTop"] = i, t && requestAnimationFrame((() => {
                                o.wrapperEl.style.scrollSnapType = "", o._swiperImmediateVirtual = !1
                            }))
                        } else {
                            if (!o.support.smoothScroll) return b({
                                swiper: o,
                                targetPosition: i,
                                side: e ? "left" : "top"
                            }), !0;
                            h.scrollTo({
                                [e ? "left" : "top"]: i,
                                behavior: "smooth"
                            })
                        }
                        return !0
                    }
                    return o.setTransition(t), o.setTranslate(v), o.updateActiveIndex(a), o.updateSlidesClasses(), o.emit("beforeTransitionStart", t, s), o.transitionStart(i, y), 0 === t ? o.transitionEnd(i, y) : o.animating || (o.animating = !0, o.onSlideToWrapperTransitionEnd || (o.onSlideToWrapperTransitionEnd = function(e) {
                        o && !o.destroyed && e.target === this && (o.$wrapperEl[0].removeEventListener("transitionend", o.onSlideToWrapperTransitionEnd), o.$wrapperEl[0].removeEventListener("webkitTransitionEnd", o.onSlideToWrapperTransitionEnd), o.onSlideToWrapperTransitionEnd = null, delete o.onSlideToWrapperTransitionEnd, o.transitionEnd(i, y))
                    }), o.$wrapperEl[0].addEventListener("transitionend", o.onSlideToWrapperTransitionEnd), o.$wrapperEl[0].addEventListener("webkitTransitionEnd", o.onSlideToWrapperTransitionEnd)), !0
                },
                slideToLoop: function(e, t, i, s) {
                    if (void 0 === e && (e = 0), void 0 === t && (t = this.params.speed), void 0 === i && (i = !0), "string" == typeof e) {
                        const t = parseInt(e, 10);
                        if (!isFinite(t)) throw new Error(`The passed-in 'index' (string) couldn't be converted to 'number'. [${e}] given.`);
                        e = t
                    }
                    const n = this;
                    let o = e;
                    return n.params.loop && (o += n.loopedSlides), n.slideTo(o, t, i, s)
                },
                slideNext: function(e, t, i) {
                    void 0 === e && (e = this.params.speed), void 0 === t && (t = !0);
                    const s = this,
                        {
                            animating: n,
                            enabled: o,
                            params: a
                        } = s;
                    if (!o) return s;
                    let r = a.slidesPerGroup;
                    "auto" === a.slidesPerView && 1 === a.slidesPerGroup && a.slidesPerGroupAuto && (r = Math.max(s.slidesPerViewDynamic("current", !0), 1));
                    const l = s.activeIndex < a.slidesPerGroupSkip ? 1 : r;
                    if (a.loop) {
                        if (n && a.loopPreventsSlide) return !1;
                        s.loopFix(), s._clientLeft = s.$wrapperEl[0].clientLeft
                    }
                    return a.rewind && s.isEnd ? s.slideTo(0, e, t, i) : s.slideTo(s.activeIndex + l, e, t, i)
                },
                slidePrev: function(e, t, i) {
                    void 0 === e && (e = this.params.speed), void 0 === t && (t = !0);
                    const s = this,
                        {
                            params: n,
                            animating: o,
                            snapGrid: a,
                            slidesGrid: r,
                            rtlTranslate: l,
                            enabled: d
                        } = s;
                    if (!d) return s;
                    if (n.loop) {
                        if (o && n.loopPreventsSlide) return !1;
                        s.loopFix(), s._clientLeft = s.$wrapperEl[0].clientLeft
                    }

                    function c(e) {
                        return e < 0 ? -Math.floor(Math.abs(e)) : Math.floor(e)
                    }
                    const u = c(l ? s.translate : -s.translate),
                        p = a.map((e => c(e)));
                    let h = a[p.indexOf(u) - 1];
                    if (void 0 === h && n.cssMode) {
                        let e;
                        a.forEach(((t, i) => {
                            u >= t && (e = i)
                        })), void 0 !== e && (h = a[e > 0 ? e - 1 : e])
                    }
                    let f = 0;
                    if (void 0 !== h && (f = r.indexOf(h), f < 0 && (f = s.activeIndex - 1), "auto" === n.slidesPerView && 1 === n.slidesPerGroup && n.slidesPerGroupAuto && (f = f - s.slidesPerViewDynamic("previous", !0) + 1, f = Math.max(f, 0))), n.rewind && s.isBeginning) {
                        const n = s.params.virtual && s.params.virtual.enabled && s.virtual ? s.virtual.slides.length - 1 : s.slides.length - 1;
                        return s.slideTo(n, e, t, i)
                    }
                    return s.slideTo(f, e, t, i)
                },
                slideReset: function(e, t, i) {
                    return void 0 === e && (e = this.params.speed), void 0 === t && (t = !0), this.slideTo(this.activeIndex, e, t, i)
                },
                slideToClosest: function(e, t, i, s) {
                    void 0 === e && (e = this.params.speed), void 0 === t && (t = !0), void 0 === s && (s = .5);
                    const n = this;
                    let o = n.activeIndex;
                    const a = Math.min(n.params.slidesPerGroupSkip, o),
                        r = a + Math.floor((o - a) / n.params.slidesPerGroup),
                        l = n.rtlTranslate ? n.translate : -n.translate;
                    if (l >= n.snapGrid[r]) {
                        const e = n.snapGrid[r];
                        l - e > (n.snapGrid[r + 1] - e) * s && (o += n.params.slidesPerGroup)
                    } else {
                        const e = n.snapGrid[r - 1];
                        l - e <= (n.snapGrid[r] - e) * s && (o -= n.params.slidesPerGroup)
                    }
                    return o = Math.max(o, 0), o = Math.min(o, n.slidesGrid.length - 1), n.slideTo(o, e, t, i)
                },
                slideToClickedSlide: function() {
                    const e = this,
                        {
                            params: t,
                            $wrapperEl: i
                        } = e,
                        s = "auto" === t.slidesPerView ? e.slidesPerViewDynamic() : t.slidesPerView;
                    let n, o = e.clickedIndex;
                    if (t.loop) {
                        if (e.animating) return;
                        n = parseInt(d(e.clickedSlide).attr("data-swiper-slide-index"), 10), t.centeredSlides ? o < e.loopedSlides - s / 2 || o > e.slides.length - e.loopedSlides + s / 2 ? (e.loopFix(), o = i.children(`.${t.slideClass}[data-swiper-slide-index="${n}"]:not(.${t.slideDuplicateClass})`).eq(0).index(), u((() => {
                            e.slideTo(o)
                        }))) : e.slideTo(o) : o > e.slides.length - s ? (e.loopFix(), o = i.children(`.${t.slideClass}[data-swiper-slide-index="${n}"]:not(.${t.slideDuplicateClass})`).eq(0).index(), u((() => {
                            e.slideTo(o)
                        }))) : e.slideTo(o)
                    } else e.slideTo(o)
                }
            },
            A = {
                loopCreate: function() {
                    const e = this,
                        t = s(),
                        {
                            params: i,
                            $wrapperEl: n
                        } = e,
                        o = n.children().length > 0 ? d(n.children()[0].parentNode) : n;
                    o.children(`.${i.slideClass}.${i.slideDuplicateClass}`).remove();
                    let a = o.children(`.${i.slideClass}`);
                    if (i.loopFillGroupWithBlank) {
                        const e = i.slidesPerGroup - a.length % i.slidesPerGroup;
                        if (e !== i.slidesPerGroup) {
                            for (let s = 0; s < e; s += 1) {
                                const e = d(t.createElement("div")).addClass(`${i.slideClass} ${i.slideBlankClass}`);
                                o.append(e)
                            }
                            a = o.children(`.${i.slideClass}`)
                        }
                    }
                    "auto" !== i.slidesPerView || i.loopedSlides || (i.loopedSlides = a.length), e.loopedSlides = Math.ceil(parseFloat(i.loopedSlides || i.slidesPerView, 10)), e.loopedSlides += i.loopAdditionalSlides, e.loopedSlides > a.length && e.params.loopedSlidesLimit && (e.loopedSlides = a.length);
                    const r = [],
                        l = [];
                    a.each(((e, t) => {
                        d(e).attr("data-swiper-slide-index", t)
                    }));
                    for (let t = 0; t < e.loopedSlides; t += 1) {
                        const e = t - Math.floor(t / a.length) * a.length;
                        l.push(a.eq(e)[0]), r.unshift(a.eq(a.length - e - 1)[0])
                    }
                    for (let e = 0; e < l.length; e += 1) o.append(d(l[e].cloneNode(!0)).addClass(i.slideDuplicateClass));
                    for (let e = r.length - 1; e >= 0; e -= 1) o.prepend(d(r[e].cloneNode(!0)).addClass(i.slideDuplicateClass))
                },
                loopFix: function() {
                    const e = this;
                    e.emit("beforeLoopFix");
                    const {
                        activeIndex: t,
                        slides: i,
                        loopedSlides: s,
                        allowSlidePrev: n,
                        allowSlideNext: o,
                        snapGrid: a,
                        rtlTranslate: r
                    } = e;
                    let l;
                    e.allowSlidePrev = !0, e.allowSlideNext = !0;
                    const d = -a[t] - e.getTranslate();
                    t < s ? (l = i.length - 3 * s + t, l += s, e.slideTo(l, 0, !1, !0) && 0 !== d && e.setTranslate((r ? -e.translate : e.translate) - d)) : t >= i.length - s && (l = -i.length + t + s, l += s, e.slideTo(l, 0, !1, !0) && 0 !== d && e.setTranslate((r ? -e.translate : e.translate) - d)), e.allowSlidePrev = n, e.allowSlideNext = o, e.emit("loopFix")
                },
                loopDestroy: function() {
                    const {
                        $wrapperEl: e,
                        params: t,
                        slides: i
                    } = this;
                    e.children(`.${t.slideClass}.${t.slideDuplicateClass},.${t.slideClass}.${t.slideBlankClass}`).remove(), i.removeAttr("data-swiper-slide-index")
                }
            };

        function O(e) {
            const t = this,
                i = s(),
                n = o(),
                a = t.touchEventsData,
                {
                    params: r,
                    touches: l,
                    enabled: c
                } = t;
            if (!c) return;
            if (t.animating && r.preventInteractionOnTransition) return;
            !t.animating && r.cssMode && r.loop && t.loopFix();
            let u = e;
            u.originalEvent && (u = u.originalEvent);
            let h = d(u.target);
            if ("wrapper" === r.touchEventsTarget && !h.closest(t.wrapperEl).length) return;
            if (a.isTouchEvent = "touchstart" === u.type, !a.isTouchEvent && "which" in u && 3 === u.which) return;
            if (!a.isTouchEvent && "button" in u && u.button > 0) return;
            if (a.isTouched && a.isMoved) return;
            const f = !!r.noSwipingClass && "" !== r.noSwipingClass,
                m = e.composedPath ? e.composedPath() : e.path;
            f && u.target && u.target.shadowRoot && m && (h = d(m[0]));
            const g = r.noSwipingSelector ? r.noSwipingSelector : `.${r.noSwipingClass}`,
                v = !(!u.target || !u.target.shadowRoot);
            if (r.noSwiping && (v ? function(e, t) {
                    return void 0 === t && (t = this),
                        function t(i) {
                            if (!i || i === s() || i === o()) return null;
                            i.assignedSlot && (i = i.assignedSlot);
                            const n = i.closest(e);
                            return n || i.getRootNode ? n || t(i.getRootNode().host) : null
                        }(t)
                }(g, h[0]) : h.closest(g)[0])) return void(t.allowClick = !0);
            if (r.swipeHandler && !h.closest(r.swipeHandler)[0]) return;
            l.currentX = "touchstart" === u.type ? u.targetTouches[0].pageX : u.pageX, l.currentY = "touchstart" === u.type ? u.targetTouches[0].pageY : u.pageY;
            const b = l.currentX,
                y = l.currentY,
                w = r.edgeSwipeDetection || r.iOSEdgeSwipeDetection,
                x = r.edgeSwipeThreshold || r.iOSEdgeSwipeThreshold;
            if (w && (b <= x || b >= n.innerWidth - x)) {
                if ("prevent" !== w) return;
                e.preventDefault()
            }
            if (Object.assign(a, {
                    isTouched: !0,
                    isMoved: !1,
                    allowTouchCallbacks: !0,
                    isScrolling: void 0,
                    startMoving: void 0
                }), l.startX = b, l.startY = y, a.touchStartTime = p(), t.allowClick = !0, t.updateSize(), t.swipeDirection = void 0, r.threshold > 0 && (a.allowThresholdMove = !1), "touchstart" !== u.type) {
                let e = !0;
                h.is(a.focusableElements) && (e = !1, "SELECT" === h[0].nodeName && (a.isTouched = !1)), i.activeElement && d(i.activeElement).is(a.focusableElements) && i.activeElement !== h[0] && i.activeElement.blur();
                const s = e && t.allowTouchMove && r.touchStartPreventDefault;
                !r.touchStartForcePreventDefault && !s || h[0].isContentEditable || u.preventDefault()
            }
            t.params.freeMode && t.params.freeMode.enabled && t.freeMode && t.animating && !r.cssMode && t.freeMode.onTouchStart(), t.emit("touchStart", u)
        }

        function L(e) {
            const t = s(),
                i = this,
                n = i.touchEventsData,
                {
                    params: o,
                    touches: a,
                    rtlTranslate: r,
                    enabled: l
                } = i;
            if (!l) return;
            let c = e;
            if (c.originalEvent && (c = c.originalEvent), !n.isTouched) return void(n.startMoving && n.isScrolling && i.emit("touchMoveOpposite", c));
            if (n.isTouchEvent && "touchmove" !== c.type) return;
            const u = "touchmove" === c.type && c.targetTouches && (c.targetTouches[0] || c.changedTouches[0]),
                h = "touchmove" === c.type ? u.pageX : c.pageX,
                f = "touchmove" === c.type ? u.pageY : c.pageY;
            if (c.preventedByNestedSwiper) return a.startX = h, void(a.startY = f);
            if (!i.allowTouchMove) return d(c.target).is(n.focusableElements) || (i.allowClick = !1), void(n.isTouched && (Object.assign(a, {
                startX: h,
                startY: f,
                currentX: h,
                currentY: f
            }), n.touchStartTime = p()));
            if (n.isTouchEvent && o.touchReleaseOnEdges && !o.loop)
                if (i.isVertical()) {
                    if (f < a.startY && i.translate <= i.maxTranslate() || f > a.startY && i.translate >= i.minTranslate()) return n.isTouched = !1, void(n.isMoved = !1)
                } else if (h < a.startX && i.translate <= i.maxTranslate() || h > a.startX && i.translate >= i.minTranslate()) return;
            if (n.isTouchEvent && t.activeElement && c.target === t.activeElement && d(c.target).is(n.focusableElements)) return n.isMoved = !0, void(i.allowClick = !1);
            if (n.allowTouchCallbacks && i.emit("touchMove", c), c.targetTouches && c.targetTouches.length > 1) return;
            a.currentX = h, a.currentY = f;
            const m = a.currentX - a.startX,
                g = a.currentY - a.startY;
            if (i.params.threshold && Math.sqrt(m ** 2 + g ** 2) < i.params.threshold) return;
            if (void 0 === n.isScrolling) {
                let e;
                i.isHorizontal() && a.currentY === a.startY || i.isVertical() && a.currentX === a.startX ? n.isScrolling = !1 : m * m + g * g >= 25 && (e = 180 * Math.atan2(Math.abs(g), Math.abs(m)) / Math.PI, n.isScrolling = i.isHorizontal() ? e > o.touchAngle : 90 - e > o.touchAngle)
            }
            if (n.isScrolling && i.emit("touchMoveOpposite", c), void 0 === n.startMoving && (a.currentX === a.startX && a.currentY === a.startY || (n.startMoving = !0)), n.isScrolling) return void(n.isTouched = !1);
            if (!n.startMoving) return;
            i.allowClick = !1, !o.cssMode && c.cancelable && c.preventDefault(), o.touchMoveStopPropagation && !o.nested && c.stopPropagation(), n.isMoved || (o.loop && !o.cssMode && i.loopFix(), n.startTranslate = i.getTranslate(), i.setTransition(0), i.animating && i.$wrapperEl.trigger("webkitTransitionEnd transitionend"), n.allowMomentumBounce = !1, !o.grabCursor || !0 !== i.allowSlideNext && !0 !== i.allowSlidePrev || i.setGrabCursor(!0), i.emit("sliderFirstMove", c)), i.emit("sliderMove", c), n.isMoved = !0;
            let v = i.isHorizontal() ? m : g;
            a.diff = v, v *= o.touchRatio, r && (v = -v), i.swipeDirection = v > 0 ? "prev" : "next", n.currentTranslate = v + n.startTranslate;
            let b = !0,
                y = o.resistanceRatio;
            if (o.touchReleaseOnEdges && (y = 0), v > 0 && n.currentTranslate > i.minTranslate() ? (b = !1, o.resistance && (n.currentTranslate = i.minTranslate() - 1 + (-i.minTranslate() + n.startTranslate + v) ** y)) : v < 0 && n.currentTranslate < i.maxTranslate() && (b = !1, o.resistance && (n.currentTranslate = i.maxTranslate() + 1 - (i.maxTranslate() - n.startTranslate - v) ** y)), b && (c.preventedByNestedSwiper = !0), !i.allowSlideNext && "next" === i.swipeDirection && n.currentTranslate < n.startTranslate && (n.currentTranslate = n.startTranslate), !i.allowSlidePrev && "prev" === i.swipeDirection && n.currentTranslate > n.startTranslate && (n.currentTranslate = n.startTranslate), i.allowSlidePrev || i.allowSlideNext || (n.currentTranslate = n.startTranslate), o.threshold > 0) {
                if (!(Math.abs(v) > o.threshold || n.allowThresholdMove)) return void(n.currentTranslate = n.startTranslate);
                if (!n.allowThresholdMove) return n.allowThresholdMove = !0, a.startX = a.currentX, a.startY = a.currentY, n.currentTranslate = n.startTranslate, void(a.diff = i.isHorizontal() ? a.currentX - a.startX : a.currentY - a.startY)
            }
            o.followFinger && !o.cssMode && ((o.freeMode && o.freeMode.enabled && i.freeMode || o.watchSlidesProgress) && (i.updateActiveIndex(), i.updateSlidesClasses()), i.params.freeMode && o.freeMode.enabled && i.freeMode && i.freeMode.onTouchMove(), i.updateProgress(n.currentTranslate), i.setTranslate(n.currentTranslate))
        }

        function z(e) {
            const t = this,
                i = t.touchEventsData,
                {
                    params: s,
                    touches: n,
                    rtlTranslate: o,
                    slidesGrid: a,
                    enabled: r
                } = t;
            if (!r) return;
            let l = e;
            if (l.originalEvent && (l = l.originalEvent), i.allowTouchCallbacks && t.emit("touchEnd", l), i.allowTouchCallbacks = !1, !i.isTouched) return i.isMoved && s.grabCursor && t.setGrabCursor(!1), i.isMoved = !1, void(i.startMoving = !1);
            s.grabCursor && i.isMoved && i.isTouched && (!0 === t.allowSlideNext || !0 === t.allowSlidePrev) && t.setGrabCursor(!1);
            const d = p(),
                c = d - i.touchStartTime;
            if (t.allowClick) {
                const e = l.path || l.composedPath && l.composedPath();
                t.updateClickedSlide(e && e[0] || l.target), t.emit("tap click", l), c < 300 && d - i.lastClickTime < 300 && t.emit("doubleTap doubleClick", l)
            }
            if (i.lastClickTime = p(), u((() => {
                    t.destroyed || (t.allowClick = !0)
                })), !i.isTouched || !i.isMoved || !t.swipeDirection || 0 === n.diff || i.currentTranslate === i.startTranslate) return i.isTouched = !1, i.isMoved = !1, void(i.startMoving = !1);
            let h;
            if (i.isTouched = !1, i.isMoved = !1, i.startMoving = !1, h = s.followFinger ? o ? t.translate : -t.translate : -i.currentTranslate, s.cssMode) return;
            if (t.params.freeMode && s.freeMode.enabled) return void t.freeMode.onTouchEnd({
                currentPos: h
            });
            let f = 0,
                m = t.slidesSizesGrid[0];
            for (let e = 0; e < a.length; e += e < s.slidesPerGroupSkip ? 1 : s.slidesPerGroup) {
                const t = e < s.slidesPerGroupSkip - 1 ? 1 : s.slidesPerGroup;
                void 0 !== a[e + t] ? h >= a[e] && h < a[e + t] && (f = e, m = a[e + t] - a[e]) : h >= a[e] && (f = e, m = a[a.length - 1] - a[a.length - 2])
            }
            let g = null,
                v = null;
            s.rewind && (t.isBeginning ? v = t.params.virtual && t.params.virtual.enabled && t.virtual ? t.virtual.slides.length - 1 : t.slides.length - 1 : t.isEnd && (g = 0));
            const b = (h - a[f]) / m,
                y = f < s.slidesPerGroupSkip - 1 ? 1 : s.slidesPerGroup;
            if (c > s.longSwipesMs) {
                if (!s.longSwipes) return void t.slideTo(t.activeIndex);
                "next" === t.swipeDirection && (b >= s.longSwipesRatio ? t.slideTo(s.rewind && t.isEnd ? g : f + y) : t.slideTo(f)), "prev" === t.swipeDirection && (b > 1 - s.longSwipesRatio ? t.slideTo(f + y) : null !== v && b < 0 && Math.abs(b) > s.longSwipesRatio ? t.slideTo(v) : t.slideTo(f))
            } else {
                if (!s.shortSwipes) return void t.slideTo(t.activeIndex);
                !t.navigation || l.target !== t.navigation.nextEl && l.target !== t.navigation.prevEl ? ("next" === t.swipeDirection && t.slideTo(null !== g ? g : f + y), "prev" === t.swipeDirection && t.slideTo(null !== v ? v : f)) : l.target === t.navigation.nextEl ? t.slideTo(f + y) : t.slideTo(f)
            }
        }

        function I() {
            const e = this,
                {
                    params: t,
                    el: i
                } = e;
            if (i && 0 === i.offsetWidth) return;
            t.breakpoints && e.setBreakpoint();
            const {
                allowSlideNext: s,
                allowSlidePrev: n,
                snapGrid: o
            } = e;
            e.allowSlideNext = !0, e.allowSlidePrev = !0, e.updateSize(), e.updateSlides(), e.updateSlidesClasses(), ("auto" === t.slidesPerView || t.slidesPerView > 1) && e.isEnd && !e.isBeginning && !e.params.centeredSlides ? e.slideTo(e.slides.length - 1, 0, !1, !0) : e.slideTo(e.activeIndex, 0, !1, !0), e.autoplay && e.autoplay.running && e.autoplay.paused && e.autoplay.run(), e.allowSlidePrev = n, e.allowSlideNext = s, e.params.watchOverflow && o !== e.snapGrid && e.checkOverflow()
        }

        function R(e) {
            const t = this;
            t.enabled && (t.allowClick || (t.params.preventClicks && e.preventDefault(), t.params.preventClicksPropagation && t.animating && (e.stopPropagation(), e.stopImmediatePropagation())))
        }

        function D() {
            const e = this,
                {
                    wrapperEl: t,
                    rtlTranslate: i,
                    enabled: s
                } = e;
            if (!s) return;
            let n;
            e.previousTranslate = e.translate, e.isHorizontal() ? e.translate = -t.scrollLeft : e.translate = -t.scrollTop, 0 === e.translate && (e.translate = 0), e.updateActiveIndex(), e.updateSlidesClasses();
            const o = e.maxTranslate() - e.minTranslate();
            n = 0 === o ? 0 : (e.translate - e.minTranslate()) / o, n !== e.progress && e.updateProgress(i ? -e.translate : e.translate), e.emit("setTranslate", e.translate, !1)
        }
        let N = !1;

        function F() {}
        const H = (e, t) => {
            const i = s(),
                {
                    params: n,
                    touchEvents: o,
                    el: a,
                    wrapperEl: r,
                    device: l,
                    support: d
                } = e,
                c = !!n.nested,
                u = "on" === t ? "addEventListener" : "removeEventListener",
                p = t;
            if (d.touch) {
                const t = !("touchstart" !== o.start || !d.passiveListener || !n.passiveListeners) && {
                    passive: !0,
                    capture: !1
                };
                a[u](o.start, e.onTouchStart, t), a[u](o.move, e.onTouchMove, d.passiveListener ? {
                    passive: !1,
                    capture: c
                } : c), a[u](o.end, e.onTouchEnd, t), o.cancel && a[u](o.cancel, e.onTouchEnd, t)
            } else a[u](o.start, e.onTouchStart, !1), i[u](o.move, e.onTouchMove, c), i[u](o.end, e.onTouchEnd, !1);
            (n.preventClicks || n.preventClicksPropagation) && a[u]("click", e.onClick, !0), n.cssMode && r[u]("scroll", e.onScroll), n.updateOnWindowResize ? e[p](l.ios || l.android ? "resize orientationchange observerUpdate" : "resize observerUpdate", I, !0) : e[p]("observerUpdate", I, !0)
        };
        var _ = {
            attachEvents: function() {
                const e = this,
                    t = s(),
                    {
                        params: i,
                        support: n
                    } = e;
                e.onTouchStart = O.bind(e), e.onTouchMove = L.bind(e), e.onTouchEnd = z.bind(e), i.cssMode && (e.onScroll = D.bind(e)), e.onClick = R.bind(e), n.touch && !N && (t.addEventListener("touchstart", F), N = !0), H(e, "on")
            },
            detachEvents: function() {
                H(this, "off")
            }
        };
        const j = (e, t) => e.grid && t.grid && t.grid.rows > 1;
        var B = {
                addClasses: function() {
                    const e = this,
                        {
                            classNames: t,
                            params: i,
                            rtl: s,
                            $el: n,
                            device: o,
                            support: a
                        } = e,
                        r = function(e, t) {
                            const i = [];
                            return e.forEach((e => {
                                "object" == typeof e ? Object.keys(e).forEach((s => {
                                    e[s] && i.push(t + s)
                                })) : "string" == typeof e && i.push(t + e)
                            })), i
                        }(["initialized", i.direction, {
                            "pointer-events": !a.touch
                        }, {
                            "free-mode": e.params.freeMode && i.freeMode.enabled
                        }, {
                            autoheight: i.autoHeight
                        }, {
                            rtl: s
                        }, {
                            grid: i.grid && i.grid.rows > 1
                        }, {
                            "grid-column": i.grid && i.grid.rows > 1 && "column" === i.grid.fill
                        }, {
                            android: o.android
                        }, {
                            ios: o.ios
                        }, {
                            "css-mode": i.cssMode
                        }, {
                            centered: i.cssMode && i.centeredSlides
                        }, {
                            "watch-progress": i.watchSlidesProgress
                        }], i.containerModifierClass);
                    t.push(...r), n.addClass([...t].join(" ")), e.emitContainerClasses()
                },
                removeClasses: function() {
                    const {
                        $el: e,
                        classNames: t
                    } = this;
                    e.removeClass(t.join(" ")), this.emitContainerClasses()
                }
            },
            q = {
                init: !0,
                direction: "horizontal",
                touchEventsTarget: "wrapper",
                initialSlide: 0,
                speed: 300,
                cssMode: !1,
                updateOnWindowResize: !0,
                resizeObserver: !0,
                nested: !1,
                createElements: !1,
                enabled: !0,
                focusableElements: "input, select, option, textarea, button, video, label",
                width: null,
                height: null,
                preventInteractionOnTransition: !1,
                userAgent: null,
                url: null,
                edgeSwipeDetection: !1,
                edgeSwipeThreshold: 20,
                autoHeight: !1,
                setWrapperSize: !1,
                virtualTranslate: !1,
                effect: "slide",
                breakpoints: void 0,
                breakpointsBase: "window",
                spaceBetween: 0,
                slidesPerView: 1,
                slidesPerGroup: 1,
                slidesPerGroupSkip: 0,
                slidesPerGroupAuto: !1,
                centeredSlides: !1,
                centeredSlidesBounds: !1,
                slidesOffsetBefore: 0,
                slidesOffsetAfter: 0,
                normalizeSlideIndex: !0,
                centerInsufficientSlides: !1,
                watchOverflow: !0,
                roundLengths: !1,
                touchRatio: 1,
                touchAngle: 45,
                simulateTouch: !0,
                shortSwipes: !0,
                longSwipes: !0,
                longSwipesRatio: .5,
                longSwipesMs: 300,
                followFinger: !0,
                allowTouchMove: !0,
                threshold: 0,
                touchMoveStopPropagation: !1,
                touchStartPreventDefault: !0,
                touchStartForcePreventDefault: !1,
                touchReleaseOnEdges: !1,
                uniqueNavElements: !0,
                resistance: !0,
                resistanceRatio: .85,
                watchSlidesProgress: !1,
                grabCursor: !1,
                preventClicks: !0,
                preventClicksPropagation: !0,
                slideToClickedSlide: !1,
                preloadImages: !0,
                updateOnImagesReady: !0,
                loop: !1,
                loopAdditionalSlides: 0,
                loopedSlides: null,
                loopedSlidesLimit: !0,
                loopFillGroupWithBlank: !1,
                loopPreventsSlide: !0,
                rewind: !1,
                allowSlidePrev: !0,
                allowSlideNext: !0,
                swipeHandler: null,
                noSwiping: !0,
                noSwipingClass: "swiper-no-swiping",
                noSwipingSelector: null,
                passiveListeners: !0,
                maxBackfaceHiddenSlides: 10,
                containerModifierClass: "swiper-",
                slideClass: "swiper-slide",
                slideBlankClass: "swiper-slide-invisible-blank",
                slideActiveClass: "swiper-slide-active",
                slideDuplicateActiveClass: "swiper-slide-duplicate-active",
                slideVisibleClass: "swiper-slide-visible",
                slideDuplicateClass: "swiper-slide-duplicate",
                slideNextClass: "swiper-slide-next",
                slideDuplicateNextClass: "swiper-slide-duplicate-next",
                slidePrevClass: "swiper-slide-prev",
                slideDuplicatePrevClass: "swiper-slide-duplicate-prev",
                wrapperClass: "swiper-wrapper",
                runCallbacksOnInit: !0,
                _emitClasses: !1
            };

        function W(e, t) {
            return function(i) {
                void 0 === i && (i = {});
                const s = Object.keys(i)[0],
                    n = i[s];
                "object" == typeof n && null !== n ? (["navigation", "pagination", "scrollbar"].indexOf(s) >= 0 && !0 === e[s] && (e[s] = {
                    auto: !0
                }), s in e && "enabled" in n ? (!0 === e[s] && (e[s] = {
                    enabled: !0
                }), "object" != typeof e[s] || "enabled" in e[s] || (e[s].enabled = !0), e[s] || (e[s] = {
                    enabled: !1
                }), g(t, i)) : g(t, i)) : g(t, i)
            }
        }
        const Y = {
                eventsEmitter: E,
                update: M,
                translate: k,
                transition: {
                    setTransition: function(e, t) {
                        const i = this;
                        i.params.cssMode || i.$wrapperEl.transition(e), i.emit("setTransition", e, t)
                    },
                    transitionStart: function(e, t) {
                        void 0 === e && (e = !0);
                        const i = this,
                            {
                                params: s
                            } = i;
                        s.cssMode || (s.autoHeight && i.updateAutoHeight(), $({
                            swiper: i,
                            runCallbacks: e,
                            direction: t,
                            step: "Start"
                        }))
                    },
                    transitionEnd: function(e, t) {
                        void 0 === e && (e = !0);
                        const i = this,
                            {
                                params: s
                            } = i;
                        i.animating = !1, s.cssMode || (i.setTransition(0), $({
                            swiper: i,
                            runCallbacks: e,
                            direction: t,
                            step: "End"
                        }))
                    }
                },
                slide: P,
                loop: A,
                grabCursor: {
                    setGrabCursor: function(e) {
                        const t = this;
                        if (t.support.touch || !t.params.simulateTouch || t.params.watchOverflow && t.isLocked || t.params.cssMode) return;
                        const i = "container" === t.params.touchEventsTarget ? t.el : t.wrapperEl;
                        i.style.cursor = "move", i.style.cursor = e ? "grabbing" : "grab"
                    },
                    unsetGrabCursor: function() {
                        const e = this;
                        e.support.touch || e.params.watchOverflow && e.isLocked || e.params.cssMode || (e["container" === e.params.touchEventsTarget ? "el" : "wrapperEl"].style.cursor = "")
                    }
                },
                events: _,
                breakpoints: {
                    setBreakpoint: function() {
                        const e = this,
                            {
                                activeIndex: t,
                                initialized: i,
                                loopedSlides: s = 0,
                                params: n,
                                $el: o
                            } = e,
                            a = n.breakpoints;
                        if (!a || a && 0 === Object.keys(a).length) return;
                        const r = e.getBreakpoint(a, e.params.breakpointsBase, e.el);
                        if (!r || e.currentBreakpoint === r) return;
                        const l = (r in a ? a[r] : void 0) || e.originalParams,
                            d = j(e, n),
                            c = j(e, l),
                            u = n.enabled;
                        d && !c ? (o.removeClass(`${n.containerModifierClass}grid ${n.containerModifierClass}grid-column`), e.emitContainerClasses()) : !d && c && (o.addClass(`${n.containerModifierClass}grid`), (l.grid.fill && "column" === l.grid.fill || !l.grid.fill && "column" === n.grid.fill) && o.addClass(`${n.containerModifierClass}grid-column`), e.emitContainerClasses()), ["navigation", "pagination", "scrollbar"].forEach((t => {
                            const i = n[t] && n[t].enabled,
                                s = l[t] && l[t].enabled;
                            i && !s && e[t].disable(), !i && s && e[t].enable()
                        }));
                        const p = l.direction && l.direction !== n.direction,
                            h = n.loop && (l.slidesPerView !== n.slidesPerView || p);
                        p && i && e.changeDirection(), g(e.params, l);
                        const f = e.params.enabled;
                        Object.assign(e, {
                            allowTouchMove: e.params.allowTouchMove,
                            allowSlideNext: e.params.allowSlideNext,
                            allowSlidePrev: e.params.allowSlidePrev
                        }), u && !f ? e.disable() : !u && f && e.enable(), e.currentBreakpoint = r, e.emit("_beforeBreakpoint", l), h && i && (e.loopDestroy(), e.loopCreate(), e.updateSlides(), e.slideTo(t - s + e.loopedSlides, 0, !1)), e.emit("breakpoint", l)
                    },
                    getBreakpoint: function(e, t, i) {
                        if (void 0 === t && (t = "window"), !e || "container" === t && !i) return;
                        let s = !1;
                        const n = o(),
                            a = "window" === t ? n.innerHeight : i.clientHeight,
                            r = Object.keys(e).map((e => {
                                if ("string" == typeof e && 0 === e.indexOf("@")) {
                                    const t = parseFloat(e.substr(1));
                                    return {
                                        value: a * t,
                                        point: e
                                    }
                                }
                                return {
                                    value: e,
                                    point: e
                                }
                            }));
                        r.sort(((e, t) => parseInt(e.value, 10) - parseInt(t.value, 10)));
                        for (let e = 0; e < r.length; e += 1) {
                            const {
                                point: o,
                                value: a
                            } = r[e];
                            "window" === t ? n.matchMedia(`(min-width: ${a}px)`).matches && (s = o) : a <= i.clientWidth && (s = o)
                        }
                        return s || "max"
                    }
                },
                checkOverflow: {
                    checkOverflow: function() {
                        const e = this,
                            {
                                isLocked: t,
                                params: i
                            } = e,
                            {
                                slidesOffsetBefore: s
                            } = i;
                        if (s) {
                            const t = e.slides.length - 1,
                                i = e.slidesGrid[t] + e.slidesSizesGrid[t] + 2 * s;
                            e.isLocked = e.size > i
                        } else e.isLocked = 1 === e.snapGrid.length;
                        !0 === i.allowSlideNext && (e.allowSlideNext = !e.isLocked), !0 === i.allowSlidePrev && (e.allowSlidePrev = !e.isLocked), t && t !== e.isLocked && (e.isEnd = !1), t !== e.isLocked && e.emit(e.isLocked ? "lock" : "unlock")
                    }
                },
                classes: B,
                images: {
                    loadImage: function(e, t, i, s, n, a) {
                        const r = o();
                        let l;

                        function c() {
                            a && a()
                        }
                        d(e).parent("picture")[0] || e.complete && n ? c() : t ? (l = new r.Image, l.onload = c, l.onerror = c, s && (l.sizes = s), i && (l.srcset = i), t && (l.src = t)) : c()
                    },
                    preloadImages: function() {
                        const e = this;

                        function t() {
                            null != e && e && !e.destroyed && (void 0 !== e.imagesLoaded && (e.imagesLoaded += 1), e.imagesLoaded === e.imagesToLoad.length && (e.params.updateOnImagesReady && e.update(), e.emit("imagesReady")))
                        }
                        e.imagesToLoad = e.$el.find("img");
                        for (let i = 0; i < e.imagesToLoad.length; i += 1) {
                            const s = e.imagesToLoad[i];
                            e.loadImage(s, s.currentSrc || s.getAttribute("src"), s.srcset || s.getAttribute("srcset"), s.sizes || s.getAttribute("sizes"), !0, t)
                        }
                    }
                }
            },
            X = {};
        class G {
            constructor() {
                let e, t;
                for (var i = arguments.length, s = new Array(i), n = 0; n < i; n++) s[n] = arguments[n];
                if (1 === s.length && s[0].constructor && "Object" === Object.prototype.toString.call(s[0]).slice(8, -1) ? t = s[0] : [e, t] = s, t || (t = {}), t = g({}, t), e && !t.el && (t.el = e), t.el && d(t.el).length > 1) {
                    const e = [];
                    return d(t.el).each((i => {
                        const s = g({}, t, {
                            el: i
                        });
                        e.push(new G(s))
                    })), e
                }
                const o = this;
                o.__swiper__ = !0, o.support = T(), o.device = S({
                    userAgent: t.userAgent
                }), o.browser = C(), o.eventsListeners = {}, o.eventsAnyListeners = [], o.modules = [...o.__modules__], t.modules && Array.isArray(t.modules) && o.modules.push(...t.modules);
                const a = {};
                o.modules.forEach((e => {
                    e({
                        swiper: o,
                        extendParams: W(t, a),
                        on: o.on.bind(o),
                        once: o.once.bind(o),
                        off: o.off.bind(o),
                        emit: o.emit.bind(o)
                    })
                }));
                const r = g({}, q, a);
                return o.params = g({}, r, X, t), o.originalParams = g({}, o.params), o.passedParams = g({}, t), o.params && o.params.on && Object.keys(o.params.on).forEach((e => {
                    o.on(e, o.params.on[e])
                })), o.params && o.params.onAny && o.onAny(o.params.onAny), o.$ = d, Object.assign(o, {
                    enabled: o.params.enabled,
                    el: e,
                    classNames: [],
                    slides: d(),
                    slidesGrid: [],
                    snapGrid: [],
                    slidesSizesGrid: [],
                    isHorizontal: () => "horizontal" === o.params.direction,
                    isVertical: () => "vertical" === o.params.direction,
                    activeIndex: 0,
                    realIndex: 0,
                    isBeginning: !0,
                    isEnd: !1,
                    translate: 0,
                    previousTranslate: 0,
                    progress: 0,
                    velocity: 0,
                    animating: !1,
                    allowSlideNext: o.params.allowSlideNext,
                    allowSlidePrev: o.params.allowSlidePrev,
                    touchEvents: function() {
                        const e = ["touchstart", "touchmove", "touchend", "touchcancel"],
                            t = ["pointerdown", "pointermove", "pointerup"];
                        return o.touchEventsTouch = {
                            start: e[0],
                            move: e[1],
                            end: e[2],
                            cancel: e[3]
                        }, o.touchEventsDesktop = {
                            start: t[0],
                            move: t[1],
                            end: t[2]
                        }, o.support.touch || !o.params.simulateTouch ? o.touchEventsTouch : o.touchEventsDesktop
                    }(),
                    touchEventsData: {
                        isTouched: void 0,
                        isMoved: void 0,
                        allowTouchCallbacks: void 0,
                        touchStartTime: void 0,
                        isScrolling: void 0,
                        currentTranslate: void 0,
                        startTranslate: void 0,
                        allowThresholdMove: void 0,
                        focusableElements: o.params.focusableElements,
                        lastClickTime: p(),
                        clickTimeout: void 0,
                        velocities: [],
                        allowMomentumBounce: void 0,
                        isTouchEvent: void 0,
                        startMoving: void 0
                    },
                    allowClick: !0,
                    allowTouchMove: o.params.allowTouchMove,
                    touches: {
                        startX: 0,
                        startY: 0,
                        currentX: 0,
                        currentY: 0,
                        diff: 0
                    },
                    imagesToLoad: [],
                    imagesLoaded: 0
                }), o.emit("_swiper"), o.params.init && o.init(), o
            }
            enable() {
                const e = this;
                e.enabled || (e.enabled = !0, e.params.grabCursor && e.setGrabCursor(), e.emit("enable"))
            }
            disable() {
                const e = this;
                e.enabled && (e.enabled = !1, e.params.grabCursor && e.unsetGrabCursor(), e.emit("disable"))
            }
            setProgress(e, t) {
                const i = this;
                e = Math.min(Math.max(e, 0), 1);
                const s = i.minTranslate(),
                    n = (i.maxTranslate() - s) * e + s;
                i.translateTo(n, void 0 === t ? 0 : t), i.updateActiveIndex(), i.updateSlidesClasses()
            }
            emitContainerClasses() {
                const e = this;
                if (!e.params._emitClasses || !e.el) return;
                const t = e.el.className.split(" ").filter((t => 0 === t.indexOf("swiper") || 0 === t.indexOf(e.params.containerModifierClass)));
                e.emit("_containerClasses", t.join(" "))
            }
            getSlideClasses(e) {
                const t = this;
                return t.destroyed ? "" : e.className.split(" ").filter((e => 0 === e.indexOf("swiper-slide") || 0 === e.indexOf(t.params.slideClass))).join(" ")
            }
            emitSlidesClasses() {
                const e = this;
                if (!e.params._emitClasses || !e.el) return;
                const t = [];
                e.slides.each((i => {
                    const s = e.getSlideClasses(i);
                    t.push({
                        slideEl: i,
                        classNames: s
                    }), e.emit("_slideClass", i, s)
                })), e.emit("_slideClasses", t)
            }
            slidesPerViewDynamic(e, t) {
                void 0 === e && (e = "current"), void 0 === t && (t = !1);
                const {
                    params: i,
                    slides: s,
                    slidesGrid: n,
                    slidesSizesGrid: o,
                    size: a,
                    activeIndex: r
                } = this;
                let l = 1;
                if (i.centeredSlides) {
                    let e, t = s[r].swiperSlideSize;
                    for (let i = r + 1; i < s.length; i += 1) s[i] && !e && (t += s[i].swiperSlideSize, l += 1, t > a && (e = !0));
                    for (let i = r - 1; i >= 0; i -= 1) s[i] && !e && (t += s[i].swiperSlideSize, l += 1, t > a && (e = !0))
                } else if ("current" === e)
                    for (let e = r + 1; e < s.length; e += 1)(t ? n[e] + o[e] - n[r] < a : n[e] - n[r] < a) && (l += 1);
                else
                    for (let e = r - 1; e >= 0; e -= 1) n[r] - n[e] < a && (l += 1);
                return l
            }
            update() {
                const e = this;
                if (!e || e.destroyed) return;
                const {
                    snapGrid: t,
                    params: i
                } = e;

                function s() {
                    const t = e.rtlTranslate ? -1 * e.translate : e.translate,
                        i = Math.min(Math.max(t, e.maxTranslate()), e.minTranslate());
                    e.setTranslate(i), e.updateActiveIndex(), e.updateSlidesClasses()
                }
                let n;
                i.breakpoints && e.setBreakpoint(), e.updateSize(), e.updateSlides(), e.updateProgress(), e.updateSlidesClasses(), e.params.freeMode && e.params.freeMode.enabled ? (s(), e.params.autoHeight && e.updateAutoHeight()) : (n = ("auto" === e.params.slidesPerView || e.params.slidesPerView > 1) && e.isEnd && !e.params.centeredSlides ? e.slideTo(e.slides.length - 1, 0, !1, !0) : e.slideTo(e.activeIndex, 0, !1, !0), n || s()), i.watchOverflow && t !== e.snapGrid && e.checkOverflow(), e.emit("update")
            }
            changeDirection(e, t) {
                void 0 === t && (t = !0);
                const i = this,
                    s = i.params.direction;
                return e || (e = "horizontal" === s ? "vertical" : "horizontal"), e === s || "horizontal" !== e && "vertical" !== e || (i.$el.removeClass(`${i.params.containerModifierClass}${s}`).addClass(`${i.params.containerModifierClass}${e}`), i.emitContainerClasses(), i.params.direction = e, i.slides.each((t => {
                    "vertical" === e ? t.style.width = "" : t.style.height = ""
                })), i.emit("changeDirection"), t && i.update()), i
            }
            changeLanguageDirection(e) {
                const t = this;
                t.rtl && "rtl" === e || !t.rtl && "ltr" === e || (t.rtl = "rtl" === e, t.rtlTranslate = "horizontal" === t.params.direction && t.rtl, t.rtl ? (t.$el.addClass(`${t.params.containerModifierClass}rtl`), t.el.dir = "rtl") : (t.$el.removeClass(`${t.params.containerModifierClass}rtl`), t.el.dir = "ltr"), t.update())
            }
            mount(e) {
                const t = this;
                if (t.mounted) return !0;
                const i = d(e || t.params.el);
                if (!(e = i[0])) return !1;
                e.swiper = t;
                const n = () => `.${(t.params.wrapperClass||"").trim().split(" ").join(".")}`;
                let o = (() => {
                    if (e && e.shadowRoot && e.shadowRoot.querySelector) {
                        const t = d(e.shadowRoot.querySelector(n()));
                        return t.children = e => i.children(e), t
                    }
                    return i.children ? i.children(n()) : d(i).children(n())
                })();
                if (0 === o.length && t.params.createElements) {
                    const e = s().createElement("div");
                    o = d(e), e.className = t.params.wrapperClass, i.append(e), i.children(`.${t.params.slideClass}`).each((e => {
                        o.append(e)
                    }))
                }
                return Object.assign(t, {
                    $el: i,
                    el: e,
                    $wrapperEl: o,
                    wrapperEl: o[0],
                    mounted: !0,
                    rtl: "rtl" === e.dir.toLowerCase() || "rtl" === i.css("direction"),
                    rtlTranslate: "horizontal" === t.params.direction && ("rtl" === e.dir.toLowerCase() || "rtl" === i.css("direction")),
                    wrongRTL: "-webkit-box" === o.css("display")
                }), !0
            }
            init(e) {
                const t = this;
                return t.initialized || !1 === t.mount(e) || (t.emit("beforeInit"), t.params.breakpoints && t.setBreakpoint(), t.addClasses(), t.params.loop && t.loopCreate(), t.updateSize(), t.updateSlides(), t.params.watchOverflow && t.checkOverflow(), t.params.grabCursor && t.enabled && t.setGrabCursor(), t.params.preloadImages && t.preloadImages(), t.params.loop ? t.slideTo(t.params.initialSlide + t.loopedSlides, 0, t.params.runCallbacksOnInit, !1, !0) : t.slideTo(t.params.initialSlide, 0, t.params.runCallbacksOnInit, !1, !0), t.attachEvents(), t.initialized = !0, t.emit("init"), t.emit("afterInit")), t
            }
            destroy(e, t) {
                void 0 === e && (e = !0), void 0 === t && (t = !0);
                const i = this,
                    {
                        params: s,
                        $el: n,
                        $wrapperEl: o,
                        slides: a
                    } = i;
                return void 0 === i.params || i.destroyed || (i.emit("beforeDestroy"), i.initialized = !1, i.detachEvents(), s.loop && i.loopDestroy(), t && (i.removeClasses(), n.removeAttr("style"), o.removeAttr("style"), a && a.length && a.removeClass([s.slideVisibleClass, s.slideActiveClass, s.slideNextClass, s.slidePrevClass].join(" ")).removeAttr("style").removeAttr("data-swiper-slide-index")), i.emit("destroy"), Object.keys(i.eventsListeners).forEach((e => {
                    i.off(e)
                })), !1 !== e && (i.$el[0].swiper = null, function(e) {
                    const t = e;
                    Object.keys(t).forEach((e => {
                        try {
                            t[e] = null
                        } catch (e) {}
                        try {
                            delete t[e]
                        } catch (e) {}
                    }))
                }(i)), i.destroyed = !0), null
            }
            static extendDefaults(e) {
                g(X, e)
            }
            static get extendedDefaults() {
                return X
            }
            static get defaults() {
                return q
            }
            static installModule(e) {
                G.prototype.__modules__ || (G.prototype.__modules__ = []);
                const t = G.prototype.__modules__;
                "function" == typeof e && t.indexOf(e) < 0 && t.push(e)
            }
            static use(e) {
                return Array.isArray(e) ? (e.forEach((e => G.installModule(e))), G) : (G.installModule(e), G)
            }
        }

        function U(e, t, i, n) {
            const o = s();
            return e.params.createElements && Object.keys(n).forEach((s => {
                if (!i[s] && !0 === i.auto) {
                    let a = e.$el.children(`.${n[s]}`)[0];
                    a || (a = o.createElement("div"), a.className = n[s], e.$el.append(a)), i[s] = a, t[s] = a
                }
            })), i
        }

        function V(e) {
            return void 0 === e && (e = ""), `.${e.trim().replace(/([\.:!\/])/g,"\\$1").replace(/ /g,".")}`
        }

        function Z(e) {
            const t = this,
                {
                    $wrapperEl: i,
                    params: s
                } = t;
            if (s.loop && t.loopDestroy(), "object" == typeof e && "length" in e)
                for (let t = 0; t < e.length; t += 1) e[t] && i.append(e[t]);
            else i.append(e);
            s.loop && t.loopCreate(), s.observer || t.update()
        }

        function K(e) {
            const t = this,
                {
                    params: i,
                    $wrapperEl: s,
                    activeIndex: n
                } = t;
            i.loop && t.loopDestroy();
            let o = n + 1;
            if ("object" == typeof e && "length" in e) {
                for (let t = 0; t < e.length; t += 1) e[t] && s.prepend(e[t]);
                o = n + e.length
            } else s.prepend(e);
            i.loop && t.loopCreate(), i.observer || t.update(), t.slideTo(o, 0, !1)
        }

        function J(e, t) {
            const i = this,
                {
                    $wrapperEl: s,
                    params: n,
                    activeIndex: o
                } = i;
            let a = o;
            n.loop && (a -= i.loopedSlides, i.loopDestroy(), i.slides = s.children(`.${n.slideClass}`));
            const r = i.slides.length;
            if (e <= 0) return void i.prependSlide(t);
            if (e >= r) return void i.appendSlide(t);
            let l = a > e ? a + 1 : a;
            const d = [];
            for (let t = r - 1; t >= e; t -= 1) {
                const e = i.slides.eq(t);
                e.remove(), d.unshift(e)
            }
            if ("object" == typeof t && "length" in t) {
                for (let e = 0; e < t.length; e += 1) t[e] && s.append(t[e]);
                l = a > e ? a + t.length : a
            } else s.append(t);
            for (let e = 0; e < d.length; e += 1) s.append(d[e]);
            n.loop && i.loopCreate(), n.observer || i.update(), n.loop ? i.slideTo(l + i.loopedSlides, 0, !1) : i.slideTo(l, 0, !1)
        }

        function Q(e) {
            const t = this,
                {
                    params: i,
                    $wrapperEl: s,
                    activeIndex: n
                } = t;
            let o = n;
            i.loop && (o -= t.loopedSlides, t.loopDestroy(), t.slides = s.children(`.${i.slideClass}`));
            let a, r = o;
            if ("object" == typeof e && "length" in e) {
                for (let i = 0; i < e.length; i += 1) a = e[i], t.slides[a] && t.slides.eq(a).remove(), a < r && (r -= 1);
                r = Math.max(r, 0)
            } else a = e, t.slides[a] && t.slides.eq(a).remove(), a < r && (r -= 1), r = Math.max(r, 0);
            i.loop && t.loopCreate(), i.observer || t.update(), i.loop ? t.slideTo(r + t.loopedSlides, 0, !1) : t.slideTo(r, 0, !1)
        }

        function ee() {
            const e = this,
                t = [];
            for (let i = 0; i < e.slides.length; i += 1) t.push(i);
            e.removeSlide(t)
        }

        function te(e) {
            const {
                effect: t,
                swiper: i,
                on: s,
                setTranslate: n,
                setTransition: o,
                overwriteParams: a,
                perspective: r,
                recreateShadows: l,
                getEffectParams: d
            } = e;
            let c;
            s("beforeInit", (() => {
                if (i.params.effect !== t) return;
                i.classNames.push(`${i.params.containerModifierClass}${t}`), r && r() && i.classNames.push(`${i.params.containerModifierClass}3d`);
                const e = a ? a() : {};
                Object.assign(i.params, e), Object.assign(i.originalParams, e)
            })), s("setTranslate", (() => {
                i.params.effect === t && n()
            })), s("setTransition", ((e, s) => {
                i.params.effect === t && o(s)
            })), s("transitionEnd", (() => {
                if (i.params.effect === t && l) {
                    if (!d || !d().slideShadows) return;
                    i.slides.each((e => {
                        i.$(e).find(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").remove()
                    })), l()
                }
            })), s("virtualUpdate", (() => {
                i.params.effect === t && (i.slides.length || (c = !0), requestAnimationFrame((() => {
                    c && i.slides && i.slides.length && (n(), c = !1)
                })))
            }))
        }

        function ie(e, t) {
            return e.transformEl ? t.find(e.transformEl).css({
                "backface-visibility": "hidden",
                "-webkit-backface-visibility": "hidden"
            }) : t
        }

        function se(e) {
            let {
                swiper: t,
                duration: i,
                transformEl: s,
                allSlides: n
            } = e;
            const {
                slides: o,
                activeIndex: a,
                $wrapperEl: r
            } = t;
            if (t.params.virtualTranslate && 0 !== i) {
                let e, i = !1;
                e = n ? s ? o.find(s) : o : s ? o.eq(a).find(s) : o.eq(a), e.transitionEnd((() => {
                    if (i) return;
                    if (!t || t.destroyed) return;
                    i = !0, t.animating = !1;
                    const e = ["webkitTransitionEnd", "transitionend"];
                    for (let t = 0; t < e.length; t += 1) r.trigger(e[t])
                }))
            }
        }

        function ne(e, t, i) {
            const s = "swiper-slide-shadow" + (i ? `-${i}` : ""),
                n = e.transformEl ? t.find(e.transformEl) : t;
            let o = n.children(`.${s}`);
            return o.length || (o = d(`<div class="swiper-slide-shadow${i?`-${i}`:""}"></div>`), n.append(o)), o
        }
        Object.keys(Y).forEach((e => {
            Object.keys(Y[e]).forEach((t => {
                G.prototype[t] = Y[e][t]
            }))
        })), G.use([function(e) {
            let {
                swiper: t,
                on: i,
                emit: s
            } = e;
            const n = o();
            let a = null,
                r = null;
            const l = () => {
                    t && !t.destroyed && t.initialized && (s("beforeResize"), s("resize"))
                },
                d = () => {
                    t && !t.destroyed && t.initialized && s("orientationchange")
                };
            i("init", (() => {
                t.params.resizeObserver && void 0 !== n.ResizeObserver ? t && !t.destroyed && t.initialized && (a = new ResizeObserver((e => {
                    r = n.requestAnimationFrame((() => {
                        const {
                            width: i,
                            height: s
                        } = t;
                        let n = i,
                            o = s;
                        e.forEach((e => {
                            let {
                                contentBoxSize: i,
                                contentRect: s,
                                target: a
                            } = e;
                            a && a !== t.el || (n = s ? s.width : (i[0] || i).inlineSize, o = s ? s.height : (i[0] || i).blockSize)
                        })), n === i && o === s || l()
                    }))
                })), a.observe(t.el)) : (n.addEventListener("resize", l), n.addEventListener("orientationchange", d))
            })), i("destroy", (() => {
                r && n.cancelAnimationFrame(r), a && a.unobserve && t.el && (a.unobserve(t.el), a = null), n.removeEventListener("resize", l), n.removeEventListener("orientationchange", d)
            }))
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: s,
                emit: n
            } = e;
            const a = [],
                r = o(),
                l = function(e, t) {
                    void 0 === t && (t = {});
                    const i = new(r.MutationObserver || r.WebkitMutationObserver)((e => {
                        if (1 === e.length) return void n("observerUpdate", e[0]);
                        const t = function() {
                            n("observerUpdate", e[0])
                        };
                        r.requestAnimationFrame ? r.requestAnimationFrame(t) : r.setTimeout(t, 0)
                    }));
                    i.observe(e, {
                        attributes: void 0 === t.attributes || t.attributes,
                        childList: void 0 === t.childList || t.childList,
                        characterData: void 0 === t.characterData || t.characterData
                    }), a.push(i)
                };
            i({
                observer: !1,
                observeParents: !1,
                observeSlideChildren: !1
            }), s("init", (() => {
                if (t.params.observer) {
                    if (t.params.observeParents) {
                        const e = t.$el.parents();
                        for (let t = 0; t < e.length; t += 1) l(e[t])
                    }
                    l(t.$el[0], {
                        childList: t.params.observeSlideChildren
                    }), l(t.$wrapperEl[0], {
                        attributes: !1
                    })
                }
            })), s("destroy", (() => {
                a.forEach((e => {
                    e.disconnect()
                })), a.splice(0, a.length)
            }))
        }]);
        const oe = [function(e) {
            let t, {
                swiper: i,
                extendParams: s,
                on: n,
                emit: o
            } = e;

            function a(e, t) {
                const s = i.params.virtual;
                if (s.cache && i.virtual.cache[t]) return i.virtual.cache[t];
                const n = s.renderSlide ? d(s.renderSlide.call(i, e, t)) : d(`<div class="${i.params.slideClass}" data-swiper-slide-index="${t}">${e}</div>`);
                return n.attr("data-swiper-slide-index") || n.attr("data-swiper-slide-index", t), s.cache && (i.virtual.cache[t] = n), n
            }

            function r(e) {
                const {
                    slidesPerView: t,
                    slidesPerGroup: s,
                    centeredSlides: n
                } = i.params, {
                    addSlidesBefore: r,
                    addSlidesAfter: l
                } = i.params.virtual, {
                    from: d,
                    to: c,
                    slides: u,
                    slidesGrid: p,
                    offset: h
                } = i.virtual;
                i.params.cssMode || i.updateActiveIndex();
                const f = i.activeIndex || 0;
                let m, g, v;
                m = i.rtlTranslate ? "right" : i.isHorizontal() ? "left" : "top", n ? (g = Math.floor(t / 2) + s + l, v = Math.floor(t / 2) + s + r) : (g = t + (s - 1) + l, v = s + r);
                const b = Math.max((f || 0) - v, 0),
                    y = Math.min((f || 0) + g, u.length - 1),
                    w = (i.slidesGrid[b] || 0) - (i.slidesGrid[0] || 0);

                function x() {
                    i.updateSlides(), i.updateProgress(), i.updateSlidesClasses(), i.lazy && i.params.lazy.enabled && i.lazy.load(), o("virtualUpdate")
                }
                if (Object.assign(i.virtual, {
                        from: b,
                        to: y,
                        offset: w,
                        slidesGrid: i.slidesGrid
                    }), d === b && c === y && !e) return i.slidesGrid !== p && w !== h && i.slides.css(m, `${w}px`), i.updateProgress(), void o("virtualUpdate");
                if (i.params.virtual.renderExternal) return i.params.virtual.renderExternal.call(i, {
                    offset: w,
                    from: b,
                    to: y,
                    slides: function() {
                        const e = [];
                        for (let t = b; t <= y; t += 1) e.push(u[t]);
                        return e
                    }()
                }), void(i.params.virtual.renderExternalUpdate ? x() : o("virtualUpdate"));
                const T = [],
                    S = [];
                if (e) i.$wrapperEl.find(`.${i.params.slideClass}`).remove();
                else
                    for (let e = d; e <= c; e += 1)(e < b || e > y) && i.$wrapperEl.find(`.${i.params.slideClass}[data-swiper-slide-index="${e}"]`).remove();
                for (let t = 0; t < u.length; t += 1) t >= b && t <= y && (void 0 === c || e ? S.push(t) : (t > c && S.push(t), t < d && T.push(t)));
                S.forEach((e => {
                    i.$wrapperEl.append(a(u[e], e))
                })), T.sort(((e, t) => t - e)).forEach((e => {
                    i.$wrapperEl.prepend(a(u[e], e))
                })), i.$wrapperEl.children(".swiper-slide").css(m, `${w}px`), x()
            }
            s({
                virtual: {
                    enabled: !1,
                    slides: [],
                    cache: !0,
                    renderSlide: null,
                    renderExternal: null,
                    renderExternalUpdate: !0,
                    addSlidesBefore: 0,
                    addSlidesAfter: 0
                }
            }), i.virtual = {
                cache: {},
                from: void 0,
                to: void 0,
                slides: [],
                offset: 0,
                slidesGrid: []
            }, n("beforeInit", (() => {
                i.params.virtual.enabled && (i.virtual.slides = i.params.virtual.slides, i.classNames.push(`${i.params.containerModifierClass}virtual`), i.params.watchSlidesProgress = !0, i.originalParams.watchSlidesProgress = !0, i.params.initialSlide || r())
            })), n("setTranslate", (() => {
                i.params.virtual.enabled && (i.params.cssMode && !i._immediateVirtual ? (clearTimeout(t), t = setTimeout((() => {
                    r()
                }), 100)) : r())
            })), n("init update resize", (() => {
                i.params.virtual.enabled && i.params.cssMode && v(i.wrapperEl, "--swiper-virtual-size", `${i.virtualSize}px`)
            })), Object.assign(i.virtual, {
                appendSlide: function(e) {
                    if ("object" == typeof e && "length" in e)
                        for (let t = 0; t < e.length; t += 1) e[t] && i.virtual.slides.push(e[t]);
                    else i.virtual.slides.push(e);
                    r(!0)
                },
                prependSlide: function(e) {
                    const t = i.activeIndex;
                    let s = t + 1,
                        n = 1;
                    if (Array.isArray(e)) {
                        for (let t = 0; t < e.length; t += 1) e[t] && i.virtual.slides.unshift(e[t]);
                        s = t + e.length, n = e.length
                    } else i.virtual.slides.unshift(e);
                    if (i.params.virtual.cache) {
                        const e = i.virtual.cache,
                            t = {};
                        Object.keys(e).forEach((i => {
                            const s = e[i],
                                o = s.attr("data-swiper-slide-index");
                            o && s.attr("data-swiper-slide-index", parseInt(o, 10) + n), t[parseInt(i, 10) + n] = s
                        })), i.virtual.cache = t
                    }
                    r(!0), i.slideTo(s, 0)
                },
                removeSlide: function(e) {
                    if (null == e) return;
                    let t = i.activeIndex;
                    if (Array.isArray(e))
                        for (let s = e.length - 1; s >= 0; s -= 1) i.virtual.slides.splice(e[s], 1), i.params.virtual.cache && delete i.virtual.cache[e[s]], e[s] < t && (t -= 1), t = Math.max(t, 0);
                    else i.virtual.slides.splice(e, 1), i.params.virtual.cache && delete i.virtual.cache[e], e < t && (t -= 1), t = Math.max(t, 0);
                    r(!0), i.slideTo(t, 0)
                },
                removeAllSlides: function() {
                    i.virtual.slides = [], i.params.virtual.cache && (i.virtual.cache = {}), r(!0), i.slideTo(0, 0)
                },
                update: r
            })
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: n,
                emit: a
            } = e;
            const r = s(),
                l = o();

            function c(e) {
                if (!t.enabled) return;
                const {
                    rtlTranslate: i
                } = t;
                let s = e;
                s.originalEvent && (s = s.originalEvent);
                const n = s.keyCode || s.charCode,
                    o = t.params.keyboard.pageUpDown,
                    d = o && 33 === n,
                    c = o && 34 === n,
                    u = 37 === n,
                    p = 39 === n,
                    h = 38 === n,
                    f = 40 === n;
                if (!t.allowSlideNext && (t.isHorizontal() && p || t.isVertical() && f || c)) return !1;
                if (!t.allowSlidePrev && (t.isHorizontal() && u || t.isVertical() && h || d)) return !1;
                if (!(s.shiftKey || s.altKey || s.ctrlKey || s.metaKey || r.activeElement && r.activeElement.nodeName && ("input" === r.activeElement.nodeName.toLowerCase() || "textarea" === r.activeElement.nodeName.toLowerCase()))) {
                    if (t.params.keyboard.onlyInViewport && (d || c || u || p || h || f)) {
                        let e = !1;
                        if (t.$el.parents(`.${t.params.slideClass}`).length > 0 && 0 === t.$el.parents(`.${t.params.slideActiveClass}`).length) return;
                        const s = t.$el,
                            n = s[0].clientWidth,
                            o = s[0].clientHeight,
                            a = l.innerWidth,
                            r = l.innerHeight,
                            d = t.$el.offset();
                        i && (d.left -= t.$el[0].scrollLeft);
                        const c = [
                            [d.left, d.top],
                            [d.left + n, d.top],
                            [d.left, d.top + o],
                            [d.left + n, d.top + o]
                        ];
                        for (let t = 0; t < c.length; t += 1) {
                            const i = c[t];
                            if (i[0] >= 0 && i[0] <= a && i[1] >= 0 && i[1] <= r) {
                                if (0 === i[0] && 0 === i[1]) continue;
                                e = !0
                            }
                        }
                        if (!e) return
                    }
                    t.isHorizontal() ? ((d || c || u || p) && (s.preventDefault ? s.preventDefault() : s.returnValue = !1), ((c || p) && !i || (d || u) && i) && t.slideNext(), ((d || u) && !i || (c || p) && i) && t.slidePrev()) : ((d || c || h || f) && (s.preventDefault ? s.preventDefault() : s.returnValue = !1), (c || f) && t.slideNext(), (d || h) && t.slidePrev()), a("keyPress", n)
                }
            }

            function u() {
                t.keyboard.enabled || (d(r).on("keydown", c), t.keyboard.enabled = !0)
            }

            function p() {
                t.keyboard.enabled && (d(r).off("keydown", c), t.keyboard.enabled = !1)
            }
            t.keyboard = {
                enabled: !1
            }, i({
                keyboard: {
                    enabled: !1,
                    onlyInViewport: !0,
                    pageUpDown: !0
                }
            }), n("init", (() => {
                t.params.keyboard.enabled && u()
            })), n("destroy", (() => {
                t.keyboard.enabled && p()
            })), Object.assign(t.keyboard, {
                enable: u,
                disable: p
            })
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: s,
                emit: n
            } = e;
            const a = o();
            let r;
            i({
                mousewheel: {
                    enabled: !1,
                    releaseOnEdges: !1,
                    invert: !1,
                    forceToAxis: !1,
                    sensitivity: 1,
                    eventsTarget: "container",
                    thresholdDelta: null,
                    thresholdTime: null
                }
            }), t.mousewheel = {
                enabled: !1
            };
            let l, c = p();
            const h = [];

            function f() {
                t.enabled && (t.mouseEntered = !0)
            }

            function m() {
                t.enabled && (t.mouseEntered = !1)
            }

            function g(e) {
                return !(t.params.mousewheel.thresholdDelta && e.delta < t.params.mousewheel.thresholdDelta || t.params.mousewheel.thresholdTime && p() - c < t.params.mousewheel.thresholdTime || !(e.delta >= 6 && p() - c < 60) && (e.direction < 0 ? t.isEnd && !t.params.loop || t.animating || (t.slideNext(), n("scroll", e.raw)) : t.isBeginning && !t.params.loop || t.animating || (t.slidePrev(), n("scroll", e.raw)), c = (new a.Date).getTime(), 1))
            }

            function v(e) {
                let i = e,
                    s = !0;
                if (!t.enabled) return;
                const o = t.params.mousewheel;
                t.params.cssMode && i.preventDefault();
                let a = t.$el;
                if ("container" !== t.params.mousewheel.eventsTarget && (a = d(t.params.mousewheel.eventsTarget)), !t.mouseEntered && !a[0].contains(i.target) && !o.releaseOnEdges) return !0;
                i.originalEvent && (i = i.originalEvent);
                let c = 0;
                const f = t.rtlTranslate ? -1 : 1,
                    m = function(e) {
                        let t = 0,
                            i = 0,
                            s = 0,
                            n = 0;
                        return "detail" in e && (i = e.detail), "wheelDelta" in e && (i = -e.wheelDelta / 120), "wheelDeltaY" in e && (i = -e.wheelDeltaY / 120), "wheelDeltaX" in e && (t = -e.wheelDeltaX / 120), "axis" in e && e.axis === e.HORIZONTAL_AXIS && (t = i, i = 0), s = 10 * t, n = 10 * i, "deltaY" in e && (n = e.deltaY), "deltaX" in e && (s = e.deltaX), e.shiftKey && !s && (s = n, n = 0), (s || n) && e.deltaMode && (1 === e.deltaMode ? (s *= 40, n *= 40) : (s *= 800, n *= 800)), s && !t && (t = s < 1 ? -1 : 1), n && !i && (i = n < 1 ? -1 : 1), {
                            spinX: t,
                            spinY: i,
                            pixelX: s,
                            pixelY: n
                        }
                    }(i);
                if (o.forceToAxis)
                    if (t.isHorizontal()) {
                        if (!(Math.abs(m.pixelX) > Math.abs(m.pixelY))) return !0;
                        c = -m.pixelX * f
                    } else {
                        if (!(Math.abs(m.pixelY) > Math.abs(m.pixelX))) return !0;
                        c = -m.pixelY
                    }
                else c = Math.abs(m.pixelX) > Math.abs(m.pixelY) ? -m.pixelX * f : -m.pixelY;
                if (0 === c) return !0;
                o.invert && (c = -c);
                let v = t.getTranslate() + c * o.sensitivity;
                if (v >= t.minTranslate() && (v = t.minTranslate()), v <= t.maxTranslate() && (v = t.maxTranslate()), s = !!t.params.loop || !(v === t.minTranslate() || v === t.maxTranslate()), s && t.params.nested && i.stopPropagation(), t.params.freeMode && t.params.freeMode.enabled) {
                    const e = {
                            time: p(),
                            delta: Math.abs(c),
                            direction: Math.sign(c)
                        },
                        s = l && e.time < l.time + 500 && e.delta <= l.delta && e.direction === l.direction;
                    if (!s) {
                        l = void 0, t.params.loop && t.loopFix();
                        let a = t.getTranslate() + c * o.sensitivity;
                        const d = t.isBeginning,
                            p = t.isEnd;
                        if (a >= t.minTranslate() && (a = t.minTranslate()), a <= t.maxTranslate() && (a = t.maxTranslate()), t.setTransition(0), t.setTranslate(a), t.updateProgress(), t.updateActiveIndex(), t.updateSlidesClasses(), (!d && t.isBeginning || !p && t.isEnd) && t.updateSlidesClasses(), t.params.freeMode.sticky) {
                            clearTimeout(r), r = void 0, h.length >= 15 && h.shift();
                            const i = h.length ? h[h.length - 1] : void 0,
                                s = h[0];
                            if (h.push(e), i && (e.delta > i.delta || e.direction !== i.direction)) h.splice(0);
                            else if (h.length >= 15 && e.time - s.time < 500 && s.delta - e.delta >= 1 && e.delta <= 6) {
                                const i = c > 0 ? .8 : .2;
                                l = e, h.splice(0), r = u((() => {
                                    t.slideToClosest(t.params.speed, !0, void 0, i)
                                }), 0)
                            }
                            r || (r = u((() => {
                                l = e, h.splice(0), t.slideToClosest(t.params.speed, !0, void 0, .5)
                            }), 500))
                        }
                        if (s || n("scroll", i), t.params.autoplay && t.params.autoplayDisableOnInteraction && t.autoplay.stop(), a === t.minTranslate() || a === t.maxTranslate()) return !0
                    }
                } else {
                    const i = {
                        time: p(),
                        delta: Math.abs(c),
                        direction: Math.sign(c),
                        raw: e
                    };
                    h.length >= 2 && h.shift();
                    const s = h.length ? h[h.length - 1] : void 0;
                    if (h.push(i), s ? (i.direction !== s.direction || i.delta > s.delta || i.time > s.time + 150) && g(i) : g(i), function(e) {
                            const i = t.params.mousewheel;
                            if (e.direction < 0) {
                                if (t.isEnd && !t.params.loop && i.releaseOnEdges) return !0
                            } else if (t.isBeginning && !t.params.loop && i.releaseOnEdges) return !0;
                            return !1
                        }(i)) return !0
                }
                return i.preventDefault ? i.preventDefault() : i.returnValue = !1, !1
            }

            function b(e) {
                let i = t.$el;
                "container" !== t.params.mousewheel.eventsTarget && (i = d(t.params.mousewheel.eventsTarget)), i[e]("mouseenter", f), i[e]("mouseleave", m), i[e]("wheel", v)
            }

            function y() {
                return t.params.cssMode ? (t.wrapperEl.removeEventListener("wheel", v), !0) : !t.mousewheel.enabled && (b("on"), t.mousewheel.enabled = !0, !0)
            }

            function w() {
                return t.params.cssMode ? (t.wrapperEl.addEventListener(event, v), !0) : !!t.mousewheel.enabled && (b("off"), t.mousewheel.enabled = !1, !0)
            }
            s("init", (() => {
                !t.params.mousewheel.enabled && t.params.cssMode && w(), t.params.mousewheel.enabled && y()
            })), s("destroy", (() => {
                t.params.cssMode && y(), t.mousewheel.enabled && w()
            })), Object.assign(t.mousewheel, {
                enable: y,
                disable: w
            })
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: s,
                emit: n
            } = e;

            function o(e) {
                let i;
                return e && (i = d(e), t.params.uniqueNavElements && "string" == typeof e && i.length > 1 && 1 === t.$el.find(e).length && (i = t.$el.find(e))), i
            }

            function a(e, i) {
                const s = t.params.navigation;
                e && e.length > 0 && (e[i ? "addClass" : "removeClass"](s.disabledClass), e[0] && "BUTTON" === e[0].tagName && (e[0].disabled = i), t.params.watchOverflow && t.enabled && e[t.isLocked ? "addClass" : "removeClass"](s.lockClass))
            }

            function r() {
                if (t.params.loop) return;
                const {
                    $nextEl: e,
                    $prevEl: i
                } = t.navigation;
                a(i, t.isBeginning && !t.params.rewind), a(e, t.isEnd && !t.params.rewind)
            }

            function l(e) {
                e.preventDefault(), (!t.isBeginning || t.params.loop || t.params.rewind) && (t.slidePrev(), n("navigationPrev"))
            }

            function c(e) {
                e.preventDefault(), (!t.isEnd || t.params.loop || t.params.rewind) && (t.slideNext(), n("navigationNext"))
            }

            function u() {
                const e = t.params.navigation;
                if (t.params.navigation = U(t, t.originalParams.navigation, t.params.navigation, {
                        nextEl: "swiper-button-next",
                        prevEl: "swiper-button-prev"
                    }), !e.nextEl && !e.prevEl) return;
                const i = o(e.nextEl),
                    s = o(e.prevEl);
                i && i.length > 0 && i.on("click", c), s && s.length > 0 && s.on("click", l), Object.assign(t.navigation, {
                    $nextEl: i,
                    nextEl: i && i[0],
                    $prevEl: s,
                    prevEl: s && s[0]
                }), t.enabled || (i && i.addClass(e.lockClass), s && s.addClass(e.lockClass))
            }

            function p() {
                const {
                    $nextEl: e,
                    $prevEl: i
                } = t.navigation;
                e && e.length && (e.off("click", c), e.removeClass(t.params.navigation.disabledClass)), i && i.length && (i.off("click", l), i.removeClass(t.params.navigation.disabledClass))
            }
            i({
                navigation: {
                    nextEl: null,
                    prevEl: null,
                    hideOnClick: !1,
                    disabledClass: "swiper-button-disabled",
                    hiddenClass: "swiper-button-hidden",
                    lockClass: "swiper-button-lock",
                    navigationDisabledClass: "swiper-navigation-disabled"
                }
            }), t.navigation = {
                nextEl: null,
                $nextEl: null,
                prevEl: null,
                $prevEl: null
            }, s("init", (() => {
                !1 === t.params.navigation.enabled ? h() : (u(), r())
            })), s("toEdge fromEdge lock unlock", (() => {
                r()
            })), s("destroy", (() => {
                p()
            })), s("enable disable", (() => {
                const {
                    $nextEl: e,
                    $prevEl: i
                } = t.navigation;
                e && e[t.enabled ? "removeClass" : "addClass"](t.params.navigation.lockClass), i && i[t.enabled ? "removeClass" : "addClass"](t.params.navigation.lockClass)
            })), s("click", ((e, i) => {
                const {
                    $nextEl: s,
                    $prevEl: o
                } = t.navigation, a = i.target;
                if (t.params.navigation.hideOnClick && !d(a).is(o) && !d(a).is(s)) {
                    if (t.pagination && t.params.pagination && t.params.pagination.clickable && (t.pagination.el === a || t.pagination.el.contains(a))) return;
                    let e;
                    s ? e = s.hasClass(t.params.navigation.hiddenClass) : o && (e = o.hasClass(t.params.navigation.hiddenClass)), n(!0 === e ? "navigationShow" : "navigationHide"), s && s.toggleClass(t.params.navigation.hiddenClass), o && o.toggleClass(t.params.navigation.hiddenClass)
                }
            }));
            const h = () => {
                t.$el.addClass(t.params.navigation.navigationDisabledClass), p()
            };
            Object.assign(t.navigation, {
                enable: () => {
                    t.$el.removeClass(t.params.navigation.navigationDisabledClass), u(), r()
                },
                disable: h,
                update: r,
                init: u,
                destroy: p
            })
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: s,
                emit: n
            } = e;
            const o = "swiper-pagination";
            let a;
            i({
                pagination: {
                    el: null,
                    bulletElement: "span",
                    clickable: !1,
                    hideOnClick: !1,
                    renderBullet: null,
                    renderProgressbar: null,
                    renderFraction: null,
                    renderCustom: null,
                    progressbarOpposite: !1,
                    type: "bullets",
                    dynamicBullets: !1,
                    dynamicMainBullets: 1,
                    formatFractionCurrent: e => e,
                    formatFractionTotal: e => e,
                    bulletClass: `${o}-bullet`,
                    bulletActiveClass: `${o}-bullet-active`,
                    modifierClass: `${o}-`,
                    currentClass: `${o}-current`,
                    totalClass: `${o}-total`,
                    hiddenClass: `${o}-hidden`,
                    progressbarFillClass: `${o}-progressbar-fill`,
                    progressbarOppositeClass: `${o}-progressbar-opposite`,
                    clickableClass: `${o}-clickable`,
                    lockClass: `${o}-lock`,
                    horizontalClass: `${o}-horizontal`,
                    verticalClass: `${o}-vertical`,
                    paginationDisabledClass: `${o}-disabled`
                }
            }), t.pagination = {
                el: null,
                $el: null,
                bullets: []
            };
            let r = 0;

            function l() {
                return !t.params.pagination.el || !t.pagination.el || !t.pagination.$el || 0 === t.pagination.$el.length
            }

            function c(e, i) {
                const {
                    bulletActiveClass: s
                } = t.params.pagination;
                e[i]().addClass(`${s}-${i}`)[i]().addClass(`${s}-${i}-${i}`)
            }

            function u() {
                const e = t.rtl,
                    i = t.params.pagination;
                if (l()) return;
                const s = t.virtual && t.params.virtual.enabled ? t.virtual.slides.length : t.slides.length,
                    o = t.pagination.$el;
                let u;
                const p = t.params.loop ? Math.ceil((s - 2 * t.loopedSlides) / t.params.slidesPerGroup) : t.snapGrid.length;
                if (t.params.loop ? (u = Math.ceil((t.activeIndex - t.loopedSlides) / t.params.slidesPerGroup), u > s - 1 - 2 * t.loopedSlides && (u -= s - 2 * t.loopedSlides), u > p - 1 && (u -= p), u < 0 && "bullets" !== t.params.paginationType && (u = p + u)) : u = void 0 !== t.snapIndex ? t.snapIndex : t.activeIndex || 0, "bullets" === i.type && t.pagination.bullets && t.pagination.bullets.length > 0) {
                    const s = t.pagination.bullets;
                    let n, l, p;
                    if (i.dynamicBullets && (a = s.eq(0)[t.isHorizontal() ? "outerWidth" : "outerHeight"](!0), o.css(t.isHorizontal() ? "width" : "height", a * (i.dynamicMainBullets + 4) + "px"), i.dynamicMainBullets > 1 && void 0 !== t.previousIndex && (r += u - (t.previousIndex - t.loopedSlides || 0), r > i.dynamicMainBullets - 1 ? r = i.dynamicMainBullets - 1 : r < 0 && (r = 0)), n = Math.max(u - r, 0), l = n + (Math.min(s.length, i.dynamicMainBullets) - 1), p = (l + n) / 2), s.removeClass(["", "-next", "-next-next", "-prev", "-prev-prev", "-main"].map((e => `${i.bulletActiveClass}${e}`)).join(" ")), o.length > 1) s.each((e => {
                        const t = d(e),
                            s = t.index();
                        s === u && t.addClass(i.bulletActiveClass), i.dynamicBullets && (s >= n && s <= l && t.addClass(`${i.bulletActiveClass}-main`), s === n && c(t, "prev"), s === l && c(t, "next"))
                    }));
                    else {
                        const e = s.eq(u),
                            o = e.index();
                        if (e.addClass(i.bulletActiveClass), i.dynamicBullets) {
                            const e = s.eq(n),
                                a = s.eq(l);
                            for (let e = n; e <= l; e += 1) s.eq(e).addClass(`${i.bulletActiveClass}-main`);
                            if (t.params.loop)
                                if (o >= s.length) {
                                    for (let e = i.dynamicMainBullets; e >= 0; e -= 1) s.eq(s.length - e).addClass(`${i.bulletActiveClass}-main`);
                                    s.eq(s.length - i.dynamicMainBullets - 1).addClass(`${i.bulletActiveClass}-prev`)
                                } else c(e, "prev"), c(a, "next");
                            else c(e, "prev"), c(a, "next")
                        }
                    }
                    if (i.dynamicBullets) {
                        const n = Math.min(s.length, i.dynamicMainBullets + 4),
                            o = (a * n - a) / 2 - p * a,
                            r = e ? "right" : "left";
                        s.css(t.isHorizontal() ? r : "top", `${o}px`)
                    }
                }
                if ("fraction" === i.type && (o.find(V(i.currentClass)).text(i.formatFractionCurrent(u + 1)), o.find(V(i.totalClass)).text(i.formatFractionTotal(p))), "progressbar" === i.type) {
                    let e;
                    e = i.progressbarOpposite ? t.isHorizontal() ? "vertical" : "horizontal" : t.isHorizontal() ? "horizontal" : "vertical";
                    const s = (u + 1) / p;
                    let n = 1,
                        a = 1;
                    "horizontal" === e ? n = s : a = s, o.find(V(i.progressbarFillClass)).transform(`translate3d(0,0,0) scaleX(${n}) scaleY(${a})`).transition(t.params.speed)
                }
                "custom" === i.type && i.renderCustom ? (o.html(i.renderCustom(t, u + 1, p)), n("paginationRender", o[0])) : n("paginationUpdate", o[0]), t.params.watchOverflow && t.enabled && o[t.isLocked ? "addClass" : "removeClass"](i.lockClass)
            }

            function p() {
                const e = t.params.pagination;
                if (l()) return;
                const i = t.virtual && t.params.virtual.enabled ? t.virtual.slides.length : t.slides.length,
                    s = t.pagination.$el;
                let o = "";
                if ("bullets" === e.type) {
                    let n = t.params.loop ? Math.ceil((i - 2 * t.loopedSlides) / t.params.slidesPerGroup) : t.snapGrid.length;
                    t.params.freeMode && t.params.freeMode.enabled && !t.params.loop && n > i && (n = i);
                    for (let i = 0; i < n; i += 1) e.renderBullet ? o += e.renderBullet.call(t, i, e.bulletClass) : o += `<${e.bulletElement} class="${e.bulletClass}"></${e.bulletElement}>`;
                    s.html(o), t.pagination.bullets = s.find(V(e.bulletClass))
                }
                "fraction" === e.type && (o = e.renderFraction ? e.renderFraction.call(t, e.currentClass, e.totalClass) : `<span class="${e.currentClass}"></span> / <span class="${e.totalClass}"></span>`, s.html(o)), "progressbar" === e.type && (o = e.renderProgressbar ? e.renderProgressbar.call(t, e.progressbarFillClass) : `<span class="${e.progressbarFillClass}"></span>`, s.html(o)), "custom" !== e.type && n("paginationRender", t.pagination.$el[0])
            }

            function h() {
                t.params.pagination = U(t, t.originalParams.pagination, t.params.pagination, {
                    el: "swiper-pagination"
                });
                const e = t.params.pagination;
                if (!e.el) return;
                let i = d(e.el);
                0 !== i.length && (t.params.uniqueNavElements && "string" == typeof e.el && i.length > 1 && (i = t.$el.find(e.el), i.length > 1 && (i = i.filter((e => d(e).parents(".swiper")[0] === t.el)))), "bullets" === e.type && e.clickable && i.addClass(e.clickableClass), i.addClass(e.modifierClass + e.type), i.addClass(t.isHorizontal() ? e.horizontalClass : e.verticalClass), "bullets" === e.type && e.dynamicBullets && (i.addClass(`${e.modifierClass}${e.type}-dynamic`), r = 0, e.dynamicMainBullets < 1 && (e.dynamicMainBullets = 1)), "progressbar" === e.type && e.progressbarOpposite && i.addClass(e.progressbarOppositeClass), e.clickable && i.on("click", V(e.bulletClass), (function(e) {
                    e.preventDefault();
                    let i = d(this).index() * t.params.slidesPerGroup;
                    t.params.loop && (i += t.loopedSlides), t.slideTo(i)
                })), Object.assign(t.pagination, {
                    $el: i,
                    el: i[0]
                }), t.enabled || i.addClass(e.lockClass))
            }

            function f() {
                const e = t.params.pagination;
                if (l()) return;
                const i = t.pagination.$el;
                i.removeClass(e.hiddenClass), i.removeClass(e.modifierClass + e.type), i.removeClass(t.isHorizontal() ? e.horizontalClass : e.verticalClass), t.pagination.bullets && t.pagination.bullets.removeClass && t.pagination.bullets.removeClass(e.bulletActiveClass), e.clickable && i.off("click", V(e.bulletClass))
            }
            s("init", (() => {
                !1 === t.params.pagination.enabled ? m() : (h(), p(), u())
            })), s("activeIndexChange", (() => {
                (t.params.loop || void 0 === t.snapIndex) && u()
            })), s("snapIndexChange", (() => {
                t.params.loop || u()
            })), s("slidesLengthChange", (() => {
                t.params.loop && (p(), u())
            })), s("snapGridLengthChange", (() => {
                t.params.loop || (p(), u())
            })), s("destroy", (() => {
                f()
            })), s("enable disable", (() => {
                const {
                    $el: e
                } = t.pagination;
                e && e[t.enabled ? "removeClass" : "addClass"](t.params.pagination.lockClass)
            })), s("lock unlock", (() => {
                u()
            })), s("click", ((e, i) => {
                const s = i.target,
                    {
                        $el: o
                    } = t.pagination;
                if (t.params.pagination.el && t.params.pagination.hideOnClick && o && o.length > 0 && !d(s).hasClass(t.params.pagination.bulletClass)) {
                    if (t.navigation && (t.navigation.nextEl && s === t.navigation.nextEl || t.navigation.prevEl && s === t.navigation.prevEl)) return;
                    const e = o.hasClass(t.params.pagination.hiddenClass);
                    n(!0 === e ? "paginationShow" : "paginationHide"), o.toggleClass(t.params.pagination.hiddenClass)
                }
            }));
            const m = () => {
                t.$el.addClass(t.params.pagination.paginationDisabledClass), t.pagination.$el && t.pagination.$el.addClass(t.params.pagination.paginationDisabledClass), f()
            };
            Object.assign(t.pagination, {
                enable: () => {
                    t.$el.removeClass(t.params.pagination.paginationDisabledClass), t.pagination.$el && t.pagination.$el.removeClass(t.params.pagination.paginationDisabledClass), h(), p(), u()
                },
                disable: m,
                render: p,
                update: u,
                init: h,
                destroy: f
            })
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: n,
                emit: o
            } = e;
            const a = s();
            let r, l, c, p, h = !1,
                f = null,
                m = null;

            function g() {
                if (!t.params.scrollbar.el || !t.scrollbar.el) return;
                const {
                    scrollbar: e,
                    rtlTranslate: i,
                    progress: s
                } = t, {
                    $dragEl: n,
                    $el: o
                } = e, a = t.params.scrollbar;
                let r = l,
                    d = (c - l) * s;
                i ? (d = -d, d > 0 ? (r = l - d, d = 0) : -d + l > c && (r = c + d)) : d < 0 ? (r = l + d, d = 0) : d + l > c && (r = c - d), t.isHorizontal() ? (n.transform(`translate3d(${d}px, 0, 0)`), n[0].style.width = `${r}px`) : (n.transform(`translate3d(0px, ${d}px, 0)`), n[0].style.height = `${r}px`), a.hide && (clearTimeout(f), o[0].style.opacity = 1, f = setTimeout((() => {
                    o[0].style.opacity = 0, o.transition(400)
                }), 1e3))
            }

            function v() {
                if (!t.params.scrollbar.el || !t.scrollbar.el) return;
                const {
                    scrollbar: e
                } = t, {
                    $dragEl: i,
                    $el: s
                } = e;
                i[0].style.width = "", i[0].style.height = "", c = t.isHorizontal() ? s[0].offsetWidth : s[0].offsetHeight, p = t.size / (t.virtualSize + t.params.slidesOffsetBefore - (t.params.centeredSlides ? t.snapGrid[0] : 0)), l = "auto" === t.params.scrollbar.dragSize ? c * p : parseInt(t.params.scrollbar.dragSize, 10), t.isHorizontal() ? i[0].style.width = `${l}px` : i[0].style.height = `${l}px`, s[0].style.display = p >= 1 ? "none" : "", t.params.scrollbar.hide && (s[0].style.opacity = 0), t.params.watchOverflow && t.enabled && e.$el[t.isLocked ? "addClass" : "removeClass"](t.params.scrollbar.lockClass)
            }

            function b(e) {
                return t.isHorizontal() ? "touchstart" === e.type || "touchmove" === e.type ? e.targetTouches[0].clientX : e.clientX : "touchstart" === e.type || "touchmove" === e.type ? e.targetTouches[0].clientY : e.clientY
            }

            function y(e) {
                const {
                    scrollbar: i,
                    rtlTranslate: s
                } = t, {
                    $el: n
                } = i;
                let o;
                o = (b(e) - n.offset()[t.isHorizontal() ? "left" : "top"] - (null !== r ? r : l / 2)) / (c - l), o = Math.max(Math.min(o, 1), 0), s && (o = 1 - o);
                const a = t.minTranslate() + (t.maxTranslate() - t.minTranslate()) * o;
                t.updateProgress(a), t.setTranslate(a), t.updateActiveIndex(), t.updateSlidesClasses()
            }

            function w(e) {
                const i = t.params.scrollbar,
                    {
                        scrollbar: s,
                        $wrapperEl: n
                    } = t,
                    {
                        $el: a,
                        $dragEl: l
                    } = s;
                h = !0, r = e.target === l[0] || e.target === l ? b(e) - e.target.getBoundingClientRect()[t.isHorizontal() ? "left" : "top"] : null, e.preventDefault(), e.stopPropagation(), n.transition(100), l.transition(100), y(e), clearTimeout(m), a.transition(0), i.hide && a.css("opacity", 1), t.params.cssMode && t.$wrapperEl.css("scroll-snap-type", "none"), o("scrollbarDragStart", e)
            }

            function x(e) {
                const {
                    scrollbar: i,
                    $wrapperEl: s
                } = t, {
                    $el: n,
                    $dragEl: a
                } = i;
                h && (e.preventDefault ? e.preventDefault() : e.returnValue = !1, y(e), s.transition(0), n.transition(0), a.transition(0), o("scrollbarDragMove", e))
            }

            function T(e) {
                const i = t.params.scrollbar,
                    {
                        scrollbar: s,
                        $wrapperEl: n
                    } = t,
                    {
                        $el: a
                    } = s;
                h && (h = !1, t.params.cssMode && (t.$wrapperEl.css("scroll-snap-type", ""), n.transition("")), i.hide && (clearTimeout(m), m = u((() => {
                    a.css("opacity", 0), a.transition(400)
                }), 1e3)), o("scrollbarDragEnd", e), i.snapOnRelease && t.slideToClosest())
            }

            function S(e) {
                const {
                    scrollbar: i,
                    touchEventsTouch: s,
                    touchEventsDesktop: n,
                    params: o,
                    support: r
                } = t, l = i.$el;
                if (!l) return;
                const d = l[0],
                    c = !(!r.passiveListener || !o.passiveListeners) && {
                        passive: !1,
                        capture: !1
                    },
                    u = !(!r.passiveListener || !o.passiveListeners) && {
                        passive: !0,
                        capture: !1
                    };
                if (!d) return;
                const p = "on" === e ? "addEventListener" : "removeEventListener";
                r.touch ? (d[p](s.start, w, c), d[p](s.move, x, c), d[p](s.end, T, u)) : (d[p](n.start, w, c), a[p](n.move, x, c), a[p](n.end, T, u))
            }

            function C() {
                const {
                    scrollbar: e,
                    $el: i
                } = t;
                t.params.scrollbar = U(t, t.originalParams.scrollbar, t.params.scrollbar, {
                    el: "swiper-scrollbar"
                });
                const s = t.params.scrollbar;
                if (!s.el) return;
                let n = d(s.el);
                t.params.uniqueNavElements && "string" == typeof s.el && n.length > 1 && 1 === i.find(s.el).length && (n = i.find(s.el)), n.addClass(t.isHorizontal() ? s.horizontalClass : s.verticalClass);
                let o = n.find(`.${t.params.scrollbar.dragClass}`);
                0 === o.length && (o = d(`<div class="${t.params.scrollbar.dragClass}"></div>`), n.append(o)), Object.assign(e, {
                    $el: n,
                    el: n[0],
                    $dragEl: o,
                    dragEl: o[0]
                }), s.draggable && t.params.scrollbar.el && t.scrollbar.el && S("on"), n && n[t.enabled ? "removeClass" : "addClass"](t.params.scrollbar.lockClass)
            }

            function E() {
                const e = t.params.scrollbar,
                    i = t.scrollbar.$el;
                i && i.removeClass(t.isHorizontal() ? e.horizontalClass : e.verticalClass), t.params.scrollbar.el && t.scrollbar.el && S("off")
            }
            i({
                scrollbar: {
                    el: null,
                    dragSize: "auto",
                    hide: !1,
                    draggable: !1,
                    snapOnRelease: !0,
                    lockClass: "swiper-scrollbar-lock",
                    dragClass: "swiper-scrollbar-drag",
                    scrollbarDisabledClass: "swiper-scrollbar-disabled",
                    horizontalClass: "swiper-scrollbar-horizontal",
                    verticalClass: "swiper-scrollbar-vertical"
                }
            }), t.scrollbar = {
                el: null,
                dragEl: null,
                $el: null,
                $dragEl: null
            }, n("init", (() => {
                !1 === t.params.scrollbar.enabled ? M() : (C(), v(), g())
            })), n("update resize observerUpdate lock unlock", (() => {
                v()
            })), n("setTranslate", (() => {
                g()
            })), n("setTransition", ((e, i) => {
                ! function(e) {
                    t.params.scrollbar.el && t.scrollbar.el && t.scrollbar.$dragEl.transition(e)
                }(i)
            })), n("enable disable", (() => {
                const {
                    $el: e
                } = t.scrollbar;
                e && e[t.enabled ? "removeClass" : "addClass"](t.params.scrollbar.lockClass)
            })), n("destroy", (() => {
                E()
            }));
            const M = () => {
                t.$el.addClass(t.params.scrollbar.scrollbarDisabledClass), t.scrollbar.$el && t.scrollbar.$el.addClass(t.params.scrollbar.scrollbarDisabledClass), E()
            };
            Object.assign(t.scrollbar, {
                enable: () => {
                    t.$el.removeClass(t.params.scrollbar.scrollbarDisabledClass), t.scrollbar.$el && t.scrollbar.$el.removeClass(t.params.scrollbar.scrollbarDisabledClass), C(), v(), g()
                },
                disable: M,
                updateSize: v,
                setTranslate: g,
                init: C,
                destroy: E
            })
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: s
            } = e;
            i({
                parallax: {
                    enabled: !1
                }
            });
            const n = (e, i) => {
                    const {
                        rtl: s
                    } = t, n = d(e), o = s ? -1 : 1, a = n.attr("data-swiper-parallax") || "0";
                    let r = n.attr("data-swiper-parallax-x"),
                        l = n.attr("data-swiper-parallax-y");
                    const c = n.attr("data-swiper-parallax-scale"),
                        u = n.attr("data-swiper-parallax-opacity");
                    if (r || l ? (r = r || "0", l = l || "0") : t.isHorizontal() ? (r = a, l = "0") : (l = a, r = "0"), r = r.indexOf("%") >= 0 ? parseInt(r, 10) * i * o + "%" : r * i * o + "px", l = l.indexOf("%") >= 0 ? parseInt(l, 10) * i + "%" : l * i + "px", null != u) {
                        const e = u - (u - 1) * (1 - Math.abs(i));
                        n[0].style.opacity = e
                    }
                    if (null == c) n.transform(`translate3d(${r}, ${l}, 0px)`);
                    else {
                        const e = c - (c - 1) * (1 - Math.abs(i));
                        n.transform(`translate3d(${r}, ${l}, 0px) scale(${e})`)
                    }
                },
                o = () => {
                    const {
                        $el: e,
                        slides: i,
                        progress: s,
                        snapGrid: o
                    } = t;
                    e.children("[data-swiper-parallax], [data-swiper-parallax-x], [data-swiper-parallax-y], [data-swiper-parallax-opacity], [data-swiper-parallax-scale]").each((e => {
                        n(e, s)
                    })), i.each(((e, i) => {
                        let a = e.progress;
                        t.params.slidesPerGroup > 1 && "auto" !== t.params.slidesPerView && (a += Math.ceil(i / 2) - s * (o.length - 1)), a = Math.min(Math.max(a, -1), 1), d(e).find("[data-swiper-parallax], [data-swiper-parallax-x], [data-swiper-parallax-y], [data-swiper-parallax-opacity], [data-swiper-parallax-scale]").each((e => {
                            n(e, a)
                        }))
                    }))
                };
            s("beforeInit", (() => {
                t.params.parallax.enabled && (t.params.watchSlidesProgress = !0, t.originalParams.watchSlidesProgress = !0)
            })), s("init", (() => {
                t.params.parallax.enabled && o()
            })), s("setTranslate", (() => {
                t.params.parallax.enabled && o()
            })), s("setTransition", ((e, i) => {
                t.params.parallax.enabled && function(e) {
                    void 0 === e && (e = t.params.speed);
                    const {
                        $el: i
                    } = t;
                    i.find("[data-swiper-parallax], [data-swiper-parallax-x], [data-swiper-parallax-y], [data-swiper-parallax-opacity], [data-swiper-parallax-scale]").each((t => {
                        const i = d(t);
                        let s = parseInt(i.attr("data-swiper-parallax-duration"), 10) || e;
                        0 === e && (s = 0), i.transition(s)
                    }))
                }(i)
            }))
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: s,
                emit: n
            } = e;
            const a = o();
            i({
                zoom: {
                    enabled: !1,
                    maxRatio: 3,
                    minRatio: 1,
                    toggle: !0,
                    containerClass: "swiper-zoom-container",
                    zoomedSlideClass: "swiper-slide-zoomed"
                }
            }), t.zoom = {
                enabled: !1
            };
            let r, l, c, u = 1,
                p = !1;
            const f = {
                    $slideEl: void 0,
                    slideWidth: void 0,
                    slideHeight: void 0,
                    $imageEl: void 0,
                    $imageWrapEl: void 0,
                    maxRatio: 3
                },
                m = {
                    isTouched: void 0,
                    isMoved: void 0,
                    currentX: void 0,
                    currentY: void 0,
                    minX: void 0,
                    minY: void 0,
                    maxX: void 0,
                    maxY: void 0,
                    width: void 0,
                    height: void 0,
                    startX: void 0,
                    startY: void 0,
                    touchesStart: {},
                    touchesCurrent: {}
                },
                g = {
                    x: void 0,
                    y: void 0,
                    prevPositionX: void 0,
                    prevPositionY: void 0,
                    prevTime: void 0
                };
            let v = 1;

            function b(e) {
                if (e.targetTouches.length < 2) return 1;
                const t = e.targetTouches[0].pageX,
                    i = e.targetTouches[0].pageY,
                    s = e.targetTouches[1].pageX,
                    n = e.targetTouches[1].pageY;
                return Math.sqrt((s - t) ** 2 + (n - i) ** 2)
            }

            function y(e) {
                const i = t.support,
                    s = t.params.zoom;
                if (l = !1, c = !1, !i.gestures) {
                    if ("touchstart" !== e.type || "touchstart" === e.type && e.targetTouches.length < 2) return;
                    l = !0, f.scaleStart = b(e)
                }
                f.$slideEl && f.$slideEl.length || (f.$slideEl = d(e.target).closest(`.${t.params.slideClass}`), 0 === f.$slideEl.length && (f.$slideEl = t.slides.eq(t.activeIndex)), f.$imageEl = f.$slideEl.find(`.${s.containerClass}`).eq(0).find("picture, img, svg, canvas, .swiper-zoom-target").eq(0), f.$imageWrapEl = f.$imageEl.parent(`.${s.containerClass}`), f.maxRatio = f.$imageWrapEl.attr("data-swiper-zoom") || s.maxRatio, 0 !== f.$imageWrapEl.length) ? (f.$imageEl && f.$imageEl.transition(0), p = !0) : f.$imageEl = void 0
            }

            function w(e) {
                const i = t.support,
                    s = t.params.zoom,
                    n = t.zoom;
                if (!i.gestures) {
                    if ("touchmove" !== e.type || "touchmove" === e.type && e.targetTouches.length < 2) return;
                    c = !0, f.scaleMove = b(e)
                }
                f.$imageEl && 0 !== f.$imageEl.length ? (i.gestures ? n.scale = e.scale * u : n.scale = f.scaleMove / f.scaleStart * u, n.scale > f.maxRatio && (n.scale = f.maxRatio - 1 + (n.scale - f.maxRatio + 1) ** .5), n.scale < s.minRatio && (n.scale = s.minRatio + 1 - (s.minRatio - n.scale + 1) ** .5), f.$imageEl.transform(`translate3d(0,0,0) scale(${n.scale})`)) : "gesturechange" === e.type && y(e)
            }

            function x(e) {
                const i = t.device,
                    s = t.support,
                    n = t.params.zoom,
                    o = t.zoom;
                if (!s.gestures) {
                    if (!l || !c) return;
                    if ("touchend" !== e.type || "touchend" === e.type && e.changedTouches.length < 2 && !i.android) return;
                    l = !1, c = !1
                }
                f.$imageEl && 0 !== f.$imageEl.length && (o.scale = Math.max(Math.min(o.scale, f.maxRatio), n.minRatio), f.$imageEl.transition(t.params.speed).transform(`translate3d(0,0,0) scale(${o.scale})`), u = o.scale, p = !1, 1 === o.scale && (f.$slideEl = void 0))
            }

            function T(e) {
                const i = t.zoom;
                if (!f.$imageEl || 0 === f.$imageEl.length) return;
                if (t.allowClick = !1, !m.isTouched || !f.$slideEl) return;
                m.isMoved || (m.width = f.$imageEl[0].offsetWidth, m.height = f.$imageEl[0].offsetHeight, m.startX = h(f.$imageWrapEl[0], "x") || 0, m.startY = h(f.$imageWrapEl[0], "y") || 0, f.slideWidth = f.$slideEl[0].offsetWidth, f.slideHeight = f.$slideEl[0].offsetHeight, f.$imageWrapEl.transition(0));
                const s = m.width * i.scale,
                    n = m.height * i.scale;
                if (!(s < f.slideWidth && n < f.slideHeight)) {
                    if (m.minX = Math.min(f.slideWidth / 2 - s / 2, 0), m.maxX = -m.minX, m.minY = Math.min(f.slideHeight / 2 - n / 2, 0), m.maxY = -m.minY, m.touchesCurrent.x = "touchmove" === e.type ? e.targetTouches[0].pageX : e.pageX, m.touchesCurrent.y = "touchmove" === e.type ? e.targetTouches[0].pageY : e.pageY, !m.isMoved && !p) {
                        if (t.isHorizontal() && (Math.floor(m.minX) === Math.floor(m.startX) && m.touchesCurrent.x < m.touchesStart.x || Math.floor(m.maxX) === Math.floor(m.startX) && m.touchesCurrent.x > m.touchesStart.x)) return void(m.isTouched = !1);
                        if (!t.isHorizontal() && (Math.floor(m.minY) === Math.floor(m.startY) && m.touchesCurrent.y < m.touchesStart.y || Math.floor(m.maxY) === Math.floor(m.startY) && m.touchesCurrent.y > m.touchesStart.y)) return void(m.isTouched = !1)
                    }
                    e.cancelable && e.preventDefault(), e.stopPropagation(), m.isMoved = !0, m.currentX = m.touchesCurrent.x - m.touchesStart.x + m.startX, m.currentY = m.touchesCurrent.y - m.touchesStart.y + m.startY, m.currentX < m.minX && (m.currentX = m.minX + 1 - (m.minX - m.currentX + 1) ** .8), m.currentX > m.maxX && (m.currentX = m.maxX - 1 + (m.currentX - m.maxX + 1) ** .8), m.currentY < m.minY && (m.currentY = m.minY + 1 - (m.minY - m.currentY + 1) ** .8), m.currentY > m.maxY && (m.currentY = m.maxY - 1 + (m.currentY - m.maxY + 1) ** .8), g.prevPositionX || (g.prevPositionX = m.touchesCurrent.x), g.prevPositionY || (g.prevPositionY = m.touchesCurrent.y), g.prevTime || (g.prevTime = Date.now()), g.x = (m.touchesCurrent.x - g.prevPositionX) / (Date.now() - g.prevTime) / 2, g.y = (m.touchesCurrent.y - g.prevPositionY) / (Date.now() - g.prevTime) / 2, Math.abs(m.touchesCurrent.x - g.prevPositionX) < 2 && (g.x = 0), Math.abs(m.touchesCurrent.y - g.prevPositionY) < 2 && (g.y = 0), g.prevPositionX = m.touchesCurrent.x, g.prevPositionY = m.touchesCurrent.y, g.prevTime = Date.now(), f.$imageWrapEl.transform(`translate3d(${m.currentX}px, ${m.currentY}px,0)`)
                }
            }

            function S() {
                const e = t.zoom;
                f.$slideEl && t.previousIndex !== t.activeIndex && (f.$imageEl && f.$imageEl.transform("translate3d(0,0,0) scale(1)"), f.$imageWrapEl && f.$imageWrapEl.transform("translate3d(0,0,0)"), e.scale = 1, u = 1, f.$slideEl = void 0, f.$imageEl = void 0, f.$imageWrapEl = void 0)
            }

            function C(e) {
                const i = t.zoom,
                    s = t.params.zoom;
                if (f.$slideEl || (e && e.target && (f.$slideEl = d(e.target).closest(`.${t.params.slideClass}`)), f.$slideEl || (t.params.virtual && t.params.virtual.enabled && t.virtual ? f.$slideEl = t.$wrapperEl.children(`.${t.params.slideActiveClass}`) : f.$slideEl = t.slides.eq(t.activeIndex)), f.$imageEl = f.$slideEl.find(`.${s.containerClass}`).eq(0).find("picture, img, svg, canvas, .swiper-zoom-target").eq(0), f.$imageWrapEl = f.$imageEl.parent(`.${s.containerClass}`)), !f.$imageEl || 0 === f.$imageEl.length || !f.$imageWrapEl || 0 === f.$imageWrapEl.length) return;
                let n, o, r, l, c, p, h, g, v, b, y, w, x, T, S, C, E, M;
                t.params.cssMode && (t.wrapperEl.style.overflow = "hidden", t.wrapperEl.style.touchAction = "none"), f.$slideEl.addClass(`${s.zoomedSlideClass}`), void 0 === m.touchesStart.x && e ? (n = "touchend" === e.type ? e.changedTouches[0].pageX : e.pageX, o = "touchend" === e.type ? e.changedTouches[0].pageY : e.pageY) : (n = m.touchesStart.x, o = m.touchesStart.y), i.scale = f.$imageWrapEl.attr("data-swiper-zoom") || s.maxRatio, u = f.$imageWrapEl.attr("data-swiper-zoom") || s.maxRatio, e ? (E = f.$slideEl[0].offsetWidth, M = f.$slideEl[0].offsetHeight, r = f.$slideEl.offset().left + a.scrollX, l = f.$slideEl.offset().top + a.scrollY, c = r + E / 2 - n, p = l + M / 2 - o, v = f.$imageEl[0].offsetWidth, b = f.$imageEl[0].offsetHeight, y = v * i.scale, w = b * i.scale, x = Math.min(E / 2 - y / 2, 0), T = Math.min(M / 2 - w / 2, 0), S = -x, C = -T, h = c * i.scale, g = p * i.scale, h < x && (h = x), h > S && (h = S), g < T && (g = T), g > C && (g = C)) : (h = 0, g = 0), f.$imageWrapEl.transition(300).transform(`translate3d(${h}px, ${g}px,0)`), f.$imageEl.transition(300).transform(`translate3d(0,0,0) scale(${i.scale})`)
            }

            function E() {
                const e = t.zoom,
                    i = t.params.zoom;
                f.$slideEl || (t.params.virtual && t.params.virtual.enabled && t.virtual ? f.$slideEl = t.$wrapperEl.children(`.${t.params.slideActiveClass}`) : f.$slideEl = t.slides.eq(t.activeIndex), f.$imageEl = f.$slideEl.find(`.${i.containerClass}`).eq(0).find("picture, img, svg, canvas, .swiper-zoom-target").eq(0), f.$imageWrapEl = f.$imageEl.parent(`.${i.containerClass}`)), f.$imageEl && 0 !== f.$imageEl.length && f.$imageWrapEl && 0 !== f.$imageWrapEl.length && (t.params.cssMode && (t.wrapperEl.style.overflow = "", t.wrapperEl.style.touchAction = ""), e.scale = 1, u = 1, f.$imageWrapEl.transition(300).transform("translate3d(0,0,0)"), f.$imageEl.transition(300).transform("translate3d(0,0,0) scale(1)"), f.$slideEl.removeClass(`${i.zoomedSlideClass}`), f.$slideEl = void 0)
            }

            function M(e) {
                const i = t.zoom;
                i.scale && 1 !== i.scale ? E() : C(e)
            }

            function k() {
                const e = t.support;
                return {
                    passiveListener: !("touchstart" !== t.touchEvents.start || !e.passiveListener || !t.params.passiveListeners) && {
                        passive: !0,
                        capture: !1
                    },
                    activeListenerWithCapture: !e.passiveListener || {
                        passive: !1,
                        capture: !0
                    }
                }
            }

            function $() {
                return `.${t.params.slideClass}`
            }

            function P(e) {
                const {
                    passiveListener: i
                } = k(), s = $();
                t.$wrapperEl[e]("gesturestart", s, y, i), t.$wrapperEl[e]("gesturechange", s, w, i), t.$wrapperEl[e]("gestureend", s, x, i)
            }

            function A() {
                r || (r = !0, P("on"))
            }

            function O() {
                r && (r = !1, P("off"))
            }

            function L() {
                const e = t.zoom;
                if (e.enabled) return;
                e.enabled = !0;
                const i = t.support,
                    {
                        passiveListener: s,
                        activeListenerWithCapture: n
                    } = k(),
                    o = $();
                i.gestures ? (t.$wrapperEl.on(t.touchEvents.start, A, s), t.$wrapperEl.on(t.touchEvents.end, O, s)) : "touchstart" === t.touchEvents.start && (t.$wrapperEl.on(t.touchEvents.start, o, y, s), t.$wrapperEl.on(t.touchEvents.move, o, w, n), t.$wrapperEl.on(t.touchEvents.end, o, x, s), t.touchEvents.cancel && t.$wrapperEl.on(t.touchEvents.cancel, o, x, s)), t.$wrapperEl.on(t.touchEvents.move, `.${t.params.zoom.containerClass}`, T, n)
            }

            function z() {
                const e = t.zoom;
                if (!e.enabled) return;
                const i = t.support;
                e.enabled = !1;
                const {
                    passiveListener: s,
                    activeListenerWithCapture: n
                } = k(), o = $();
                i.gestures ? (t.$wrapperEl.off(t.touchEvents.start, A, s), t.$wrapperEl.off(t.touchEvents.end, O, s)) : "touchstart" === t.touchEvents.start && (t.$wrapperEl.off(t.touchEvents.start, o, y, s), t.$wrapperEl.off(t.touchEvents.move, o, w, n), t.$wrapperEl.off(t.touchEvents.end, o, x, s), t.touchEvents.cancel && t.$wrapperEl.off(t.touchEvents.cancel, o, x, s)), t.$wrapperEl.off(t.touchEvents.move, `.${t.params.zoom.containerClass}`, T, n)
            }
            Object.defineProperty(t.zoom, "scale", {
                get: () => v,
                set(e) {
                    if (v !== e) {
                        const t = f.$imageEl ? f.$imageEl[0] : void 0,
                            i = f.$slideEl ? f.$slideEl[0] : void 0;
                        n("zoomChange", e, t, i)
                    }
                    v = e
                }
            }), s("init", (() => {
                t.params.zoom.enabled && L()
            })), s("destroy", (() => {
                z()
            })), s("touchStart", ((e, i) => {
                t.zoom.enabled && function(e) {
                    const i = t.device;
                    f.$imageEl && 0 !== f.$imageEl.length && (m.isTouched || (i.android && e.cancelable && e.preventDefault(), m.isTouched = !0, m.touchesStart.x = "touchstart" === e.type ? e.targetTouches[0].pageX : e.pageX, m.touchesStart.y = "touchstart" === e.type ? e.targetTouches[0].pageY : e.pageY))
                }(i)
            })), s("touchEnd", ((e, i) => {
                t.zoom.enabled && function() {
                    const e = t.zoom;
                    if (!f.$imageEl || 0 === f.$imageEl.length) return;
                    if (!m.isTouched || !m.isMoved) return m.isTouched = !1, void(m.isMoved = !1);
                    m.isTouched = !1, m.isMoved = !1;
                    let i = 300,
                        s = 300;
                    const n = g.x * i,
                        o = m.currentX + n,
                        a = g.y * s,
                        r = m.currentY + a;
                    0 !== g.x && (i = Math.abs((o - m.currentX) / g.x)), 0 !== g.y && (s = Math.abs((r - m.currentY) / g.y));
                    const l = Math.max(i, s);
                    m.currentX = o, m.currentY = r;
                    const d = m.width * e.scale,
                        c = m.height * e.scale;
                    m.minX = Math.min(f.slideWidth / 2 - d / 2, 0), m.maxX = -m.minX, m.minY = Math.min(f.slideHeight / 2 - c / 2, 0), m.maxY = -m.minY, m.currentX = Math.max(Math.min(m.currentX, m.maxX), m.minX), m.currentY = Math.max(Math.min(m.currentY, m.maxY), m.minY), f.$imageWrapEl.transition(l).transform(`translate3d(${m.currentX}px, ${m.currentY}px,0)`)
                }()
            })), s("doubleTap", ((e, i) => {
                !t.animating && t.params.zoom.enabled && t.zoom.enabled && t.params.zoom.toggle && M(i)
            })), s("transitionEnd", (() => {
                t.zoom.enabled && t.params.zoom.enabled && S()
            })), s("slideChange", (() => {
                t.zoom.enabled && t.params.zoom.enabled && t.params.cssMode && S()
            })), Object.assign(t.zoom, {
                enable: L,
                disable: z,
                in: C,
                out: E,
                toggle: M
            })
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: s,
                emit: n
            } = e;
            i({
                lazy: {
                    checkInView: !1,
                    enabled: !1,
                    loadPrevNext: !1,
                    loadPrevNextAmount: 1,
                    loadOnTransitionStart: !1,
                    scrollingElement: "",
                    elementClass: "swiper-lazy",
                    loadingClass: "swiper-lazy-loading",
                    loadedClass: "swiper-lazy-loaded",
                    preloaderClass: "swiper-lazy-preloader"
                }
            }), t.lazy = {};
            let a = !1,
                r = !1;

            function l(e, i) {
                void 0 === i && (i = !0);
                const s = t.params.lazy;
                if (void 0 === e) return;
                if (0 === t.slides.length) return;
                const o = t.virtual && t.params.virtual.enabled ? t.$wrapperEl.children(`.${t.params.slideClass}[data-swiper-slide-index="${e}"]`) : t.slides.eq(e),
                    a = o.find(`.${s.elementClass}:not(.${s.loadedClass}):not(.${s.loadingClass})`);
                !o.hasClass(s.elementClass) || o.hasClass(s.loadedClass) || o.hasClass(s.loadingClass) || a.push(o[0]), 0 !== a.length && a.each((e => {
                    const a = d(e);
                    a.addClass(s.loadingClass);
                    const r = a.attr("data-background"),
                        c = a.attr("data-src"),
                        u = a.attr("data-srcset"),
                        p = a.attr("data-sizes"),
                        h = a.parent("picture");
                    t.loadImage(a[0], c || r, u, p, !1, (() => {
                        if (null != t && t && (!t || t.params) && !t.destroyed) {
                            if (r ? (a.css("background-image", `url("${r}")`), a.removeAttr("data-background")) : (u && (a.attr("srcset", u), a.removeAttr("data-srcset")), p && (a.attr("sizes", p), a.removeAttr("data-sizes")), h.length && h.children("source").each((e => {
                                    const t = d(e);
                                    t.attr("data-srcset") && (t.attr("srcset", t.attr("data-srcset")), t.removeAttr("data-srcset"))
                                })), c && (a.attr("src", c), a.removeAttr("data-src"))), a.addClass(s.loadedClass).removeClass(s.loadingClass), o.find(`.${s.preloaderClass}`).remove(), t.params.loop && i) {
                                const e = o.attr("data-swiper-slide-index");
                                o.hasClass(t.params.slideDuplicateClass) ? l(t.$wrapperEl.children(`[data-swiper-slide-index="${e}"]:not(.${t.params.slideDuplicateClass})`).index(), !1) : l(t.$wrapperEl.children(`.${t.params.slideDuplicateClass}[data-swiper-slide-index="${e}"]`).index(), !1)
                            }
                            n("lazyImageReady", o[0], a[0]), t.params.autoHeight && t.updateAutoHeight()
                        }
                    })), n("lazyImageLoad", o[0], a[0])
                }))
            }

            function c() {
                const {
                    $wrapperEl: e,
                    params: i,
                    slides: s,
                    activeIndex: n
                } = t, o = t.virtual && i.virtual.enabled, a = i.lazy;
                let c = i.slidesPerView;

                function u(t) {
                    if (o) {
                        if (e.children(`.${i.slideClass}[data-swiper-slide-index="${t}"]`).length) return !0
                    } else if (s[t]) return !0;
                    return !1
                }

                function p(e) {
                    return o ? d(e).attr("data-swiper-slide-index") : d(e).index()
                }
                if ("auto" === c && (c = 0), r || (r = !0), t.params.watchSlidesProgress) e.children(`.${i.slideVisibleClass}`).each((e => {
                    l(o ? d(e).attr("data-swiper-slide-index") : d(e).index())
                }));
                else if (c > 1)
                    for (let e = n; e < n + c; e += 1) u(e) && l(e);
                else l(n);
                if (a.loadPrevNext)
                    if (c > 1 || a.loadPrevNextAmount && a.loadPrevNextAmount > 1) {
                        const e = a.loadPrevNextAmount,
                            t = Math.ceil(c),
                            i = Math.min(n + t + Math.max(e, t), s.length),
                            o = Math.max(n - Math.max(t, e), 0);
                        for (let e = n + t; e < i; e += 1) u(e) && l(e);
                        for (let e = o; e < n; e += 1) u(e) && l(e)
                    } else {
                        const t = e.children(`.${i.slideNextClass}`);
                        t.length > 0 && l(p(t));
                        const s = e.children(`.${i.slidePrevClass}`);
                        s.length > 0 && l(p(s))
                    }
            }

            function u() {
                const e = o();
                if (!t || t.destroyed) return;
                const i = t.params.lazy.scrollingElement ? d(t.params.lazy.scrollingElement) : d(e),
                    s = i[0] === e,
                    n = s ? e.innerWidth : i[0].offsetWidth,
                    r = s ? e.innerHeight : i[0].offsetHeight,
                    l = t.$el.offset(),
                    {
                        rtlTranslate: p
                    } = t;
                let h = !1;
                p && (l.left -= t.$el[0].scrollLeft);
                const f = [
                    [l.left, l.top],
                    [l.left + t.width, l.top],
                    [l.left, l.top + t.height],
                    [l.left + t.width, l.top + t.height]
                ];
                for (let e = 0; e < f.length; e += 1) {
                    const t = f[e];
                    if (t[0] >= 0 && t[0] <= n && t[1] >= 0 && t[1] <= r) {
                        if (0 === t[0] && 0 === t[1]) continue;
                        h = !0
                    }
                }
                const m = !("touchstart" !== t.touchEvents.start || !t.support.passiveListener || !t.params.passiveListeners) && {
                    passive: !0,
                    capture: !1
                };
                h ? (c(), i.off("scroll", u, m)) : a || (a = !0, i.on("scroll", u, m))
            }
            s("beforeInit", (() => {
                t.params.lazy.enabled && t.params.preloadImages && (t.params.preloadImages = !1)
            })), s("init", (() => {
                t.params.lazy.enabled && (t.params.lazy.checkInView ? u() : c())
            })), s("scroll", (() => {
                t.params.freeMode && t.params.freeMode.enabled && !t.params.freeMode.sticky && c()
            })), s("scrollbarDragMove resize _freeModeNoMomentumRelease", (() => {
                t.params.lazy.enabled && (t.params.lazy.checkInView ? u() : c())
            })), s("transitionStart", (() => {
                t.params.lazy.enabled && (t.params.lazy.loadOnTransitionStart || !t.params.lazy.loadOnTransitionStart && !r) && (t.params.lazy.checkInView ? u() : c())
            })), s("transitionEnd", (() => {
                t.params.lazy.enabled && !t.params.lazy.loadOnTransitionStart && (t.params.lazy.checkInView ? u() : c())
            })), s("slideChange", (() => {
                const {
                    lazy: e,
                    cssMode: i,
                    watchSlidesProgress: s,
                    touchReleaseOnEdges: n,
                    resistanceRatio: o
                } = t.params;
                e.enabled && (i || s && (n || 0 === o)) && c()
            })), s("destroy", (() => {
                t.$el && t.$el.find(`.${t.params.lazy.loadingClass}`).removeClass(t.params.lazy.loadingClass)
            })), Object.assign(t.lazy, {
                load: c,
                loadInSlide: l
            })
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: s
            } = e;

            function n(e, t) {
                const i = function() {
                    let e, t, i;
                    return (s, n) => {
                        for (t = -1, e = s.length; e - t > 1;) i = e + t >> 1, s[i] <= n ? t = i : e = i;
                        return e
                    }
                }();
                let s, n;
                return this.x = e, this.y = t, this.lastIndex = e.length - 1, this.interpolate = function(e) {
                    return e ? (n = i(this.x, e), s = n - 1, (e - this.x[s]) * (this.y[n] - this.y[s]) / (this.x[n] - this.x[s]) + this.y[s]) : 0
                }, this
            }

            function o() {
                t.controller.control && t.controller.spline && (t.controller.spline = void 0, delete t.controller.spline)
            }
            i({
                controller: {
                    control: void 0,
                    inverse: !1,
                    by: "slide"
                }
            }), t.controller = {
                control: void 0
            }, s("beforeInit", (() => {
                t.controller.control = t.params.controller.control
            })), s("update", (() => {
                o()
            })), s("resize", (() => {
                o()
            })), s("observerUpdate", (() => {
                o()
            })), s("setTranslate", ((e, i, s) => {
                t.controller.control && t.controller.setTranslate(i, s)
            })), s("setTransition", ((e, i, s) => {
                t.controller.control && t.controller.setTransition(i, s)
            })), Object.assign(t.controller, {
                setTranslate: function(e, i) {
                    const s = t.controller.control;
                    let o, a;
                    const r = t.constructor;

                    function l(e) {
                        const i = t.rtlTranslate ? -t.translate : t.translate;
                        "slide" === t.params.controller.by && (function(e) {
                            t.controller.spline || (t.controller.spline = t.params.loop ? new n(t.slidesGrid, e.slidesGrid) : new n(t.snapGrid, e.snapGrid))
                        }(e), a = -t.controller.spline.interpolate(-i)), a && "container" !== t.params.controller.by || (o = (e.maxTranslate() - e.minTranslate()) / (t.maxTranslate() - t.minTranslate()), a = (i - t.minTranslate()) * o + e.minTranslate()), t.params.controller.inverse && (a = e.maxTranslate() - a), e.updateProgress(a), e.setTranslate(a, t), e.updateActiveIndex(), e.updateSlidesClasses()
                    }
                    if (Array.isArray(s))
                        for (let e = 0; e < s.length; e += 1) s[e] !== i && s[e] instanceof r && l(s[e]);
                    else s instanceof r && i !== s && l(s)
                },
                setTransition: function(e, i) {
                    const s = t.constructor,
                        n = t.controller.control;
                    let o;

                    function a(i) {
                        i.setTransition(e, t), 0 !== e && (i.transitionStart(), i.params.autoHeight && u((() => {
                            i.updateAutoHeight()
                        })), i.$wrapperEl.transitionEnd((() => {
                            n && (i.params.loop && "slide" === t.params.controller.by && i.loopFix(), i.transitionEnd())
                        })))
                    }
                    if (Array.isArray(n))
                        for (o = 0; o < n.length; o += 1) n[o] !== i && n[o] instanceof s && a(n[o]);
                    else n instanceof s && i !== n && a(n)
                }
            })
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: s
            } = e;
            i({
                a11y: {
                    enabled: !0,
                    notificationClass: "swiper-notification",
                    prevSlideMessage: "Previous slide",
                    nextSlideMessage: "Next slide",
                    firstSlideMessage: "This is the first slide",
                    lastSlideMessage: "This is the last slide",
                    paginationBulletMessage: "Go to slide {{index}}",
                    slideLabelMessage: "{{index}} / {{slidesLength}}",
                    containerMessage: null,
                    containerRoleDescriptionMessage: null,
                    itemRoleDescriptionMessage: null,
                    slideRole: "group",
                    id: null
                }
            }), t.a11y = {
                clicked: !1
            };
            let n = null;

            function o(e) {
                const t = n;
                0 !== t.length && (t.html(""), t.html(e))
            }

            function a(e) {
                e.attr("tabIndex", "0")
            }

            function r(e) {
                e.attr("tabIndex", "-1")
            }

            function l(e, t) {
                e.attr("role", t)
            }

            function c(e, t) {
                e.attr("aria-roledescription", t)
            }

            function u(e, t) {
                e.attr("aria-label", t)
            }

            function p(e) {
                e.attr("aria-disabled", !0)
            }

            function h(e) {
                e.attr("aria-disabled", !1)
            }

            function f(e) {
                if (13 !== e.keyCode && 32 !== e.keyCode) return;
                const i = t.params.a11y,
                    s = d(e.target);
                t.navigation && t.navigation.$nextEl && s.is(t.navigation.$nextEl) && (t.isEnd && !t.params.loop || t.slideNext(), t.isEnd ? o(i.lastSlideMessage) : o(i.nextSlideMessage)), t.navigation && t.navigation.$prevEl && s.is(t.navigation.$prevEl) && (t.isBeginning && !t.params.loop || t.slidePrev(), t.isBeginning ? o(i.firstSlideMessage) : o(i.prevSlideMessage)), t.pagination && s.is(V(t.params.pagination.bulletClass)) && s[0].click()
            }

            function m() {
                return t.pagination && t.pagination.bullets && t.pagination.bullets.length
            }

            function g() {
                return m() && t.params.pagination.clickable
            }
            const v = (e, t, i) => {
                    a(e), "BUTTON" !== e[0].tagName && (l(e, "button"), e.on("keydown", f)), u(e, i),
                        function(e, t) {
                            e.attr("aria-controls", t)
                        }(e, t)
                },
                b = () => {
                    t.a11y.clicked = !0
                },
                y = () => {
                    requestAnimationFrame((() => {
                        requestAnimationFrame((() => {
                            t.destroyed || (t.a11y.clicked = !1)
                        }))
                    }))
                },
                w = e => {
                    if (t.a11y.clicked) return;
                    const i = e.target.closest(`.${t.params.slideClass}`);
                    if (!i || !t.slides.includes(i)) return;
                    const s = t.slides.indexOf(i) === t.activeIndex,
                        n = t.params.watchSlidesProgress && t.visibleSlides && t.visibleSlides.includes(i);
                    s || n || e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents || (t.isHorizontal() ? t.el.scrollLeft = 0 : t.el.scrollTop = 0, t.slideTo(t.slides.indexOf(i), 0))
                },
                x = () => {
                    const e = t.params.a11y;
                    e.itemRoleDescriptionMessage && c(d(t.slides), e.itemRoleDescriptionMessage), e.slideRole && l(d(t.slides), e.slideRole);
                    const i = t.params.loop ? t.slides.filter((e => !e.classList.contains(t.params.slideDuplicateClass))).length : t.slides.length;
                    e.slideLabelMessage && t.slides.each(((s, n) => {
                        const o = d(s),
                            a = t.params.loop ? parseInt(o.attr("data-swiper-slide-index"), 10) : n;
                        u(o, e.slideLabelMessage.replace(/\{\{index\}\}/, a + 1).replace(/\{\{slidesLength\}\}/, i))
                    }))
                };
            s("beforeInit", (() => {
                n = d(`<span class="${t.params.a11y.notificationClass}" aria-live="assertive" aria-atomic="true"></span>`)
            })), s("afterInit", (() => {
                t.params.a11y.enabled && (() => {
                    const e = t.params.a11y;
                    t.$el.append(n);
                    const i = t.$el;
                    e.containerRoleDescriptionMessage && c(i, e.containerRoleDescriptionMessage), e.containerMessage && u(i, e.containerMessage);
                    const s = t.$wrapperEl,
                        o = e.id || s.attr("id") || `swiper-wrapper-${a=16,void 0===a&&(a=16),"x".repeat(a).replace(/x/g,(()=>Math.round(16*Math.random()).toString(16)))}`;
                    var a;
                    const r = t.params.autoplay && t.params.autoplay.enabled ? "off" : "polite";
                    var l;
                    let d, p;
                    l = o, s.attr("id", l),
                        function(e, t) {
                            e.attr("aria-live", t)
                        }(s, r), x(), t.navigation && t.navigation.$nextEl && (d = t.navigation.$nextEl), t.navigation && t.navigation.$prevEl && (p = t.navigation.$prevEl), d && d.length && v(d, o, e.nextSlideMessage), p && p.length && v(p, o, e.prevSlideMessage), g() && t.pagination.$el.on("keydown", V(t.params.pagination.bulletClass), f), t.$el.on("focus", w, !0), t.$el.on("pointerdown", b, !0), t.$el.on("pointerup", y, !0)
                })()
            })), s("slidesLengthChange snapGridLengthChange slidesGridLengthChange", (() => {
                t.params.a11y.enabled && x()
            })), s("fromEdge toEdge afterInit lock unlock", (() => {
                t.params.a11y.enabled && function() {
                    if (t.params.loop || t.params.rewind || !t.navigation) return;
                    const {
                        $nextEl: e,
                        $prevEl: i
                    } = t.navigation;
                    i && i.length > 0 && (t.isBeginning ? (p(i), r(i)) : (h(i), a(i))), e && e.length > 0 && (t.isEnd ? (p(e), r(e)) : (h(e), a(e)))
                }()
            })), s("paginationUpdate", (() => {
                t.params.a11y.enabled && function() {
                    const e = t.params.a11y;
                    m() && t.pagination.bullets.each((i => {
                        const s = d(i);
                        t.params.pagination.clickable && (a(s), t.params.pagination.renderBullet || (l(s, "button"), u(s, e.paginationBulletMessage.replace(/\{\{index\}\}/, s.index() + 1)))), s.is(`.${t.params.pagination.bulletActiveClass}`) ? s.attr("aria-current", "true") : s.removeAttr("aria-current")
                    }))
                }()
            })), s("destroy", (() => {
                t.params.a11y.enabled && function() {
                    let e, i;
                    n && n.length > 0 && n.remove(), t.navigation && t.navigation.$nextEl && (e = t.navigation.$nextEl), t.navigation && t.navigation.$prevEl && (i = t.navigation.$prevEl), e && e.off("keydown", f), i && i.off("keydown", f), g() && t.pagination.$el.off("keydown", V(t.params.pagination.bulletClass), f), t.$el.off("focus", w, !0), t.$el.off("pointerdown", b, !0), t.$el.off("pointerup", y, !0)
                }()
            }))
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: s
            } = e;
            i({
                history: {
                    enabled: !1,
                    root: "",
                    replaceState: !1,
                    key: "slides",
                    keepQuery: !1
                }
            });
            let n = !1,
                a = {};
            const r = e => e.toString().replace(/\s+/g, "-").replace(/[^\w-]+/g, "").replace(/--+/g, "-").replace(/^-+/, "").replace(/-+$/, ""),
                l = e => {
                    const t = o();
                    let i;
                    i = e ? new URL(e) : t.location;
                    const s = i.pathname.slice(1).split("/").filter((e => "" !== e)),
                        n = s.length;
                    return {
                        key: s[n - 2],
                        value: s[n - 1]
                    }
                },
                d = (e, i) => {
                    const s = o();
                    if (!n || !t.params.history.enabled) return;
                    let a;
                    a = t.params.url ? new URL(t.params.url) : s.location;
                    const l = t.slides.eq(i);
                    let d = r(l.attr("data-history"));
                    if (t.params.history.root.length > 0) {
                        let i = t.params.history.root;
                        "/" === i[i.length - 1] && (i = i.slice(0, i.length - 1)), d = `${i}/${e}/${d}`
                    } else a.pathname.includes(e) || (d = `${e}/${d}`);
                    t.params.history.keepQuery && (d += a.search);
                    const c = s.history.state;
                    c && c.value === d || (t.params.history.replaceState ? s.history.replaceState({
                        value: d
                    }, null, d) : s.history.pushState({
                        value: d
                    }, null, d))
                },
                c = (e, i, s) => {
                    if (i)
                        for (let n = 0, o = t.slides.length; n < o; n += 1) {
                            const o = t.slides.eq(n);
                            if (r(o.attr("data-history")) === i && !o.hasClass(t.params.slideDuplicateClass)) {
                                const i = o.index();
                                t.slideTo(i, e, s)
                            }
                        } else t.slideTo(0, e, s)
                },
                u = () => {
                    a = l(t.params.url), c(t.params.speed, a.value, !1)
                };
            s("init", (() => {
                t.params.history.enabled && (() => {
                    const e = o();
                    if (t.params.history) {
                        if (!e.history || !e.history.pushState) return t.params.history.enabled = !1, void(t.params.hashNavigation.enabled = !0);
                        n = !0, a = l(t.params.url), (a.key || a.value) && (c(0, a.value, t.params.runCallbacksOnInit), t.params.history.replaceState || e.addEventListener("popstate", u))
                    }
                })()
            })), s("destroy", (() => {
                t.params.history.enabled && (() => {
                    const e = o();
                    t.params.history.replaceState || e.removeEventListener("popstate", u)
                })()
            })), s("transitionEnd _freeModeNoMomentumRelease", (() => {
                n && d(t.params.history.key, t.activeIndex)
            })), s("slideChange", (() => {
                n && t.params.cssMode && d(t.params.history.key, t.activeIndex)
            }))
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                emit: n,
                on: a
            } = e, r = !1;
            const l = s(),
                c = o();
            i({
                hashNavigation: {
                    enabled: !1,
                    replaceState: !1,
                    watchState: !1
                }
            });
            const u = () => {
                    n("hashChange");
                    const e = l.location.hash.replace("#", "");
                    if (e !== t.slides.eq(t.activeIndex).attr("data-hash")) {
                        const i = t.$wrapperEl.children(`.${t.params.slideClass}[data-hash="${e}"]`).index();
                        if (void 0 === i) return;
                        t.slideTo(i)
                    }
                },
                p = () => {
                    if (r && t.params.hashNavigation.enabled)
                        if (t.params.hashNavigation.replaceState && c.history && c.history.replaceState) c.history.replaceState(null, null, `#${t.slides.eq(t.activeIndex).attr("data-hash")}` || ""), n("hashSet");
                        else {
                            const e = t.slides.eq(t.activeIndex),
                                i = e.attr("data-hash") || e.attr("data-history");
                            l.location.hash = i || "", n("hashSet")
                        }
                };
            a("init", (() => {
                t.params.hashNavigation.enabled && (() => {
                    if (!t.params.hashNavigation.enabled || t.params.history && t.params.history.enabled) return;
                    r = !0;
                    const e = l.location.hash.replace("#", "");
                    if (e) {
                        const i = 0;
                        for (let s = 0, n = t.slides.length; s < n; s += 1) {
                            const n = t.slides.eq(s);
                            if ((n.attr("data-hash") || n.attr("data-history")) === e && !n.hasClass(t.params.slideDuplicateClass)) {
                                const e = n.index();
                                t.slideTo(e, i, t.params.runCallbacksOnInit, !0)
                            }
                        }
                    }
                    t.params.hashNavigation.watchState && d(c).on("hashchange", u)
                })()
            })), a("destroy", (() => {
                t.params.hashNavigation.enabled && t.params.hashNavigation.watchState && d(c).off("hashchange", u)
            })), a("transitionEnd _freeModeNoMomentumRelease", (() => {
                r && p()
            })), a("slideChange", (() => {
                r && t.params.cssMode && p()
            }))
        }, function(e) {
            let t, {
                swiper: i,
                extendParams: n,
                on: o,
                emit: a
            } = e;

            function r() {
                if (!i.size) return i.autoplay.running = !1, void(i.autoplay.paused = !1);
                const e = i.slides.eq(i.activeIndex);
                let s = i.params.autoplay.delay;
                e.attr("data-swiper-autoplay") && (s = e.attr("data-swiper-autoplay") || i.params.autoplay.delay), clearTimeout(t), t = u((() => {
                    let e;
                    i.params.autoplay.reverseDirection ? i.params.loop ? (i.loopFix(), e = i.slidePrev(i.params.speed, !0, !0), a("autoplay")) : i.isBeginning ? i.params.autoplay.stopOnLastSlide ? d() : (e = i.slideTo(i.slides.length - 1, i.params.speed, !0, !0), a("autoplay")) : (e = i.slidePrev(i.params.speed, !0, !0), a("autoplay")) : i.params.loop ? (i.loopFix(), e = i.slideNext(i.params.speed, !0, !0), a("autoplay")) : i.isEnd ? i.params.autoplay.stopOnLastSlide ? d() : (e = i.slideTo(0, i.params.speed, !0, !0), a("autoplay")) : (e = i.slideNext(i.params.speed, !0, !0), a("autoplay")), (i.params.cssMode && i.autoplay.running || !1 === e) && r()
                }), s)
            }

            function l() {
                return void 0 === t && !i.autoplay.running && (i.autoplay.running = !0, a("autoplayStart"), r(), !0)
            }

            function d() {
                return !!i.autoplay.running && void 0 !== t && (t && (clearTimeout(t), t = void 0), i.autoplay.running = !1, a("autoplayStop"), !0)
            }

            function c(e) {
                i.autoplay.running && (i.autoplay.paused || (t && clearTimeout(t), i.autoplay.paused = !0, 0 !== e && i.params.autoplay.waitForTransition ? ["transitionend", "webkitTransitionEnd"].forEach((e => {
                    i.$wrapperEl[0].addEventListener(e, h)
                })) : (i.autoplay.paused = !1, r())))
            }

            function p() {
                const e = s();
                "hidden" === e.visibilityState && i.autoplay.running && c(), "visible" === e.visibilityState && i.autoplay.paused && (r(), i.autoplay.paused = !1)
            }

            function h(e) {
                i && !i.destroyed && i.$wrapperEl && e.target === i.$wrapperEl[0] && (["transitionend", "webkitTransitionEnd"].forEach((e => {
                    i.$wrapperEl[0].removeEventListener(e, h)
                })), i.autoplay.paused = !1, i.autoplay.running ? r() : d())
            }

            function f() {
                i.params.autoplay.disableOnInteraction ? d() : (a("autoplayPause"), c()), ["transitionend", "webkitTransitionEnd"].forEach((e => {
                    i.$wrapperEl[0].removeEventListener(e, h)
                }))
            }

            function m() {
                i.params.autoplay.disableOnInteraction || (i.autoplay.paused = !1, a("autoplayResume"), r())
            }
            i.autoplay = {
                running: !1,
                paused: !1
            }, n({
                autoplay: {
                    enabled: !1,
                    delay: 3e3,
                    waitForTransition: !0,
                    disableOnInteraction: !0,
                    stopOnLastSlide: !1,
                    reverseDirection: !1,
                    pauseOnMouseEnter: !1
                }
            }), o("init", (() => {
                i.params.autoplay.enabled && (l(), s().addEventListener("visibilitychange", p), i.params.autoplay.pauseOnMouseEnter && (i.$el.on("mouseenter", f), i.$el.on("mouseleave", m)))
            })), o("beforeTransitionStart", ((e, t, s) => {
                i.autoplay.running && (s || !i.params.autoplay.disableOnInteraction ? i.autoplay.pause(t) : d())
            })), o("sliderFirstMove", (() => {
                i.autoplay.running && (i.params.autoplay.disableOnInteraction ? d() : c())
            })), o("touchEnd", (() => {
                i.params.cssMode && i.autoplay.paused && !i.params.autoplay.disableOnInteraction && r()
            })), o("destroy", (() => {
                i.$el.off("mouseenter", f), i.$el.off("mouseleave", m), i.autoplay.running && d(), s().removeEventListener("visibilitychange", p)
            })), Object.assign(i.autoplay, {
                pause: c,
                run: r,
                start: l,
                stop: d
            })
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: s
            } = e;
            i({
                thumbs: {
                    swiper: null,
                    multipleActiveThumbs: !0,
                    autoScrollOffset: 0,
                    slideThumbActiveClass: "swiper-slide-thumb-active",
                    thumbsContainerClass: "swiper-thumbs"
                }
            });
            let n = !1,
                o = !1;

            function a() {
                const e = t.thumbs.swiper;
                if (!e || e.destroyed) return;
                const i = e.clickedIndex,
                    s = e.clickedSlide;
                if (s && d(s).hasClass(t.params.thumbs.slideThumbActiveClass)) return;
                if (null == i) return;
                let n;
                if (n = e.params.loop ? parseInt(d(e.clickedSlide).attr("data-swiper-slide-index"), 10) : i, t.params.loop) {
                    let e = t.activeIndex;
                    t.slides.eq(e).hasClass(t.params.slideDuplicateClass) && (t.loopFix(), t._clientLeft = t.$wrapperEl[0].clientLeft, e = t.activeIndex);
                    const i = t.slides.eq(e).prevAll(`[data-swiper-slide-index="${n}"]`).eq(0).index(),
                        s = t.slides.eq(e).nextAll(`[data-swiper-slide-index="${n}"]`).eq(0).index();
                    n = void 0 === i ? s : void 0 === s ? i : s - e < e - i ? s : i
                }
                t.slideTo(n)
            }

            function r() {
                const {
                    thumbs: e
                } = t.params;
                if (n) return !1;
                n = !0;
                const i = t.constructor;
                if (e.swiper instanceof i) t.thumbs.swiper = e.swiper, Object.assign(t.thumbs.swiper.originalParams, {
                    watchSlidesProgress: !0,
                    slideToClickedSlide: !1
                }), Object.assign(t.thumbs.swiper.params, {
                    watchSlidesProgress: !0,
                    slideToClickedSlide: !1
                });
                else if (f(e.swiper)) {
                    const s = Object.assign({}, e.swiper);
                    Object.assign(s, {
                        watchSlidesProgress: !0,
                        slideToClickedSlide: !1
                    }), t.thumbs.swiper = new i(s), o = !0
                }
                return t.thumbs.swiper.$el.addClass(t.params.thumbs.thumbsContainerClass), t.thumbs.swiper.on("tap", a), !0
            }

            function l(e) {
                const i = t.thumbs.swiper;
                if (!i || i.destroyed) return;
                const s = "auto" === i.params.slidesPerView ? i.slidesPerViewDynamic() : i.params.slidesPerView;
                let n = 1;
                const o = t.params.thumbs.slideThumbActiveClass;
                if (t.params.slidesPerView > 1 && !t.params.centeredSlides && (n = t.params.slidesPerView), t.params.thumbs.multipleActiveThumbs || (n = 1), n = Math.floor(n), i.slides.removeClass(o), i.params.loop || i.params.virtual && i.params.virtual.enabled)
                    for (let e = 0; e < n; e += 1) i.$wrapperEl.children(`[data-swiper-slide-index="${t.realIndex+e}"]`).addClass(o);
                else
                    for (let e = 0; e < n; e += 1) i.slides.eq(t.realIndex + e).addClass(o);
                const a = t.params.thumbs.autoScrollOffset,
                    r = a && !i.params.loop;
                if (t.realIndex !== i.realIndex || r) {
                    let n, o, l = i.activeIndex;
                    if (i.params.loop) {
                        i.slides.eq(l).hasClass(i.params.slideDuplicateClass) && (i.loopFix(), i._clientLeft = i.$wrapperEl[0].clientLeft, l = i.activeIndex);
                        const e = i.slides.eq(l).prevAll(`[data-swiper-slide-index="${t.realIndex}"]`).eq(0).index(),
                            s = i.slides.eq(l).nextAll(`[data-swiper-slide-index="${t.realIndex}"]`).eq(0).index();
                        n = void 0 === e ? s : void 0 === s ? e : s - l == l - e ? i.params.slidesPerGroup > 1 ? s : l : s - l < l - e ? s : e, o = t.activeIndex > t.previousIndex ? "next" : "prev"
                    } else n = t.realIndex, o = n > t.previousIndex ? "next" : "prev";
                    r && (n += "next" === o ? a : -1 * a), i.visibleSlidesIndexes && i.visibleSlidesIndexes.indexOf(n) < 0 && (i.params.centeredSlides ? n = n > l ? n - Math.floor(s / 2) + 1 : n + Math.floor(s / 2) - 1 : n > l && i.params.slidesPerGroup, i.slideTo(n, e ? 0 : void 0))
                }
            }
            t.thumbs = {
                swiper: null
            }, s("beforeInit", (() => {
                const {
                    thumbs: e
                } = t.params;
                e && e.swiper && (r(), l(!0))
            })), s("slideChange update resize observerUpdate", (() => {
                l()
            })), s("setTransition", ((e, i) => {
                const s = t.thumbs.swiper;
                s && !s.destroyed && s.setTransition(i)
            })), s("beforeDestroy", (() => {
                const e = t.thumbs.swiper;
                e && !e.destroyed && o && e.destroy()
            })), Object.assign(t.thumbs, {
                init: r,
                update: l
            })
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                emit: s,
                once: n
            } = e;
            i({
                freeMode: {
                    enabled: !1,
                    momentum: !0,
                    momentumRatio: 1,
                    momentumBounce: !0,
                    momentumBounceRatio: 1,
                    momentumVelocityRatio: 1,
                    sticky: !1,
                    minimumVelocity: .02
                }
            }), Object.assign(t, {
                freeMode: {
                    onTouchStart: function() {
                        const e = t.getTranslate();
                        t.setTranslate(e), t.setTransition(0), t.touchEventsData.velocities.length = 0, t.freeMode.onTouchEnd({
                            currentPos: t.rtl ? t.translate : -t.translate
                        })
                    },
                    onTouchMove: function() {
                        const {
                            touchEventsData: e,
                            touches: i
                        } = t;
                        0 === e.velocities.length && e.velocities.push({
                            position: i[t.isHorizontal() ? "startX" : "startY"],
                            time: e.touchStartTime
                        }), e.velocities.push({
                            position: i[t.isHorizontal() ? "currentX" : "currentY"],
                            time: p()
                        })
                    },
                    onTouchEnd: function(e) {
                        let {
                            currentPos: i
                        } = e;
                        const {
                            params: o,
                            $wrapperEl: a,
                            rtlTranslate: r,
                            snapGrid: l,
                            touchEventsData: d
                        } = t, c = p() - d.touchStartTime;
                        if (i < -t.minTranslate()) t.slideTo(t.activeIndex);
                        else if (i > -t.maxTranslate()) t.slides.length < l.length ? t.slideTo(l.length - 1) : t.slideTo(t.slides.length - 1);
                        else {
                            if (o.freeMode.momentum) {
                                if (d.velocities.length > 1) {
                                    const e = d.velocities.pop(),
                                        i = d.velocities.pop(),
                                        s = e.position - i.position,
                                        n = e.time - i.time;
                                    t.velocity = s / n, t.velocity /= 2, Math.abs(t.velocity) < o.freeMode.minimumVelocity && (t.velocity = 0), (n > 150 || p() - e.time > 300) && (t.velocity = 0)
                                } else t.velocity = 0;
                                t.velocity *= o.freeMode.momentumVelocityRatio, d.velocities.length = 0;
                                let e = 1e3 * o.freeMode.momentumRatio;
                                const i = t.velocity * e;
                                let c = t.translate + i;
                                r && (c = -c);
                                let u, h = !1;
                                const f = 20 * Math.abs(t.velocity) * o.freeMode.momentumBounceRatio;
                                let m;
                                if (c < t.maxTranslate()) o.freeMode.momentumBounce ? (c + t.maxTranslate() < -f && (c = t.maxTranslate() - f), u = t.maxTranslate(), h = !0, d.allowMomentumBounce = !0) : c = t.maxTranslate(), o.loop && o.centeredSlides && (m = !0);
                                else if (c > t.minTranslate()) o.freeMode.momentumBounce ? (c - t.minTranslate() > f && (c = t.minTranslate() + f), u = t.minTranslate(), h = !0, d.allowMomentumBounce = !0) : c = t.minTranslate(), o.loop && o.centeredSlides && (m = !0);
                                else if (o.freeMode.sticky) {
                                    let e;
                                    for (let t = 0; t < l.length; t += 1)
                                        if (l[t] > -c) {
                                            e = t;
                                            break
                                        }
                                    c = Math.abs(l[e] - c) < Math.abs(l[e - 1] - c) || "next" === t.swipeDirection ? l[e] : l[e - 1], c = -c
                                }
                                if (m && n("transitionEnd", (() => {
                                        t.loopFix()
                                    })), 0 !== t.velocity) {
                                    if (e = r ? Math.abs((-c - t.translate) / t.velocity) : Math.abs((c - t.translate) / t.velocity), o.freeMode.sticky) {
                                        const i = Math.abs((r ? -c : c) - t.translate),
                                            s = t.slidesSizesGrid[t.activeIndex];
                                        e = i < s ? o.speed : i < 2 * s ? 1.5 * o.speed : 2.5 * o.speed
                                    }
                                } else if (o.freeMode.sticky) return void t.slideToClosest();
                                o.freeMode.momentumBounce && h ? (t.updateProgress(u), t.setTransition(e), t.setTranslate(c), t.transitionStart(!0, t.swipeDirection), t.animating = !0, a.transitionEnd((() => {
                                    t && !t.destroyed && d.allowMomentumBounce && (s("momentumBounce"), t.setTransition(o.speed), setTimeout((() => {
                                        t.setTranslate(u), a.transitionEnd((() => {
                                            t && !t.destroyed && t.transitionEnd()
                                        }))
                                    }), 0))
                                }))) : t.velocity ? (s("_freeModeNoMomentumRelease"), t.updateProgress(c), t.setTransition(e), t.setTranslate(c), t.transitionStart(!0, t.swipeDirection), t.animating || (t.animating = !0, a.transitionEnd((() => {
                                    t && !t.destroyed && t.transitionEnd()
                                })))) : t.updateProgress(c), t.updateActiveIndex(), t.updateSlidesClasses()
                            } else {
                                if (o.freeMode.sticky) return void t.slideToClosest();
                                o.freeMode && s("_freeModeNoMomentumRelease")
                            }(!o.freeMode.momentum || c >= o.longSwipesMs) && (t.updateProgress(), t.updateActiveIndex(), t.updateSlidesClasses())
                        }
                    }
                }
            })
        }, function(e) {
            let t, i, s, {
                swiper: n,
                extendParams: o
            } = e;
            o({
                grid: {
                    rows: 1,
                    fill: "column"
                }
            }), n.grid = {
                initSlides: e => {
                    const {
                        slidesPerView: o
                    } = n.params, {
                        rows: a,
                        fill: r
                    } = n.params.grid;
                    i = t / a, s = Math.floor(e / a), t = Math.floor(e / a) === e / a ? e : Math.ceil(e / a) * a, "auto" !== o && "row" === r && (t = Math.max(t, o * a))
                },
                updateSlide: (e, o, a, r) => {
                    const {
                        slidesPerGroup: l,
                        spaceBetween: d
                    } = n.params, {
                        rows: c,
                        fill: u
                    } = n.params.grid;
                    let p, h, f;
                    if ("row" === u && l > 1) {
                        const i = Math.floor(e / (l * c)),
                            s = e - c * l * i,
                            n = 0 === i ? l : Math.min(Math.ceil((a - i * c * l) / c), l);
                        f = Math.floor(s / n), h = s - f * n + i * l, p = h + f * t / c, o.css({
                            "-webkit-order": p,
                            order: p
                        })
                    } else "column" === u ? (h = Math.floor(e / c), f = e - h * c, (h > s || h === s && f === c - 1) && (f += 1, f >= c && (f = 0, h += 1))) : (f = Math.floor(e / i), h = e - f * i);
                    o.css(r("margin-top"), 0 !== f ? d && `${d}px` : "")
                },
                updateWrapperSize: (e, i, s) => {
                    const {
                        spaceBetween: o,
                        centeredSlides: a,
                        roundLengths: r
                    } = n.params, {
                        rows: l
                    } = n.params.grid;
                    if (n.virtualSize = (e + o) * t, n.virtualSize = Math.ceil(n.virtualSize / l) - o, n.$wrapperEl.css({
                            [s("width")]: `${n.virtualSize+o}px`
                        }), a) {
                        i.splice(0, i.length);
                        const e = [];
                        for (let t = 0; t < i.length; t += 1) {
                            let s = i[t];
                            r && (s = Math.floor(s)), i[t] < n.virtualSize + i[0] && e.push(s)
                        }
                        i.push(...e)
                    }
                }
            }
        }, function(e) {
            let {
                swiper: t
            } = e;
            Object.assign(t, {
                appendSlide: Z.bind(t),
                prependSlide: K.bind(t),
                addSlide: J.bind(t),
                removeSlide: Q.bind(t),
                removeAllSlides: ee.bind(t)
            })
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: s
            } = e;
            i({
                fadeEffect: {
                    crossFade: !1,
                    transformEl: null
                }
            }), te({
                effect: "fade",
                swiper: t,
                on: s,
                setTranslate: () => {
                    const {
                        slides: e
                    } = t, i = t.params.fadeEffect;
                    for (let s = 0; s < e.length; s += 1) {
                        const e = t.slides.eq(s);
                        let n = -e[0].swiperSlideOffset;
                        t.params.virtualTranslate || (n -= t.translate);
                        let o = 0;
                        t.isHorizontal() || (o = n, n = 0);
                        const a = t.params.fadeEffect.crossFade ? Math.max(1 - Math.abs(e[0].progress), 0) : 1 + Math.min(Math.max(e[0].progress, -1), 0);
                        ie(i, e).css({
                            opacity: a
                        }).transform(`translate3d(${n}px, ${o}px, 0px)`)
                    }
                },
                setTransition: e => {
                    const {
                        transformEl: i
                    } = t.params.fadeEffect;
                    (i ? t.slides.find(i) : t.slides).transition(e), se({
                        swiper: t,
                        duration: e,
                        transformEl: i,
                        allSlides: !0
                    })
                },
                overwriteParams: () => ({
                    slidesPerView: 1,
                    slidesPerGroup: 1,
                    watchSlidesProgress: !0,
                    spaceBetween: 0,
                    virtualTranslate: !t.params.cssMode
                })
            })
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: s
            } = e;
            i({
                cubeEffect: {
                    slideShadows: !0,
                    shadow: !0,
                    shadowOffset: 20,
                    shadowScale: .94
                }
            });
            const n = (e, t, i) => {
                let s = i ? e.find(".swiper-slide-shadow-left") : e.find(".swiper-slide-shadow-top"),
                    n = i ? e.find(".swiper-slide-shadow-right") : e.find(".swiper-slide-shadow-bottom");
                0 === s.length && (s = d(`<div class="swiper-slide-shadow-${i?"left":"top"}"></div>`), e.append(s)), 0 === n.length && (n = d(`<div class="swiper-slide-shadow-${i?"right":"bottom"}"></div>`), e.append(n)), s.length && (s[0].style.opacity = Math.max(-t, 0)), n.length && (n[0].style.opacity = Math.max(t, 0))
            };
            te({
                effect: "cube",
                swiper: t,
                on: s,
                setTranslate: () => {
                    const {
                        $el: e,
                        $wrapperEl: i,
                        slides: s,
                        width: o,
                        height: a,
                        rtlTranslate: r,
                        size: l,
                        browser: c
                    } = t, u = t.params.cubeEffect, p = t.isHorizontal(), h = t.virtual && t.params.virtual.enabled;
                    let f, m = 0;
                    u.shadow && (p ? (f = i.find(".swiper-cube-shadow"), 0 === f.length && (f = d('<div class="swiper-cube-shadow"></div>'), i.append(f)), f.css({
                        height: `${o}px`
                    })) : (f = e.find(".swiper-cube-shadow"), 0 === f.length && (f = d('<div class="swiper-cube-shadow"></div>'), e.append(f))));
                    for (let e = 0; e < s.length; e += 1) {
                        const t = s.eq(e);
                        let i = e;
                        h && (i = parseInt(t.attr("data-swiper-slide-index"), 10));
                        let o = 90 * i,
                            a = Math.floor(o / 360);
                        r && (o = -o, a = Math.floor(-o / 360));
                        const d = Math.max(Math.min(t[0].progress, 1), -1);
                        let c = 0,
                            f = 0,
                            g = 0;
                        i % 4 == 0 ? (c = 4 * -a * l, g = 0) : (i - 1) % 4 == 0 ? (c = 0, g = 4 * -a * l) : (i - 2) % 4 == 0 ? (c = l + 4 * a * l, g = l) : (i - 3) % 4 == 0 && (c = -l, g = 3 * l + 4 * l * a), r && (c = -c), p || (f = c, c = 0);
                        const v = `rotateX(${p?0:-o}deg) rotateY(${p?o:0}deg) translate3d(${c}px, ${f}px, ${g}px)`;
                        d <= 1 && d > -1 && (m = 90 * i + 90 * d, r && (m = 90 * -i - 90 * d)), t.transform(v), u.slideShadows && n(t, d, p)
                    }
                    if (i.css({
                            "-webkit-transform-origin": `50% 50% -${l/2}px`,
                            "transform-origin": `50% 50% -${l/2}px`
                        }), u.shadow)
                        if (p) f.transform(`translate3d(0px, ${o/2+u.shadowOffset}px, ${-o/2}px) rotateX(90deg) rotateZ(0deg) scale(${u.shadowScale})`);
                        else {
                            const e = Math.abs(m) - 90 * Math.floor(Math.abs(m) / 90),
                                t = 1.5 - (Math.sin(2 * e * Math.PI / 360) / 2 + Math.cos(2 * e * Math.PI / 360) / 2),
                                i = u.shadowScale,
                                s = u.shadowScale / t,
                                n = u.shadowOffset;
                            f.transform(`scale3d(${i}, 1, ${s}) translate3d(0px, ${a/2+n}px, ${-a/2/s}px) rotateX(-90deg)`)
                        }
                    const g = c.isSafari || c.isWebView ? -l / 2 : 0;
                    i.transform(`translate3d(0px,0,${g}px) rotateX(${t.isHorizontal()?0:m}deg) rotateY(${t.isHorizontal()?-m:0}deg)`), i[0].style.setProperty("--swiper-cube-translate-z", `${g}px`)
                },
                setTransition: e => {
                    const {
                        $el: i,
                        slides: s
                    } = t;
                    s.transition(e).find(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").transition(e), t.params.cubeEffect.shadow && !t.isHorizontal() && i.find(".swiper-cube-shadow").transition(e)
                },
                recreateShadows: () => {
                    const e = t.isHorizontal();
                    t.slides.each((t => {
                        const i = Math.max(Math.min(t.progress, 1), -1);
                        n(d(t), i, e)
                    }))
                },
                getEffectParams: () => t.params.cubeEffect,
                perspective: () => !0,
                overwriteParams: () => ({
                    slidesPerView: 1,
                    slidesPerGroup: 1,
                    watchSlidesProgress: !0,
                    resistanceRatio: 0,
                    spaceBetween: 0,
                    centeredSlides: !1,
                    virtualTranslate: !0
                })
            })
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: s
            } = e;
            i({
                flipEffect: {
                    slideShadows: !0,
                    limitRotation: !0,
                    transformEl: null
                }
            });
            const n = (e, i, s) => {
                let n = t.isHorizontal() ? e.find(".swiper-slide-shadow-left") : e.find(".swiper-slide-shadow-top"),
                    o = t.isHorizontal() ? e.find(".swiper-slide-shadow-right") : e.find(".swiper-slide-shadow-bottom");
                0 === n.length && (n = ne(s, e, t.isHorizontal() ? "left" : "top")), 0 === o.length && (o = ne(s, e, t.isHorizontal() ? "right" : "bottom")), n.length && (n[0].style.opacity = Math.max(-i, 0)), o.length && (o[0].style.opacity = Math.max(i, 0))
            };
            te({
                effect: "flip",
                swiper: t,
                on: s,
                setTranslate: () => {
                    const {
                        slides: e,
                        rtlTranslate: i
                    } = t, s = t.params.flipEffect;
                    for (let o = 0; o < e.length; o += 1) {
                        const a = e.eq(o);
                        let r = a[0].progress;
                        t.params.flipEffect.limitRotation && (r = Math.max(Math.min(a[0].progress, 1), -1));
                        const l = a[0].swiperSlideOffset;
                        let d = -180 * r,
                            c = 0,
                            u = t.params.cssMode ? -l - t.translate : -l,
                            p = 0;
                        t.isHorizontal() ? i && (d = -d) : (p = u, u = 0, c = -d, d = 0), a[0].style.zIndex = -Math.abs(Math.round(r)) + e.length, s.slideShadows && n(a, r, s);
                        const h = `translate3d(${u}px, ${p}px, 0px) rotateX(${c}deg) rotateY(${d}deg)`;
                        ie(s, a).transform(h)
                    }
                },
                setTransition: e => {
                    const {
                        transformEl: i
                    } = t.params.flipEffect;
                    (i ? t.slides.find(i) : t.slides).transition(e).find(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").transition(e), se({
                        swiper: t,
                        duration: e,
                        transformEl: i
                    })
                },
                recreateShadows: () => {
                    const e = t.params.flipEffect;
                    t.slides.each((i => {
                        const s = d(i);
                        let o = s[0].progress;
                        t.params.flipEffect.limitRotation && (o = Math.max(Math.min(i.progress, 1), -1)), n(s, o, e)
                    }))
                },
                getEffectParams: () => t.params.flipEffect,
                perspective: () => !0,
                overwriteParams: () => ({
                    slidesPerView: 1,
                    slidesPerGroup: 1,
                    watchSlidesProgress: !0,
                    spaceBetween: 0,
                    virtualTranslate: !t.params.cssMode
                })
            })
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: s
            } = e;
            i({
                coverflowEffect: {
                    rotate: 50,
                    stretch: 0,
                    depth: 100,
                    scale: 1,
                    modifier: 1,
                    slideShadows: !0,
                    transformEl: null
                }
            }), te({
                effect: "coverflow",
                swiper: t,
                on: s,
                setTranslate: () => {
                    const {
                        width: e,
                        height: i,
                        slides: s,
                        slidesSizesGrid: n
                    } = t, o = t.params.coverflowEffect, a = t.isHorizontal(), r = t.translate, l = a ? e / 2 - r : i / 2 - r, d = a ? o.rotate : -o.rotate, c = o.depth;
                    for (let e = 0, t = s.length; e < t; e += 1) {
                        const t = s.eq(e),
                            i = n[e],
                            r = (l - t[0].swiperSlideOffset - i / 2) / i,
                            u = "function" == typeof o.modifier ? o.modifier(r) : r * o.modifier;
                        let p = a ? d * u : 0,
                            h = a ? 0 : d * u,
                            f = -c * Math.abs(u),
                            m = o.stretch;
                        "string" == typeof m && -1 !== m.indexOf("%") && (m = parseFloat(o.stretch) / 100 * i);
                        let g = a ? 0 : m * u,
                            v = a ? m * u : 0,
                            b = 1 - (1 - o.scale) * Math.abs(u);
                        Math.abs(v) < .001 && (v = 0), Math.abs(g) < .001 && (g = 0), Math.abs(f) < .001 && (f = 0), Math.abs(p) < .001 && (p = 0), Math.abs(h) < .001 && (h = 0), Math.abs(b) < .001 && (b = 0);
                        const y = `translate3d(${v}px,${g}px,${f}px)  rotateX(${h}deg) rotateY(${p}deg) scale(${b})`;
                        if (ie(o, t).transform(y), t[0].style.zIndex = 1 - Math.abs(Math.round(u)), o.slideShadows) {
                            let e = a ? t.find(".swiper-slide-shadow-left") : t.find(".swiper-slide-shadow-top"),
                                i = a ? t.find(".swiper-slide-shadow-right") : t.find(".swiper-slide-shadow-bottom");
                            0 === e.length && (e = ne(o, t, a ? "left" : "top")), 0 === i.length && (i = ne(o, t, a ? "right" : "bottom")), e.length && (e[0].style.opacity = u > 0 ? u : 0), i.length && (i[0].style.opacity = -u > 0 ? -u : 0)
                        }
                    }
                },
                setTransition: e => {
                    const {
                        transformEl: i
                    } = t.params.coverflowEffect;
                    (i ? t.slides.find(i) : t.slides).transition(e).find(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").transition(e)
                },
                perspective: () => !0,
                overwriteParams: () => ({
                    watchSlidesProgress: !0
                })
            })
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: s
            } = e;
            i({
                creativeEffect: {
                    transformEl: null,
                    limitProgress: 1,
                    shadowPerProgress: !1,
                    progressMultiplier: 1,
                    perspective: !0,
                    prev: {
                        translate: [0, 0, 0],
                        rotate: [0, 0, 0],
                        opacity: 1,
                        scale: 1
                    },
                    next: {
                        translate: [0, 0, 0],
                        rotate: [0, 0, 0],
                        opacity: 1,
                        scale: 1
                    }
                }
            });
            const n = e => "string" == typeof e ? e : `${e}px`;
            te({
                effect: "creative",
                swiper: t,
                on: s,
                setTranslate: () => {
                    const {
                        slides: e,
                        $wrapperEl: i,
                        slidesSizesGrid: s
                    } = t, o = t.params.creativeEffect, {
                        progressMultiplier: a
                    } = o, r = t.params.centeredSlides;
                    if (r) {
                        const e = s[0] / 2 - t.params.slidesOffsetBefore || 0;
                        i.transform(`translateX(calc(50% - ${e}px))`)
                    }
                    for (let i = 0; i < e.length; i += 1) {
                        const s = e.eq(i),
                            l = s[0].progress,
                            d = Math.min(Math.max(s[0].progress, -o.limitProgress), o.limitProgress);
                        let c = d;
                        r || (c = Math.min(Math.max(s[0].originalProgress, -o.limitProgress), o.limitProgress));
                        const u = s[0].swiperSlideOffset,
                            p = [t.params.cssMode ? -u - t.translate : -u, 0, 0],
                            h = [0, 0, 0];
                        let f = !1;
                        t.isHorizontal() || (p[1] = p[0], p[0] = 0);
                        let m = {
                            translate: [0, 0, 0],
                            rotate: [0, 0, 0],
                            scale: 1,
                            opacity: 1
                        };
                        d < 0 ? (m = o.next, f = !0) : d > 0 && (m = o.prev, f = !0), p.forEach(((e, t) => {
                            p[t] = `calc(${e}px + (${n(m.translate[t])} * ${Math.abs(d*a)}))`
                        })), h.forEach(((e, t) => {
                            h[t] = m.rotate[t] * Math.abs(d * a)
                        })), s[0].style.zIndex = -Math.abs(Math.round(l)) + e.length;
                        const g = p.join(", "),
                            v = `rotateX(${h[0]}deg) rotateY(${h[1]}deg) rotateZ(${h[2]}deg)`,
                            b = c < 0 ? `scale(${1+(1-m.scale)*c*a})` : `scale(${1-(1-m.scale)*c*a})`,
                            y = c < 0 ? 1 + (1 - m.opacity) * c * a : 1 - (1 - m.opacity) * c * a,
                            w = `translate3d(${g}) ${v} ${b}`;
                        if (f && m.shadow || !f) {
                            let e = s.children(".swiper-slide-shadow");
                            if (0 === e.length && m.shadow && (e = ne(o, s)), e.length) {
                                const t = o.shadowPerProgress ? d * (1 / o.limitProgress) : d;
                                e[0].style.opacity = Math.min(Math.max(Math.abs(t), 0), 1)
                            }
                        }
                        const x = ie(o, s);
                        x.transform(w).css({
                            opacity: y
                        }), m.origin && x.css("transform-origin", m.origin)
                    }
                },
                setTransition: e => {
                    const {
                        transformEl: i
                    } = t.params.creativeEffect;
                    (i ? t.slides.find(i) : t.slides).transition(e).find(".swiper-slide-shadow").transition(e), se({
                        swiper: t,
                        duration: e,
                        transformEl: i,
                        allSlides: !0
                    })
                },
                perspective: () => t.params.creativeEffect.perspective,
                overwriteParams: () => ({
                    watchSlidesProgress: !0,
                    virtualTranslate: !t.params.cssMode
                })
            })
        }, function(e) {
            let {
                swiper: t,
                extendParams: i,
                on: s
            } = e;
            i({
                cardsEffect: {
                    slideShadows: !0,
                    transformEl: null,
                    rotate: !0,
                    perSlideRotate: 2,
                    perSlideOffset: 8
                }
            }), te({
                effect: "cards",
                swiper: t,
                on: s,
                setTranslate: () => {
                    const {
                        slides: e,
                        activeIndex: i
                    } = t, s = t.params.cardsEffect, {
                        startTranslate: n,
                        isTouched: o
                    } = t.touchEventsData, a = t.translate;
                    for (let r = 0; r < e.length; r += 1) {
                        const l = e.eq(r),
                            d = l[0].progress,
                            c = Math.min(Math.max(d, -4), 4);
                        let u = l[0].swiperSlideOffset;
                        t.params.centeredSlides && !t.params.cssMode && t.$wrapperEl.transform(`translateX(${t.minTranslate()}px)`), t.params.centeredSlides && t.params.cssMode && (u -= e[0].swiperSlideOffset);
                        let p = t.params.cssMode ? -u - t.translate : -u,
                            h = 0;
                        const f = -100 * Math.abs(c);
                        let m = 1,
                            g = -s.perSlideRotate * c,
                            v = s.perSlideOffset - .75 * Math.abs(c);
                        const b = t.virtual && t.params.virtual.enabled ? t.virtual.from + r : r,
                            y = (b === i || b === i - 1) && c > 0 && c < 1 && (o || t.params.cssMode) && a < n,
                            w = (b === i || b === i + 1) && c < 0 && c > -1 && (o || t.params.cssMode) && a > n;
                        if (y || w) {
                            const e = (1 - Math.abs((Math.abs(c) - .5) / .5)) ** .5;
                            g += -28 * c * e, m += -.5 * e, v += 96 * e, h = -25 * e * Math.abs(c) + "%"
                        }
                        if (p = c < 0 ? `calc(${p}px + (${v*Math.abs(c)}%))` : c > 0 ? `calc(${p}px + (-${v*Math.abs(c)}%))` : `${p}px`, !t.isHorizontal()) {
                            const e = h;
                            h = p, p = e
                        }
                        const x = c < 0 ? "" + (1 + (1 - m) * c) : "" + (1 - (1 - m) * c),
                            T = `\n        translate3d(${p}, ${h}, ${f}px)\n        rotateZ(${s.rotate?g:0}deg)\n        scale(${x})\n      `;
                        if (s.slideShadows) {
                            let e = l.find(".swiper-slide-shadow");
                            0 === e.length && (e = ne(s, l)), e.length && (e[0].style.opacity = Math.min(Math.max((Math.abs(c) - .5) / .5, 0), 1))
                        }
                        l[0].style.zIndex = -Math.abs(Math.round(d)) + e.length, ie(s, l).transform(T)
                    }
                },
                setTransition: e => {
                    const {
                        transformEl: i
                    } = t.params.cardsEffect;
                    (i ? t.slides.find(i) : t.slides).transition(e).find(".swiper-slide-shadow").transition(e), se({
                        swiper: t,
                        duration: e,
                        transformEl: i
                    })
                },
                perspective: () => !0,
                overwriteParams: () => ({
                    watchSlidesProgress: !0,
                    virtualTranslate: !t.params.cssMode
                })
            })
        }];
        return G.use(oe), G
    })), $.validator.setDefaults({
        errorClass: "error-block",
        highlight: function(e, t, i) {
            $(e).closest(".form-group").addClass("has-error").removeClass("has-success"), "undefined" != typeof Placeholders && Placeholders.enable()
        },
        unhighlight: function(e, t, i) {
            $.hasData(e) && ($(e).closest(".form-group").removeClass("has-error").addClass("has-success"), $(e).parent(".input-group").length || "checkbox" === $(e).prop("type") || "radio" === $(e).prop("type") ? $(e).parent(".input-group").siblings(".error-block").html("&nbsp;") : $(e).closest(".form-group").children(".error_block").length ? $(e).closest(".form-group").children(".error_block").html("&nbsp;") : $(e).siblings(".error-block").html("&nbsp;"))
        },
        errorPlacement: function(e, t) {
            (t.parent(".input-group").length ? t.parent(".input-group") : t).siblings(".error-block").length ? t.parent(".input-group").length || "checkbox" === t.prop("type") || "radio" === t.prop("type") ? t.parent(".input-group").siblings(".error-block").html("<span>" + e.html() + "</span>") : t.siblings(".error-block").html("<span>" + e.html() + "</span>") : t.parent(".input-group").length || "checkbox" === t.prop("type") || "radio" === t.prop("type") ? $('<span class="error-block text-danger"></span>').html("<span>" + e.html() + "</span>").insertAfter(t.parent()) : $('<span class="error-block text-danger"></span>').html("<span>" + e.html() + "</span>").insertAfter(t)
        }
    });