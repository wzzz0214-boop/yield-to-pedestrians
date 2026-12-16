// 由 scripts/build-templates.js 自動產生，請勿手動修改
import { toDisplayString as _toDisplayString, createElementVNode as _createElementVNode, createTextVNode as _createTextVNode, normalizeClass as _normalizeClass, normalizeStyle as _normalizeStyle, renderList as _renderList, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, createCommentVNode as _createCommentVNode, vModelText as _vModelText, withDirectives as _withDirectives, vModelCheckbox as _vModelCheckbox, withModifiers as _withModifiers } from "vue"

const _hoisted_1 = { class: "fb" }
const _hoisted_2 = { class: "fb__stats" }
const _hoisted_3 = { class: "label" }
const _hoisted_4 = { class: "kpi-big" }
const _hoisted_5 = { class: "meter" }
const _hoisted_6 = { class: "kpi-row" }
const _hoisted_7 = { class: "t-green" }
const _hoisted_8 = { class: "roles" }
const _hoisted_9 = { class: "track" }
const _hoisted_10 = { class: "n" }
const _hoisted_11 = { class: "fb__form" }
const _hoisted_12 = {
  key: 0,
  class: "ticket",
  ref: "ticket"
}
const _hoisted_13 = { class: "mono" }
const _hoisted_14 = { style: {"font-weight":"900","font-size":"22px"} }
const _hoisted_15 = { style: {"display":"flex","gap":"10px","flex-wrap":"wrap"} }
const _hoisted_16 = { class: "field" }
const _hoisted_17 = { class: "field__label" }
const _hoisted_18 = {
  key: 0,
  class: "field__err"
}
const _hoisted_19 = {
  class: "opt-grid",
  role: "radiogroup",
  "aria-label": "身分"
}
const _hoisted_20 = ["aria-checked", "onClick"]
const _hoisted_21 = { class: "field" }
const _hoisted_22 = { class: "field__label" }
const _hoisted_23 = {
  key: 0,
  class: "field__err"
}
const _hoisted_24 = {
  class: "checks",
  role: "group",
  "aria-label": "違停對行人的影響"
}
const _hoisted_25 = ["aria-checked", "onClick"]
const _hoisted_26 = { class: "check__box" }
const _hoisted_27 = {
  key: 0,
  width: "12",
  height: "12",
  viewBox: "0 0 14 14"
}
const _hoisted_28 = { class: "field" }
const _hoisted_29 = { class: "field__label" }
const _hoisted_30 = {
  key: 0,
  class: "field__err"
}
const _hoisted_31 = {
  class: "opt-grid",
  role: "radiogroup",
  "aria-label": "是否改停合法停車場"
}
const _hoisted_32 = ["aria-checked", "onClick"]
const _hoisted_33 = { class: "field" }
const _hoisted_34 = { class: "field__label" }
const _hoisted_35 = {
  key: 0,
  class: "field__err"
}
const _hoisted_36 = {
  class: "signs",
  role: "radiogroup",
  "aria-label": "幫助程度 1 到 5"
}
const _hoisted_37 = ["aria-checked", "onClick"]
const _hoisted_38 = { class: "sign-cap" }
const _hoisted_39 = { class: "field" }
const _hoisted_40 = { class: "field__label" }
const _hoisted_41 = {
  key: 0,
  class: "field__err"
}
const _hoisted_42 = { class: "pledge__box" }
const _hoisted_43 = {
  key: 0,
  width: "14",
  height: "14",
  viewBox: "0 0 14 14"
}
const _hoisted_44 = { class: "form__submit" }
const _hoisted_45 = ["disabled"]
const _hoisted_46 = {
  key: 0,
  class: "field__err"
}
const _hoisted_47 = { class: "wall" }
const _hoisted_48 = { class: "sec-head" }
const _hoisted_49 = { class: "sec-head__meta mono t-dim" }
const _hoisted_50 = {
  key: 0,
  class: "empty"
}
const _hoisted_51 = { class: "wall__grid" }
const _hoisted_52 = { class: "note__top" }
const _hoisted_53 = { class: "note__stars" }
const _hoisted_54 = { class: "note__msg" }
const _hoisted_55 = { class: "note__by" }
const _hoisted_56 = { class: "mono" }

export function render(_ctx, _cache) {
  return (_openBlock(), _createElementBlock(_Fragment, null, [
    _createElementVNode("section", _hoisted_1, [
      _createElementVNode("aside", _hoisted_2, [
        _createElementVNode("span", _hoisted_3, "Live results · " + _toDisplayString(_ctx.stats.total) + " 份", 1 /* TEXT */),
        _createElementVNode("div", _hoisted_4, [
          _cache[7] || (_cache[7] = _createElementVNode("span", { class: "mono t-dim" }, "能指出違停對行人的危害", -1 /* CACHED */)),
          _createElementVNode("b", {
            class: _normalizeClass(_ctx.stats.correctRate >= 75 ? 't-green' : '')
          }, [
            _createTextVNode(_toDisplayString(_ctx.stats.correctRate), 1 /* TEXT */),
            _cache[5] || (_cache[5] = _createElementVNode("small", null, "%", -1 /* CACHED */))
          ], 2 /* CLASS */),
          _createElementVNode("div", _hoisted_5, [
            _createElementVNode("i", {
              style: _normalizeStyle({ width: _ctx.stats.correctRate + '%' })
            }, null, 4 /* STYLE */),
            _cache[6] || (_cache[6] = _createElementVNode("em", { style: {"left":"75%"} }, [
              _createElementVNode("span", null, "目標 75%")
            ], -1 /* CACHED */))
          ])
        ]),
        _createElementVNode("div", _hoisted_6, [
          _createElementVNode("div", null, [
            _cache[8] || (_cache[8] = _createElementVNode("span", { class: "mono t-dim" }, "會改停合法車格", -1 /* CACHED */)),
            _createElementVNode("b", null, _toDisplayString(_ctx.stats.willParkRate) + "%", 1 /* TEXT */)
          ]),
          _createElementVNode("div", null, [
            _cache[10] || (_cache[10] = _createElementVNode("span", { class: "mono t-dim" }, "平均幫助度", -1 /* CACHED */)),
            _createElementVNode("b", null, [
              _createTextVNode(_toDisplayString((_ctx.stats.helpfulAvg || 0).toFixed(1)), 1 /* TEXT */),
              _cache[9] || (_cache[9] = _createElementVNode("small", null, "/5", -1 /* CACHED */))
            ])
          ]),
          _createElementVNode("div", null, [
            _cache[11] || (_cache[11] = _createElementVNode("span", { class: "mono t-dim" }, "承諾不違停", -1 /* CACHED */)),
            _createElementVNode("b", _hoisted_7, _toDisplayString(_ctx.stats.pledges), 1 /* TEXT */)
          ])
        ]),
        _createElementVNode("div", _hoisted_8, [
          _cache[12] || (_cache[12] = _createElementVNode("span", { class: "mono t-dim" }, "填答者身分", -1 /* CACHED */)),
          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.stats.byRole, (n, r) => {
            return (_openBlock(), _createElementBlock("div", {
              class: "role-row",
              key: r
            }, [
              _createElementVNode("span", null, _toDisplayString(r), 1 /* TEXT */),
              _createElementVNode("div", _hoisted_9, [
                _createElementVNode("div", {
                  class: "fill",
                  style: _normalizeStyle({ width: (_ctx.stats.total ? n / _ctx.maxRole * 100 : 0) + '%' })
                }, null, 4 /* STYLE */)
              ]),
              _createElementVNode("span", _hoisted_10, _toDisplayString(n), 1 /* TEXT */)
            ]))
          }), 128 /* KEYED_FRAGMENT */))
        ]),
        _cache[13] || (_cache[13] = _createElementVNode("p", {
          class: "mono t-dim",
          style: {"text-transform":"none","letter-spacing":".02em"}
        }, "不收集姓名、電話、車牌或位置；結果只用於本企劃 12 週試辦的成效評估。", -1 /* CACHED */))
      ]),
      _createElementVNode("div", _hoisted_11, [
        (_ctx.done)
          ? (_openBlock(), _createElementBlock("div", _hoisted_12, [
              _createElementVNode("span", _hoisted_13, "RECEIPT · #" + _toDisplayString(_ctx.done._id.slice(-6).toUpperCase()), 1 /* TEXT */),
              _cache[15] || (_cache[15] = _createElementVNode("div", { class: "display" }, "Thank you.", -1 /* CACHED */)),
              _createElementVNode("p", _hoisted_14, _toDisplayString(_ctx.done.correct ? '答對了！你看見了行人的處境。' : '謝謝填答！補充一個重點：'), 1 /* TEXT */),
              _cache[16] || (_cache[16] = _createElementVNode("p", null, [
                _createTextVNode("違停最直接的危害有兩個："),
                _createElementVNode("b", null, "遮住路口視線"),
                _createTextVNode("，讓轉彎車和行人看不到彼此；以及"),
                _createElementVNode("b", null, "佔住人行道"),
                _createTextVNode("，逼行人走進車道。下次停車，多走三分鐘到合法車格就好。")
              ], -1 /* CACHED */)),
              _createElementVNode("div", _hoisted_15, [
                _cache[14] || (_cache[14] = _createElementVNode("a", {
                  class: "btn",
                  href: "/parking"
                }, [
                  _createTextVNode("找合法停車場 "),
                  _createElementVNode("span", { class: "arr" }, "→")
                ], -1 /* CACHED */)),
                _createElementVNode("button", {
                  class: "btn btn--ghost",
                  style: {"--fg":"var(--asphalt)","box-shadow":"inset 0 0 0 1px rgba(31,35,40,.3)"},
                  onClick: _cache[0] || (_cache[0] = (...args) => (_ctx.reset && _ctx.reset(...args)))
                }, "再填一份")
              ])
            ], 512 /* NEED_PATCH */))
          : (_openBlock(), _createElementBlock("form", {
              key: 1,
              class: "form",
              onSubmit: _cache[4] || (_cache[4] = _withModifiers((...args) => (_ctx.submit && _ctx.submit(...args)), ["prevent"])),
              novalidate: ""
            }, [
              _createElementVNode("div", _hoisted_16, [
                _createElementVNode("div", _hoisted_17, [
                  _cache[17] || (_cache[17] = _createElementVNode("span", { class: "q" }, [
                    _createElementVNode("small", null, "Q1"),
                    _createTextVNode("你現在的身分是？")
                  ], -1 /* CACHED */)),
                  (_ctx.errors.role)
                    ? (_openBlock(), _createElementBlock("span", _hoisted_18, _toDisplayString(_ctx.errors.role), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true)
                ]),
                _createElementVNode("div", _hoisted_19, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.roles, (r) => {
                    return (_openBlock(), _createElementBlock("button", {
                      type: "button",
                      key: r,
                      class: _normalizeClass(["opt", { 'is-on': _ctx.form.role === r }]),
                      role: "radio",
                      "aria-checked": _ctx.form.role === r,
                      onClick: $event => (_ctx.form.role = r)
                    }, _toDisplayString(r), 11 /* TEXT, CLASS, PROPS */, _hoisted_20))
                  }), 128 /* KEYED_FRAGMENT */))
                ])
              ]),
              _createElementVNode("div", _hoisted_21, [
                _createElementVNode("div", _hoisted_22, [
                  _cache[18] || (_cache[18] = _createElementVNode("span", { class: "q" }, [
                    _createElementVNode("small", null, "Q2"),
                    _createTextVNode("你覺得違規停車最可能對行人造成什麼影響？")
                  ], -1 /* CACHED */)),
                  (_ctx.errors.impacts)
                    ? (_openBlock(), _createElementBlock("span", _hoisted_23, _toDisplayString(_ctx.errors.impacts), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true)
                ]),
                _cache[20] || (_cache[20] = _createElementVNode("span", {
                  class: "mono t-dim",
                  style: {"text-transform":"none"}
                }, "可複選", -1 /* CACHED */)),
                _createElementVNode("div", _hoisted_24, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.impacts, (o) => {
                    return (_openBlock(), _createElementBlock("button", {
                      type: "button",
                      key: o.k,
                      class: _normalizeClass(["check", { 'is-on': _ctx.form.impacts.includes(o.k) }]),
                      role: "checkbox",
                      "aria-checked": _ctx.form.impacts.includes(o.k),
                      onClick: $event => (_ctx.toggleImpact(o.k))
                    }, [
                      _createElementVNode("span", _hoisted_26, [
                        (_ctx.form.impacts.includes(o.k))
                          ? (_openBlock(), _createElementBlock("svg", _hoisted_27, [...(_cache[19] || (_cache[19] = [
                              _createElementVNode("path", {
                                d: "M2 7l3.5 3.5L12 3",
                                stroke: "currentColor",
                                "stroke-width": "2.2",
                                fill: "none"
                              }, null, -1 /* CACHED */)
                            ]))]))
                          : _createCommentVNode("v-if", true)
                      ]),
                      _createTextVNode(_toDisplayString(o.t), 1 /* TEXT */)
                    ], 10 /* CLASS, PROPS */, _hoisted_25))
                  }), 128 /* KEYED_FRAGMENT */))
                ])
              ]),
              _createElementVNode("div", _hoisted_28, [
                _createElementVNode("div", _hoisted_29, [
                  _cache[21] || (_cache[21] = _createElementVNode("span", { class: "q" }, [
                    _createElementVNode("small", null, "Q3"),
                    _createTextVNode("下次在一中商圈需要停車，你會改停合法停車場嗎？")
                  ], -1 /* CACHED */)),
                  (_ctx.errors.willPark)
                    ? (_openBlock(), _createElementBlock("span", _hoisted_30, _toDisplayString(_ctx.errors.willPark), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true)
                ]),
                _createElementVNode("div", _hoisted_31, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.willOpts, (o) => {
                    return (_openBlock(), _createElementBlock("button", {
                      type: "button",
                      key: o.k,
                      class: _normalizeClass(["opt", { 'is-on': _ctx.form.willPark === o.k }]),
                      role: "radio",
                      "aria-checked": _ctx.form.willPark === o.k,
                      onClick: $event => (_ctx.form.willPark = o.k)
                    }, _toDisplayString(o.t), 11 /* TEXT, CLASS, PROPS */, _hoisted_32))
                  }), 128 /* KEYED_FRAGMENT */))
                ])
              ]),
              _createElementVNode("div", _hoisted_33, [
                _createElementVNode("div", _hoisted_34, [
                  _cache[22] || (_cache[22] = _createElementVNode("span", { class: "q" }, [
                    _createElementVNode("small", null, "Q4"),
                    _createTextVNode("短片與停車資訊對你有幫助嗎？")
                  ], -1 /* CACHED */)),
                  (_ctx.errors.helpful)
                    ? (_openBlock(), _createElementBlock("span", _hoisted_35, _toDisplayString(_ctx.errors.helpful), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true)
                ]),
                _createElementVNode("div", _hoisted_36, [
                  (_openBlock(), _createElementBlock(_Fragment, null, _renderList(5, (n) => {
                    return _createElementVNode("button", {
                      type: "button",
                      key: n,
                      class: _normalizeClass(["sign", { 'is-on': _ctx.form.helpful === n }]),
                      role: "radio",
                      "aria-checked": _ctx.form.helpful === n,
                      onClick: $event => (_ctx.form.helpful = n)
                    }, _toDisplayString(n), 11 /* TEXT, CLASS, PROPS */, _hoisted_37)
                  }), 64 /* STABLE_FRAGMENT */))
                ]),
                _createElementVNode("span", _hoisted_38, _toDisplayString(_ctx.helpfulText), 1 /* TEXT */)
              ]),
              _createElementVNode("div", _hoisted_39, [
                _createElementVNode("div", _hoisted_40, [
                  _cache[23] || (_cache[23] = _createElementVNode("span", { class: "q" }, [
                    _createElementVNode("small", null, "Q5"),
                    _createTextVNode("想說的話")
                  ], -1 /* CACHED */)),
                  _createElementVNode("span", {
                    class: _normalizeClass(["mono", _ctx.form.message.length > 300 ? 't-red' : 't-dim'])
                  }, "選填・" + _toDisplayString(_ctx.form.message.length) + " / 300", 3 /* TEXT, CLASS */)
                ]),
                _withDirectives(_createElementVNode("textarea", {
                  class: "input",
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((_ctx.form.message) = $event)),
                  placeholder: "例：三民路的綠色人行道常被機車停滿，推嬰兒車只能走到快車道……（請勿填寫車牌、姓名等個人資料）",
                  maxlength: "320"
                }, null, 512 /* NEED_PATCH */), [
                  [_vModelText, _ctx.form.message]
                ]),
                (_ctx.errors.message)
                  ? (_openBlock(), _createElementBlock("span", _hoisted_41, _toDisplayString(_ctx.errors.message), 1 /* TEXT */))
                  : _createCommentVNode("v-if", true)
              ]),
              _createElementVNode("label", {
                class: _normalizeClass(["pledge", { 'is-on': _ctx.form.pledge }])
              }, [
                _withDirectives(_createElementVNode("input", {
                  type: "checkbox",
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((_ctx.form.pledge) = $event))
                }, null, 512 /* NEED_PATCH */), [
                  [_vModelCheckbox, _ctx.form.pledge]
                ]),
                _createElementVNode("span", _hoisted_42, [
                  (_ctx.form.pledge)
                    ? (_openBlock(), _createElementBlock("svg", _hoisted_43, [...(_cache[24] || (_cache[24] = [
                        _createElementVNode("path", {
                          d: "M2 7l3.5 3.5L12 3",
                          stroke: "#fff",
                          "stroke-width": "2",
                          fill: "none"
                        }, null, -1 /* CACHED */)
                      ]))]))
                    : _createCommentVNode("v-if", true)
                ]),
                _cache[25] || (_cache[25] = _createElementVNode("span", null, [
                  _createElementVNode("b", null, "我承諾：不把車停在紅線、轉角和人行道上。"),
                  _createElementVNode("span", { class: "t-muted" }, "勾選後會加入承諾人數。")
                ], -1 /* CACHED */))
              ], 2 /* CLASS */),
              _withDirectives(_createElementVNode("input", {
                class: "hp",
                "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((_ctx.form.website) = $event)),
                tabindex: "-1",
                autocomplete: "off",
                "aria-hidden": "true"
              }, null, 512 /* NEED_PATCH */), [
                [_vModelText, _ctx.form.website]
              ]),
              _createElementVNode("div", _hoisted_44, [
                _createElementVNode("button", {
                  class: "btn btn--red",
                  type: "submit",
                  disabled: _ctx.sending
                }, [
                  _createTextVNode(_toDisplayString(_ctx.sending ? '送出中…' : '送出問卷') + " ", 1 /* TEXT */),
                  _cache[26] || (_cache[26] = _createElementVNode("span", { class: "arr" }, "→", -1 /* CACHED */))
                ], 8 /* PROPS */, _hoisted_45),
                (_ctx.errors.form)
                  ? (_openBlock(), _createElementBlock("span", _hoisted_46, _toDisplayString(_ctx.errors.form), 1 /* TEXT */))
                  : _createCommentVNode("v-if", true)
              ])
            ], 32 /* NEED_HYDRATION */))
      ])
    ]),
    _createElementVNode("section", _hoisted_47, [
      _createElementVNode("div", _hoisted_48, [
        _cache[27] || (_cache[27] = _createElementVNode("div", { class: "sec-head__idx" }, [
          _createElementVNode("span", { class: "label" }, "§06.1 — The Wall")
        ], -1 /* CACHED */)),
        _cache[28] || (_cache[28] = _createElementVNode("div", { class: "sec-head__title" }, [
          _createElementVNode("h2", {
            class: "display",
            style: {"font-size":"clamp(48px,6vw,96px)"}
          }, [
            _createTextVNode("Voices from"),
            _createElementVNode("br"),
            _createTextVNode("the street.")
          ])
        ], -1 /* CACHED */)),
        _createElementVNode("div", _hoisted_49, "不記名留言・最新 " + _toDisplayString(_ctx.rows.length) + " 則", 1 /* TEXT */)
      ]),
      (!_ctx.rows.length && !_ctx.loading)
        ? (_openBlock(), _createElementBlock("p", _hoisted_50, "還沒有留言，成為第一個吧。"))
        : _createCommentVNode("v-if", true),
      _createElementVNode("div", _hoisted_51, [
        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.rows, (r) => {
          return (_openBlock(), _createElementBlock("article", {
            key: r._id,
            class: _normalizeClass(["note", { 'is-new': r._id === _ctx.newId }])
          }, [
            _createElementVNode("div", _hoisted_52, [
              _createElementVNode("span", {
                class: _normalizeClass(["tag", r.pledge ? 'tag--green' : ''])
              }, _toDisplayString(r.role) + _toDisplayString(r.pledge ? '・已承諾' : ''), 3 /* TEXT, CLASS */),
              _createElementVNode("span", _hoisted_53, _toDisplayString('★'.repeat(r.helpful)) + _toDisplayString('☆'.repeat(5 - r.helpful)), 1 /* TEXT */)
            ]),
            _createElementVNode("p", _hoisted_54, _toDisplayString(r.message), 1 /* TEXT */),
            _createElementVNode("div", _hoisted_55, [
              _createElementVNode("span", null, "— 匿名・" + _toDisplayString(_ctx.srcName(r.src)), 1 /* TEXT */),
              _createElementVNode("span", _hoisted_56, _toDisplayString(_ctx.timeAgo(r.createdAt)), 1 /* TEXT */)
            ])
          ], 2 /* CLASS */))
        }), 128 /* KEYED_FRAGMENT */))
      ])
    ])
  ], 64 /* STABLE_FRAGMENT */))
}
