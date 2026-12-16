/*! MIT License

Copyright (c) 2016-2025 Ryan Carniato

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
// node_modules/@solidjs/signals/dist/prod/core/error.js
var e = class extends Error {
	constructor(e) {
		let t = Error, n = t.stackTraceLimit;
		n && (t.stackTraceLimit = 0), super(), n && (t.stackTraceLimit = n), this.source = e;
	}
}, t = class extends Error {
	constructor(e, t) {
		try {
			var n = String(t instanceof Error ? t.message : t);
		} catch {}
		super(n, { cause: t }), this.source = e;
	}
};
function n(e) {
	return e instanceof t ? e.cause : e;
}
// node_modules/@solidjs/signals/dist/prod/core/constants.js
var r = 1024, i = 2048, a = 4096, o = 8192, s = 16384, c = 1 << 17, l = 1 << 18, u = 1 << 19, d = 1 << 22, f = 1 << 23, p = 1 << 20, m = 1024, h = 1 << 21, g = 1 << 22, _ = {}, v = {}, y = Symbol("refresh"), b = Set;
// node_modules/@solidjs/signals/dist/prod/core/owner.js
function x(e) {
	let t = e.pe;
	for (; t;) t.R |= 32, x(t), t = t.Ge;
}
var S;
function ee(e) {
	try {
		e();
	} catch (e) {
		S ||= [e], k();
	}
}
function C(e) {
	let t = S;
	if (S = void 0, t && !e) throw t[0];
}
function w(e, t = !1, n) {
	let r = e.R;
	if (r & 64) return;
	t && (n || e.T === null || e.T.me === null && e.T.Le === null || w(e, !1, !0), e.R = r | 64, e.X && (Xt(e), (e.m & 1 && e.T?.Re != null || r & 2048 || ht.length) && k()));
	let i = n ? e.T.me : e.pe;
	for (n ? e.T.me = null : e.pe = null; i;) i.l &= -33, Mt(i, D), Vt(i), i.Me = i, w(i, !0), i = i.Ge;
	if (n || (e.be = 0), t && !n && !(r & 32) && e._parent !== null && !(e._parent.R & 64)) {
		let t = e.Me, n = e.Ge;
		t === null ? e._parent.pe = n : t.Ge = n, n !== null && (n.Me = t), e.Me = null;
	}
	if (T(e, n), t && e.ze) {
		let t = e.ze;
		e.ze = void 0, ee(t);
	}
}
function te(e, t) {
	let n = e.pe;
	t.Me = null, t.Ge = n, n !== null && (n.Me = t), e.pe = t;
}
function T(e, t) {
	let n = t ? e.T.Le : e.ke;
	if (n) {
		if (t ? e.T.Le = null : e.ke = null, Array.isArray(n)) for (let e = n.length - 1; e >= 0; e--) ee(n[e]);
		else ee(n);
	}
}
function ne(e, t) {
	for (; e.l & 4 && e._parent;) e = e._parent;
	if (e.id != null) return ae(e.id, t ? e.be++ : e.be);
	throw Error();
}
function re(e) {
	return ne(e, !0);
}
function ie(e, t, n) {
	return e?.id ?? (t ? n?.id : n?.id == null ? void 0 : re(n));
}
function ae(e, t) {
	let n = t.toString(36), r = n.length - 1;
	return e + (r ? String.fromCharCode(64 + r) : "") + n;
}
function E() {
	return j;
}
function oe(e, t = j) {
	return t && (t.ke ? Array.isArray(t.ke) ? t.ke.push(e) : t.ke = [t.ke, e] : t.ke = e), e;
}
function se(e = !0) {
	w(this, e), S && !A.Y && C();
}
function ce(e) {
	let t = j, n = e?.transparent ?? !1, r = {
		id: ie(e, n, t),
		l: n ? 4 : 0,
		R: 0,
		Qe: !0,
		Ke: t?.Qe ? t.Ke : t,
		pe: null,
		Ge: null,
		Me: null,
		ke: null,
		A: t?.A || v,
		be: 0,
		T: null,
		_parent: t,
		dispose: se
	};
	return t && te(t, r), r;
}
function le(e, t) {
	let n = ce(t);
	return ar(n, e, se.bind(n, !0));
}
// node_modules/@solidjs/signals/dist/prod/core/scheduler.js
var ue = null, de = null, fe = null, pe = null, me = null, he = null, ge = null, _e = null, ve = null, ye = null, be = null, xe = null, Se = null, Ce = null, we = null, Te = null, Ee = null, De = null, Oe = null, ke = null, Ae = void 0, je = [];
function Me(e, t = null) {
	let n = {
		ln: [],
		rn: [[], []],
		fn: [],
		eo: null,
		_parent: t,
		P: e,
		Pe: null,
		tt: 0,
		nt: !1,
		nn: null,
		Ue: !1,
		un: !1,
		I: null
	};
	return e || je.push(n), n;
}
var Ne = null, Pe = null, Fe = null;
function Ie(e, t) {
	if (A.Y && !t || Pe !== null) return Be(e);
	Fe === null ? Fe = ze(e) : Ve(ze(e), Fe), k();
}
function Le(e) {
	return e.T.Re = ze(e.T.Re);
}
function Re(e) {
	return e = ze(e), je.indexOf(e) === -1 ? null : e;
}
function ze(e) {
	for (; e.eo !== null;) e = e.eo;
	return e;
}
function Be(e) {
	let t = e && Re(e), n = Pe;
	n === null ? (e === null || t) && (Pe = t || Me(!1)) : t && Ve(t, n), A.Y || k();
}
function Ve(e, t) {
	e = ze(e), t = ze(t), e === t || e.P || t.P || (e.eo = t, t.tt += e.tt, t.nt ||= e.nt, mt(t.ln, e.ln), mt(t.rn[0], e.rn[0]), mt(t.rn[1], e.rn[1]), mt(t.fn, e.fn), e.I !== null && mt(t.I ??= [], e.I), je.splice(je.indexOf(e), 1));
}
function He(e) {
	return e.tt !== 0 || We(e.ln, e) || !!me?.(e);
}
var Ue = null;
function We(e, t, n) {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (!(!(i.m & 1) || i.R & 64 || i.l & 8192 || i.T.Re !== null && Le(i) !== t || n && !n(i, t))) {
			if (i.i === 1) {
				if (Ge(i, Ue ?? t)) return !0;
			} else for (let e = i.o; e !== null; e = e.t) {
				let n = e.u;
				if ((n.i === 1 && n.m & 1 || n.R & 2048 || n.l & 16384 && n.m === 1) && (e.Ne === n.de || n.T?.U != null) && !(n.R & 64) && Ge(n, Ue ?? t)) return !0;
			}
		}
	}
	return !1;
}
function Ge(e, t) {
	return !ye?.(e) && !(e.R & 32 && Ke(e, t));
}
function Ke(e, t) {
	for (; e?.R & 32;) e = e._parent;
	return e?.l & 256 && e.T?.Re != null && Le(e) === ze(t);
}
var qe = [];
function Je(e) {
	qe.push(e);
}
var Ye = [];
function Xe(e) {
	Mt(e, D), e.R &= -4, Ye.push(e);
}
function Ze(e, t) {
	e.l |= 256, Qe(e, t);
}
function Qe(e, t) {
	let n = xn(e);
	n.Re !== t && (n.Re = t, t.ln.push(e));
}
function $e(e, t) {
	for (let n = e.pe; n !== null; n = n.Ge) n.T?.Re?.P || (n.X !== void 0 && (n.l & 256 || Ze(n, t), n.l |= p), $e(n, t));
}
var D = {
	et: Array(2e3).fill(void 0),
	p: !1,
	Fe: 0,
	Et: 0
}, O = 0, et = !1, tt = !1, nt = !1, rt = 0, it = 0, at = 0;
function k() {
	tt ? lt() : et || (et = !0, !rt && !A.Y && queueMicrotask(Et));
}
var ot = Symbol.for("solid-js/root-error-hook"), st = "[REACTIVITY_HALTED]";
function ct(e) {
	if (tt) return;
	tt = !0, C(!0);
	let t = st, n = e !== void 0 && globalThis.reportError;
	n || e === void 0 ? console.error(t) : console.error(t, e), n && n(e);
}
function lt() {
	nt || (nt = !0, console.error(st));
}
var ut = class e {
	rn = [[], []];
	Y = !1;
	flush() {
		if (!this.Y) {
			this.Y = !0, qn(), Ne = null, Fe = null;
			try {
				Kt(), Ft(D, e._e), this.settle(), O++, et = D.Et >= D.Fe || ht.length !== 0, this.run(1), this.run(2);
			} finally {
				this.Y = !1, Fe = null;
			}
		}
	}
	settle() {
		fe?.() && Ft(D, e._e);
		let t = Pe;
		Pe = null, de?.(t);
		let n = t !== null && !t.P ? ze(t) : null;
		if (n !== null) {
			let e = ht.length;
			for (let t = 0; t < e; t++) {
				let e = ht[t];
				if (!(e.l & 2304) && (e.T === null || e.T.Re === null || !e.T.Re.P)) {
					if (e.ue === _ && e.m & 4 && e.i !== 1) continue;
					if (e.ue !== _ && !(e.m & 5) && e.T?.me == null && e.T?.Le == null && !e.T?.Te && nr(e, e.le, e.ue)) {
						e.ue = _, e.l &= -129;
						continue;
					}
					Ze(e, n);
				}
				e.l & 128 && $e(e, n);
			}
			ht.length = 0, Se?.(n), Ye.splice(0);
		} else {
			Tt();
			for (let e = 0; e < qe.length; e++) {
				let t = qe[e];
				t.T?.U == null && !t.Ae && Bt(t);
			}
		}
		qe.length &&= 0;
		let r = this.rn;
		this.rn = [[], []];
		for (let e = je.length - 1; e >= 0; e--) {
			let t = je[e];
			He(t) || (Pe && ze(Pe) === t && (Pe = null), je.splice(e, 1), pe?.(t), ft(t), e = je.length);
		}
		Ce?.();
		let i = n && Re(n);
		we?.(i);
		let a = i !== null;
		for (let e = 0; e < 2; e++) a && mt(i.rn[e], r[e]), this.rn[e] = a || this.rn[e].length ? [].concat(a ? [] : r[e], this.rn[e]) : r[e];
		if (Ye.length !== 0) {
			let e = Ye.splice(0).sort((e, t) => e.he - t.he);
			for (let t = 0; t < e.length; t++) e[t].R & 64 || vn(e[t]);
		}
		be?.();
	}
	run(e) {
		let t = this.rn[e - 1];
		t.length && (this.rn[e - 1] = [], Dt(t, e));
	}
	enqueue(e, t, n = Ne) {
		e && (n?.P ? n : this).rn[e - 1].push(t), k();
	}
	notify(e, t, n, r) {
		return _e?.(e, n & t, r) ? !0 : t & 1 ? (n & 1 && Ne === null && Be(null), !0) : !1;
	}
};
function dt(e) {
	let t;
	for (let n = 0; n < e.fn.length; n++) {
		let r = e.fn[n], a = r.T?.U?.source;
		if (!(r.R & 64 || r.m & 2 && (r.i || !(r.l & 8388608)) && a !== r && (a?.m ?? 2) & 2) && r.R & 2048) {
			t = 1, e.P || (r.R &= ~i), r.Ae = !1;
			for (let e = r.pe; e !== null; e = e.Ge) e.i && (e.Ae = !1);
			he?.(r), Ot(r);
		}
	}
	return e.fn.length = 0, t;
}
function ft(e) {
	let t = dt(e);
	for (let t = 0; t < e.ln.length; t++) {
		let n = e.ln[t];
		n.T.Re !== null && Le(n) === e && (n.T.Re = null, wt(n));
	}
	t ? A.rn[1].push(() => pt(e)) : pt(e);
}
function pt(e) {
	for (let t = 0; t < 2; t++) mt(A.rn[t], e.rn[t]), e.rn[t] = [];
}
function mt(e, t) {
	for (let n = 0; n < t.length; n++) e.push(t[n]);
}
var ht = [];
function gt(e, t) {
	t.fn.push(e), e.R |= i;
}
function _t(e) {
	ht.push(e), A.Y || Hn();
}
var vt = 0;
function yt() {
	vt++;
}
function bt(e) {
	e.we = vt;
	let t = !!(e.l & 512) && e.T?.De !== void 0;
	for (let n = e.o; n !== null; n = n.t) {
		let r = n.u;
		r.R & 4 && n.Ne === r.de && (n !== r._ || !e.X) && (r.R |= a), t && r.l & 8 ? r.R |= 256 : (Ot(r), r.R & 8388608 && Pt(r._parent, 1));
	}
}
function xt(e) {
	e.Ae = !0, A.enqueue(e.i, e.W ??= ut.q.bind(null, e));
}
function St(e) {
	return e.ue !== _ && (e.le = e.ue, e.ue = _);
}
function Ct(e) {
	return !(e.m & 4) && !!e.T?.Ee && !e.T.Ve && (e.ue = _, !0);
}
function wt(e) {
	if (!e.X) {
		e.l &= -385, St(e);
		return;
	}
	let t = !!(e.m & 1) && (e.ue === _ || Ct(e)), n = e.l & h;
	if (!t && e.T && (e.T.Te = null), e.l = t ? e.l & -1048833 | m : e.l & -3147137, n) {
		let t = e.ue;
		e.ue = _, e.ie = O + 1, mn(e, 2, t);
	} else St(e) && (e.m &= -5, e.T != null && (e.T.Ve = !1, e.T.je = _), e.i && e.i !== 3 && xt(e));
	e.Ie = !1, e.R &= ~r, e.T?.U ?? Bt(e), e.m & 1 || (e.m &= -5), t || e.T == null || e.T.me === null && e.T.Le === null || ut.Ce(e, !1, !0);
}
function Tt() {
	for (let e = 0; e < ht.length; e++) {
		let t = ht[e];
		t.l & 2304 || wt(t);
	}
	ht.length = 0;
}
var A = new ut();
function Et(e) {
	if (it > 0) return e ? e() : void 0;
	if (e) {
		rt++;
		try {
			return e();
		} finally {
			try {
				Et();
			} finally {
				rt--;
			}
		}
	}
	if (!A.Y && !tt) {
		for (; et;) A.flush();
		C();
	}
}
function Dt(e, t) {
	for (let n = 0; n < e.length; n++) e[n](t);
}
// node_modules/@solidjs/signals/dist/prod/core/heap.js
function Ot(e) {
	D.Fe > e.he && (D.Fe = e.he), At(e, D);
}
function kt(e, t) {
	let n = (e._parent?.Qe ? e._parent.Ke?.he : e._parent?.he) ?? -1;
	n >= e.he && (e.he = n + 1);
	let r = e.he, i = t.et[r];
	if (i === void 0) t.et[r] = e;
	else {
		let t = i.We;
		t.ve = e, e.We = t, i.We = e;
	}
	r > t.Et && (t.Et = r);
}
function At(e, t) {
	let n = e.R;
	n & 12 || (n & 1 ? e.R = n & -4 | 10 : (e.R = n | 8, t.p && Pt(e)), n & 16 || kt(e, t));
}
function jt(e, t) {
	let n = e.R;
	n & 28 || (e.R = n | 16, kt(e, t));
}
function Mt(e, t) {
	let n = e.R;
	if (!(n & 24)) return;
	e.R = n & -25;
	let r = e.he;
	if (e.We === e) t.et[r] = void 0;
	else {
		let n = e.ve, i = t.et[r], a = n ?? i;
		e === i ? t.et[r] = n : e.We.ve = n, a.We = e.We;
	}
	e.We = e, e.ve = void 0;
}
function Nt(e) {
	if (!e.p) {
		e.p = !0;
		for (let t = 0; t <= e.Et; t++) for (let n = e.et[t]; n !== void 0; n = n.ve) n.R & 8 && Pt(n);
	}
}
function Pt(e, t = 2) {
	let n = e.R;
	if (!((n & 3) >= t)) {
		e.R = n & -4 | t;
		for (let t = e.o; t !== null; t = t.t) Pt(t.u, 1);
	}
}
function Ft(e, t) {
	for (e.p = !1, e.Fe = 0; e.Fe <= e.Et; e.Fe++) {
		let n = e.et[e.Fe];
		for (; n !== void 0;) n.R & 8 ? t(n) : It(n, e), n = e.et[e.Fe];
	}
	e.Et = 0;
}
function It(e, t) {
	Mt(e, t);
	let n = e.he;
	for (let t = e.C; t; t = t.G) {
		let e = t.S;
		e.X && e.he >= n && (n = e.he + 1);
	}
	if (e.he !== n) {
		e.he = n, Lt(e, n);
		for (let n = e.o; n !== null; n = n.t) n.u !== e._parent && jt(n.u, t);
	}
}
function Lt(e, t) {
	for (let n = e.pe; n; n = n.Ge) if (n.Qe) Lt(n, t);
	else if (n.he <= t) {
		let e = n.R & 24;
		Mt(n, D), n.he = t + 1, e && (e & 8 ? At : jt)(n, D), Lt(n, t + 1);
	}
}
// node_modules/@solidjs/signals/dist/prod/core/graph.js
var Rt;
function zt(e) {
	let t = e.S, n = e.G, r = e.t, i = e.en;
	return r === null ? t.Ze = i : r.en = i, i === null ? (t.o = r, r === null && (t.l & 4096 ? Rt(t) : t.T?.Ye && ee(t.T.Ye), t.X && t.l & 32 && !(t.R & 32) && !(t.m & 1) && (Ht ? Ht.push(t) : Wt(t)))) : i.t = r, n;
}
function Bt(e) {
	let t = e._, n = t === null ? e.C : t.G;
	if (n !== null) {
		do
			n = zt(n);
		while (n !== null);
		t === null ? e.C = null : t.G = null;
	}
}
function Vt(e) {
	e.C && (e._ = null, Bt(e));
}
var Ht = null, Ut = (e) => Ht = e;
function Wt(e) {
	Mt(e, D), Vt(e), w(e, !0);
}
var Gt = new b();
function Kt() {
	if (Gt.size !== 0) {
		for (let e of Gt) !e.o && e.l & 32 && !(e.m & 1) && !(e.R & 96) && Wt(e);
		Gt.clear();
	}
}
function qt(e, t) {
	let n = t._;
	if (n !== null && n.S === e) return;
	let r = null, i = t.R & 4;
	if (i && (r = n === null ? t.C : n.G, r !== null && r.S === e)) return r.Ne = t.de, t._ = r;
	let a = e.Ze;
	if (a !== null && a.u === t && (!i || a.Ne === t.de)) return;
	let o = t._ = e.Ze = {
		S: e,
		u: t,
		G: r,
		en: a,
		t: null,
		Ne: t.de
	};
	n === null ? t.C = o : n.G = o, a === null ? e.o = o : a.t = o, yt();
}
// node_modules/@solidjs/signals/dist/prod/core/async.js
function Jt(e, t) {
	return !e.T?.se?.has(t) && ((xn(e).se ??= new b()).add(t), !0);
}
function Yt(e, t) {
	let n = e.T?.se;
	return n?.delete(t) ? (n.size || (e.T.se = void 0), !0) : !1;
}
function Xt(e) {
	e.T !== null && (e.T.Ee = null);
}
function Zt(e) {
	e.T !== null && (e.T.se = void 0);
}
function Qt(e, t) {
	for (let n = e.C; n; n = n.G) {
		let e = n.S;
		if (!(e.R & 64) && (e === t ? e.m & 1 : e.T?.se?.has(t))) return !0;
	}
	return !1;
}
function $t(e, t) {
	xn(e).fe = !0, t.source && Jt(e, t.source), e.m & 2 || en(e, t.source, t);
}
function en(t, n, r) {
	if (!n) {
		t.T !== null && (t.T.U = null);
		return;
	}
	let i = r instanceof e && r.source === n ? r : t.T?.U;
	xn(t).U = i instanceof e && i.source === n ? i : new e(n);
}
function tn(e, t) {
	for (let n = e.o; n !== null; n = n.t) t(n.u, n);
}
function nn(e, t) {
	let n = new b(), r = (e) => {
		let i = n.has(e);
		t(e, i) !== !1 && !i && (n.add(e), tn(e, r));
	};
	tn(e, r);
}
function rn(e) {
	e.X && e.l & 32 && !e.o && !(e.R & 32) && !(e.m & 1) && (e.R & 8 ? e.R |= d : Wt(e));
}
function an(e) {
	let t;
	if (nn(e, (e, n) => {
		!n && !e.o && e.l & 32 && (t ??= []).push(e);
	}), t) for (let e of t) rn(e);
}
function on(e, n, r) {
	return !(e.l & 256 || r && e.R & 16384 && A.Y && !e.rr) || Ne ? !1 : (Zt(e), e.T && (e.T.fe = !1), (e.m &= 6) & 2 || en(e), e.ue = n instanceof t ? n : new t(e, n), e.l |= 128 | h, cn(e), k(), !0);
}
function sn(e, t) {
	let n = !1;
	nn(e, (e, r) => {
		!r && e.T?.U === t && (Ot(e), n = !0);
	}), n && k();
}
function cn(e, t = e) {
	Yt(e, t);
	let n = !1, r;
	if (nn(e, (i, a) => {
		if (a || t !== e && Qt(i, t) || !Yt(i, t)) return !1;
		i.ie = O;
		let o = i.T?.se?.values().next().value, s = i.m & 2;
		o ? s || en(i, o) : (i.m &= -2, s || en(i), i.l & 256 && !(t.m & 1) && Be(Le(i)), i.T?.fe && (Ot(i), n = !0), i.T !== null && (i.T.fe = !1), !i.o && i.l & 32 && (r ??= []).push(i), De?.(i, e));
	}), r) for (let e of r) rn(e);
	n && k();
}
function ln(e) {
	return typeof e == "object" && !!e && typeof e.then == "function";
}
function un(e) {
	let t = e.T?.Se;
	t != null && (e.T.Se = null, t());
}
function dn(t, n, r, i) {
	let a = !1, o = !1;
	if (typeof n == "object" && n && In(() => {
		a = n[Symbol.asyncIterator], o = !a && ln(n);
	}), !o && !a) return t.T !== null && (t.T.Ee = null), t.Ie = !1, n;
	xn(t).Ee = n, t.T.ce = at || 0x7fffffff, t.T.se = void 0;
	let s, c = (r) => {
		if (t.T?.Ee !== n) return;
		let a = r instanceof e;
		a && t.Ie ? (Xt(t), $t(t, r), t.ie = O) : ((a || !on(t, r)) && (mn(t, a ? 1 : 2, r), a || w(t, !1, !0)), a && cn(t), t.ie = O, a || an(t), i?.(r, a));
	}, l = (e, i) => {
		if (t.T?.Ee !== n || t.R & 2) return;
		let a = Ee && ht.some((e) => e.ue !== _), o = t.m & 4;
		if (pn(t), r) {
			if (!r(e, o, c)) return;
		} else rr(t, () => e);
		t.ue === _ && (t.Ie = !1, Bt(t)), cn(t), k(), (i || !a) && Et(), i?.();
	}, u = () => t.l & 32 && !t.o && !(t.m & 1) ? (Wt(t), !0) : !1, d = (e, r) => {
		let i = e[Symbol.asyncIterator](), a = !1, o = !1, d = !r, f = () => {
			if (!o) {
				o = !0;
				try {
					let e = i.return?.();
					ln(e) && e.then(void 0, () => {});
				} catch {}
			}
		};
		oe(f, r), xn(t).Se = f;
		let p = () => {
			try {
				u() || m();
			} catch (e) {
				c(e);
			}
		}, m = () => {
			let e, r, f = !1, h = !1, g = !0, _ = i.next();
			if ((ln(_) ? _ : { then: (e) => void e(_) }).then((r) => {
				if (g && d) e = r, f = !0, r.done && (o = !0);
				else if (t.T?.Ee !== n) return;
				else r.done ? (o = !0, a ? (k(), Et()) : l(void 0), u()) : (a = !0, l(r.value, p));
			}, (e) => {
				g && d ? (r = e, h = !0) : t.T?.Ee === n && (o = !0, c(e), u());
			}), g = !1, h) {
				if (o = !0, c(r), d) throw r;
				return !0;
			}
			return f && !e.done ? (s = e.value, a = !0, m()) : f && e.done;
		}, h = m();
		return d = !1, a || h;
	}, f = null, p = (e, t) => {
		let n = !1;
		if (typeof e == "object" && e && In(() => {
			n = e[Symbol.asyncIterator];
		}), !n) return !1;
		s = void 0;
		let r = d(e, t);
		return t || (f = r), !0;
	};
	if (o) {
		let e = !1, r = !1, i, a = !0;
		if (n.then((r) => {
			if (a) s = r, e = !0;
			else {
				try {
					if (t.T?.Ee === n && !(t.R & 64) && p(r, t)) return;
					l(r);
				} catch (e) {
					c(e);
				}
				u();
			}
		}, (e) => {
			a ? (i = e, r = !0) : (c(e), u());
		}), a = !1, r) throw c(i), i;
		e ? p(s) || (t.Ie = !1) : f = !1;
	}
	if (a && p(n), f !== null) {
		if (!f) {
			if (t.Ie) return t.le;
			throw new e(j);
		}
		t.Ie = !1;
	}
	return s;
}
function fn(e, t = !1) {
	e.T?.se && Zt(e), e.T?.fe && (e.T.fe = !1), e.m = t ? 0 : e.m & 4, e.T?.U && en(e);
	let n = An(e);
	n && n.call(e);
}
function pn(e, t = !1) {
	let n = e.T?.se;
	n && (n.delete(e), n.size) ? (e.T.fe = !1, t && (e.m = 1), en(e, n.values().next().value)) : fn(e, t);
}
function mn(n, r, i) {
	r === 2 && !(i instanceof t) && !(i instanceof e) && (i = new t(n, i));
	let a = r === 1 && i instanceof e && i.source;
	a ? (n.m & 2 && (n.T.Te = n.T.U), Jt(n, a)) : Zt(n), n.m = r | (r === 2 ? n.m & 12 ? 8 : 0 : r === 1 && n.m & 8 ? 4 : n.m & 4), a ? en(n, a, i) : xn(n).U = i;
	let o = An(n);
	o ? o.call(n) : hn(n, r, i);
}
function hn(t, n, r) {
	let i = n === 1 && r instanceof e && r.source;
	tn(t, (e, a) => {
		e.ie = O, e.l & 16384 || n === 1 && a.Ne !== e.de ? (n !== 1 && Yt(e, t) && cn(e, t), Ot(e), k()) : i && e.T?.se?.has(i) ? Ne === null && (e.l & 2304) == 256 && A.Y && !ve?.(e, i.ie === O) && Be(Le(e)) : (i || n !== 1 && (e.T?.U !== r || e.T?.se)) && (_t(e), n !== 1 || (e.l & 2304) != 256 || e.i || Be(Le(e)), mn(e, n, r), e.rr?.st(n, r));
	});
}
ut._e = (e) => {
	e.i === 3 ? (Mt(e, D), e.Ae = !0, A.enqueue(2, e.Z)) : e.R & 32 && !(e.R & 65536) ? Xe(e) : vn(e);
}, ut.Ce = w;
var gn = !1, j = null, _n;
function vn(t, n = !1) {
	yt();
	let r = t.i, f, p = Ne, m = ue && (_n = n && (p || _n)), g = t.l & h;
	if (!n) {
		if (Mt(t, D), t.T !== null && (t.T.Ee = null, un(t)), t.l & 256) {
			let e = Le(t);
			e.P || t.l & 524288 || (t.l & 8421376 ? e !== Pe && !(t.m & 4 || t.l & 1048576) && (t.ue !== _ && bt(t), t.ue = _, t.l &= -257) : Ie(e, ve?.(t, t.m & 4)));
		}
		if (r === 3 || t.l & 128) {
			let e = Ht;
			Ut(f = []), w(t), Ut(e);
		} else (t.pe !== null || t.ke !== null) && En(t);
		t.l & 2097152 && (t.ue = _, t.l ^= h);
	}
	let v = t.m & 4, y = t.m & 2 && t.T?.U, b = !!(t.m & 1) && t.T?.se, x = t.T?.se?.has(t), S = !1, ee = !!(t.R & 8192) && !(t.T !== null && !t.T.Ve && (t.m & 1 || t.ue !== _ && !t.T.Ht && !(t.R & 1024))), C = j;
	j = t, t._ = null, t.de++;
	let te = t.R & d;
	t.R = 4 | t.R & (32 | o), t.ie = O;
	let T = t.ue === _ ? t.le : t.ue, ne = t.he, re = !1, ie = !1, ae = gn;
	gn = !0;
	try {
		if (t.l & 64) T = t.X(T), t.T !== null && (t.T.Ee = null), t.Ie = !1;
		else {
			let e = t.T?.Ee, n = t.X(T), r = typeof n == "object" && !!n, i = t.T?.Ee !== e;
			T = i || !r ? n : dn(t, n), !i && !r && (t.T !== null && (t.T.Ee = null), t.Ie = !1);
		}
		t.m === 0 && t.T === null || fn(t, n);
	} catch (n) {
		let r = n instanceof e;
		if (r && t.Ie) $t(t, n);
		else if ((r || !(S = on(t, n, !0))) && (r && (xn(t).fe = !0), mn(t, r ? 1 : 2, n), r && x && !t.T?.Ee && cn(t)), (r || S) && b) for (let e of b) e !== t && (e.R & 64 || !(t.T?.se?.has(e) && (e.m & 1 || Qt(t, e)))) && cn(t, e);
	} finally {
		if (gn = ae, re = (t.R & a) !== 0, ie = !!(t.R & (m ? p || r || !(t.m & 1) ? 128 | s : 0 : 128)), t.R = t.R & (96 | i | s | c | l | u) | (n ? t.R & 256 : 0), j = C, f) for (let e of f) rn(e);
		t.T !== null && (t.T.Ve = ee && !!(t.m & 1));
	}
	if (t.R & 64) {
		Vt(t), Xt(t);
		return;
	}
	let E = !!t.T?.U || S;
	if (!E) {
		let e = t.ue === _, i = e ? t.le : t.ue, a = Pe ?? Fe, o = e && v && !r || !!t.T?.Te || !!(y && a) || !!g || !nr(t, i, T);
		if (r && o && !(t.R & 262144 && !t.Ae && Object.is(t.ge, T)) && e && (t.Ae = !t.T?.U, n || A.enqueue(r, t.W ??= ut.q.bind(null, t), null)), !E) {
			if (o) (n ? !(a !== null && (ie || Tn(C)?.R & 128)) : r && t.ue === _) ? t.le = T : (t.ue = T, y && (t.T.Te = y), n && (Ze(t, a), t.m |= 4, ve?.(t, !m && Pe))), t.o !== null && bt(t);
			else if (t.he != ne) for (let e = t.o; e !== null; e = e.t) jt(e.u, D);
		}
		if (!o && !t.T?.U && (y && sn(t, y), b)) for (let e of b) e !== t && cn(t, e);
		x && !(t.m & 5) && cn(t);
	}
	if (n && ie && t.m & 1) {
		let e = Pe ?? Fe;
		e && !e.P && (r && ve?.(t) === 2 || Ze(t, e));
	}
	t.T?.U || t.ue !== _ || r && t.Ae || (n || r === 3 ? Bt(t) : Je(t)), (t.ue !== _ || t.T !== null && (t.T.me !== null || t.T.Le !== null) || t.m & 5 && (!n || t.m & 1)) && (t.l |= 128, _t(t)), re && (Ot(t), k()), te && rn(t);
}
function yn(e) {
	if (!(e.R & 68)) {
		if (e.R & 1) for (let t = e.C; t; t = t.G) {
			let n = t.S;
			if (n.X && yn(n), e.R & 2) break;
		}
		(e.R & 2 || e.m & 1 && e.T?.U && e.ie < O && !e.T?.Ee) && vn(e), e.R &= 376 | r | i | s | c | l | u;
	}
}
function bn(e, t) {
	let n = t?.transparent ?? !1, r = typeof t == "object" && !!t && "loadingValue" in t, i = {
		id: ie(t, n, j),
		l: (n ? 4 : 0) | !!t?.ownedWrite | (!j || t?.lazy ? 32 : 0) | (t?.sync ? 64 : 0) | (t?.ae ? 2 : 0) | (t?.xe ?? 0),
		ye: t?.equals ?? Pn,
		ke: null,
		A: j?.A ?? v,
		be: 0,
		X: e,
		le: r ? t.loadingValue : void 0,
		he: 0,
		ve: void 0,
		We: null,
		C: null,
		_: null,
		de: 0,
		o: null,
		Ze: null,
		_parent: j,
		Ge: null,
		Me: null,
		pe: null,
		R: t?.lazy ? 512 : 0,
		m: r ? 0 : 4,
		ie: O,
		ue: _,
		we: -1,
		Ie: r,
		T: null
	};
	return t?.unobserved && (xn(i).Ye = t.unobserved), Mn(i, t), i;
}
function xn(e) {
	return e.T ??= {
		Ee: null,
		Se: null,
		U: void 0,
		fe: void 0,
		se: void 0,
		Ye: void 0,
		De: void 0,
		me: null,
		Le: null,
		Re: null,
		Ve: !1,
		je: _,
		Be: -1,
		ce: 0,
		Ue: !1,
		I: 0,
		Te: null
	};
}
function Sn(e, t) {
	e.R |= 128, (t.m & 4 || e.i !== 1) && Ie(Le(t), !e.i && e.m & 4 || ve?.(e));
}
function Cn(e, t) {
	let n = Te && e.l & 32768, r = ue && Ne !== null;
	if (!(n && ke(e, t)) && !((!r || e.m & 4 && t.m & 1) && !n && (!(e.l & 1 << 23) || t.l & 1024))) {
		let i = Le(t);
		if (r && Ne.over && ze(Ne.over) === i && !n) return !1;
		if (!(!r && i === Pe && !n || wn(e, i))) return gt(e, i), (r || n) && ge(e, t), !0;
	}
	return Sn(e, t), !1;
}
function wn(e, t) {
	return (e.m & 4 || e.l & 1048576) && e.l & 256 && Le(e) === t;
}
function Tn(e) {
	return e !== null && e.Qe ? e.Ke : e;
}
function En(e) {
	x(e);
	let t = xn(e);
	t.Le = e.ke, t.me = e.pe, e.ke = null, e.pe = null, e.be = 0;
}
function Dn(e, t, n, r, i) {
	let a = i?.transparent ?? !1, o = {
		id: ie(i, a, j),
		l: r << 23 | (a ? 4 : 0) | !!i?.ownedWrite | (i?.sync ? 64 : 0) | (i?.xe ?? 0),
		ye: !1,
		ke: null,
		A: j?.A ?? v,
		be: 0,
		X: e,
		le: void 0,
		he: 0,
		ve: void 0,
		We: null,
		C: null,
		_: null,
		de: 0,
		o: null,
		Ze: null,
		_parent: j,
		Ge: null,
		Me: null,
		pe: null,
		R: 512,
		m: 4,
		ie: O,
		ue: _,
		we: -1,
		Ie: !1,
		Ae: !1,
		ge: void 0,
		qe: t,
		Je: n,
		ze: void 0,
		i: r,
		T: null
	};
	return i?.unobserved && (xn(o).Ye = i.unobserved), Mn(o, jn), o;
}
var On = null;
function kn(e) {
	On = e;
}
function An(e) {
	return e.i ? On : null;
}
var jn = { lazy: !0 };
function Mn(e, t) {
	e.We = e;
	let n = j?.Qe ? j.Ke : j;
	j && te(j, e), n && (e.he = n.he + 1), Ae?.(e), !t?.lazy && vn(e, !0);
}
function Nn(e, t) {
	let n = {
		ye: t?.equals ?? Pn,
		l: +!!t?.ownedWrite | (t?.ae ? 2 : 0),
		le: e,
		o: null,
		Ze: null,
		ie: O,
		ue: _,
		we: -1,
		T: null
	};
	return t?.unobserved && (xn(n).Ye = t.unobserved), n;
}
function Pn(e, t) {
	return e === t;
}
var Fn = null;
function In(e, t) {
	let n = gn;
	gn = !1;
	try {
		return e();
	} finally {
		gn = n;
	}
}
var Ln = 0;
function Rn(e) {
	let t = Ln;
	Ln = j;
	try {
		In(e);
	} finally {
		Ln = t;
	}
}
function zn(e, t) {
	if (e.R & 512) e.R &= -513, vn(e, !0);
	else if (e.R & 64 && e.l & 32) {
		let t = e._parent;
		if (t !== null) {
			if (t.R & 64) {
				e.l &= -33;
				return;
			}
			e.R & 32 || te(t, e);
		}
		vn(e, !0);
	}
}
function Bn(e, t) {
	return !t || e.ue === _ || t.l & 16;
}
var Vn = !1;
function Hn() {
	Vn = !0;
}
function Un(e) {
	return A.Y || e.ue === _ || e.l & 4194304 ? _ : e.l & 256 ? e.T.Be === O ? e.T.je : _ : e.le;
}
function Wn(e) {
	let t = e.T;
	t.Be !== O && (t.je = e.ue, t.Be = O, Vn = !0);
}
var Gn = [];
function Kn(e) {
	return e.R |= a, !0;
}
function qn() {
	if (Vn = !1, Gn.length !== 0) {
		for (let e of Gn) e.l &= ~g;
		Gn.length = 0;
	}
}
function Jn(e, t) {
	e.he >= D.Fe || e.R & 1 ? (Pt(t), Nt(D), yn(e)) : t.l & 65536 && yn(e);
	let n = e.he;
	e._parent === t ? e.R |= f : n >= t.he && Lt(t, t.he = n + 1);
}
function Yn() {
	return j.R & i;
}
function Xn(e) {
	let t = j;
	if (t?.Qe && (t = t.Ke), Fn !== null) return Fn(e, t);
	if (typeof e.X == "function" && zn(e), !e.X && e.T?.De === void 0 && (!Vn || e.ue === _) && !(e.l & 2048)) return t && (gn && qt(e, t), e.l & 256 && !(t.l & 16) && Cn(t, e)) || !t || e.ue === _ || t.l & 16 || e.ue === e.le && Object.is(e.ue, e.le) ? e.le : ($n(t), e.ue);
	let n = !1, r;
	if (t && (gn && (r = qt(e, t), e.X && Jn(e, t)), e.l & 256 && !(e.l & 2048) && !(t.l & 16) && (e.m & 4 ? Sn(t, e) : n = Cn(t, e))), e.m & 1 && !n) {
		if (t) {
			if (!(t.l & 16 || Ln !== 0 && !gn) || e.m & 4) throw !gn && e !== t && qt(e, t), e.T?.U;
		} else if (e.m & 4) throw e.T?.U;
	}
	if (e.X && e.m & 2) {
		if (r && e.ie < O && !(e.R & 32)) return vn(e), Xn(e);
		throw !n && e.l & 2097152 && Qn(e, t), e.T?.U;
	}
	(n || !t) && Zn(e);
	let i = Qn(e, n ? null : t);
	return !t && typeof e.X == "function" && e.l & 32 && !(e.m & 1) && !e.o && (Gt.add(e), k()), i;
}
function Zn(e) {
	if (e.T?.Te) throw e.T.Te;
}
function Qn(t, n) {
	if (t.ue !== _ && t.m & 4 && (!n || n.l & 16)) {
		if (Ln !== 0) {
			let e = Tn(j);
			if (e && t.l & 256 && wn(e, Le(t))) return t.ue;
		}
		throw new e(null);
	}
	let r = n && Vn ? Un(t) : _;
	if (r !== _) return Kn(n), r;
	if (Bn(t, n)) return t.le;
	if ($n(n, t), t.l & 2097152) throw t.ue;
	return t.ue;
}
function $n(e, t) {
	t?.m & 4 || (e.R |= s);
}
function er(e) {
	A.Y || e.l & 4194304 || (e.l |= g, Gn.push(e));
}
var tr = null;
function nr(t, n, r) {
	if (t.ye === Pn) return n === r;
	try {
		return t.ye && t.ye(n, r);
	} catch (n) {
		if (!(n instanceof e)) return mn(t, 2, n), !0;
	}
}
function rr(e, t) {
	tr !== null && tr(e);
	let n = e.ue === _ ? e.le : e.ue;
	if (typeof t == "function" && (t = t(n)), e.l & 256 && Be(Le(e)), !(e.m & 4 || e.T?.Te || !nr(e, n, t))) return t;
	let r = e.ue !== _;
	return r ? e.l & 256 && !A.Y && Wn(e) : _t(e), e.ue = t, j !== null && er(e), e.X !== void 0 && (e.ie = O), r && e.we === vt || (bt(e), k()), t;
}
function ir(e, t) {
	let n = e.l & 256 && !(e.R & 1024) && Le(e) !== Pe;
	if (n && typeof t == "function") {
		let n = t(e.le);
		t = () => n;
	}
	return e.m & 2 && (e.T.Te = e.T.U, mn(e, 0)), t = rr(e, t), e.l &= ~h, n ? (e.R = e.R & -2 | 2, At(e, D), k()) : e.ue !== _ && (e.R |= r), t;
}
function ar(e, t, n) {
	let r = j, i = gn;
	j = e, gn = !1;
	try {
		return n === void 0 ? t() : t(n);
	} finally {
		j = r, gn = i;
	}
}
function or(e, t = !0) {
	try {
		return e();
	} finally {}
}
// node_modules/@solidjs/signals/dist/prod/core/identities.js
var sr = null;
// node_modules/@solidjs/signals/dist/prod/core/effect.js
function cr(e, t, n, r) {
	let i = Dn(e, t, n, r?.user ? 2 : 1, r);
	vn(i, !0), r?.defer ? St(i) : i.ue === _ && (i.T?.Re?.P || i.i === 2 || r?.schedule ? A.enqueue(i.i, dr.bind(null, i), i.T?.Re) : dr(i, 0));
}
function lr() {
	let e = this.m, t = this.T?.U;
	if (e & 2) {
		if (A.notify(this, 1, 0), this.i === 2) {
			this.m & 2 && xt(this);
			return;
		}
		ur(this, n(t));
	} else this.i === 2 ? e & 1 && this.Ae && !t?.source?.T?.Ve && (xn(this).fe = !(this.Ae = !1)) : this.i === 1 && A.notify(this, 3, e, t);
}
function ur(e, t, n) {
	if (!A.notify(e, 2, 2)) throw ct(t), t;
}
function dr(e, r) {
	if (!e.Ae || e.R & 64 || r && xe?.(e) || r && Oe?.(e)) return;
	if (e.m & 2 && e.i === 2) {
		let t = n(e.T?.U);
		e.ge = e.le, e.Ae = !1;
		try {
			e.Je ? e.Je(t, () => {
				let t = e.ze;
				e.ze = void 0, t?.();
			}) : console.error(t);
		} catch (t) {
			ur(e, t);
		}
		return;
	}
	let i = e.T?.U == null, a = e.ze;
	e.ze = void 0;
	try {
		a?.();
		let t = e.qe(e.le, e.ge);
		e.ze = typeof t == "function" ? t : void 0;
	} catch (n) {
		xn(e).U = new t(e, n), e.m |= 2, ur(e, n);
	} finally {
		e.ge = e.le, e.Ae = !1, i && Bt(e);
	}
}
ut.q = dr;
function fr(e, t) {
	let n = !1, r, i = () => {
		if (!a.Ae || a.R & 64 || xe?.(a)) return;
		let e = vt;
		n = !1;
		try {
			a.Ae = !1, vn(a);
		} finally {}
		for (let t = a.C; t !== null; t = t.G) {
			let o = t.S;
			if (o.ue !== _ && !(o.l & 2048) && (o.ue !== o.le || !Object.is(o.ue, o.le))) {
				if (o.l & 256) n || (n = !0, Le(o).rn[1].push(r ||= () => {
					n && (a.Ae = !0, i());
				}));
				else if (o.we <= e || o.X) {
					Ot(a), k();
					break;
				}
			}
		}
	}, a = bn(() => {
		let t = a.ze;
		a.ze = void 0, t?.();
		let n = or(e);
		a.ze = typeof n == "function" ? n : void 0;
	}, {
		...t,
		lazy: !0
	});
	a.ze = void 0, a.l = a.l & -33 | 16, a.Ae = !0, a.i = 3, a.Z = i, Ot(a), k();
}
kn(lr);
// node_modules/@solidjs/signals/dist/prod/store/types.js
var pr = Symbol(0), mr = Symbol(0);
// node_modules/@solidjs/signals/dist/prod/signals.js
function hr(e) {
	let t = Xn.bind(null, e);
	return t[y] = e, t;
}
function gr(e, t) {
	if (typeof e == "function") {
		let n = bn(e, t);
		return n.l &= -33, [hr(n), ir.bind(null, n)];
	}
	let n = Nn(e, t);
	return sr !== null && sr(n), [hr(n), rr.bind(null, n)];
}
function _r(e, t) {
	return hr(bn(e, t));
}
function vr(e, t, n) {
	cr(e, t, void 0, n);
}
function yr(e) {
	let t = E();
	t && !(t.l & 16) ? fr(() => In(e), void 0) : A.enqueue(2, function t() {
		if (D.Et >= D.Fe) return A.enqueue(2, t);
		e();
	});
}
// node_modules/@solidjs/signals/dist/prod/map.js
function br(e, t, n) {
	let r = typeof n?.keyed == "function" ? n.keyed : void 0, i = t.length > 1, a = t, o = {
		H: ce(),
		it: 0,
		st: e,
		ot: [],
		ft: a,
		ht: [],
		ln: [],
		Xe: r,
		ct: r || n?.keyed === !1 ? [] : void 0,
		lt: i && n?.keyed !== !1 ? [] : void 0,
		ut: n?.keyed === !1,
		L: n?.fallback
	}, s = bn(Dr.bind(o), void 0);
	return s.l &= -33, hr(s);
}
var xr = { ownedWrite: !0 };
function Sr(e, t, n, r) {
	let i = e.ot, a = e.it - 1, o = [], s = [], c = [], l = 256, u = r, d = r;
	for (; u <= a && d <= n - 1;) {
		let e = i[u], r = t[d];
		if (e === r) {
			let e = u;
			do
				d++;
			while (++u <= a && d < n && i[u] === t[d]);
			c.push(e, d - u + e, u - e);
			continue;
		}
		let f = -1, p = Math.min(32 - o.length, a - u, l);
		for (let e = 1; e <= p; e++) if (i[u + e] === r) {
			f = e;
			break;
		}
		l -= f === -1 ? p : f;
		let m = -1;
		p = Math.min(32 - s.length, n - 1 - d, l);
		for (let n = 1; n <= p; n++) if (t[d + n] === e) {
			m = n;
			break;
		}
		if (l -= m === -1 ? p : m, f !== -1 && (m === -1 || f <= m)) for (; f-- > 0;) o.push(u++);
		else if (m !== -1) for (; m-- > 0;) s.push(d++);
		else {
			if (l <= 0 || o.length === 32 || s.length === 32) return !1;
			o.push(u++), s.push(d++);
		}
	}
	for (; u <= a; u++) {
		if (o.length === 32) return !1;
		o.push(u);
	}
	for (; d <= n - 1; d++) {
		if (s.length === 32) return !1;
		s.push(d);
	}
	return Cr(e, t, n, r, o, s, c);
}
function Cr(e, t, n, r, i, a, o) {
	let s = e.ot, c, l, u;
	if (a.length !== 0) for (u = Array(i.length), l = 0; l < a.length; l++) {
		let e = -1;
		for (c = 0; c < i.length; c++) if (!u[c] && s[i[c]] === t[a[l]]) {
			e = c;
			break;
		}
		if (e === -1) return !1;
		u[e] = !0, a[l] = a[l] << 6 | e;
	}
	for (c = 0; c < i.length; c++) {
		let e = s[i[c]];
		if (e === void 0) return !1;
		for (l = r - 1; (l = s.indexOf(e, l + 1)) !== -1;) if (!i.includes(l)) return !1;
	}
	let d = e.ht, f = e.ln, p = d.slice(0, n), m = f.slice(0, n);
	for (let e = 0; e < o.length; e += 3) {
		let t = o[e], n = o[e + 1];
		if (t !== n) for (let r = 0; r < o[e + 2]; r++) p[n + r] = d[t + r], m[n + r] = f[t + r];
	}
	for (l = 0; l < a.length; l++) {
		let e = a[l] >> 6, t = i[a[l] & 63];
		p[e] = d[t], m[e] = f[t];
	}
	for (e.ht = p, e.ln = m, e.it = n, e.ot = t, c = 0; c < i.length; c++) u !== void 0 && u[c] || f[i[c]].dispose();
	return !0;
}
function wr(e, t, n, r, i, a, o, s, c) {
	let l = e.Xe, u = e.ot, d = e.ln, f = [], p = n;
	for (let m = n; m <= i; p++, m++) {
		let i = l ? l(t[m]) : t[m];
		for (; p <= r && (l ? l(u[p]) : u[p]) !== i;) f.push(d[p++]);
		if (p > r) return o.fill(void 0), null;
		a[m] = e.ht[p], o[m - n] = d[p], s && (s[m - n] = e.ct[p]), c && (c[m - n] = e.lt[p]);
	}
	for (; p <= r; p++) f.push(d[p]);
	return f;
}
function Tr(e, t, n, r, i, a, o, s, c) {
	let l = e.ln, u = e.ct, d = e.lt, f = e.it, p = n - f, m, h;
	if (p > 0) for (l.length = n, u && (u.length = n), d && (d.length = n), m = f - 1, h = n - 1; m > i; m--, h--) l[h] = l[m], u && (u[h] = u[m]), d && (d[h] = d[m]);
	else if (p < 0) {
		for (m = i + 1, h = a + 1; m < f; m++, h++) l[h] = l[m], u && (u[h] = u[m]), d && (d[h] = d[m]);
		l.length = n, u && (u.length = n), d && (d.length = n);
	}
	for (h = r; h <= a; h++) l[h] = o[h - r], u && Er(u[h] = s[h - r], t[h]), d && rr(d[h] = c[h - r], h);
	for (h = a + 1; h < n; h++) u && Er(u[h], t[h]), d && p !== 0 && rr(d[h], h);
}
var Er = (e, t) => e.le === t && e.ue === _ || rr(e, t);
function Dr() {
	this.H.Ke = E();
	let e = this.st() || [];
	e[pr];
	let t = e.length;
	return ar(this.H, Or.bind(this, e, t)), this.ht;
}
function Or(e, t) {
	let n = e.slice(0), r, i, a, o, s, c = this.ct ? this.ut ? () => (o[a] = Nn(n[i], xr), this.ft(hr(o[a]), i)) : () => (o[a] = Nn(n[i], xr), s && (s[a] = Nn(i, xr)), this.ft(hr(o[a]), s ? hr(s[a]) : void 0)) : this.lt ? () => {
		let e = n[i];
		return s[a] = Nn(i, xr), this.ft(e, hr(s[a]));
	} : () => {
		let e = n[i];
		return this.ft(e);
	};
	if (t === 0) this.it !== 0 && (this.H.dispose(!1), this.ln = [], this.ot = [], this.ht = [], this.it = 0, this.ct &&= [], this.lt &&= []), this.L && !this.ht.length && (this.ln[0]?.dispose(), this.ht[0] = ar(this.ln[0] = ce(), this.L));
	else if (this.it === 0) {
		let e = Array(t), l = Array(t);
		o = this.ct && Array(t), s = this.lt && Array(t);
		try {
			for (i = 0; i < t; i++) a = i, e[i] = ar(l[i] = ce(), c);
		} catch (e) {
			for (r = 0; r <= i; r++) l[r]?.dispose();
			throw e;
		}
		this.ln[0] && this.ln[0].dispose(), this.ht = e, this.ln = l, o && (this.ct = o), s && (this.lt = s), this.ot = n, this.it = t;
	} else {
		let e, l, u, d, f, p, m, h, g;
		for (e = 0, l = Math.min(this.it, t); e < l && (this.ot[e] === n[e] || this.ct && kr(this.Xe, this.ot[e], n[e])); e++) this.ct && Er(this.ct[e], n[e]);
		for (l = this.it - 1, u = t - 1; l >= e && u >= e && (this.ot[l] === n[u] || this.ct && kr(this.Xe, this.ot[l], n[u])); l--, u--);
		if (e === t && this.it === t) {
			this.ot = n;
			return;
		}
		if (t <= this.it && l - e > 64 && this.ct === void 0 && this.lt === void 0) {
			let r = e + (u - e >> 1), i = n[r], a = Math.min(l, r + 32), o = Math.max(e, r - 32);
			for (; o <= a && this.ot[o] !== i;) o++;
			if (o <= a && Sr(this, n, t, e)) return;
		}
		let _ = t - this.it, v = u - e + 1, y = Array(t), b = Array(v);
		o = this.ct ? Array(v) : void 0, s = this.lt ? Array(v) : void 0;
		let x = _ < 0 ? wr(this, n, e, l, u, y, b, o, s) : null;
		if (x !== null) x.length !== 0 && (h = x);
		else {
			for (p = /* @__PURE__ */ new Map(), m = Array(v), i = u; i >= e; i--) d = n[i], f = this.Xe ? this.Xe(d) : d, r = p.get(f), m[i - e] = r === void 0 ? -1 : r, p.set(f, i);
			for (r = e; r <= l; r++) d = this.ot[r], f = this.Xe ? this.Xe(d) : d, i = p.get(f), i !== void 0 && i !== -1 ? (y[i] = this.ht[r], b[i - e] = this.ln[r], o && (o[i - e] = this.ct[r]), s && (s[i - e] = this.lt[r]), i = m[i - e], p.set(f, i)) : (h ??= []).push(this.ln[r]);
			try {
				for (i = e; i <= u; i++) b[i - e] === void 0 && ((g ??= []).push(b[i - e] = ce()), a = i - e, y[i] = ar(b[i - e], c));
			} catch (e) {
				if (g) for (r = 0; r < g.length; r++) g[r].dispose();
				throw e;
			}
		}
		for (r = 0; r < e; r++) y[r] = this.ht[r];
		for (i = u + 1; i < t; i++) y[i] = this.ht[i - _];
		if (Tr(this, n, t, e, l, u, b, o, s), this.ht = y, this.it = t, this.ot = n, h) for (r = 0; r < h.length; r++) h[r].dispose();
	}
}
function kr(e, t, n) {
	return !e || e(t) === e(n);
}
// node_modules/@solidjs/signals/dist/prod/flatten.js
function Ar(e, t) {
	if (typeof e == "function" && !e.length) {
		if (t?.doNotUnwrap) return e;
		do
			e = e();
		while (typeof e == "function" && !e.length);
	}
	if (!t?.skipNonRendered || e != null && e !== !0 && e !== !1 && e !== "") {
		if (Array.isArray(e)) {
			let n = [];
			return jr(e, n, t) ? () => {
				let e = [];
				return jr(n, e, {
					...t,
					doNotUnwrap: !1
				}), e;
			} : n;
		}
		return e;
	}
}
function jr(t, n = [], r) {
	let i = null, a = !1;
	for (let o = 0; o < t.length; o++) try {
		let e = t[o];
		if (typeof e == "function" && !e.length) {
			if (r?.doNotUnwrap) {
				n.push(e), a = !0;
				continue;
			}
			do
				e = e();
			while (typeof e == "function" && !e.length);
		}
		Array.isArray(e) ? a = jr(e, n, r) || a : r?.skipNonRendered && (e == null || e === !0 || e === !1 || e === "") || n.push(e);
	} catch (t) {
		if (!(t instanceof e)) throw t;
		i = t;
	}
	if (i) throw i;
	return a;
}
// node_modules/solid-js/dist/solid.js
var Mr = !1, Nr = {
	hydrating: !1,
	registry: void 0,
	done: !1
}, M = (...e) => _r(...e), N = gr, Pr = le, Fr = vr;
function P(e, t, n, r) {
	return In(() => e(t || {}));
}
var Ir = (e) => {
	throw `Stale read from <${e}>.`;
};
function F(e) {
	let t = "fallback" in e ? {
		keyed: e.keyed,
		fallback: () => e.fallback
	} : { keyed: e.keyed };
	return br(() => e.each, e.children, t);
}
function Lr(e) {
	let t = e.keyed, n = _r(() => e.when, void 0), r = t ? n : _r(n, {
		equals: (e, t) => !e == !t,
		sync: !0
	});
	return _r(() => {
		let i = r();
		if (i) {
			let a = e.children;
			return typeof a == "function" && a.length > 0 ? In(t ? () => a(i) : () => a(() => (r() || Ir("Show"), n())), Mr) : a;
		}
		return e.fallback;
	}, { sync: !0 });
}
// node_modules/solid-js/dist/internal.js
var Rr = Yn, zr = Nr, Br = /*#__PURE__*/ Symbol("slot"), Vr = /*#__PURE__*/ Symbol("index"), Hr = {
	transparent: !0,
	sync: !0
}, Ur = { sync: !0 };
function I(e, t, n) {
	Fr(e, t, n ? {
		sync: !0,
		...n,
		transparent: !n.scope
	} : Hr);
}
function L(e) {
	return E() ? M(() => e(), Ur) : e;
}
function Wr(e, t, n, r) {
	let i = n.length, a = t.length, o = i, s = 0, c = 0, l, u, d, f;
	for (; s < a && t[s] === n[c];) s++, c++;
	if (s === a && c === o) return;
	let p = e.moveBefore && e.isConnected, m = r || e, h = (t, n) => {
		p && t.isConnected ? e.moveBefore(t, n) : e.insertBefore(t, n), (r || t[Br]) && (t[Br] = m);
	};
	if (!a) {
		for (let e of n) h(e, r);
		return;
	}
	let g = (t) => t && t.parentNode === e && (!(t = t[Br]) || t === m), _ = (t) => {
		for (; t < i && !g(n[t]);) t++;
		return n[t] || (u && u.parentNode !== e ? r || null : u);
	};
	for (u = g(f = t[a - 1]) ? f.nextSibling : r || null; s < a || c < o;) if (t[s] === n[c]) s++, c++;
	else {
		for (; a > s && o > c && t[a - 1] === n[o - 1];) a--, o--;
		if (a === s) for (f = _(o); c < o;) h(n[c++], f);
		else if (!g(f = t[s])) s++;
		else if (n[c] === t[a - 1] && (f === n[o - 1] || !l && f === n[c + 1] && t[s + 1] === n[c + 2])) do
			h(t[--a], f), c++;
		while (s < a - 1 && c < o && f === n[o - 1] && n[c] === t[a - 1]);
		else if (c < o && f === n[o - 1] && t[s + 1] !== n[o - 2] && g(n[c]) && g(t[a - 1])) h(f, _(o)), s++, o--;
		else {
			if (!l) for (l = 1, d = c; d < o;) n[d][Vr] = d++;
			if ((d = f[Vr]) >= 0 && n[d] === f) {
				if (c < d && d < o) {
					let i = s, l = 1;
					for (; ++i < a && i < o && t[i] === n[d + l];) l++;
					if (l > d - c) for (; c < d;) h(n[c++], f);
					else {
						let t = n[c++];
						s++, p ? h(t, f) : e.replaceChild(t, f), (r || t[Br]) && (t[Br] = m);
					}
				} else s++;
			} else f.remove(), s++;
		}
	}
}
var Gr = "_$$", Kr = "_$SOLID_EVENT_OWNER", qr = Object.prototype.hasOwnProperty, Jr = {}, Yr = /* @__PURE__ */ new Set(), Xr = /* @__PURE__ */ new Map();
function Zr(e, t, n, r = {}) {
	let i;
	ei(t);
	try {
		Pr((a) => {
			i = a, r.onError && (E()[ot] = r.onError);
			let o = e();
			t === document ? I(() => Ar(o), () => {}) : H(t, () => o, t.firstChild ? null : void 0, n, {
				...r.insertOptions,
				schedule: !0
			});
		}, { id: r.renderId }), Et();
	} catch (e) {
		throw i && i(), ti(t), e;
	}
	return () => {
		i(), ti(t), t.textContent = "";
	};
}
function Qr(e, t, n) {
	let r = document.createElement("template");
	r.innerHTML = e;
	let i = r.content.firstChild;
	return n === 2 ? i.firstChild : i;
}
function R(e, t) {
	let n;
	return (r) => (n ||= Qr(e, r, t), t === 1 ? document.importNode(n, !0) : n.cloneNode(!0));
}
function $r(e) {
	for (let t of e) Yr.has(t) || (Yr.add(t), Xr.forEach((e, n) => ai(t, n, e)));
}
function ei(e) {
	ni(e, e);
}
function ti(e) {
	ri(e, e);
}
function ni(e, t = e) {
	if (!e || !t) return;
	let n = Xr.get(e);
	n || Xr.set(e, n = {
		owners: /* @__PURE__ */ new Map(),
		handlers: /* @__PURE__ */ new Map()
	}), n.owners.set(t, (n.owners.get(t) || 0) + 1), Yr.forEach((t) => ai(t, e, n));
}
function ri(e, t = e) {
	let n = Xr.get(e);
	if (!n) return;
	let r = n.owners.get(t);
	r > 1 ? n.owners.set(t, r - 1) : n.owners.delete(t), n.owners.size || (n.handlers.forEach((t, n) => {
		e.removeEventListener(n, ii, !0), e.removeEventListener(n, t);
	}), Xr.delete(e));
}
function ii(e) {
	delete e[Kr];
}
function ai(e, t, n) {
	if (n.handlers.has(e)) return;
	let r = (e) => Si(e, t, n);
	n.handlers.set(e, r), t.addEventListener(e, ii, !0), t.addEventListener(e, r);
}
var oi = (e) => e._$host || e.parentNode || e.host;
function si(e, t) {
	let n = 0;
	for (; e;) {
		if (t.owners.has(e)) return {
			owner: e,
			distance: n
		};
		n++, e = oi(e);
	}
}
var ci = null, li = [];
function ui(e, t) {
	for (let n = 0; n < e.length; n++) e[n](t);
}
function di(e, t) {
	ci !== null && e._$claimed && li.some((e) => e.includes(t.slice(t.indexOf(":") + 1))) && ui(ci, e);
}
function z(e, t, n) {
	if (vi(e)) return;
	let r = t === "multiple" && e.localName === "select";
	if (n == null || n === !1) e.removeAttribute(t);
	else if (e.setAttribute(t, n === !0 ? "" : n), r && !e._$multiple) {
		let t = e.options;
		for (let e = 0; e < t.length; e++) t[e].defaultSelected && (t[e].selected = !0);
	}
	r && (e._$multiple = !0), di(e, t);
}
function B(e, t, n) {
	if (typeof t == "number" && (t = "" + t), typeof n == "number" && (n = "" + n), vi(e)) {
		e._$classes = t && typeof t == "object" ? bi(t) : void 0;
		return;
	}
	if (t == null || t === !1) {
		(n || e._$classes) && (e.removeAttribute("class"), e._$classes = void 0);
		return;
	}
	if (typeof t == "string") {
		e._$classes &&= void 0, t !== n && e.setAttribute("class", t);
		return;
	}
	let r;
	typeof n == "string" ? (r = {}, e.removeAttribute("class")) : r = e._$classes || bi(n || {}), t = bi(t);
	let i = Object.keys(t), a = Object.keys(r), o, s;
	for (o = 0, s = a.length; o < s; o++) {
		let n = a[o];
		n && n !== "undefined" && !qr.call(t, n) && e.classList.remove(n);
	}
	for (o = 0, s = i.length; o < s; o++) {
		let n = i[o], a = !!t[n];
		n && n !== "undefined" && r[n] !== a && a && e.classList.add(n);
	}
	e._$classes = t;
}
function V(e) {
	if (typeof e != "object" || !e) return e;
	if (Array.isArray(e)) return e.map(V);
	if (e[mr] !== e) return e;
	let t = Reflect.ownKeys(e), n = {};
	for (let r = 0; r < t.length; r++) {
		let i = t[r];
		typeof i == "string" && (n[i] = e[i]);
	}
	return n;
}
function fi(e, t, n) {
	vi(e) || (n == null ? e.style.removeProperty(t) : e.style.setProperty(t, n));
}
function pi(e, t) {
	Array.isArray(e) ? e.flat(1e400).forEach((e) => e && e(t)) : e(t);
}
function mi(e, t) {
	let n = In(e);
	n !== void 0 && Rn(() => pi(n, t));
}
var hi = { scope: !0 }, gi = null, _i = null;
function H(e, t, n, r, i) {
	let a = n !== void 0;
	if (a && !r && (r = []), gi !== null && (r = gi.claimInitial(e, a, r)), typeof t != "function" && (t = wi(t, r, a, !0), typeof t != "function")) {
		Ci(e, t, r, n), _i !== null && i && i.host && _i(t, i.host);
		return;
	}
	if (a && r.length === 0) {
		let t = document.createTextNode("");
		e.insertBefore(t, n), r = [t];
	}
	let o = !1;
	I(() => {
		gi !== null && (r = gi.reclaimRegion(r, e, n));
		let s = wi(t(), r, a, !0), c = o;
		return o = !0, typeof s == "function" ? (I(() => (gi !== null && (r = gi.reclaimRegion(r, e, n)), wi(s, r, a)), (t) => {
			r = Ci(e, t, r, n), _i !== null && i && i.host && _i(r, i.host);
		}, c && !(i && i.schedule) ? {
			...i,
			schedule: !0
		} : i), Jr) : s;
	}, (t) => {
		t !== Jr && (r = Ci(e, t, r, n), _i !== null && i && i.host && _i(r, i.host));
	}, t.$s ? i ? {
		...i,
		scope: !0
	} : hi : i);
}
function vi(e) {
	return !zr.hydrating || zr.isClaiming && !zr.isClaiming() ? !1 : !e || e.isConnected ? !0 : yi !== null && yi.claimed(e);
}
var yi = null;
function bi(e) {
	if (Array.isArray(e)) {
		let t = {};
		xi(e, t), e = t;
	}
	if (e && typeof e == "object") {
		let t = {}, n = Object.keys(e);
		for (let r = 0, i = n.length; r < i; r++) {
			let i = n[r];
			if (!e[i]) continue;
			let a = i.trim().split(/\s+/);
			for (let e = 0, n = a.length; e < n; e++) a[e] && (t[a[e]] = !0);
		}
		return t;
	}
	return e;
}
function xi(e, t) {
	for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n];
		Array.isArray(r) ? xi(r, t) : typeof r == "object" && r ? Object.assign(t, r) : typeof r != "boolean" && (r || r === 0) && (t[r] = !0);
	}
}
function Si(e, t, n) {
	if (gi !== null && gi.dedupEvent(e)) return;
	let r = e[Kr], i;
	if (r) {
		if (r === !0 || r === t || !t.contains(r)) return;
		i = r;
	}
	let a = n.owners.size === 1 && n.owners.has(t) ? t : si(e.target, n)?.owner;
	if (!a || a === i) return;
	e[Kr] = a;
	let o = i || e.target, s = Gr + e.type, c = (t, n) => Object.defineProperty(e, t, {
		configurable: !0,
		value: n
	}), l = () => {
		let t = o[s];
		if (t && !o.disabled) {
			c("currentTarget", o);
			let n = o[`${s}Data`];
			if (n === void 0 ? typeof t == "function" ? t.call(o, e) : t.handleEvent(e) : t.call(o, n, e), e.cancelBubble) return;
		}
		return o.host && typeof o.host != "string" && !o.host._$host && o.contains(e.target) && c("target", o.host), !0;
	}, u = () => o === a || o.parentNode === a, d = () => {
		for (; o && l() && !u();) o = oi(o);
	};
	if (i) i === e.target && (o = oi(i)), o && o !== a && d();
	else if (e.composedPath) {
		let t = e.composedPath();
		if (t.length) {
			c("target", t[0]);
			for (let e = 0; e < t.length && (o = t[e], l()); e++) {
				if (o._$host) {
					o = o._$host, d();
					break;
				}
				if (u()) break;
			}
		} else d();
	} else d();
	delete e.target, delete e.currentTarget;
}
function Ci(e, t, n, r) {
	if (gi !== null && vi(e)) {
		if (t && t !== n) {
			let e = Array.isArray(t);
			for (let r of e ? t : [t]) if (r && r.nodeType) {
				if (!vi(r)) return n;
			} else if (e && (typeof r == "string" || typeof r == "number")) return n;
			if (e && Array.isArray(n) && t.length < n.length) {
				let e = 0;
				for (let r of t) {
					let i = n.indexOf(r, e);
					if (i === -1) return t;
					e = i + 1;
				}
				return n;
			}
		}
		return t;
	}
	if (t === n) return t;
	if (gi !== null && zr.hydrating && t && t.length !== 0) {
		let r = [].concat(n ?? []), i = [].concat(t);
		if (i.every((t) => (t === r[0] && r.shift(), t?.parentNode === e))) {
			if (!r.length) return t;
			let e = 0, a;
			if ([].concat(n).every((t) => t === i[e] ? ++e : t.nodeType !== 1 || (a = zr.registry?.get(t.getAttribute("_hk")) === t)) && a && e === i.length) return n;
		}
	}
	let i = typeof t;
	if (i === "string" || i === "number") {
		let r = typeof n;
		r === "string" || r === "number" ? e.firstChild.data = t : Ti(e, n) ? e.textContent = t : (Ei(e, n), e.insertBefore(document.createTextNode(t), e.firstChild));
	} else if (t === void 0) Di(e, n, r);
	else if (t.nodeType) Array.isArray(n) ? Di(e, n, r ?? null, t) : n != null && n.nodeType ? n.parentNode === e ? e.replaceChild(t, n) : e.appendChild(t) : n != null && e.firstChild ? e.replaceChild(t, e.firstChild) : e.appendChild(t), (r || t[Br]) && (t[Br] = r || e);
	else if (Array.isArray(t)) {
		let i = Array.isArray(n);
		for (let e = 0, r = t.length; e < r; e++) {
			let r = t[e], a = typeof r;
			if (a === "string" || a === "number") {
				let a = i ? n[e] : void 0;
				if (a && a.nodeType === 3) {
					let n = a._$d;
					n !== r && (n !== void 0 || a.data !== "" + r) && (a.data = a._$d = r), t[e] = a;
				} else t[e] = document.createTextNode(r);
			}
		}
		t.length === 0 ? Di(e, n, r) : i ? Wr(e, n, t, r) : (n != null && Di(e, n), Wr(e, [], t));
	}
	return t;
}
function wi(e, t, n, r) {
	if (e = Ar(e, {
		skipNonRendered: !0,
		doNotUnwrap: r
	}), r && typeof e == "function") return e;
	if (n && !Array.isArray(e) && (e = [e ?? ""]), gi !== null && zr.hydrating && Array.isArray(e)) for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n], i = t && t[n], a = typeof r;
		(a === "string" || a === "number") && i && i.nodeType === 3 && vi(i) && (e[n] = i);
	}
	return e;
}
function Ti(e, t) {
	if (t == null) return !0;
	if (Array.isArray(t)) return t.length ? e.firstChild === t[0] && e.lastChild === t[t.length - 1] : e.firstChild === null;
	if (t === "") return e.firstChild === null;
	if (t.nodeType) return e.firstChild === t && e.lastChild === t;
	let n = e.firstChild;
	return n !== null && n.nodeType === 3 && e.lastChild === n;
}
function Ei(e, t) {
	if (Array.isArray(t)) for (let n = 0; n < t.length; n++) {
		let r = t[n];
		r.parentNode === e && r.remove();
	}
	else if (t.nodeType) t.parentNode === e && t.remove();
	else {
		let t = e.firstChild;
		t && t.nodeType === 3 && t.remove();
	}
}
function Di(e, t, n, r) {
	if (n === void 0) return Ti(e, t) ? e.textContent = "" : Ei(e, t);
	if (t.length) {
		let i = !1;
		for (let a = t.length - 1; a >= 0; a--) {
			let o = t[a];
			if (r !== o) {
				let t = o[Br], s = o.parentNode === e && (!t || t === (n || e));
				r && !i && !a ? s ? e.replaceChild(r, o) : e.insertBefore(r, n) : s && o.remove();
			} else i = !0;
		}
	} else r && e.insertBefore(r, n);
	r && (n || r[Br]) && (r[Br] = n || e);
}
// node_modules/lucide-static/icons/archive.svg?raw
var Oi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-archive\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\" />\n  <path d=\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8\" />\n  <path d=\"M10 12h4\" />\n</svg>\n", ki = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-arrow-left\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m12 19-7-7 7-7\" />\n  <path d=\"M19 12H5\" />\n</svg>\n", Ai = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-arrow-right\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M5 12h14\" />\n  <path d=\"m12 5 7 7-7 7\" />\n</svg>\n", ji = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-blocks\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2\" />\n  <rect x=\"14\" y=\"2\" width=\"8\" height=\"8\" rx=\"1\" />\n</svg>\n", Mi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-book-open\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12 5v16\" />\n  <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" />\n</svg>\n", Ni = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-check\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M20 6 9 17l-5-5\" />\n</svg>\n", Pi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-chevron-down\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m6 9 6 6 6-6\" />\n</svg>\n", Fi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-file-code\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" />\n  <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" />\n  <path d=\"M10 12.5 8 15l2 2.5\" />\n  <path d=\"m14 12.5 2 2.5-2 2.5\" />\n</svg>\n", Ii = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-folder\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\" />\n</svg>\n", Li = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-git-compare\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <circle cx=\"18\" cy=\"18\" r=\"3\" />\n  <circle cx=\"6\" cy=\"6\" r=\"3\" />\n  <path d=\"M13 6h3a2 2 0 0 1 2 2v7\" />\n  <path d=\"M11 18H8a2 2 0 0 1-2-2V9\" />\n</svg>\n", Ri = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-list-checks\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M13 5h8\" />\n  <path d=\"M13 12h8\" />\n  <path d=\"M13 19h8\" />\n  <path d=\"m3 17 2 2 4-4\" />\n  <path d=\"m3 7 2 2 4-4\" />\n</svg>\n", zi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-memory-stick\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12 12v-2\" />\n  <path d=\"M12 18v-2\" />\n  <path d=\"M16 12v-2\" />\n  <path d=\"M16 18v-2\" />\n  <path d=\"M2 11h1.5\" />\n  <path d=\"M20 18v-2\" />\n  <path d=\"M20.5 11H22\" />\n  <path d=\"M4 18v-2\" />\n  <path d=\"M8 12v-2\" />\n  <path d=\"M8 18v-2\" />\n  <rect x=\"2\" y=\"6\" width=\"20\" height=\"10\" rx=\"2\" />\n</svg>\n", Bi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-monitor\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\" />\n  <line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\" />\n  <line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\" />\n</svg>\n", Vi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-notebook-pen\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\" />\n  <path d=\"M2 6h4\" />\n  <path d=\"M2 10h4\" />\n  <path d=\"M2 14h4\" />\n  <path d=\"M2 18h4\" />\n  <path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\" />\n</svg>\n", Hi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-panel-left\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />\n  <path d=\"M9 3v18\" />\n</svg>\n", Ui = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-plug\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12 22v-5\" />\n  <path d=\"M15 8V2\" />\n  <path d=\"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z\" />\n  <path d=\"M9 8V2\" />\n</svg>\n", Wi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-plus\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M5 12h14\" />\n  <path d=\"M12 5v14\" />\n</svg>\n", Gi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-search\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m21 21-4.34-4.34\" />\n  <circle cx=\"11\" cy=\"11\" r=\"8\" />\n</svg>\n", Ki = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-settings\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" />\n  <circle cx=\"12\" cy=\"12\" r=\"3\" />\n</svg>\n", qi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-sliders-horizontal\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M10 5H3\" />\n  <path d=\"M12 19H3\" />\n  <path d=\"M14 3v4\" />\n  <path d=\"M16 17v4\" />\n  <path d=\"M21 12h-9\" />\n  <path d=\"M21 19h-5\" />\n  <path d=\"M21 5h-7\" />\n  <path d=\"M8 10v4\" />\n  <path d=\"M8 12H3\" />\n</svg>\n", Ji = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-timer\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" />\n  <line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" />\n  <circle cx=\"12\" cy=\"14\" r=\"8\" />\n</svg>\n", Yi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-trending-down\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M16 17h6v-6\" />\n  <path d=\"m22 17-8.5-8.5-5 5L2 7\" />\n</svg>\n", Xi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-trending-up\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M16 7h6v6\" />\n  <path d=\"m22 7-8.5 8.5-5-5L2 17\" />\n</svg>\n";
// evaluation.ts
function Zi(e) {
	return e == null ? "—" : e.toLocaleString("en-US", { maximumSignificantDigits: 6 });
}
function Qi(e) {
	return e.metric.trim().length > 0;
}
function $i(e) {
	return e.checks.length > 0;
}
function ea(e) {
	return !!(e.rubric && e.rubric.criteria.length > 0);
}
function ta(e) {
	let t = Qi(e), n = $i(e), r = ea(e);
	return t && r ? "hybrid" : t ? "numeric" : n && r ? "checks+qualitative" : n ? "checks" : r ? "qualitative" : "numeric";
}
function na(e) {
	return Qi(e);
}
function ra(e) {
	return e.baseline_evaluation ? e.baseline_evaluation : e.initial ? { reading: e.initial } : null;
}
function ia(e) {
	return e.best_evaluation ? e.best_evaluation : e.score ? { reading: e.score } : null;
}
function aa(e) {
	return e.evaluation ? e.evaluation : e.reading ? { reading: e.reading } : null;
}
function oa(e) {
	return ra(e) !== null;
}
function sa(e) {
	return !(!e.best || !oa(e) || !ia(e) || e.baseline && e.best === e.baseline);
}
function ca(e, t) {
	return !t || e.best !== t || e.applied_revision === t ? !1 : sa(e);
}
function la(e) {
	let t = Qi(e), n = $i(e), r = ea(e);
	if (t) {
		let t = e.direction === "maximize" ? "Maximize" : "Minimize", n = e.unit ? `${t} ${e.unit}` : t, i = e.target == null ? "" : ` · target ${Zi(e.target)}`;
		return r ? `${n}${i} · satisfy rubric` : `${n}${i}`;
	}
	return n && r ? "Pass all checks · satisfy rubric" : n ? "Pass all checks" : r ? "Satisfy rubric" : "—";
}
function ua(e) {
	let t = e?.criteria;
	return !t || t.length === 0 ? null : {
		met: t.filter((e) => e.met).length,
		total: t.length
	};
}
function da(e) {
	if (!e) return "—";
	let t = ua(e);
	return e.satisfied ? t ? `Satisfied (${t.met}/${t.total})` : "Satisfied" : t ? `${t.met}/${t.total} criteria` : "Unsatisfied";
}
function fa(e) {
	return e ? `${e.passed}/${e.total} passing` : "—";
}
function pa(e, t) {
	let n = Zi(e);
	return t ? `${n} ${t}` : n;
}
function ma(e, t) {
	let n = aa(e), r = e.reading ?? n?.reading ?? null, i = n?.checks ?? null, a = n?.qualitative ?? null;
	if (Qi(t)) {
		let e = r ? pa(r.mean, t.unit) : "";
		if (!ea(t)) return e || (i && i.passed < i.total ? `${i.passed}/${i.total} checks` : "—");
		let n = [];
		if (e && n.push(e), a) {
			let e = ua(a);
			n.push(a.satisfied ? "satisfied" : e ? `${e.met}/${e.total}` : "unsatisfied");
		} else i && i.passed < i.total && n.push(`${i.passed}/${i.total} checks`);
		return n.join(" · ") || "—";
	}
	if ($i(t) && !ea(t)) return i ? `${i.passed}/${i.total} checks` : "—";
	if (!$i(t) && ea(t)) {
		if (!a) return "—";
		if (a.satisfied) return "Satisfied";
		let e = ua(a);
		return e ? `${e.met}/${e.total} criteria` : "Unsatisfied";
	}
	if (i && i.passed < i.total && !a) return `${i.passed}/${i.total} checks`;
	let o = [];
	if (i && o.push(`${i.passed}/${i.total}`), a) {
		let e = ua(a);
		o.push(a.satisfied ? "satisfied" : e ? `${e.met}/${e.total}` : "unsatisfied");
	}
	return o.join(" · ") || "—";
}
function ha(e, t, n) {
	let r = t.unit ? ` ${t.unit}` : "", i = n && n !== "—" ? ` · ${n} improvement` : "";
	return `${Zi(e.initial?.mean)} → ${Zi(e.score?.mean)}${r}${i}`;
}
function ga(e, t, n) {
	if (Qi(t) && !ea(t)) return ha(e, t, n);
	let r = ra(e), i = ia(e), a = [];
	if (Qi(t) && a.push(ha(e, t, n)), $i(t)) {
		let e = r?.checks, t = i?.checks;
		e && t ? e.passed !== t.passed || e.total !== t.total ? a.push(`Checks ${e.passed}/${e.total} → ${t.passed}/${t.total} passing`) : a.push(`Checks ${t.passed}/${t.total} passing`) : t && a.push(`Checks ${t.passed}/${t.total} passing`);
	}
	if (ea(t)) {
		let e = r?.qualitative, t = i?.qualitative;
		if (t) {
			let n = ua(e), r = ua(t);
			if (n && r) {
				let e = t.satisfied ? "satisfied" : t.verdict ?? "unsatisfied";
				a.push(`Rubric ${n.met}/${n.total} → ${r.met}/${r.total} criteria · ${e}`);
			} else e && e.satisfied !== t.satisfied ? a.push(`Rubric ${e.satisfied ? "satisfied" : "unsatisfied"} → ${t.satisfied ? "satisfied" : "unsatisfied"}`) : t.satisfied ? a.push("Rubric satisfied") : t.verdict ? a.push(`Rubric ${t.verdict}`) : a.push("Rubric unsatisfied");
		}
	}
	return a.join(" · ") || "Verified improvement";
}
function _a(e, t) {
	let n = ta(t), r = ra(e), i = ia(e), a = r?.checks ?? null, o = i?.checks ?? null, s = r?.qualitative ?? null, c = i?.qualitative ?? null, l = ua(c), u = e.status === "running";
	if (n === "checks") {
		let e = a && o && o.passed > a.passed ? `+${o.passed - a.passed} passing` : "";
		return {
			label: "Checks",
			primary: o ? `${o.passed}/${o.total}` : "—",
			primaryUnit: o ? "passing" : "",
			isTextState: !1,
			delta: e,
			baseline: fa(a),
			target: "All passing",
			waitingMessage: u ? "Running baseline checks…" : "Waiting for baseline",
			checks: o?.results ?? [],
			qualitative: null
		};
	}
	if (n === "qualitative") return {
		label: "Rubric",
		primary: c ? c.satisfied ? "Satisfied" : "Unsatisfied" : "—",
		primaryUnit: l ? `${l.met}/${l.total} criteria` : "",
		isTextState: !!c,
		delta: c?.verdict === "improved" ? "Verified improvement" : "",
		baseline: da(s),
		target: "All criteria met",
		waitingMessage: u ? "Evaluating baseline…" : "Waiting for baseline",
		checks: [],
		qualitative: c
	};
	let d = !!(o && o.passed < o.total) || !c && !!o, f = d && o ? `${o.passed}/${o.total}` : c ? c.satisfied ? "Satisfied" : "Unsatisfied" : "—", p = d && o ? "checks passing" : l ? `${l.met}/${l.total} criteria` : "", m = c?.verdict === "improved" ? "Verified improvement" : a && o && o.passed > a.passed ? `+${o.passed - a.passed} passing` : "", h = [a ? `${a.passed}/${a.total} checks` : "", s ? da(s) : ""].filter(Boolean);
	return {
		label: "Evaluation",
		primary: f,
		primaryUnit: p,
		isTextState: !d && !!c,
		delta: m,
		baseline: h.join(" · ") || "—",
		target: "All checks & rubric",
		secondaryLabel: d ? "Rubric" : o ? "Checks" : void 0,
		secondaryValue: d ? c ? da(c) : "Pending checks" : o ? fa(o) : void 0,
		waitingMessage: u ? "Evaluating baseline…" : "Waiting for baseline",
		checks: o?.results ?? [],
		qualitative: c
	};
}
function va(e, t) {
	let n = Qi(t);
	return {
		title: e.pending?.idea.hypothesis || (e.phase === "orchestrator" ? "Choosing the next change" : oa(e) ? n ? "Preparing the next measurement" : "Preparing the next evaluation" : "Establishing the baseline"),
		state: e.status === "running" ? e.phase === "verification" ? n ? "Measuring" : "Verifying" : e.phase === "orchestrator" ? "Planning" : "Running" : "Pending"
	};
}
function ya(e, t = 140) {
	if (!e) return "";
	let n = e.split(/\r?\n/).map((e) => e.trim()).filter((e) => e.length > 0 && e !== "[truncated]")[0] ?? "";
	return n.length <= t ? n : n.slice(0, t - 1).trimEnd() + "…";
}
function ba(e) {
	let t = e?.evidence ?? [];
	if (!t.length) return [];
	let n = new Set((e?.criteria ?? []).map((e) => e.evidence.trim()));
	return t.filter((e) => !n.has(e.trim()));
}
// icons/antigravity.svg
var xa = "data:image/svg+xml,%3c!--%20https://antigravity.google/favicon.svg%20--%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='24%2023%2088%2088'%20fill='none'%3e%3cg%20transform='translate(12%2010)'%3e%3cpath%20d='M89.6992%2093.695C94.3659%2097.195%20101.366%2094.8617%2094.9492%2088.445C75.6992%2069.7783%2079.7825%2018.445%2055.8659%2018.445C31.9492%2018.445%2036.0325%2069.7783%2016.7825%2088.445C9.78251%2095.445%2017.3658%2097.195%2022.0325%2093.695C40.1159%2081.445%2038.9492%2059.8617%2055.8659%2059.8617C72.7825%2059.8617%2071.6159%2081.445%2089.6992%2093.695Z'%20fill='%233186FF'/%3e%3cmask%20id='ag_fav_m'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='13'%20y='18'%20width='85'%20height='78'%3e%3cpath%20d='M89.6992%2093.695C94.3659%2097.195%20101.366%2094.8617%2094.9492%2088.445C75.6992%2069.7783%2079.7825%2018.445%2055.8659%2018.445C31.9492%2018.445%2036.0325%2069.7783%2016.7825%2088.445C9.78251%2095.445%2017.3658%2097.195%2022.0325%2093.695C40.1159%2081.445%2038.9492%2059.8617%2055.8659%2059.8617C72.7825%2059.8617%2071.6159%2081.445%2089.6992%2093.695Z'%20fill='black'/%3e%3c/mask%3e%3cg%20mask='url(%23ag_fav_m)'%3e%3cg%20filter='url(%23ag_fav_f0)'%3e%3cellipse%20cx='22.7873'%20cy='26.8098'%20rx='22.7873'%20ry='26.8098'%20transform='matrix(-0.112784%200.99362%20-0.99362%20-0.112781%2066.2473%20-15.5344)'%20fill='%23FFE432'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f1)'%3e%3cellipse%20cx='96.491'%20cy='35.1231'%20rx='29.5007'%20ry='30.1492'%20transform='rotate(76.9243%2096.491%2035.1231)'%20fill='%23FC413D'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f2)'%3e%3cellipse%20cx='9.02988'%20cy='41.6647'%20rx='30.832'%20ry='39.9417'%20transform='rotate(74.1257%209.02988%2041.6647)'%20fill='%2300B95C'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f3)'%3e%3cellipse%20cx='11.2212'%20cy='42.8915'%20rx='30.22'%20ry='33.2695'%20transform='rotate(45.6065%2011.2212%2042.8915)'%20fill='%2300B95C'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f4)'%3e%3cellipse%20cx='75.7546'%20cy='104.822'%20rx='29.0177'%20ry='27.943'%20transform='rotate(76.9243%2075.7546%20104.822)'%20fill='%233186FF'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f5)'%3e%3cellipse%20cx='33.5661'%20cy='35.4043'%20rx='33.5661'%20ry='35.4043'%20transform='matrix(-0.409539%200.912293%20-0.912294%20-0.409537%20101.25%20-15.1674)'%20fill='%23FBBC04'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f6)'%3e%3cpath%20d='M2.56802%20149.695C-15.8116%20142.48%2015.5987%2083.1163%2023.4093%2063.2203C31.22%2043.3244%2052.4514%2033.0447%2070.831%2040.26C89.2107%2047.4753%20110.996%2087.2162%20103.185%20107.112C95.3742%20127.008%2020.9477%20156.91%202.56802%20149.695Z'%20fill='%233186FF'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f7)'%3e%3cpath%20d='M113.934%2075.8079C109.013%2081.5509%2096.1724%2078.6224%2085.253%2069.2667C74.3335%2059.911%2069.4704%2047.6711%2074.391%2041.928C79.3116%2036.185%2092.1525%2039.1136%20103.072%2048.4692C113.991%2057.8249%20118.855%2070.0648%20113.934%2075.8079Z'%20fill='%23749BFF'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f8)'%3e%3cellipse%20cx='92.611'%20cy='23.7962'%20rx='44.2411'%20ry='27.5016'%20transform='rotate(34.0763%2092.611%2023.7962)'%20fill='%23FC413D'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f9)'%3e%3cellipse%20cx='23.4949'%20cy='29.5887'%20rx='23.7071'%20ry='13.7869'%20transform='rotate(112.516%2023.4949%2029.5887)'%20fill='%23FFEE48'/%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='ag_fav_f0'%20x='2.49348'%20y='-26.5423'%20width='69.0899'%20height='61.2525'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='3.89034'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f1'%20x='28.7524'%20y='-32.0333'%20width='135.477'%20height='134.313'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='18.8078'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f2'%20x='-62.2884'%20y='-21.9253'%20width='142.637'%20height='127.18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='15.9884'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f3'%20x='-52.5697'%20y='-20.8346'%20width='127.582'%20height='127.452'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='15.9884'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f4'%20x='17.3619'%20y='45.4646'%20width='116.786'%20height='118.715'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='15.1937'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f5'%20x='-7.44765'%20y='-60.4737'%20width='125.303'%20height='122.858'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='13.7698'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f6'%20x='-27.7086'%20y='13.3597'%20width='157.119'%20height='162.029'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='12.297'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f7'%20x='50.4638'%20y='16.981'%20width='87.3973'%20height='83.7738'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11.0036'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f8'%20x='34.2604'%20y='-28.457'%20width='116.701'%20height='104.506'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='9.29385'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f9'%20x='-15.1522'%20y='-15.9493'%20width='77.2941'%20height='91.076'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11.5027'/%3e%3c/filter%3e%3c/defs%3e%3c/svg%3e", Sa = "data:image/svg+xml,%3c!--%20https://claude.com/icon.svg%20--%3e%3csvg%20width='248'%20height='248'%20viewBox='0%200%20248%20248'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M52.4285%20162.873L98.7844%20136.879L99.5485%20134.602L98.7844%20133.334H96.4921L88.7237%20132.862L62.2346%20132.153L39.3113%20131.207L17.0249%20130.026L11.4214%20128.844L6.2%20121.873L6.7094%20118.447L11.4214%20115.257L18.171%20115.847L33.0711%20116.911L55.485%20118.447L71.6586%20119.392L95.728%20121.873H99.5485L100.058%20120.337L98.7844%20119.392L97.7656%20118.447L74.5877%20102.732L49.4995%2086.1905L36.3823%2076.62L29.3779%2071.7757L25.8121%2067.2858L24.2839%2057.3608L30.6515%2050.2716L39.3113%2050.8623L41.4763%2051.4531L50.2636%2058.1879L68.9842%2072.7209L93.4357%2090.6804L97.0015%2093.6343L98.4374%2092.6652L98.6571%2091.9801L97.0015%2089.2625L83.757%2065.2772L69.621%2040.8192L63.2534%2030.6579L61.5978%2024.632C60.9565%2022.1032%2060.579%2020.0111%2060.579%2017.4246L67.8381%207.49965L71.9133%206.19995L81.7193%207.49965L85.7946%2011.0443L91.9074%2024.9865L101.714%2046.8451L116.996%2076.62L121.453%2085.4816L123.873%2093.6343L124.764%2096.1155H126.292V94.6976L127.566%2077.9197L129.858%2057.3608L132.15%2030.8942L132.915%2023.4505L136.608%2014.4708L143.994%209.62643L149.725%2012.344L154.437%2019.0788L153.8%2023.4505L150.998%2041.6463L145.522%2070.1215L141.957%2089.2625H143.994L146.414%2086.7813L156.093%2074.0206L172.266%2053.698L179.398%2045.6635L187.803%2036.802L193.152%2032.5484H203.34L210.726%2043.6549L207.415%2055.1159L196.972%2068.3492L188.312%2079.5739L175.896%2096.2095L168.191%20109.585L168.882%20110.689L170.738%20110.53L198.755%20104.504L213.91%20101.787L231.994%2098.7149L240.144%20102.496L241.036%20106.395L237.852%20114.311L218.495%20119.037L195.826%20123.645L162.07%20131.592L161.696%20131.893L162.137%20132.547L177.36%20133.925L183.855%20134.279H199.774L229.447%20136.524L237.215%20141.605L241.8%20147.867L241.036%20152.711L229.065%20158.737L213.019%20154.956L175.45%20145.977L162.587%20142.787H160.805V143.85L171.502%20154.366L191.242%20172.089L215.82%20195.011L217.094%20200.682L213.91%20205.172L210.599%20204.699L188.949%20188.394L180.544%20181.069L161.696%20165.118H160.422V166.772L164.752%20173.152L187.803%20207.771L188.949%20218.405L187.294%20221.832L181.308%20223.959L174.813%20222.777L161.187%20203.754L147.305%20182.486L136.098%20163.345L134.745%20164.2L128.075%20235.42L125.019%20239.082L117.887%20241.8L111.902%20237.31L108.718%20229.984L111.902%20215.452L115.722%20196.547L118.779%20181.541L121.58%20162.873L123.291%20156.636L123.14%20156.219L121.773%20156.449L107.699%20175.752L86.304%20204.699L69.3663%20222.777L65.291%20224.431L58.2867%20220.768L58.9235%20214.27L62.8713%20208.48L86.304%20178.705L100.44%20160.155L109.551%20149.507L109.462%20147.967L108.959%20147.924L46.6977%20188.512L35.6182%20189.93L30.7788%20185.44L31.4156%20178.115L33.7079%20175.752L52.4285%20162.873Z'%20fill='%23D97757'/%3e%3c/svg%3e", Ca = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20id='Ebene_1'%20xmlns='http://www.w3.org/2000/svg'%20version='1.1'%20viewBox='0%200%20466.73%20532.09'%3e%3c!--%20Generator:%20Adobe%20Illustrator%2029.6.1,%20SVG%20Export%20Plug-In%20.%20SVG%20Version:%202.1.1%20Build%209)%20--%3e%3cdefs%3e%3cstyle%3e%20.st0%20{%20fill:%20%23edecec;%20}%20%3c/style%3e%3c/defs%3e%3cpath%20class='st0'%20d='M457.43,125.94L244.42,2.96c-6.84-3.95-15.28-3.95-22.12,0L9.3,125.94c-5.75,3.32-9.3,9.46-9.3,16.11v247.99c0,6.65,3.55,12.79,9.3,16.11l213.01,122.98c6.84,3.95,15.28,3.95,22.12,0l213.01-122.98c5.75-3.32,9.3-9.46,9.3-16.11v-247.99c0-6.65-3.55-12.79-9.3-16.11h-.01ZM444.05,151.99l-205.63,356.16c-1.39,2.4-5.06,1.42-5.06-1.36v-233.21c0-4.66-2.49-8.97-6.53-11.31L24.87,145.67c-2.4-1.39-1.42-5.06,1.36-5.06h411.26c5.84,0,9.49,6.33,6.57,11.39h-.01Z'/%3e%3c/svg%3e", wa = "data:image/svg+xml,%3c!--%20https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg%20--%3e%3csvg%20width='28'%20height='28'%20viewBox='0%200%2028%2028'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M14%2028C14%2026.0633%2013.6267%2024.2433%2012.88%2022.54C12.1567%2020.8367%2011.165%2019.355%209.905%2018.095C8.645%2016.835%207.16333%2015.8433%205.46%2015.12C3.75667%2014.3733%201.93667%2014%200%2014C1.93667%2014%203.75667%2013.6383%205.46%2012.915C7.16333%2012.1683%208.645%2011.165%209.905%209.905C11.165%208.645%2012.1567%207.16333%2012.88%205.46C13.6267%203.75667%2014%201.93667%2014%200C14%201.93667%2014.3617%203.75667%2015.085%205.46C15.8317%207.16333%2016.835%208.645%2018.095%209.905C19.355%2011.165%2020.8367%2012.1683%2022.54%2012.915C24.2433%2013.6383%2026.0633%2014%2028%2014C26.0633%2014%2024.2433%2014.3733%2022.54%2015.12C20.8367%2015.8433%2019.355%2016.835%2018.095%2018.095C16.835%2019.355%2015.8317%2020.8367%2015.085%2022.54C14.3617%2024.2433%2014%2026.0633%2014%2028Z'%20fill='url(%23paint0_radial_16771_53212)'/%3e%3cdefs%3e%3cradialGradient%20id='paint0_radial_16771_53212'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(2.77876%2011.3795)%20rotate(18.6832)%20scale(29.8025%20238.737)'%3e%3cstop%20offset='0.0671246'%20stop-color='%239168C0'/%3e%3cstop%20offset='0.342551'%20stop-color='%235684D1'/%3e%3cstop%20offset='0.672076'%20stop-color='%231BA1E3'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e", Ta = "data:image/svg+xml,%3c!--%20https://grok.com/images/favicon.svg%20--%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='52%2052%20408%20408'%20fill='white'%3e%3cpath%20d='M210.484%20312.759L343.465%20210.383C349.984%20205.364%20359.302%20207.322%20362.408%20215.117C378.758%20256.231%20371.454%20305.64%20338.925%20339.563C306.397%20373.487%20261.137%20380.927%20219.768%20363.983L174.577%20385.803C239.394%20432.008%20318.104%20420.581%20367.289%20369.251C406.303%20328.564%20418.386%20273.104%20407.088%20223.091L407.19%20223.198C390.807%20149.726%20411.218%20120.359%20453.03%2060.3072C454.02%2058.8833%20455.01%2057.4595%20456%2056L400.978%20113.382V113.204L210.45%20312.794'/%3e%3cpath%20d='M183.042%20337.641C136.519%20291.294%20144.54%20219.567%20184.236%20178.203C213.59%20147.59%20261.683%20135.096%20303.666%20153.464L348.755%20131.75C340.632%20125.627%20330.221%20119.042%20318.275%20114.414C264.277%2091.2407%20199.63%20102.774%20155.735%20148.516C113.513%20192.549%20100.236%20260.254%20123.036%20318.027C140.069%20361.206%20112.148%20391.748%2084.0229%20422.575C74.0561%20433.503%2064.0553%20444.431%2056%20456L183.007%20337.677'/%3e%3c/svg%3e", Ea = /* @__PURE__ */ R("<svg viewBox=\"0 0 40 22\"fill=currentColor aria-hidden=true><path fill-rule=evenodd d=\"M20 7.4C23.1 3.8 25.7 1 30 1a10 10 0 0 1 0 20c-4.3 0-6.9-2.8-10-6.4C16.9 18.2 14.3 21 10 21a10 10 0 0 1 0-20c4.3 0 6.9 2.8 10 6.4ZM17 11C14 7.4 12.5 5.5 10 5.5a5.5 5.5 0 0 0 0 11c2.5 0 4-1.9 7-5.5Zm6 0c3 3.6 4.5 5.5 7 5.5a5.5 5.5 0 0 0 0-11c-2.5 0-4 1.9-7 5.5Z\">");
function Da() {
	return Ea();
}
// icons/openai.svg
var Oa = "data:image/svg+xml,%3c!--%20https://openai.com/favicon.svg%20--%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='28%2028%20124%20124'%20fill='white'%3e%3cpath%20d='M75.91%2073.628V62.232c0-.96.36-1.68%201.199-2.16l22.912-13.194c3.119-1.8%206.838-2.639%2010.676-2.639%2014.394%200%2023.511%2011.157%2023.511%2023.032%200%20.839%200%201.799-.12%202.758l-23.752-13.914c-1.439-.84-2.879-.84-4.318%200L75.91%2073.627Zm53.499%2044.383v-27.23c0-1.68-.72-2.88-2.159-3.719L97.142%2069.55l9.836-5.638c.839-.48%201.559-.48%202.399%200l22.912%2013.195c6.598%203.839%2011.035%2011.995%2011.035%2019.912%200%209.116-5.397%2017.513-13.915%2020.992v.001Zm-60.577-23.99-9.836-5.758c-.84-.48-1.2-1.2-1.2-2.16v-26.39c0-12.834%209.837-22.55%2023.152-22.55%205.039%200%209.716%201.679%2013.676%204.678L70.993%2055.516c-1.44.84-2.16%202.039-2.16%203.719v34.787-.002Zm21.173%2012.234L75.91%2098.339V81.546l14.095-7.917%2014.094%207.917v16.793l-14.094%207.916Zm9.056%2036.467c-5.038%200-9.716-1.68-13.675-4.678l23.631-13.676c1.439-.839%202.159-2.038%202.159-3.718V85.863l9.956%205.757c.84.48%201.2%201.2%201.2%202.16v26.389c0%2012.835-9.957%2022.552-23.27%2022.552v.001Zm-28.43-26.75L47.72%20102.778c-6.599-3.84-11.036-11.996-11.036-19.913%200-9.236%205.518-17.513%2014.034-20.992v27.35c0%201.68.72%202.879%202.16%203.718l29.989%2017.393-9.837%205.638c-.84.48-1.56.48-2.399%200Zm-1.318%2019.673c-13.555%200-23.512-10.196-23.512-22.792%200-.959.12-1.919.24-2.879l23.63%2013.675c1.44.84%202.88.84%204.32%200l30.108-17.392v11.395c0%20.96-.361%201.68-1.2%202.16l-22.912%2013.194c-3.119%201.8-6.837%202.639-10.675%202.639Zm29.748%2014.274c14.515%200%2026.63-10.316%2029.39-23.991%2013.434-3.479%2022.071-16.074%2022.071-28.91%200-8.396-3.598-16.553-10.076-22.43.6-2.52.96-5.039.96-7.557%200-17.153-13.915-29.99-29.989-29.99-3.239%200-6.358.48-9.477%201.56-5.398-5.278-12.835-8.637-20.992-8.637-14.515%200-26.63%2010.316-29.39%2023.991-13.434%203.48-22.07%2016.074-22.07%2028.91%200%208.396%203.598%2016.553%2010.075%2022.431-.6%202.519-.96%205.038-.96%207.556%200%2017.154%2013.915%2029.989%2029.99%2029.989%203.238%200%206.357-.479%209.476-1.559%205.397%205.278%2012.835%208.637%2020.992%208.637Z'/%3e%3c/svg%3e", ka = "data:image/svg+xml,%3csvg%20width='240'%20height='300'%20viewBox='0%200%20240%20300'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M180%20240H60V120H180V240Z'%20fill='%23EEEEEE'%20fill-opacity='0.28'/%3e%3cpath%20d='M180%2060H60V240H180V60ZM240%20300H0V0H240V300Z'%20fill='%23EEEEEE'/%3e%3c/svg%3e", Aa = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgEAYAAAAj6qa3AAABY2lDQ1BrQ0dDb2xvclNwYWNlRGlzcGxheVAzAAAokX2QsUvDUBDGv1aloHUQHRwcMolDlJIKuji0FURxCFXB6pS+pqmQxkeSIgU3/4GC/4EKzm4Whzo6OAiik+jm5KTgouV5L4mkInqP435877vjOCA5bnBu9wOoO75bXMorm6UtJfWMBL0gDObxnK6vSv6uP+P9PvTeTstZv///jcGK6TGqn5QZxl0fSKjE+p7PJe8Tj7m0FHFLshXyieRyyOeBZ71YIL4mVljNqBC/EKvlHt3q4brdYNEOcvu06WysyTmUE1jEDjxw2DDQhAId2T/8s4G/gF1yN+FSn4UafOrJkSInmMTLcMAwA5VYQ4ZSk3eO7ncX3U+NtYMnYKEjhLiItZUOcDZHJ2vH2tQ8MDIEXLW54RqB1EeZrFaB11NguASM3lDPtlfNauH26Tww8CjE2ySQOgS6LSE+joToHlPzA3DpfAEDp2ITpJYOWwAAAARjSUNQDA0AAW4D4+8AAAA4ZVhJZk1NACoAAAAIAAGHaQAEAAAAAQAAABoAAAAAAAKgAgAEAAAAAQAAACCgAwAEAAAAAQAAACAAAAAAj05AyQAAFCFJREFUaAW9WXuQZFV5/+6ju2d2ZnfvsCw7ECIHBHchUNugpRujcEBSjgmPZovStQJ6SYJOYgoaE60lsWrPVlDWUKntRcusD+QAIa4VWBoUGSl1z2I0IwFp1MiGh3tWQUb21fuY6b6vc/P77iBJpUzlj8ScW9O/+33n9X2/853HPePR/5Bm/rR3/fEXT+rW3lpfW7vq2t7BC+efzC68YtP8vem/lU+cZdPfLj5Bn15h3ee9Zf5MLXaX0hH/RM+S9W2AtkvlCYrxIkroiArpKDBEzpSmkmMnCmTnOhcs53FuC0WU7U4lSlDWzESO/CQaLur3ZgeL3ylFenB4ZTaW6XR9ckb6iYMi/btkJD/8nMhPSZakpz60Of2z4WP5ifc0d/7ux5eft/BKC038yuT9V+2XB499eH/g3bDi5Yk9S865ef33P/zC7OGbPrZ3b2v//cnm0TgwoQgVUU01bD0mCuM61SyR3w4NOxbI0IYCci8gXwJbPgWaiGJP+AqO9+E6ZN96wotBEDkCNZQbuKkgR6UkCaKi3DjIeS9HHrCTCgd9TkmcaxDTS00GObOJzVjuJzqzQBCVQu+ey87LPzDQ9Dq3Jv/2LacPr5v/aXrqrTsf/ui2x9/8fHk7vZpeI6By/GveDfXnGi/WDn/26a8te+J7vzjlepOQU1yoLhuyoeFw1DB1yY43bA16X4bEDocmtBURHRBgYYAtJI9oCfd4JOE4pAolO8wEEJLrFqYEFhZxYCE3SwGRSonyLEeu0qMVyeVymcjCAG1mc+RnEg7HRKkZUkWETralCvp4qBIupxOVEQbmTeWT2aWfl8GTpSh2fnDtI1s/9bO3bC1v95FXpRPeHJ0/+sDN67+67HufnIPjA5vFZDDSnTrVNRyU9UXHO3XDjgbNmmACQlWnEQWDexhhUxkmHGMvF+xy3suohFx0cmK5ULmFSxip1DDmMhNMSB7lssJeWpUPoCsF6zNZlROZqQhVmFzQj3fGbE0SeSqQdUU01h6L6zFRo9O4kWWPAtsgJOWL0GAK3ZcHwReuN+F47epw883rOYuT9/CFT15/5JGTuk/p5/+x/2V7+Jn1Lz4wOG00rvdH7YghGtVjghscFWO2YWF4h2wNGGCkmRjXLiQbWkb4I8hUaCauVIsj5lpMB+R2GVcOtBdl6rAWKcYUAOQWU8CCcAphPAyTaAty0SpiTxANO4lFC4sRQdyek56AbBbbC9BfJuFodyASIppvH9s9VGjXpFEWw+4W9AYE/UuQ5LcMdP6h9OPFb4oJP3h9cCwcubb3/A9eqhz3Ma4c0mOtRcdJBJodDTqB5REPYqCBAQhpJ6DoIjgBJTtqYXgXZrK+w+YjxU5yPkUFMVFwSVbl5KLjGGnBhNVNELPjSTsRPPdLAQclZJsQO15qRyy/1h5eqx46CGkDR/sl8RpTGo9C4ARFF41oQvLbAWQSvg0BxUfKD/r5aOzdHNwZfvXann9g11GRyis2eTKQgUDxfkC1mGikvzjHG6YhAlSsGrbIjwimAQ2PMTeP9V0wQZjtQK8FQoC+5Tqs94QngKqiBUZ6trTI7y/KhEWPCQqbPhVcrgkagFm06HjQR3kJPQENsOVZzg+6VJULY488yCHsIKSGGjE1CUL7deLQL3tlmweMrAfP2D5fsewOuvt8/4pN4RF//i+Kb5xlfRkQCBBF17M+Cg7amWBGR1o1wRFxvD/QvHqXHScq7IF/iYYkzLLAlhOM1HK2ym/CbA19v6gIchrlJOq3FkfeQx7n1zCVWF80saTFCPV2EnNQY/HT7BLTyY6jHUlIYZNXByx6nazqr+zCDmgQjxWxXhO1NIjo1TBIKIi8QCJ/tozCGPKk30ENcktoKvibs2zoveyv8p9ZYZe+byyvHyQxH+cUaqJVu5YLzyAEH0zs8RgNdn3FhmDs+Adz3xlP4KXH7kImZ3gkSwPHDbANRzWQYDCjYPeQ+s5Wzvc9ySP7i/4hww4vb47FGFtEXo28uCqv2VCEvmYnSoQ6IQXSEwDKVCA5kpzEBAByDa4PooWDdFTPG1IcSakGVeRt8Nqh5Aiglm9R+obyK06ssN5tLz209OA17rR9v7//B8k7PJsoZ5i5bVv/SK1ChVEFGoC/rnT9g5+2L6P929f+iT455sU2UK9S9b/q8l6xi44Konu8mYv3oyWsLbqmQLAJOog1Gr5r4cT0K6Xwi88VR+nbPM8wy5FxrHVUHEeF/6+UtBKRKYysCv5PicY5QbGjg+4g4tgpe67N/lXxGhPRI5R7Bz0bNuK6DSCPbxuVgSB6RR8ijDk9/v4XqlBerkZ1NSLCQymEUPXLI9Wo3t5AK2KyaNiUmhv3pBdzCP/EHrAkiPaLo9VcLxWORvQfaZVZRdxvsnkY89TaZX6oeLVfYhvKE1U/+OWphbmPt5ywlhgoTGkLS3QRnWPYzsDgEdArTDSJtUoNZA75mw8+IY4Ag7sCNa6wxuzIm6khoo2YUpA943W4vfCYnaccL0d788Iho9YeVcsl0WfO76qfChhgcFjVwL7TFYOERZAwZztLVKmI7rzyxvh0yGjQeAIvsqKLdtrvxH0Dx7Y9cVNfgaAmNkxkl8b1ql1gwu8zmb4KxXJLtHX3P0zslVDI8qZq7upcMrHOFE/z7lBuh3Ux0ZWxjFcqokvseSaCTKZ6KLVZ7CBvntDyZah/0vvptqEFAVPYDyTqr3ERE1n1j3zsXjGAwuImMGyQYbEUWXTYLWIfsk81WiaJyFbLEHnKCR8y9n/BhIz1llh2hK7kWtBLPHjDpoQH7VhXOeBH4dpxDbmFQEQ+tX3pQcY7qIVeuCMcovVmo7XUICJkUhnq61CwPo9T29dEb7fnr11pUX3vVSKCHu1rWMz1ifvdQvfSzxXRk/bH247FaI9G1DLo8w2ZdYRyk3mnQhN0Kzt7XtsT8DMzmWFF3swFY2FyA0ooV6hoWE5VZajJ4wJyrnLpBFZXm4n/HNI4BRAbjNGLmdBEJTaNUd8WT7PjhShUhTLrVYZEOajECLVIMaJ0k0e66OedCk1GXG51TxweM0S3lNfZCSAGRJYahhs8EO80D8dzElN637cnjijY1y9oHLKPfajQaG+GNSBg2lUElJQbbtfrl1VEhrmAQ1BgfzfsaNkt4mqkNBZGyzI2Fta3y2ouksLMMWiwnVvW0/KqNFUEWFYgCezT1+HoqVGvWUQNyBjvFn6JutRGbBBCW7NYxr4oBeR+1uL+UC7CLxXtQftQTLThokv2vl6j3FNYYyz0Fo8AcRIP5GvonXQi8JTTJm4ExfQl+U09QP7PdsyZYQwi9pStpZCLDSAEMg5elGvolVf1E2Z9MG1RoJcRN5A3M+ujAGY0+QKGgXF2sdpdGQlrALAQ+G4npL2LI47jSuUIxkdyvrsLp3TBjuFrAYh6FTF4M0yc6y0ekfE53eX2wyjoMLElFTFKkouDmNeYYldeZhL2SM+OArHk6UBzucWI44/xmiV6l32bPRV44fsvsEz8R6771PJ9RPRD84Lltc21M8V+usmgwrLvKyyb5Ke9lHIUSKMU3AJVcjHL2J6edgZyO72YK+I4cX6FlF7FDqb9TFYNSyfZYJzYLIfmLw3L27nk9rJu0uNyuLpoMWGpTHUBuewV2mlsU9GgXxiiheZxyhmjBc3yfPO4ZTvuuGvnNiuJ/nxzJ34W+o79kt0XEz1Mj8UvIX9eLtAAWPVrsYuYUVEXRH+893LLa9hw9nh0iNBvB2dHAzumh7qA3ovRP2Q/1YlgQ7HYyMrBfqLY0Ho3XMuhjDDTJDESUdplR3Fk7VQjK3KqRspiOYL+tQhgUyyY7ufaxcCZos8R4HRumYhyY66qdqZwB0QwyGDuA0Ph6xLlilbWYTmwYX9pTLRv5pXeGPC7cz/YxvbsTMzmFPnq5M9OzFmiB/QuuR96TqVEP4YfrB3qNLkUurHuqPZj6LHm5Jw/V6gMepwsNdvhY+ThPAhoZTcxFs2sMgzf7dflFrLBIsIoiw5XwNEzyg3QZk+zA44fyK8RYBEJgjtAZFjkb88jdggdx0xE0S5aOdDNFsSELMij0WGDc0Ur6B+TMGjoOkchuy0FcaS4GdSPUW9L0a36nwLxFvrposnt/VwfMBnyOQIXp+riVKx2B0J7I2XfIb+YSQ33W4xkxHZTv9QcCWGqBg/mGgR00j47kneSNnd8LHY93q5w4aBCS0Tx4uLkZtllNDRdWG7YbXUxy79MpeIH+jYcjIFREXF7pcGct4xljzi10CLkAgSxYfHqd+4dU0Rnvud1D0QGI7tv99p56J8ye8wxS/TS3Fw7hX5selz7RNTsrt3EkfEe+Q67DDI7zPYjiVIS/at43h4SOIhN7FfzCv02qdeAnG/JOiWQbBF5wBDbT5TgJW+nlkMsX5eqKmQmXbvUCEUK9YiqFiE0jY72QG+BLYQwowYFBvkGj0RHEo+APioEj1QxzHuMNONMCSg3LjpOI14HIp2+42SN5YguuejNcqWGg3IsHgOeY880noU9y/O1PGLzaxfuHAqM6F5YB1yiR9Uo9H6Mx6I/iYGIoXg1PXr6d8VxjSm2JTmSKtin/bYnYM+Uryo7pOuwHGZ3JSekrhS4mpIoZvOpNOaO/ZFC1lAA1w19Di2/GfbqBNliXYdcdApVKHR8I7gXICoOVUgVEZrrl3fBJIX8PZg8LLec4khBJAjOpx04igqiFSLaWtfYTOIX8QVHdJ5ZY8ehZ3fYIT5Yc/lxGiN2GElVv6/+VIRLEKTn1cDwifLu+EVNdF/0iPcy9Nh2o9EY7QncMEAupB9xv/4zdHd4XinCRhmG5UmZ9ruYFapO+6eSfo4KOIkpjgC3vehzhWAmlw6yJ8N+AHmhjVtD4Le2Pl4dRHBAIpZ9gRKWaI727x5oOLwm74xCz8eQivkYv8j3+lj0YnxzrPvRZkKaNU9FLyqit118vuxLogvEalEHnhhHwhNEp9pVgh0ZMQ0TAF8xhwQ7/KyxlFkE2L5/Ov8I5Kcnf7ztiMZ2LyLiRfTQloPNAfLdbC4yAgEbcO6A3v++N9/450x7b191zaPfOvvnewdfT9/tPnOywCVzO0AFX/lRTQO31FQIXErjthFj24qTjm9giBypyi10j3WOShA0GXR4xFJMKSZuxOKjRvG2l7fHkc/HoIqApusTkh95EU+lsfZo24+JjjSPVhFVEu6FIedrkpgdwQh3nQJhM17kA8OYrUO7G5IO691kETmB/HbQXmIgb8RXIOMeJ9MY9xhzdcv2zK871uYBGdnTGJIiOvsPz5ydeN/L1nvLe67+4tcndpfpaH53ccOFNFyT9jyCgcOQakCct1TNAnu1NhNR9onvcGj59mXEhLghVYsSTS6e9HAzpNix0bkRxALRgXUHKAOW21kLFFhDYrRnfM3yyt6JIoTcbx/pseE46jbxS+UQU8YCd5R9rompF7E+6GIJVCDI5qo0GNEuxx7ylVOZ5RHG2VawjMVVgjD4UUA++Kb9cgE4ck0j4oFY9403hpMPPUZ+cUd2YfKdhzbnvaSdajSwI+umKOhmM5ladERZhzGZXBA8h5zIVaIxAq1hNBSIiOHx/gLkwYb5iMulUwnlkHETExcG7UlsWxL1mnmXDXNTRc+xfl0uCuhTk6icgL2BYUMTOehkFrhj2C6gh0yM6fSQcujn9xzvJsCBwJyXOOjoBV3ZEc83h5CTeKGdCOTvGJhhzH7ksATIn0UEnHRbWJ549/Lr6pc/tNl74xVXTHV/fFI3ezT5ZHauPTw/O1xFL2C2GW9PgAoBpkBNIyK248MVMnWwMQqEHCEkDdD6LY4Q0p7yNOQpagcx5DUU8UhR0+t7AovY3HhVD/f8VBoYumbY4dBF3FQRk+/JIoohN3GZZoG6aFb5cnF7K6dKVUCPXWXaaeRvLGzG2HdzXK7Yji9+hf4/Vmp2tPx7N8KE17fXjQcMpnztiOh1l5/8+JK/HejVZ7/hvJVniwmO9iq9cd9lV93/1r80BzcdPjx86eMXeRrfAhYNbvTXhQbY8/eEAkWnMdsUCGn5KpCQUa4ipOv3KgJmqcXElTMkSeOlV2pfYNtSox0uX8SuRxYR0kujRQJe/fjZiJMjipeRU4UGynKKCUHEbGfHcbBqcXn3jWKmki9zgiOjPICjksQL/ooY+TtyXZiqnWmOKHep62XACTWxowb8vY9ecusZl//V7q2f++v3vu2rn5AhvZqKle6H+Tdv3Tm6qnGBf6bYNK/mz8nE9Yau9rawYd4BfyS3QOlpnrOu7U/5XHeDpwMNvaA5lj1JO5g4Up5kx2mWTcPBans6wttZOVPuKWMQ2PT3MGFYE6BFe9h22SF3ppshAf3V5brK4XGcAWPIny4nS+TTNL5DAbg1nnMS+rnCsMM4AE/ziOPaZSPXwwFcMTFLtoxUdr71vjcNf+NHn5dHD8z/QXr81rUoWaXXIuCXiuY73rlhxzbvBu8XdBs9c/P6oUwbxW0f25ufm3+ALsM/FCJ/TWB5kfSmPQOH8QQCtddg32D9Rq/jsYwLB18Dt6OMBUZlB798c4EaXM6v5HLWtVmNA1XMRLsuzhUxHEMklBZI5SQ7VE67EabKrUNESMjSRZzvevg6IeA0CIvxci42bsAZ7xUHlq0e6LVT5947+egtp8/L+Xry9Vt3fiHb+uClq3/FP0dR51em35q6uL/jgpO6tB6d/uTaXvHRwjl7xaZyOZXB2rNs+WG62ztjhaVnaLX3xVpMU+UpnvVs0A8injJBD5+5jFOB4EjB5+wiAXP8wQ0i+p5A1BDHE68NIAuxA5zGlYWFvqIZ8jq+k0L9Ld6zIFOEJ4R3+CszXb+/drt3xkGx7J6lz4a7nhMnyGjpaPDQZvc1d2d5/z3N7fq2qy760H//7/F/Bzk+xxvyr2coAAAAAElFTkSuQmCC", ja = /* @__PURE__ */ R("<svg class=art aria-hidden=true viewBox=\"-302 -151 604 302\"fill=none stroke-width=1.15>"), Ma = /* @__PURE__ */ R("<svg><path stroke=var(--brand)></svg>", 2), Na = /* @__PURE__ */ R("<svg><animate attributeName=d dur=14s repeatCount=indefinite></svg>", 2), Pa = Array.from({ length: 24 }, (e, t) => t / 23), Fa = 24, Ia = Array.from({ length: 25 }, (e, t) => t * 2 * Math.PI / Fa);
function La(e, t) {
	let n = e - .5, r = t - e * 3.2, i = 246 - n * 68 + 7 * Math.cos(r), a = 94 - n * 55 + 7 * Math.sin(r), o = i * .61, s = a * .56, c = 15 * n + 5 * Math.sin(r), l = 27 * n + 6 * Math.cos(r);
	return [
		"M",
		0,
		c,
		"C",
		o * .52,
		c + a * .63,
		o * .62,
		a + l,
		o,
		a + l,
		"C",
		i * .83,
		a + l,
		i,
		s + l,
		i,
		l,
		"S",
		i * .83,
		l - a,
		o,
		l - a,
		"C",
		o * .62,
		l - a,
		o * .52,
		c - a * .63,
		0,
		c,
		"S",
		-o * .62,
		a - l,
		-o,
		a - l,
		"C",
		-i * .83,
		a - l,
		-i,
		s - l,
		-i,
		-l,
		"S",
		-i * .83,
		-a - l,
		-o,
		-a - l,
		"C",
		-o * .62,
		-a - l,
		-o * .52,
		c - a * .63,
		0,
		c,
		"Z"
	].map((e) => typeof e == "number" ? e.toFixed(2) : e).join(" ");
}
function Ra(e) {
	let t = matchMedia("(prefers-reduced-motion: reduce)"), [n, r] = N(!t.matches);
	yr(() => {
		let e = () => r(!t.matches);
		return t.addEventListener("change", e), () => t.removeEventListener("change", e);
	});
	var i = ja();
	return H(i, P(F, {
		each: Pa,
		children: (t) => (() => {
			var r = Ma();
			return z(r, "opacity", 1 - t * .82), H(r, (() => {
				var r = L(() => !(!n() || e.paused));
				return () => r() ? (() => {
					var e = Na();
					return I(() => Ia.map((e) => La(t, e)).join(";"), (t) => {
						z(e, "values", t);
					}), e;
				})() : void 0;
			})()), I(() => La(t, 0), (e) => {
				z(r, "d", e);
			}), r;
		})()
	})), i;
}
// patch.ts
function za(e) {
	return e.split(/^(?=diff --git )/m).filter(Boolean).map((e) => {
		let [t, ...n] = e.replace(/\n$/, "").split("\n"), r = n.findIndex((e) => e.startsWith("@@ ")), i = n.slice(0, r < 0 ? void 0 : r), a = i.find((e) => e.startsWith("+++ b/"))?.slice(6).trimEnd() ?? i.find((e) => e.startsWith("--- a/"))?.slice(6).trimEnd() ?? i.find((e) => e.startsWith("rename to "))?.slice(10) ?? t.split(" b/").at(-1) ?? t, o = {
			before: 0,
			after: 0,
			added: 0,
			removed: 0
		}, s = i.filter((e) => /^(rename |copy |new |old |deleted )/.test(e));
		return {
			path: a,
			rows: (r < 0 ? n : [...s, ...n.slice(r)]).map((e) => {
				let [, t, n] = e.match(/^@@ -(\d+)(?:,\d+)? \+(\d+)/) ?? [];
				if (t && n && (o.before = Number(t), o.after = Number(n)), r < 0 || s.includes(e) || t || e.startsWith("\\")) return {
					kind: "meta",
					line: e,
					before: "",
					after: ""
				};
				let i = e.startsWith("+"), a = e.startsWith("-");
				return o.added += Number(i), o.removed += Number(a), {
					kind: i ? "addition" : a ? "deletion" : "unchanged",
					before: i ? "" : String(o.before++),
					after: a ? "" : String(o.after++),
					line: e
				};
			}),
			added: o.added,
			removed: o.removed,
			section: e
		};
	});
}
// settings.ts
var Ba = [
	"orchestrator",
	"experiment",
	"verification"
], Va = {
	orchestrator: {
		label: "Orchestrator",
		summary: "Chooses what to try next"
	},
	experiment: {
		label: "Experiment",
		summary: "Implements candidate changes in isolated worktrees"
	},
	verification: {
		label: "Verification",
		summary: "Drafts, revises and audits evaluation criteria"
	}
}, Ha = [
	{
		id: "low",
		name: "Low"
	},
	{
		id: "medium",
		name: "Medium"
	},
	{
		id: "high",
		name: "High"
	},
	{
		id: "xhigh",
		name: "Extra high"
	},
	{
		id: "max",
		name: "Max"
	}
], Ua = "__inherit__", Wa = 65536, Ga = {
	provider: "codex",
	model: null,
	effort: null
}, Ka = {
	experiments: 20,
	seconds: 3600,
	step_seconds: 900,
	explore: 3,
	reflect_after: 4,
	reflections: 2,
	disk_mb: 2048,
	cost_usd: null
}, U = (e) => ({
	provider: e.provider,
	model: e.model ?? null,
	effort: e.effort ?? null
}), qa = (e) => {
	let t = e.trim();
	return t.length > 0 ? t : null;
}, Ja = (e) => !e || e.provider == null && e.model == null && e.effort == null, Ya = (e, t) => {
	t.provider != null && e.provider !== t.provider && (e.provider = t.provider, e.model = null, e.effort = null), t.model != null && (e.model = qa(t.model)), t.effort != null && (e.effort = qa(t.effort));
}, Xa = (e) => ({
	provider: e.provider,
	model: e.model,
	effort: e.effort
}), Za = (e, t, n, r, i) => {
	if (Ja(n)) return;
	let a = e.provider;
	Ya(e, n);
	for (let e of Ba) {
		let o = t[e];
		if (n.provider != null) Ya(o, n), i && (i[e] = {
			scope: r,
			override: !1
		});
		else if (o.provider === a) {
			let t = !1;
			n.model != null && (o.model = qa(n.model), t = !0), n.effort != null && (o.effort = qa(n.effort), t = !0), t && i && (i[e] = {
				scope: r,
				override: !1
			});
		}
	}
}, Qa = (e, t, n, r) => {
	if (t) for (let i of [
		"experiments",
		"seconds",
		"step_seconds",
		"explore",
		"disk_mb",
		"cost_usd"
	]) {
		let a = t[i];
		a != null && (e[i] = a, r && (r[i] = n));
	}
}, $a = (e, t) => e ? t === "global" ? e.global : t === "project" ? e.project ?? null : e.loop ?? null : null, W = (e) => {
	switch (e) {
		case "built-in": return "Built-in";
		case "global": return "Global";
		case "project": return "Project";
		case "loop": return "Loop";
	}
}, eo = (e) => {
	if (!e) return "Default";
	let t = Ha.find((t) => t.id === e);
	return t ? t.name : e;
}, to = (e) => {
	let t = [{
		scope: "global",
		config: e.global.config
	}];
	return e.project && t.push({
		scope: "project",
		config: e.project.config
	}), e.loop && t.push({
		scope: "loop",
		config: e.loop.config
	}), t;
}, no = (e, t) => {
	let n = U(Ga), r = "built-in", i = {
		orchestrator: U(Ga),
		experiment: U(Ga),
		verification: U(Ga)
	}, a = {
		orchestrator: {
			scope: "built-in",
			override: !1
		},
		experiment: {
			scope: "built-in",
			override: !1
		},
		verification: {
			scope: "built-in",
			override: !1
		}
	}, o = { ...Ka }, s = {
		experiments: "built-in",
		seconds: "built-in",
		step_seconds: "built-in",
		explore: "built-in",
		disk_mb: "built-in",
		cost_usd: "built-in"
	};
	for (let c of to(e)) {
		if (c.scope === t) {
			let e = U(n), l = r, u = { ...o }, d = { ...s }, f = Xa(c.config);
			return Ja(f) || Za(n, i, f, c.scope, a), {
				scope: t,
				inheritedDefault: e,
				inheritedDefaultScope: l,
				effectiveDefaultInScope: U(n),
				inheritedRoles: {
					orchestrator: U(i.orchestrator),
					experiment: U(i.experiment),
					verification: U(i.verification)
				},
				inheritedRoleSources: {
					orchestrator: a.orchestrator.scope,
					experiment: a.experiment.scope,
					verification: a.verification.scope
				},
				inheritedBudget: u,
				inheritedBudgetSources: d
			};
		}
		let e = Xa(c.config);
		Ja(e) || (r = c.scope, Za(n, i, e, c.scope, a));
		for (let e of Ba) {
			let t = c.config.roles?.[e];
			t && !Ja(t) && (Ya(i[e], t), a[e] = {
				scope: c.scope,
				override: !0
			});
		}
		Qa(o, c.config.budget, c.scope, s);
	}
	return {
		scope: t,
		inheritedDefault: U(n),
		inheritedDefaultScope: r,
		effectiveDefaultInScope: U(n),
		inheritedRoles: {
			orchestrator: U(i.orchestrator),
			experiment: U(i.experiment),
			verification: U(i.verification)
		},
		inheritedRoleSources: {
			orchestrator: a.orchestrator.scope,
			experiment: a.experiment.scope,
			verification: a.verification.scope
		},
		inheritedBudget: o,
		inheritedBudgetSources: s
	};
}, ro = (e) => {
	let t = U(Ga), n = {
		orchestrator: U(Ga),
		experiment: U(Ga),
		verification: U(Ga)
	}, r = {
		orchestrator: {
			scope: "built-in",
			override: !1
		},
		experiment: {
			scope: "built-in",
			override: !1
		},
		verification: {
			scope: "built-in",
			override: !1
		}
	};
	for (let i of to(e)) {
		let e = Xa(i.config);
		Ja(e) || Za(t, n, e, i.scope, r);
		for (let e of Ba) {
			let t = i.config.roles?.[e];
			t && !Ja(t) && (Ya(n[e], t), r[e] = {
				scope: i.scope,
				override: !0
			});
		}
	}
	return {
		orchestrator: {
			agent: U(e.effective.agents.orchestrator),
			scope: r.orchestrator.scope,
			fromRoleOverride: r.orchestrator.override
		},
		experiment: {
			agent: U(e.effective.agents.experiment),
			scope: r.experiment.scope,
			fromRoleOverride: r.experiment.override
		},
		verification: {
			agent: U(e.effective.agents.verification),
			scope: r.verification.scope,
			fromRoleOverride: r.verification.override
		}
	};
}, io = (e, t) => t?.provider ?? e.provider, ao = (e, t) => t?.provider && t.provider !== e.provider ? null : e.model ?? null, oo = (e, t) => t?.provider && t.provider !== e.provider ? null : e.effort ?? null, so = (e) => {
	if (!e) return null;
	let t = {};
	return e.provider != null && (t.provider = e.provider), e.model != null && (t.model = e.model.trim()), e.effort != null && (t.effort = e.effort.trim()), Ja(t) ? null : t;
}, co = (e) => {
	if (!e) return null;
	let t = {};
	for (let n of [
		"experiments",
		"seconds",
		"step_seconds",
		"explore",
		"disk_mb",
		"cost_usd"
	]) {
		let r = e[n];
		typeof r == "number" && Number.isFinite(r) && (t[n] = r);
	}
	return Object.keys(t).length > 0 ? t : null;
}, lo = (e) => {
	let t = {};
	if (!e) return t;
	e.provider != null && (t.provider = e.provider), e.model != null && (t.model = e.model.trim()), e.effort != null && (t.effort = e.effort.trim());
	let n = {};
	for (let t of Ba) {
		let r = so(e.roles?.[t]);
		r && (n[t] = r);
	}
	Object.keys(n).length > 0 && (t.roles = n);
	let r = co(e.budget);
	return r && (t.budget = r), t;
}, uo = (e, t) => !Ja(e?.roles?.[t]), fo = (e) => e?.provider != null || e?.model != null || e?.effort != null, po = (e, t) => {
	let n = lo(e), r = t.provider !== void 0 && t.provider !== (n.provider ?? null);
	return t.provider !== void 0 && (t.provider === null ? delete n.provider : n.provider = t.provider, r && (t.model === void 0 && delete n.model, t.effort === void 0 && delete n.effort)), t.model !== void 0 && (t.model === null ? delete n.model : n.model = t.model.trim()), t.effort !== void 0 && (t.effort === null ? delete n.effort : n.effort = t.effort.trim()), lo(n);
}, mo = (e) => po(e, {
	provider: null,
	model: null,
	effort: null
}), ho = (e, t, n) => {
	let r = lo(e), i = { ...r.roles?.[t] }, a = n.provider !== void 0 && n.provider !== (i.provider ?? null);
	n.provider !== void 0 && (n.provider === null ? delete i.provider : i.provider = n.provider, a && (n.model === void 0 && delete i.model, n.effort === void 0 && delete i.effort)), n.model !== void 0 && (n.model === null ? delete i.model : i.model = n.model.trim()), n.effort !== void 0 && (n.effort === null ? delete i.effort : i.effort = n.effort.trim());
	let o = { ...r.roles }, s = so(i);
	return s ? o[t] = s : delete o[t], r.roles = o, lo(r);
}, go = (e, t) => {
	let n = lo(e);
	return n.roles && delete n.roles[t], lo(n);
}, _o = (e, t, n) => {
	let r = lo(e), i = { ...r.budget };
	return n === null ? delete i[t] : i[t] = n, r.budget = i, lo(r);
}, vo = (e) => {
	let t = lo(e);
	return delete t.budget, lo(t);
}, yo = (e, t) => e.provider === t.provider && (e.model ?? "") === (t.model ?? "") && (e.effort ?? "") === (t.effort ?? ""), bo = (e) => ({
	orchestrator: e.agents.orchestrator ?? e.agents.experiment,
	experiment: e.agents.experiment,
	verification: e.agents.verification ?? e.agents.experiment
}), xo = (e) => !yo(e.orchestrator, e.experiment) || !yo(e.verification, e.experiment), So = (e) => {
	let t = ["init"];
	if (e.mode === "desktop") {
		if (e.overrideAgent?.provider) {
			t.push("--provider", e.overrideAgent.provider);
			let n = e.overrideAgent.model.trim();
			n && t.push("--model", n);
		}
	} else {
		t.push("--provider", e.browserProvider ?? "", "--experiments", String(e.browserExperiments ?? Ka.experiments));
		let n = (e.browserModel ?? "").trim();
		n && t.push("--model", n);
	}
	return t.push("--", e.objective.trim()), t;
}, Co = () => {
	let e = 0, t = null;
	return {
		currentRepo: () => t,
		currentGeneration: () => e,
		syncRepo: (n) => n !== t && (t = n, e += 1, !0),
		invalidate: () => e += 1,
		capture: () => ({
			generation: e,
			repo: t
		}),
		isCurrent: (n) => n.generation === e && n.repo === t,
		canWrite: (n) => n.generation === e && n.repo === t
	};
}, wo = /* @__PURE__ */ R("<aside class=repositories id=repositories aria-label=Repositories><div>Repositories<button title=\"Open repository\"aria-label=\"Add repository\">"), To = /* @__PURE__ */ R("<button><b><!><!></b><span>"), Eo = /* @__PURE__ */ R("<small><i></i> · <!><!>"), Do = /* @__PURE__ */ R("<em>"), Oo = /* @__PURE__ */ R("<svg width=16 height=16 viewBox=\"0 0 24 24\"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round aria-hidden=true>"), ko = /* @__PURE__ */ R("<ul class=setting-options role=listbox>"), Ao = /* @__PURE__ */ R("<li role=option><span></span><!><!>"), jo = /* @__PURE__ */ R("<img alt width=16 height=16>"), Mo = /* @__PURE__ */ R("<small>"), No = /* @__PURE__ */ R("<button type=button class=setting-dropdown role=combobox><span>"), Po = /* @__PURE__ */ R("<div class=\"setting provider-setting\"><img width=21 height=21 alt><div></div><input type=checkbox role=switch>"), Fo = /* @__PURE__ */ R("<div class=scope-bar><div class=scope-tabs role=tablist aria-label=\"Configuration scope\"><button type=button role=tab>Global</button><button type=button role=tab>Project</button></div><div class=scope-meta><!><!>"), Io = /* @__PURE__ */ R("<span>"), Lo = /* @__PURE__ */ R("<button type=button role=tab>Loop"), Ro = /* @__PURE__ */ R("<code>"), zo = /* @__PURE__ */ R("<small>Saving…"), Bo = /* @__PURE__ */ R("<small class=scope-saved>"), Vo = /* @__PURE__ */ R("<small>Inheriting"), Ho = /* @__PURE__ */ R("<div class=custom-model-row><input type=text placeholder=\"Model ID (e.g. opus or provider/model)\"><button type=button class=inline-action>Set</button><button type=button class=inline-action>Cancel"), Uo = /* @__PURE__ */ R("<div class=\"setting budget-setting\"><div class=setting-label><span></span><small></small></div><div class=budget-controls><input type=number>"), Wo = /* @__PURE__ */ R("<button type=button class=reset-button>Reset"), Go = /* @__PURE__ */ R("<p>External defaults written outside the repository. Project settings override Global settings; new plans inherit these unless overridden."), Ko = /* @__PURE__ */ R("<div class=settings-alert role=alert><span></span><button type=button class=inline-action>Retry"), qo = /* @__PURE__ */ R("<div class=setting-group-head><h2>Default agent</h2><button type=button class=reset-button>Reset default"), Jo = /* @__PURE__ */ R("<div class=setting><div class=setting-label><span>Default provider</span><small>"), Yo = /* @__PURE__ */ R("<div class=setting><div class=setting-label><span>Default model</span><small>"), Xo = /* @__PURE__ */ R("<div class=setting><div class=setting-label><span>Default effort</span><small>"), Zo = /* @__PURE__ */ R("<div class=setting-group-head><h2>Budget</h2><button type=button class=reset-button>Reset budget"), Qo = /* @__PURE__ */ R("<details class=budget-more><summary>More budget limits</summary><!><!>"), $o = /* @__PURE__ */ R("<p class=settings-loading>"), es = /* @__PURE__ */ R("<div class=role-card><div class=role-card-head><div><h3></h3><small></small></div><div class=role-card-actions><span></span><button type=button class=reset-button>Reset</button></div></div><div class=role-fields><div class=role-field><label>Provider</label></div><div class=role-field><label>Model</label></div><div class=role-field><label>Effort"), ts = /* @__PURE__ */ R("<p>Route each loop phase to a specific provider, model and reasoning effort. Unset fields inherit from the scope default and parent layers."), ns = /* @__PURE__ */ R("<div class=effective-roles-bar aria-label=\"Effective role routing\">"), rs = /* @__PURE__ */ R("<div class=role-list>"), is = /* @__PURE__ */ R("<div class=effective-role-cell><div class=effective-role-title><span></span><small><!><!></small></div><div class=effective-role-value><b>"), as = /* @__PURE__ */ R("<img alt width=14 height=14>"), os = /* @__PURE__ */ R("<p>External agent instructions stored outside the repository. Layered Global → Project → Loop; cannot override Looper safety, protected paths or benchmark rules."), ss = /* @__PURE__ */ R("<div class=instructions-editor><textarea rows=10></textarea><div class=instructions-footer><small> / <!> bytes</small><div class=instructions-actions><!><button type=button class=primary>"), cs = /* @__PURE__ */ R("<details class=instructions-preview><summary>Effective merged instructions</summary><pre>"), ls = /* @__PURE__ */ R("<button type=button>Clear"), us = /* @__PURE__ */ R("<button type=button>Discard"), ds = /* @__PURE__ */ R("<section class=settings aria-label=Settings><aside><button class=back>Back to Looper</button><div role=navigation aria-label=\"Settings sections\"></div></aside><div class=preferences><h1></h1><!><!><!><!><!><!>"), fs = /* @__PURE__ */ R("<button><!><!>"), ps = /* @__PURE__ */ R("<p>Defaults for new objectives on this device."), ms = /* @__PURE__ */ R("<div class=setting>Default provider"), hs = /* @__PURE__ */ R("<label class=setting>Iterations<input aria-label=\"Default iterations\"type=number min=1 required>"), gs = /* @__PURE__ */ R("<p>"), _s = /* @__PURE__ */ R("<p>Customize the start screen and detail views."), vs = /* @__PURE__ */ R("<label class=setting>Animate logo<input type=checkbox role=switch>"), ys = /* @__PURE__ */ R("<label class=setting>Wrap long lines in previews<input type=checkbox role=switch>"), bs = /* @__PURE__ */ R("<p role=alert>Storage unavailable. Changes apply only to this session."), xs = /* @__PURE__ */ R("<div class=provider><input type=hidden name=provider><input type=hidden name=model><button id=model-trigger type=button class=trigger aria-haspopup=dialog aria-controls=model-menu><img alt width=17 height=17><span></span></button><div id=model-menu role=dialog aria-label=\"Select model\"><div class=sources role=group aria-label=Providers></div><div><div class=search><input id=model-search role=combobox aria-label=\"Search models\"placeholder=\"Search models…\"autocomplete=off aria-controls=model-list></div><ul role=listbox id=model-list aria-label=Models><!><!>"), Ss = /* @__PURE__ */ R("<button type=button class=override-chip aria-label=\"Reset one-run model override\"title=\"One-run override active. Click to use configured roles.\">1-run ×"), Cs = /* @__PURE__ */ R("<button type=button><img width=21 height=21 alt>"), ws = /* @__PURE__ */ R("<li role=option><img width=17 height=17 alt><span>"), Ts = /* @__PURE__ */ R("<li class=hint>"), Es = /* @__PURE__ */ R("<div class=override-bar><span>"), Ds = /* @__PURE__ */ R("<button type=button>Use config"), Os = /* @__PURE__ */ R("<h1>"), ks = /* @__PURE__ */ R("<p class=run-description>"), As = /* @__PURE__ */ R("<article class=\"run-view drafting\"aria-label=\"Plan preparation\"><section class=heading><div><div class=run-state><i class=running></i><b role=status>Drafting plan</b><span role=timer>:<!></span></div></div></section><div class=draft-progress role=progressbar aria-label=\"Drafting evaluation plan\">"), js = /* @__PURE__ */ R("<form class=setup><h1>What are we looping?</h1><div class=composer><textarea name=objective aria-label=Objective required rows=3 placeholder=\"What should change, and what must stay the same?\"></textarea><div class=tools><button class=primary title=\"Draft plan (Cmd or Ctrl + Enter)\"><!><!></button></div></div><div class=starters>"), Ms = /* @__PURE__ */ R("<small> + Enter to draft"), Ns = /* @__PURE__ */ R("<button type=button><!><!>"), Ps = /* @__PURE__ */ R("<div class=plot>"), Fs = /* @__PURE__ */ R("<div class=curve><svg viewBox=\"0 0 100 100\"preserveAspectRatio=none aria-hidden=true><path d=\"M0 10H100 M0 50H100 M0 90H100\"stroke=var(--line) vector-effect=non-scaling-stroke></path><path fill=none stroke=var(--accent) stroke-width=2 vector-effect=non-scaling-stroke stroke-linejoin=round></path></svg><svg role=img aria-label=\"Best verified result with individual measurements\"></svg><div class=axis><small>"), Is = /* @__PURE__ */ R("<div class=ticks><small>Baseline</small><!><!>"), Ls = /* @__PURE__ */ R("<svg><circle stroke-width=1.5><title> · <!></svg>", 2), Rs = /* @__PURE__ */ R("<div class=crosshair><small> · <!> <!><!>"), zs = /* @__PURE__ */ R("<small class=trial-key>Not kept"), Bs = /* @__PURE__ */ R("<small>Iteration "), Vs = /* @__PURE__ */ R("<div><!><!>"), Hs = /* @__PURE__ */ R("<div class=eval-block><ul class=check-list>"), Us = /* @__PURE__ */ R("<div class=eval-subhead>Checks · "), Ws = /* @__PURE__ */ R("<li><div class=check-row><i aria-hidden=true></i><code></code><span class=check-status>"), Gs = /* @__PURE__ */ R("<pre class=check-output>"), Ks = /* @__PURE__ */ R("<small class=check-excerpt>"), qs = /* @__PURE__ */ R("<div class=eval-block><p class=qualitative-summary></p><!><!>"), Js = /* @__PURE__ */ R("<div class=eval-subhead>Rubric · <!><!>"), Ys = /* @__PURE__ */ R("<ul class=criteria-list>"), Xs = /* @__PURE__ */ R("<li><div class=criterion-head><i aria-hidden=true></i><b></b><span></span></div><small class=criterion-evidence>"), Zs = /* @__PURE__ */ R("<ul class=evidence-list>"), Qs = /* @__PURE__ */ R("<li>"), $s = /* @__PURE__ */ R("<article class=run-view><section class=heading><div><div class=run-state><i></i><b></b><!><!><span></span></div></div><button><!><!></button></section><section class=telemetry></section><nav><button title=\"Archive objective\"aria-label=Archive></button></nav><div class=iteration-head><h2>Iterations</h2><small> / <!></small></div><!><!>"), ec = /* @__PURE__ */ R("<img>"), tc = /* @__PURE__ */ R("<i>"), nc = /* @__PURE__ */ R("<div class=stats><div><small class=metric-label>Best result</small><div class=score><strong></strong><span></span></div></div><div class=benchmark><small>Baseline</small><b> <!></b></div><!><!>"), rc = /* @__PURE__ */ R("<div class=stats><div><small class=metric-label></small><div><strong></strong></div></div><div class=benchmark><small>Baseline</small><b></b></div><div class=benchmark><small>Target</small><b>"), ic = /* @__PURE__ */ R("<div class=evaluation-panel>"), ac = /* @__PURE__ */ R("<div class=gain title=\"Improvement over baseline\"><!><!>"), oc = /* @__PURE__ */ R("<div class=benchmark><small>Target</small><b> <!>"), sc = /* @__PURE__ */ R("<div class=benchmark><small>Checks</small><b>"), cc = /* @__PURE__ */ R("<div class=benchmark><small>Rubric</small><b>"), lc = /* @__PURE__ */ R("<div class=gain>"), uc = /* @__PURE__ */ R("<div class=benchmark><small></small><b>"), dc = /* @__PURE__ */ R("<section class=evaluation-strip aria-label=\"Rubric assessment\">"), fc = /* @__PURE__ */ R("<div class=\"row active-work\"><span></span><b></b><span></span><em aria-hidden=true>—"), pc = /* @__PURE__ */ R("<p>No completed iterations yet."), mc = /* @__PURE__ */ R("<button class=row><span>#</span><b></b><span></span><em>"), hc = /* @__PURE__ */ R("<section class=plan-list><button type=button class=plan-add>+ Add "), gc = /* @__PURE__ */ R("<div><textarea rows=1></textarea><button type=button>×"), _c = /* @__PURE__ */ R("<article class=\"run-view plan-view\"aria-label=\"Evaluation plan\"><header class=plan-actions><button aria-label=Close>Run</button><strong>Evaluation plan</strong><!><!></header><form id=plan-form><fieldset><input class=plan-title aria-label=\"Run title\"maxlength=60><textarea aria-label=Description required rows=2></textarea><h2>Agents</h2><h2>Evaluation <small></small></h2><label>Setup<textarea aria-label=Setup rows=1 placeholder=\"Optional setup command\"></textarea></label><div class=plan-field>Checks</div><label>Metric<textarea aria-label=Metric rows=1 placeholder=\"Optional command returning a number\"></textarea></label><div class=plan-field>Rubric</div><div class=plan-field>Protected paths</div><label>Rationale<textarea rows=2></textarea></label><h2>Budget</h2><div class=plan-grid></div><details><summary>Ask the verifier to revise</summary><textarea aria-label=\"Revision request\"rows=2></textarea><button type=button>Revise</button></details></fieldset><details><summary>Full plan</summary><pre>"), vc = /* @__PURE__ */ R("<button>Discard"), yc = /* @__PURE__ */ R("<button class=primary type=submit form=plan-form>"), bc = /* @__PURE__ */ R("<p role=alert>"), xc = /* @__PURE__ */ R("<div class=plan-agent><span></span><!><!><!>"), Sc = /* @__PURE__ */ R("<div class=plan-grid><div>Direction</div><label>Unit<input></label><label>Target<input type=number step=any placeholder=Optional></label><label>Minimum gain<input type=number min=0 required step=any></label><label>Samples<input type=number min=1 max=1000 required></label><label>Warmups<input type=number min=0 max=1000 required>"), Cc = /* @__PURE__ */ R("<label>Instructions<textarea rows=2>"), wc = /* @__PURE__ */ R("<label><input type=number placeholder=Unlimited>"), Tc = /* @__PURE__ */ R("<section class=\"review experiment-detail\"><h3></h3><div class=experiment-meta><span></span><!><!></div><!><!><!><!>"), Ec = /* @__PURE__ */ R("<b>"), Dc = /* @__PURE__ */ R("<small>samples "), Oc = /* @__PURE__ */ R("<p class=experiment-reason>"), kc = /* @__PURE__ */ R("<div class=experiment-evaluation>"), Ac = /* @__PURE__ */ R("<dl><!><!>"), jc = /* @__PURE__ */ R("<dt>Rationale"), Mc = /* @__PURE__ */ R("<dd>"), Nc = /* @__PURE__ */ R("<dt>Expected"), Pc = /* @__PURE__ */ R("<div class=eval-subhead>Report"), Fc = /* @__PURE__ */ R("<pre>"), Ic = /* @__PURE__ */ R("<div class=changes><header><button aria-label=Close title=\"Back to run\"></button><div><h2></h2></div></header><!><!><div class=change-body><section><div class=patch-head><b></b><span class=added>+</span><span class=removed>−</span><button>Raw</button></div><div class=patch-scroll>"), Lc = /* @__PURE__ */ R("<small class=evidence>"), Rc = /* @__PURE__ */ R("<small>A newer result is available."), zc = /* @__PURE__ */ R("<b class=added>Applied to working tree"), Bc = /* @__PURE__ */ R("<button>Reload diff"), Vc = /* @__PURE__ */ R("<button class=primary>Apply changes"), Hc = /* @__PURE__ */ R("<button>Cancel"), Uc = /* @__PURE__ */ R("<div class=confirm-patch role=group aria-label=\"Confirm patch\"><p>Apply <!> to <b></b>?<!></p><button class=primary>"), Wc = /* @__PURE__ */ R("<details class=change-evidence><summary>Verification evidence</summary><div class=change-evidence-body>"), Gc = /* @__PURE__ */ R("<aside><div><b> changed</b><span class=added>+</span><span class=removed>−</span></div><small> of <!> viewed"), Kc = /* @__PURE__ */ R("<button><span>"), qc = /* @__PURE__ */ R("<label><input type=checkbox>Viewed"), Jc = /* @__PURE__ */ R("<div class=patch-code>"), Yc = /* @__PURE__ */ R("<div><i></i><i></i><code>"), Xc = /* @__PURE__ */ R("<dialog> "), Zc = /* @__PURE__ */ R("<header><h2></h2><button>Close"), Qc = /* @__PURE__ */ R("<header class=mast><b>Looper</b><div class=mast-actions data-tauri-drag-region=false><button class=settings-button aria-label=Settings title=Settings aria-keyshortcuts=\"Meta+, Control+,\">"), $c = /* @__PURE__ */ R("<div><div class=content><!><!>"), el = /* @__PURE__ */ R("<button class=settings-button title=\"Toggle repositories\"aria-label=\"Toggle repositories\"aria-controls=repositories>"), tl = /* @__PURE__ */ R("<div class=\"context project\"><!><!>"), nl = /* @__PURE__ */ R("<div class=context><span></span><div>"), rl = /* @__PURE__ */ R("<section class=\"setup welcome\"><h1>Choose a repository</h1><button type=button class=primary>Open repository<kbd>"), il = /* @__PURE__ */ R("<p>Connecting…"), al = (e) => e ? "true" : "false", ol = {
	init: "Draft plan",
	run: "Start run",
	stop: "Stop",
	resume: "Resume",
	diff: "Review changes",
	plan: "Review plan"
}, sl = Zi, [G, cl] = N(), [K, ll] = N(""), [ul, dl] = N(""), [fl, pl] = N(""), [q, ml] = N(), J = () => G().run, Y = () => G().plan, hl = M(() => G()?.records.toReversed() ?? []), X = window.__TAURI__?.core.invoke, [gl, _l] = N(!1), [vl, yl] = N([]), bl = () => $().sidebar ?? vl().length > 1, xl = { version: 0 }, Sl = M(() => vl().toSorted((e, t) => e.path.localeCompare(t.path))), Cl = (e) => e.split("/").at(-1), wl = () => vl().find((e) => e.selected)?.path ?? null, Tl = Co(), [El, Dl] = N(null), [Ol, kl] = N(!1), [Al, jl] = N(!1), [Ml, Nl] = N(""), [Pl, Fl] = N(""), [Z, Il] = N("global"), [Ll, Rl] = N(null);
async function zl(e) {
	if (!X) return;
	let t = e === void 0 ? wl() : e;
	Tl.syncRepo(t) && (Dl(null), Fl(""));
	let n = Tl.capture();
	kl(!0), Nl("");
	try {
		let e = await X("load_settings", { repo: n.repo });
		if (!Tl.isCurrent(n)) return;
		Dl(e), Z() === "project" && !e.project ? Il("global") : Z() === "loop" && !e.loop && Il(e.project ? "project" : "global");
	} catch (e) {
		if (!Tl.isCurrent(n)) return;
		Nl(e instanceof Error ? e.message : String(e));
	} finally {
		Tl.isCurrent(n) && kl(!1);
	}
}
async function Bl(e, t) {
	if (!X || !El()) return !1;
	let n = Tl.capture();
	if (e !== "global" && !n.repo) return Nl("Select a repository before changing project settings."), !1;
	jl(!0), Nl(""), Fl("");
	try {
		if (!Tl.canWrite(n)) return !1;
		let r = await X("update_settings", {
			repo: n.repo,
			update: {
				scope: e,
				...t
			}
		});
		return Tl.isCurrent(n) ? (Dl(r), Fl("Saved"), !0) : !1;
	} catch (e) {
		return Tl.isCurrent(n) && Nl(e instanceof Error ? e.message : String(e)), !1;
	} finally {
		Tl.isCurrent(n) && jl(!1);
	}
}
function Vl() {
	var e = wo(), t = e.firstChild.firstChild.nextSibling;
	return t._$$click = () => Hl(), H(t, P(Q, { name: "plus" })), H(e, P(F, {
		get each() {
			return Sl();
		},
		keyed: (e) => e.path,
		children: (e) => (() => {
			var t = To(), n = t.firstChild, r = n.firstChild, i = r.nextSibling, a = n.nextSibling;
			return t._$$click = () => {
				e().selected || Hl(e().path);
			}, H(n, P(Q, { name: "folder" }), r), H(n, () => Cl(e().path), i), H(a, () => e().objective || "No objective"), H(t, (() => {
				var t = L(() => !!e().objective);
				return () => t() ? (() => {
					var t = Eo(), n = t.firstChild, r = n.nextSibling, i = r.nextSibling, a = i.nextSibling;
					return H(t, () => e().status || "Draft", r), H(t, () => e().elapsed, i), H(t, (() => {
						var t = L(() => !!(e().gain && e().gain !== "—"));
						return () => t() ? (() => {
							var t = Do();
							return H(t, () => e().gain), t;
						})() : void 0;
					})(), a), I(() => V(e().status), (e, t) => {
						B(n, e, t);
					}), t;
				})() : void 0;
			})(), null), I(() => ({
				e: e().path,
				t: al(e().selected),
				a: gl() || !!K()
			}), ({ e, t: n, a: r }, i) => {
				e !== i?.e && z(t, "title", e), n !== i?.t && z(t, "aria-current", n), r !== i?.a && z(t, "disabled", r);
			}), t;
		})()
	}), null), I(() => ({
		e: !bl(),
		t: gl() || !!K()
	}), ({ e: n, t: r }, i) => {
		n !== i?.e && z(e, "inert", n), r !== i?.t && z(t, "disabled", r);
	}), e;
}
async function Hl(e) {
	if (!(!X || gl() || K() || q() || Al())) {
		_l(!0), dl("");
		try {
			if (e ? await X("select_repository", { path: e }).then(() => !0) : await X("choose_repository")) {
				xl.version += 1, Tl.invalidate(), Dl(null), Nl(""), Fl(""), Rl(null), document.querySelector(".content")?.scrollTo(0, 0);
				let e = document.querySelector(".composer textarea"), t = vl().find((e) => e.selected);
				e && t && $u.set(t.path, e.value), cl(null), await Wl();
			}
		} catch (e) {
			dl(String(e));
		} finally {
			_l(!1);
		}
	}
}
async function Ul(e) {
	if (X) try {
		return await X("dashboard", { args: e ?? null });
	} catch (e) {
		throw Error(String(e));
	}
	let t = await fetch(e ? "/api/command" : "/api/state", e ? {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(e)
	} : {}), n = await t.json();
	if (!t.ok) throw Error(n.error || t.statusText);
	return n;
}
async function Wl() {
	let e = ++xl.version;
	try {
		let t = await Ul();
		if (e !== xl.version) return;
		let n = null;
		if (X && t) {
			let t = await X("repositories");
			if (e !== xl.version) return;
			yl(t), n = t.find((e) => e.selected)?.path ?? null;
		}
		let r = !!G()?.plan;
		if (cl(t), pl(""), X) {
			let e = Tl.syncRepo(n), i = r !== !!t?.plan;
			(e || i || !El() && !Ol() && !Ml()) && zl(n);
		}
	} catch (t) {
		if (e !== xl.version) return;
		pl("Dashboard disconnected · " + (t instanceof Error ? t.message : String(t)));
	}
}
var Gl = { trigger: null };
function Kl() {
	let { trigger: e } = Gl;
	document.querySelector("dialog")?.close(), dl(""), ml(), requestAnimationFrame(() => {
		e instanceof HTMLElement && e.isConnected && !q() && e.focus({ preventScroll: !0 });
	});
}
async function ql(e, ...t) {
	if (!(gl() || K())) {
		q() || (Gl.trigger = document.activeElement), ll(e), dl("");
		try {
			let n = await Ul(t), r = typeof n == "string" ? {} : n, [i] = t;
			if (i === "apply") ml((e) => e && {
				...e,
				applied: !0
			});
			else if (i === "experiment" && r.result) {
				let { result: t, idea: n, report: i } = r;
				ml({
					title: e,
					experiment: {
						record: t,
						rationale: n?.idea?.rationale,
						expected: n?.idea?.expected,
						report: i
					}
				});
			} else [
				"plan",
				"init",
				"revise",
				"save-plan"
			].includes(i) ? (i === "init" && Rl(null), ml({
				title: "Evaluation plan",
				plan: r.plan,
				digest: r.digest
			})) : [
				"run",
				"resume",
				"stop",
				"archive",
				"approve"
			].includes(i) ? ml() : ml({
				title: e,
				text: i === "diff" ? r.patch || "No changes" : typeof n == "string" ? n || "No changes" : JSON.stringify(r, null, 2),
				apply: i === "diff" && r.patch && r.revision
			});
		} catch (e) {
			dl(e instanceof Error ? e.message : String(e));
		} finally {
			await Wl(), ll("");
		}
	}
}
var Jl = {
	timer: Ji,
	blocks: ji,
	memory: zi,
	plan: Ri,
	journal: Mi,
	note: Vi,
	diff: Li,
	archive: Oi,
	fall: Yi,
	rise: Xi,
	file: Fi,
	sidebar: Hi,
	plus: Wi,
	settings: Ki,
	back: ki,
	plug: Ui,
	monitor: Bi,
	search: Gi,
	folder: Ii,
	check: Ni,
	down: Pi,
	forward: Ai,
	tune: qi
};
function Q(e) {
	var t = Oo();
	return I(() => Jl[e.name].replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, ""), (e) => {
		t.innerHTML = e;
	}), t;
}
function Yl(e, t = "#efefef") {
	return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${t}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="${e}"/></svg>`);
}
var Xl = Yl("M5 4v16M19 4L5 15M10 11l9 9"), Zl = Yl("M5 5h14L5 19h14M4 12h16"), Ql = Yl("M3 6q9 0 9 9q0-9 9-9M3 12l9 8 9-8", "#5596ff"), $l = Yl("M12 12C3-5-3 26 9 16L15 8C27-2 21 29 12 12Z", "#448aff"), eu = [
	{
		id: "codex",
		name: "Codex",
		image: Oa
	},
	{
		id: "claude",
		name: "Claude",
		image: Sa
	},
	{
		id: "grok",
		name: "Grok Build",
		image: Ca
	},
	{
		id: "antigravity",
		name: "Antigravity",
		image: xa
	},
	{
		id: "t3",
		name: "T3 Code",
		image: Aa
	},
	{
		id: "opencode",
		name: "OpenCode",
		image: ka
	}
], tu = "looper.preferences.v1", nu = {
	provider: "codex",
	iterations: 20,
	disabled: [],
	models: {},
	animate: !0,
	wrap: !0
};
function ru() {
	try {
		let e = JSON.parse(localStorage.getItem(tu) ?? "null"), t = eu.filter(({ id: t }) => Array.isArray(e?.disabled) && e.disabled.includes(t)).map(({ id: e }) => e), n = eu.filter(({ id: e }) => !t.includes(e));
		return !e || !n.length ? nu : {
			provider: n.find(({ id: t }) => t === e.provider)?.id ?? n.at(0).id,
			disabled: t,
			iterations: Number.isSafeInteger(e.iterations) && e.iterations > 0 ? e.iterations : nu.iterations,
			models: Object.fromEntries(eu.filter(({ id: t }) => typeof e.models?.[t] == "string").map(({ id: t }) => [t, e.models[t]])),
			animate: e.animate !== !1,
			wrap: e.wrap !== !1,
			sidebar: typeof e.sidebar == "boolean" ? e.sidebar : void 0
		};
	} catch {
		return nu;
	}
}
var [$, iu] = N(ru()), [au, ou] = N(!1), [su, cu] = N(""), lu = M(() => eu.filter(({ id: e }) => !$().disabled.includes(e)));
function uu(e) {
	let t = {
		...$(),
		...e
	};
	iu(t);
	try {
		localStorage.setItem(tu, JSON.stringify(t)), ou(!1);
	} catch {
		ou(!0);
	}
}
function du(e, t) {
	let n = t ? $().disabled.filter((t) => t !== e.id) : [...$().disabled, e.id], r = eu.find(({ id: e }) => !n.includes(e));
	r && (uu({
		disabled: n,
		provider: n.includes($().provider) ? r.id : $().provider
	}), t && Yu(e));
}
var fu = [
	["General", "tune"],
	["Providers", "plug"],
	["Appearance", "monitor"]
], pu = [
	["General", "tune"],
	["Roles", "blocks"],
	["Instructions", "note"],
	["Providers", "plug"],
	["Appearance", "monitor"]
], mu = () => X ? pu : fu;
function hu(e = "General") {
	e !== "Instructions" && Z() === "loop" && Il("project"), cu(e), X && (Fl(""), zl(wl()));
}
var gu = (e) => eu.find((t) => t.id === e), _u = (e) => gu(e)?.name ?? e, vu = (e) => {
	let t = [_u(e.provider), Vu(e)];
	return e.effort && t.push(eo(e.effort)), t.join(" · ");
}, yu = (e) => {
	if (!e) return "";
	let t = e.split("/").filter(Boolean);
	return t.length <= 3 ? e : "…/" + t.slice(-3).join("/");
};
function bu(e) {
	yr(() => {
		let t = document.getElementById(e.id), n = t?.previousElementSibling;
		if (!t || !n) return;
		let r = () => {
			let e = n.getBoundingClientRect(), r = document.querySelector(".native.mac .mast")?.getBoundingClientRect().bottom ?? 0, i = e.top - r - 14, a = innerHeight - e.bottom - 14, o = a < Math.min(280, t.scrollHeight + 2) && i > a;
			t.style.width = Math.min(innerWidth - 20, Math.max(e.width, 244)) + "px", t.style.left = Math.max(10, e.right - t.offsetWidth) + "px", t.style.top = (o ? e.top - 5 : e.bottom + 5) + "px", t.style.transform = o ? "translateY(-100%)" : "none", t.style.maxHeight = Math.max(0, Math.min(280, o ? i : a)) + "px";
		};
		r();
		let i = new AbortController(), a = { signal: i.signal };
		window.addEventListener("resize", r, a), window.addEventListener("scroll", r, a);
		for (let r of ["pointerdown", "focusin"]) document.addEventListener(r, (r) => {
			r.target instanceof Node && !n.contains(r.target) && !t.contains(r.target) && e.close();
		}, a);
		let o = new ResizeObserver(r);
		return o.observe(t), () => {
			i.abort(), o.disconnect();
		};
	});
	var t = ko();
	return H(t, P(F, {
		get each() {
			return e.items;
		},
		children: (t, n) => (() => {
			var r = Ao(), i = r.firstChild, a = i.nextSibling, o = a.nextSibling;
			return r._$$click = () => e.pick(t), r._$$mousemove = () => e.highlight(n()), r._$$mousedown = (e) => e.preventDefault(), H(r, (() => {
				var e = L(() => !!t.image);
				return () => e() ? (() => {
					var e = jo();
					return I(() => t.image, (t) => {
						z(e, "src", t);
					}), e;
				})() : void 0;
			})(), i), H(i, () => t.name), H(r, (() => {
				var e = L(() => !!t.description);
				return () => e() ? (() => {
					var e = Mo();
					return H(e, () => t.description), e;
				})() : void 0;
			})(), a), H(r, (() => {
				var n = L(() => t.id === e.value);
				return () => n() ? P(Q, { name: "check" }) : void 0;
			})(), o), I(() => ({
				e: e.id + "-" + n(),
				t: al(t.id === e.value),
				a: V(n() === e.active ? "active" : ""),
				o: t.id || t.name
			}), ({ e, t, a: n, o: i }, a) => {
				e !== a?.e && z(r, "id", e), t !== a?.t && z(r, "aria-selected", t), B(r, n, a?.a), i !== a?.o && z(r, "title", i);
			}), r;
		})()
	})), I(() => ({
		e: e.id,
		t: e.label
	}), ({ e, t: n }, r) => {
		e !== r?.e && z(t, "id", e), n !== r?.t && z(t, "aria-label", n);
	}), t;
}
function xu(e) {
	let [t, n] = N(-1), r = () => t() >= 0, i = () => e.items.findIndex((t) => t.id === e.value), a = () => n(-1), o = (t) => {
		a(), t && e.onPick(t.id);
	}, s = (r) => {
		n(Math.max(0, r)), yr(() => document.getElementById(e.id + "-" + t())?.scrollIntoView({ block: "nearest" }));
	}, c = {
		prefix: "",
		time: 0
	}, l = (n) => {
		if (n.ctrlKey || n.metaKey || n.altKey || n.isComposing) return;
		let { key: l } = n, u = e.items.length;
		if (l === "Tab" || l === "Escape") a();
		else {
			if (l === "Enter" || l === " ") r() ? o(e.items.at(t())) : s(i());
			else if (l === "ArrowDown" || l === "ArrowUp") s(r() ? (t() + (l === "ArrowDown" ? 1 : -1) + u) % u : i());
			else if (l === "Home" || l === "End") s(l === "Home" ? 0 : u - 1);
			else if (l.length === 1) {
				c.prefix = (n.timeStamp - c.time < 600 ? c.prefix : "") + l.toLowerCase(), c.time = n.timeStamp;
				let t = e.items.findIndex((e) => e.name.toLowerCase().startsWith(c.prefix));
				t >= 0 && s(t);
			} else return;
			n.preventDefault();
		}
	};
	return [(() => {
		var n = No(), o = n.firstChild;
		return n._$$keydown = l, n._$$click = (t) => {
			t.currentTarget.focus({ preventScroll: !0 }), r() ? a() : (e.onOpen?.(), s(i()));
		}, H(o, () => e.displayValue ?? e.items.at(i())?.name), H(n, P(Q, { name: "down" }), null), I(() => ({
			e: e.label,
			t: e.disabled,
			a: al(r()),
			o: r() ? e.id : void 0,
			i: r() ? e.id + "-" + t() : void 0
		}), ({ e, t, a: r, o: i, i: a }, o) => {
			e !== o?.e && z(n, "aria-label", e), t !== o?.t && z(n, "disabled", t), r !== o?.a && z(n, "aria-expanded", r), i !== o?.o && z(n, "aria-controls", i), a !== o?.i && z(n, "aria-activedescendant", a);
		}), n;
	})(), L(() => L(() => !!r())() ? P(bu, {
		get id() {
			return e.id;
		},
		get label() {
			return e.label;
		},
		get items() {
			return e.items;
		},
		get active() {
			return t();
		},
		get value() {
			return e.value;
		},
		highlight: n,
		close: a,
		pick: o
	}) : void 0)];
}
function Su(e) {
	let t = e.provider, n = () => !$().disabled.includes(t.id), r = () => $().models[t.id] ?? "", i = M(() => {
		let e = Pu()[t.id] ?? [], n = [{
			id: "",
			name: "Default"
		}];
		return r() && !e.some((e) => e.id === r()) && n.push({
			id: r(),
			name: Ru(t.id, r())
		}), n.concat(e.map(({ id: e, name: n }) => ({
			id: e,
			name: Ru(t.id, e, n)
		})));
	});
	var a = Po(), o = a.firstChild, s = o.nextSibling, c = s.nextSibling;
	return H(s, () => t.name), H(a, P(xu, {
		get id() {
			return "models-" + t.id;
		},
		get label() {
			return t.name + " model";
		},
		get disabled() {
			return !n();
		},
		get value() {
			return r();
		},
		get items() {
			return i();
		},
		get displayValue() {
			return Vu({
				provider: t.id,
				model: r()
			});
		},
		onPick: (e) => uu({ models: {
			...$().models,
			[t.id]: e
		} })
	}), c), c.addEventListener("change", (e) => du(t, e.currentTarget.checked)), I(() => ({
		e: t.image,
		t: "Enable " + t.name,
		a: n(),
		o: n() && lu().length === 1,
		i: Rr()
	}), ({ e, t, a: n, o: r, i }, a) => {
		e !== a?.e && z(o, "src", e), t !== a?.t && z(c, "aria-label", t), n === a?.a && i || (c.checked = n), r !== a?.o && z(c, "disabled", r);
	}), a;
}
function Cu(e) {
	let t = () => El(), n = () => $a(t(), Z()), r = () => G()?.project ?? (wl() ? Cl(wl()) : null), i = () => {
		let t = n();
		return t ? e.kind === "config" ? t.config_path : t.instructions_path : "";
	}, a = () => {
		let t = n();
		return t ? e.kind === "config" ? t.config_exists : t.instructions_exists : !1;
	};
	var o = Fo(), s = o.firstChild, c = s.firstChild, l = c.nextSibling, u = s.nextSibling, d = u.firstChild, f = d.nextSibling;
	return c._$$click = () => {
		Il("global"), Fl("");
	}, l._$$click = () => {
		Il("project"), Fl("");
	}, H(l, (() => {
		var e = L(() => !!r());
		return () => e() ? (() => {
			var e = Io();
			return H(e, r), e;
		})() : void 0;
	})(), null), H(s, (() => {
		var n = L(() => !!(e.kind === "instructions" && t()?.loop));
		return () => n() ? (() => {
			var e = Lo();
			return e._$$click = () => {
				Il("loop"), Fl("");
			}, I(() => ({
				e: al(Z() === "loop"),
				t: Al()
			}), ({ e: t, t: n }, r) => {
				t !== r?.e && z(e, "aria-selected", t), n !== r?.t && z(e, "disabled", n);
			}), e;
		})() : void 0;
	})(), null), H(u, (() => {
		var e = L(() => !!i());
		return () => e() ? (() => {
			var e = Ro();
			return H(e, () => yu(i())), I(() => i(), (t) => {
				z(e, "title", t);
			}), e;
		})() : void 0;
	})(), d), H(u, (() => {
		var e = L(() => !!Al());
		return () => e() ? zo() : P(Lr, {
			get when() {
				return Pl();
			},
			get fallback() {
				return P(Lr, {
					get when() {
						return L(() => !!n())() ? !a() : n();
					},
					get children() {
						return Vo();
					}
				});
			},
			get children() {
				var e = Bo();
				return H(e, Pl), e;
			}
		});
	})(), f), I(() => ({
		e: al(Z() === "global"),
		t: Al(),
		a: al(Z() === "project"),
		o: Al() || !t()?.project,
		i: t()?.project ? "Overrides for " + (r() ?? "current repository") : "Open a repository to configure project overrides"
	}), ({ e, t, a: n, o: r, i }, a) => {
		e !== a?.e && z(c, "aria-selected", e), t !== a?.t && z(c, "disabled", t), n !== a?.a && z(l, "aria-selected", n), r !== a?.o && z(l, "disabled", r), i !== a?.i && z(l, "title", i);
	}), o;
}
var wu = "__custom_model__";
function Tu(e) {
	let [t, n] = N(!1), [r, i] = N(""), a = () => {
		let t = Bu(e.providerId);
		return t ? "Provider default (" + Ru(e.providerId, t.id, t.name) + ")" : "Provider default";
	}, o = () => e.inheritedModel ? Ru(e.providerId, e.inheritedModel) : Vu({
		provider: e.providerId,
		model: null
	}), s = () => e.configuredModel === void 0 ? Ua : e.configuredModel, c = () => e.configuredModel === void 0 ? e.inheritLabel + " (" + o() + ")" : e.configuredModel === "" ? a() : Vu({
		provider: e.providerId,
		model: e.configuredModel
	}), l = M(() => {
		let t = Pu()[e.providerId] ?? [], n = [{
			id: Ua,
			name: e.inheritLabel + " (" + o() + ")"
		}];
		e.inheritLabel || n.pop(), e.inheritLabel && e.inheritedModel === null && e.configuredModel !== "" || n.push({
			id: "",
			name: a()
		}), e.configuredModel && !t.some((t) => t.id === e.configuredModel) && n.push({
			id: e.configuredModel,
			name: Ru(e.providerId, e.configuredModel)
		});
		for (let r of t) n.push({
			id: r.id,
			name: Ru(e.providerId, r.id, r.name)
		});
		return n.push({
			id: wu,
			name: "Custom model ID…"
		}), n;
	}), u = () => {
		let t = r().trim();
		n(!1), t && e.onChange(t);
	};
	return L(() => L(() => !t())() ? P(xu, {
		get id() {
			return e.id;
		},
		get label() {
			return e.label;
		},
		get disabled() {
			return e.disabled;
		},
		get value() {
			return s();
		},
		get displayValue() {
			return c();
		},
		get items() {
			return l();
		},
		onOpen: () => {
			let t = gu(e.providerId);
			t && Yu(t);
		},
		onPick: (t) => {
			let r = gu(e.providerId);
			r && Yu(r), t === wu ? (i(e.configuredModel ?? ""), n(!0)) : t === "__inherit__" ? e.onChange(null) : e.onChange(t);
		}
	}) : (() => {
		var t = Ho(), a = t.firstChild, o = a.nextSibling, s = o.nextSibling;
		return a._$$keydown = (e) => {
			e.key === "Enter" ? (e.preventDefault(), u()) : e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), n(!1));
		}, a._$$input = (e) => i(e.currentTarget.value), o._$$click = u, s._$$click = () => n(!1), I(() => ({
			e: e.label + " custom ID",
			t: r(),
			a: e.disabled,
			o: e.disabled || !r().trim(),
			i: Rr()
		}), ({ e, t, a: n, o: r, i }, s) => {
			e !== s?.e && z(a, "aria-label", e), t === s?.t && i || (a.value = t ?? ""), n !== s?.a && z(a, "disabled", n), r !== s?.o && z(o, "disabled", r);
		}), t;
	})());
}
function Eu(e) {
	let t = () => e.configuredEffort === void 0 ? Ua : e.configuredEffort, n = () => e.configuredEffort === void 0 ? e.inheritLabel + " (" + eo(e.inheritedEffort) + ")" : e.configuredEffort === "" ? "Provider default" : eo(e.configuredEffort), r = M(() => {
		let t = [{
			id: Ua,
			name: e.inheritLabel + " (" + eo(e.inheritedEffort) + ")"
		}];
		e.inheritLabel || t.pop(), e.inheritLabel && e.inheritedEffort === null && e.configuredEffort !== "" || t.push({
			id: "",
			name: "Provider default"
		});
		for (let e of Ha) t.push(e);
		return e.configuredEffort && !Ha.some((t) => t.id === e.configuredEffort) && t.push({
			id: e.configuredEffort,
			name: e.configuredEffort
		}), t;
	});
	return P(xu, {
		get id() {
			return e.id;
		},
		get label() {
			return e.label;
		},
		get disabled() {
			return e.disabled;
		},
		get value() {
			return t();
		},
		get displayValue() {
			return n();
		},
		get items() {
			return r();
		},
		onPick: (t) => {
			t === "__inherit__" ? e.onChange(null) : e.onChange(t);
		}
	});
}
function Du(e) {
	let t = () => e.inheritedValue == null ? "Unset" : String(e.inheritedValue), n = (t) => {
		let n = t.value.trim();
		if (!n) {
			e.value !== void 0 && e.onCommit(null);
			return;
		}
		let r = Number(n);
		(e.allowFloat ? Number.isFinite(r) && r > 0 : Number.isSafeInteger(r) && (e.allowZero ? r >= 0 : r > 0)) ? r !== e.value && e.onCommit(r) : t.value = e.value == null ? "" : String(e.value);
	};
	var r = Uo(), i = r.firstChild, a = i.firstChild, o = a.nextSibling, s = i.nextSibling, c = s.firstChild;
	return H(a, () => e.label), H(o, (() => {
		var t = L(() => e.value != null);
		return () => t() ? "Overridden" : L(() => e.inheritedValue != null)() ? "Inherits " + e.inheritedValue + " (" + e.inheritedFrom + ")" : "No limit (" + e.inheritedFrom + ")";
	})()), c.addEventListener("blur", (e) => n(e.currentTarget)), c.addEventListener("change", (e) => n(e.currentTarget)), H(s, (() => {
		var t = L(() => e.value !== void 0);
		return () => t() ? (() => {
			var t = Wo();
			return t._$$click = () => e.onCommit(null), I(() => ({
				e: e.disabled,
				t: "Reset " + e.label
			}), ({ e, t: n }, r) => {
				e !== r?.e && z(t, "disabled", e), n !== r?.t && z(t, "aria-label", n);
			}), t;
		})() : void 0;
	})(), null), I(() => ({
		e: e.ariaLabel,
		t: e.min ?? +!e.allowZero,
		a: e.step ?? (e.allowFloat ? "any" : "1"),
		o: t(),
		i: e.disabled,
		n: e.value == null ? "" : String(e.value),
		s: Rr()
	}), ({ e, t, a: n, o: r, i, n: a, s: o }, s) => {
		e !== s?.e && z(c, "aria-label", e), t !== s?.t && z(c, "min", t), n !== s?.a && z(c, "step", n), r !== s?.o && z(c, "placeholder", r), i !== s?.i && z(c, "disabled", i), a === s?.n && o || (c.value = a ?? "");
	}), r;
}
function Ou() {
	let e = () => El(), t = () => $a(e(), Z()), n = M(() => {
		let t = e();
		return t ? no(t, Z()) : null;
	}), r = () => t()?.config ?? {}, i = () => Al() || Ol() || !t(), a = (e) => {
		Bl(Z(), { config: e });
	}, o = M(() => {
		let e = n()?.inheritedDefault.provider ?? Ga.provider;
		return [{
			id: Ua,
			name: Z() === "global" ? "Built-in (" + _u(e) + ")" : "Inherit (" + _u(e) + ")"
		}, ...eu];
	}), s = () => r().provider ?? n()?.inheritedDefault.provider ?? Ga.provider, c = () => {
		let e = n()?.inheritedDefault;
		return e ? r().provider && r().provider !== e.provider ? null : e.model ?? null : null;
	}, l = () => {
		let e = n()?.inheritedDefault;
		return e ? r().provider && r().provider !== e.provider ? null : e.effort ?? null : null;
	}, u = () => Z() === "global" ? "Built-in" : "Inherit";
	return [
		Go(),
		P(Cu, { kind: "config" }),
		L(() => L(() => !!Ml())() ? (() => {
			var e = Ko(), t = e.firstChild, n = t.nextSibling;
			return H(t, Ml), n._$$click = () => void zl(), e;
		})() : void 0),
		L(() => L(() => !!(t() && n()))() ? [
			(() => {
				var e = qo(), t = e.firstChild.nextSibling;
				return t._$$click = () => a(mo(r())), I(() => i() || !fo(r()), (e) => {
					z(t, "disabled", e);
				}), e;
			})(),
			(() => {
				var e = Jo();
				return H(e.firstChild.firstChild.nextSibling, (() => {
					var e = L(() => !!r().provider);
					return () => e() ? "Set in " + W(Z()) : "Inherits from " + W(n().inheritedDefaultScope);
				})()), H(e, P(xu, {
					id: "default-provider",
					label: "Default provider",
					get disabled() {
						return i();
					},
					get value() {
						return r().provider ?? "__inherit__";
					},
					get items() {
						return o();
					},
					get displayValue() {
						return L(() => !!r().provider)() ? _u(r().provider) : u() + " (" + _u(n().inheritedDefault.provider) + ")";
					},
					onPick: (e) => {
						if (e === "__inherit__") {
							a(po(r(), { provider: null }));
							return;
						}
						let t = gu(e);
						t && Yu(t), a(po(r(), { provider: e }));
					}
				}), null), e;
			})(),
			(() => {
				var e = Yo();
				return H(e.firstChild.firstChild.nextSibling, (() => {
					var e = L(() => r().model !== void 0);
					return () => e() ? L(() => r().model === "")() ? "Cleared to provider default" : "Set in " + W(Z()) : "Inherits from " + (r().provider ? _u(r().provider) + " default" : W(n().inheritedDefaultScope));
				})()), H(e, P(Tu, {
					id: "default-model",
					label: "Default model",
					get providerId() {
						return s();
					},
					get configuredModel() {
						return r().model;
					},
					get inheritedModel() {
						return c();
					},
					get inheritLabel() {
						return u();
					},
					get disabled() {
						return i();
					},
					onChange: (e) => a(po(r(), { model: e }))
				}), null), e;
			})(),
			(() => {
				var e = Xo();
				return H(e.firstChild.firstChild.nextSibling, (() => {
					var e = L(() => r().effort !== void 0);
					return () => e() ? L(() => r().effort === "")() ? "Cleared to provider default" : "Set in " + W(Z()) : "Inherits from " + W(n().inheritedDefaultScope);
				})()), H(e, P(Eu, {
					id: "default-effort",
					label: "Default effort",
					get configuredEffort() {
						return r().effort;
					},
					get inheritedEffort() {
						return l();
					},
					get inheritLabel() {
						return u();
					},
					get disabled() {
						return i();
					},
					onChange: (e) => a(po(r(), { effort: e }))
				}), null), e;
			})(),
			(() => {
				var e = Zo(), t = e.firstChild.nextSibling;
				return t._$$click = () => a(vo(r())), I(() => i() || !r().budget, (e) => {
					z(t, "disabled", e);
				}), e;
			})(),
			P(Du, {
				label: "Iterations",
				ariaLabel: "Default iterations",
				get value() {
					return r().budget?.experiments;
				},
				get inheritedValue() {
					return n().inheritedBudget.experiments;
				},
				get inheritedFrom() {
					return W(n().inheritedBudgetSources.experiments);
				},
				get disabled() {
					return i();
				},
				onCommit: (e) => a(_o(r(), "experiments", e))
			}),
			P(Du, {
				label: "Time limit (seconds)",
				ariaLabel: "Time limit seconds",
				get value() {
					return r().budget?.seconds;
				},
				get inheritedValue() {
					return n().inheritedBudget.seconds;
				},
				get inheritedFrom() {
					return W(n().inheritedBudgetSources.seconds);
				},
				get disabled() {
					return i();
				},
				onCommit: (e) => a(_o(r(), "seconds", e))
			}),
			P(Du, {
				label: "Step timeout (seconds)",
				ariaLabel: "Step timeout seconds",
				get value() {
					return r().budget?.step_seconds;
				},
				get inheritedValue() {
					return n().inheritedBudget.step_seconds;
				},
				get inheritedFrom() {
					return W(n().inheritedBudgetSources.step_seconds);
				},
				get disabled() {
					return i();
				},
				onCommit: (e) => a(_o(r(), "step_seconds", e))
			}),
			P(Du, {
				label: "Cost cap (USD)",
				ariaLabel: "Cost cap USD",
				get value() {
					return r().budget?.cost_usd;
				},
				get inheritedValue() {
					return n().inheritedBudget.cost_usd;
				},
				get inheritedFrom() {
					return W(n().inheritedBudgetSources.cost_usd);
				},
				min: .01,
				step: "any",
				allowFloat: !0,
				get disabled() {
					return i();
				},
				onCommit: (e) => a(_o(r(), "cost_usd", e))
			}),
			(() => {
				var e = Qo(), t = e.firstChild, o = t.nextSibling, s = o.nextSibling;
				return H(t, P(Q, { name: "down" }), null), H(e, P(Du, {
					label: "Explore follow-ups",
					ariaLabel: "Explore follow-ups",
					get value() {
						return r().budget?.explore;
					},
					get inheritedValue() {
						return n().inheritedBudget.explore;
					},
					get inheritedFrom() {
						return W(n().inheritedBudgetSources.explore);
					},
					allowZero: !0,
					get disabled() {
						return i();
					},
					onCommit: (e) => a(_o(r(), "explore", e))
				}), o), H(e, P(Du, {
					label: "Disk limit (MiB)",
					ariaLabel: "Disk limit MiB",
					get value() {
						return r().budget?.disk_mb;
					},
					get inheritedValue() {
						return n().inheritedBudget.disk_mb;
					},
					get inheritedFrom() {
						return W(n().inheritedBudgetSources.disk_mb);
					},
					get disabled() {
						return i();
					},
					onCommit: (e) => a(_o(r(), "disk_mb", e))
				}), s), e;
			})()
		] : (() => {
			var e = $o();
			return H(e, () => Ol() ? "Loading external settings…" : "External settings unavailable."), e;
		})())
	];
}
function ku(e) {
	let t = () => Va[e.role], n = () => e.config.roles?.[e.role], r = () => uo(e.config, e.role), i = () => io(e.inheritedAgent, n()), a = () => ao(e.inheritedAgent, n()), o = () => oo(e.inheritedAgent, n()), s = M(() => [{
		id: Ua,
		name: "Inherit (" + _u(e.inheritedAgent.provider) + ")"
	}, ...eu]);
	var c = es(), l = c.firstChild, u = l.firstChild, d = u.firstChild, f = d.nextSibling, p = u.nextSibling.firstChild, m = p.nextSibling, h = l.nextSibling.firstChild, g = h.nextSibling, _ = g.nextSibling;
	return H(d, () => t().label), H(f, () => t().summary), H(p, (() => {
		var t = L(() => !!r());
		return () => t() ? W(e.scope) + " override" : "Inherits " + e.inheritedSource;
	})()), m._$$click = () => e.onUpdate(go(e.config, e.role)), H(h, P(xu, {
		get id() {
			return "role-" + e.role + "-provider";
		},
		get label() {
			return t().label + " provider";
		},
		get disabled() {
			return e.disabled;
		},
		get value() {
			return n()?.provider ?? "__inherit__";
		},
		get displayValue() {
			return L(() => !!n()?.provider)() ? _u(n().provider) : "Inherit (" + _u(e.inheritedAgent.provider) + ")";
		},
		get items() {
			return s();
		},
		onPick: (t) => {
			if (t === "__inherit__") {
				e.onUpdate(ho(e.config, e.role, { provider: null }));
				return;
			}
			let n = gu(t);
			n && Yu(n), e.onUpdate(ho(e.config, e.role, { provider: t }));
		}
	}), null), H(g, P(Tu, {
		get id() {
			return "role-" + e.role + "-model";
		},
		get label() {
			return t().label + " model";
		},
		get providerId() {
			return i();
		},
		get configuredModel() {
			return n()?.model;
		},
		get inheritedModel() {
			return a();
		},
		inheritLabel: "Inherit",
		get disabled() {
			return e.disabled;
		},
		onChange: (t) => e.onUpdate(ho(e.config, e.role, { model: t }))
	}), null), H(_, P(Eu, {
		get id() {
			return "role-" + e.role + "-effort";
		},
		get label() {
			return t().label + " effort";
		},
		get configuredEffort() {
			return n()?.effort;
		},
		get inheritedEffort() {
			return o();
		},
		inheritLabel: "Inherit",
		get disabled() {
			return e.disabled;
		},
		onChange: (t) => e.onUpdate(ho(e.config, e.role, { effort: t }))
	}), null), I(() => ({
		e: e.role,
		t: V(r() ? "source-tag active" : "source-tag"),
		a: e.disabled || !r(),
		o: "Reset " + t().label + " override"
	}), ({ e, t, a: n, o: r }, i) => {
		e !== i?.e && z(c, "data-role", e), B(p, t, i?.t), n !== i?.a && z(m, "disabled", n), r !== i?.o && z(m, "aria-label", r);
	}), c;
}
function Au() {
	let e = () => El(), t = () => $a(e(), Z()), n = M(() => {
		let t = e();
		return t ? no(t, Z()) : null;
	}), r = M(() => {
		let t = e();
		return t ? ro(t) : null;
	}), i = () => Al() || Ol() || !t(), a = (e) => {
		Bl(Z(), { config: e });
	};
	return [
		ts(),
		P(Cu, { kind: "config" }),
		L(() => L(() => !!Ml())() ? (() => {
			var e = Ko(), t = e.firstChild, n = t.nextSibling;
			return H(t, Ml), n._$$click = () => void zl(), e;
		})() : void 0),
		L(() => L(() => !!(t() && n() && r()))() ? [(() => {
			var e = ns();
			return H(e, P(F, {
				each: Ba,
				children: (e) => {
					let t = () => r()[e], n = () => gu(t().agent.provider);
					var i = is(), a = i.firstChild, o = a.firstChild, s = o.nextSibling, c = s.firstChild, l = c.nextSibling, u = a.nextSibling, d = u.firstChild;
					return z(i, "data-effective-role", e), H(o, () => Va[e].label), H(s, () => W(t().scope), c), H(s, () => t().fromRoleOverride ? " role" : "", l), H(u, P(Lr, {
						get when() {
							return n();
						},
						children: (e) => (() => {
							var t = as();
							return I(() => e().image, (e) => {
								z(t, "src", e);
							}), t;
						})()
					}), d), H(d, () => vu(t().agent)), i;
				}
			})), e;
		})(), (() => {
			var e = rs();
			return H(e, P(F, {
				each: Ba,
				children: (e) => P(ku, {
					role: e,
					get scope() {
						return Z();
					},
					get config() {
						return t().config;
					},
					get inheritedAgent() {
						return n().inheritedRoles[e];
					},
					get inheritedSource() {
						return W(n().inheritedRoleSources[e]);
					},
					get disabled() {
						return i();
					},
					onUpdate: a
				})
			})), e;
		})()] : (() => {
			var e = $o();
			return H(e, () => Ol() ? "Loading role routing…" : "Role routing unavailable."), e;
		})())
	];
}
function ju() {
	let e = () => El(), t = () => $a(e(), Z()), n = () => t()?.instructions ?? "", [r, i] = N(null), a = () => [
		wl() ?? "",
		Z(),
		t()?.instructions_path ?? "",
		n()
	].join("\0"), o = () => {
		let e = r();
		return e && e.key === a() ? e.text : n();
	}, s = () => o() !== n(), c = () => new TextEncoder().encode(o()).length, l = () => c() > Wa, u = () => Al() || Ol() || !t();
	return [
		os(),
		P(Cu, { kind: "instructions" }),
		L(() => L(() => !!Ml())() ? (() => {
			var e = Ko(), t = e.firstChild, n = t.nextSibling;
			return H(t, Ml), n._$$click = () => void zl(), e;
		})() : void 0),
		L(() => L(() => !!t())() ? [(() => {
			var e = ss(), t = e.firstChild, r = t.nextSibling.firstChild, d = r.firstChild, f = d.nextSibling, p = r.nextSibling, m = p.firstChild, h = m.nextSibling;
			return t._$$input = (e) => {
				i({
					key: a(),
					text: e.currentTarget.value
				}), Fl("");
			}, H(r, () => c().toLocaleString(), d), H(r, () => Wa.toLocaleString(), f), H(p, (() => {
				var e = L(() => n().trim().length > 0);
				return () => e() ? (() => {
					var e = ls();
					return e._$$click = () => {
						i(null), Bl(Z(), { instructions: "" });
					}, I(() => u(), (t) => {
						z(e, "disabled", t);
					}), e;
				})() : void 0;
			})(), m), H(p, (() => {
				var e = L(() => !!s());
				return () => e() ? (() => {
					var e = us();
					return e._$$click = () => i(null), I(() => u(), (t) => {
						z(e, "disabled", t);
					}), e;
				})() : void 0;
			})(), h), h._$$click = () => {
				Bl(Z(), { instructions: o() });
			}, H(h, () => Al() ? "Saving…" : "Save instructions"), I(() => ({
				e: W(Z()) + " instructions",
				t: "Optional guidance for " + W(Z()).toLowerCase() + " runs (coding conventions, forbidden patterns, benchmark notes)…",
				a: u(),
				o: o(),
				i: V(l() ? "over-limit" : ""),
				n: u() || !s() || l(),
				s: Rr()
			}), ({ e, t: n, a: i, o: a, i: o, n: s, s: c }, l) => {
				e !== l?.e && z(t, "aria-label", e), n !== l?.t && z(t, "placeholder", n), i !== l?.a && z(t, "disabled", i), a === l?.o && c || (t.value = a ?? ""), B(r, o, l?.i), s !== l?.n && z(h, "disabled", s);
			}), e;
		})(), P(Lr, {
			get when() {
				return e()?.effective.instructions.trim();
			},
			get children() {
				var t = cs(), n = t.firstChild, r = n.nextSibling;
				return H(n, P(Q, { name: "down" }), null), H(r, () => e().effective.instructions), t;
			}
		})] : (() => {
			var e = $o();
			return H(e, () => Ol() ? "Loading instructions…" : "External instructions unavailable."), e;
		})())
	];
}
function Mu() {
	var e = ds(), t = e.firstChild, n = t.firstChild, r = n.firstChild, i = n.nextSibling, a = t.nextSibling, o = a.firstChild, s = o.nextSibling, c = s.nextSibling, l = c.nextSibling, u = l.nextSibling, d = u.nextSibling, f = d.nextSibling;
	return n._$$click = () => cu(""), H(n, P(Q, { name: "back" }), r), H(i, P(F, {
		get each() {
			return mu();
		},
		children: ([e, t]) => (() => {
			var n = fs(), r = n.firstChild, i = r.nextSibling;
			return n._$$click = () => {
				e !== "Instructions" && Z() === "loop" && Il("project"), cu(e), Fl("");
			}, H(n, P(Q, { name: t }), r), H(n, e, i), I(() => su() === e ? "page" : void 0, (e) => {
				z(n, "aria-current", e);
			}), n;
		})()
	})), H(o, su), H(a, (() => {
		var e = L(() => su() === "General");
		return () => e() ? X ? P(Ou, {}) : [
			ps(),
			(() => {
				var e = ms();
				return H(e, P(xu, {
					id: "default-provider",
					label: "Default provider",
					get value() {
						return $().provider;
					},
					get items() {
						return lu();
					},
					onPick: (e) => uu({ provider: e })
				}), null), e;
			})(),
			(() => {
				var e = hs(), t = e.firstChild.nextSibling;
				return t.addEventListener("blur", (e) => {
					e.currentTarget.value = String($().iterations);
				}), t._$$input = (e) => {
					let t = e.currentTarget;
					t.validity.valid && Number.isSafeInteger(t.valueAsNumber) && uu({ iterations: t.valueAsNumber });
				}, I(() => $().iterations, (e) => {
					t.value = e ?? "";
				}), e;
			})()
		] : void 0;
	})(), s), H(a, (() => {
		var e = L(() => !!(X && su() === "Roles"));
		return () => e() ? P(Au, {}) : void 0;
	})(), c), H(a, (() => {
		var e = L(() => !!(X && su() === "Instructions"));
		return () => e() ? P(ju, {}) : void 0;
	})(), l), H(a, (() => {
		var e = L(() => su() === "Providers");
		return () => e() ? [(() => {
			var e = gs();
			return H(e, X ? "Choose which providers appear in the quick picker. Configure default and per-role routing in General and Roles." : "Choose which providers appear in the model picker and set their preferred models. Sign in through each provider’s CLI."), e;
		})(), P(F, {
			each: eu,
			children: (e) => P(Su, { provider: e })
		})] : void 0;
	})(), u), H(a, (() => {
		var e = L(() => su() === "Appearance");
		return () => e() ? [
			_s(),
			(() => {
				var e = vs(), t = e.firstChild.nextSibling;
				return t.addEventListener("change", (e) => uu({ animate: e.currentTarget.checked })), I(() => $().animate, (e) => {
					t.checked = e;
				}), e;
			})(),
			(() => {
				var e = ys(), t = e.firstChild.nextSibling;
				return t.addEventListener("change", (e) => uu({ wrap: e.currentTarget.checked })), I(() => $().wrap, (e) => {
					t.checked = e;
				}), e;
			})()
		] : void 0;
	})(), d), H(a, (() => {
		var e = L(() => !!au());
		return () => e() ? bs() : void 0;
	})(), f), e;
}
var Nu = {
	gpt: Oa,
	claude: Sa,
	gemini: wa,
	grok: Ta,
	composer: Ca,
	kimi: Xl,
	glm: Zl,
	deepseek: Ql,
	muse: $l
}, [Pu, Fu] = N({}), Iu = /* @__PURE__ */ new Set();
function Lu(e, t) {
	return e === "opencode" ? t.slice(t.lastIndexOf("/") + 1) : t.replace(/^(codex|claudeAgent|cursor|antigravity)\//, "");
}
function Ru(e, t, n) {
	if (!t) return "Default";
	let r = zu(Lu(e, t), n);
	return e === "opencode" && t.includes("/") ? r + " · " + t.slice(0, t.lastIndexOf("/")) : r;
}
function zu(e, t) {
	return t ? t.replace(/^(opus|sonnet|haiku|fable)\b/i, "Claude $1") : /^(opus|sonnet|haiku|fable)$/.test(e) ? "Claude " + e.charAt(0).toUpperCase() + e.slice(1) : e.replace(/-\d{8}$/, "").replace(/^(claude-[a-z]+-\d+)-(\d+)/i, "$1.$2").replace(/^glm-(\d+)p(\d+)/, "glm-$1.$2").replace(/^deepseek-v(\d)(\d)/, "deepseek-V$1.$2").replace(/[-_]+/g, " ").replace(/\b[a-z]/g, (e) => e.toUpperCase()).replace(/^Gpt /, "GPT-").replace(/^Glm /, "GLM-").replace(/^Deepseek /, "DeepSeek ");
}
function Bu(e) {
	return Pu()[e]?.find((e) => e.isDefault);
}
function Vu(e) {
	let t = e.model ? Pu()[e.provider]?.find((t) => t.id === e.model) : Bu(e.provider);
	return Ru(e.provider, e.model || t?.id, t?.name);
}
var Hu = 150, Uu = 9e5, Wu = 12e4, Gu = (e) => "looper.catalog.v1." + e, Ku = /* @__PURE__ */ new Set(["codex", "t3"]);
function qu(e) {
	try {
		let t = JSON.parse(localStorage.getItem(Gu(e)) ?? "null"), n = Date.now() - t?.timestamp;
		if (Array.isArray(t?.entries) && t.entries.every((e) => typeof e?.id == "string" && (e.name == null || typeof e.name == "string") && (e.isDefault == null || typeof e.isDefault == "boolean")) && n >= 0 && n < (t.entries.length ? Uu : Wu)) return t.entries;
	} catch {
		return null;
	}
	return null;
}
async function Ju(e) {
	let t = [];
	for (let e of lu()) {
		if (!X || Ku.has(e.id)) {
			Yu(e);
			continue;
		}
		let n = qu(e.id);
		n === null ? e.id === $().provider ? t.unshift(e) : t.push(e) : Fu((t) => ({
			...t,
			[e.id]: n
		}));
	}
	for (let n of t) {
		if (await new Promise((e) => setTimeout(e, Hu)), e.aborted) return;
		$().disabled.includes(n.id) || await Yu(n);
	}
}
async function Yu(e) {
	let t = e.id;
	if (!(Pu()[t]?.length || Iu.has(t))) {
		Iu.add(t);
		try {
			let e = (X ? await X("models", { provider: t }) : await fetch("/api/models/" + t).then((e) => e.ok ? e.json() : [])).map((e) => typeof e == "string" ? { id: e } : e);
			if (Fu((n) => ({
				...n,
				[t]: e
			})), X && !Ku.has(t)) try {
				localStorage.setItem(Gu(t), JSON.stringify({
					timestamp: Date.now(),
					entries: e
				}));
			} catch {}
		} catch {
			Fu((e) => ({
				...e,
				[t]: []
			}));
		} finally {
			Iu.delete(t);
		}
	}
}
var Xu = (e) => e.toLowerCase().replace(/[^a-z0-9]/g, "");
function Zu() {
	let [e, t] = N(null), n = () => El()?.effective.agents ?? {
		orchestrator: Ga,
		experiment: Ga,
		verification: Ga
	}, r = () => X ? Ll() : null, i = () => !!(X && !r() && xo(n())), a = () => {
		if (X) {
			let e = r();
			if (e) return e;
			let t = n().experiment;
			return {
				provider: t.provider,
				model: t.model ?? ""
			};
		}
		let t = $().provider, i = e();
		return i && !$().disabled.includes(i.provider) ? i : {
			provider: t,
			model: $().models[t] ?? ""
		};
	}, [o, s] = N("codex"), [c, l] = N(""), [u, d] = N(!1), [f, p] = N(0), m = () => eu.find((e) => e.id === a().provider) ?? eu[0], h = () => i() ? "Configured roles" : Vu(a()), g = () => {
		if (X) {
			if (r()) return "One-run override · " + m().name + " · " + Vu(a());
			if (i()) {
				let e = n();
				return [
					"Configured roles",
					"Orchestrator: " + vu(e.orchestrator),
					"Experiment: " + vu(e.experiment),
					"Verification: " + vu(e.verification)
				].join(" · ");
			}
			return "Configured · " + vu(n().experiment);
		}
		return m().name + " · " + Vu(a());
	}, _ = () => X && r() ? "One-run model override, " + m().name + ", " + Vu(a()) : i() ? "Model, Configured roles" : "Model, " + m().name + ", " + Vu(a()), v = M(() => {
		if (!u()) return [];
		let e = Xu(c()), t = eu.filter((e) => e.id === o()).flatMap((t) => [{ id: "" }, ...Pu()[t.id] ?? []].map(({ id: e, name: n }) => ({
			id: e,
			name: Ru(t.id, e, n),
			image: Nu[Lu(t.id, e).split("-").at(0) ?? ""] ?? t.image
		})).filter((t) => Xu(t.name).includes(e) || Xu(t.id).includes(e))), n = c().trim();
		return n && (o() !== "t3" || /^(codex|claudeAgent|cursor|antigravity)\/[^-]/.test(n)) && (o() !== "opencode" || /^[\w.-]+\/[^/-][^/]*(?:\/[^/]+)*$/.test(n)) && /^[\w][\w.:/@+[\]-]*$/.test(n) && !t.some((t) => t.id === n || Xu(t.name) === e) && t.push({
			id: n,
			name: "Use “" + n + "”",
			image: eu.find((e) => e.id === o()).image
		}), t;
	}), y = () => Math.min(f(), v().length - 1), b = () => document.querySelector("#model-trigger"), x = () => document.getElementById("model-menu"), S = () => document.querySelector("#model-search"), ee = () => {
		let e = x();
		if (!e || e.hidden) return;
		let t = b().getBoundingClientRect(), n = window.visualViewport, r = n?.offsetTop ?? 0, i = r + (n?.height ?? document.documentElement.clientHeight), a = document.querySelector(".native.mac .mast")?.getBoundingClientRect().bottom ?? 0, o = t.top - Math.max(r, a) - 18, s = i - t.bottom - 18, c = o > s && s < 340;
		e.style.left = Math.max(10, Math.min(t.left, document.documentElement.clientWidth - e.offsetWidth - 10)) + "px", e.style.top = (c ? t.top - 7 : t.bottom + 7) + "px", e.style.transform = c ? "translateY(-100%)" : "none", e.style.height = Math.max(0, Math.min(340, c ? o : s)) + "px";
	}, C = (e) => {
		d(!1), e && b().focus({ preventScroll: !0 });
	}, w = () => {
		let e = document.getElementById("model-row-" + y());
		if (!e) return;
		let t = e.parentElement;
		e.offsetTop < t.scrollTop ? t.scrollTop = e.offsetTop : e.offsetTop + e.offsetHeight > t.scrollTop + t.clientHeight && (t.scrollTop = e.offsetTop + e.offsetHeight - t.clientHeight);
	}, te = (e) => {
		s(e.id), l(""), p(0), Yu(e), yr(() => {
			ee(), S().focus({ preventScroll: !0 }), document.getElementById("model-list").scrollTop = 0, (e.id === a().provider || $().models[e.id]) && (p(Math.max(0, v().findIndex((t) => t.id === (e.id === a().provider ? a().model : $().models[e.id])))), yr(w));
		});
	}, T = (e) => {
		X ? Rl({
			provider: o(),
			model: e.id
		}) : t({
			provider: o(),
			model: e.id
		}), C(!0);
	}, ne = (e) => {
		if (e.key === "Escape") {
			e.preventDefault(), C(!0);
			return;
		}
		if (e.key === "Enter") {
			e.preventDefault();
			let t = v().at(y());
			!e.isComposing && t && T(t);
			return;
		}
		let t = v().length - 1, n = {
			ArrowDown: y() === t ? 0 : y() + 1,
			ArrowUp: y() <= 0 ? t : y() - 1,
			Home: 0,
			End: t
		}[e.key];
		n == null || t < 0 || c() && ["Home", "End"].includes(e.key) || (e.preventDefault(), p(n), yr(w));
	};
	yr(() => {
		let e = new AbortController();
		for (let t of [window, window.visualViewport]) for (let n of ["scroll", "resize"]) t?.addEventListener(n, ee, {
			passive: !0,
			signal: e.signal
		});
		for (let t of ["pointerdown", "focusin"]) document.addEventListener(t, (e) => {
			u() && e.target instanceof Node && !x()?.contains(e.target) && !b().contains(e.target) && C(!1);
		}, { signal: e.signal });
		return () => e.abort();
	});
	var re = xs(), ie = re.firstChild, ae = ie.nextSibling, E = ae.nextSibling, oe = E.firstChild, se = oe.nextSibling, ce = E.nextSibling, le = ce.firstChild, ue = le.nextSibling, de = ue.firstChild, fe = de.firstChild, pe = de.nextSibling, me = pe.firstChild, he = me.nextSibling;
	return E._$$click = () => {
		u() ? C(!0) : (d(!0), te(m()));
	}, H(se, h), H(E, P(Q, { name: "down" }), null), H(re, (() => {
		var e = L(() => !!r());
		return () => e() ? (() => {
			var e = Ss();
			return e._$$click = () => Rl(null), e;
		})() : void 0;
	})(), ce), ce._$$keydown = (e) => {
		e.key === "Escape" && C(!0), e.key === "Tab" && !e.shiftKey && e.target === S() && (e.preventDefault(), x()?.querySelector(".sources button")?.focus());
	}, H(le, P(F, {
		get each() {
			return lu();
		},
		children: (e) => (() => {
			var t = Cs(), n = t.firstChild;
			return t._$$click = () => te(e), I(() => ({
				e: e.name,
				t: e.name,
				a: al(o() === e.id),
				o: e.image
			}), ({ e, t: r, a: i, o: a }, o) => {
				e !== o?.e && z(t, "title", e), r !== o?.t && z(t, "aria-label", r), i !== o?.a && z(t, "aria-pressed", i), a !== o?.o && z(n, "src", a);
			}), t;
		})()
	})), H(de, P(Q, { name: "search" }), fe), fe._$$keydown = ne, fe._$$input = (e) => {
		l(e.currentTarget.value), p(0), document.getElementById("model-list").scrollTop = 0;
	}, H(pe, P(F, {
		get each() {
			return v();
		},
		children: (e, t) => (() => {
			var n = ws(), i = n.firstChild, s = i.nextSibling;
			return n._$$click = () => T(e), n._$$mousedown = (e) => e.preventDefault(), n._$$mousemove = () => p(t()), H(s, () => e.name), H(n, (() => {
				var t = L(() => !(X && !r() || a().provider !== o() || e.id !== a().model));
				return () => t() ? P(Q, { name: "check" }) : void 0;
			})(), null), I(() => ({
				e: "model-row-" + t(),
				t: al((!X || !!r()) && a().provider === o() && e.id === a().model),
				a: V(y() === t() ? "active" : ""),
				o: e.id || e.name,
				i: e.image
			}), ({ e, t, a: r, o: a, i: o }, s) => {
				e !== s?.e && z(n, "id", e), t !== s?.t && z(n, "aria-selected", t), B(n, r, s?.a), a !== s?.o && z(n, "title", a), o !== s?.i && z(i, "src", o);
			}), n;
		})()
	}), me), H(pe, (() => {
		var e = L(() => !(Pu()[o()] && Pu()[o()].length && v().length));
		return () => e() ? (() => {
			var e = Ts();
			return H(e, (() => {
				var e = L(() => !Pu()[o()]);
				return () => e() ? "Loading models…" : L(() => !Pu()[o()].length)() ? o() === "t3" || o() === "opencode" ? "Enter a provider/model ID above." : "No catalog available. Enter a model ID above." : "No matching models";
			})()), e;
		})() : void 0;
	})(), he), H(ue, X ? (() => {
		var e = Es();
		return H(e.firstChild, () => r() ? "One-run override active" : "Overrides all roles for this run only"), H(e, (() => {
			var e = L(() => !!r());
			return () => e() ? (() => {
				var e = Ds();
				return e._$$click = () => {
					Rl(null), C(!0);
				}, e;
			})() : void 0;
		})(), null), e;
	})() : void 0, null), I(() => ({
		e: X ? r()?.provider ?? "" : a().provider,
		t: X ? r() && (r().model || (r().provider === "t3" ? Bu("t3")?.id : "")) || "" : a().model || (a().provider === "t3" ? Bu("t3")?.id : "") || "",
		a: al(u()),
		o: _(),
		i: g(),
		n: m().image,
		s: !u(),
		h: V(X ? "model-content with-override-bar" : "model-content"),
		r: al(u()),
		d: y() >= 0 ? "model-row-" + y() : void 0,
		l: c(),
		u: Rr()
	}), ({ e, t, a: n, o: r, i, n: a, s: o, h: s, r: c, d: l, l: u, u: d }, f) => {
		e === f?.e && d || (ie.value = e ?? ""), t === f?.t && d || (ae.value = t ?? ""), n !== f?.a && z(E, "aria-expanded", n), r !== f?.o && z(E, "aria-label", r), i !== f?.i && z(E, "title", i), a !== f?.n && z(oe, "src", a), o !== f?.s && z(ce, "hidden", o), B(ue, s, f?.h), c !== f?.r && z(fe, "aria-expanded", c), l !== f?.d && z(fe, "aria-activedescendant", l), u === f?.l && d || (fe.value = u ?? "");
	}), re;
}
var Qu = [
	{
		label: "Latency",
		icon: "timer",
		text: "Reduce p95 request latency under the same load. Keep response bodies and status codes unchanged."
	},
	{
		label: "Build time",
		icon: "blocks",
		text: "Shorten clean production builds. Keep the same build targets, checks and output."
	},
	{
		label: "Memory",
		icon: "memory",
		text: "Reduce peak memory on the largest test fixture. Keep output identical and avoid slowing down the run."
	}
], $u = /* @__PURE__ */ new Map();
function ed(e, t) {
	if (t?.trim()) return t.trim();
	let n = e.trim().split(/\s+/).slice(0, 5).join(" ").slice(0, 52);
	return n.length < e.trim().length ? n + "…" : n;
}
function td(e) {
	let t = () => ed(e.objective, e.title);
	return [(() => {
		var e = Os();
		return H(e, t), e;
	})(), L(() => L(() => t() !== e.objective)() ? (() => {
		var t = ks();
		return H(t, () => e.objective), t;
	})() : void 0)];
}
function nd(e) {
	let t = performance.now(), [n, r] = N(0);
	yr(() => {
		let e = setInterval(() => {
			r(Math.floor((performance.now() - t) / 1e3));
		}, 1e3);
		return () => clearInterval(e);
	});
	var i = As(), a = i.firstChild.firstChild, o = a.firstChild.firstChild.nextSibling.nextSibling, s = o.firstChild, c = s.nextSibling;
	return H(o, () => Math.floor(n() / 60), s), H(o, () => String(n() % 60).padStart(2, "0"), c), H(a, P(td, { get objective() {
		return e.objective;
	} }), null), i;
}
function rd() {
	let e = () => vl().find((e) => e.selected)?.path ?? G()?.project ?? "", [t, n] = N($u.get(e()) ?? ""), [r, i] = N(), [a, o] = N(!1);
	return [L(() => L(() => !!a())() ? P(nd, { get objective() {
		return t().trim();
	} }) : void 0), (() => {
		var s = js(), c = s.firstChild, l = c.nextSibling, u = l.firstChild, d = u.nextSibling, f = d.firstChild, p = f.firstChild, m = p.nextSibling, h = l.nextSibling;
		return s.addEventListener("submit", (n) => {
			if (n.preventDefault(), !t().trim() || K() || gl()) return;
			$u.delete(e());
			let r = new FormData(n.currentTarget), i = So(X ? {
				mode: "desktop",
				objective: t().trim(),
				overrideAgent: Ll() ? {
					provider: String(r.get("provider") ?? ""),
					model: String(r.get("model") ?? "")
				} : null
			} : {
				mode: "browser",
				objective: t().trim(),
				browserProvider: String(r.get("provider") ?? ""),
				browserModel: String(r.get("model") ?? ""),
				browserExperiments: $().iterations
			});
			o(!0), ql("Drafting plan", ...i).finally(() => {
				o(!1);
			});
		}), H(s, P(Ra, { get paused() {
			return a() || !$().animate || !!su();
		} }), c), u._$$keydown = (e) => {
			e.key === "Enter" && (e.metaKey || e.ctrlKey) && !e.isComposing && !K() && (e.preventDefault(), e.currentTarget.form?.requestSubmit());
		}, u._$$input = (e) => n(e.currentTarget.value), mi(() => (e) => {
			i(e);
		}, u), H(d, P(Zu, {}), f), H(f, () => K() || "Draft plan", p), H(f, P(Q, { name: "forward" }), m), H(h, (() => {
			var e = L(() => !t().trim());
			return () => e() ? P(F, {
				each: Qu,
				children: (e) => (() => {
					var t = Ns(), i = t.firstChild, a = i.nextSibling;
					return t._$$click = () => {
						n(e.text), r()?.focus();
					}, H(t, P(Q, { get name() {
						return e.icon;
					} }), i), H(t, () => e.label, a), t;
				})()
			}) : (() => {
				var e = Ms();
				return H(e, () => navigator.platform.startsWith("Mac") ? "⌘" : "Ctrl", e.firstChild), e;
			})();
		})()), I(() => ({
			e: a(),
			t: t(),
			a: !!K(),
			o: !!K() || !t().trim() || gl(),
			i: Rr()
		}), ({ e, t, a: n, o: r, i }, a) => {
			e !== a?.e && z(s, "hidden", e), t === a?.t && i || (u.value = t ?? ""), n !== a?.a && z(u, "readonly", n), r !== a?.o && z(f, "disabled", r);
		}), s;
	})()];
}
var id = new Intl.NumberFormat("en-US", {
	notation: "compact",
	maximumSignificantDigits: 4
});
function ad(e) {
	let [t, n] = N(), r = M(() => {
		let e = [J().initial?.mean, ...G().records.map((e) => e.reading?.mean)], t = e.filter((e) => e != null && Number.isFinite(e)), n = Math.min(...t), r = Math.max(...t), i = e.flatMap((t, i) => t == null ? [] : [{
			index: i,
			outcome: i === 0 ? "Baseline" : G()?.records.at(i - 1)?.outcome,
			accepted: i === 0 || G()?.records.at(i - 1)?.outcome === "improved",
			value: t,
			x: 100 * i / Math.max(1, e.length - 1),
			y: r === n ? 50 : 90 - 80 * (t - n) / (r - n)
		}]);
		return {
			low: n,
			high: r,
			points: i,
			path: i.filter((e) => e.accepted).map((e, t) => t === 0 ? "M" + e.x + " " + e.y : "H" + e.x + " V" + e.y).join(" ") + (i.some((e) => e.accepted) && e.length > 1 ? " H100" : "")
		};
	}), i = () => r().points.find((n) => n.index === (t() ?? e.focused));
	var a = Ps();
	return H(a, (() => {
		var a = L(() => !!r().points.length);
		return () => a() ? [(() => {
			var a = Fs(), o = a.firstChild, s = o.firstChild.nextSibling, c = o.nextSibling, l = c.nextSibling, u = l.firstChild;
			return a._$$pointermove = (e) => {
				let t = e.currentTarget.getBoundingClientRect(), i = 100 * (e.clientX - t.left) / t.width;
				n(r().points.reduce((e, t) => Math.abs(t.x - i) < Math.abs(e.x - i) ? t : e).index);
			}, a.addEventListener("pointerleave", () => n(void 0)), H(c, P(F, {
				get each() {
					return r().points;
				},
				children: (n) => (() => {
					var r = Ls(), i = r.firstChild, a = i.firstChild, o = a.nextSibling;
					return r._$$click = () => {
						if (n.index > 0) {
							let e = document.getElementById("iteration-" + n.index);
							e?.focus({ preventScroll: !0 }), e?.click();
						}
					}, H(i, (() => {
						var e = L(() => !!n.index);
						return () => e() ? "#" + n.index : "Baseline";
					})(), a), H(i, () => sl(n.value), o), I(() => ({
						e: n.index ? "pointer" : "crosshair",
						t: n.x + "%",
						a: n.y + "%",
						o: n.index === (t() ?? e.focused) ? 5 : 3.5,
						i: n.accepted ? "var(--accent)" : "var(--faint)",
						n: n.accepted ? "var(--accent)" : "var(--bg)"
					}), ({ e, t, a: n, o: i, i: a, n: o }, s) => {
						e !== s?.e && fi(r, "cursor", e), t !== s?.t && z(r, "cx", t), n !== s?.a && z(r, "cy", n), i !== s?.o && z(r, "r", i), a !== s?.i && z(r, "stroke", a), o !== s?.n && z(r, "fill", o);
					}), r;
				})()
			})), H(a, P(Lr, {
				get when() {
					return i();
				},
				children: (e) => (() => {
					var t = Rs(), n = t.firstChild, r = n.firstChild, i = r.nextSibling, a = i.nextSibling.nextSibling, o = a.nextSibling;
					return H(n, (() => {
						var t = L(() => !!e().index);
						return () => t() ? "#" + e().index : "Baseline";
					})(), r), H(n, () => sl(e().value), i), H(n, () => Y().method.unit, a), H(n, (() => {
						var t = L(() => e().index > 0);
						return () => t() && " · " + e().outcome;
					})(), o), I(() => ({
						e: e().x + "%",
						t: V(e().x > 50 ? "flip" : "")
					}), ({ e, t: r }, i) => {
						e !== i?.e && fi(t, "left", e), B(n, r, i?.t);
					}), t;
				})()
			}), l), H(u, () => id.format(r().high)), H(l, (() => {
				var e = L(() => r().low !== r().high);
				return () => e() ? (() => {
					var e = Mo();
					return H(e, () => id.format(r().low)), e;
				})() : void 0;
			})(), null), I(() => r().path, (e) => {
				z(s, "d", e);
			}), a;
		})(), (() => {
			var e = Is(), t = e.firstChild.nextSibling, n = t.nextSibling;
			return H(e, (() => {
				var e = L(() => !!r().points.some((e) => !e.accepted));
				return () => e() ? zs() : void 0;
			})(), t), H(e, (() => {
				var e = L(() => !!J().count);
				return () => e() ? (() => {
					var e = Bs();
					return H(e, () => J().count, null), e;
				})() : void 0;
			})(), n), e;
		})()] : (() => {
			var e = Mo();
			return H(e, () => J().status === "running" ? "Measuring baseline…" : "Waiting for baseline"), e;
		})();
	})()), a;
}
var od = [
	{
		name: "Plan",
		icon: "plan"
	},
	{
		name: "Journal",
		icon: "journal"
	},
	{
		name: "Scratchpad",
		icon: "note"
	},
	{
		name: "Diff",
		icon: "diff"
	}
];
function sd(e) {
	let t = () => e.evaluation?.checks ?? null, n = () => e.evaluation?.qualitative ?? null, r = M(() => ba(n()));
	var i = Vs(), a = i.firstChild, o = a.nextSibling;
	return H(i, (() => {
		var n = L(() => !!t()?.results.length);
		return () => n() ? (() => {
			var n = Hs(), r = n.firstChild;
			return H(n, (() => {
				var n = L(() => !e.compact);
				return () => n() ? (() => {
					var e = Us();
					return H(e, () => fa(t()), null), e;
				})() : void 0;
			})(), r), H(r, P(F, {
				get each() {
					return t().results;
				},
				children: (t) => (() => {
					var n = Ws(), r = n.firstChild.firstChild, i = r.nextSibling, a = i.nextSibling;
					return H(i, () => t.command), H(a, (() => {
						var e = L(() => !!t.passed);
						return () => e() ? "pass" : L(() => t.exit_code != null)() ? "exit " + t.exit_code : "fail";
					})()), H(n, (() => {
						var n = L(() => !!e.compact);
						return () => n() ? L(() => L(() => !(t.passed || !ya(t.output)))() ? (() => {
							var e = Ks();
							return H(e, () => ya(t.output)), e;
						})() : void 0) : P(Lr, {
							get when() {
								return t.output?.trim();
							},
							get children() {
								var e = Gs();
								return H(e, () => t.output), e;
							}
						});
					})(), null), I(() => ({
						e: V(t.passed ? "check-item passed" : "check-item failed"),
						t: V(t.passed ? "pass" : "fail")
					}), ({ e, t }, i) => {
						B(n, e, i?.e), B(r, t, i?.t);
					}), n;
				})()
			})), n;
		})() : void 0;
	})(), a), H(i, P(Lr, {
		get when() {
			return n();
		},
		children: (t) => (() => {
			var n = qs(), i = n.firstChild, a = i.nextSibling, o = a.nextSibling;
			return H(n, (() => {
				var n = L(() => !e.compact);
				return () => n() ? (() => {
					var e = Js(), n = e.firstChild.nextSibling, r = n.nextSibling;
					return H(e, () => t().satisfied ? "Satisfied" : "Unsatisfied", n), H(e, (() => {
						var e = L(() => !!t().verdict);
						return () => e() ? " · " + t().verdict : "";
					})(), r), e;
				})() : void 0;
			})(), i), H(i, () => t().summary), H(n, (() => {
				var e = L(() => !!t().criteria?.length);
				return () => e() ? (() => {
					var e = Ys();
					return H(e, P(F, {
						get each() {
							return t().criteria;
						},
						children: (e) => (() => {
							var t = Xs(), n = t.firstChild, r = n.firstChild, i = r.nextSibling, a = i.nextSibling, o = n.nextSibling;
							return H(i, () => e.criterion), H(a, () => e.met ? "met" : "unmet"), H(o, () => e.evidence), I(() => ({
								e: V(e.met ? "criterion met" : "criterion unmet"),
								t: V(e.met ? "pass" : "fail")
							}), ({ e, t: n }, i) => {
								B(t, e, i?.e), B(r, n, i?.t);
							}), t;
						})()
					})), e;
				})() : void 0;
			})(), a), H(n, (() => {
				var e = L(() => !!r().length);
				return () => e() ? (() => {
					var e = Zs();
					return H(e, P(F, {
						get each() {
							return r();
						},
						children: (e) => (() => {
							var t = Qs();
							return H(t, e), t;
						})()
					})), e;
				})() : void 0;
			})(), o), n;
		})()
	}), o), I(() => V(e.compact ? "eval-details compact" : "eval-details"), (e, t) => {
		B(i, e, t);
	}), i;
}
function cd() {
	let [e, t] = N(), n = () => G().action, r = () => J().status === "running", i = () => ta(Y().method), a = () => na(Y().method), o = M(() => ia(J())), s = M(() => _a(J(), Y().method)), c = M(() => va(J(), Y().method)), l = () => J().phase === "orchestrator" ? Y().agents.orchestrator ?? Y().agents.experiment : J().phase === "verification" && Y().agents.verification ? Y().agents.verification : Y().agents.experiment, u = () => eu.find((e) => e.id === l().provider);
	var d = $s(), f = d.firstChild, p = f.firstChild, m = p.firstChild, h = m.firstChild, g = h.nextSibling, _ = g.nextSibling, v = _.nextSibling, y = v.nextSibling, b = p.nextSibling, x = b.firstChild, S = x.nextSibling, ee = f.nextSibling, C = ee.nextSibling, w = C.firstChild, te = C.nextSibling, T = te.firstChild.nextSibling, ne = T.firstChild, re = ne.nextSibling, ie = te.nextSibling, ae = ie.nextSibling;
	return H(g, () => J().status || "Draft"), H(m, P(Lr, {
		get when() {
			return u();
		},
		children: (e) => (() => {
			var t = ec();
			return I(() => ({
				e: e().image,
				t: e().name
			}), ({ e, t: n }, r) => {
				e !== r?.e && z(t, "src", e), n !== r?.t && z(t, "alt", n);
			}), t;
		})()
	}), _), H(m, () => Vu(l()), v), H(m, (() => {
		var e = L(() => !!l().effort);
		return () => e() ? L(() => " · " + eo(l().effort)) : void 0;
	})(), y), H(y, () => G().elapsed), H(p, P(td, {
		get objective() {
			return Y().objective;
		},
		get title() {
			return Y().title;
		}
	}), null), b._$$click = () => ql(ol[n()], n()), H(b, (() => {
		var e = L(() => !!r());
		return () => e() ? tc() : void 0;
	})(), x), H(b, () => K() || ol[n()], S), H(d, (() => {
		var e = L(() => !!J().message);
		return () => e() ? (() => {
			var e = gs();
			return H(e, () => J().message), e;
		})() : void 0;
	})(), ee), H(ee, (() => {
		var t = L(() => !!a());
		return () => t() ? [(() => {
			var e = nc(), t = e.firstChild, n = t.firstChild.nextSibling.firstChild, r = n.nextSibling, i = t.nextSibling, a = i.firstChild.nextSibling, s = a.firstChild, c = s.nextSibling, l = i.nextSibling, u = l.nextSibling;
			return H(n, () => sl(J().score?.mean)), H(r, () => Y().method.unit), H(e, (() => {
				var e = L(() => G().gain !== "—");
				return () => e() ? (() => {
					var e = ac(), t = e.firstChild, n = t.nextSibling;
					return H(e, P(Q, { get name() {
						return Y().method.direction === "minimize" ? "fall" : "rise";
					} }), t), H(e, () => G().gain, n), e;
				})() : void 0;
			})(), i), H(a, () => sl(J().initial?.mean), s), H(a, () => Y().method.unit, c), H(e, (() => {
				var e = L(() => Y().method.target != null);
				return () => e() ? (() => {
					var e = oc(), t = e.firstChild.nextSibling, n = t.firstChild, r = n.nextSibling;
					return H(t, () => sl(Y().method.target), n), H(t, () => Y().method.unit, r), e;
				})() : void 0;
			})(), l), H(e, (() => {
				var e = L(() => !!ea(Y().method));
				return () => e() ? [P(Lr, {
					get when() {
						return $i(Y().method);
					},
					get children() {
						var e = sc();
						return H(e.firstChild.nextSibling, () => fa(o()?.checks)), e;
					}
				}), (() => {
					var e = cc();
					return H(e.firstChild.nextSibling, () => da(o()?.qualitative)), e;
				})()] : void 0;
			})(), u), e;
		})(), P(ad, { get focused() {
			return e();
		} })] : [(() => {
			var e = rc(), t = e.firstChild, n = t.firstChild, r = n.nextSibling, i = r.firstChild, a = t.nextSibling, o = a.firstChild.nextSibling, c = a.nextSibling, l = c.firstChild.nextSibling;
			return H(n, () => s().label), H(i, () => s().primary), H(r, (() => {
				var e = L(() => !!s().primaryUnit);
				return () => e() ? (() => {
					var e = Io();
					return H(e, () => s().primaryUnit), e;
				})() : void 0;
			})(), null), H(e, (() => {
				var e = L(() => !!s().delta);
				return () => e() ? (() => {
					var e = lc();
					return H(e, () => s().delta), e;
				})() : void 0;
			})(), a), H(o, () => s().baseline), H(e, (() => {
				var e = L(() => !!(s().secondaryLabel && s().secondaryValue));
				return () => e() ? (() => {
					var e = uc(), t = e.firstChild, n = t.nextSibling;
					return H(t, () => s().secondaryLabel), H(n, () => s().secondaryValue), e;
				})() : void 0;
			})(), c), H(l, () => s().target), I(() => V(s().isTextState ? "score score-state" : "score"), (e, t) => {
				B(r, e, t);
			}), e;
		})(), (() => {
			var e = ic();
			return H(e, (() => {
				var e = L(() => !!oa(J()));
				return () => e() ? P(sd, {
					get evaluation() {
						return o();
					},
					compact: !0
				}) : (() => {
					var e = Mo();
					return H(e, () => s().waitingMessage), e;
				})();
			})()), e;
		})()];
	})()), H(d, (() => {
		var e = L(() => !!(i() === "hybrid" && o()?.qualitative));
		return () => e() ? (() => {
			var e = dc();
			return H(e, P(sd, {
				get evaluation() {
					return { qualitative: o()?.qualitative };
				},
				compact: !0
			})), e;
		})() : void 0;
	})(), C), H(C, P(F, {
		each: od,
		children: (e) => (() => {
			var t = fs(), n = t.firstChild, r = n.nextSibling;
			return t._$$click = () => ql(e.name, e.name.toLowerCase()), H(t, P(Q, { get name() {
				return e.icon;
			} }), n), H(t, () => e.name, r), I(() => !!K(), (e) => {
				z(t, "disabled", e);
			}), t;
		})()
	}), w), w._$$click = () => {
		confirm("Archive this objective and keep its history?") && ql("Archive", "archive");
	}, H(w, P(Q, { name: "archive" })), H(T, () => J().count, ne), H(T, () => Y().budget.experiments, re), H(d, (() => {
		var e = L(() => !!(r() || J().pending));
		return () => e() ? (() => {
			var e = fc(), t = e.firstChild, n = t.nextSibling, r = n.nextSibling;
			return H(t, (() => {
				var e = L(() => !!J().pending);
				return () => e() ? "#" + (J().count + 1) : "—";
			})()), H(n, () => c().title), H(r, () => c().state), e;
		})() : void 0;
	})(), ie), H(d, P(F, {
		get each() {
			return hl();
		},
		keyed: (e) => e.id,
		get fallback() {
			return L(() => !!r())() ? null : pc();
		},
		children: (e) => (() => {
			var n = mc(), r = n.firstChild, i = r.nextSibling, o = i.nextSibling, s = o.nextSibling;
			return n._$$click = () => ql("Iteration " + e().id, "experiment", "show", String(e().id)), n.addEventListener("blur", () => t(void 0)), n.addEventListener("focus", () => {
				a() && t(e().id);
			}), H(r, () => e().id, null), H(i, () => e().hypothesis), H(o, () => e().outcome), H(s, () => ma(e(), Y().method)), I(() => ({
				e: "iteration-" + e().id,
				t: !!K(),
				a: V(e().outcome)
			}), ({ e, t, a: r }, i) => {
				e !== i?.e && z(n, "id", e), t !== i?.t && z(n, "disabled", t), B(o, r, i?.a);
			}), n;
		})()
	}), ae), I(() => ({
		e: al(r()),
		t: i(),
		a: V(J().status),
		o: V(r() ? "stop" : "primary"),
		i: !!K(),
		n: !!K() || r()
	}), ({ e, t, a: n, o: r, i, n: a }, o) => {
		e !== o?.e && z(d, "data-running", e), t !== o?.t && z(d, "data-mode", t), B(h, n, o?.a), B(b, r, o?.o), i !== o?.i && z(b, "disabled", i), a !== o?.n && z(w, "disabled", a);
	}), d;
}
var ld = (e, t) => sl(e) + " " + t + (e === 1 ? "" : "s");
function ud(e) {
	var t = hc(), n = t.firstChild;
	return H(t, P(F, {
		get each() {
			return e.values.map((e, t) => t);
		},
		children: (t) => (() => {
			var n = gc(), r = n.firstChild, i = r.nextSibling;
			return r._$$input = (n) => e.change(e.values.with(t, n.currentTarget.value)), i._$$click = () => e.change(e.values.toSpliced(t, 1)), I(() => ({
				e: e.label + " " + (t + 1),
				t: e.values.at(t) ?? "",
				a: "Remove " + e.label + " " + (t + 1),
				o: Rr()
			}), ({ e, t, a: n, o: a }, o) => {
				e !== o?.e && z(r, "aria-label", e), t === o?.t && a || (r.value = t ?? ""), n !== o?.a && z(i, "aria-label", n);
			}), n;
		})()
	}), n), n._$$click = () => e.change([...e.values, ""]), H(n, () => e.label.toLowerCase(), null), t;
}
function dd(e) {
	let [t, n] = N(e.plan), [r, i] = N(""), a = () => t().method, o = () => t().budget, s = () => bo(t()), c = () => JSON.stringify(t()) !== JSON.stringify(e.plan), l = () => J().status === "running" || !!J().pending, u = (e) => n((t) => ({
		...t,
		method: {
			...t.method,
			...e
		}
	})), d = (e, t) => n((n) => ({
		...n,
		agents: {
			...n.agents,
			[e]: t
		}
	})), f = () => q()?.digest === J().approved, p = [
		[
			"experiments",
			"Iterations",
			1
		],
		[
			"seconds",
			"Total seconds",
			1
		],
		[
			"step_seconds",
			"Seconds per command",
			1
		],
		[
			"cost_usd",
			"Cost limit (USD)",
			.01
		],
		[
			"explore",
			"Follow-ups",
			0
		],
		[
			"disk_mb",
			"Disk (MiB)",
			1
		]
	];
	var m = _c(), h = m.firstChild, g = h.firstChild, _ = g.firstChild, v = g.nextSibling.nextSibling, y = v.nextSibling, b = h.nextSibling, x = b.firstChild, S = x.firstChild, ee = S.nextSibling, C = ee.nextSibling.nextSibling, w = C.firstChild.nextSibling, te = C.nextSibling, T = te.firstChild.nextSibling, ne = te.nextSibling, re = ne.nextSibling, ie = re.firstChild.nextSibling, ae = re.nextSibling, E = ae.nextSibling, oe = E.nextSibling, se = oe.firstChild.nextSibling, ce = oe.nextSibling.nextSibling, le = ce.nextSibling.firstChild.nextSibling, ue = le.nextSibling, de = x.nextSibling.firstChild.nextSibling;
	return g._$$click = Kl, H(g, P(Q, { name: "back" }), _), H(h, (() => {
		var t = L(() => !!c());
		return () => t() ? (() => {
			var t = vc();
			return t._$$click = () => n(e.plan), I(() => !!K(), (e) => {
				z(t, "disabled", e);
			}), t;
		})() : void 0;
	})(), v), H(h, (() => {
		var e = L(() => !(l() || !c() && f()));
		return () => e() ? (() => {
			var e = yc();
			return H(e, () => K() || (c() ? "Save plan" : "Approve plan")), I(() => !!K(), (t) => {
				z(e, "disabled", t);
			}), e;
		})() : void 0;
	})(), y), H(m, (() => {
		var e = L(() => !!ul());
		return () => e() ? (() => {
			var e = bc();
			return H(e, ul), e;
		})() : void 0;
	})(), b), b.addEventListener("submit", (e) => {
		e.preventDefault();
		let n = q()?.digest;
		!n || l() || K() || (c() ? ql("Saving", "save-plan", n, JSON.stringify(t())) : f() || ql("Approving", "approve", n));
	}), S._$$input = (e) => n({
		...t(),
		title: e.currentTarget.value || void 0
	}), ee._$$input = (e) => n({
		...t(),
		objective: e.currentTarget.value
	}), H(x, P(F, {
		each: Ba,
		children: (e) => {
			let t = () => s()[e], n = Va[e].label;
			var r = xc(), i = r.firstChild, a = i.nextSibling, o = a.nextSibling, c = o.nextSibling;
			return z(r, "data-review-role", e), H(i, n), H(r, P(xu, {
				id: "plan-provider-" + e,
				label: n + " provider",
				items: eu,
				get value() {
					return t().provider;
				},
				onPick: (n) => {
					n !== t().provider && d(e, {
						provider: n,
						model: null,
						effort: null
					});
				}
			}), a), H(r, P(Tu, {
				id: "plan-model-" + e,
				label: n + " model",
				get providerId() {
					return t().provider;
				},
				get configuredModel() {
					return t().model ?? "";
				},
				inheritedModel: null,
				inheritLabel: "",
				onChange: (n) => d(e, {
					...t(),
					model: n || null
				})
			}), o), H(r, P(Eu, {
				id: "plan-effort-" + e,
				label: n + " effort",
				get configuredEffort() {
					return t().effort ?? "";
				},
				inheritedEffort: null,
				inheritLabel: "",
				onChange: (n) => d(e, {
					...t(),
					effort: n || null
				})
			}), c), r;
		}
	}), C), H(w, () => la(a())), T._$$input = (e) => u({ setup: e.currentTarget.value }), H(ne, P(ud, {
		label: "Check",
		get values() {
			return a().checks;
		},
		change: (e) => u({ checks: e })
	}), null), ie._$$input = (e) => {
		let t = e.currentTarget.value;
		u(t.trim() ? { metric: t } : {
			metric: t,
			target: null,
			min_gain: 0
		});
	}, H(x, (() => {
		var e = L(() => !!Qi(a()));
		return () => e() ? (() => {
			var e = Sc(), t = e.firstChild, n = t.nextSibling, r = n.firstChild.nextSibling, i = n.nextSibling, o = i.firstChild.nextSibling, s = i.nextSibling, c = s.firstChild.nextSibling, l = s.nextSibling, d = l.firstChild.nextSibling, f = l.nextSibling.firstChild.nextSibling;
			return H(t, P(xu, {
				id: "plan-direction",
				label: "Direction",
				items: [{
					id: "minimize",
					name: "Minimize"
				}, {
					id: "maximize",
					name: "Maximize"
				}],
				get value() {
					return a().direction;
				},
				onPick: (e) => u({ direction: e })
			}), null), r._$$input = (e) => u({ unit: e.currentTarget.value }), o._$$input = (e) => u({ target: e.currentTarget.value ? e.currentTarget.valueAsNumber : null }), c._$$input = (e) => u({ min_gain: e.currentTarget.valueAsNumber }), d._$$input = (e) => u({ samples: e.currentTarget.valueAsNumber }), f._$$input = (e) => u({ warmups: e.currentTarget.valueAsNumber }), I(() => ({
				e: a().unit,
				t: a().target ?? "",
				a: a().min_gain ?? 0,
				o: a().samples,
				i: a().warmups,
				n: Rr()
			}), ({ e, t, a: n, o: i, i: a, n: s }, l) => {
				e === l?.e && s || (r.value = e ?? ""), t === l?.t && s || (o.value = t ?? ""), n === l?.a && s || (c.value = n ?? ""), i === l?.o && s || (d.value = i ?? ""), a === l?.i && s || (f.value = a ?? "");
			}), e;
		})() : void 0;
	})(), ae), H(ae, P(ud, {
		label: "Criterion",
		get values() {
			return a().rubric?.criteria ?? [];
		},
		change: (e) => u({ rubric: e.length ? {
			...a().rubric,
			criteria: e
		} : null })
	}), null), H(x, (() => {
		var e = L(() => !!a().rubric);
		return () => e() ? (() => {
			var e = Cc(), t = e.firstChild.nextSibling;
			return t._$$input = (e) => u({ rubric: {
				criteria: a().rubric.criteria,
				instructions: e.currentTarget.value
			} }), I(() => a().rubric?.instructions ?? "", (e) => {
				t.value = e ?? "";
			}), e;
		})() : void 0;
	})(), E), H(E, P(ud, {
		label: "Path",
		get values() {
			return a().protect;
		},
		change: (e) => u({ protect: e })
	}), null), se._$$input = (e) => u({ rationale: e.currentTarget.value }), H(ce, P(F, {
		each: p,
		children: ([e, r, i]) => (() => {
			var a = wc(), s = a.firstChild;
			return H(a, r, s), s._$$input = (r) => n({
				...t(),
				budget: {
					...o(),
					[e]: r.currentTarget.value ? r.currentTarget.valueAsNumber : null
				}
			}), z(s, "aria-label", r), z(s, "min", i), z(s, "step", e === "cost_usd" ? "any" : 1), z(s, "required", e !== "cost_usd"), I(() => o()[e] ?? "", (e) => {
				s.value = e ?? "";
			}), a;
		})()
	})), le._$$input = (e) => i(e.currentTarget.value), ue._$$click = () => ql("Revising", "revise", r().trim()), H(de, () => JSON.stringify(t(), null, 2)), I(() => ({
		e: !!K() || c(),
		t: l() || !!K(),
		a: ed(t().objective),
		o: t().title ?? "",
		i: t().objective,
		n: a().setup ?? "",
		s: a().metric,
		h: a().rationale ?? "",
		r: r(),
		d: c() || !r().trim(),
		l: Rr()
	}), ({ e, t, a: n, o: r, i, n: a, s: o, h: s, r: c, d: l, l: u }, d) => {
		e !== d?.e && z(g, "disabled", e), t !== d?.t && z(x, "disabled", t), n !== d?.a && z(S, "placeholder", n), r === d?.o && u || (S.value = r ?? ""), i === d?.i && u || (ee.value = i ?? ""), a === d?.n && u || (T.value = a ?? ""), o === d?.s && u || (ie.value = o ?? ""), s === d?.h && u || (se.value = s ?? ""), c === d?.r && u || (le.value = c ?? ""), l !== d?.d && z(ue, "disabled", l);
	}), m;
}
function fd(e) {
	let t = () => e.detail.record, n = () => aa(t()), r = () => ma(t(), e.method), i = () => {
		let e = t().reason?.trim() ?? "", r = n()?.qualitative?.summary?.trim() ?? "";
		return e && e !== r ? e : "";
	};
	var a = Tc(), o = a.firstChild, s = o.nextSibling, c = s.firstChild, l = c.nextSibling, u = l.nextSibling, d = s.nextSibling, f = d.nextSibling, p = f.nextSibling, m = p.nextSibling;
	return H(o, () => t().hypothesis), H(c, () => t().outcome), H(s, (() => {
		var e = L(() => r() !== "—");
		return () => e() ? (() => {
			var e = Ec();
			return H(e, r), e;
		})() : void 0;
	})(), l), H(s, (() => {
		var e = L(() => !!(t().reading?.samples && t().reading.samples.length > 1));
		return () => e() ? (() => {
			var e = Dc();
			return H(e, () => t().reading.samples.map((e) => sl(e)).join(", "), null), e;
		})() : void 0;
	})(), u), H(a, (() => {
		var e = L(() => !!i());
		return () => e() ? (() => {
			var e = Oc();
			return H(e, i), e;
		})() : void 0;
	})(), d), H(a, (() => {
		var e = L(() => !!(n()?.checks?.results.length || n()?.qualitative));
		return () => e() ? (() => {
			var e = kc();
			return H(e, P(sd, {
				get evaluation() {
					return n();
				},
				compact: !1
			})), e;
		})() : void 0;
	})(), f), H(a, (() => {
		var t = L(() => !!(e.detail.rationale || e.detail.expected));
		return () => t() ? (() => {
			var t = Ac(), n = t.firstChild, r = n.nextSibling;
			return H(t, (() => {
				var t = L(() => !!e.detail.rationale);
				return () => t() ? [jc(), (() => {
					var t = Mc();
					return H(t, () => e.detail.rationale), t;
				})()] : void 0;
			})(), n), H(t, (() => {
				var t = L(() => !!e.detail.expected);
				return () => t() ? [Nc(), (() => {
					var t = Mc();
					return H(t, () => e.detail.expected), t;
				})()] : void 0;
			})(), r), t;
		})() : void 0;
	})(), p), H(a, (() => {
		var t = L(() => !!e.detail.report?.trim());
		return () => t() ? [Pc(), (() => {
			var t = Fc();
			return H(t, () => e.detail.report), t;
		})()] : void 0;
	})(), m), I(() => V(t().outcome), (e, t) => {
		B(c, e, t);
	}), a;
}
function pd() {
	let e = M(() => za(q()?.text ?? "")), [t, n] = N(0), [r, i] = N(/* @__PURE__ */ new Set()), [a, o] = N(!1), [s, c] = N(!1), l = () => e().at(t()), u = M(() => e().reduce((e, t) => ({
		added: e.added + t.added,
		removed: e.removed + t.removed
	}), {
		added: 0,
		removed: 0
	})), d = () => J().best === q()?.apply, f = () => ca(J(), q()?.apply), p = M(() => ia(J())), m = () => (!Qi(Y().method) || ea(Y().method)) && !!(p()?.checks?.results.length || p()?.qualitative);
	var h = Ic(), g = h.firstChild, _ = g.firstChild, v = _.nextSibling, y = v.firstChild, b = g.nextSibling, x = b.nextSibling, S = x.nextSibling, ee = S.firstChild, C = ee.firstChild, w = C.firstChild, te = w.nextSibling, T = te.nextSibling, ne = T.nextSibling, re = C.nextSibling;
	return _._$$click = Kl, H(_, P(Q, { name: "back" })), H(y, () => ed(Y().objective, Y().title)), H(v, (() => {
		var e = L(() => !!d());
		return () => e() ? (() => {
			var e = Lc();
			return H(e, () => ga(J(), Y().method, G()?.gain)), e;
		})() : Rc();
	})(), null), H(g, (() => {
		var e = L(() => !(q()?.applied || J().applied_revision === q()?.apply));
		return () => e() ? L(() => L(() => !!d())() ? L(() => L(() => !!f())() ? L(() => L(() => !s())() ? (() => {
			var e = Vc();
			return e._$$click = () => c(!0), I(() => !!K(), (t) => {
				z(e, "disabled", t);
			}), e;
		})() : (() => {
			var e = Hc();
			return e._$$click = () => c(!1), I(() => !!K(), (t) => {
				z(e, "disabled", t);
			}), e;
		})()) : void 0) : (() => {
			var e = Bc();
			return e._$$click = () => {
				o(!1), n(0), i(/* @__PURE__ */ new Set()), c(!1), ql("Review changes", "diff");
			}, I(() => !!K(), (t) => {
				z(e, "disabled", t);
			}), e;
		})()) : zc();
	})(), null), H(h, (() => {
		var t = L(() => !!(s() && !q()?.applied && f()));
		return () => t() ? (() => {
			var t = Uc(), n = t.firstChild, i = n.firstChild.nextSibling, a = i.nextSibling.nextSibling, o = a.nextSibling.nextSibling, s = n.nextSibling;
			return H(n, () => ld(e().length, "file"), i), H(a, () => G()?.project), H(n, (() => {
				var t = L(() => e().length > 1 && r().size < e().length);
				return () => t() ? [
					" ",
					"· ",
					L(() => e().length - r().size),
					" unviewed"
				] : void 0;
			})(), o), s._$$click = () => {
				let e = q()?.apply;
				e && ql("Apply", "apply", "--expected", e);
			}, H(s, () => K() || "Confirm apply"), I(() => !!K(), (e) => {
				z(s, "disabled", e);
			}), t;
		})() : void 0;
	})(), b), H(h, (() => {
		var e = L(() => !!ul());
		return () => e() ? (() => {
			var e = bc();
			return H(e, ul), e;
		})() : void 0;
	})(), x), H(h, (() => {
		var e = L(() => !!(d() && m()));
		return () => e() ? (() => {
			var e = Wc(), t = e.firstChild, n = t.nextSibling;
			return H(t, P(Q, { name: "down" }), null), H(n, P(sd, {
				get evaluation() {
					return p();
				},
				compact: !1
			})), e;
		})() : void 0;
	})(), S), H(S, (() => {
		var i = L(() => e().length > 1);
		return () => i() ? (() => {
			var i = Gc(), a = i.firstChild, o = a.firstChild, s = o.firstChild, c = o.nextSibling, l = c.nextSibling, d = a.nextSibling, f = d.firstChild, p = f.nextSibling;
			return H(o, () => ld(e().length, "file"), s), H(c, () => u().added, null), H(l, () => u().removed, null), H(d, () => r().size, f), H(d, () => e().length, p), H(i, P(F, {
				get each() {
					return e();
				},
				children: (e, i) => (() => {
					var a = Kc(), o = a.firstChild;
					return a._$$click = () => {
						n(i()), document.querySelector(".patch-scroll")?.scrollTo(0, 0);
					}, H(a, P(Q, { get name() {
						return r().has(i()) ? "check" : "file";
					} }), o), H(o, () => e.path), I(() => ({
						e: al(i() === t()),
						t: e.path
					}), ({ e, t }, n) => {
						e !== n?.e && z(a, "aria-current", e), t !== n?.t && z(a, "title", t);
					}), a;
				})()
			}), null), i;
		})() : void 0;
	})(), ee), H(w, () => l().path), H(te, () => l().added, null), H(T, () => l().removed, null), ne._$$click = () => o(!a()), H(C, (() => {
		var n = L(() => e().length > 1);
		return () => n() ? (() => {
			var e = qc(), n = e.firstChild;
			return n.addEventListener("change", (e) => {
				let n = new Set(r());
				e.currentTarget.checked ? n.add(t()) : n.delete(t()), i(n);
			}), I(() => r().has(t()), (e) => {
				n.checked = e;
			}), e;
		})() : void 0;
	})(), null), H(re, (() => {
		var e = L(() => !a() && l().rows.length < 5e3);
		return () => e() ? (() => {
			var e = Jc();
			return H(e, P(F, {
				get each() {
					return l().rows;
				},
				children: (e) => (() => {
					var t = Yc(), n = t.firstChild, r = n.nextSibling, i = r.nextSibling;
					return H(n, () => e.before), H(r, () => e.after), H(i, () => e.line), I(() => V(e.kind), (e, n) => {
						B(t, e, n);
					}), t;
				})()
			})), e;
		})() : (() => {
			var e = Fc();
			return H(e, () => l().section), e;
		})();
	})()), I(() => ({
		e: q()?.apply?.toString(),
		t: l().path,
		a: al(a())
	}), ({ e, t, a: n }, r) => {
		e !== r?.e && z(y, "title", e), t !== r?.t && z(w, "title", t), n !== r?.a && z(ne, "aria-pressed", n);
	}), h;
}
function md() {
	var e = Xc(), t = e.firstChild;
	return e.addEventListener("cancel", Kl), mi(() => (e) => {
		yr(() => e.showModal());
	}, e), H(e, (() => {
		var e = L(() => !q()?.apply);
		return () => e() ? [
			" ",
			(() => {
				var e = Zc(), t = e.firstChild, n = t.nextSibling;
				return H(t, () => q()?.title), n._$$click = Kl, e;
			})(),
			P(Lr, {
				get when() {
					return q()?.experiment;
				},
				get fallback() {
					var e = Fc();
					return H(e, () => q()?.text), e;
				},
				children: (e) => P(fd, {
					get detail() {
						return e();
					},
					get method() {
						return Y().method;
					}
				})
			}),
			P(Lr, {
				get when() {
					return ul();
				},
				get children() {
					var e = bc();
					return H(e, ul), e;
				}
			})
		] : P(pd, {});
	})(), t), I(() => ({
		e: V(q()?.apply ? "review-window" : ""),
		t: q()?.title
	}), ({ e: t, t: n }, r) => {
		B(e, t, r?.e), n !== r?.t && z(e, "aria-label", n);
	}), e;
}
var hd = /* @__PURE__ */ new Set([
	"Tab",
	"ArrowDown",
	"ArrowUp",
	"ArrowLeft",
	"ArrowRight",
	"Home",
	"End",
	"PageUp",
	"PageDown",
	"Escape"
]);
function gd() {
	let e = document.querySelector(".mast"), t = { inset: -1 }, n = new ResizeObserver(() => {
		let n = e.querySelector(".mast-actions"), r = n ? Math.ceil(innerWidth - n.getBoundingClientRect().left) : 0;
		r !== t.inset && (t.inset = r, X?.("set_header_inset", { inset: r }));
	});
	return n.observe(e.querySelector("b")), n;
}
function _d() {
	return yr(() => {
		let e = new AbortController(), t = {
			capture: !0,
			signal: e.signal
		}, n = document.documentElement;
		X && (n.classList.add("native"), n.classList.toggle("mac", navigator.platform.startsWith("Mac")), document.addEventListener("keydown", (e) => {
			(e.metaKey || e.ctrlKey) && !su() && e.key.toLowerCase() === "o" && (e.preventDefault(), Hl());
		}, t)), document.addEventListener("pointerdown", () => n.classList.add("pointer-focus"), t), document.addEventListener("keydown", (e) => {
			e.key === "," && (e.metaKey || e.ctrlKey) && !q() && !gl() ? (e.preventDefault(), document.querySelector(".settings-button")?.focus(), hu("General")) : e.key === "Escape" && su() && !document.querySelector(".setting-options") && cu(""), (hd.has(e.key) || e.target instanceof Element && e.target.matches("[role=\"combobox\"]")) && n.classList.remove("pointer-focus");
		}, t);
		let r = X && n.classList.contains("mac") ? gd() : null;
		Wl().finally(() => {
			e.signal.aborted || Ju(e.signal);
		});
		let i = setInterval(() => {
			document.hidden || K() || gl() || G() === null || Wl();
		}, 2e3);
		return () => {
			clearInterval(i), r?.disconnect(), e.abort(), n.classList.remove("pointer-focus");
		};
	}), [
		(() => {
			var e = Qc(), t = e.firstChild, n = t.firstChild, r = t.nextSibling, i = r.firstChild;
			return H(t, P(Da, {}), n), H(r, (() => {
				var e = L(() => !su());
				return () => e() ? X ? L(() => L(() => !!(G() || fl()))() ? [(() => {
					var e = el();
					return e._$$click = () => {
						uu({ sidebar: !bl() });
					}, H(e, P(Q, { name: "sidebar" })), I(() => al(bl()), (t) => {
						z(e, "aria-expanded", t);
					}), e;
				})(), (() => {
					var e = tl(), t = e.firstChild, n = t.nextSibling;
					return H(e, P(Q, { name: "folder" }), t), H(e, P(xu, {
						id: "repo-menu",
						label: "Switch repository",
						get value() {
							return vl().find((e) => e.selected)?.path ?? "";
						},
						get displayValue() {
							return G()?.project || "Open repository";
						},
						get disabled() {
							return gl() || !!K();
						},
						get items() {
							return [...Sl().map((e) => ({
								id: e.path,
								name: Cl(e.path) ?? e.path,
								description: e.objective ? [e.status, e.gain && e.gain !== "—" ? e.gain : ""].filter(Boolean).join(" · ") : void 0
							})), {
								id: "",
								name: "Open repository…"
							}];
						},
						onPick: (e) => {
							e && vl().some((t) => t.selected && t.path === e) || Hl(e);
						}
					}), n), e;
				})()] : void 0) : (() => {
					var e = nl(), t = e.firstChild, n = t.nextSibling;
					return H(e, P(Q, { name: "folder" }), t), H(t, () => G()?.project), H(n, (() => {
						var e = L(() => !!fl());
						return () => e() ? "Offline" : G() ? "Local" : "Connecting";
					})()), I(() => V(fl() ? "connection offline" : "connection"), (e, t) => {
						B(n, e, t);
					}), e;
				})() : void 0;
			})(), i), i._$$click = () => {
				su() ? cu("") : hu("General");
			}, H(i, P(Q, { name: "settings" })), I(() => ({
				e: X && navigator.platform.startsWith("Mac") ? "false" : "deep",
				t: al(!!su()),
				a: gl()
			}), ({ e: t, t: n, a: r }, a) => {
				t !== a?.e && z(e, "data-tauri-drag-region", t), n !== a?.t && z(i, "aria-pressed", n), r !== a?.a && z(i, "disabled", r);
			}), e;
		})(),
		L(() => L(() => !!su())() ? P(Mu, {}) : void 0),
		(() => {
			var e = $c(), t = e.firstChild, n = t.firstChild, r = n.nextSibling;
			return H(e, (() => {
				var e = L(() => !!(X && vl().length > 0));
				return () => e() ? P(Vl, {}) : void 0;
			})(), t), H(t, (() => {
				var e = L(() => !(q() || !fl() && !ul()));
				return () => e() ? (() => {
					var e = bc();
					return H(e, () => fl() || ul()), e;
				})() : void 0;
			})(), n), H(t, (() => {
				var e = L(() => !!G());
				return () => e() ? P(F, {
					get each() {
						return L(() => !!q()?.plan)() ? [q().plan] : [];
					},
					get fallback() {
						return [L(() => L(() => !!Y())() ? P(cd, {}) : P(rd, {})), L(() => L(() => !!q())() ? P(md, {}) : void 0)];
					},
					children: (e) => P(dd, { plan: e })
				}) : P(Lr, {
					get when() {
						return X && G() === null;
					},
					get fallback() {
						return il();
					},
					get children() {
						var e = rl(), t = e.firstChild, n = t.nextSibling, r = n.firstChild, i = r.nextSibling;
						return H(e, P(Ra, { get paused() {
							return !$().animate || !!su();
						} }), t), n._$$click = () => Hl(), H(n, P(Q, { name: "folder" }), r), H(i, () => navigator.platform.startsWith("Mac") ? "⌘ O" : "Ctrl O"), I(() => gl(), (e) => {
							z(n, "disabled", e);
						}), e;
					}
				});
			})(), r), I(() => ({
				e: !!su(),
				t: V($().wrap ? "workspace" : "workspace nowrap")
			}), ({ e: t, t: n }, r) => {
				t !== r?.e && z(e, "hidden", t), B(e, n, r?.t);
			}), e;
		})()
	];
}
Zr(_d, document.querySelector("main")), $r([
	"click",
	"mousedown",
	"mousemove",
	"keydown",
	"input",
	"pointermove"
]);
