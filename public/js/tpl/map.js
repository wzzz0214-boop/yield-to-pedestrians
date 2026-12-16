// 由 scripts/build-templates.js 自動產生，請勿手動修改
import { createElementVNode as _createElementVNode, toDisplayString as _toDisplayString, renderList as _renderList, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, normalizeClass as _normalizeClass, createCommentVNode as _createCommentVNode, createTextVNode as _createTextVNode, withModifiers as _withModifiers, withKeys as _withKeys, vModelCheckbox as _vModelCheckbox, withDirectives as _withDirectives, createStaticVNode as _createStaticVNode } from "vue"

const _hoisted_1 = {
  class: "mapapp__panel",
  "aria-label": "熱點清單"
}
const _hoisted_2 = { class: "mapapp__head" }
const _hoisted_3 = { class: "mapapp__sum" }
const _hoisted_4 = { style: {"text-align":"right"} }
const _hoisted_5 = {
  class: "filters",
  style: {"justify-content":"flex-end","margin-top":"6px"}
}
const _hoisted_6 = ["onClick"]
const _hoisted_7 = {
  class: "mapapp__list",
  ref: "list",
  "data-lenis-prevent": ""
}
const _hoisted_8 = {
  key: 0,
  style: {"padding":"24px","display":"grid","gap":"12px"}
}
const _hoisted_9 = {
  key: 1,
  class: "empty",
  style: {"margin":"24px"}
}
const _hoisted_10 = ["data-id", "onClick", "onKeydown"]
const _hoisted_11 = { class: "hs__top" }
const _hoisted_12 = { class: "mono t-dim" }
const _hoisted_13 = ["aria-label"]
const _hoisted_14 = { class: "hs__name" }
const _hoisted_15 = { class: "hs__meta" }
const _hoisted_16 = { class: "tag tag--red" }
const _hoisted_17 = { class: "hs__count" }
const _hoisted_18 = {
  key: 0,
  class: "hs__detail"
}
const _hoisted_19 = { class: "hs__detail-in" }
const _hoisted_20 = { class: "hs__rule" }
const _hoisted_21 = {
  class: "mono t-dim",
  style: {"text-transform":"none"}
}
const _hoisted_22 = {
  class: "mono t-dim",
  style: {"text-transform":"none"}
}
const _hoisted_23 = { class: "hs__actions" }
const _hoisted_24 = ["disabled", "onClick"]
const _hoisted_25 = ["href"]
const _hoisted_26 = { class: "mapapp__map" }
const _hoisted_27 = { class: "map-hud map-hud--tl mono" }
const _hoisted_28 = { class: "map-hud map-hud--bl" }
const _hoisted_29 = { class: "map-toggle" }

export function render(_ctx, _cache) {
  return (_openBlock(), _createElementBlock(_Fragment, null, [
    _createElementVNode("aside", _hoisted_1, [
      _createElementVNode("div", _hoisted_2, [
        _createElementVNode("div", _hoisted_3, [
          _createElementVNode("div", null, [
            _cache[2] || (_cache[2] = _createElementVNode("span", { class: "mono t-dim" }, "核心違停熱點", -1 /* CACHED */)),
            _cache[3] || (_cache[3] = _createElementVNode("br", null, null, -1 /* CACHED */)),
            _createElementVNode("b", null, _toDisplayString(String(_ctx.hotspots.length).padStart(2, '0')), 1 /* TEXT */)
          ]),
          _createElementVNode("div", _hoisted_4, [
            _cache[4] || (_cache[4] = _createElementVNode("span", { class: "mono t-dim" }, "車種", -1 /* CACHED */)),
            _createElementVNode("div", _hoisted_5, [
              (_openBlock(), _createElementBlock(_Fragment, null, _renderList(['全部', '汽車', '機車'], (o) => {
                return _createElementVNode("button", {
                  key: o,
                  class: _normalizeClass(["chip", { 'is-active': _ctx.vehicle === o }]),
                  onClick: $event => (_ctx.vehicle = o)
                }, _toDisplayString(o), 11 /* TEXT, CLASS, PROPS */, _hoisted_6)
              }), 64 /* STABLE_FRAGMENT */))
            ])
          ])
        ])
      ]),
      _createElementVNode("div", _hoisted_7, [
        (_ctx.loading)
          ? (_openBlock(), _createElementBlock("div", _hoisted_8, [
              (_openBlock(), _createElementBlock(_Fragment, null, _renderList(3, (i) => {
                return _createElementVNode("div", {
                  class: "skeleton",
                  style: {"height":"84px"},
                  key: i
                })
              }), 64 /* STABLE_FRAGMENT */))
            ]))
          : (_ctx.error)
            ? (_openBlock(), _createElementBlock("p", _hoisted_9, "資料載入失敗：" + _toDisplayString(_ctx.error), 1 /* TEXT */))
            : _createCommentVNode("v-if", true),
        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.filtered, (h) => {
          return (_openBlock(), _createElementBlock("div", {
            key: h._id,
            class: _normalizeClass(["hs", { 'is-active': _ctx.active === h._id }]),
            "data-id": h._id,
            role: "button",
            tabindex: "0",
            onClick: $event => (_ctx.select(h, true)),
            onKeydown: _withKeys($event => (_ctx.select(h, true)), ["enter"])
          }, [
            _createElementVNode("div", _hoisted_11, [
              _createElementVNode("span", _hoisted_12, _toDisplayString(h.code) + "・" + _toDisplayString(h.road), 1 /* TEXT */),
              _createElementVNode("span", {
                class: "sev",
                "aria-label": '風險 ' + h.severity
              }, [
                (_openBlock(), _createElementBlock(_Fragment, null, _renderList(3, (n) => {
                  return _createElementVNode("i", {
                    key: n,
                    class: _normalizeClass({ on: n <= h.severity })
                  }, null, 2 /* CLASS */)
                }), 64 /* STABLE_FRAGMENT */))
              ], 8 /* PROPS */, _hoisted_13)
            ]),
            _createElementVNode("div", null, [
              _createElementVNode("div", _hoisted_14, _toDisplayString(h.name), 1 /* TEXT */),
              _createElementVNode("div", _hoisted_15, [
                _createElementVNode("span", _hoisted_16, _toDisplayString(h.issue), 1 /* TEXT */),
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(h.vehicles, (v) => {
                  return (_openBlock(), _createElementBlock("span", {
                    class: "tag",
                    key: v
                  }, _toDisplayString(v), 1 /* TEXT */))
                }), 128 /* KEYED_FRAGMENT */))
              ])
            ]),
            _createElementVNode("div", _hoisted_17, [
              _createElementVNode("b", null, _toDisplayString(h.reports), 1 /* TEXT */),
              _cache[5] || (_cache[5] = _createElementVNode("span", { class: "mono t-dim" }, "回報", -1 /* CACHED */))
            ]),
            (_ctx.active === h._id)
              ? (_openBlock(), _createElementBlock("div", _hoisted_18, [
                  _createElementVNode("div", _hoisted_19, [
                    _createElementVNode("p", null, _toDisplayString(h.note), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_20, [
                      _cache[6] || (_cache[6] = _createElementVNode("span", { class: "mono" }, "RULE", -1 /* CACHED */)),
                      _createTextVNode(_toDisplayString(h.rule), 1 /* TEXT */)
                    ]),
                    _createElementVNode("p", _hoisted_21, "觀察時段：" + _toDisplayString(h.peak), 1 /* TEXT */),
                    _createElementVNode("p", _hoisted_22, "最近合法停車場：" + _toDisplayString(_ctx.nearest(h)), 1 /* TEXT */),
                    _createElementVNode("div", _hoisted_23, [
                      _createElementVNode("button", {
                        class: "btn btn--red",
                        disabled: _ctx.reported.includes(h._id),
                        onClick: _withModifiers($event => (_ctx.report(h)), ["stop"])
                      }, _toDisplayString(_ctx.reported.includes(h._id) ? '已回報 ✓' : '我也看到了 +1'), 9 /* TEXT, PROPS */, _hoisted_24),
                      _createElementVNode("a", {
                        class: "btn btn--ghost",
                        href: '/video?film=' + h.film,
                        onClick: _cache[0] || (_cache[0] = _withModifiers(() => {}, ["stop"]))
                      }, [
                        _createTextVNode("看第 " + _toDisplayString(h.film) + " 支短片 ", 1 /* TEXT */),
                        _cache[7] || (_cache[7] = _createElementVNode("span", { class: "arr" }, "→", -1 /* CACHED */))
                      ], 8 /* PROPS */, _hoisted_25)
                    ])
                  ])
                ]))
              : _createCommentVNode("v-if", true)
          ], 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_10))
        }), 128 /* KEYED_FRAGMENT */))
      ], 512 /* NEED_PATCH */)
    ]),
    _createElementVNode("div", _hoisted_26, [
      _cache[12] || (_cache[12] = _createElementVNode("div", {
        id: "map",
        "aria-label": "一中商圈違停熱點與合法停車場地圖"
      }, null, -1 /* CACHED */)),
      _createElementVNode("div", _hoisted_27, [
        _cache[8] || (_cache[8] = _createElementVNode("span", null, "CENTER 一中街 × 育才街口", -1 /* CACHED */)),
        _createElementVNode("span", null, _toDisplayString(_ctx.center), 1 /* TEXT */),
        _createElementVNode("span", null, "ZOOM " + _toDisplayString(_ctx.zoom), 1 /* TEXT */)
      ]),
      _createElementVNode("div", _hoisted_28, [
        _cache[11] || (_cache[11] = _createStaticVNode("<div class=\"legend-row\"><i></i>違停熱點（示意位置）</div><div class=\"legend-row\"><i class=\"sq\"></i>合法停車場（A–E）</div><div class=\"legend-row\"><i class=\"ring\"></i>步行圈 250 m／500 m</div><div class=\"legend-row\"><i class=\"dash\"></i>步行導引動線</div>", 4)),
        _createElementVNode("label", _hoisted_29, [
          _withDirectives(_createElementVNode("input", {
            type: "checkbox",
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((_ctx.showRoutes) = $event)),
            class: "sr-only"
          }, null, 512 /* NEED_PATCH */), [
            [_vModelCheckbox, _ctx.showRoutes]
          ]),
          _cache[9] || (_cache[9] = _createElementVNode("span", { class: "switch" }, null, -1 /* CACHED */)),
          _cache[10] || (_cache[10] = _createTextVNode("顯示導引動線", -1 /* CACHED */))
        ])
      ])
    ])
  ], 64 /* STABLE_FRAGMENT */))
}
