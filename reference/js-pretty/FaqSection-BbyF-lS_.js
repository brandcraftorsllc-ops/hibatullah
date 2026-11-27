import { i as e, l as t, r as n, t as r } from "./utils-CIrwtwMh.js";
import { i, r as a, s as o } from "./index-DIHqqP2v.js";
import { A as s } from "./Bismillah-CFcp_VUZ.js";
import { n as c, r as l } from "./Quote-Db-EPVHc.js";
var u = s(`ChevronDown`, [[`path`, { d: `m6 9 6 6 6-6`, key: `qrunsl` }]]),
  d = t(e(), 1),
  f = n(),
  p = Object.defineProperty,
  m = (e, t) => p(e, `name`, { value: t, configurable: !0 });
function h(e, t) {
  let n = d.createContext(t);
  n.displayName = e + `Context`;
  let r = m((e) => {
    let { children: t, ...r } = e,
      i = d.useMemo(() => r, Object.values(r));
    return (0, f.jsx)(n.Provider, { value: i, children: t });
  }, `Provider`);
  r.displayName = e + `Provider`;
  function i(r, i = {}) {
    let { optional: a = !1 } = i,
      o = d.useContext(n);
    if (o) return o;
    if (t !== void 0) return t;
    if (!a) throw Error(`\`${r}\` must be used within \`${e}\``);
  }
  return (m(i, `useContext`), [r, i]);
}
m(h, `createContext`);
function g(e, t = []) {
  let n = [];
  function r(t, r) {
    let i = d.createContext(r);
    i.displayName = t + `Context`;
    let a = n.length;
    n = [...n, r];
    let o = m((t) => {
      let { scope: n, children: r, ...o } = t,
        s = n?.[e]?.[a] || i,
        c = d.useMemo(() => o, Object.values(o));
      return (0, f.jsx)(s.Provider, { value: c, children: r });
    }, `Provider`);
    o.displayName = t + `Provider`;
    function s(n, o, s = {}) {
      let { optional: c = !1 } = s,
        l = o?.[e]?.[a] || i,
        u = d.useContext(l);
      if (u) return u;
      if (r !== void 0) return r;
      if (!c) throw Error(`\`${n}\` must be used within \`${t}\``);
    }
    return (m(s, `useContext`), [o, s]);
  }
  m(r, `createContext`);
  let i = m(() => {
    let t = n.map((e) => d.createContext(e));
    return m(function (n) {
      let r = n?.[e] || t;
      return d.useMemo(() => ({ [`__scope${e}`]: { ...n, [e]: r } }), [n, r]);
    }, `useScope`);
  }, `createScope`);
  return ((i.scopeName = e), [r, _(i, ...t)]);
}
m(g, `createContextScope`);
function _(...e) {
  let t = e[0];
  if (e.length === 1) return t;
  let n = m(() => {
    let n = e.map((e) => ({ useScope: e(), scopeName: e.scopeName }));
    return m(function (e) {
      let r = n.reduce((t, { useScope: n, scopeName: r }) => {
        let i = n(e)[`__scope${r}`];
        return { ...t, ...i };
      }, {});
      return d.useMemo(() => ({ [`__scope${t.scopeName}`]: r }), [r]);
    }, `useComposedScopes`);
  }, `createScope`);
  return ((n.scopeName = t.scopeName), n);
}
m(_, `composeContextScopes`);
var v = Object.defineProperty,
  y = (e, t) => v(e, `name`, { value: t, configurable: !0 });
function b(e) {
  let t = e + `CollectionProvider`,
    [n, r] = g(t),
    [o, s] = n(t, { collectionRef: { current: null }, itemMap: new Map() }),
    c = y((e) => {
      let { scope: t, children: n } = e,
        r = d.useRef(null),
        i = d.useRef(new Map()).current;
      return (0, f.jsx)(o, {
        scope: t,
        itemMap: i,
        collectionRef: r,
        children: n,
      });
    }, `CollectionProvider`);
  c.displayName = t;
  let l = e + `CollectionSlot`,
    u = a(l),
    p = d.forwardRef((e, t) => {
      let { scope: n, children: r } = e,
        a = s(l, n),
        o = i(t, a.collectionRef);
      return (0, f.jsx)(u, { ref: o, children: r });
    });
  p.displayName = l;
  let m = e + `CollectionItemSlot`,
    h = `data-radix-collection-item`,
    _ = a(m),
    v = d.forwardRef((e, t) => {
      let { scope: n, children: r, ...a } = e,
        o = d.useRef(null),
        c = i(t, o),
        l = s(m, n);
      return (
        d.useEffect(
          () => (
            l.itemMap.set(o, { ref: o, ...a }),
            () => void l.itemMap.delete(o)
          ),
        ),
        (0, f.jsx)(_, { [h]: ``, ref: c, children: r })
      );
    });
  v.displayName = m;
  function b(t) {
    let n = s(e + `CollectionConsumer`, t);
    return d.useCallback(() => {
      let e = n.collectionRef.current;
      if (!e) return [];
      let t = Array.from(e.querySelectorAll(`[${h}]`));
      return Array.from(n.itemMap.values()).sort(
        (e, n) => t.indexOf(e.ref.current) - t.indexOf(n.ref.current),
      );
    }, [n.collectionRef, n.itemMap]);
  }
  return (y(b, `useCollection`), [{ Provider: c, Slot: p, ItemSlot: v }, b, r]);
}
y(b, `createCollection`);
var x = new WeakMap(),
  S = class e extends Map {
    static {
      y(this, `OrderedDict`);
    }
    #e;
    constructor(e) {
      (super(e), (this.#e = [...super.keys()]), x.set(this, !0));
    }
    set(e, t) {
      return (
        x.get(this) &&
          (this.has(e) ? (this.#e[this.#e.indexOf(e)] = e) : this.#e.push(e)),
        super.set(e, t),
        this
      );
    }
    insert(e, t, n) {
      let r = this.has(t),
        i = this.#e.length,
        a = w(e),
        o = a >= 0 ? a : i + a,
        s = o < 0 || o >= i ? -1 : o;
      if (s === this.size || (r && s === this.size - 1) || s === -1)
        return (this.set(t, n), this);
      let c = this.size + +!r;
      a < 0 && o++;
      let l = [...this.#e],
        u,
        d = !1;
      for (let e = o; e < c; e++)
        if (o === e) {
          let i = l[e];
          (l[e] === t && (i = l[e + 1]),
            r && this.delete(t),
            (u = this.get(i)),
            this.set(t, n));
        } else {
          !d && l[e - 1] === t && (d = !0);
          let n = l[d ? e : e - 1],
            r = u;
          ((u = this.get(n)), this.delete(n), this.set(n, r));
        }
      return this;
    }
    with(t, n, r) {
      let i = new e(this);
      return (i.insert(t, n, r), i);
    }
    before(e) {
      let t = this.#e.indexOf(e) - 1;
      if (!(t < 0)) return this.entryAt(t);
    }
    setBefore(e, t, n) {
      let r = this.#e.indexOf(e);
      return r === -1 ? this : this.insert(r, t, n);
    }
    after(e) {
      let t = this.#e.indexOf(e);
      if (((t = t === -1 || t === this.size - 1 ? -1 : t + 1), t !== -1))
        return this.entryAt(t);
    }
    setAfter(e, t, n) {
      let r = this.#e.indexOf(e);
      return r === -1 ? this : this.insert(r + 1, t, n);
    }
    first() {
      return this.entryAt(0);
    }
    last() {
      return this.entryAt(-1);
    }
    clear() {
      return ((this.#e = []), super.clear());
    }
    delete(e) {
      let t = super.delete(e);
      return (t && this.#e.splice(this.#e.indexOf(e), 1), t);
    }
    deleteAt(e) {
      let t = this.keyAt(e);
      return t !== void 0 && this.delete(t);
    }
    at(e) {
      let t = C(this.#e, e);
      if (t !== void 0) return this.get(t);
    }
    entryAt(e) {
      let t = C(this.#e, e);
      if (t !== void 0) return [t, this.get(t)];
    }
    indexOf(e) {
      return this.#e.indexOf(e);
    }
    keyAt(e) {
      return C(this.#e, e);
    }
    from(e, t) {
      let n = this.indexOf(e);
      if (n === -1) return;
      let r = n + t;
      return (
        r < 0 && (r = 0),
        r >= this.size && (r = this.size - 1),
        this.at(r)
      );
    }
    keyFrom(e, t) {
      let n = this.indexOf(e);
      if (n === -1) return;
      let r = n + t;
      return (
        r < 0 && (r = 0),
        r >= this.size && (r = this.size - 1),
        this.keyAt(r)
      );
    }
    find(e, t) {
      let n = 0;
      for (let r of this) {
        if (Reflect.apply(e, t, [r, n, this])) return r;
        n++;
      }
    }
    findIndex(e, t) {
      let n = 0;
      for (let r of this) {
        if (Reflect.apply(e, t, [r, n, this])) return n;
        n++;
      }
      return -1;
    }
    filter(t, n) {
      let r = [],
        i = 0;
      for (let e of this) (Reflect.apply(t, n, [e, i, this]) && r.push(e), i++);
      return new e(r);
    }
    map(t, n) {
      let r = [],
        i = 0;
      for (let e of this)
        (r.push([e[0], Reflect.apply(t, n, [e, i, this])]), i++);
      return new e(r);
    }
    reduce(...e) {
      let [t, n] = e,
        r = 0,
        i = n ?? this.at(0);
      for (let n of this)
        ((i =
          r === 0 && e.length === 1
            ? n
            : Reflect.apply(t, this, [i, n, r, this])),
          r++);
      return i;
    }
    reduceRight(...e) {
      let [t, n] = e,
        r = n ?? this.at(-1);
      for (let n = this.size - 1; n >= 0; n--) {
        let i = this.at(n);
        r =
          n === this.size - 1 && e.length === 1
            ? i
            : Reflect.apply(t, this, [r, i, n, this]);
      }
      return r;
    }
    toSorted(t) {
      let n = [...this.entries()].sort(t);
      return new e(n);
    }
    toReversed() {
      let t = new e();
      for (let e = this.size - 1; e >= 0; e--) {
        let n = this.keyAt(e),
          r = this.get(n);
        t.set(n, r);
      }
      return t;
    }
    toSpliced(...t) {
      let n = [...this.entries()];
      return (n.splice(...t), new e(n));
    }
    slice(t, n) {
      let r = new e(),
        i = this.size - 1;
      if (t === void 0) return r;
      (t < 0 && (t += this.size), n !== void 0 && n > 0 && (i = n - 1));
      for (let e = t; e <= i; e++) {
        let t = this.keyAt(e),
          n = this.get(t);
        r.set(t, n);
      }
      return r;
    }
    every(e, t) {
      let n = 0;
      for (let r of this) {
        if (!Reflect.apply(e, t, [r, n, this])) return !1;
        n++;
      }
      return !0;
    }
    some(e, t) {
      let n = 0;
      for (let r of this) {
        if (Reflect.apply(e, t, [r, n, this])) return !0;
        n++;
      }
      return !1;
    }
  };
function C(e, t) {
  if (`at` in Array.prototype) return Array.prototype.at.call(e, t);
  let n = ee(e, t);
  return n === -1 ? void 0 : e[n];
}
y(C, `at`);
function ee(e, t) {
  let n = e.length,
    r = w(t),
    i = r >= 0 ? r : n + r;
  return i < 0 || i >= n ? -1 : i;
}
y(ee, `toSafeIndex`);
function w(e) {
  return e !== e || e === 0 ? 0 : Math.trunc(e);
}
y(w, `toSafeInteger`);
function te(e) {
  let t = e + `CollectionProvider`,
    [n, r] = g(t),
    [o, s] = n(t, {
      collectionElement: null,
      collectionRef: { current: null },
      collectionRefObject: { current: null },
      itemMap: new S(),
      setItemMap: y(() => void 0, `setItemMap`),
    }),
    c = y(
      ({ state: e, ...t }) =>
        e ? (0, f.jsx)(u, { ...t, state: e }) : (0, f.jsx)(l, { ...t }),
      `CollectionProvider`,
    );
  c.displayName = t;
  let l = y((e) => {
    let t = x();
    return (0, f.jsx)(u, { ...e, state: t });
  }, `CollectionInit`);
  l.displayName = t + `Init`;
  let u = y((e) => {
    let { scope: t, children: n, state: r } = e,
      a = d.useRef(null),
      [s, c] = d.useState(null),
      l = i(a, c),
      [u, p] = r;
    return (
      d.useEffect(() => {
        if (!s) return;
        let e = ie(() => {});
        return (
          e.observe(s, { childList: !0, subtree: !0 }),
          () => {
            e.disconnect();
          }
        );
      }, [s]),
      (0, f.jsx)(o, {
        scope: t,
        itemMap: u,
        setItemMap: p,
        collectionRef: l,
        collectionRefObject: a,
        collectionElement: s,
        children: n,
      })
    );
  }, `CollectionProviderImpl`);
  u.displayName = t + `Impl`;
  let p = e + `CollectionSlot`,
    m = a(p),
    h = d.forwardRef((e, t) => {
      let { scope: n, children: r } = e,
        a = s(p, n),
        o = i(t, a.collectionRef);
      return (0, f.jsx)(m, { ref: o, children: r });
    });
  h.displayName = p;
  let _ = e + `CollectionItemSlot`,
    v = a(_),
    b = d.forwardRef((e, t) => {
      let { scope: n, children: r, ...a } = e,
        o = d.useRef(null),
        [c, l] = d.useState(null),
        u = i(t, o, l),
        { setItemMap: p } = s(_, n),
        m = d.useRef(a);
      ne(m.current, a) || (m.current = a);
      let h = m.current;
      return (
        d.useEffect(() => {
          let e = h;
          return (
            p((t) =>
              c
                ? t.has(c)
                  ? t.set(c, { ...e, element: c }).toSorted(T)
                  : (t.set(c, { ...e, element: c }), t.toSorted(T))
                : t,
            ),
            () => {
              p((e) => (!c || !e.has(c) ? e : (e.delete(c), new S(e))));
            }
          );
        }, [c, h, p]),
        (0, f.jsx)(v, { "data-radix-collection-item": ``, ref: u, children: r })
      );
    });
  b.displayName = _;
  function x() {
    return d.useState(new S());
  }
  y(x, `useInitCollection`);
  function C(t) {
    let { itemMap: n } = s(e + `CollectionConsumer`, t);
    return n;
  }
  return (
    y(C, `useCollection`),
    [
      { Provider: c, Slot: h, ItemSlot: b },
      { createCollectionScope: r, useCollection: C, useInitCollection: x },
    ]
  );
}
y(te, `createCollection`);
function ne(e, t) {
  if (e === t) return !0;
  if (typeof e != `object` || typeof t != `object` || e == null || t == null)
    return !1;
  let n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (let r of n)
    if (!Object.prototype.hasOwnProperty.call(t, r) || e[r] !== t[r]) return !1;
  return !0;
}
y(ne, `shallowEqual`);
function re(e, t) {
  return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
y(re, `isElementPreceding`);
function T(e, t) {
  return !e[1].element || !t[1].element
    ? 0
    : re(e[1].element, t[1].element)
      ? -1
      : 1;
}
y(T, `sortByDocumentPosition`);
function ie(e) {
  return new MutationObserver((t) => {
    for (let n of t)
      if (n.type === `childList`) {
        e();
        return;
      }
  });
}
y(ie, `getChildListObserver`);
var ae = Object.defineProperty,
  E = (e, t) => ae(e, `name`, { value: t, configurable: !0 }),
  D = !!(
    typeof window < `u` &&
    window.document &&
    window.document.createElement
  );
function O(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return E(function (r) {
    if ((e?.(r), n === !1 || !r || !r.defaultPrevented)) return t?.(r);
  }, `handleEvent`);
}
E(O, `composeEventHandlers`);
function oe(e) {
  if (!D) throw Error(`Cannot access window outside of the DOM`);
  return e?.ownerDocument?.defaultView ?? window;
}
E(oe, `getOwnerWindow`);
function k(e) {
  if (!D) throw Error(`Cannot access document outside of the DOM`);
  return e?.ownerDocument ?? document;
}
E(k, `getOwnerDocument`);
function se(e, t = !1) {
  let { activeElement: n } = k(e);
  if (!n?.nodeName) return null;
  if (ce(n) && n.contentDocument) return se(n.contentDocument.body, t);
  if (t) {
    let e = n.getAttribute(`aria-activedescendant`);
    if (e) {
      let t = k(n).getElementById(e);
      if (t) return t;
    }
  }
  return n;
}
E(se, `getActiveElement`);
function ce(e) {
  return e.tagName === `IFRAME`;
}
E(ce, `isFrame`);
var A = globalThis?.document ? d.useLayoutEffect : () => {},
  le = Object.defineProperty,
  ue = (e, t) => le(e, `name`, { value: t, configurable: !0 }),
  de = d.useEffectEvent,
  fe = d.useInsertionEffect;
function pe(e) {
  if (typeof de == `function`) return de(e);
  let t = d.useRef(() => {
    throw Error(`Cannot call an event handler while rendering.`);
  });
  return (
    typeof fe == `function`
      ? fe(() => {
          t.current = e;
        })
      : A(() => {
          t.current = e;
        }),
    d.useMemo(
      () =>
        (...e) =>
          t.current?.(...e),
      [],
    )
  );
}
ue(pe, `useEffectEvent`);
var me = Object.defineProperty,
  j = (e, t) => me(e, `name`, { value: t, configurable: !0 }),
  he = d.useInsertionEffect || A;
function M({
  prop: e,
  defaultProp: t,
  onChange: n = j(() => {}, `onChange`),
  caller: r,
}) {
  let [i, a, o] = ge({ defaultProp: t, onChange: n }),
    s = e !== void 0;
  return [
    s ? e : i,
    d.useCallback(
      (t) => {
        if (s) {
          let n = _e(t) ? t(e) : t;
          n !== e && o.current?.(n);
        } else a(t);
      },
      [s, e, a, o],
    ),
  ];
}
j(M, `useControllableState`);
function ge({ defaultProp: e, onChange: t }) {
  let [n, r] = d.useState(e),
    i = d.useRef(n),
    a = d.useRef(t);
  return (
    he(() => {
      a.current = t;
    }, [t]),
    d.useEffect(() => {
      i.current !== n && (a.current?.(n), (i.current = n));
    }, [n, i]),
    [n, r, a]
  );
}
j(ge, `useUncontrolledState`);
function _e(e) {
  return typeof e == `function`;
}
j(_e, `isFunction`);
var ve = Symbol(`RADIX:SYNC_STATE`);
function ye(e, t, n, r) {
  let { prop: i, defaultProp: a, onChange: o, caller: s } = t,
    c = i !== void 0,
    l = pe(o),
    u = [{ ...n, state: a }];
  r && u.push(r);
  let [f, p] = d.useReducer(
      (t, n) => {
        if (n.type === ve) return { ...t, state: n.state };
        let r = e(t, n);
        return (c && !Object.is(r.state, t.state) && l(r.state), r);
      },
      ...u,
    ),
    m = f.state,
    h = d.useRef(m);
  d.useEffect(() => {
    h.current !== m && ((h.current = m), c || l(m));
  }, [m, h, c]);
  let g = d.useMemo(() => (i === void 0 ? f : { ...f, state: i }), [f, i]);
  return (
    d.useEffect(() => {
      c && !Object.is(i, f.state) && p({ type: ve, state: i });
    }, [i, f.state, c]),
    [g, p]
  );
}
j(ye, `useControllableStateReducer`);
var be = t(o(), 1),
  xe = Object.defineProperty,
  Se = (e, t) => xe(e, `name`, { value: t, configurable: !0 }),
  N = [
    `a`,
    `button`,
    `div`,
    `form`,
    `h2`,
    `h3`,
    `img`,
    `input`,
    `label`,
    `li`,
    `nav`,
    `ol`,
    `p`,
    `select`,
    `span`,
    `svg`,
    `ul`,
  ].reduce((e, t) => {
    let n = a(`Primitive.${t}`),
      r = d.forwardRef((e, r) => {
        let { asChild: i, ...a } = e,
          o = i ? n : t;
        return (
          typeof window < `u` && (window[Symbol.for(`radix-ui`)] = !0),
          (0, f.jsx)(o, { ...a, ref: r })
        );
      });
    return ((r.displayName = `Primitive.${t}`), { ...e, [t]: r });
  }, {});
function Ce(e, t) {
  e && be.flushSync(() => e.dispatchEvent(t));
}
Se(Ce, `dispatchDiscreteCustomEvent`);
var we = Object.defineProperty,
  P = (e, t) => we(e, `name`, { value: t, configurable: !0 });
function F(e, t) {
  return d.useReducer((e, n) => t[e][n] ?? e, e);
}
P(F, `useStateMachine`);
var Te = P((e) => {
  let { present: t, children: n } = e,
    r = Ee(t),
    i =
      typeof n == `function` ? n({ present: r.isPresent }) : d.Children.only(n),
    a = L(r.ref, De(i));
  return typeof n == `function` || r.isPresent
    ? d.cloneElement(i, { ref: a })
    : null;
}, `Presence`);
function Ee(e) {
  let [t, n] = d.useState(),
    r = d.useRef(null),
    i = d.useRef(e),
    a = d.useRef(`none`),
    o = d.useRef(void 0),
    [s, c] = F(e ? `mounted` : `unmounted`, {
      mounted: { UNMOUNT: `unmounted`, ANIMATION_OUT: `unmountSuspended` },
      unmountSuspended: { MOUNT: `mounted`, ANIMATION_END: `unmounted` },
      unmounted: { MOUNT: `mounted` },
    });
  return (
    d.useEffect(() => {
      s === `mounted`
        ? ((a.current = o.current ?? R(r.current)), (o.current = void 0))
        : (a.current = `none`);
    }, [s]),
    A(() => {
      let t = r.current,
        n = i.current;
      if (n !== e) {
        let r = a.current,
          s = R(t);
        (e
          ? ((o.current = s), c(`MOUNT`))
          : s === `none` || t?.display === `none`
            ? c(`UNMOUNT`)
            : c(n && r !== s ? `ANIMATION_OUT` : `UNMOUNT`),
          (i.current = e));
      }
    }, [e, c]),
    A(() => {
      if (t) {
        let e,
          n = t.ownerDocument.defaultView ?? window,
          o = P((a) => {
            let o = R(r.current).includes(CSS.escape(a.animationName));
            if (a.target === t && o && (c(`ANIMATION_END`), !i.current)) {
              let r = t.style.animationFillMode;
              ((t.style.animationFillMode = `forwards`),
                (e = n.setTimeout(() => {
                  t.style.animationFillMode === `forwards` &&
                    (t.style.animationFillMode = r);
                })));
            }
          }, `handleAnimationEnd`),
          s = P((e) => {
            e.target === t && (a.current = R(r.current));
          }, `handleAnimationStart`);
        return (
          t.addEventListener(`animationstart`, s),
          t.addEventListener(`animationcancel`, o),
          t.addEventListener(`animationend`, o),
          () => {
            (n.clearTimeout(e),
              t.removeEventListener(`animationstart`, s),
              t.removeEventListener(`animationcancel`, o),
              t.removeEventListener(`animationend`, o));
          }
        );
      }
      c(`ANIMATION_END`);
    }, [t, c]),
    {
      isPresent: [`mounted`, `unmountSuspended`].includes(s),
      ref: d.useCallback((e) => {
        if (e) {
          let t = getComputedStyle(e);
          ((r.current = t), (o.current = R(t)));
        } else r.current = null;
        n(e);
      }, []),
    }
  );
}
P(Ee, `usePresence`);
function I(e, t) {
  if (typeof e == `function`) return e(t);
  e != null && (e.current = t);
}
P(I, `setRef`);
function L(...e) {
  let t = d.useRef(e);
  return (
    (t.current = e),
    d.useCallback((e) => {
      let n = t.current,
        r = !1,
        i = n.map((t) => {
          let n = I(t, e);
          return (!r && typeof n == `function` && (r = !0), n);
        });
      if (r)
        return () => {
          for (let e = 0; e < i.length; e++) {
            let t = i[e];
            typeof t == `function` ? t() : I(n[e], null);
          }
        };
    }, [])
  );
}
P(L, `useStableComposedRefs`);
function R(e) {
  return e?.animationName || `none`;
}
P(R, `getAnimationName`);
function De(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, `ref`)?.get,
    n = t && `isReactWarning` in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t = Object.getOwnPropertyDescriptor(e, `ref`)?.get),
      (n = t && `isReactWarning` in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
P(De, `getElementRef`);
var Oe = Object.defineProperty,
  ke = (e, t) => Oe(e, `name`, { value: t, configurable: !0 }),
  Ae = d.useId || (() => void 0),
  je = 0;
function z(e) {
  let [t, n] = d.useState(Ae());
  return (
    A(() => {
      e || n((e) => e ?? String(je++));
    }, [e]),
    e || (t ? `radix-${t}` : ``)
  );
}
ke(z, `useId`);
var Me = Object.defineProperty,
  B = (e, t) => Me(e, `name`, { value: t, configurable: !0 }),
  V = `Collapsible`,
  [Ne, Pe] = g(V),
  [Fe, H] = Ne(V),
  Ie = d.forwardRef(
    B(function (e, t) {
      let {
          __scopeCollapsible: n,
          open: r,
          defaultOpen: i,
          disabled: a,
          onOpenChange: o,
          ...s
        } = e,
        [c, l] = M({ prop: r, defaultProp: i ?? !1, onChange: o, caller: V });
      return (0, f.jsx)(Fe, {
        scope: n,
        disabled: a,
        contentId: z(),
        open: c,
        onOpenToggle: d.useCallback(() => l((e) => !e), [l]),
        children: (0, f.jsx)(N.div, {
          "data-state": U(c),
          "data-disabled": a ? `` : void 0,
          ...s,
          ref: t,
        }),
      });
    }, `Collapsible`),
  ),
  Le = `CollapsibleTrigger`,
  Re = d.forwardRef(
    B(function (e, t) {
      let { __scopeCollapsible: n, ...r } = e,
        i = H(Le, n);
      return (0, f.jsx)(N.button, {
        type: `button`,
        "aria-controls": i.open ? i.contentId : void 0,
        "aria-expanded": i.open || !1,
        "data-state": U(i.open),
        "data-disabled": i.disabled ? `` : void 0,
        disabled: i.disabled,
        ...r,
        ref: t,
        onClick: O(e.onClick, i.onOpenToggle),
      });
    }, `CollapsibleTrigger`),
  ),
  ze = `CollapsibleContent`,
  Be = d.forwardRef(
    B(function (e, t) {
      let { forceMount: n, ...r } = e,
        i = H(ze, e.__scopeCollapsible);
      return (0, f.jsx)(Te, {
        present: n || i.open,
        children: ({ present: e }) =>
          (0, f.jsx)(Ve, { ...r, ref: t, present: e }),
      });
    }, `CollapsibleContent`),
  ),
  Ve = d.forwardRef(
    B(function (e, t) {
      let { __scopeCollapsible: n, present: r, children: a, ...o } = e,
        s = H(ze, n),
        [c, l] = d.useState(r),
        u = d.useRef(null),
        p = i(t, u),
        m = d.useRef(0),
        h = m.current,
        g = d.useRef(0),
        _ = g.current,
        v = s.open || c,
        y = d.useRef(v),
        b = d.useRef(void 0);
      return (
        d.useEffect(() => {
          let e = requestAnimationFrame(() => (y.current = !1));
          return () => cancelAnimationFrame(e);
        }, []),
        A(() => {
          let e = u.current;
          if (e) {
            ((b.current = b.current || {
              transitionDuration: e.style.transitionDuration,
              animationName: e.style.animationName,
            }),
              (e.style.transitionDuration = `0s`),
              (e.style.animationName = `none`));
            let t = e.getBoundingClientRect();
            ((m.current = t.height),
              (g.current = t.width),
              y.current ||
                ((e.style.transitionDuration = b.current.transitionDuration),
                (e.style.animationName = b.current.animationName)),
              l(r));
          }
        }, [s.open, r]),
        (0, f.jsx)(N.div, {
          "data-state": U(s.open),
          "data-disabled": s.disabled ? `` : void 0,
          id: s.contentId,
          hidden: !v,
          ...o,
          ref: p,
          style: {
            "--radix-collapsible-content-height": h ? `${h}px` : void 0,
            "--radix-collapsible-content-width": _ ? `${_}px` : void 0,
            ...e.style,
          },
          children: v && a,
        })
      );
    }, `CollapsibleContentImpl`),
  );
function U(e) {
  return e ? `open` : `closed`;
}
B(U, `getState`);
var He = Ie,
  Ue = Re,
  We = Be,
  Ge = Object.defineProperty,
  Ke = (e, t) => Ge(e, `name`, { value: t, configurable: !0 }),
  qe = d.createContext(void 0);
function Je(e) {
  let t = d.useContext(qe);
  return e || t || `ltr`;
}
Ke(Je, `useDirection`);
var Ye = Object.defineProperty,
  W = (e, t) => Ye(e, `name`, { value: t, configurable: !0 }),
  G = `Accordion`,
  Xe = [`Home`, `End`, `ArrowDown`, `ArrowUp`, `ArrowLeft`, `ArrowRight`],
  [K, Ze, Qe] = b(G),
  [q, $e] = g(G, [Qe, Pe]),
  J = Pe(),
  et = d.forwardRef(
    W(function (e, t) {
      let { type: n, ...r } = e,
        i = r,
        a = r;
      return (0, f.jsx)(K.Provider, {
        scope: e.__scopeAccordion,
        children:
          n === `multiple`
            ? (0, f.jsx)(ot, { ...a, ref: t })
            : (0, f.jsx)(at, { ...i, ref: t }),
      });
    }, `Accordion`),
  ),
  [tt, nt] = q(G),
  [rt, it] = q(G, { collapsible: !1 }),
  at = d.forwardRef(
    W(function (e, t) {
      let {
          value: n,
          defaultValue: r,
          onValueChange: i = W(() => {}, `onValueChange`),
          collapsible: a = !1,
          ...o
        } = e,
        [s, c] = M({ prop: n, defaultProp: r ?? ``, onChange: i, caller: G });
      return (0, f.jsx)(tt, {
        scope: e.__scopeAccordion,
        value: d.useMemo(() => (s ? [s] : []), [s]),
        onItemOpen: c,
        onItemClose: d.useCallback(() => a && c(``), [a, c]),
        children: (0, f.jsx)(rt, {
          scope: e.__scopeAccordion,
          collapsible: a,
          children: (0, f.jsx)(ct, { ...o, ref: t }),
        }),
      });
    }, `AccordionImplSingle`),
  ),
  ot = d.forwardRef(
    W(function (e, t) {
      let {
          value: n,
          defaultValue: r,
          onValueChange: i = W(() => {}, `onValueChange`),
          ...a
        } = e,
        [o, s] = M({ prop: n, defaultProp: r ?? [], onChange: i, caller: G }),
        c = d.useCallback((e) => s((t = []) => [...t, e]), [s]),
        l = d.useCallback((e) => s((t = []) => t.filter((t) => t !== e)), [s]);
      return (0, f.jsx)(tt, {
        scope: e.__scopeAccordion,
        value: o,
        onItemOpen: c,
        onItemClose: l,
        children: (0, f.jsx)(rt, {
          scope: e.__scopeAccordion,
          collapsible: !0,
          children: (0, f.jsx)(ct, { ...a, ref: t }),
        }),
      });
    }, `AccordionImplMultiple`),
  ),
  [st, Y] = q(G),
  ct = d.forwardRef(
    W(function (e, t) {
      let {
          __scopeAccordion: n,
          disabled: r,
          dir: a,
          orientation: o = `vertical`,
          ...s
        } = e,
        c = d.useRef(null),
        l = i(c, t),
        u = Ze(n),
        p = Je(a) === `ltr`,
        m = O(e.onKeyDown, (e) => {
          if (!Xe.includes(e.key)) return;
          let t = e.target,
            n = u().filter((e) => !e.ref.current?.disabled),
            r = n.findIndex((e) => e.ref.current === t),
            i = n.length;
          if (r === -1) return;
          e.preventDefault();
          let a = r,
            s = i - 1,
            c = W(() => {
              ((a = r + 1), a > s && (a = 0));
            }, `moveNext`),
            l = W(() => {
              ((a = r - 1), a < 0 && (a = s));
            }, `movePrev`);
          switch (e.key) {
            case `Home`:
              a = 0;
              break;
            case `End`:
              a = s;
              break;
            case `ArrowRight`:
              o === `horizontal` && (p ? c() : l());
              break;
            case `ArrowDown`:
              o === `vertical` && c();
              break;
            case `ArrowLeft`:
              o === `horizontal` && (p ? l() : c());
              break;
            case `ArrowUp`:
              o === `vertical` && l();
          }
          n[a % i].ref.current?.focus();
        });
      return (0, f.jsx)(st, {
        scope: n,
        disabled: r,
        direction: a,
        orientation: o,
        children: (0, f.jsx)(K.Slot, {
          scope: n,
          children: (0, f.jsx)(N.div, {
            ...s,
            "data-orientation": o,
            ref: l,
            onKeyDown: r ? void 0 : m,
          }),
        }),
      });
    }, `AccordionImpl`),
  ),
  X = `AccordionItem`,
  [lt, Z] = q(X),
  ut = d.forwardRef(
    W(function (e, t) {
      let { __scopeAccordion: n, value: r, ...i } = e,
        a = Y(X, n),
        o = nt(X, n),
        s = J(n),
        c = z(),
        l = (r && o.value.includes(r)) || !1,
        u = a.disabled || e.disabled;
      return (0, f.jsx)(lt, {
        scope: n,
        open: l,
        disabled: u,
        triggerId: c,
        children: (0, f.jsx)(He, {
          "data-orientation": a.orientation,
          "data-state": Q(l),
          ...s,
          ...i,
          ref: t,
          disabled: u,
          open: l,
          onOpenChange: (e) => {
            e ? o.onItemOpen(r) : o.onItemClose(r);
          },
        }),
      });
    }, `AccordionItem`),
  ),
  dt = `AccordionHeader`,
  ft = d.forwardRef(
    W(function (e, t) {
      let { __scopeAccordion: n, ...r } = e,
        i = Y(G, n),
        a = Z(dt, n);
      return (0, f.jsx)(N.h3, {
        "data-orientation": i.orientation,
        "data-state": Q(a.open),
        "data-disabled": a.disabled ? `` : void 0,
        ...r,
        ref: t,
      });
    }, `AccordionHeader`),
  ),
  pt = `AccordionTrigger`,
  mt = d.forwardRef(
    W(function (e, t) {
      let { __scopeAccordion: n, ...r } = e,
        i = Y(G, n),
        a = Z(pt, n),
        o = it(pt, n),
        s = J(n);
      return (0, f.jsx)(K.ItemSlot, {
        scope: n,
        children: (0, f.jsx)(Ue, {
          "aria-disabled": (a.open && !o.collapsible) || void 0,
          "data-orientation": i.orientation,
          id: a.triggerId,
          ...s,
          ...r,
          ref: t,
        }),
      });
    }, `AccordionTrigger`),
  ),
  ht = `AccordionContent`,
  gt = d.forwardRef(
    W(function (e, t) {
      let { __scopeAccordion: n, ...r } = e,
        i = Y(G, n),
        a = Z(ht, n),
        o = J(n);
      return (0, f.jsx)(We, {
        role: `region`,
        "aria-labelledby": a.triggerId,
        "data-orientation": i.orientation,
        ...o,
        ...r,
        ref: t,
        style: {
          "--radix-accordion-content-height": `var(--radix-collapsible-content-height)`,
          "--radix-accordion-content-width": `var(--radix-collapsible-content-width)`,
          ...e.style,
        },
      });
    }, `AccordionContent`),
  );
function Q(e) {
  return e ? `open` : `closed`;
}
W(Q, `getState`);
var _t = et,
  vt = ut,
  yt = ft,
  bt = mt,
  xt = gt,
  St = _t,
  Ct = d.forwardRef(({ className: e, ...t }, n) =>
    (0, f.jsx)(vt, { ref: n, className: r(`border-b`, e), ...t }),
  );
Ct.displayName = `AccordionItem`;
var wt = d.forwardRef(({ className: e, children: t, ...n }, i) =>
  (0, f.jsx)(yt, {
    className: `flex`,
    children: (0, f.jsxs)(bt, {
      ref: i,
      className: r(
        `flex flex-1 items-center justify-between py-4 text-sm font-medium transition-all hover:underline text-left [&[data-state=open]>svg]:rotate-180`,
        e,
      ),
      ...n,
      children: [
        t,
        (0, f.jsx)(u, {
          className: `h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200`,
        }),
      ],
    }),
  }),
);
wt.displayName = bt.displayName;
var $ = d.forwardRef(({ className: e, children: t, ...n }, i) =>
  (0, f.jsx)(xt, {
    ref: i,
    className: `overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down`,
    ...n,
    children: (0, f.jsx)(`div`, { className: r(`pb-4 pt-0`, e), children: t }),
  }),
);
$.displayName = xt.displayName;
function Tt({
  id: e = `faq`,
  label: t = `Questions`,
  title: n = `Frequently Asked Questions`,
  items: i,
  className: a,
}) {
  return (0, f.jsx)(`section`, {
    id: e,
    className: r(`scroll-mt-28 bg-sand py-20 sm:py-24`, a),
    children: (0, f.jsxs)(`div`, {
      className: `mx-auto max-w-3xl px-5 sm:px-6`,
      children: [
        (0, f.jsxs)(c, {
          className: `text-center`,
          children: [
            (0, f.jsx)(l, {
              className: `justify-center`,
              tone: `clay`,
              children: t,
            }),
            (0, f.jsx)(`h2`, {
              className: `mt-4 text-[clamp(1.8rem,4vw,2.6rem)] text-forest`,
              children: n,
            }),
          ],
        }),
        (0, f.jsx)(c, {
          delay: 100,
          className: `mt-9`,
          children: (0, f.jsx)(St, {
            type: `single`,
            collapsible: !0,
            className: `w-full space-y-3`,
            children: i.map((e, t) =>
              (0, f.jsxs)(
                Ct,
                {
                  value: `faq-${t}`,
                  className: `rounded-[20px] border border-ink/10 bg-cream px-5 last:border-b`,
                  children: [
                    (0, f.jsx)(wt, {
                      className: `py-4 text-left font-heading text-[16.5px] leading-snug text-forest hover:no-underline`,
                      children: e.q,
                    }),
                    (0, f.jsx)($, {
                      className: `pb-4 font-body text-[14.5px] leading-relaxed text-ink/70`,
                      children: e.a,
                    }),
                  ],
                },
                e.q,
              ),
            ),
          }),
        }),
      ],
    }),
  });
}
export { u as n, Tt as t };
