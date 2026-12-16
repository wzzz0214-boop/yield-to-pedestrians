// 由 scripts/build-templates.js 自動產生，請勿手動修改
import { createElementVNode as _createElementVNode, renderList as _renderList, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, toDisplayString as _toDisplayString, normalizeClass as _normalizeClass, vModelText as _vModelText, withDirectives as _withDirectives, createCommentVNode as _createCommentVNode, createTextVNode as _createTextVNode } from "vue"

const _hoisted_1 = { class: "park-controls" }
const _hoisted_2 = { class: "park-controls__group" }
const _hoisted_3 = ["onClick"]
const _hoisted_4 = { class: "park-controls__group" }
const _hoisted_5 = { class: "search" }
const _hoisted_6 = { class: "park-layout" }
const _hoisted_7 = { class: "park-list" }
const _hoisted_8 = { class: "park-status mono" }
const _hoisted_9 = { class: "live" }
const _hoisted_10 = {
  key: 1,
  class: "empty",
  style: {"grid-column":"1/-1"}
}
const _hoisted_11 = ["onMouseenter"]
const _hoisted_12 = { class: "lot__top" }
const _hoisted_13 = { class: "lot__rank" }
const _hoisted_14 = { class: "lot__name" }
const _hoisted_15 = { class: "lot__addr" }
const _hoisted_16 = { class: "lot__nums" }
const _hoisted_17 = { key: 0 }
const _hoisted_18 = { key: 1 }
const _hoisted_19 = { key: 0 }
const _hoisted_20 = { key: 1 }
const _hoisted_21 = { class: "occ" }
const _hoisted_22 = ["aria-label"]
const _hoisted_23 = { class: "occ__lbl mono" }
const _hoisted_24 = { class: "lot__facts" }
const _hoisted_25 = { class: "walk" }
const _hoisted_26 = { class: "lot__actions" }
const _hoisted_27 = ["onClick"]
const _hoisted_28 = ["href"]

export function render(_ctx, _cache) {
  return (_openBlock(), _createElementBlock(_Fragment, null, [
    _createElementVNode("div", _hoisted_1, [
      _createElementVNode("div", _hoisted_2, [
        _cache[3] || (_cache[3] = _createElementVNode("span", { class: "mono" }, "Sort", -1 /* CACHED */)),
        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.sorts, (o) => {
          return (_openBlock(), _createElementBlock("button", {
            key: o.v,
            class: _normalizeClass(["chip chip--green", { 'is-active': _ctx.sort === o.v }]),
            onClick: $event => (_ctx.sort = o.v)
          }, _toDisplayString(o.t), 11 /* TEXT, CLASS, PROPS */, _hoisted_3))
        }), 128 /* KEYED_FRAGMENT */))
      ]),
      _createElementVNode("div", _hoisted_4, [
        _createElementVNode("label", _hoisted_5, [
          _cache[4] || (_cache[4] = _createElementVNode("span", { class: "sr-only" }, "搜尋停車場", -1 /* CACHED */)),
          _cache[5] || (_cache[5] = _createElementVNode("svg", {
            viewBox: "0 0 16 16",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.6"
          }, [
            _createElementVNode("circle", {
              cx: "7",
              cy: "7",
              r: "5.5"
            }),
            _createElementVNode("path", { d: "m11 11 4 4" })
          ], -1 /* CACHED */)),
          _withDirectives(_createElementVNode("input", {
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((_ctx.q) = $event)),
            type: "search",
            placeholder: "搜尋名稱或路名"
          }, null, 512 /* NEED_PATCH */), [
            [
              _vModelText,
              _ctx.q,
              void 0,
              { trim: true }
            ]
          ])
        ]),
        _createElementVNode("button", {
          class: _normalizeClass(["chip", { 'is-active': _ctx.usingGeo }]),
          onClick: _cache[1] || (_cache[1] = (...args) => (_ctx.locate && _ctx.locate(...args)))
        }, _toDisplayString(_ctx.geoMsg), 3 /* TEXT, CLASS */)
      ])
    ]),
    _createElementVNode("div", _hoisted_6, [
      _createElementVNode("div", _hoisted_7, [
        _createElementVNode("div", _hoisted_8, [
          _createElementVNode("span", _hoisted_9, _toDisplayString(_ctx.source === 'TDX' ? 'TDX 即時車位' : '模擬車位數') + " · 每 60 秒更新（下次 " + _toDisplayString(_ctx.countdown) + "s）", 1 /* TEXT */),
          _createElementVNode("span", null, "起點：" + _toDisplayString(_ctx.usingGeo ? '你的位置' : '一中街 × 育才街口') + " · " + _toDisplayString(_ctx.shown.length) + " 筆", 1 /* TEXT */)
        ]),
        (_ctx.loading)
          ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, _renderList(4, (i) => {
              return _createElementVNode("div", {
                class: "skeleton",
                style: {"height":"380px"},
                key: i
              })
            }), 64 /* STABLE_FRAGMENT */))
          : (!_ctx.shown.length)
            ? (_openBlock(), _createElementBlock("p", _hoisted_10, "找不到符合「" + _toDisplayString(_ctx.q) + "」的停車場", 1 /* TEXT */))
            : _createCommentVNode("v-if", true),
        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.shown, (p, i) => {
          return (_openBlock(), _createElementBlock("article", {
            key: p._id,
            class: _normalizeClass(["lot", { 'is-active': _ctx.active === p._id }]),
            onMouseenter: $event => (_ctx.hover(p)),
            onMouseleave: _cache[2] || (_cache[2] = $event => (_ctx.hover(null)))
          }, [
            _createElementVNode("div", _hoisted_12, [
              _createElementVNode("span", _hoisted_13, [
                _cache[6] || (_cache[6] = _createTextVNode("停車場 ", -1 /* CACHED */)),
                _createElementVNode("b", null, _toDisplayString(p.code), 1 /* TEXT */)
              ]),
              _createElementVNode("span", {
                class: _normalizeClass(["tag", p.simulated ? 'tag--yellow' : 'tag--green'])
              }, _toDisplayString(p.simulated ? '模擬數值' : 'TDX 即時'), 3 /* TEXT, CLASS */)
            ]),
            _createElementVNode("div", null, [
              _createElementVNode("h3", _hoisted_14, _toDisplayString(p.name), 1 /* TEXT */),
              _createElementVNode("p", _hoisted_15, _toDisplayString(p.address) + "・企劃書標示：" + _toDisplayString(p.proposalDistance), 1 /* TEXT */)
            ]),
            _createElementVNode("div", _hoisted_16, [
              _createElementVNode("div", {
                class: _normalizeClass(["lot__num", { 'is-low': p.carFree < 10 }])
              }, [
                _cache[7] || (_cache[7] = _createElementVNode("span", { class: "mono" }, "汽車剩餘", -1 /* CACHED */)),
                _createElementVNode("b", null, [
                  _createTextVNode(_toDisplayString(p.carFree), 1 /* TEXT */),
                  (p.carTotal)
                    ? (_openBlock(), _createElementBlock("small", _hoisted_17, "/" + _toDisplayString(p.carTotal), 1 /* TEXT */))
                    : (_openBlock(), _createElementBlock("small", _hoisted_18, " 格"))
                ])
              ], 2 /* CLASS */),
              _createElementVNode("div", {
                class: _normalizeClass(["lot__num", { 'is-low': p.scooterFree < 10 }])
              }, [
                _cache[8] || (_cache[8] = _createElementVNode("span", { class: "mono" }, "機車剩餘", -1 /* CACHED */)),
                _createElementVNode("b", null, [
                  _createTextVNode(_toDisplayString(p.scooterFree), 1 /* TEXT */),
                  (p.scooterTotal)
                    ? (_openBlock(), _createElementBlock("small", _hoisted_19, "/" + _toDisplayString(p.scooterTotal), 1 /* TEXT */))
                    : (_openBlock(), _createElementBlock("small", _hoisted_20, " 格"))
                ])
              ], 2 /* CLASS */)
            ]),
            _createElementVNode("div", _hoisted_21, [
              _createElementVNode("div", {
                class: "occ__bar",
                "aria-label": '使用率 ' + p.occupancy + '%'
              }, [
                (_openBlock(), _createElementBlock(_Fragment, null, _renderList(20, (n) => {
                  return _createElementVNode("i", {
                    key: n,
                    class: _normalizeClass({ on: n <= Math.round(p.occupancy / 5) })
                  }, null, 2 /* CLASS */)
                }), 64 /* STABLE_FRAGMENT */))
              ], 8 /* PROPS */, _hoisted_22),
              _createElementVNode("div", _hoisted_23, [
                _cache[9] || (_cache[9] = _createElementVNode("span", null, "使用率", -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(p.occupancy) + "%", 1 /* TEXT */)
              ])
            ]),
            _createElementVNode("div", _hoisted_24, [
              _createElementVNode("div", null, [
                _cache[11] || (_cache[11] = _createElementVNode("span", { class: "mono" }, "步行", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_25, [
                  _createTextVNode(_toDisplayString(p.walkMin), 1 /* TEXT */),
                  _cache[10] || (_cache[10] = _createElementVNode("small", { class: "mono" }, " MIN", -1 /* CACHED */))
                ])
              ]),
              _createElementVNode("div", null, [
                _cache[12] || (_cache[12] = _createElementVNode("span", { class: "mono" }, "距離", -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(p.distance >= 1000 ? (p.distance / 1000).toFixed(1) + ' km' : p.distance + ' m'), 1 /* TEXT */)
              ]),
              _createElementVNode("div", null, [
                _cache[13] || (_cache[13] = _createElementVNode("span", { class: "mono" }, "費率", -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(p.rate), 1 /* TEXT */)
              ])
            ]),
            _createElementVNode("div", _hoisted_26, [
              _createElementVNode("button", {
                class: "btn btn--green",
                onClick: $event => (_ctx.focus(p))
              }, "在地圖上看", 8 /* PROPS */, _hoisted_27),
              _createElementVNode("a", {
                class: "btn btn--ghost",
                href: _ctx.navUrl(p),
                target: "_blank",
                rel: "noopener"
              }, [...(_cache[14] || (_cache[14] = [
                _createTextVNode("導航 ", -1 /* CACHED */),
                _createElementVNode("span", { class: "arr" }, "↗", -1 /* CACHED */)
              ]))], 8 /* PROPS */, _hoisted_28)
            ])
          ], 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_11))
        }), 128 /* KEYED_FRAGMENT */))
      ]),
      _cache[15] || (_cache[15] = _createElementVNode("aside", {
        class: "park-side",
        "aria-label": "停車場地圖"
      }, [
        _createElementVNode("div", { id: "pmap" })
      ], -1 /* CACHED */))
    ])
  ], 64 /* STABLE_FRAGMENT */))
}
