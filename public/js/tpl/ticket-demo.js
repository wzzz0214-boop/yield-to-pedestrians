// 由 scripts/build-templates.js 自動產生，請勿手動修改
import { createElementVNode as _createElementVNode, normalizeClass as _normalizeClass, renderList as _renderList, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, toDisplayString as _toDisplayString, createTextVNode as _createTextVNode, createCommentVNode as _createCommentVNode, vShow as _vShow, withDirectives as _withDirectives } from "vue"

const _hoisted_1 = { class: "tdemo__flow" }
const _hoisted_2 = { class: "flow" }
const _hoisted_3 = { class: "sim-ctrl" }
const _hoisted_4 = { class: "loc-grid" }
const _hoisted_5 = ["onClick"]
const _hoisted_6 = { class: "tdemo__device" }
const _hoisted_7 = { class: "sim-page" }
const _hoisted_8 = { class: "sim-head" }
const _hoisted_9 = { class: "mono" }
const _hoisted_10 = {
  key: 0,
  class: "sim-empty"
}
const _hoisted_11 = {
  key: 1,
  class: "sim-done"
}
const _hoisted_12 = { class: "mono" }
const _hoisted_13 = {
  key: 2,
  class: "sim-done"
}
const _hoisted_14 = { class: "mono" }
const _hoisted_15 = {
  class: "sim-modal",
  role: "dialog",
  "aria-label": "宣導短片邀請"
}
const _hoisted_16 = { class: "sim-modal__card" }
const _hoisted_17 = {
  class: "sim-player",
  ref: "playerEl"
}

export function render(_ctx, _cache) {
  return (_openBlock(), _createElementBlock(_Fragment, null, [
    _createElementVNode("div", _hoisted_1, [
      _cache[11] || (_cache[11] = _createElementVNode("span", { class: "label" }, "繳費流程", -1 /* CACHED */)),
      _createElementVNode("ol", _hoisted_2, [
        _createElementVNode("li", {
          class: _normalizeClass({ on: _ctx.stage >= 1 })
        }, [...(_cache[6] || (_cache[6] = [
          _createElementVNode("b", null, "01", -1 /* CACHED */),
          _createElementVNode("span", null, "線上繳費（照常）", -1 /* CACHED */),
          _createElementVNode("small", null, "宣導不設任何門檻：不會因為沒看短片就不能繳費", -1 /* CACHED */)
        ]))], 2 /* CLASS */),
        _createElementVNode("li", {
          class: _normalizeClass({ on: _ctx.stage >= 2 })
        }, [...(_cache[7] || (_cache[7] = [
          _createElementVNode("b", null, "02", -1 /* CACHED */),
          _createElementVNode("span", null, "繳費完成・地理圍欄判定", -1 /* CACHED */),
          _createElementVNode("small", null, "依「違規地點代碼」判定是否屬北區三民路、一中街、育才街、太平路等路段", -1 /* CACHED */)
        ]))], 2 /* CLASS */),
        _createElementVNode("li", {
          class: _normalizeClass({ on: _ctx.invite || _ctx.watched || (_ctx.result && _ctx.result.inside) })
        }, [...(_cache[8] || (_cache[8] = [
          _createElementVNode("b", null, "03", -1 /* CACHED */),
          _createElementVNode("span", null, "一中商圈案件：跳出宣導視窗", -1 /* CACHED */),
          _createElementVNode("small", null, "可以立即觀看 30 秒短片，也可以略過；商圈外的案件不會跳出", -1 /* CACHED */)
        ]))], 2 /* CLASS */)
      ]),
      _createElementVNode("div", _hoisted_3, [
        _cache[10] || (_cache[10] = _createElementVNode("span", { class: "mono t-dim" }, "模擬一張罰單的違規地點", -1 /* CACHED */)),
        _createElementVNode("div", _hoisted_4, [
          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.locations, (l) => {
            return (_openBlock(), _createElementBlock("button", {
              key: l.road,
              class: _normalizeClass(["loc", { 'is-on': _ctx.loc.road === l.road, out: !l.expect }]),
              onClick: $event => (_ctx.pick(l))
            }, [
              _createElementVNode("span", null, _toDisplayString(l.district), 1 /* TEXT */),
              _createElementVNode("b", null, _toDisplayString(l.road), 1 /* TEXT */),
              _createElementVNode("small", null, _toDisplayString(l.expect ? '一中商圈・繳費後跳出' : '商圈外・不跳出'), 1 /* TEXT */)
            ], 10 /* CLASS, PROPS */, _hoisted_5))
          }), 128 /* KEYED_FRAGMENT */))
        ]),
        _createElementVNode("button", {
          class: "btn btn--red",
          onClick: _cache[0] || (_cache[0] = (...args) => (_ctx.start && _ctx.start(...args)))
        }, [...(_cache[9] || (_cache[9] = [
          _createTextVNode("前往繳費 ", -1 /* CACHED */),
          _createElementVNode("span", { class: "arr" }, "→", -1 /* CACHED */)
        ]))]),
        (_ctx.result)
          ? (_openBlock(), _createElementBlock("p", {
              key: 0,
              class: _normalizeClass(["geo-result", _ctx.result.inside ? 'in' : 'out'])
            }, [
              _createElementVNode("b", null, _toDisplayString(_ctx.result.inside ? '一中商圈案件・跳出宣導視窗（可略過）' : '— 商圈外案件・不跳出'), 1 /* TEXT */),
              _createTextVNode(_toDisplayString(_ctx.result.reason), 1 /* TEXT */)
            ], 2 /* CLASS */))
          : _createCommentVNode("v-if", true)
      ])
    ]),
    _createElementVNode("div", _hoisted_6, [
      _cache[30] || (_cache[30] = _createElementVNode("div", { class: "sim-banner mono" }, "情境模擬・非任何政府機關官方頁面・不含真實罰單資料", -1 /* CACHED */)),
      _createElementVNode("div", _hoisted_7, [
        _createElementVNode("div", _hoisted_8, [
          _cache[12] || (_cache[12] = _createElementVNode("span", { class: "sim-logo" }, "罰單線上繳費（示意）", -1 /* CACHED */)),
          _createElementVNode("span", _hoisted_9, "STEP " + _toDisplayString(Math.max(1, Math.min(_ctx.stage, 2))) + " / 2", 1 /* TEXT */)
        ]),
        (_ctx.stage === 0)
          ? (_openBlock(), _createElementBlock("div", _hoisted_10, [...(_cache[13] || (_cache[13] = [
              _createElementVNode("p", null, "選擇左邊的違規地點，按「前往繳費」。", -1 /* CACHED */)
            ]))]))
          : _createCommentVNode("v-if", true),
        (_ctx.stage === 1)
          ? (_openBlock(), _createElementBlock("div", _hoisted_11, [
              _cache[18] || (_cache[18] = _createElementVNode("h3", null, "確認繳費", -1 /* CACHED */)),
              _createElementVNode("dl", null, [
                _createElementVNode("div", null, [
                  _cache[14] || (_cache[14] = _createElementVNode("dt", null, "單號", -1 /* CACHED */)),
                  _createElementVNode("dd", _hoisted_12, "示意-" + _toDisplayString(_ctx.no), 1 /* TEXT */)
                ]),
                _createElementVNode("div", null, [
                  _cache[15] || (_cache[15] = _createElementVNode("dt", null, "違規地點", -1 /* CACHED */)),
                  _createElementVNode("dd", null, "臺中市" + _toDisplayString(_ctx.loc.district) + _toDisplayString(_ctx.loc.road), 1 /* TEXT */)
                ]),
                _cache[16] || (_cache[16] = _createElementVNode("div", null, [
                  _createElementVNode("dt", null, "違規事實"),
                  _createElementVNode("dd", null, "違規停車（示意）")
                ], -1 /* CACHED */)),
                _cache[17] || (_cache[17] = _createElementVNode("div", null, [
                  _createElementVNode("dt", null, "金額"),
                  _createElementVNode("dd", null, "●●● 元（示意）")
                ], -1 /* CACHED */))
              ]),
              _createElementVNode("button", {
                class: "sim-pay",
                style: {"width":"100%"},
                onClick: _cache[1] || (_cache[1] = (...args) => (_ctx.pay && _ctx.pay(...args)))
              }, "確認繳費")
            ]))
          : _createCommentVNode("v-if", true),
        (_ctx.stage === 2)
          ? (_openBlock(), _createElementBlock("div", _hoisted_13, [
              _cache[23] || (_cache[23] = _createElementVNode("div", { class: "sim-check" }, "✓", -1 /* CACHED */)),
              _cache[24] || (_cache[24] = _createElementVNode("h3", null, "繳費完成", -1 /* CACHED */)),
              _createElementVNode("dl", null, [
                _createElementVNode("div", null, [
                  _cache[19] || (_cache[19] = _createElementVNode("dt", null, "單號", -1 /* CACHED */)),
                  _createElementVNode("dd", _hoisted_14, "示意-" + _toDisplayString(_ctx.no), 1 /* TEXT */)
                ]),
                _createElementVNode("div", null, [
                  _cache[20] || (_cache[20] = _createElementVNode("dt", null, "違規地點", -1 /* CACHED */)),
                  _createElementVNode("dd", null, "臺中市" + _toDisplayString(_ctx.loc.district) + _toDisplayString(_ctx.loc.road), 1 /* TEXT */)
                ]),
                _cache[22] || (_cache[22] = _createElementVNode("div", null, [
                  _createElementVNode("dt", null, "金額"),
                  _createElementVNode("dd", null, "●●● 元（示意）")
                ], -1 /* CACHED */)),
                _createElementVNode("div", null, [
                  _cache[21] || (_cache[21] = _createElementVNode("dt", null, "宣導短片", -1 /* CACHED */)),
                  _createElementVNode("dd", null, _toDisplayString(_ctx.busy ? '判定中…' : !_ctx.result || !_ctx.result.inside ? '商圈外・不跳出' : _ctx.watched ? '已觀看，謝謝你' : '已邀請（可略過）'), 1 /* TEXT */)
                ])
              ]),
              _cache[25] || (_cache[25] = _createElementVNode("p", { class: "sim-fine" }, "本頁為機制示意，非實際繳費頁面。", -1 /* CACHED */)),
              _createElementVNode("button", {
                class: "sim-again",
                onClick: _cache[2] || (_cache[2] = (...args) => (_ctx.reset && _ctx.reset(...args)))
              }, "再模擬一次")
            ]))
          : _createCommentVNode("v-if", true),
        _withDirectives(_createElementVNode("div", _hoisted_15, [
          _createElementVNode("div", _hoisted_16, [
            (!_ctx.watching)
              ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                  _cache[28] || (_cache[28] = _createElementVNode("span", { class: "mono" }, "一中商圈・行人視角", -1 /* CACHED */)),
                  _cache[29] || (_cache[29] = _createElementVNode("h4", null, [
                    _createTextVNode("繳費完成。"),
                    _createElementVNode("br"),
                    _createTextVNode("要花 30 秒，從行人的眼睛看一次這個路口嗎？")
                  ], -1 /* CACHED */)),
                  _createElementVNode("p", null, [
                    _cache[26] || (_cache[26] = _createTextVNode("你的違規地點在", -1 /* CACHED */)),
                    _createElementVNode("b", null, _toDisplayString(_ctx.loc.road), 1 /* TEXT */),
                    _cache[27] || (_cache[27] = _createTextVNode("。看不看都可以，不影響已完成的繳費。", -1 /* CACHED */))
                  ]),
                  _createElementVNode("button", {
                    class: "btn btn--red btn--block",
                    onClick: _cache[3] || (_cache[3] = (...args) => (_ctx.watch && _ctx.watch(...args)))
                  }, "立即觀看（30 秒）"),
                  _createElementVNode("button", {
                    class: "btn btn--ghost btn--block",
                    onClick: _cache[4] || (_cache[4] = $event => (_ctx.close(true)))
                  }, "略過")
                ], 64 /* STABLE_FRAGMENT */))
              : _createCommentVNode("v-if", true),
            _withDirectives(_createElementVNode("div", _hoisted_17, null, 512 /* NEED_PATCH */), [
              [_vShow, _ctx.watching]
            ]),
            (_ctx.watching)
              ? (_openBlock(), _createElementBlock("button", {
                  key: 1,
                  class: "btn btn--ghost btn--block",
                  onClick: _cache[5] || (_cache[5] = $event => (_ctx.close(false)))
                }, _toDisplayString(_ctx.watched ? '完成' : '關閉'), 1 /* TEXT */))
              : _createCommentVNode("v-if", true)
          ])
        ], 512 /* NEED_PATCH */), [
          [_vShow, _ctx.invite]
        ])
      ])
    ])
  ], 64 /* STABLE_FRAGMENT */))
}
