// 由 scripts/build-templates.js 自動產生，請勿手動修改
import { toDisplayString as _toDisplayString, createElementVNode as _createElementVNode, createTextVNode as _createTextVNode, normalizeClass as _normalizeClass, renderList as _renderList, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, createCommentVNode as _createCommentVNode } from "vue"

const _hoisted_1 = {
  class: "modes",
  role: "tablist",
  "aria-label": "定位方式"
}
const _hoisted_2 = ["aria-selected"]
const _hoisted_3 = ["aria-selected"]
const _hoisted_4 = {
  key: 0,
  class: "scenarios"
}
const _hoisted_5 = { class: "filters" }
const _hoisted_6 = ["onClick"]
const _hoisted_7 = {
  key: 1,
  class: "scenarios"
}
const _hoisted_8 = {
  key: 0,
  class: "hint"
}
const _hoisted_9 = {
  key: 1,
  class: "hint"
}
const _hoisted_10 = { class: "ztop" }
const _hoisted_11 = ["onClick"]
const _hoisted_12 = { class: "zrow__name" }
const _hoisted_13 = { class: "zrow__n" }
const _hoisted_14 = {
  key: 0,
  class: "warn",
  role: "alertdialog",
  "aria-labelledby": "warnTitle"
}
const _hoisted_15 = { class: "warn__card" }
const _hoisted_16 = { key: 0 }
const _hoisted_17 = { class: "warn__zone" }
const _hoisted_18 = { class: "tag tag--red" }
const _hoisted_19 = { class: "warn__stats" }
const _hoisted_20 = {
  key: 0,
  class: "warn__lot"
}
const _hoisted_21 = { class: "pk__code" }
const _hoisted_22 = { class: "warn__actions" }
const _hoisted_23 = { key: 1 }
const _hoisted_24 = { class: "warn__text t-muted" }
const _hoisted_25 = { class: "warn__actions" }
const _hoisted_26 = {
  key: 1,
  class: "navcard"
}
const _hoisted_27 = { class: "t-muted" }
const _hoisted_28 = ["href"]
const _hoisted_29 = {
  key: 2,
  class: "filmpop",
  role: "dialog",
  "aria-label": "情境同理短影音"
}
const _hoisted_30 = { class: "filmpop__card" }
const _hoisted_31 = {
  class: "filmpop__player",
  ref: "filmEl"
}

export function render(_ctx, _cache) {
  return (_openBlock(), _createElementBlock(_Fragment, null, [
    _createElementVNode("aside", {
      class: _normalizeClass(["cpanel", { 'is-collapsed': _ctx.collapsed }]),
      "aria-label": "停車前檢查"
    }, [
      _createElementVNode("button", {
        class: "cpanel__toggle mono",
        onClick: _cache[0] || (_cache[0] = $event => (_ctx.collapsed = !_ctx.collapsed))
      }, _toDisplayString(_ctx.collapsed ? '展開 ▲' : '收合 ▼'), 1 /* TEXT */),
      _cache[19] || (_cache[19] = _createElementVNode("div", { class: "cpanel__head" }, [
        _createElementVNode("span", { class: "label label--red" }, "§03 — Park Check"),
        _createElementVNode("h1", { class: "cpanel__title" }, [
          _createTextVNode("停車前"),
          _createElementVNode("br"),
          _createTextVNode("檢查地圖")
        ]),
        _createElementVNode("p", { class: "cpanel__lead" }, [
          _createTextVNode("停在禁停區時，系統會問你："),
          _createElementVNode("b", null, "確定要在這裡停車嗎？"),
          _createTextVNode("並告訴你這裡已經開了多少張罰單、最近的合法停車場在哪。")
        ])
      ], -1 /* CACHED */)),
      _createElementVNode("div", _hoisted_1, [
        _createElementVNode("button", {
          class: _normalizeClass(["mode", { 'is-on': _ctx.mode === 'demo' }]),
          role: "tab",
          "aria-selected": _ctx.mode === 'demo',
          onClick: _cache[1] || (_cache[1] = $event => (_ctx.setMode('demo')))
        }, [...(_cache[12] || (_cache[12] = [
          _createElementVNode("b", null, "示範模式", -1 /* CACHED */),
          _createElementVNode("span", null, "拖曳車子模擬停車", -1 /* CACHED */)
        ]))], 10 /* CLASS, PROPS */, _hoisted_2),
        _createElementVNode("button", {
          class: _normalizeClass(["mode", { 'is-on': _ctx.mode === 'live' }]),
          role: "tab",
          "aria-selected": _ctx.mode === 'live',
          onClick: _cache[2] || (_cache[2] = $event => (_ctx.setMode('live')))
        }, [...(_cache[13] || (_cache[13] = [
          _createElementVNode("b", null, "即時定位", -1 /* CACHED */),
          _createElementVNode("span", null, "開車到一中商圈時使用", -1 /* CACHED */)
        ]))], 10 /* CLASS, PROPS */, _hoisted_3)
      ]),
      (_ctx.mode === 'demo')
        ? (_openBlock(), _createElementBlock("div", _hoisted_4, [
            _cache[14] || (_cache[14] = _createElementVNode("span", { class: "mono t-dim" }, "快速情境", -1 /* CACHED */)),
            _createElementVNode("div", _hoisted_5, [
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.scenarios, (s) => {
                return (_openBlock(), _createElementBlock("button", {
                  key: s.code,
                  class: "chip",
                  onClick: $event => (_ctx.jump(s))
                }, _toDisplayString(s.label), 9 /* TEXT, PROPS */, _hoisted_6))
              }), 128 /* KEYED_FRAGMENT */))
            ]),
            _cache[15] || (_cache[15] = _createElementVNode("p", { class: "hint" }, [
              _createTextVNode("也可以直接拖曳地圖上的 "),
              _createElementVNode("b", null, "🚗"),
              _createTextVNode("，放開後停留 3 秒即視為停車。")
            ], -1 /* CACHED */))
          ]))
        : (_openBlock(), _createElementBlock("div", _hoisted_7, [
            (_ctx.geoErr)
              ? (_openBlock(), _createElementBlock("p", _hoisted_8, _toDisplayString(_ctx.geoErr), 1 /* TEXT */))
              : (_openBlock(), _createElementBlock("p", _hoisted_9, "定位中的車輛若在禁停區內停留約 20 秒（幾乎沒有移動），就會跳出提醒。網頁需保持開啟。"))
          ])),
      _createElementVNode("div", {
        class: _normalizeClass(["status", 'is-' + _ctx.status.level]),
        "aria-live": "polite"
      }, [
        _cache[16] || (_cache[16] = _createElementVNode("span", { class: "status__dot" }, null, -1 /* CACHED */)),
        _createElementVNode("div", null, [
          _createElementVNode("b", null, _toDisplayString(_ctx.status.title), 1 /* TEXT */),
          _createElementVNode("span", null, _toDisplayString(_ctx.status.text), 1 /* TEXT */)
        ])
      ], 2 /* CLASS */),
      _createElementVNode("div", _hoisted_10, [
        _cache[18] || (_cache[18] = _createElementVNode("div", { class: "ztop__head" }, [
          _createElementVNode("span", { class: "mono t-dim" }, "罰單最多的禁停區"),
          _createElementVNode("span", { class: "tag tag--yellow" }, "示意數據")
        ], -1 /* CACHED */)),
        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.topZones, (z) => {
          return (_openBlock(), _createElementBlock("button", {
            key: z.code,
            class: "zrow",
            onClick: $event => (_ctx.focusZone(z))
          }, [
            _createElementVNode("span", {
              class: _normalizeClass(["zrow__type", 't-' + z.type])
            }, _toDisplayString(_ctx.typeName[z.type]), 3 /* TEXT, CLASS */),
            _createElementVNode("span", _hoisted_12, _toDisplayString(z.name), 1 /* TEXT */),
            _createElementVNode("span", _hoisted_13, [
              _createElementVNode("b", null, _toDisplayString(z.tickets30d), 1 /* TEXT */),
              _cache[17] || (_cache[17] = _createElementVNode("small", null, "張／30 天", -1 /* CACHED */))
            ])
          ], 8 /* PROPS */, _hoisted_11))
        }), 128 /* KEYED_FRAGMENT */))
      ]),
      _cache[20] || (_cache[20] = _createElementVNode("p", { class: "cpanel__fine mono" }, "禁停範圍為依現場標線推估的示意範圍；罰單數為示意數據，提案通過後改接臺中市政府交通局舉發統計。實際規定以現場標線、標誌為準。", -1 /* CACHED */))
    ], 2 /* CLASS */),
    (_ctx.warn)
      ? (_openBlock(), _createElementBlock("div", _hoisted_14, [
          _createElementVNode("div", _hoisted_15, [
            (_ctx.warnStep === 1)
              ? (_openBlock(), _createElementBlock("div", _hoisted_16, [
                  _cache[24] || (_cache[24] = _createElementVNode("div", { class: "warn__top" }, [
                    _createElementVNode("span", {
                      class: "warn__icon",
                      "aria-hidden": "true"
                    }, "!"),
                    _createElementVNode("span", { class: "mono" }, "偵測到你停在禁停區")
                  ], -1 /* CACHED */)),
                  _cache[25] || (_cache[25] = _createElementVNode("h2", { id: "warnTitle" }, "確定要在這裡停車嗎？", -1 /* CACHED */)),
                  _createElementVNode("p", _hoisted_17, [
                    _createElementVNode("b", null, _toDisplayString(_ctx.warn.zone.name), 1 /* TEXT */),
                    _createElementVNode("span", _hoisted_18, _toDisplayString(_ctx.warn.zone.rule), 1 /* TEXT */)
                  ]),
                  _createElementVNode("div", _hoisted_19, [
                    _createElementVNode("div", null, [
                      _createElementVNode("b", null, _toDisplayString(_ctx.warn.zone.tickets30d), 1 /* TEXT */),
                      _cache[21] || (_cache[21] = _createElementVNode("span", null, [
                        _createTextVNode("張罰單"),
                        _createElementVNode("br"),
                        _createTextVNode("近 30 天")
                      ], -1 /* CACHED */))
                    ]),
                    _createElementVNode("div", null, [
                      _createElementVNode("b", null, _toDisplayString(_ctx.warn.zone.ticketsYear), 1 /* TEXT */),
                      _cache[22] || (_cache[22] = _createElementVNode("span", null, [
                        _createTextVNode("張罰單"),
                        _createElementVNode("br"),
                        _createTextVNode("近一年")
                      ], -1 /* CACHED */))
                    ])
                  ]),
                  _cache[26] || (_cache[26] = _createElementVNode("p", { class: "warn__sim mono" }, "示意數據・提案通過後由交通局提供", -1 /* CACHED */)),
                  (_ctx.warn.lot)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_20, [
                        _createElementVNode("span", _hoisted_21, _toDisplayString(_ctx.warn.lot.code), 1 /* TEXT */),
                        _createElementVNode("div", null, [
                          _createElementVNode("b", null, _toDisplayString(_ctx.warn.lot.name), 1 /* TEXT */),
                          _createElementVNode("span", null, "最近的合法停車場・約 " + _toDisplayString(_ctx.warn.lot.distance) + " m・步行約 " + _toDisplayString(_ctx.warn.lot.walkMin) + " 分", 1 /* TEXT */)
                        ])
                      ]))
                    : _createCommentVNode("v-if", true),
                  _createElementVNode("div", _hoisted_22, [
                    _createElementVNode("button", {
                      class: "btn btn--green btn--block",
                      onClick: _cache[3] || (_cache[3] = (...args) => (_ctx.redirect && _ctx.redirect(...args)))
                    }, [...(_cache[23] || (_cache[23] = [
                      _createTextVNode("帶我去合法停車場 ", -1 /* CACHED */),
                      _createElementVNode("span", { class: "arr" }, "→", -1 /* CACHED */)
                    ]))]),
                    _createElementVNode("button", {
                      class: "btn btn--ghost btn--block",
                      onClick: _cache[4] || (_cache[4] = (...args) => (_ctx.openFilm && _ctx.openFilm(...args)))
                    }, "看 30 秒：為什麼不能停這裡"),
                    _createElementVNode("button", {
                      class: "warn__insist",
                      onClick: _cache[5] || (_cache[5] = $event => (_ctx.warnStep = 2))
                    }, "仍要停在這裡")
                  ])
                ]))
              : (_openBlock(), _createElementBlock("div", _hoisted_23, [
                  _cache[29] || (_cache[29] = _createElementVNode("div", { class: "warn__top" }, [
                    _createElementVNode("span", {
                      class: "warn__icon",
                      "aria-hidden": "true"
                    }, "!"),
                    _createElementVNode("span", { class: "mono" }, "提醒你")
                  ], -1 /* CACHED */)),
                  _cache[30] || (_cache[30] = _createElementVNode("h2", null, "若在這裡被開單…", -1 /* CACHED */)),
                  _cache[31] || (_cache[31] = _createElementVNode("p", { class: "warn__text" }, [
                    _createTextVNode("線上繳費前，必須"),
                    _createElementVNode("b", null, "完整觀看 30 秒情境同理短影音"),
                    _createTextVNode("（不可略過、不可快轉），看完才能繳費；被拖吊則需在保管場看完才能領車。")
                  ], -1 /* CACHED */)),
                  _createElementVNode("p", _hoisted_24, "多走 " + _toDisplayString(_ctx.warn.lot ? _ctx.warn.lot.walkMin : 3) + " 分鐘到 " + _toDisplayString(_ctx.warn.lot ? _ctx.warn.lot.name : '合法停車場') + "，就不必經歷這些。", 1 /* TEXT */),
                  _createElementVNode("div", _hoisted_25, [
                    _createElementVNode("button", {
                      class: "btn btn--green btn--block",
                      onClick: _cache[6] || (_cache[6] = (...args) => (_ctx.redirect && _ctx.redirect(...args)))
                    }, [...(_cache[27] || (_cache[27] = [
                      _createTextVNode("好，我改停合法停車場 ", -1 /* CACHED */),
                      _createElementVNode("span", { class: "arr" }, "→", -1 /* CACHED */)
                    ]))]),
                    _cache[28] || (_cache[28] = _createElementVNode("a", {
                      class: "btn btn--ghost btn--block",
                      href: "/ticket-demo"
                    }, "看罰單繳費流程示意", -1 /* CACHED */)),
                    _createElementVNode("button", {
                      class: "warn__insist",
                      onClick: _cache[7] || (_cache[7] = (...args) => (_ctx.insist && _ctx.insist(...args)))
                    }, "我知道了，仍要停")
                  ])
                ]))
          ])
        ]))
      : _createCommentVNode("v-if", true),
    (_ctx.route)
      ? (_openBlock(), _createElementBlock("div", _hoisted_26, [
          _createElementVNode("div", null, [
            _cache[32] || (_cache[32] = _createElementVNode("span", { class: "mono t-green" }, "前往合法停車場", -1 /* CACHED */)),
            _createElementVNode("b", null, _toDisplayString(_ctx.route.lot.code) + "・" + _toDisplayString(_ctx.route.lot.name), 1 /* TEXT */),
            _createElementVNode("span", _hoisted_27, "約 " + _toDisplayString(_ctx.route.lot.distance) + " m・步行約 " + _toDisplayString(_ctx.route.lot.walkMin) + " 分（虛線為直線示意）", 1 /* TEXT */)
          ]),
          _createElementVNode("a", {
            class: "btn btn--green",
            href: _ctx.navUrl(_ctx.route.lot),
            target: "_blank",
            rel: "noopener",
            onClick: _cache[8] || (_cache[8] = (...args) => (_ctx.trackNav && _ctx.trackNav(...args)))
          }, [...(_cache[33] || (_cache[33] = [
            _createTextVNode("Google Maps 導航 ", -1 /* CACHED */),
            _createElementVNode("span", { class: "arr" }, "↗", -1 /* CACHED */)
          ]))], 8 /* PROPS */, _hoisted_28),
          _createElementVNode("button", {
            class: "navcard__x",
            "aria-label": "關閉",
            onClick: _cache[9] || (_cache[9] = (...args) => (_ctx.clearRoute && _ctx.clearRoute(...args)))
          }, "✕")
        ]))
      : _createCommentVNode("v-if", true),
    (_ctx.filmOpen)
      ? (_openBlock(), _createElementBlock("div", _hoisted_29, [
          _createElementVNode("div", _hoisted_30, [
            _createElementVNode("button", {
              class: "filmpop__x",
              "aria-label": "關閉",
              onClick: _cache[10] || (_cache[10] = (...args) => (_ctx.closeFilm && _ctx.closeFilm(...args)))
            }, "✕"),
            _cache[35] || (_cache[35] = _createElementVNode("span", { class: "mono t-red" }, "為什麼不能停這裡", -1 /* CACHED */)),
            _createElementVNode("div", _hoisted_31, null, 512 /* NEED_PATCH */),
            _createElementVNode("button", {
              class: "btn btn--green btn--block",
              onClick: _cache[11] || (_cache[11] = $event => {_ctx.closeFilm(); _ctx.redirect()})
            }, [...(_cache[34] || (_cache[34] = [
              _createTextVNode("改停合法停車場 ", -1 /* CACHED */),
              _createElementVNode("span", { class: "arr" }, "→", -1 /* CACHED */)
            ]))])
          ])
        ]))
      : _createCommentVNode("v-if", true)
  ], 64 /* STABLE_FRAGMENT */))
}
