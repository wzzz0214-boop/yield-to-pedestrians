// 由 scripts/build-templates.js 自動產生，請勿手動修改
import { createElementVNode as _createElementVNode, toDisplayString as _toDisplayString, renderList as _renderList, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, createTextVNode as _createTextVNode, createCommentVNode as _createCommentVNode, normalizeStyle as _normalizeStyle, normalizeClass as _normalizeClass, vModelSelect as _vModelSelect, withDirectives as _withDirectives, vModelText as _vModelText, withModifiers as _withModifiers, vShow as _vShow, createStaticVNode as _createStaticVNode } from "vue"

const _hoisted_1 = { class: "wrap dash-sec" }
const _hoisted_2 = { class: "dash-head" }
const _hoisted_3 = { class: "mono t-dim" }
const _hoisted_4 = { class: "kpis" }
const _hoisted_5 = { class: "kpi__top" }
const _hoisted_6 = { class: "mono" }
const _hoisted_7 = { class: "kpi__status mono" }
const _hoisted_8 = { "aria-hidden": "true" }
const _hoisted_9 = { class: "kpi__num" }
const _hoisted_10 = { key: 0 }
const _hoisted_11 = ["aria-label"]
const _hoisted_12 = { class: "kpi__foot mono" }
const _hoisted_13 = { class: "wrap dash-sec dash-charts" }
const _hoisted_14 = { class: "chart" }
const _hoisted_15 = { class: "hbars" }
const _hoisted_16 = ["onMousemove"]
const _hoisted_17 = { class: "hbar__name" }
const _hoisted_18 = { class: "hbar__track" }
const _hoisted_19 = { class: "hbar__v" }
const _hoisted_20 = { class: "chart" }
const _hoisted_21 = { class: "vbars" }
const _hoisted_22 = ["onMousemove"]
const _hoisted_23 = { class: "vbar__v" }
const _hoisted_24 = { class: "vbar__col" }
const _hoisted_25 = { class: "vbar__name" }
const _hoisted_26 = { class: "t-muted" }
const _hoisted_27 = { class: "chart chart--wide" }
const _hoisted_28 = {
  key: 0,
  class: "gbars"
}
const _hoisted_29 = { class: "gbar__cols" }
const _hoisted_30 = ["onMousemove"]
const _hoisted_31 = ["onMousemove"]
const _hoisted_32 = { class: "gbar__name" }
const _hoisted_33 = { class: "gbar__chg mono" }
const _hoisted_34 = {
  key: 1,
  class: "dtable"
}
const _hoisted_35 = { class: "wrap dash-sec obs" }
const _hoisted_36 = { class: "obs__grid" }
const _hoisted_37 = { class: "ofield" }
const _hoisted_38 = ["value"]
const _hoisted_39 = { class: "ofield" }
const _hoisted_40 = { class: "opt-grid" }
const _hoisted_41 = { class: "ofield-row" }
const _hoisted_42 = { class: "ofield" }
const _hoisted_43 = { class: "ofield" }
const _hoisted_44 = { class: "ofield-row three" }
const _hoisted_45 = { class: "ofield" }
const _hoisted_46 = { class: "ofield" }
const _hoisted_47 = { class: "ofield" }
const _hoisted_48 = { class: "ofield" }
const _hoisted_49 = { class: "form__submit" }
const _hoisted_50 = ["disabled"]
const _hoisted_51 = {
  key: 0,
  class: "field__err"
}
const _hoisted_52 = {
  key: 1,
  class: "t-green"
}
const _hoisted_53 = { class: "obs__list" }
const _hoisted_54 = { class: "dash-head" }
const _hoisted_55 = { class: "mono t-dim" }
const _hoisted_56 = ["disabled"]
const _hoisted_57 = {
  key: 0,
  class: "empty"
}
const _hoisted_58 = {
  key: 1,
  class: "dtable"
}
const _hoisted_59 = { class: "mono" }

export function render(_ctx, _cache) {
  return (_openBlock(), _createElementBlock(_Fragment, null, [
    _createElementVNode("section", _hoisted_1, [
      _createElementVNode("div", _hoisted_2, [
        _cache[16] || (_cache[16] = _createElementVNode("span", { class: "label" }, "§08.1 — KPI vs Target", -1 /* CACHED */)),
        _createElementVNode("span", _hoisted_3, "更新於 " + _toDisplayString(_ctx.updated), 1 /* TEXT */)
      ]),
      _createElementVNode("div", _hoisted_4, [
        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.kpis, (k) => {
          return (_openBlock(), _createElementBlock("article", {
            key: k.key,
            class: _normalizeClass(["kpi", { 'is-met': k.met }])
          }, [
            _createElementVNode("div", _hoisted_5, [
              _createElementVNode("span", _hoisted_6, _toDisplayString(k.label), 1 /* TEXT */),
              _createElementVNode("span", _hoisted_7, [
                _createElementVNode("i", _hoisted_8, _toDisplayString(k.met ? '✓' : k.pending ? '…' : '→'), 1 /* TEXT */),
                _createTextVNode(_toDisplayString(k.met ? '已達標' : k.pending ? '待資料' : '進行中'), 1 /* TEXT */)
              ])
            ]),
            _createElementVNode("b", _hoisted_9, [
              _createTextVNode(_toDisplayString(k.display), 1 /* TEXT */),
              (k.unit)
                ? (_openBlock(), _createElementBlock("small", _hoisted_10, _toDisplayString(k.unit), 1 /* TEXT */))
                : _createCommentVNode("v-if", true)
            ]),
            _createElementVNode("div", {
              class: "kpi__meter",
              role: "img",
              "aria-label": k.label + ' ' + k.display + k.unit + '，目標 ' + k.target + k.unit
            }, [
              _createElementVNode("i", {
                style: _normalizeStyle({ width: Math.min(100, k.progress) + '%' })
              }, null, 4 /* STYLE */)
            ], 8 /* PROPS */, _hoisted_11),
            _createElementVNode("div", _hoisted_12, [
              _createElementVNode("span", null, "目標 " + _toDisplayString(k.targetText), 1 /* TEXT */),
              _createElementVNode("span", null, _toDisplayString(k.sub), 1 /* TEXT */)
            ])
          ], 2 /* CLASS */))
        }), 128 /* KEYED_FRAGMENT */))
      ])
    ]),
    _createElementVNode("section", _hoisted_13, [
      _createElementVNode("article", _hoisted_14, [
        _cache[17] || (_cache[17] = _createElementVNode("header", null, [
          _createElementVNode("h3", null, "掃碼人次・依入口"),
          _createElementVNode("span", { class: "mono t-dim" }, "不重複工作階段")
        ], -1 /* CACHED */)),
        _createElementVNode("div", _hoisted_15, [
          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.srcRows, (r) => {
            return (_openBlock(), _createElementBlock("div", {
              key: r.k,
              class: "hbar",
              onMousemove: $event => (_ctx.tip($event, r.name + '：' + r.v + ' 人次')),
              onMouseleave: _cache[0] || (_cache[0] = $event => (_ctx.tip(null)))
            }, [
              _createElementVNode("span", _hoisted_17, _toDisplayString(r.name), 1 /* TEXT */),
              _createElementVNode("span", _hoisted_18, [
                _createElementVNode("i", {
                  style: _normalizeStyle({ width: (r.v / _ctx.srcMax * 100) + '%' })
                }, null, 4 /* STYLE */)
              ]),
              _createElementVNode("span", _hoisted_19, _toDisplayString(r.v), 1 /* TEXT */)
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_16))
          }), 128 /* KEYED_FRAGMENT */))
        ])
      ]),
      _createElementVNode("article", _hoisted_20, [
        _cache[20] || (_cache[20] = _createElementVNode("header", null, [
          _createElementVNode("h3", null, "短影音完播率"),
          _createElementVNode("span", { class: "mono t-dim" }, "完播 ÷ 播放・虛線為目標 65%")
        ], -1 /* CACHED */)),
        _createElementVNode("div", _hoisted_21, [
          _cache[19] || (_cache[19] = _createElementVNode("div", {
            class: "vbars__target",
            style: {"bottom":"65%"}
          }, [
            _createElementVNode("span", { class: "mono" }, "65%")
          ], -1 /* CACHED */)),
          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.kpi.byFilm, (f) => {
            return (_openBlock(), _createElementBlock("div", {
              key: f.film,
              class: "vbar",
              onMousemove: $event => (_ctx.tip($event, '第 ' + f.film + ' 支：' + f.completes + ' / ' + f.plays + ' 次播放，完播率 ' + f.rate + '%')),
              onMouseleave: _cache[1] || (_cache[1] = $event => (_ctx.tip(null)))
            }, [
              _createElementVNode("span", _hoisted_23, _toDisplayString(f.plays ? f.rate + '%' : '—'), 1 /* TEXT */),
              _createElementVNode("span", _hoisted_24, [
                _createElementVNode("i", {
                  style: _normalizeStyle({ height: f.rate + '%' })
                }, null, 4 /* STYLE */)
              ]),
              _createElementVNode("span", _hoisted_25, [
                _createTextVNode("第 " + _toDisplayString(f.film) + " 支", 1 /* TEXT */),
                _cache[18] || (_cache[18] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                _createElementVNode("small", _hoisted_26, _toDisplayString(_ctx.filmNames[f.film]), 1 /* TEXT */)
              ])
            ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_22))
          }), 128 /* KEYED_FRAGMENT */))
        ])
      ]),
      _createElementVNode("article", _hoisted_27, [
        _createElementVNode("header", null, [
          _cache[21] || (_cache[21] = _createElementVNode("h3", null, "熱點違停輛次・前測 vs 後測", -1 /* CACHED */)),
          _cache[22] || (_cache[22] = _createElementVNode("div", { class: "legend mono" }, [
            _createElementVNode("span", null, [
              _createElementVNode("i", { class: "sw sw--pre" }),
              _createTextVNode("前測（第 1–2 週）")
            ]),
            _createElementVNode("span", null, [
              _createElementVNode("i", { class: "sw sw--post" }),
              _createTextVNode("後測（第 10–11 週）")
            ])
          ], -1 /* CACHED */)),
          _createElementVNode("button", {
            class: "chip",
            onClick: _cache[2] || (_cache[2] = $event => (_ctx.showTable = !_ctx.showTable))
          }, _toDisplayString(_ctx.showTable ? '看圖表' : '看表格'), 1 /* TEXT */)
        ]),
        (!_ctx.showTable)
          ? (_openBlock(), _createElementBlock("div", _hoisted_28, [
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.kpi.reduction, (h) => {
                return (_openBlock(), _createElementBlock("div", {
                  key: h.code,
                  class: "gbar"
                }, [
                  _createElementVNode("div", _hoisted_29, [
                    _createElementVNode("span", {
                      class: "gcol",
                      onMousemove: $event => (_ctx.tip($event, h.name + ' 前測平均：' + _ctx.fmt(h.pre) + ' 輛（' + h.preCount + ' 筆）')),
                      onMouseleave: _cache[3] || (_cache[3] = $event => (_ctx.tip(null)))
                    }, [
                      _createElementVNode("em", null, _toDisplayString(_ctx.fmt(h.pre)), 1 /* TEXT */),
                      _createElementVNode("i", {
                        class: "pre",
                        style: _normalizeStyle({ height: _ctx.pct(h.pre) + '%' })
                      }, null, 4 /* STYLE */)
                    ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_30),
                    _createElementVNode("span", {
                      class: "gcol",
                      onMousemove: $event => (_ctx.tip($event, h.name + ' 後測平均：' + _ctx.fmt(h.post) + ' 輛（' + h.postCount + ' 筆）')),
                      onMouseleave: _cache[4] || (_cache[4] = $event => (_ctx.tip(null)))
                    }, [
                      _createElementVNode("em", null, _toDisplayString(_ctx.fmt(h.post)), 1 /* TEXT */),
                      _createElementVNode("i", {
                        class: "post",
                        style: _normalizeStyle({ height: _ctx.pct(h.post) + '%' })
                      }, null, 4 /* STYLE */)
                    ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_31)
                  ]),
                  _createElementVNode("span", _hoisted_32, [
                    _createElementVNode("b", null, _toDisplayString(h.code), 1 /* TEXT */),
                    _createTextVNode(" " + _toDisplayString(h.name), 1 /* TEXT */)
                  ]),
                  _createElementVNode("span", _hoisted_33, _toDisplayString(h.change === null ? '待前後測資料' : (h.change >= 0 ? '↓ 減少 ' + h.change + '%' : '↑ 增加 ' + (-h.change) + '%')), 1 /* TEXT */)
                ]))
              }), 128 /* KEYED_FRAGMENT */))
            ]))
          : (_openBlock(), _createElementBlock("table", _hoisted_34, [
              _cache[23] || (_cache[23] = _createElementVNode("thead", null, [
                _createElementVNode("tr", null, [
                  _createElementVNode("th", null, "熱點"),
                  _createElementVNode("th", null, "前測平均（輛/30 分）"),
                  _createElementVNode("th", null, "筆數"),
                  _createElementVNode("th", null, "後測平均"),
                  _createElementVNode("th", null, "筆數"),
                  _createElementVNode("th", null, "變化")
                ])
              ], -1 /* CACHED */)),
              _createElementVNode("tbody", null, [
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.kpi.reduction, (h) => {
                  return (_openBlock(), _createElementBlock("tr", {
                    key: h.code
                  }, [
                    _createElementVNode("td", null, _toDisplayString(h.code) + " " + _toDisplayString(h.name), 1 /* TEXT */),
                    _createElementVNode("td", null, _toDisplayString(_ctx.fmt(h.pre)), 1 /* TEXT */),
                    _createElementVNode("td", null, _toDisplayString(h.preCount), 1 /* TEXT */),
                    _createElementVNode("td", null, _toDisplayString(_ctx.fmt(h.post)), 1 /* TEXT */),
                    _createElementVNode("td", null, _toDisplayString(h.postCount), 1 /* TEXT */),
                    _createElementVNode("td", null, _toDisplayString(h.change === null ? '—' : h.change + '%'), 1 /* TEXT */)
                  ]))
                }), 128 /* KEYED_FRAGMENT */))
              ])
            ])),
        _cache[24] || (_cache[24] = _createElementVNode("p", { class: "mono t-dim chart__note" }, "違停輛次＝觀察 30 分鐘內汽車＋機車累積違停數；同熱點多筆紀錄取平均。", -1 /* CACHED */))
      ])
    ]),
    _createElementVNode("section", _hoisted_35, [
      _cache[36] || (_cache[36] = _createStaticVNode("<div class=\"sec-head\"><div class=\"sec-head__idx\"><span class=\"label label--red\">§08.2 — Field Survey</span></div><div class=\"sec-head__title\"><h2 class=\"display\" style=\"font-size:clamp(48px,6vw,96px);\">Field<br>records.</h2></div><div class=\"sec-head__meta mono t-dim\">對應附錄四<br>現地觀察紀錄表</div></div>", 1)),
      _createElementVNode("div", _hoisted_36, [
        _createElementVNode("form", {
          class: "obs__form",
          onSubmit: _cache[14] || (_cache[14] = _withModifiers((...args) => (_ctx.addObs && _ctx.addObs(...args)), ["prevent"])),
          novalidate: ""
        }, [
          _createElementVNode("label", _hoisted_37, [
            _cache[25] || (_cache[25] = _createElementVNode("span", { class: "mono" }, "觀察熱點", -1 /* CACHED */)),
            _withDirectives(_createElementVNode("select", {
              class: "input",
              "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((_ctx.obs.hotspot) = $event))
            }, [
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.hotspots, (h) => {
                return (_openBlock(), _createElementBlock("option", {
                  key: h._id,
                  value: h._id
                }, _toDisplayString(h.code) + " " + _toDisplayString(h.name), 9 /* TEXT, PROPS */, _hoisted_38))
              }), 128 /* KEYED_FRAGMENT */))
            ], 512 /* NEED_PATCH */), [
              [_vModelSelect, _ctx.obs.hotspot]
            ])
          ]),
          _createElementVNode("div", _hoisted_39, [
            _cache[26] || (_cache[26] = _createElementVNode("span", { class: "mono" }, "調查階段", -1 /* CACHED */)),
            _createElementVNode("div", _hoisted_40, [
              _createElementVNode("button", {
                type: "button",
                class: _normalizeClass(["opt", { 'is-on': _ctx.obs.phase === 'pre' }]),
                onClick: _cache[6] || (_cache[6] = $event => (_ctx.obs.phase = 'pre'))
              }, "前測（第 1–2 週）", 2 /* CLASS */),
              _createElementVNode("button", {
                type: "button",
                class: _normalizeClass(["opt", { 'is-on': _ctx.obs.phase === 'post' }]),
                onClick: _cache[7] || (_cache[7] = $event => (_ctx.obs.phase = 'post'))
              }, "後測（第 10–11 週）", 2 /* CLASS */)
            ])
          ]),
          _createElementVNode("div", _hoisted_41, [
            _createElementVNode("label", _hoisted_42, [
              _cache[27] || (_cache[27] = _createElementVNode("span", { class: "mono" }, "日期", -1 /* CACHED */)),
              _withDirectives(_createElementVNode("input", {
                class: "input",
                type: "date",
                "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((_ctx.obs.date) = $event))
              }, null, 512 /* NEED_PATCH */), [
                [_vModelText, _ctx.obs.date]
              ])
            ]),
            _createElementVNode("label", _hoisted_43, [
              _cache[29] || (_cache[29] = _createElementVNode("span", { class: "mono" }, "時段", -1 /* CACHED */)),
              _withDirectives(_createElementVNode("select", {
                class: "input",
                "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((_ctx.obs.slot) = $event))
              }, [...(_cache[28] || (_cache[28] = [
                _createElementVNode("option", { value: "weekday" }, "平日傍晚 17:00–19:00", -1 /* CACHED */),
                _createElementVNode("option", { value: "weekend" }, "假日尖峰 14:00–20:00", -1 /* CACHED */)
              ]))], 512 /* NEED_PATCH */), [
                [_vModelSelect, _ctx.obs.slot]
              ])
            ])
          ]),
          _createElementVNode("div", _hoisted_44, [
            _createElementVNode("label", _hoisted_45, [
              _cache[30] || (_cache[30] = _createElementVNode("span", { class: "mono" }, "汽車違停（輛）", -1 /* CACHED */)),
              _withDirectives(_createElementVNode("input", {
                class: "input",
                type: "number",
                min: "0",
                max: "500",
                "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((_ctx.obs.car) = $event))
              }, null, 512 /* NEED_PATCH */), [
                [
                  _vModelText,
                  _ctx.obs.car,
                  void 0,
                  { number: true }
                ]
              ])
            ]),
            _createElementVNode("label", _hoisted_46, [
              _cache[31] || (_cache[31] = _createElementVNode("span", { class: "mono" }, "機車違停（輛）", -1 /* CACHED */)),
              _withDirectives(_createElementVNode("input", {
                class: "input",
                type: "number",
                min: "0",
                max: "500",
                "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((_ctx.obs.scooter) = $event))
              }, null, 512 /* NEED_PATCH */), [
                [
                  _vModelText,
                  _ctx.obs.scooter,
                  void 0,
                  { number: true }
                ]
              ])
            ]),
            _createElementVNode("label", _hoisted_47, [
              _cache[32] || (_cache[32] = _createElementVNode("span", { class: "mono" }, "行人被迫走入車道（次）", -1 /* CACHED */)),
              _withDirectives(_createElementVNode("input", {
                class: "input",
                type: "number",
                min: "0",
                max: "500",
                "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((_ctx.obs.pedForced) = $event))
              }, null, 512 /* NEED_PATCH */), [
                [
                  _vModelText,
                  _ctx.obs.pedForced,
                  void 0,
                  { number: true }
                ]
              ])
            ])
          ]),
          _createElementVNode("label", _hoisted_48, [
            _cache[33] || (_cache[33] = _createElementVNode("span", { class: "mono" }, "違停與視線受阻描述（選填，勿寫車牌）", -1 /* CACHED */)),
            _withDirectives(_createElementVNode("input", {
              class: "input",
              "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((_ctx.obs.note) = $event)),
              maxlength: "200"
            }, null, 512 /* NEED_PATCH */), [
              [_vModelText, _ctx.obs.note]
            ])
          ]),
          _createElementVNode("div", _hoisted_49, [
            _createElementVNode("button", {
              class: "btn btn--red",
              disabled: _ctx.saving
            }, [
              _createTextVNode(_toDisplayString(_ctx.saving ? '儲存中…' : '新增紀錄') + " ", 1 /* TEXT */),
              _cache[34] || (_cache[34] = _createElementVNode("span", { class: "arr" }, "→", -1 /* CACHED */))
            ], 8 /* PROPS */, _hoisted_50),
            (_ctx.obsErr)
              ? (_openBlock(), _createElementBlock("span", _hoisted_51, _toDisplayString(_ctx.obsErr), 1 /* TEXT */))
              : _createCommentVNode("v-if", true),
            (_ctx.obsOk)
              ? (_openBlock(), _createElementBlock("span", _hoisted_52, "已儲存 ✓"))
              : _createCommentVNode("v-if", true)
          ])
        ], 32 /* NEED_HYDRATION */),
        _createElementVNode("div", _hoisted_53, [
          _createElementVNode("div", _hoisted_54, [
            _createElementVNode("span", _hoisted_55, "最近紀錄 " + _toDisplayString(_ctx.records.length) + " 筆", 1 /* TEXT */),
            _createElementVNode("button", {
              class: "chip",
              onClick: _cache[15] || (_cache[15] = (...args) => (_ctx.exportCsv && _ctx.exportCsv(...args))),
              disabled: !_ctx.records.length
            }, "匯出 CSV", 8 /* PROPS */, _hoisted_56)
          ]),
          (!_ctx.records.length)
            ? (_openBlock(), _createElementBlock("p", _hoisted_57, "尚無現勘紀錄。第 1–2 週現勘時在左側填入前測數據。"))
            : (_openBlock(), _createElementBlock("table", _hoisted_58, [
                _cache[35] || (_cache[35] = _createElementVNode("thead", null, [
                  _createElementVNode("tr", null, [
                    _createElementVNode("th", null, "熱點"),
                    _createElementVNode("th", null, "階段"),
                    _createElementVNode("th", null, "日期"),
                    _createElementVNode("th", null, "汽車"),
                    _createElementVNode("th", null, "機車"),
                    _createElementVNode("th", null, "行人入車道")
                  ])
                ], -1 /* CACHED */)),
                _createElementVNode("tbody", null, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.records.slice(0, 12), (r) => {
                    return (_openBlock(), _createElementBlock("tr", {
                      key: r.key
                    }, [
                      _createElementVNode("td", null, _toDisplayString(r.code), 1 /* TEXT */),
                      _createElementVNode("td", null, _toDisplayString(r.phase === 'pre' ? '前測' : '後測'), 1 /* TEXT */),
                      _createElementVNode("td", _hoisted_59, _toDisplayString(r.date), 1 /* TEXT */),
                      _createElementVNode("td", null, _toDisplayString(r.car), 1 /* TEXT */),
                      _createElementVNode("td", null, _toDisplayString(r.scooter), 1 /* TEXT */),
                      _createElementVNode("td", null, _toDisplayString(r.pedForced), 1 /* TEXT */)
                    ]))
                  }), 128 /* KEYED_FRAGMENT */))
                ])
              ]))
        ])
      ])
    ]),
    _withDirectives(_createElementVNode("div", {
      class: "dtip",
      ref: "tipEl",
      style: _normalizeStyle(_ctx.tipPos)
    }, _toDisplayString(_ctx.tipText), 5 /* TEXT, STYLE */), [
      [_vShow, _ctx.tipText]
    ])
  ], 64 /* STABLE_FRAGMENT */))
}
