// 由 scripts/build-templates.js 自動產生，請勿手動修改
import { createElementVNode as _createElementVNode, normalizeClass as _normalizeClass, renderList as _renderList, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, toDisplayString as _toDisplayString, createTextVNode as _createTextVNode, createCommentVNode as _createCommentVNode, vShow as _vShow, withDirectives as _withDirectives } from "vue"

const _hoisted_1 = { class: "tdemo__flow" }
const _hoisted_2 = { class: "flow" }
const _hoisted_3 = { class: "sim-ctrl" }
const _hoisted_4 = { class: "loc-grid" }
const _hoisted_5 = ["onClick", "disabled"]
const _hoisted_6 = ["disabled"]
const _hoisted_7 = { class: "tdemo__device" }
const _hoisted_8 = { class: "sim-page" }
const _hoisted_9 = { class: "sim-head" }
const _hoisted_10 = { class: "mono" }
const _hoisted_11 = {
  key: 0,
  class: "sim-empty"
}
const _hoisted_12 = { class: "sim-watch" }
const _hoisted_13 = {
  class: "sim-player",
  ref: "playerEl"
}
const _hoisted_14 = {
  key: 0,
  class: "sim-gate"
}
const _hoisted_15 = {
  key: 1,
  class: "sim-cert"
}
const _hoisted_16 = {
  key: 2,
  class: "sim-fine",
  style: {"color":"#B42335"}
}
const _hoisted_17 = ["disabled"]
const _hoisted_18 = {
  key: 1,
  class: "sim-done"
}
const _hoisted_19 = { class: "mono" }
const _hoisted_20 = { class: "mono" }

export function render(_ctx, _cache) {
  return (_openBlock(), _createElementBlock(_Fragment, null, [
    _createElementVNode("div", _hoisted_1, [
      _cache[9] || (_cache[9] = _createElementVNode("span", { class: "label" }, "繳費流程", -1 /* CACHED */)),
      _createElementVNode("ol", _hoisted_2, [
        _createElementVNode("li", {
          class: _normalizeClass({ on: _ctx.stage >= 1 })
        }, [...(_cache[3] || (_cache[3] = [
          _createElementVNode("b", null, "01", -1 /* CACHED */),
          _createElementVNode("span", null, "違停舉發", -1 /* CACHED */),
          _createElementVNode("small", null, "罰單違規地點屬北區三民路、一中街、育才街、太平路等路段", -1 /* CACHED */)
        ]))], 2 /* CLASS */),
        _createElementVNode("li", {
          class: _normalizeClass({ on: _ctx.stage >= 2 })
        }, [...(_cache[4] || (_cache[4] = [
          _createElementVNode("b", null, "02", -1 /* CACHED */),
          _createElementVNode("span", null, "地理圍欄判定", -1 /* CACHED */),
          _createElementVNode("small", null, "依「違規地點代碼」判定，只有一中商圈案件需要觀看", -1 /* CACHED */)
        ]))], 2 /* CLASS */),
        _createElementVNode("li", {
          class: _normalizeClass({ on: _ctx.stage >= 3 })
        }, [...(_cache[5] || (_cache[5] = [
          _createElementVNode("b", null, "03", -1 /* CACHED */),
          _createElementVNode("span", null, "繳費前強制觀看 30 秒", -1 /* CACHED */),
          _createElementVNode("small", null, "不可略過、不可快轉；伺服器確認看完才核發觀看憑證", -1 /* CACHED */)
        ]))], 2 /* CLASS */),
        _createElementVNode("li", {
          class: _normalizeClass({ on: _ctx.stage >= 4 })
        }, [...(_cache[6] || (_cache[6] = [
          _createElementVNode("b", null, "04", -1 /* CACHED */),
          _createElementVNode("span", null, "驗證憑證・完成繳費", -1 /* CACHED */),
          _createElementVNode("small", null, "憑證通過後「確認繳費」按鈕才會開啟", -1 /* CACHED */)
        ]))], 2 /* CLASS */)
      ]),
      _createElementVNode("div", _hoisted_3, [
        _cache[8] || (_cache[8] = _createElementVNode("span", { class: "mono t-dim" }, "模擬一張罰單的違規地點", -1 /* CACHED */)),
        _createElementVNode("div", _hoisted_4, [
          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.locations, (l) => {
            return (_openBlock(), _createElementBlock("button", {
              key: l.road,
              class: _normalizeClass(["loc", { 'is-on': _ctx.loc.road === l.road, out: !l.expect }]),
              onClick: $event => (_ctx.pick(l)),
              disabled: _ctx.stage === 3 && !_ctx.cert
            }, [
              _createElementVNode("span", null, _toDisplayString(l.district), 1 /* TEXT */),
              _createElementVNode("b", null, _toDisplayString(l.road), 1 /* TEXT */),
              _createElementVNode("small", null, _toDisplayString(l.expect ? '一中商圈・需觀看' : '商圈外・免觀看'), 1 /* TEXT */)
            ], 10 /* CLASS, PROPS */, _hoisted_5))
          }), 128 /* KEYED_FRAGMENT */))
        ]),
        _createElementVNode("button", {
          class: "btn btn--red",
          onClick: _cache[0] || (_cache[0] = (...args) => (_ctx.start && _ctx.start(...args))),
          disabled: _ctx.busy || _ctx.stage === 3
        }, [
          _createTextVNode(_toDisplayString(_ctx.busy ? '判定中…' : '前往繳費') + " ", 1 /* TEXT */),
          _cache[7] || (_cache[7] = _createElementVNode("span", { class: "arr" }, "→", -1 /* CACHED */))
        ], 8 /* PROPS */, _hoisted_6),
        (_ctx.result)
          ? (_openBlock(), _createElementBlock("p", {
              key: 0,
              class: _normalizeClass(["geo-result", _ctx.result.inside ? 'in' : 'out'])
            }, [
              _createElementVNode("b", null, _toDisplayString(_ctx.result.inside ? '⚠ 需先完整觀看 30 秒' : '— 免觀看，直接繳費'), 1 /* TEXT */),
              _createTextVNode(_toDisplayString(_ctx.result.reason), 1 /* TEXT */)
            ], 2 /* CLASS */))
          : _createCommentVNode("v-if", true)
      ])
    ]),
    _createElementVNode("div", _hoisted_7, [
      _cache[25] || (_cache[25] = _createElementVNode("div", { class: "sim-banner mono" }, "情境模擬・非任何政府機關官方頁面・不含真實罰單資料", -1 /* CACHED */)),
      _createElementVNode("div", _hoisted_8, [
        _createElementVNode("div", _hoisted_9, [
          _cache[10] || (_cache[10] = _createElementVNode("span", { class: "sim-logo" }, "罰單線上繳費（示意）", -1 /* CACHED */)),
          _createElementVNode("span", _hoisted_10, "STEP " + _toDisplayString(Math.max(1, Math.min(_ctx.stage, 4))) + " / 4", 1 /* TEXT */)
        ]),
        (_ctx.stage < 3)
          ? (_openBlock(), _createElementBlock("div", _hoisted_11, [...(_cache[11] || (_cache[11] = [
              _createElementVNode("p", null, "選擇左邊的違規地點，按「前往繳費」。", -1 /* CACHED */)
            ]))]))
          : _createCommentVNode("v-if", true),
        _withDirectives(_createElementVNode("div", _hoisted_12, [
          _cache[16] || (_cache[16] = _createElementVNode("p", { class: "sim-watch__h" }, [
            _createTextVNode("繳費前請先完整觀看"),
            _createElementVNode("br"),
            _createElementVNode("b", null, "30 秒情境同理短影音")
          ], -1 /* CACHED */)),
          _createElementVNode("div", _hoisted_13, null, 512 /* NEED_PATCH */),
          (!_ctx.cert)
            ? (_openBlock(), _createElementBlock("div", _hoisted_14, [
                _cache[12] || (_cache[12] = _createTextVNode("🔒 還需觀看 ", -1 /* CACHED */)),
                _createElementVNode("b", null, _toDisplayString(_ctx.remaining), 1 /* TEXT */),
                _cache[13] || (_cache[13] = _createTextVNode(" 秒，看完才能繳費", -1 /* CACHED */))
              ]))
            : (_openBlock(), _createElementBlock("div", _hoisted_15, [
                _cache[14] || (_cache[14] = _createTextVNode("✓ 觀看憑證 ", -1 /* CACHED */)),
                _createElementVNode("b", null, _toDisplayString(_ctx.cert.code), 1 /* TEXT */),
                _cache[15] || (_cache[15] = _createTextVNode("（已由伺服器驗證）", -1 /* CACHED */))
              ])),
          (_ctx.certErr)
            ? (_openBlock(), _createElementBlock("p", _hoisted_16, _toDisplayString(_ctx.certErr), 1 /* TEXT */))
            : _createCommentVNode("v-if", true),
          _createElementVNode("button", {
            class: "sim-pay",
            disabled: !_ctx.cert,
            onClick: _cache[1] || (_cache[1] = (...args) => (_ctx.pay && _ctx.pay(...args)))
          }, "確認繳費", 8 /* PROPS */, _hoisted_17)
        ], 512 /* NEED_PATCH */), [
          [_vShow, _ctx.stage === 3]
        ]),
        (_ctx.stage >= 4)
          ? (_openBlock(), _createElementBlock("div", _hoisted_18, [
              _cache[22] || (_cache[22] = _createElementVNode("div", { class: "sim-check" }, "✓", -1 /* CACHED */)),
              _cache[23] || (_cache[23] = _createElementVNode("h3", null, "繳費完成", -1 /* CACHED */)),
              _createElementVNode("dl", null, [
                _createElementVNode("div", null, [
                  _cache[17] || (_cache[17] = _createElementVNode("dt", null, "單號", -1 /* CACHED */)),
                  _createElementVNode("dd", _hoisted_19, "示意-" + _toDisplayString(_ctx.no), 1 /* TEXT */)
                ]),
                _createElementVNode("div", null, [
                  _cache[18] || (_cache[18] = _createElementVNode("dt", null, "違規地點", -1 /* CACHED */)),
                  _createElementVNode("dd", null, "臺中市" + _toDisplayString(_ctx.loc.district) + _toDisplayString(_ctx.loc.road), 1 /* TEXT */)
                ]),
                _cache[20] || (_cache[20] = _createElementVNode("div", null, [
                  _createElementVNode("dt", null, "違規事實"),
                  _createElementVNode("dd", null, "違規停車（示意）")
                ], -1 /* CACHED */)),
                _cache[21] || (_cache[21] = _createElementVNode("div", null, [
                  _createElementVNode("dt", null, "金額"),
                  _createElementVNode("dd", null, "●●● 元（示意）")
                ], -1 /* CACHED */)),
                _createElementVNode("div", null, [
                  _cache[19] || (_cache[19] = _createElementVNode("dt", null, "觀看憑證", -1 /* CACHED */)),
                  _createElementVNode("dd", _hoisted_20, _toDisplayString(_ctx.cert ? _ctx.cert.code : '商圈外・免觀看'), 1 /* TEXT */)
                ])
              ]),
              _cache[24] || (_cache[24] = _createElementVNode("p", { class: "sim-fine" }, "本頁為機制示意，非實際繳費頁面。", -1 /* CACHED */)),
              _createElementVNode("button", {
                class: "sim-again",
                onClick: _cache[2] || (_cache[2] = (...args) => (_ctx.reset && _ctx.reset(...args)))
              }, "再模擬一次")
            ]))
          : _createCommentVNode("v-if", true)
      ])
    ])
  ], 64 /* STABLE_FRAGMENT */))
}
