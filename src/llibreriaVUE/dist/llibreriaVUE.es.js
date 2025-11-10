import { createElementBlock as c, openBlock as a, normalizeClass as i, createElementVNode as t, toDisplayString as r, createBlock as u, Teleport as m, createCommentVNode as y, withModifiers as p, renderSlot as _ } from "vue";
const l = (e, o) => {
  const s = e.__vccOpts || e;
  for (const [n, d] of o)
    s[n] = d;
  return s;
}, f = { class: "content" }, v = {
  __name: "MyAlert",
  props: {
    type: { type: String, default: "info" },
    message: { type: String, required: !0 }
  },
  setup(e) {
    return (o, s) => (a(), c("div", {
      class: i(["my-alert", e.type]),
      role: "alert"
    }, [
      t("div", f, r(e.message), 1)
    ], 2));
  }
}, h = /* @__PURE__ */ l(v, [["__scopeId", "data-v-ab6c7f78"]]), g = {
  __name: "MyBadge",
  props: {
    text: { type: String, required: !0 },
    color: { type: String, default: "gray" }
  },
  setup(e) {
    return (o, s) => (a(), c("span", {
      class: i(["my-badge", e.color])
    }, r(e.text), 3));
  }
}, M = /* @__PURE__ */ l(g, [["__scopeId", "data-v-bba96484"]]), b = { class: "modal" }, $ = { class: "modal-header" }, S = { class: "modal-body" }, k = {
  __name: "MyModal",
  props: {
    visible: { type: Boolean, required: !0 },
    title: { type: String, default: "" }
  },
  emits: ["close"],
  setup(e, { emit: o }) {
    const s = o;
    function n() {
      s("close");
    }
    return (d, A) => (a(), u(m, { to: "body" }, [
      e.visible ? (a(), c("div", {
        key: 0,
        class: "modal-overlay",
        onClick: p(n, ["self"])
      }, [
        t("div", b, [
          t("header", $, [
            t("h3", null, r(e.title), 1),
            t("button", {
              class: "close",
              onClick: n
            }, "✕")
          ]),
          t("section", S, [
            _(d.$slots, "default", {}, void 0, !0)
          ])
        ])
      ])) : y("", !0)
    ]));
  }
}, x = /* @__PURE__ */ l(k, [["__scopeId", "data-v-54aafd93"]]), B = { class: "my-navbar" }, C = { class: "left" }, N = { class: "right" }, I = {
  __name: "MyNavbar",
  props: {
    title: { type: String, default: "" }
  },
  setup(e) {
    return (o, s) => (a(), c("header", B, [
      t("div", C, r(e.title), 1),
      t("div", N, [
        _(o.$slots, "default", {}, void 0, !0)
      ])
    ]));
  }
}, q = /* @__PURE__ */ l(I, [["__scopeId", "data-v-cf28092b"]]), V = {
  install(e) {
    e.component("MyBadge", M), e.component("MyAlert", h), e.component("MyModal", x), e.component("MyNavbar", q);
  }
};
export {
  h as MyAlert,
  M as MyBadge,
  x as MyModal,
  q as MyNavbar,
  V as default
};
