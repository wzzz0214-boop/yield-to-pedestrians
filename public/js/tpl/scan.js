// 由 scripts/build-templates.js 自動產生，請勿手動修改
import { createElementVNode as _createElementVNode, toDisplayString as _toDisplayString, createTextVNode as _createTextVNode, openBlock as _openBlock, createElementBlock as _createElementBlock, createCommentVNode as _createCommentVNode, normalizeStyle as _normalizeStyle, renderList as _renderList, Fragment as _Fragment, normalizeClass as _normalizeClass, withModifiers as _withModifiers, createStaticVNode as _createStaticVNode } from "vue"

const _hoisted_1 = {
  class: "screen",
  key: "s1"
}
const _hoisted_2 = { class: "screen__top mono" }
const _hoisted_3 = {
  key: 0,
  class: "screen__h"
}
const _hoisted_4 = {
  key: 1,
  class: "screen__h"
}
const _hoisted_5 = {
  key: 2,
  class: "screen__p"
}
const _hoisted_6 = {
  key: 3,
  class: "screen__p"
}
const _hoisted_7 = {
  class: "count",
  "aria-hidden": "true"
}
const _hoisted_8 = { viewBox: "0 0 100 100" }
const _hoisted_9 = { class: "screen__fine mono" }
const _hoisted_10 = {
  class: "screen",
  key: "s2"
}
const _hoisted_11 = { class: "screen__top mono" }
const _hoisted_12 = { key: 1 }
const _hoisted_13 = {
  key: 0,
  class: "film-tabs",
  role: "tablist",
  "aria-label": "選擇短片"
}
const _hoisted_14 = ["aria-selected", "onClick"]
const _hoisted_15 = {
  class: "phone-player",
  ref: "player"
}
const _hoisted_16 = {
  key: 0,
  class: "t-muted"
}
const _hoisted_17 = {
  key: 1,
  class: "t-muted"
}
const _hoisted_18 = {
  key: 1,
  class: "gate"
}
const _hoisted_19 = { class: "t-muted" }
const _hoisted_20 = {
  key: 2,
  class: "cert"
}
const _hoisted_21 = { class: "t-muted" }
const _hoisted_22 = ["href"]
const _hoisted_23 = {
  class: "screen",
  key: "s3"
}
const _hoisted_24 = { class: "screen__top mono" }
const _hoisted_25 = {
  class: "screen__fine mono",
  style: {"text-align":"left"}
}
const _hoisted_26 = { class: "pk-list" }
const _hoisted_27 = { class: "pk__code" }
const _hoisted_28 = { class: "pk__body" }
const _hoisted_29 = { class: "mono" }
const _hoisted_30 = { class: "pk__free" }
const _hoisted_31 = {
  key: 0,
  class: "tag"
}
const _hoisted_32 = ["href"]
const _hoisted_33 = { class: "screen__src mono" }
const _hoisted_34 = ["href"]
const _hoisted_35 = { class: "badge-pop__card" }
const _hoisted_36 = {
  key: 0,
  class: "pop-cert"
}
const _hoisted_37 = {
  key: 1,
  class: "pop-cert"
}
const _hoisted_38 = ["href"]

export function render(_ctx, _cache) {
  return (_openBlock(), _createElementBlock(_Fragment, null, [
    (_ctx.step === 1)
      ? (_openBlock(), _createElementBlock("div", _hoisted_1, [
          _createElementVNode("div", _hoisted_2, [
            _cache[9] || (_cache[9] = _createElementVNode("span", null, "◀ 掃碼進入", -1 /* CACHED */)),
            _createElementVNode("span", null, _toDisplayString(_ctx.srcLabel), 1 /* TEXT */)
          ]),
          _cache[17] || (_cache[17] = _createStaticVNode("<div class=\"intro-visual\" aria-hidden=\"true\"><div class=\"iv-road\"></div><div class=\"iv-zebra\"></div><div class=\"iv-car\"></div><div class=\"iv-ped\"></div><span class=\"mono\">一中街 × 育才街口</span></div>", 1)),
          (_ctx.mandatory)
            ? (_openBlock(), _createElementBlock("h2", _hoisted_3, [
                _createTextVNode(_toDisplayString(_ctx.payWord) + "前，", 1 /* TEXT */),
                _cache[10] || (_cache[10] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                _cache[11] || (_cache[11] = _createTextVNode("請先看 30 秒行人視角", -1 /* CACHED */))
              ]))
            : (_openBlock(), _createElementBlock("h2", _hoisted_4, [...(_cache[12] || (_cache[12] = [
                _createTextVNode("花 30 秒看看行人視角，", -1 /* CACHED */),
                _createElementVNode("br", null, null, -1 /* CACHED */),
                _createTextVNode("一起守護一中街步行安全", -1 /* CACHED */)
              ]))])),
          (_ctx.mandatory)
            ? (_openBlock(), _createElementBlock("p", _hoisted_5, [
                _cache[13] || (_cache[13] = _createTextVNode("依本試辦規定，", -1 /* CACHED */)),
                _createElementVNode("b", null, "完整觀看 30 秒情境同理短影音後才能" + _toDisplayString(_ctx.payWord), 1 /* TEXT */),
                _cache[14] || (_cache[14] = _createTextVNode("。影片不可略過、不可快轉；看完會取得觀看憑證。", -1 /* CACHED */))
              ]))
            : (_openBlock(), _createElementBlock("p", _hoisted_6, "以「情境同理短影音」換位思考，看完再幫你找最近的合法車位。")),
          _createElementVNode("div", _hoisted_7, [
            (_openBlock(), _createElementBlock("svg", _hoisted_8, [
              _cache[15] || (_cache[15] = _createElementVNode("circle", {
                cx: "50",
                cy: "50",
                r: "44",
                class: "bg"
              }, null, -1 /* CACHED */)),
              _createElementVNode("circle", {
                cx: "50",
                cy: "50",
                r: "44",
                class: "fg",
                style: _normalizeStyle({ strokeDashoffset: _ctx.ring })
              }, null, 4 /* STYLE */)
            ])),
            _createElementVNode("b", null, _toDisplayString(_ctx.countdown), 1 /* TEXT */),
            _cache[16] || (_cache[16] = _createElementVNode("span", { class: "mono" }, "SEC", -1 /* CACHED */))
          ]),
          _createElementVNode("button", {
            class: "btn btn--red btn--block",
            onClick: _cache[0] || (_cache[0] = (...args) => (_ctx.watch && _ctx.watch(...args)))
          }, _toDisplayString(_ctx.mandatory ? '開始觀看（30 秒）' : '立即觀看（30 秒）'), 1 /* TEXT */),
          (!_ctx.mandatory)
            ? (_openBlock(), _createElementBlock("button", {
                key: 4,
                class: "btn btn--ghost btn--block",
                onClick: _cache[1] || (_cache[1] = (...args) => (_ctx.skip && _ctx.skip(...args)))
              }, "略過此步驟"))
            : _createCommentVNode("v-if", true),
          _createElementVNode("p", _hoisted_9, _toDisplayString(_ctx.mandatory ? '必須看完才能' + _ctx.payWord + '・不可略過、不可快轉' : '此入口不涉及繳費，可略過'), 1 /* TEXT */)
        ]))
      : (_ctx.step === 2)
        ? (_openBlock(), _createElementBlock("div", _hoisted_10, [
            _createElementVNode("div", _hoisted_11, [
              (!_ctx.mandatory)
                ? (_openBlock(), _createElementBlock("button", {
                    key: 0,
                    onClick: _cache[2] || (_cache[2] = $event => (_ctx.step = 1))
                  }, "◀ 返回"))
                : (_openBlock(), _createElementBlock("span", _hoisted_12, _toDisplayString(_ctx.srcLabel), 1 /* TEXT */)),
              _cache[18] || (_cache[18] = _createElementVNode("span", null, "情境同理短影音", -1 /* CACHED */))
            ]),
            (!_ctx.mandatory)
              ? (_openBlock(), _createElementBlock("div", _hoisted_13, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.films, (f) => {
                    return (_openBlock(), _createElementBlock("button", {
                      key: f.id,
                      class: _normalizeClass(["chip", { 'is-active': _ctx.film === f.id }]),
                      role: "tab",
                      "aria-selected": _ctx.film === f.id,
                      onClick: $event => (_ctx.switchFilm(f.id))
                    }, _toDisplayString(f.id) + "・" + _toDisplayString(f.short), 11 /* TEXT, CLASS, PROPS */, _hoisted_14))
                  }), 128 /* KEYED_FRAGMENT */))
                ]))
              : _createCommentVNode("v-if", true),
            _createElementVNode("div", _hoisted_15, null, 512 /* NEED_PATCH */),
            _createElementVNode("div", {
              class: _normalizeClass(["badge-card", { 'is-on': _ctx.completed }])
            }, [
              _cache[20] || (_cache[20] = _createElementVNode("div", {
                class: "badge-ico",
                "aria-hidden": "true"
              }, [
                _createElementVNode("svg", { viewBox: "0 0 48 48" }, [
                  _createElementVNode("circle", {
                    cx: "24",
                    cy: "24",
                    r: "22"
                  }),
                  _createElementVNode("path", { d: "M24 11l3.8 8 8.7 1-6.4 6 1.7 8.6L24 30.4 16.2 34.6 17.9 26l-6.4-6 8.7-1z" })
                ])
              ], -1 /* CACHED */)),
              _createElementVNode("div", null, [
                _cache[19] || (_cache[19] = _createElementVNode("b", null, "一中商圈友善用路人", -1 /* CACHED */)),
                (_ctx.completed)
                  ? (_openBlock(), _createElementBlock("span", _hoisted_16, "已獲得！純公益數位宣導徽章（非商業折價券）"))
                  : (_openBlock(), _createElementBlock("span", _hoisted_17, "看完短片即可獲得・純公益數位宣導徽章（非商業折價券）"))
              ])
            ], 2 /* CLASS */),
            (_ctx.mandatory && !_ctx.cert)
              ? (_openBlock(), _createElementBlock("div", _hoisted_18, [
                  _cache[21] || (_cache[21] = _createElementVNode("span", {
                    class: "gate__lock",
                    "aria-hidden": "true"
                  }, "🔒", -1 /* CACHED */)),
                  _createElementVNode("div", null, [
                    _createElementVNode("b", null, "還需觀看 " + _toDisplayString(_ctx.remaining) + " 秒", 1 /* TEXT */),
                    _createElementVNode("span", _hoisted_19, "看完才能" + _toDisplayString(_ctx.payWord) + "；切換分頁會自動暫停", 1 /* TEXT */)
                  ])
                ]))
              : _createCommentVNode("v-if", true),
            (_ctx.cert)
              ? (_openBlock(), _createElementBlock("div", _hoisted_20, [
                  _cache[22] || (_cache[22] = _createElementVNode("span", { class: "mono" }, "觀看憑證", -1 /* CACHED */)),
                  _createElementVNode("b", null, _toDisplayString(_ctx.cert.code), 1 /* TEXT */),
                  _createElementVNode("span", _hoisted_21, _toDisplayString(_ctx.src === 'ticket' ? '已完成觀看，可返回繳費頁完成繳費' : '請於領車櫃台出示此憑證後繳費領車'), 1 /* TEXT */)
                ]))
              : _createCommentVNode("v-if", true),
            (_ctx.cert && _ctx.src === 'ticket')
              ? (_openBlock(), _createElementBlock("a", {
                  key: 3,
                  class: "btn btn--red btn--block",
                  href: '/ticket-demo?cert=' + _ctx.cert.code
                }, [...(_cache[23] || (_cache[23] = [
                  _createTextVNode("返回繳費 ", -1 /* CACHED */),
                  _createElementVNode("span", { class: "arr" }, "→", -1 /* CACHED */)
                ]))], 8 /* PROPS */, _hoisted_22))
              : _createCommentVNode("v-if", true),
            (!_ctx.mandatory || _ctx.cert)
              ? (_openBlock(), _createElementBlock("button", {
                  key: 4,
                  class: "btn btn--green btn--block",
                  onClick: _cache[3] || (_cache[3] = (...args) => (_ctx.toParking && _ctx.toParking(...args)))
                }, [...(_cache[24] || (_cache[24] = [
                  _createTextVNode("查看周邊合法停車位 ", -1 /* CACHED */),
                  _createElementVNode("span", { class: "arr" }, "→", -1 /* CACHED */)
                ]))]))
              : _createCommentVNode("v-if", true)
          ]))
        : (_openBlock(), _createElementBlock("div", _hoisted_23, [
            _createElementVNode("div", _hoisted_24, [
              _createElementVNode("button", {
                onClick: _cache[4] || (_cache[4] = $event => (_ctx.step = _ctx.skipped ? 1 : 2))
              }, "◀ 返回"),
              _cache[25] || (_cache[25] = _createElementVNode("span", null, "周邊合法停車場", -1 /* CACHED */))
            ]),
            _cache[32] || (_cache[32] = _createElementVNode("div", {
              class: "pk-map",
              id: "scanmap",
              "aria-label": "周邊合法停車場地圖"
            }, null, -1 /* CACHED */)),
            _createElementVNode("p", _hoisted_25, "依距離由近到遠排序・每分鐘自動更新（" + _toDisplayString(_ctx.countdown60) + "s）", 1 /* TEXT */),
            _createElementVNode("div", _hoisted_26, [
              (!_ctx.lots.length)
                ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, _renderList(3, (i) => {
                    return _createElementVNode("div", {
                      class: "skeleton",
                      style: {"height":"76px"},
                      key: i
                    })
                  }), 64 /* STABLE_FRAGMENT */))
                : _createCommentVNode("v-if", true),
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.lots, (p) => {
                return (_openBlock(), _createElementBlock("div", {
                  key: p.code,
                  class: "pk"
                }, [
                  _createElementVNode("span", _hoisted_27, _toDisplayString(p.code), 1 /* TEXT */),
                  _createElementVNode("div", _hoisted_28, [
                    _createElementVNode("b", null, _toDisplayString(p.name), 1 /* TEXT */),
                    _createElementVNode("span", _hoisted_29, "約 " + _toDisplayString(p.distance) + " m｜步行約 " + _toDisplayString(p.walkMin) + " 分", 1 /* TEXT */),
                    _createElementVNode("span", _hoisted_30, [
                      _cache[26] || (_cache[26] = _createTextVNode("汽車剩 ", -1 /* CACHED */)),
                      _createElementVNode("em", null, _toDisplayString(p.carFree), 1 /* TEXT */),
                      _cache[27] || (_cache[27] = _createTextVNode(" 格・機車剩 ", -1 /* CACHED */)),
                      _createElementVNode("em", null, _toDisplayString(p.scooterFree), 1 /* TEXT */),
                      _cache[28] || (_cache[28] = _createTextVNode(" 格", -1 /* CACHED */)),
                      (p.simulated)
                        ? (_openBlock(), _createElementBlock("small", _hoisted_31, "模擬"))
                        : _createCommentVNode("v-if", true)
                    ])
                  ]),
                  _createElementVNode("a", {
                    class: "pk__nav",
                    href: _ctx.nav(p),
                    target: "_blank",
                    rel: "noopener",
                    onClick: _cache[5] || (_cache[5] = $event => (_ctx.track('nav_click')))
                  }, "導航", 8 /* PROPS */, _hoisted_32)
                ]))
              }), 128 /* KEYED_FRAGMENT */))
            ]),
            _createElementVNode("p", _hoisted_33, [
              _createTextVNode("資料來源：" + _toDisplayString(_ctx.source === 'TDX' ? '交通部 TDX 即時資料' : '示意數值（串接交通部 TDX、市府開放資料平台後即時更新）'), 1 /* TEXT */),
              _cache[29] || (_cache[29] = _createElementVNode("br", null, null, -1 /* CACHED */)),
              _cache[30] || (_cache[30] = _createTextVNode("僅列出合法公私立停車場，不含任何商業廣告", -1 /* CACHED */))
            ]),
            _createElementVNode("a", {
              class: "btn btn--ghost btn--block",
              href: '/feedback?src=' + _ctx.src
            }, [...(_cache[31] || (_cache[31] = [
              _createTextVNode("1 分鐘不記名問卷 ", -1 /* CACHED */),
              _createElementVNode("span", { class: "arr" }, "→", -1 /* CACHED */)
            ]))], 8 /* PROPS */, _hoisted_34)
          ])),
    (_ctx.showBadge)
      ? (_openBlock(), _createElementBlock("div", {
          key: 3,
          class: "badge-pop",
          onClick: _cache[8] || (_cache[8] = $event => (_ctx.showBadge = false)),
          role: "dialog",
          "aria-label": "獲得徽章"
        }, [
          _createElementVNode("div", _hoisted_35, [
            _cache[34] || (_cache[34] = _createStaticVNode("<div class=\"badge-big\" aria-hidden=\"true\"><svg viewBox=\"0 0 48 48\"><circle cx=\"24\" cy=\"24\" r=\"22\"></circle><path d=\"M24 11l3.8 8 8.7 1-6.4 6 1.7 8.6L24 30.4 16.2 34.6 17.9 26l-6.4-6 8.7-1z\"></path></svg></div><span class=\"mono\">BADGE UNLOCKED</span><b>一中商圈友善用路人</b><p>謝謝你花 30 秒，從行人的角度看這個路口。<br><small class=\"t-dim\">純公益數位宣導徽章・非商業折價券</small></p>", 4)),
            (_ctx.cert)
              ? (_openBlock(), _createElementBlock("p", _hoisted_36, [
                  _cache[33] || (_cache[33] = _createTextVNode("觀看憑證 ", -1 /* CACHED */)),
                  _createElementVNode("b", null, _toDisplayString(_ctx.cert.code), 1 /* TEXT */)
                ]))
              : (_ctx.certErr)
                ? (_openBlock(), _createElementBlock("p", _hoisted_37, _toDisplayString(_ctx.certErr), 1 /* TEXT */))
                : _createCommentVNode("v-if", true),
            (_ctx.cert && _ctx.src === 'ticket')
              ? (_openBlock(), _createElementBlock("a", {
                  key: 2,
                  class: "btn btn--red",
                  href: '/ticket-demo?cert=' + _ctx.cert.code
                }, "返回繳費 →", 8 /* PROPS */, _hoisted_38))
              : (_ctx.mandatory)
                ? (_openBlock(), _createElementBlock("button", {
                    key: 3,
                    class: "btn btn--green",
                    onClick: _cache[6] || (_cache[6] = _withModifiers($event => (_ctx.showBadge = false), ["stop"]))
                  }, "完成，查看憑證"))
                : (_openBlock(), _createElementBlock("button", {
                    key: 4,
                    class: "btn btn--green",
                    onClick: _cache[7] || (_cache[7] = _withModifiers($event => {_ctx.showBadge = false; _ctx.toParking()}, ["stop"]))
                  }, "查看周邊合法停車位 →"))
          ])
        ]))
      : _createCommentVNode("v-if", true)
  ], 64 /* STABLE_FRAGMENT */))
}
