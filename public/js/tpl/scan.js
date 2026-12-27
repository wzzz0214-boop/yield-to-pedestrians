// 由 scripts/build-templates.js 自動產生，請勿手動修改
import { createElementVNode as _createElementVNode, toDisplayString as _toDisplayString, normalizeStyle as _normalizeStyle, openBlock as _openBlock, createElementBlock as _createElementBlock, createCommentVNode as _createCommentVNode, renderList as _renderList, Fragment as _Fragment, normalizeClass as _normalizeClass, createTextVNode as _createTextVNode, withModifiers as _withModifiers, createStaticVNode as _createStaticVNode } from "vue"

const _hoisted_1 = {
  class: "screen",
  key: "s1"
}
const _hoisted_2 = { class: "screen__top mono" }
const _hoisted_3 = ["innerHTML"]
const _hoisted_4 = { class: "screen__p" }
const _hoisted_5 = {
  class: "count",
  "aria-hidden": "true"
}
const _hoisted_6 = { viewBox: "0 0 100 100" }
const _hoisted_7 = {
  class: "screen",
  key: "s2"
}
const _hoisted_8 = { class: "screen__top mono" }
const _hoisted_9 = {
  class: "film-tabs",
  role: "tablist",
  "aria-label": "選擇短片"
}
const _hoisted_10 = ["aria-selected", "onClick"]
const _hoisted_11 = {
  class: "phone-player",
  ref: "player"
}
const _hoisted_12 = {
  key: 0,
  class: "t-muted"
}
const _hoisted_13 = {
  key: 1,
  class: "t-muted"
}
const _hoisted_14 = {
  class: "screen",
  key: "s3"
}
const _hoisted_15 = { class: "screen__top mono" }
const _hoisted_16 = {
  class: "screen__fine mono",
  style: {"text-align":"left"}
}
const _hoisted_17 = { class: "pk-list" }
const _hoisted_18 = { class: "pk__code" }
const _hoisted_19 = { class: "pk__body" }
const _hoisted_20 = { class: "mono" }
const _hoisted_21 = { class: "pk__free" }
const _hoisted_22 = {
  key: 0,
  class: "tag"
}
const _hoisted_23 = ["href"]
const _hoisted_24 = { class: "screen__src mono" }
const _hoisted_25 = ["href"]
const _hoisted_26 = { class: "badge-pop__card" }

export function render(_ctx, _cache) {
  return (_openBlock(), _createElementBlock(_Fragment, null, [
    (_ctx.step === 1)
      ? (_openBlock(), _createElementBlock("div", _hoisted_1, [
          _createElementVNode("div", _hoisted_2, [
            _cache[8] || (_cache[8] = _createElementVNode("span", null, "◀ 掃碼進入", -1 /* CACHED */)),
            _createElementVNode("span", null, _toDisplayString(_ctx.srcLabel), 1 /* TEXT */)
          ]),
          _cache[11] || (_cache[11] = _createStaticVNode("<div class=\"intro-visual\" aria-hidden=\"true\"><div class=\"iv-road\"></div><div class=\"iv-zebra\"></div><div class=\"iv-car\"></div><div class=\"iv-ped\"></div><span class=\"mono\">一中街 × 育才街口</span></div>", 1)),
          _createElementVNode("h2", {
            class: "screen__h",
            innerHTML: _ctx.intro.h
          }, null, 8 /* PROPS */, _hoisted_3),
          _createElementVNode("p", _hoisted_4, _toDisplayString(_ctx.intro.p), 1 /* TEXT */),
          _createElementVNode("div", _hoisted_5, [
            (_openBlock(), _createElementBlock("svg", _hoisted_6, [
              _cache[9] || (_cache[9] = _createElementVNode("circle", {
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
            _cache[10] || (_cache[10] = _createElementVNode("span", { class: "mono" }, "SEC", -1 /* CACHED */))
          ]),
          _createElementVNode("button", {
            class: "btn btn--red btn--block",
            onClick: _cache[0] || (_cache[0] = (...args) => (_ctx.watch && _ctx.watch(...args)))
          }, "立即觀看（30 秒）"),
          _createElementVNode("button", {
            class: "btn btn--ghost btn--block",
            onClick: _cache[1] || (_cache[1] = (...args) => (_ctx.skip && _ctx.skip(...args)))
          }, "略過，直接看合法車位"),
          _cache[12] || (_cache[12] = _createElementVNode("p", { class: "screen__fine mono" }, "不強制觀看・不收集個人資料・不含廣告", -1 /* CACHED */))
        ]))
      : (_ctx.step === 2)
        ? (_openBlock(), _createElementBlock("div", _hoisted_7, [
            _createElementVNode("div", _hoisted_8, [
              _createElementVNode("button", {
                onClick: _cache[2] || (_cache[2] = $event => (_ctx.step = 1))
              }, "◀ 返回"),
              _cache[13] || (_cache[13] = _createElementVNode("span", null, "情境同理短影音", -1 /* CACHED */))
            ]),
            _createElementVNode("div", _hoisted_9, [
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.films, (f) => {
                return (_openBlock(), _createElementBlock("button", {
                  key: f.id,
                  class: _normalizeClass(["chip", { 'is-active': _ctx.film === f.id }]),
                  role: "tab",
                  "aria-selected": _ctx.film === f.id,
                  onClick: $event => (_ctx.switchFilm(f.id))
                }, _toDisplayString(f.id) + "・" + _toDisplayString(f.short), 11 /* TEXT, CLASS, PROPS */, _hoisted_10))
              }), 128 /* KEYED_FRAGMENT */))
            ]),
            _createElementVNode("div", _hoisted_11, null, 512 /* NEED_PATCH */),
            _createElementVNode("div", {
              class: _normalizeClass(["badge-card", { 'is-on': _ctx.completed }])
            }, [
              _cache[15] || (_cache[15] = _createElementVNode("div", {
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
                _cache[14] || (_cache[14] = _createElementVNode("b", null, "一中商圈友善用路人", -1 /* CACHED */)),
                (_ctx.completed)
                  ? (_openBlock(), _createElementBlock("span", _hoisted_12, "已獲得！純公益數位宣導徽章（非商業折價券）"))
                  : (_openBlock(), _createElementBlock("span", _hoisted_13, "看完短片即可獲得・純公益數位宣導徽章（非商業折價券）"))
              ])
            ], 2 /* CLASS */),
            _createElementVNode("button", {
              class: "btn btn--green btn--block",
              onClick: _cache[3] || (_cache[3] = (...args) => (_ctx.toParking && _ctx.toParking(...args)))
            }, [...(_cache[16] || (_cache[16] = [
              _createTextVNode("查看周邊合法停車位 ", -1 /* CACHED */),
              _createElementVNode("span", { class: "arr" }, "→", -1 /* CACHED */)
            ]))])
          ]))
        : (_openBlock(), _createElementBlock("div", _hoisted_14, [
            _createElementVNode("div", _hoisted_15, [
              _createElementVNode("button", {
                onClick: _cache[4] || (_cache[4] = $event => (_ctx.step = _ctx.skipped ? 1 : 2))
              }, "◀ 返回"),
              _cache[17] || (_cache[17] = _createElementVNode("span", null, "周邊合法停車場", -1 /* CACHED */))
            ]),
            _cache[24] || (_cache[24] = _createElementVNode("div", {
              class: "pk-map",
              id: "scanmap",
              "aria-label": "周邊合法停車場地圖"
            }, null, -1 /* CACHED */)),
            _createElementVNode("p", _hoisted_16, "依距離由近到遠排序・每分鐘自動更新（" + _toDisplayString(_ctx.countdown60) + "s）", 1 /* TEXT */),
            _createElementVNode("div", _hoisted_17, [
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
                  _createElementVNode("span", _hoisted_18, _toDisplayString(p.code), 1 /* TEXT */),
                  _createElementVNode("div", _hoisted_19, [
                    _createElementVNode("b", null, _toDisplayString(p.name), 1 /* TEXT */),
                    _createElementVNode("span", _hoisted_20, "約 " + _toDisplayString(p.distance) + " m｜步行約 " + _toDisplayString(p.walkMin) + " 分", 1 /* TEXT */),
                    _createElementVNode("span", _hoisted_21, [
                      _cache[18] || (_cache[18] = _createTextVNode("汽車剩 ", -1 /* CACHED */)),
                      _createElementVNode("em", null, _toDisplayString(p.carFree), 1 /* TEXT */),
                      _cache[19] || (_cache[19] = _createTextVNode(" 格・機車剩 ", -1 /* CACHED */)),
                      _createElementVNode("em", null, _toDisplayString(p.scooterFree), 1 /* TEXT */),
                      _cache[20] || (_cache[20] = _createTextVNode(" 格", -1 /* CACHED */)),
                      (p.simulated)
                        ? (_openBlock(), _createElementBlock("small", _hoisted_22, "模擬"))
                        : _createCommentVNode("v-if", true)
                    ])
                  ]),
                  _createElementVNode("a", {
                    class: "pk__nav",
                    href: _ctx.nav(p),
                    target: "_blank",
                    rel: "noopener",
                    onClick: _cache[5] || (_cache[5] = $event => (_ctx.track('nav_click')))
                  }, "導航", 8 /* PROPS */, _hoisted_23)
                ]))
              }), 128 /* KEYED_FRAGMENT */))
            ]),
            _createElementVNode("p", _hoisted_24, [
              _createTextVNode("資料來源：" + _toDisplayString(_ctx.source === 'TDX' ? '交通部 TDX 即時資料' : '示意數值（串接交通部 TDX、市府開放資料平台後即時更新）'), 1 /* TEXT */),
              _cache[21] || (_cache[21] = _createElementVNode("br", null, null, -1 /* CACHED */)),
              _cache[22] || (_cache[22] = _createTextVNode("僅列出合法公私立停車場，不含任何商業廣告", -1 /* CACHED */))
            ]),
            _createElementVNode("a", {
              class: "btn btn--ghost btn--block",
              href: '/feedback?src=' + _ctx.src
            }, [...(_cache[23] || (_cache[23] = [
              _createTextVNode("1 分鐘不記名問卷 ", -1 /* CACHED */),
              _createElementVNode("span", { class: "arr" }, "→", -1 /* CACHED */)
            ]))], 8 /* PROPS */, _hoisted_25)
          ])),
    (_ctx.showBadge)
      ? (_openBlock(), _createElementBlock("div", {
          key: 3,
          class: "badge-pop",
          onClick: _cache[7] || (_cache[7] = $event => (_ctx.showBadge = false)),
          role: "dialog",
          "aria-label": "獲得徽章"
        }, [
          _createElementVNode("div", _hoisted_26, [
            _cache[25] || (_cache[25] = _createStaticVNode("<div class=\"badge-big\" aria-hidden=\"true\"><svg viewBox=\"0 0 48 48\"><circle cx=\"24\" cy=\"24\" r=\"22\"></circle><path d=\"M24 11l3.8 8 8.7 1-6.4 6 1.7 8.6L24 30.4 16.2 34.6 17.9 26l-6.4-6 8.7-1z\"></path></svg></div><span class=\"mono\">BADGE UNLOCKED</span><b>一中商圈友善用路人</b><p>謝謝你花 30 秒，從行人的角度看這個路口。<br><small class=\"t-dim\">純公益數位宣導徽章・非商業折價券</small></p>", 4)),
            _createElementVNode("button", {
              class: "btn btn--green",
              onClick: _cache[6] || (_cache[6] = _withModifiers($event => {_ctx.showBadge = false; _ctx.toParking()}, ["stop"]))
            }, "查看周邊合法停車位 →")
          ])
        ]))
      : _createCommentVNode("v-if", true)
  ], 64 /* STABLE_FRAGMENT */))
}
