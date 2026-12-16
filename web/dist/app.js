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
var ee;
function S(e) {
	try {
		e();
	} catch (e) {
		ee ||= [e], M();
	}
}
function C(e) {
	let t = ee;
	if (ee = void 0, t && !e) throw t[0];
}
function w(e, t = !1, n) {
	let r = e.R;
	if (r & 64) return;
	t && (n || e.T === null || e.T.me === null && e.T.Le === null || w(e, !1, !0), e.R = r | 64, e.X && (qt(e), (e.m & 1 && e.T?.Re != null || r & 2048 || ft.length) && M()));
	let i = n ? e.T.me : e.pe;
	for (n ? e.T.me = null : e.pe = null; i;) i.l &= -33, kt(i, A), Rt(i), i.Me = i, w(i, !0), i = i.Ge;
	if (n || (e.be = 0), t && !n && !(r & 32) && e._parent !== null && !(e._parent.R & 64)) {
		let t = e.Me, n = e.Ge;
		t === null ? e._parent.pe = n : t.Ge = n, n !== null && (n.Me = t), e.Me = null;
	}
	if (E(e, n), t && e.ze) {
		let t = e.ze;
		e.ze = void 0, S(t);
	}
}
function T(e, t) {
	let n = e.pe;
	t.Me = null, t.Ge = n, n !== null && (n.Me = t), e.pe = t;
}
function E(e, t) {
	let n = t ? e.T.Le : e.ke;
	if (n) {
		if (t ? e.T.Le = null : e.ke = null, Array.isArray(n)) for (let e = n.length - 1; e >= 0; e--) S(n[e]);
		else S(n);
	}
}
function te(e, t) {
	for (; e.l & 4 && e._parent;) e = e._parent;
	if (e.id != null) return ie(e.id, t ? e.be++ : e.be);
	throw Error();
}
function ne(e) {
	return te(e, !0);
}
function re(e, t, n) {
	return e?.id ?? (t ? n?.id : n?.id == null ? void 0 : ne(n));
}
function ie(e, t) {
	let n = t.toString(36), r = n.length - 1;
	return e + (r ? String.fromCharCode(64 + r) : "") + n;
}
function D() {
	return F;
}
function ae(e, t = F) {
	return t && (t.ke ? Array.isArray(t.ke) ? t.ke.push(e) : t.ke = [t.ke, e] : t.ke = e), e;
}
function oe(e = !0) {
	w(this, e), ee && !N.Y && C();
}
function se(e) {
	let t = F, n = e?.transparent ?? !1, r = {
		id: re(e, n, t),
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
		dispose: oe
	};
	return t && T(t, r), r;
}
function ce(e, t) {
	let n = se(t);
	return er(n, e, oe.bind(n, !0));
}
// node_modules/@solidjs/signals/dist/prod/core/scheduler.js
var le = null, ue = null, de = null, fe = null, pe = null, me = null, he = null, ge = null, _e = null, ve = null, ye = null, be = null, xe = null, Se = null, Ce = null, we = null, Te = null, Ee = null, De = null, Oe = null, ke = void 0, Ae = [];
function je(e, t = null) {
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
	return e || Ae.push(n), n;
}
var Me = null, O = null, Ne = null;
function Pe(e, t) {
	if (N.Y && !t || O !== null) return Le(e);
	Ne === null ? Ne = Ie(e) : Re(Ie(e), Ne), M();
}
function k(e) {
	return e.T.Re = Ie(e.T.Re);
}
function Fe(e) {
	return e = Ie(e), Ae.indexOf(e) === -1 ? null : e;
}
function Ie(e) {
	for (; e.eo !== null;) e = e.eo;
	return e;
}
function Le(e) {
	let t = e && Fe(e), n = O;
	n === null ? (e === null || t) && (O = t || je(!1)) : t && Re(t, n), N.Y || M();
}
function Re(e, t) {
	e = Ie(e), t = Ie(t), e === t || e.P || t.P || (e.eo = t, t.tt += e.tt, t.nt ||= e.nt, dt(t.ln, e.ln), dt(t.rn[0], e.rn[0]), dt(t.rn[1], e.rn[1]), dt(t.fn, e.fn), e.I !== null && dt(t.I ??= [], e.I), Ae.splice(Ae.indexOf(e), 1));
}
function ze(e) {
	return e.tt !== 0 || Ve(e.ln, e) || !!pe?.(e);
}
var Be = null;
function Ve(e, t, n) {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (!(!(i.m & 1) || i.R & 64 || i.l & 8192 || i.T.Re !== null && k(i) !== t || n && !n(i, t))) {
			if (i.i === 1) {
				if (He(i, Be ?? t)) return !0;
			} else for (let e = i.o; e !== null; e = e.t) {
				let n = e.u;
				if ((n.i === 1 && n.m & 1 || n.R & 2048 || n.l & 16384 && n.m === 1) && (e.Ne === n.de || n.T?.U != null) && !(n.R & 64) && He(n, Be ?? t)) return !0;
			}
		}
	}
	return !1;
}
function He(e, t) {
	return !ve?.(e) && !(e.R & 32 && Ue(e, t));
}
function Ue(e, t) {
	for (; e?.R & 32;) e = e._parent;
	return e?.l & 256 && e.T?.Re != null && k(e) === Ie(t);
}
var We = [];
function Ge(e) {
	We.push(e);
}
var Ke = [];
function qe(e) {
	kt(e, A), e.R &= -4, Ke.push(e);
}
function Je(e, t) {
	e.l |= 256, Ye(e, t);
}
function Ye(e, t) {
	let n = I(e);
	n.Re !== t && (n.Re = t, t.ln.push(e));
}
function Xe(e, t) {
	for (let n = e.pe; n !== null; n = n.Ge) n.T?.Re?.P || (n.X !== void 0 && (n.l & 256 || Je(n, t), n.l |= p), Xe(n, t));
}
var A = {
	et: Array(2e3).fill(void 0),
	p: !1,
	Fe: 0,
	Et: 0
}, j = 0, Ze = !1, Qe = !1, $e = !1, et = 0, tt = 0, nt = 0;
function M() {
	Qe ? ot() : Ze || (Ze = !0, !et && !N.Y && queueMicrotask(Ct));
}
var rt = Symbol.for("solid-js/root-error-hook"), it = "[REACTIVITY_HALTED]";
function at(e) {
	if (Qe) return;
	Qe = !0, C(!0);
	let t = it, n = e !== void 0 && globalThis.reportError;
	n || e === void 0 ? console.error(t) : console.error(t, e), n && n(e);
}
function ot() {
	$e || ($e = !0, console.error(it));
}
var st = class e {
	rn = [[], []];
	Y = !1;
	flush() {
		if (!this.Y) {
			this.Y = !0, Hn(), Me = null, Ne = null;
			try {
				Ut(), Mt(A, e._e), this.settle(), j++, Ze = A.Et >= A.Fe || ft.length !== 0, this.run(1), this.run(2);
			} finally {
				this.Y = !1, Ne = null;
			}
		}
	}
	settle() {
		de?.() && Mt(A, e._e);
		let t = O;
		O = null, ue?.(t);
		let n = t !== null && !t.P ? Ie(t) : null;
		if (n !== null) {
			let e = ft.length;
			for (let t = 0; t < e; t++) {
				let e = ft[t];
				if (!(e.l & 2304) && (e.T === null || e.T.Re === null || !e.T.Re.P)) {
					if (e.ue === _ && e.m & 4 && e.i !== 1) continue;
					if (e.ue !== _ && !(e.m & 5) && e.T?.me == null && e.T?.Le == null && !e.T?.Te && Zn(e, e.le, e.ue)) {
						e.ue = _, e.l &= -129;
						continue;
					}
					Je(e, n);
				}
				e.l & 128 && Xe(e, n);
			}
			ft.length = 0, xe?.(n), Ke.splice(0);
		} else {
			St();
			for (let e = 0; e < We.length; e++) {
				let t = We[e];
				t.T?.U == null && !t.Ae && Lt(t);
			}
		}
		We.length &&= 0;
		let r = this.rn;
		this.rn = [[], []];
		for (let e = Ae.length - 1; e >= 0; e--) {
			let t = Ae[e];
			ze(t) || (O && Ie(O) === t && (O = null), Ae.splice(e, 1), fe?.(t), lt(t), e = Ae.length);
		}
		Se?.();
		let i = n && Fe(n);
		Ce?.(i);
		let a = i !== null;
		for (let e = 0; e < 2; e++) a && dt(i.rn[e], r[e]), this.rn[e] = a || this.rn[e].length ? [].concat(a ? [] : r[e], this.rn[e]) : r[e];
		if (Ke.length !== 0) {
			let e = Ke.splice(0).sort((e, t) => e.he - t.he);
			for (let t = 0; t < e.length; t++) e[t].R & 64 || mn(e[t]);
		}
		ye?.();
	}
	run(e) {
		let t = this.rn[e - 1];
		t.length && (this.rn[e - 1] = [], wt(t, e));
	}
	enqueue(e, t, n = Me) {
		e && (n?.P ? n : this).rn[e - 1].push(t), M();
	}
	notify(e, t, n, r) {
		return ge?.(e, n & t, r) ? !0 : t & 1 ? (n & 1 && Me === null && Le(null), !0) : !1;
	}
};
function ct(e) {
	let t;
	for (let n = 0; n < e.fn.length; n++) {
		let r = e.fn[n], a = r.T?.U?.source;
		if (!(r.R & 64 || r.m & 2 && (r.i || !(r.l & 8388608)) && a !== r && (a?.m ?? 2) & 2) && r.R & 2048) {
			t = 1, e.P || (r.R &= ~i), r.Ae = !1;
			for (let e = r.pe; e !== null; e = e.Ge) e.i && (e.Ae = !1);
			me?.(r), Tt(r);
		}
	}
	return e.fn.length = 0, t;
}
function lt(e) {
	let t = ct(e);
	for (let t = 0; t < e.ln.length; t++) {
		let n = e.ln[t];
		n.T.Re !== null && k(n) === e && (n.T.Re = null, xt(n));
	}
	t ? N.rn[1].push(() => ut(e)) : ut(e);
}
function ut(e) {
	for (let t = 0; t < 2; t++) dt(N.rn[t], e.rn[t]), e.rn[t] = [];
}
function dt(e, t) {
	for (let n = 0; n < t.length; n++) e.push(t[n]);
}
var ft = [];
function pt(e, t) {
	t.fn.push(e), e.R |= i;
}
function mt(e) {
	ft.push(e), N.Y || Ln();
}
var ht = 0;
function gt() {
	ht++;
}
function _t(e) {
	e.we = ht;
	let t = !!(e.l & 512) && e.T?.De !== void 0;
	for (let n = e.o; n !== null; n = n.t) {
		let r = n.u;
		r.R & 4 && n.Ne === r.de && (n !== r._ || !e.X) && (r.R |= a), t && r.l & 8 ? r.R |= 256 : (Tt(r), r.R & 8388608 && jt(r._parent, 1));
	}
}
function vt(e) {
	e.Ae = !0, N.enqueue(e.i, e.W ??= st.q.bind(null, e));
}
function yt(e) {
	return e.ue !== _ && (e.le = e.ue, e.ue = _);
}
function bt(e) {
	return !(e.m & 4) && !!e.T?.Ee && !e.T.Ve && (e.ue = _, !0);
}
function xt(e) {
	if (!e.X) {
		e.l &= -385, yt(e);
		return;
	}
	let t = !!(e.m & 1) && (e.ue === _ || bt(e)), n = e.l & h;
	if (!t && e.T && (e.T.Te = null), e.l = t ? e.l & -1048833 | m : e.l & -3147137, n) {
		let t = e.ue;
		e.ue = _, e.ie = j + 1, dn(e, 2, t);
	} else yt(e) && (e.m &= -5, e.T != null && (e.T.Ve = !1, e.T.je = _), e.i && e.i !== 3 && vt(e));
	e.Ie = !1, e.R &= ~r, e.T?.U ?? Lt(e), e.m & 1 || (e.m &= -5), t || e.T == null || e.T.me === null && e.T.Le === null || st.Ce(e, !1, !0);
}
function St() {
	for (let e = 0; e < ft.length; e++) {
		let t = ft[e];
		t.l & 2304 || xt(t);
	}
	ft.length = 0;
}
var N = new st();
function Ct(e) {
	if (tt > 0) return e ? e() : void 0;
	if (e) {
		et++;
		try {
			return e();
		} finally {
			try {
				Ct();
			} finally {
				et--;
			}
		}
	}
	if (!N.Y && !Qe) {
		for (; Ze;) N.flush();
		C();
	}
}
function wt(e, t) {
	for (let n = 0; n < e.length; n++) e[n](t);
}
// node_modules/@solidjs/signals/dist/prod/core/heap.js
function Tt(e) {
	A.Fe > e.he && (A.Fe = e.he), Dt(e, A);
}
function Et(e, t) {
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
function Dt(e, t) {
	let n = e.R;
	n & 12 || (n & 1 ? e.R = n & -4 | 10 : (e.R = n | 8, t.p && jt(e)), n & 16 || Et(e, t));
}
function Ot(e, t) {
	let n = e.R;
	n & 28 || (e.R = n | 16, Et(e, t));
}
function kt(e, t) {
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
function At(e) {
	if (!e.p) {
		e.p = !0;
		for (let t = 0; t <= e.Et; t++) for (let n = e.et[t]; n !== void 0; n = n.ve) n.R & 8 && jt(n);
	}
}
function jt(e, t = 2) {
	let n = e.R;
	if (!((n & 3) >= t)) {
		e.R = n & -4 | t;
		for (let t = e.o; t !== null; t = t.t) jt(t.u, 1);
	}
}
function Mt(e, t) {
	for (e.p = !1, e.Fe = 0; e.Fe <= e.Et; e.Fe++) {
		let n = e.et[e.Fe];
		for (; n !== void 0;) n.R & 8 ? t(n) : Nt(n, e), n = e.et[e.Fe];
	}
	e.Et = 0;
}
function Nt(e, t) {
	kt(e, t);
	let n = e.he;
	for (let t = e.C; t; t = t.G) {
		let e = t.S;
		e.X && e.he >= n && (n = e.he + 1);
	}
	if (e.he !== n) {
		e.he = n, Pt(e, n);
		for (let n = e.o; n !== null; n = n.t) n.u !== e._parent && Ot(n.u, t);
	}
}
function Pt(e, t) {
	for (let n = e.pe; n; n = n.Ge) if (n.Qe) Pt(n, t);
	else if (n.he <= t) {
		let e = n.R & 24;
		kt(n, A), n.he = t + 1, e && (e & 8 ? Dt : Ot)(n, A), Pt(n, t + 1);
	}
}
// node_modules/@solidjs/signals/dist/prod/core/graph.js
var Ft;
function It(e) {
	let t = e.S, n = e.G, r = e.t, i = e.en;
	return r === null ? t.Ze = i : r.en = i, i === null ? (t.o = r, r === null && (t.l & 4096 ? Ft(t) : t.T?.Ye && S(t.T.Ye), t.X && t.l & 32 && !(t.R & 32) && !(t.m & 1) && (zt ? zt.push(t) : Vt(t)))) : i.t = r, n;
}
function Lt(e) {
	let t = e._, n = t === null ? e.C : t.G;
	if (n !== null) {
		do
			n = It(n);
		while (n !== null);
		t === null ? e.C = null : t.G = null;
	}
}
function Rt(e) {
	e.C && (e._ = null, Lt(e));
}
var zt = null, Bt = (e) => zt = e;
function Vt(e) {
	kt(e, A), Rt(e), w(e, !0);
}
var Ht = new b();
function Ut() {
	if (Ht.size !== 0) {
		for (let e of Ht) !e.o && e.l & 32 && !(e.m & 1) && !(e.R & 96) && Vt(e);
		Ht.clear();
	}
}
function Wt(e, t) {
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
	n === null ? t.C = o : n.G = o, a === null ? e.o = o : a.t = o, gt();
}
// node_modules/@solidjs/signals/dist/prod/core/async.js
function Gt(e, t) {
	return !e.T?.se?.has(t) && ((I(e).se ??= new b()).add(t), !0);
}
function Kt(e, t) {
	let n = e.T?.se;
	return n?.delete(t) ? (n.size || (e.T.se = void 0), !0) : !1;
}
function qt(e) {
	e.T !== null && (e.T.Ee = null);
}
function Jt(e) {
	e.T !== null && (e.T.se = void 0);
}
function Yt(e, t) {
	for (let n = e.C; n; n = n.G) {
		let e = n.S;
		if (!(e.R & 64) && (e === t ? e.m & 1 : e.T?.se?.has(t))) return !0;
	}
	return !1;
}
function Xt(e, t) {
	I(e).fe = !0, t.source && Gt(e, t.source), e.m & 2 || Zt(e, t.source, t);
}
function Zt(t, n, r) {
	if (!n) {
		t.T !== null && (t.T.U = null);
		return;
	}
	let i = r instanceof e && r.source === n ? r : t.T?.U;
	I(t).U = i instanceof e && i.source === n ? i : new e(n);
}
function Qt(e, t) {
	for (let n = e.o; n !== null; n = n.t) t(n.u, n);
}
function $t(e, t) {
	let n = new b(), r = (e) => {
		let i = n.has(e);
		t(e, i) !== !1 && !i && (n.add(e), Qt(e, r));
	};
	Qt(e, r);
}
function en(e) {
	e.X && e.l & 32 && !e.o && !(e.R & 32) && !(e.m & 1) && (e.R & 8 ? e.R |= d : Vt(e));
}
function tn(e) {
	let t;
	if ($t(e, (e, n) => {
		!n && !e.o && e.l & 32 && (t ??= []).push(e);
	}), t) for (let e of t) en(e);
}
function nn(e, n, r) {
	return !(e.l & 256 || r && e.R & 16384 && N.Y && !e.rr) || Me ? !1 : (Jt(e), e.T && (e.T.fe = !1), (e.m &= 6) & 2 || Zt(e), e.ue = n instanceof t ? n : new t(e, n), e.l |= 128 | h, an(e), M(), !0);
}
function rn(e, t) {
	let n = !1;
	$t(e, (e, r) => {
		!r && e.T?.U === t && (Tt(e), n = !0);
	}), n && M();
}
function an(e, t = e) {
	Kt(e, t);
	let n = !1, r;
	if ($t(e, (i, a) => {
		if (a || t !== e && Yt(i, t) || !Kt(i, t)) return !1;
		i.ie = j;
		let o = i.T?.se?.values().next().value, s = i.m & 2;
		o ? s || Zt(i, o) : (i.m &= -2, s || Zt(i), i.l & 256 && !(t.m & 1) && Le(k(i)), i.T?.fe && (Tt(i), n = !0), i.T !== null && (i.T.fe = !1), !i.o && i.l & 32 && (r ??= []).push(i), Ee?.(i, e));
	}), r) for (let e of r) en(e);
	n && M();
}
function on(e) {
	return typeof e == "object" && !!e && typeof e.then == "function";
}
function sn(e) {
	let t = e.T?.Se;
	t != null && (e.T.Se = null, t());
}
function cn(t, n, r, i) {
	let a = !1, o = !1;
	if (typeof n == "object" && n && jn(() => {
		a = n[Symbol.asyncIterator], o = !a && on(n);
	}), !o && !a) return t.T !== null && (t.T.Ee = null), t.Ie = !1, n;
	I(t).Ee = n, t.T.ce = nt || 0x7fffffff, t.T.se = void 0;
	let s, c = (r) => {
		if (t.T?.Ee !== n) return;
		let a = r instanceof e;
		a && t.Ie ? (qt(t), Xt(t, r), t.ie = j) : ((a || !nn(t, r)) && (dn(t, a ? 1 : 2, r), a || w(t, !1, !0)), a && an(t), t.ie = j, a || tn(t), i?.(r, a));
	}, l = (e, i) => {
		if (t.T?.Ee !== n || t.R & 2) return;
		let a = Te && ft.some((e) => e.ue !== _), o = t.m & 4;
		if (un(t), r) {
			if (!r(e, o, c)) return;
		} else Qn(t, () => e);
		t.ue === _ && (t.Ie = !1, Lt(t)), an(t), M(), (i || !a) && Ct(), i?.();
	}, u = () => t.l & 32 && !t.o && !(t.m & 1) ? (Vt(t), !0) : !1, d = (e, r) => {
		let i = e[Symbol.asyncIterator](), a = !1, o = !1, d = !r, f = () => {
			if (!o) {
				o = !0;
				try {
					let e = i.return?.();
					on(e) && e.then(void 0, () => {});
				} catch {}
			}
		};
		ae(f, r), I(t).Se = f;
		let p = () => {
			try {
				u() || m();
			} catch (e) {
				c(e);
			}
		}, m = () => {
			let e, r, f = !1, h = !1, g = !0, _ = i.next();
			if ((on(_) ? _ : { then: (e) => void e(_) }).then((r) => {
				if (g && d) e = r, f = !0, r.done && (o = !0);
				else if (t.T?.Ee !== n) return;
				else r.done ? (o = !0, a ? (M(), Ct()) : l(void 0), u()) : (a = !0, l(r.value, p));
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
		if (typeof e == "object" && e && jn(() => {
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
			throw new e(F);
		}
		t.Ie = !1;
	}
	return s;
}
function ln(e, t = !1) {
	e.T?.se && Jt(e), e.T?.fe && (e.T.fe = !1), e.m = t ? 0 : e.m & 4, e.T?.U && Zt(e);
	let n = Tn(e);
	n && n.call(e);
}
function un(e, t = !1) {
	let n = e.T?.se;
	n && (n.delete(e), n.size) ? (e.T.fe = !1, t && (e.m = 1), Zt(e, n.values().next().value)) : ln(e, t);
}
function dn(n, r, i) {
	r === 2 && !(i instanceof t) && !(i instanceof e) && (i = new t(n, i));
	let a = r === 1 && i instanceof e && i.source;
	a ? (n.m & 2 && (n.T.Te = n.T.U), Gt(n, a)) : Jt(n), n.m = r | (r === 2 ? n.m & 12 ? 8 : 0 : r === 1 && n.m & 8 ? 4 : n.m & 4), a ? Zt(n, a, i) : I(n).U = i;
	let o = Tn(n);
	o ? o.call(n) : fn(n, r, i);
}
function fn(t, n, r) {
	let i = n === 1 && r instanceof e && r.source;
	Qt(t, (e, a) => {
		e.ie = j, e.l & 16384 || n === 1 && a.Ne !== e.de ? (n !== 1 && Kt(e, t) && an(e, t), Tt(e), M()) : i && e.T?.se?.has(i) ? Me === null && (e.l & 2304) == 256 && N.Y && !_e?.(e, i.ie === j) && Le(k(e)) : (i || n !== 1 && (e.T?.U !== r || e.T?.se)) && (mt(e), n !== 1 || (e.l & 2304) != 256 || e.i || Le(k(e)), dn(e, n, r), e.rr?.st(n, r));
	});
}
st._e = (e) => {
	e.i === 3 ? (kt(e, A), e.Ae = !0, N.enqueue(2, e.Z)) : e.R & 32 && !(e.R & 65536) ? qe(e) : mn(e);
}, st.Ce = w;
var P = !1, F = null, pn;
function mn(t, n = !1) {
	gt();
	let r = t.i, f, p = Me, m = le && (pn = n && (p || pn)), g = t.l & h;
	if (!n) {
		if (kt(t, A), t.T !== null && (t.T.Ee = null, sn(t)), t.l & 256) {
			let e = k(t);
			e.P || t.l & 524288 || (t.l & 8421376 ? e !== O && !(t.m & 4 || t.l & 1048576) && (t.ue !== _ && _t(t), t.ue = _, t.l &= -257) : Pe(e, _e?.(t, t.m & 4)));
		}
		if (r === 3 || t.l & 128) {
			let e = zt;
			Bt(f = []), w(t), Bt(e);
		} else (t.pe !== null || t.ke !== null) && xn(t);
		t.l & 2097152 && (t.ue = _, t.l ^= h);
	}
	let v = t.m & 4, y = t.m & 2 && t.T?.U, b = !!(t.m & 1) && t.T?.se, x = t.T?.se?.has(t), ee = !1, S = !!(t.R & 8192) && !(t.T !== null && !t.T.Ve && (t.m & 1 || t.ue !== _ && !t.T.Ht && !(t.R & 1024))), C = F;
	F = t, t._ = null, t.de++;
	let T = t.R & d;
	t.R = 4 | t.R & (32 | o), t.ie = j;
	let E = t.ue === _ ? t.le : t.ue, te = t.he, ne = !1, re = !1, ie = P;
	P = !0;
	try {
		if (t.l & 64) E = t.X(E), t.T !== null && (t.T.Ee = null), t.Ie = !1;
		else {
			let e = t.T?.Ee, n = t.X(E), r = typeof n == "object" && !!n, i = t.T?.Ee !== e;
			E = i || !r ? n : cn(t, n), !i && !r && (t.T !== null && (t.T.Ee = null), t.Ie = !1);
		}
		t.m === 0 && t.T === null || ln(t, n);
	} catch (n) {
		let r = n instanceof e;
		if (r && t.Ie) Xt(t, n);
		else if ((r || !(ee = nn(t, n, !0))) && (r && (I(t).fe = !0), dn(t, r ? 1 : 2, n), r && x && !t.T?.Ee && an(t)), (r || ee) && b) for (let e of b) e !== t && (e.R & 64 || !(t.T?.se?.has(e) && (e.m & 1 || Yt(t, e)))) && an(t, e);
	} finally {
		if (P = ie, ne = (t.R & a) !== 0, re = !!(t.R & (m ? p || r || !(t.m & 1) ? 128 | s : 0 : 128)), t.R = t.R & (96 | i | s | c | l | u) | (n ? t.R & 256 : 0), F = C, f) for (let e of f) en(e);
		t.T !== null && (t.T.Ve = S && !!(t.m & 1));
	}
	if (t.R & 64) {
		Rt(t), qt(t);
		return;
	}
	let D = !!t.T?.U || ee;
	if (!D) {
		let e = t.ue === _, i = e ? t.le : t.ue, a = O ?? Ne, o = e && v && !r || !!t.T?.Te || !!(y && a) || !!g || !Zn(t, i, E);
		if (r && o && !(t.R & 262144 && !t.Ae && Object.is(t.ge, E)) && e && (t.Ae = !t.T?.U, n || N.enqueue(r, t.W ??= st.q.bind(null, t), null)), !D) {
			if (o) (n ? !(a !== null && (re || bn(C)?.R & 128)) : r && t.ue === _) ? t.le = E : (t.ue = E, y && (t.T.Te = y), n && (Je(t, a), t.m |= 4, _e?.(t, !m && O))), t.o !== null && _t(t);
			else if (t.he != te) for (let e = t.o; e !== null; e = e.t) Ot(e.u, A);
		}
		if (!o && !t.T?.U && (y && rn(t, y), b)) for (let e of b) e !== t && an(t, e);
		x && !(t.m & 5) && an(t);
	}
	if (n && re && t.m & 1) {
		let e = O ?? Ne;
		e && !e.P && (r && _e?.(t) === 2 || Je(t, e));
	}
	t.T?.U || t.ue !== _ || r && t.Ae || (n || r === 3 ? Lt(t) : Ge(t)), (t.ue !== _ || t.T !== null && (t.T.me !== null || t.T.Le !== null) || t.m & 5 && (!n || t.m & 1)) && (t.l |= 128, mt(t)), ne && (Tt(t), M()), T && en(t);
}
function hn(e) {
	if (!(e.R & 68)) {
		if (e.R & 1) for (let t = e.C; t; t = t.G) {
			let n = t.S;
			if (n.X && hn(n), e.R & 2) break;
		}
		(e.R & 2 || e.m & 1 && e.T?.U && e.ie < j && !e.T?.Ee) && mn(e), e.R &= 376 | r | i | s | c | l | u;
	}
}
function gn(e, t) {
	let n = t?.transparent ?? !1, r = typeof t == "object" && !!t && "loadingValue" in t, i = {
		id: re(t, n, F),
		l: (n ? 4 : 0) | !!t?.ownedWrite | (!F || t?.lazy ? 32 : 0) | (t?.sync ? 64 : 0) | (t?.ae ? 2 : 0) | (t?.xe ?? 0),
		ye: t?.equals ?? kn,
		ke: null,
		A: F?.A ?? v,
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
		_parent: F,
		Ge: null,
		Me: null,
		pe: null,
		R: t?.lazy ? 512 : 0,
		m: r ? 0 : 4,
		ie: j,
		ue: _,
		we: -1,
		Ie: r,
		T: null
	};
	return t?.unobserved && (I(i).Ye = t.unobserved), Dn(i, t), i;
}
function I(e) {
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
function _n(e, t) {
	e.R |= 128, (t.m & 4 || e.i !== 1) && Pe(k(t), !e.i && e.m & 4 || _e?.(e));
}
function vn(e, t) {
	let n = we && e.l & 32768, r = le && Me !== null;
	if (!(n && Oe(e, t)) && !((!r || e.m & 4 && t.m & 1) && !n && (!(e.l & 1 << 23) || t.l & 1024))) {
		let i = k(t);
		if (r && Me.over && Ie(Me.over) === i && !n) return !1;
		if (!(!r && i === O && !n || yn(e, i))) return pt(e, i), (r || n) && he(e, t), !0;
	}
	return _n(e, t), !1;
}
function yn(e, t) {
	return (e.m & 4 || e.l & 1048576) && e.l & 256 && k(e) === t;
}
function bn(e) {
	return e !== null && e.Qe ? e.Ke : e;
}
function xn(e) {
	x(e);
	let t = I(e);
	t.Le = e.ke, t.me = e.pe, e.ke = null, e.pe = null, e.be = 0;
}
function Sn(e, t, n, r, i) {
	let a = i?.transparent ?? !1, o = {
		id: re(i, a, F),
		l: r << 23 | (a ? 4 : 0) | !!i?.ownedWrite | (i?.sync ? 64 : 0) | (i?.xe ?? 0),
		ye: !1,
		ke: null,
		A: F?.A ?? v,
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
		_parent: F,
		Ge: null,
		Me: null,
		pe: null,
		R: 512,
		m: 4,
		ie: j,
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
	return i?.unobserved && (I(o).Ye = i.unobserved), Dn(o, En), o;
}
var Cn = null;
function wn(e) {
	Cn = e;
}
function Tn(e) {
	return e.i ? Cn : null;
}
var En = { lazy: !0 };
function Dn(e, t) {
	e.We = e;
	let n = F?.Qe ? F.Ke : F;
	F && T(F, e), n && (e.he = n.he + 1), ke?.(e), !t?.lazy && mn(e, !0);
}
function On(e, t) {
	let n = {
		ye: t?.equals ?? kn,
		l: +!!t?.ownedWrite | (t?.ae ? 2 : 0),
		le: e,
		o: null,
		Ze: null,
		ie: j,
		ue: _,
		we: -1,
		T: null
	};
	return t?.unobserved && (I(n).Ye = t.unobserved), n;
}
function kn(e, t) {
	return e === t;
}
var An = null;
function jn(e, t) {
	let n = P;
	P = !1;
	try {
		return e();
	} finally {
		P = n;
	}
}
var Mn = 0;
function Nn(e) {
	let t = Mn;
	Mn = F;
	try {
		jn(e);
	} finally {
		Mn = t;
	}
}
function Pn(e, t) {
	if (e.R & 512) e.R &= -513, mn(e, !0);
	else if (e.R & 64 && e.l & 32) {
		let t = e._parent;
		if (t !== null) {
			if (t.R & 64) {
				e.l &= -33;
				return;
			}
			e.R & 32 || T(t, e);
		}
		mn(e, !0);
	}
}
function Fn(e, t) {
	return !t || e.ue === _ || t.l & 16;
}
var In = !1;
function Ln() {
	In = !0;
}
function Rn(e) {
	return N.Y || e.ue === _ || e.l & 4194304 ? _ : e.l & 256 ? e.T.Be === j ? e.T.je : _ : e.le;
}
function zn(e) {
	let t = e.T;
	t.Be !== j && (t.je = e.ue, t.Be = j, In = !0);
}
var Bn = [];
function Vn(e) {
	return e.R |= a, !0;
}
function Hn() {
	if (In = !1, Bn.length !== 0) {
		for (let e of Bn) e.l &= ~g;
		Bn.length = 0;
	}
}
function Un(e, t) {
	e.he >= A.Fe || e.R & 1 ? (jt(t), At(A), hn(e)) : t.l & 65536 && hn(e);
	let n = e.he;
	e._parent === t ? e.R |= f : n >= t.he && Pt(t, t.he = n + 1);
}
function Wn() {
	return F.R & i;
}
function Gn(e) {
	let t = F;
	if (t?.Qe && (t = t.Ke), An !== null) return An(e, t);
	if (typeof e.X == "function" && Pn(e), !e.X && e.T?.De === void 0 && (!In || e.ue === _) && !(e.l & 2048)) return t && (P && Wt(e, t), e.l & 256 && !(t.l & 16) && vn(t, e)) || !t || e.ue === _ || t.l & 16 || e.ue === e.le && Object.is(e.ue, e.le) ? e.le : (Jn(t), e.ue);
	let n = !1, r;
	if (t && (P && (r = Wt(e, t), e.X && Un(e, t)), e.l & 256 && !(e.l & 2048) && !(t.l & 16) && (e.m & 4 ? _n(t, e) : n = vn(t, e))), e.m & 1 && !n) {
		if (t) {
			if (!(t.l & 16 || Mn !== 0 && !P) || e.m & 4) throw !P && e !== t && Wt(e, t), e.T?.U;
		} else if (e.m & 4) throw e.T?.U;
	}
	if (e.X && e.m & 2) {
		if (r && e.ie < j && !(e.R & 32)) return mn(e), Gn(e);
		throw !n && e.l & 2097152 && qn(e, t), e.T?.U;
	}
	(n || !t) && Kn(e);
	let i = qn(e, n ? null : t);
	return !t && typeof e.X == "function" && e.l & 32 && !(e.m & 1) && !e.o && (Ht.add(e), M()), i;
}
function Kn(e) {
	if (e.T?.Te) throw e.T.Te;
}
function qn(t, n) {
	if (t.ue !== _ && t.m & 4 && (!n || n.l & 16)) {
		if (Mn !== 0) {
			let e = bn(F);
			if (e && t.l & 256 && yn(e, k(t))) return t.ue;
		}
		throw new e(null);
	}
	let r = n && In ? Rn(t) : _;
	if (r !== _) return Vn(n), r;
	if (Fn(t, n)) return t.le;
	if (Jn(n, t), t.l & 2097152) throw t.ue;
	return t.ue;
}
function Jn(e, t) {
	t?.m & 4 || (e.R |= s);
}
function Yn(e) {
	N.Y || e.l & 4194304 || (e.l |= g, Bn.push(e));
}
var Xn = null;
function Zn(t, n, r) {
	if (t.ye === kn) return n === r;
	try {
		return t.ye && t.ye(n, r);
	} catch (n) {
		if (!(n instanceof e)) return dn(t, 2, n), !0;
	}
}
function Qn(e, t) {
	Xn !== null && Xn(e);
	let n = e.ue === _ ? e.le : e.ue;
	if (typeof t == "function" && (t = t(n)), e.l & 256 && Le(k(e)), !(e.m & 4 || e.T?.Te || !Zn(e, n, t))) return t;
	let r = e.ue !== _;
	return r ? e.l & 256 && !N.Y && zn(e) : mt(e), e.ue = t, F !== null && Yn(e), e.X !== void 0 && (e.ie = j), r && e.we === ht || (_t(e), M()), t;
}
function $n(e, t) {
	let n = e.l & 256 && !(e.R & 1024) && k(e) !== O;
	if (n && typeof t == "function") {
		let n = t(e.le);
		t = () => n;
	}
	return e.m & 2 && (e.T.Te = e.T.U, dn(e, 0)), t = Qn(e, t), e.l &= ~h, n ? (e.R = e.R & -2 | 2, Dt(e, A), M()) : e.ue !== _ && (e.R |= r), t;
}
function er(e, t, n) {
	let r = F, i = P;
	F = e, P = !1;
	try {
		return n === void 0 ? t() : t(n);
	} finally {
		F = r, P = i;
	}
}
function tr(e, t = !0) {
	try {
		return e();
	} finally {}
}
// node_modules/@solidjs/signals/dist/prod/core/identities.js
var nr = null;
// node_modules/@solidjs/signals/dist/prod/core/effect.js
function rr(e, t, n, r) {
	let i = Sn(e, t, n, r?.user ? 2 : 1, r);
	mn(i, !0), r?.defer ? yt(i) : i.ue === _ && (i.T?.Re?.P || i.i === 2 || r?.schedule ? N.enqueue(i.i, or.bind(null, i), i.T?.Re) : or(i, 0));
}
function ir() {
	let e = this.m, t = this.T?.U;
	if (e & 2) {
		if (N.notify(this, 1, 0), this.i === 2) {
			this.m & 2 && vt(this);
			return;
		}
		ar(this, n(t));
	} else this.i === 2 ? e & 1 && this.Ae && !t?.source?.T?.Ve && (I(this).fe = !(this.Ae = !1)) : this.i === 1 && N.notify(this, 3, e, t);
}
function ar(e, t, n) {
	if (!N.notify(e, 2, 2)) throw at(t), t;
}
function or(e, r) {
	if (!e.Ae || e.R & 64 || r && be?.(e) || r && De?.(e)) return;
	if (e.m & 2 && e.i === 2) {
		let t = n(e.T?.U);
		e.ge = e.le, e.Ae = !1;
		try {
			e.Je ? e.Je(t, () => {
				let t = e.ze;
				e.ze = void 0, t?.();
			}) : console.error(t);
		} catch (t) {
			ar(e, t);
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
		I(e).U = new t(e, n), e.m |= 2, ar(e, n);
	} finally {
		e.ge = e.le, e.Ae = !1, i && Lt(e);
	}
}
st.q = or;
function sr(e, t) {
	let n = !1, r, i = () => {
		if (!a.Ae || a.R & 64 || be?.(a)) return;
		let e = ht;
		n = !1;
		try {
			a.Ae = !1, mn(a);
		} finally {}
		for (let t = a.C; t !== null; t = t.G) {
			let o = t.S;
			if (o.ue !== _ && !(o.l & 2048) && (o.ue !== o.le || !Object.is(o.ue, o.le))) {
				if (o.l & 256) n || (n = !0, k(o).rn[1].push(r ||= () => {
					n && (a.Ae = !0, i());
				}));
				else if (o.we <= e || o.X) {
					Tt(a), M();
					break;
				}
			}
		}
	}, a = gn(() => {
		let t = a.ze;
		a.ze = void 0, t?.();
		let n = tr(e);
		a.ze = typeof n == "function" ? n : void 0;
	}, {
		...t,
		lazy: !0
	});
	a.ze = void 0, a.l = a.l & -33 | 16, a.Ae = !0, a.i = 3, a.Z = i, Tt(a), M();
}
wn(ir);
// node_modules/@solidjs/signals/dist/prod/store/types.js
var cr = Symbol(0), lr = Symbol(0);
// node_modules/@solidjs/signals/dist/prod/signals.js
function ur(e) {
	let t = Gn.bind(null, e);
	return t[y] = e, t;
}
function dr(e, t) {
	if (typeof e == "function") {
		let n = gn(e, t);
		return n.l &= -33, [ur(n), $n.bind(null, n)];
	}
	let n = On(e, t);
	return nr !== null && nr(n), [ur(n), Qn.bind(null, n)];
}
function fr(e, t) {
	return ur(gn(e, t));
}
function pr(e, t, n) {
	rr(e, t, void 0, n);
}
function mr(e) {
	let t = D();
	t && !(t.l & 16) ? sr(() => jn(e), void 0) : N.enqueue(2, function t() {
		if (A.Et >= A.Fe) return N.enqueue(2, t);
		e();
	});
}
// node_modules/@solidjs/signals/dist/prod/map.js
function hr(e, t, n) {
	let r = typeof n?.keyed == "function" ? n.keyed : void 0, i = t.length > 1, a = t, o = {
		H: se(),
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
	}, s = gn(Sr.bind(o), void 0);
	return s.l &= -33, ur(s);
}
var gr = { ownedWrite: !0 };
function _r(e, t, n, r) {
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
	return vr(e, t, n, r, o, s, c);
}
function vr(e, t, n, r, i, a, o) {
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
function yr(e, t, n, r, i, a, o, s, c) {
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
function br(e, t, n, r, i, a, o, s, c) {
	let l = e.ln, u = e.ct, d = e.lt, f = e.it, p = n - f, m, h;
	if (p > 0) for (l.length = n, u && (u.length = n), d && (d.length = n), m = f - 1, h = n - 1; m > i; m--, h--) l[h] = l[m], u && (u[h] = u[m]), d && (d[h] = d[m]);
	else if (p < 0) {
		for (m = i + 1, h = a + 1; m < f; m++, h++) l[h] = l[m], u && (u[h] = u[m]), d && (d[h] = d[m]);
		l.length = n, u && (u.length = n), d && (d.length = n);
	}
	for (h = r; h <= a; h++) l[h] = o[h - r], u && xr(u[h] = s[h - r], t[h]), d && Qn(d[h] = c[h - r], h);
	for (h = a + 1; h < n; h++) u && xr(u[h], t[h]), d && p !== 0 && Qn(d[h], h);
}
var xr = (e, t) => e.le === t && e.ue === _ || Qn(e, t);
function Sr() {
	this.H.Ke = D();
	let e = this.st() || [];
	e[cr];
	let t = e.length;
	return er(this.H, Cr.bind(this, e, t)), this.ht;
}
function Cr(e, t) {
	let n = e.slice(0), r, i, a, o, s, c = this.ct ? this.ut ? () => (o[a] = On(n[i], gr), this.ft(ur(o[a]), i)) : () => (o[a] = On(n[i], gr), s && (s[a] = On(i, gr)), this.ft(ur(o[a]), s ? ur(s[a]) : void 0)) : this.lt ? () => {
		let e = n[i];
		return s[a] = On(i, gr), this.ft(e, ur(s[a]));
	} : () => {
		let e = n[i];
		return this.ft(e);
	};
	if (t === 0) this.it !== 0 && (this.H.dispose(!1), this.ln = [], this.ot = [], this.ht = [], this.it = 0, this.ct &&= [], this.lt &&= []), this.L && !this.ht.length && (this.ln[0]?.dispose(), this.ht[0] = er(this.ln[0] = se(), this.L));
	else if (this.it === 0) {
		let e = Array(t), l = Array(t);
		o = this.ct && Array(t), s = this.lt && Array(t);
		try {
			for (i = 0; i < t; i++) a = i, e[i] = er(l[i] = se(), c);
		} catch (e) {
			for (r = 0; r <= i; r++) l[r]?.dispose();
			throw e;
		}
		this.ln[0] && this.ln[0].dispose(), this.ht = e, this.ln = l, o && (this.ct = o), s && (this.lt = s), this.ot = n, this.it = t;
	} else {
		let e, l, u, d, f, p, m, h, g;
		for (e = 0, l = Math.min(this.it, t); e < l && (this.ot[e] === n[e] || this.ct && wr(this.Xe, this.ot[e], n[e])); e++) this.ct && xr(this.ct[e], n[e]);
		for (l = this.it - 1, u = t - 1; l >= e && u >= e && (this.ot[l] === n[u] || this.ct && wr(this.Xe, this.ot[l], n[u])); l--, u--);
		if (e === t && this.it === t) {
			this.ot = n;
			return;
		}
		if (t <= this.it && l - e > 64 && this.ct === void 0 && this.lt === void 0) {
			let r = e + (u - e >> 1), i = n[r], a = Math.min(l, r + 32), o = Math.max(e, r - 32);
			for (; o <= a && this.ot[o] !== i;) o++;
			if (o <= a && _r(this, n, t, e)) return;
		}
		let _ = t - this.it, v = u - e + 1, y = Array(t), b = Array(v);
		o = this.ct ? Array(v) : void 0, s = this.lt ? Array(v) : void 0;
		let x = _ < 0 ? yr(this, n, e, l, u, y, b, o, s) : null;
		if (x !== null) x.length !== 0 && (h = x);
		else {
			for (p = /* @__PURE__ */ new Map(), m = Array(v), i = u; i >= e; i--) d = n[i], f = this.Xe ? this.Xe(d) : d, r = p.get(f), m[i - e] = r === void 0 ? -1 : r, p.set(f, i);
			for (r = e; r <= l; r++) d = this.ot[r], f = this.Xe ? this.Xe(d) : d, i = p.get(f), i !== void 0 && i !== -1 ? (y[i] = this.ht[r], b[i - e] = this.ln[r], o && (o[i - e] = this.ct[r]), s && (s[i - e] = this.lt[r]), i = m[i - e], p.set(f, i)) : (h ??= []).push(this.ln[r]);
			try {
				for (i = e; i <= u; i++) b[i - e] === void 0 && ((g ??= []).push(b[i - e] = se()), a = i - e, y[i] = er(b[i - e], c));
			} catch (e) {
				if (g) for (r = 0; r < g.length; r++) g[r].dispose();
				throw e;
			}
		}
		for (r = 0; r < e; r++) y[r] = this.ht[r];
		for (i = u + 1; i < t; i++) y[i] = this.ht[i - _];
		if (br(this, n, t, e, l, u, b, o, s), this.ht = y, this.it = t, this.ot = n, h) for (r = 0; r < h.length; r++) h[r].dispose();
	}
}
function wr(e, t, n) {
	return !e || e(t) === e(n);
}
// node_modules/@solidjs/signals/dist/prod/flatten.js
function Tr(e, t) {
	if (typeof e == "function" && !e.length) {
		if (t?.doNotUnwrap) return e;
		do
			e = e();
		while (typeof e == "function" && !e.length);
	}
	if (!t?.skipNonRendered || e != null && e !== !0 && e !== !1 && e !== "") {
		if (Array.isArray(e)) {
			let n = [];
			return Er(e, n, t) ? () => {
				let e = [];
				return Er(n, e, {
					...t,
					doNotUnwrap: !1
				}), e;
			} : n;
		}
		return e;
	}
}
function Er(t, n = [], r) {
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
		Array.isArray(e) ? a = Er(e, n, r) || a : r?.skipNonRendered && (e == null || e === !0 || e === !1 || e === "") || n.push(e);
	} catch (t) {
		if (!(t instanceof e)) throw t;
		i = t;
	}
	if (i) throw i;
	return a;
}
// node_modules/solid-js/dist/solid.js
var Dr = !1, Or = {
	hydrating: !1,
	registry: void 0,
	done: !1
}, kr = (...e) => fr(...e), L = dr, Ar = ce, jr = pr;
function R(e, t, n, r) {
	return jn(() => e(t || {}));
}
var Mr = (e) => {
	throw `Stale read from <${e}>.`;
};
function z(e) {
	let t = "fallback" in e ? {
		keyed: e.keyed,
		fallback: () => e.fallback
	} : { keyed: e.keyed };
	return hr(() => e.each, e.children, t);
}
function Nr(e) {
	let t = e.keyed, n = fr(() => e.when, void 0), r = t ? n : fr(n, {
		equals: (e, t) => !e == !t,
		sync: !0
	});
	return fr(() => {
		let i = r();
		if (i) {
			let a = e.children;
			return typeof a == "function" && a.length > 0 ? jn(t ? () => a(i) : () => a(() => (r() || Mr("Show"), n())), Dr) : a;
		}
		return e.fallback;
	}, { sync: !0 });
}
// node_modules/solid-js/dist/internal.js
var Pr = Wn, Fr = Or, Ir = /*#__PURE__*/ Symbol("slot"), Lr = /*#__PURE__*/ Symbol("index"), Rr = {
	transparent: !0,
	sync: !0
}, zr = { sync: !0 };
function B(e, t, n) {
	jr(e, t, n ? {
		sync: !0,
		...n,
		transparent: !n.scope
	} : Rr);
}
function V(e) {
	return D() ? kr(() => e(), zr) : e;
}
function Br(e, t, n, r) {
	let i = n.length, a = t.length, o = i, s = 0, c = 0, l, u, d, f;
	for (; s < a && t[s] === n[c];) s++, c++;
	if (s === a && c === o) return;
	let p = e.moveBefore && e.isConnected, m = r || e, h = (t, n) => {
		p && t.isConnected ? e.moveBefore(t, n) : e.insertBefore(t, n), (r || t[Ir]) && (t[Ir] = m);
	};
	if (!a) {
		for (let e of n) h(e, r);
		return;
	}
	let g = (t) => t && t.parentNode === e && (!(t = t[Ir]) || t === m), _ = (t) => {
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
			if (!l) for (l = 1, d = c; d < o;) n[d][Lr] = d++;
			if ((d = f[Lr]) >= 0 && n[d] === f) {
				if (c < d && d < o) {
					let i = s, l = 1;
					for (; ++i < a && i < o && t[i] === n[d + l];) l++;
					if (l > d - c) for (; c < d;) h(n[c++], f);
					else {
						let t = n[c++];
						s++, p ? h(t, f) : e.replaceChild(t, f), (r || t[Ir]) && (t[Ir] = m);
					}
				} else s++;
			} else f.remove(), s++;
		}
	}
}
var Vr = "_$$", Hr = "_$SOLID_EVENT_OWNER", Ur = Object.prototype.hasOwnProperty, Wr = {}, Gr = /* @__PURE__ */ new Set(), Kr = /* @__PURE__ */ new Map();
function qr(e, t, n, r = {}) {
	let i;
	Xr(t);
	try {
		Ar((a) => {
			i = a, r.onError && (D()[rt] = r.onError);
			let o = e();
			t === document ? B(() => Tr(o), () => {}) : W(t, () => o, t.firstChild ? null : void 0, n, {
				...r.insertOptions,
				schedule: !0
			});
		}, { id: r.renderId }), Ct();
	} catch (e) {
		throw i && i(), Zr(t), e;
	}
	return () => {
		i(), Zr(t), t.textContent = "";
	};
}
function Jr(e, t, n) {
	let r = document.createElement("template");
	r.innerHTML = e;
	let i = r.content.firstChild;
	return n === 2 ? i.firstChild : i;
}
function H(e, t) {
	let n;
	return (r) => (n ||= Jr(e, r, t), t === 1 ? document.importNode(n, !0) : n.cloneNode(!0));
}
function Yr(e) {
	for (let t of e) Gr.has(t) || (Gr.add(t), Kr.forEach((e, n) => ti(t, n, e)));
}
function Xr(e) {
	Qr(e, e);
}
function Zr(e) {
	$r(e, e);
}
function Qr(e, t = e) {
	if (!e || !t) return;
	let n = Kr.get(e);
	n || Kr.set(e, n = {
		owners: /* @__PURE__ */ new Map(),
		handlers: /* @__PURE__ */ new Map()
	}), n.owners.set(t, (n.owners.get(t) || 0) + 1), Gr.forEach((t) => ti(t, e, n));
}
function $r(e, t = e) {
	let n = Kr.get(e);
	if (!n) return;
	let r = n.owners.get(t);
	r > 1 ? n.owners.set(t, r - 1) : n.owners.delete(t), n.owners.size || (n.handlers.forEach((t, n) => {
		e.removeEventListener(n, ei, !0), e.removeEventListener(n, t);
	}), Kr.delete(e));
}
function ei(e) {
	delete e[Hr];
}
function ti(e, t, n) {
	if (n.handlers.has(e)) return;
	let r = (e) => bi(e, t, n);
	n.handlers.set(e, r), t.addEventListener(e, ei, !0), t.addEventListener(e, r);
}
var ni = (e) => e._$host || e.parentNode || e.host;
function ri(e, t) {
	let n = 0;
	for (; e;) {
		if (t.owners.has(e)) return {
			owner: e,
			distance: n
		};
		n++, e = ni(e);
	}
}
var ii = null, ai = [];
function oi(e, t) {
	for (let n = 0; n < e.length; n++) e[n](t);
}
function si(e, t) {
	ii !== null && e._$claimed && ai.some((e) => e.includes(t.slice(t.indexOf(":") + 1))) && oi(ii, e);
}
function U(e, t, n) {
	if (gi(e)) return;
	let r = t === "multiple" && e.localName === "select";
	if (n == null || n === !1) e.removeAttribute(t);
	else if (e.setAttribute(t, n === !0 ? "" : n), r && !e._$multiple) {
		let t = e.options;
		for (let e = 0; e < t.length; e++) t[e].defaultSelected && (t[e].selected = !0);
	}
	r && (e._$multiple = !0), si(e, t);
}
function ci(e, t, n) {
	if (typeof t == "number" && (t = "" + t), typeof n == "number" && (n = "" + n), gi(e)) {
		e._$classes = t && typeof t == "object" ? vi(t) : void 0;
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
	typeof n == "string" ? (r = {}, e.removeAttribute("class")) : r = e._$classes || vi(n || {}), t = vi(t);
	let i = Object.keys(t), a = Object.keys(r), o, s;
	for (o = 0, s = a.length; o < s; o++) {
		let n = a[o];
		n && n !== "undefined" && !Ur.call(t, n) && e.classList.remove(n);
	}
	for (o = 0, s = i.length; o < s; o++) {
		let n = i[o], a = !!t[n];
		n && n !== "undefined" && r[n] !== a && a && e.classList.add(n);
	}
	e._$classes = t;
}
function li(e) {
	if (typeof e != "object" || !e) return e;
	if (Array.isArray(e)) return e.map(li);
	if (e[lr] !== e) return e;
	let t = Reflect.ownKeys(e), n = {};
	for (let r = 0; r < t.length; r++) {
		let i = t[r];
		typeof i == "string" && (n[i] = e[i]);
	}
	return n;
}
function ui(e, t, n) {
	gi(e) || (n == null ? e.style.removeProperty(t) : e.style.setProperty(t, n));
}
function di(e, t) {
	Array.isArray(e) ? e.flat(1e400).forEach((e) => e && e(t)) : e(t);
}
function fi(e, t) {
	let n = jn(e);
	n !== void 0 && Nn(() => di(n, t));
}
var pi = { scope: !0 }, mi = null, hi = null;
function W(e, t, n, r, i) {
	let a = n !== void 0;
	if (a && !r && (r = []), mi !== null && (r = mi.claimInitial(e, a, r)), typeof t != "function" && (t = Si(t, r, a, !0), typeof t != "function")) {
		xi(e, t, r, n), hi !== null && i && i.host && hi(t, i.host);
		return;
	}
	if (a && r.length === 0) {
		let t = document.createTextNode("");
		e.insertBefore(t, n), r = [t];
	}
	let o = !1;
	B(() => {
		mi !== null && (r = mi.reclaimRegion(r, e, n));
		let s = Si(t(), r, a, !0), c = o;
		return o = !0, typeof s == "function" ? (B(() => (mi !== null && (r = mi.reclaimRegion(r, e, n)), Si(s, r, a)), (t) => {
			r = xi(e, t, r, n), hi !== null && i && i.host && hi(r, i.host);
		}, c && !(i && i.schedule) ? {
			...i,
			schedule: !0
		} : i), Wr) : s;
	}, (t) => {
		t !== Wr && (r = xi(e, t, r, n), hi !== null && i && i.host && hi(r, i.host));
	}, t.$s ? i ? {
		...i,
		scope: !0
	} : pi : i);
}
function gi(e) {
	return !Fr.hydrating || Fr.isClaiming && !Fr.isClaiming() ? !1 : !e || e.isConnected ? !0 : _i !== null && _i.claimed(e);
}
var _i = null;
function vi(e) {
	if (Array.isArray(e)) {
		let t = {};
		yi(e, t), e = t;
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
function yi(e, t) {
	for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n];
		Array.isArray(r) ? yi(r, t) : typeof r == "object" && r ? Object.assign(t, r) : typeof r != "boolean" && (r || r === 0) && (t[r] = !0);
	}
}
function bi(e, t, n) {
	if (mi !== null && mi.dedupEvent(e)) return;
	let r = e[Hr], i;
	if (r) {
		if (r === !0 || r === t || !t.contains(r)) return;
		i = r;
	}
	let a = n.owners.size === 1 && n.owners.has(t) ? t : ri(e.target, n)?.owner;
	if (!a || a === i) return;
	e[Hr] = a;
	let o = i || e.target, s = Vr + e.type, c = (t, n) => Object.defineProperty(e, t, {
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
		for (; o && l() && !u();) o = ni(o);
	};
	if (i) i === e.target && (o = ni(i)), o && o !== a && d();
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
function xi(e, t, n, r) {
	if (mi !== null && gi(e)) {
		if (t && t !== n) {
			let e = Array.isArray(t);
			for (let r of e ? t : [t]) if (r && r.nodeType) {
				if (!gi(r)) return n;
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
	if (mi !== null && Fr.hydrating && t && t.length !== 0) {
		let r = [].concat(n ?? []), i = [].concat(t);
		if (i.every((t) => (t === r[0] && r.shift(), t?.parentNode === e))) {
			if (!r.length) return t;
			let e = 0, a;
			if ([].concat(n).every((t) => t === i[e] ? ++e : t.nodeType !== 1 || (a = Fr.registry?.get(t.getAttribute("_hk")) === t)) && a && e === i.length) return n;
		}
	}
	let i = typeof t;
	if (i === "string" || i === "number") {
		let r = typeof n;
		r === "string" || r === "number" ? e.firstChild.data = t : Ci(e, n) ? e.textContent = t : (wi(e, n), e.insertBefore(document.createTextNode(t), e.firstChild));
	} else if (t === void 0) Ti(e, n, r);
	else if (t.nodeType) Array.isArray(n) ? Ti(e, n, r ?? null, t) : n != null && n.nodeType ? n.parentNode === e ? e.replaceChild(t, n) : e.appendChild(t) : n != null && e.firstChild ? e.replaceChild(t, e.firstChild) : e.appendChild(t), (r || t[Ir]) && (t[Ir] = r || e);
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
		t.length === 0 ? Ti(e, n, r) : i ? Br(e, n, t, r) : (n != null && Ti(e, n), Br(e, [], t));
	}
	return t;
}
function Si(e, t, n, r) {
	if (e = Tr(e, {
		skipNonRendered: !0,
		doNotUnwrap: r
	}), r && typeof e == "function") return e;
	if (n && !Array.isArray(e) && (e = [e ?? ""]), mi !== null && Fr.hydrating && Array.isArray(e)) for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n], i = t && t[n], a = typeof r;
		(a === "string" || a === "number") && i && i.nodeType === 3 && gi(i) && (e[n] = i);
	}
	return e;
}
function Ci(e, t) {
	if (t == null) return !0;
	if (Array.isArray(t)) return t.length ? e.firstChild === t[0] && e.lastChild === t[t.length - 1] : e.firstChild === null;
	if (t === "") return e.firstChild === null;
	if (t.nodeType) return e.firstChild === t && e.lastChild === t;
	let n = e.firstChild;
	return n !== null && n.nodeType === 3 && e.lastChild === n;
}
function wi(e, t) {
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
function Ti(e, t, n, r) {
	if (n === void 0) return Ci(e, t) ? e.textContent = "" : wi(e, t);
	if (t.length) {
		let i = !1;
		for (let a = t.length - 1; a >= 0; a--) {
			let o = t[a];
			if (r !== o) {
				let t = o[Ir], s = o.parentNode === e && (!t || t === (n || e));
				r && !i && !a ? s ? e.replaceChild(r, o) : e.insertBefore(r, n) : s && o.remove();
			} else i = !0;
		}
	} else r && e.insertBefore(r, n);
	r && (n || r[Ir]) && (r[Ir] = n || e);
}
// node_modules/lucide-static/icons/trending-up.svg?raw
var Ei = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-trending-up\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M16 7h6v6\" />\n  <path d=\"m22 7-8.5 8.5-5-5L2 17\" />\n</svg>\n", Di = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-trending-down\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M16 17h6v-6\" />\n  <path d=\"m22 17-8.5-8.5-5 5L2 7\" />\n</svg>\n", Oi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-archive\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\" />\n  <path d=\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8\" />\n  <path d=\"M10 12h4\" />\n</svg>\n", ki = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-git-compare\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <circle cx=\"18\" cy=\"18\" r=\"3\" />\n  <circle cx=\"6\" cy=\"6\" r=\"3\" />\n  <path d=\"M13 6h3a2 2 0 0 1 2 2v7\" />\n  <path d=\"M11 18H8a2 2 0 0 1-2-2V9\" />\n</svg>\n", Ai = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-notebook-pen\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\" />\n  <path d=\"M2 6h4\" />\n  <path d=\"M2 10h4\" />\n  <path d=\"M2 14h4\" />\n  <path d=\"M2 18h4\" />\n  <path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\" />\n</svg>\n", ji = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-book-open\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12 5v16\" />\n  <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" />\n</svg>\n", Mi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-list-checks\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M13 5h8\" />\n  <path d=\"M13 12h8\" />\n  <path d=\"M13 19h8\" />\n  <path d=\"m3 17 2 2 4-4\" />\n  <path d=\"m3 7 2 2 4-4\" />\n</svg>\n", Ni = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-file-code\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" />\n  <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" />\n  <path d=\"M10 12.5 8 15l2 2.5\" />\n  <path d=\"m14 12.5 2 2.5-2 2.5\" />\n</svg>\n";
// patch.ts
function Pi(e) {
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
// node_modules/lucide-static/icons/timer.svg?raw
var Fi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-timer\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" />\n  <line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" />\n  <circle cx=\"12\" cy=\"14\" r=\"8\" />\n</svg>\n", Ii = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-blocks\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2\" />\n  <rect x=\"14\" y=\"2\" width=\"8\" height=\"8\" rx=\"1\" />\n</svg>\n", Li = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-memory-stick\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12 12v-2\" />\n  <path d=\"M12 18v-2\" />\n  <path d=\"M16 12v-2\" />\n  <path d=\"M16 18v-2\" />\n  <path d=\"M2 11h1.5\" />\n  <path d=\"M20 18v-2\" />\n  <path d=\"M20.5 11H22\" />\n  <path d=\"M4 18v-2\" />\n  <path d=\"M8 12v-2\" />\n  <path d=\"M8 18v-2\" />\n  <rect x=\"2\" y=\"6\" width=\"20\" height=\"10\" rx=\"2\" />\n</svg>\n", Ri = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-panel-left\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />\n  <path d=\"M9 3v18\" />\n</svg>\n", zi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-plus\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M5 12h14\" />\n  <path d=\"M12 5v14\" />\n</svg>\n", Bi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-settings\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" />\n  <circle cx=\"12\" cy=\"12\" r=\"3\" />\n</svg>\n", Vi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-arrow-left\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m12 19-7-7 7-7\" />\n  <path d=\"M19 12H5\" />\n</svg>\n", Hi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-plug\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12 22v-5\" />\n  <path d=\"M15 8V2\" />\n  <path d=\"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z\" />\n  <path d=\"M9 8V2\" />\n</svg>\n", Ui = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-monitor\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\" />\n  <line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\" />\n  <line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\" />\n</svg>\n", Wi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-search\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m21 21-4.34-4.34\" />\n  <circle cx=\"11\" cy=\"11\" r=\"8\" />\n</svg>\n", Gi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-folder\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\" />\n</svg>\n", Ki = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-check\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M20 6 9 17l-5-5\" />\n</svg>\n", qi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-chevron-down\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m6 9 6 6 6-6\" />\n</svg>\n", Ji = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-arrow-right\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M5 12h14\" />\n  <path d=\"m12 5 7 7-7 7\" />\n</svg>\n", Yi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-sliders-horizontal\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M10 5H3\" />\n  <path d=\"M12 19H3\" />\n  <path d=\"M14 3v4\" />\n  <path d=\"M16 17v4\" />\n  <path d=\"M21 12h-9\" />\n  <path d=\"M21 19h-5\" />\n  <path d=\"M21 5h-7\" />\n  <path d=\"M8 10v4\" />\n  <path d=\"M8 12H3\" />\n</svg>\n", Xi = /* @__PURE__ */ H("<svg viewBox=\"0 0 40 22\"fill=currentColor aria-hidden=true><path fill-rule=evenodd d=\"M20 7.4C23.1 3.8 25.7 1 30 1a10 10 0 0 1 0 20c-4.3 0-6.9-2.8-10-6.4C16.9 18.2 14.3 21 10 21a10 10 0 0 1 0-20c4.3 0 6.9 2.8 10 6.4ZM17 11C14 7.4 12.5 5.5 10 5.5a5.5 5.5 0 0 0 0 11c2.5 0 4-1.9 7-5.5Zm6 0c3 3.6 4.5 5.5 7 5.5a5.5 5.5 0 0 0 0-11c-2.5 0-4 1.9-7 5.5Z\">");
function Zi() {
	return Xi();
}
// loop.tsx
var Qi = /* @__PURE__ */ H("<svg class=art aria-hidden=true viewBox=\"-302 -151 604 302\"fill=none stroke-width=1.15>"), $i = /* @__PURE__ */ H("<svg><path stroke=var(--brand)></svg>", 2), ea = /* @__PURE__ */ H("<svg><animate attributeName=d dur=14s repeatCount=indefinite></svg>", 2), ta = Array.from({ length: 24 }, (e, t) => t / 23), na = 24, ra = Array.from({ length: 25 }, (e, t) => t * 2 * Math.PI / na);
function ia(e, t) {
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
function aa(e) {
	let t = matchMedia("(prefers-reduced-motion: reduce)"), [n, r] = L(!t.matches);
	mr(() => {
		let e = () => r(!t.matches);
		return t.addEventListener("change", e), () => t.removeEventListener("change", e);
	});
	var i = Qi();
	return W(i, R(z, {
		each: ta,
		children: (t) => (() => {
			var r = $i();
			return U(r, "opacity", 1 - t * .82), W(r, (() => {
				var r = V(() => !(!n() || e.paused));
				return () => r() ? (() => {
					var e = ea();
					return B(() => ra.map((e) => ia(t, e)).join(";"), (t) => {
						U(e, "values", t);
					}), e;
				})() : void 0;
			})()), B(() => ia(t, 0), (e) => {
				U(r, "d", e);
			}), r;
		})()
	})), i;
}
// icons/t3.png
var oa = "data:image/png;base64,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", sa = "data:image/svg+xml,%3csvg%20width='240'%20height='300'%20viewBox='0%200%20240%20300'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M180%20240H60V120H180V240Z'%20fill='%23EEEEEE'%20fill-opacity='0.28'/%3e%3cpath%20d='M180%2060H60V240H180V60ZM240%20300H0V0H240V300Z'%20fill='%23EEEEEE'/%3e%3c/svg%3e", ca = "data:image/svg+xml,%3c!--%20https://openai.com/favicon.svg%20--%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='28%2028%20124%20124'%20fill='white'%3e%3cpath%20d='M75.91%2073.628V62.232c0-.96.36-1.68%201.199-2.16l22.912-13.194c3.119-1.8%206.838-2.639%2010.676-2.639%2014.394%200%2023.511%2011.157%2023.511%2023.032%200%20.839%200%201.799-.12%202.758l-23.752-13.914c-1.439-.84-2.879-.84-4.318%200L75.91%2073.627Zm53.499%2044.383v-27.23c0-1.68-.72-2.88-2.159-3.719L97.142%2069.55l9.836-5.638c.839-.48%201.559-.48%202.399%200l22.912%2013.195c6.598%203.839%2011.035%2011.995%2011.035%2019.912%200%209.116-5.397%2017.513-13.915%2020.992v.001Zm-60.577-23.99-9.836-5.758c-.84-.48-1.2-1.2-1.2-2.16v-26.39c0-12.834%209.837-22.55%2023.152-22.55%205.039%200%209.716%201.679%2013.676%204.678L70.993%2055.516c-1.44.84-2.16%202.039-2.16%203.719v34.787-.002Zm21.173%2012.234L75.91%2098.339V81.546l14.095-7.917%2014.094%207.917v16.793l-14.094%207.916Zm9.056%2036.467c-5.038%200-9.716-1.68-13.675-4.678l23.631-13.676c1.439-.839%202.159-2.038%202.159-3.718V85.863l9.956%205.757c.84.48%201.2%201.2%201.2%202.16v26.389c0%2012.835-9.957%2022.552-23.27%2022.552v.001Zm-28.43-26.75L47.72%20102.778c-6.599-3.84-11.036-11.996-11.036-19.913%200-9.236%205.518-17.513%2014.034-20.992v27.35c0%201.68.72%202.879%202.16%203.718l29.989%2017.393-9.837%205.638c-.84.48-1.56.48-2.399%200Zm-1.318%2019.673c-13.555%200-23.512-10.196-23.512-22.792%200-.959.12-1.919.24-2.879l23.63%2013.675c1.44.84%202.88.84%204.32%200l30.108-17.392v11.395c0%20.96-.361%201.68-1.2%202.16l-22.912%2013.194c-3.119%201.8-6.837%202.639-10.675%202.639Zm29.748%2014.274c14.515%200%2026.63-10.316%2029.39-23.991%2013.434-3.479%2022.071-16.074%2022.071-28.91%200-8.396-3.598-16.553-10.076-22.43.6-2.52.96-5.039.96-7.557%200-17.153-13.915-29.99-29.989-29.99-3.239%200-6.358.48-9.477%201.56-5.398-5.278-12.835-8.637-20.992-8.637-14.515%200-26.63%2010.316-29.39%2023.991-13.434%203.48-22.07%2016.074-22.07%2028.91%200%208.396%203.598%2016.553%2010.075%2022.431-.6%202.519-.96%205.038-.96%207.556%200%2017.154%2013.915%2029.989%2029.99%2029.989%203.238%200%206.357-.479%209.476-1.559%205.397%205.278%2012.835%208.637%2020.992%208.637Z'/%3e%3c/svg%3e", la = "data:image/svg+xml,%3c!--%20https://claude.com/icon.svg%20--%3e%3csvg%20width='248'%20height='248'%20viewBox='0%200%20248%20248'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M52.4285%20162.873L98.7844%20136.879L99.5485%20134.602L98.7844%20133.334H96.4921L88.7237%20132.862L62.2346%20132.153L39.3113%20131.207L17.0249%20130.026L11.4214%20128.844L6.2%20121.873L6.7094%20118.447L11.4214%20115.257L18.171%20115.847L33.0711%20116.911L55.485%20118.447L71.6586%20119.392L95.728%20121.873H99.5485L100.058%20120.337L98.7844%20119.392L97.7656%20118.447L74.5877%20102.732L49.4995%2086.1905L36.3823%2076.62L29.3779%2071.7757L25.8121%2067.2858L24.2839%2057.3608L30.6515%2050.2716L39.3113%2050.8623L41.4763%2051.4531L50.2636%2058.1879L68.9842%2072.7209L93.4357%2090.6804L97.0015%2093.6343L98.4374%2092.6652L98.6571%2091.9801L97.0015%2089.2625L83.757%2065.2772L69.621%2040.8192L63.2534%2030.6579L61.5978%2024.632C60.9565%2022.1032%2060.579%2020.0111%2060.579%2017.4246L67.8381%207.49965L71.9133%206.19995L81.7193%207.49965L85.7946%2011.0443L91.9074%2024.9865L101.714%2046.8451L116.996%2076.62L121.453%2085.4816L123.873%2093.6343L124.764%2096.1155H126.292V94.6976L127.566%2077.9197L129.858%2057.3608L132.15%2030.8942L132.915%2023.4505L136.608%2014.4708L143.994%209.62643L149.725%2012.344L154.437%2019.0788L153.8%2023.4505L150.998%2041.6463L145.522%2070.1215L141.957%2089.2625H143.994L146.414%2086.7813L156.093%2074.0206L172.266%2053.698L179.398%2045.6635L187.803%2036.802L193.152%2032.5484H203.34L210.726%2043.6549L207.415%2055.1159L196.972%2068.3492L188.312%2079.5739L175.896%2096.2095L168.191%20109.585L168.882%20110.689L170.738%20110.53L198.755%20104.504L213.91%20101.787L231.994%2098.7149L240.144%20102.496L241.036%20106.395L237.852%20114.311L218.495%20119.037L195.826%20123.645L162.07%20131.592L161.696%20131.893L162.137%20132.547L177.36%20133.925L183.855%20134.279H199.774L229.447%20136.524L237.215%20141.605L241.8%20147.867L241.036%20152.711L229.065%20158.737L213.019%20154.956L175.45%20145.977L162.587%20142.787H160.805V143.85L171.502%20154.366L191.242%20172.089L215.82%20195.011L217.094%20200.682L213.91%20205.172L210.599%20204.699L188.949%20188.394L180.544%20181.069L161.696%20165.118H160.422V166.772L164.752%20173.152L187.803%20207.771L188.949%20218.405L187.294%20221.832L181.308%20223.959L174.813%20222.777L161.187%20203.754L147.305%20182.486L136.098%20163.345L134.745%20164.2L128.075%20235.42L125.019%20239.082L117.887%20241.8L111.902%20237.31L108.718%20229.984L111.902%20215.452L115.722%20196.547L118.779%20181.541L121.58%20162.873L123.291%20156.636L123.14%20156.219L121.773%20156.449L107.699%20175.752L86.304%20204.699L69.3663%20222.777L65.291%20224.431L58.2867%20220.768L58.9235%20214.27L62.8713%20208.48L86.304%20178.705L100.44%20160.155L109.551%20149.507L109.462%20147.967L108.959%20147.924L46.6977%20188.512L35.6182%20189.93L30.7788%20185.44L31.4156%20178.115L33.7079%20175.752L52.4285%20162.873Z'%20fill='%23D97757'/%3e%3c/svg%3e", ua = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20id='Ebene_1'%20xmlns='http://www.w3.org/2000/svg'%20version='1.1'%20viewBox='0%200%20466.73%20532.09'%3e%3c!--%20Generator:%20Adobe%20Illustrator%2029.6.1,%20SVG%20Export%20Plug-In%20.%20SVG%20Version:%202.1.1%20Build%209)%20--%3e%3cdefs%3e%3cstyle%3e%20.st0%20{%20fill:%20%23edecec;%20}%20%3c/style%3e%3c/defs%3e%3cpath%20class='st0'%20d='M457.43,125.94L244.42,2.96c-6.84-3.95-15.28-3.95-22.12,0L9.3,125.94c-5.75,3.32-9.3,9.46-9.3,16.11v247.99c0,6.65,3.55,12.79,9.3,16.11l213.01,122.98c6.84,3.95,15.28,3.95,22.12,0l213.01-122.98c5.75-3.32,9.3-9.46,9.3-16.11v-247.99c0-6.65-3.55-12.79-9.3-16.11h-.01ZM444.05,151.99l-205.63,356.16c-1.39,2.4-5.06,1.42-5.06-1.36v-233.21c0-4.66-2.49-8.97-6.53-11.31L24.87,145.67c-2.4-1.39-1.42-5.06,1.36-5.06h411.26c5.84,0,9.49,6.33,6.57,11.39h-.01Z'/%3e%3c/svg%3e", da = "data:image/svg+xml,%3c!--%20https://grok.com/images/favicon.svg%20--%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='52%2052%20408%20408'%20fill='white'%3e%3cpath%20d='M210.484%20312.759L343.465%20210.383C349.984%20205.364%20359.302%20207.322%20362.408%20215.117C378.758%20256.231%20371.454%20305.64%20338.925%20339.563C306.397%20373.487%20261.137%20380.927%20219.768%20363.983L174.577%20385.803C239.394%20432.008%20318.104%20420.581%20367.289%20369.251C406.303%20328.564%20418.386%20273.104%20407.088%20223.091L407.19%20223.198C390.807%20149.726%20411.218%20120.359%20453.03%2060.3072C454.02%2058.8833%20455.01%2057.4595%20456%2056L400.978%20113.382V113.204L210.45%20312.794'/%3e%3cpath%20d='M183.042%20337.641C136.519%20291.294%20144.54%20219.567%20184.236%20178.203C213.59%20147.59%20261.683%20135.096%20303.666%20153.464L348.755%20131.75C340.632%20125.627%20330.221%20119.042%20318.275%20114.414C264.277%2091.2407%20199.63%20102.774%20155.735%20148.516C113.513%20192.549%20100.236%20260.254%20123.036%20318.027C140.069%20361.206%20112.148%20391.748%2084.0229%20422.575C74.0561%20433.503%2064.0553%20444.431%2056%20456L183.007%20337.677'/%3e%3c/svg%3e", fa = "data:image/svg+xml,%3c!--%20https://antigravity.google/favicon.svg%20--%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='24%2023%2088%2088'%20fill='none'%3e%3cg%20transform='translate(12%2010)'%3e%3cpath%20d='M89.6992%2093.695C94.3659%2097.195%20101.366%2094.8617%2094.9492%2088.445C75.6992%2069.7783%2079.7825%2018.445%2055.8659%2018.445C31.9492%2018.445%2036.0325%2069.7783%2016.7825%2088.445C9.78251%2095.445%2017.3658%2097.195%2022.0325%2093.695C40.1159%2081.445%2038.9492%2059.8617%2055.8659%2059.8617C72.7825%2059.8617%2071.6159%2081.445%2089.6992%2093.695Z'%20fill='%233186FF'/%3e%3cmask%20id='ag_fav_m'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='13'%20y='18'%20width='85'%20height='78'%3e%3cpath%20d='M89.6992%2093.695C94.3659%2097.195%20101.366%2094.8617%2094.9492%2088.445C75.6992%2069.7783%2079.7825%2018.445%2055.8659%2018.445C31.9492%2018.445%2036.0325%2069.7783%2016.7825%2088.445C9.78251%2095.445%2017.3658%2097.195%2022.0325%2093.695C40.1159%2081.445%2038.9492%2059.8617%2055.8659%2059.8617C72.7825%2059.8617%2071.6159%2081.445%2089.6992%2093.695Z'%20fill='black'/%3e%3c/mask%3e%3cg%20mask='url(%23ag_fav_m)'%3e%3cg%20filter='url(%23ag_fav_f0)'%3e%3cellipse%20cx='22.7873'%20cy='26.8098'%20rx='22.7873'%20ry='26.8098'%20transform='matrix(-0.112784%200.99362%20-0.99362%20-0.112781%2066.2473%20-15.5344)'%20fill='%23FFE432'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f1)'%3e%3cellipse%20cx='96.491'%20cy='35.1231'%20rx='29.5007'%20ry='30.1492'%20transform='rotate(76.9243%2096.491%2035.1231)'%20fill='%23FC413D'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f2)'%3e%3cellipse%20cx='9.02988'%20cy='41.6647'%20rx='30.832'%20ry='39.9417'%20transform='rotate(74.1257%209.02988%2041.6647)'%20fill='%2300B95C'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f3)'%3e%3cellipse%20cx='11.2212'%20cy='42.8915'%20rx='30.22'%20ry='33.2695'%20transform='rotate(45.6065%2011.2212%2042.8915)'%20fill='%2300B95C'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f4)'%3e%3cellipse%20cx='75.7546'%20cy='104.822'%20rx='29.0177'%20ry='27.943'%20transform='rotate(76.9243%2075.7546%20104.822)'%20fill='%233186FF'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f5)'%3e%3cellipse%20cx='33.5661'%20cy='35.4043'%20rx='33.5661'%20ry='35.4043'%20transform='matrix(-0.409539%200.912293%20-0.912294%20-0.409537%20101.25%20-15.1674)'%20fill='%23FBBC04'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f6)'%3e%3cpath%20d='M2.56802%20149.695C-15.8116%20142.48%2015.5987%2083.1163%2023.4093%2063.2203C31.22%2043.3244%2052.4514%2033.0447%2070.831%2040.26C89.2107%2047.4753%20110.996%2087.2162%20103.185%20107.112C95.3742%20127.008%2020.9477%20156.91%202.56802%20149.695Z'%20fill='%233186FF'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f7)'%3e%3cpath%20d='M113.934%2075.8079C109.013%2081.5509%2096.1724%2078.6224%2085.253%2069.2667C74.3335%2059.911%2069.4704%2047.6711%2074.391%2041.928C79.3116%2036.185%2092.1525%2039.1136%20103.072%2048.4692C113.991%2057.8249%20118.855%2070.0648%20113.934%2075.8079Z'%20fill='%23749BFF'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f8)'%3e%3cellipse%20cx='92.611'%20cy='23.7962'%20rx='44.2411'%20ry='27.5016'%20transform='rotate(34.0763%2092.611%2023.7962)'%20fill='%23FC413D'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f9)'%3e%3cellipse%20cx='23.4949'%20cy='29.5887'%20rx='23.7071'%20ry='13.7869'%20transform='rotate(112.516%2023.4949%2029.5887)'%20fill='%23FFEE48'/%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='ag_fav_f0'%20x='2.49348'%20y='-26.5423'%20width='69.0899'%20height='61.2525'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='3.89034'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f1'%20x='28.7524'%20y='-32.0333'%20width='135.477'%20height='134.313'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='18.8078'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f2'%20x='-62.2884'%20y='-21.9253'%20width='142.637'%20height='127.18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='15.9884'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f3'%20x='-52.5697'%20y='-20.8346'%20width='127.582'%20height='127.452'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='15.9884'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f4'%20x='17.3619'%20y='45.4646'%20width='116.786'%20height='118.715'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='15.1937'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f5'%20x='-7.44765'%20y='-60.4737'%20width='125.303'%20height='122.858'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='13.7698'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f6'%20x='-27.7086'%20y='13.3597'%20width='157.119'%20height='162.029'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='12.297'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f7'%20x='50.4638'%20y='16.981'%20width='87.3973'%20height='83.7738'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11.0036'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f8'%20x='34.2604'%20y='-28.457'%20width='116.701'%20height='104.506'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='9.29385'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f9'%20x='-15.1522'%20y='-15.9493'%20width='77.2941'%20height='91.076'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11.5027'/%3e%3c/filter%3e%3c/defs%3e%3c/svg%3e", pa = "data:image/svg+xml,%3c!--%20https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg%20--%3e%3csvg%20width='28'%20height='28'%20viewBox='0%200%2028%2028'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M14%2028C14%2026.0633%2013.6267%2024.2433%2012.88%2022.54C12.1567%2020.8367%2011.165%2019.355%209.905%2018.095C8.645%2016.835%207.16333%2015.8433%205.46%2015.12C3.75667%2014.3733%201.93667%2014%200%2014C1.93667%2014%203.75667%2013.6383%205.46%2012.915C7.16333%2012.1683%208.645%2011.165%209.905%209.905C11.165%208.645%2012.1567%207.16333%2012.88%205.46C13.6267%203.75667%2014%201.93667%2014%200C14%201.93667%2014.3617%203.75667%2015.085%205.46C15.8317%207.16333%2016.835%208.645%2018.095%209.905C19.355%2011.165%2020.8367%2012.1683%2022.54%2012.915C24.2433%2013.6383%2026.0633%2014%2028%2014C26.0633%2014%2024.2433%2014.3733%2022.54%2015.12C20.8367%2015.8433%2019.355%2016.835%2018.095%2018.095C16.835%2019.355%2015.8317%2020.8367%2015.085%2022.54C14.3617%2024.2433%2014%2026.0633%2014%2028Z'%20fill='url(%23paint0_radial_16771_53212)'/%3e%3cdefs%3e%3cradialGradient%20id='paint0_radial_16771_53212'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(2.77876%2011.3795)%20rotate(18.6832)%20scale(29.8025%20238.737)'%3e%3cstop%20offset='0.0671246'%20stop-color='%239168C0'/%3e%3cstop%20offset='0.342551'%20stop-color='%235684D1'/%3e%3cstop%20offset='0.672076'%20stop-color='%231BA1E3'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e", ma = /* @__PURE__ */ H("<aside class=repositories id=repositories aria-label=Repositories><div>Repositories<button title=\"Open repository\"aria-label=\"Add repository\">"), ha = /* @__PURE__ */ H("<button><b><!><!></b><span>"), ga = /* @__PURE__ */ H("<small><i></i> · <em>"), _a = /* @__PURE__ */ H("<svg width=16 height=16 viewBox=\"0 0 24 24\"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round aria-hidden=true>"), va = /* @__PURE__ */ H("<ul class=setting-options role=listbox>"), ya = /* @__PURE__ */ H("<li role=option><span></span><!><!>"), ba = /* @__PURE__ */ H("<img alt width=16 height=16>"), xa = /* @__PURE__ */ H("<small>"), Sa = /* @__PURE__ */ H("<button type=button class=setting-dropdown role=combobox><span>"), Ca = /* @__PURE__ */ H("<div class=\"setting provider-setting\"><img width=21 height=21 alt><div></div><input type=checkbox role=switch>"), wa = /* @__PURE__ */ H("<section class=settings aria-label=Settings><aside><button class=back>Back to Looper</button><div role=navigation aria-label=\"Settings sections\"></div></aside><div class=preferences><h1></h1><!><!><!><!>"), Ta = /* @__PURE__ */ H("<button><!><!>"), Ea = /* @__PURE__ */ H("<p>Defaults for new objectives on this device."), Da = /* @__PURE__ */ H("<div class=setting>Default provider"), Oa = /* @__PURE__ */ H("<label class=setting>Iterations<input aria-label=\"Default iterations\"type=number min=1 required>"), ka = /* @__PURE__ */ H("<p>Choose which providers appear in the model picker and set their preferred models. Sign in through each provider’s CLI."), Aa = /* @__PURE__ */ H("<p>Customize the start screen and detail views."), ja = /* @__PURE__ */ H("<label class=setting>Animate logo<input type=checkbox role=switch>"), Ma = /* @__PURE__ */ H("<label class=setting>Wrap long lines in previews<input type=checkbox role=switch>"), Na = /* @__PURE__ */ H("<p role=alert>Storage unavailable. Changes apply only to this session."), Pa = /* @__PURE__ */ H("<div class=provider><input type=hidden name=provider><input type=hidden name=model><button id=model-trigger type=button class=trigger aria-haspopup=dialog aria-controls=model-menu><img alt width=17 height=17><span></span></button><div id=model-menu role=dialog aria-label=\"Select model\"><div class=sources role=group aria-label=Providers></div><div class=model-content><div class=search><input id=model-search role=combobox aria-label=\"Search models\"placeholder=\"Search models…\"autocomplete=off aria-controls=model-list></div><ul role=listbox id=model-list aria-label=Models><!><!>"), Fa = /* @__PURE__ */ H("<button type=button><img width=21 height=21 alt>"), Ia = /* @__PURE__ */ H("<li role=option><img width=17 height=17 alt><span>"), La = /* @__PURE__ */ H("<li class=hint>"), Ra = /* @__PURE__ */ H("<form class=setup><h1>What are we looping?</h1><div class=composer><textarea name=objective aria-label=Objective required rows=3 placeholder=\"What should change, and what must stay the same?\"></textarea><div class=tools><button class=primary title=\"Draft plan (Cmd or Ctrl + Enter)\"><!><!></button></div></div><div class=starters>"), za = /* @__PURE__ */ H("<small> + Enter to draft"), Ba = /* @__PURE__ */ H("<button type=button><!><!>"), Va = /* @__PURE__ */ H("<div class=plot>"), Ha = /* @__PURE__ */ H("<div class=curve><svg viewBox=\"0 0 100 100\"preserveAspectRatio=none aria-hidden=true><path d=\"M0 10H100 M0 50H100 M0 90H100\"stroke=var(--line) vector-effect=non-scaling-stroke></path><path fill=none stroke=var(--accent) stroke-width=2 vector-effect=non-scaling-stroke stroke-linejoin=round></path></svg><svg role=img aria-label=\"Best verified result with individual measurements\"></svg><div class=axis><small>"), Ua = /* @__PURE__ */ H("<div class=ticks><small>Baseline</small><!><!>"), Wa = /* @__PURE__ */ H("<svg><circle stroke-width=1.5><title> · <!></svg>", 2), Ga = /* @__PURE__ */ H("<div class=crosshair><small> · <!> <!><!>"), Ka = /* @__PURE__ */ H("<small class=trial-key>Not kept"), qa = /* @__PURE__ */ H("<small>Iteration "), Ja = /* @__PURE__ */ H("<article class=run-view><section class=heading><div><div class=run-state><i></i><b></b><!><span></span></div><h1></h1></div><button><!><!></button></section><section class=telemetry><div class=stats><div><small class=metric-label>Best result</small><div class=score><strong></strong><span></span></div></div><div class=benchmark><small>Baseline</small><b> <!></b></div><!></div></section><nav><button title=\"Archive objective\"aria-label=Archive></button></nav><div class=iteration-head><h2>Iterations</h2><small> / <!></small></div><!><!>"), Ya = /* @__PURE__ */ H("<img>"), Xa = /* @__PURE__ */ H("<i>"), Za = /* @__PURE__ */ H("<p>"), Qa = /* @__PURE__ */ H("<div class=gain title=\"Improvement over baseline\"><!><!>"), $a = /* @__PURE__ */ H("<div class=benchmark><small>Target</small><b> <!>"), eo = /* @__PURE__ */ H("<div class=\"row active-work\"><span></span><b></b><span></span><em aria-hidden=true>—"), to = /* @__PURE__ */ H("<p>No completed iterations yet."), no = /* @__PURE__ */ H("<button class=row><span>#</span><b></b><span></span><em> <!>"), ro = /* @__PURE__ */ H("<section class=review><h3></h3><dl><dt>Model</dt><dd> · <!></dd><dt>Goal</dt><dd> <!><!></dd><dt>Budget</dt><dd> · <!></dd><dt>Sampling</dt><dd> · <!></dd><dt>Metric</dt><dd><code></code></dd><dt>Checks</dt><dd></dd><dt>Protected</dt><dd></dd></dl><details><summary>Full plan</summary><pre>"), io = /* @__PURE__ */ H("<dt>Setup"), ao = /* @__PURE__ */ H("<dd><code>"), oo = /* @__PURE__ */ H("<code>"), so = /* @__PURE__ */ H("<div class=changes><header><button aria-label=Close title=\"Back to run\"></button><div><h2></h2></div></header><!><div class=change-body><section><div class=patch-head><b></b><span class=added>+</span><span class=removed>−</span><button>Raw</button></div><div class=patch-scroll>"), co = /* @__PURE__ */ H("<small class=evidence> → <!> <!><!>"), lo = /* @__PURE__ */ H("<small>A newer result is available."), uo = /* @__PURE__ */ H("<b class=added>Applied to working tree"), fo = /* @__PURE__ */ H("<button>Reload diff"), po = /* @__PURE__ */ H("<button class=primary>Apply changes"), mo = /* @__PURE__ */ H("<button>Cancel"), ho = /* @__PURE__ */ H("<div class=confirm-patch role=group aria-label=\"Confirm patch\"><p>Apply <!> to <b></b>?<!></p><button class=primary>"), go = /* @__PURE__ */ H("<p role=alert>"), _o = /* @__PURE__ */ H("<aside><div><b> changed</b><span class=added>+</span><span class=removed>−</span></div><small> of <!> viewed"), vo = /* @__PURE__ */ H("<button><span>"), yo = /* @__PURE__ */ H("<label><input type=checkbox>Viewed"), bo = /* @__PURE__ */ H("<div class=patch-code>"), xo = /* @__PURE__ */ H("<pre>"), So = /* @__PURE__ */ H("<div><i></i><i></i><code>"), Co = /* @__PURE__ */ H("<dialog> "), wo = /* @__PURE__ */ H("<header><h2></h2><button>Close"), To = /* @__PURE__ */ H("<footer>"), Eo = /* @__PURE__ */ H("<button>Revise"), Do = /* @__PURE__ */ H("<button class=primary>"), Oo = /* @__PURE__ */ H("<header class=mast><b>Looper</b><div class=mast-actions data-tauri-drag-region=false><button class=settings-button aria-label=Settings title=Settings aria-keyshortcuts=\"Meta+, Control+,\">"), ko = /* @__PURE__ */ H("<div><div class=content><!><!>"), Ao = /* @__PURE__ */ H("<button class=settings-button title=\"Toggle repositories\"aria-label=\"Toggle repositories\"aria-controls=repositories>"), jo = /* @__PURE__ */ H("<div class=\"context project\"><!><!>"), Mo = /* @__PURE__ */ H("<div class=context><span></span><div>"), No = /* @__PURE__ */ H("<section class=\"setup welcome\"><h1>Choose a repository</h1><button type=button class=primary>Open repository<kbd>"), Po = /* @__PURE__ */ H("<p>Connecting…"), Fo = (e) => e ? "true" : "false", Io = {
	init: "Draft plan",
	run: "Start run",
	stop: "Stop",
	resume: "Resume",
	diff: "Review changes",
	plan: "Review plan"
}, Lo = (e) => e == null ? "—" : e.toLocaleString("en-US", { maximumSignificantDigits: 6 }), [G, Ro] = L(), [K, zo] = L(""), [Bo, Vo] = L(""), [Ho, Uo] = L(""), [q, Wo] = L(), J = () => G().run, Y = () => G().plan, Go = kr(() => G()?.records.toReversed() ?? []), X = window.__TAURI__?.core.invoke, [Ko, qo] = L(!1), [Jo, Yo] = L([]), Xo = () => Q().sidebar ?? Jo().length > 1, Zo = { version: 0 }, Qo = kr(() => Jo().toSorted((e, t) => e.path.localeCompare(t.path))), $o = (e) => e.split("/").at(-1);
function es() {
	var e = ma(), t = e.firstChild.firstChild.nextSibling;
	return t._$$click = () => ts(), W(t, R(Z, { name: "plus" })), W(e, R(z, {
		get each() {
			return Qo();
		},
		keyed: (e) => e.path,
		children: (e) => (() => {
			var t = ha(), n = t.firstChild, r = n.firstChild, i = r.nextSibling, a = n.nextSibling;
			return t._$$click = () => {
				e().selected || ts(e().path);
			}, W(n, R(Z, { name: "folder" }), r), W(n, () => $o(e().path), i), W(a, () => e().objective || "No objective"), W(t, (() => {
				var t = V(() => !!e().objective);
				return () => t() ? (() => {
					var t = ga(), n = t.firstChild, r = n.nextSibling, i = r.nextSibling;
					return W(t, () => e().status || "Draft", r), W(t, () => e().elapsed, i), W(i, () => e().gain), B(() => li(e().status), (e, t) => {
						ci(n, e, t);
					}), t;
				})() : void 0;
			})(), null), B(() => ({
				e: e().path,
				t: Fo(e().selected),
				a: Ko() || !!K()
			}), ({ e, t: n, a: r }, i) => {
				e !== i?.e && U(t, "title", e), n !== i?.t && U(t, "aria-current", n), r !== i?.a && U(t, "disabled", r);
			}), t;
		})()
	}), null), B(() => ({
		e: !Xo(),
		t: Ko() || !!K()
	}), ({ e: n, t: r }, i) => {
		n !== i?.e && U(e, "inert", n), r !== i?.t && U(t, "disabled", r);
	}), e;
}
async function ts(e) {
	if (!(!X || Ko() || K() || q())) {
		qo(!0), Vo("");
		try {
			if (e ? await X("select_repository", { path: e }).then(() => !0) : await X("choose_repository")) {
				Zo.version += 1, document.querySelector(".content")?.scrollTo(0, 0);
				let e = document.querySelector(".composer textarea"), t = Jo().find((e) => e.selected);
				e && t && Ys.set(t.path, e.value), Ro(null), await rs();
			}
		} catch (e) {
			Vo(String(e));
		} finally {
			qo(!1);
		}
	}
}
async function ns(e) {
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
async function rs() {
	let e = ++Zo.version;
	try {
		let t = await ns();
		if (e !== Zo.version) return;
		if (X && t) {
			let t = await X("repositories");
			if (e !== Zo.version) return;
			Yo(t);
		}
		Ro(t), Uo("");
	} catch (t) {
		if (e !== Zo.version) return;
		Uo("Dashboard disconnected · " + (t instanceof Error ? t.message : String(t)));
	}
}
var is = { trigger: null };
function as() {
	let { trigger: e } = is;
	document.querySelector("dialog")?.close(), Vo(""), Wo(), requestAnimationFrame(() => {
		e instanceof HTMLElement && e.isConnected && !q() && e.focus({ preventScroll: !0 });
	});
}
async function os(e, ...t) {
	if (!(Ko() || K())) {
		q() || (is.trigger = document.activeElement), zo(e), Vo("");
		try {
			let n = await ns(t), r = typeof n == "string" ? {} : n, [i] = t;
			if (i === "apply") Wo((e) => e && {
				...e,
				applied: !0
			});
			else if (i === "experiment" && r.result) {
				let { result: t, idea: n, report: i } = r;
				Wo({
					title: e,
					text: [
						t.hypothesis,
						[t.outcome, t.reading ? Lo(t.reading.mean) + " " + Y().method.unit : null].filter(Boolean).join(" · "),
						t.reason,
						n?.idea?.rationale,
						i
					].filter(Boolean).join("\n\n")
				});
			} else [
				"plan",
				"init",
				"revise"
			].includes(i) ? Wo({
				title: "Evaluation plan",
				plan: r.plan,
				digest: r.digest
			}) : [
				"run",
				"resume",
				"stop",
				"archive",
				"approve"
			].includes(i) ? Wo() : Wo({
				title: e,
				text: i === "diff" ? r.patch || "No changes" : typeof n == "string" ? n || "No changes" : JSON.stringify(r, null, 2),
				apply: i === "diff" && r.patch && r.revision
			});
		} catch (e) {
			Vo(e instanceof Error ? e.message : String(e));
		} finally {
			await rs(), zo("");
		}
	}
}
var ss = {
	timer: Fi,
	blocks: Ii,
	memory: Li,
	plan: Mi,
	journal: ji,
	note: Ai,
	diff: ki,
	archive: Oi,
	fall: Di,
	rise: Ei,
	file: Ni,
	sidebar: Ri,
	plus: zi,
	settings: Bi,
	back: Vi,
	plug: Hi,
	monitor: Ui,
	search: Wi,
	folder: Gi,
	check: Ki,
	down: qi,
	forward: Ji,
	tune: Yi
};
function Z(e) {
	var t = _a();
	return B(() => ss[e.name].replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, ""), (e) => {
		t.innerHTML = e;
	}), t;
}
function cs(e, t = "#efefef") {
	return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${t}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="${e}"/></svg>`);
}
var ls = cs("M5 4v16M19 4L5 15M10 11l9 9"), us = cs("M5 5h14L5 19h14M4 12h16"), ds = cs("M3 6q9 0 9 9q0-9 9-9M3 12l9 8 9-8", "#5596ff"), fs = cs("M12 12C3-5-3 26 9 16L15 8C27-2 21 29 12 12Z", "#448aff"), ps = [
	{
		id: "codex",
		name: "Codex",
		image: ca
	},
	{
		id: "claude",
		name: "Claude",
		image: la
	},
	{
		id: "grok",
		name: "Grok Build",
		image: ua
	},
	{
		id: "antigravity",
		name: "Antigravity",
		image: fa
	},
	{
		id: "t3",
		name: "T3 Code",
		image: oa
	},
	{
		id: "opencode",
		name: "OpenCode",
		image: sa
	}
], ms = "looper.preferences.v1", hs = {
	provider: "codex",
	iterations: 20,
	disabled: [],
	models: {},
	animate: !0,
	wrap: !0
};
function gs() {
	try {
		let e = JSON.parse(localStorage.getItem(ms) ?? "null"), t = ps.filter(({ id: t }) => Array.isArray(e?.disabled) && e.disabled.includes(t)).map(({ id: e }) => e), n = ps.filter(({ id: e }) => !t.includes(e));
		return !e || !n.length ? hs : {
			provider: n.find(({ id: t }) => t === e.provider)?.id ?? n.at(0).id,
			disabled: t,
			iterations: Number.isSafeInteger(e.iterations) && e.iterations > 0 ? e.iterations : hs.iterations,
			models: Object.fromEntries(ps.filter(({ id: t }) => typeof e.models?.[t] == "string").map(({ id: t }) => [t, e.models[t]])),
			animate: e.animate !== !1,
			wrap: e.wrap !== !1,
			sidebar: typeof e.sidebar == "boolean" ? e.sidebar : void 0
		};
	} catch {
		return hs;
	}
}
var [Q, _s] = L(gs()), [vs, ys] = L(!1), [$, bs] = L(""), xs = kr(() => ps.filter(({ id: e }) => !Q().disabled.includes(e)));
function Ss(e) {
	let t = {
		...Q(),
		...e
	};
	_s(t);
	try {
		localStorage.setItem(ms, JSON.stringify(t)), ys(!1);
	} catch {
		ys(!0);
	}
}
function Cs(e, t) {
	let n = t ? Q().disabled.filter((t) => t !== e.id) : [...Q().disabled, e.id], r = ps.find(({ id: e }) => !n.includes(e));
	r && (Ss({
		disabled: n,
		provider: n.includes(Q().provider) ? r.id : Q().provider
	}), t && Gs(e));
}
var ws = [
	["General", "tune"],
	["Providers", "plug"],
	["Appearance", "monitor"]
];
function Ts(e) {
	mr(() => {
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
	var t = va();
	return W(t, R(z, {
		get each() {
			return e.items;
		},
		children: (t, n) => (() => {
			var r = ya(), i = r.firstChild, a = i.nextSibling, o = a.nextSibling;
			return r._$$click = () => e.pick(t), r._$$mousemove = () => e.highlight(n()), r._$$mousedown = (e) => e.preventDefault(), W(r, (() => {
				var e = V(() => !!t.image);
				return () => e() ? (() => {
					var e = ba();
					return B(() => t.image, (t) => {
						U(e, "src", t);
					}), e;
				})() : void 0;
			})(), i), W(i, () => t.name), W(r, (() => {
				var e = V(() => !!t.description);
				return () => e() ? (() => {
					var e = xa();
					return W(e, () => t.description), e;
				})() : void 0;
			})(), a), W(r, (() => {
				var n = V(() => t.id === e.value);
				return () => n() ? R(Z, { name: "check" }) : void 0;
			})(), o), B(() => ({
				e: e.id + "-" + n(),
				t: Fo(t.id === e.value),
				a: li(n() === e.active ? "active" : ""),
				o: t.id || t.name
			}), ({ e, t, a: n, o: i }, a) => {
				e !== a?.e && U(r, "id", e), t !== a?.t && U(r, "aria-selected", t), ci(r, n, a?.a), i !== a?.o && U(r, "title", i);
			}), r;
		})()
	})), B(() => ({
		e: e.id,
		t: e.label
	}), ({ e, t: n }, r) => {
		e !== r?.e && U(t, "id", e), n !== r?.t && U(t, "aria-label", n);
	}), t;
}
function Es(e) {
	let [t, n] = L(-1), r = () => t() >= 0, i = () => e.items.findIndex((t) => t.id === e.value), a = () => n(-1), o = (t) => {
		a(), t && e.onPick(t.id);
	}, s = (r) => {
		n(Math.max(0, r)), mr(() => document.getElementById(e.id + "-" + t())?.scrollIntoView({ block: "nearest" }));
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
		var n = Sa(), o = n.firstChild;
		return n._$$keydown = l, n._$$click = (e) => {
			e.currentTarget.focus({ preventScroll: !0 }), r() ? a() : s(i());
		}, W(o, () => e.displayValue ?? e.items.at(i())?.name), W(n, R(Z, { name: "down" }), null), B(() => ({
			e: e.label,
			t: e.disabled,
			a: Fo(r()),
			o: r() ? e.id : void 0,
			i: r() ? e.id + "-" + t() : void 0
		}), ({ e, t, a: r, o: i, i: a }, o) => {
			e !== o?.e && U(n, "aria-label", e), t !== o?.t && U(n, "disabled", t), r !== o?.a && U(n, "aria-expanded", r), i !== o?.o && U(n, "aria-controls", i), a !== o?.i && U(n, "aria-activedescendant", a);
		}), n;
	})(), V(() => V(() => !!r())() ? R(Ts, {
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
function Ds(e) {
	let t = e.provider, n = () => !Q().disabled.includes(t.id), r = () => Q().models[t.id] ?? "", i = kr(() => {
		let e = As()[t.id] ?? [], n = [{
			id: "",
			name: "Default"
		}];
		return r() && !e.some((e) => e.id === r()) && n.push({
			id: r(),
			name: Ps(t.id, r())
		}), n.concat(e.map(({ id: e, name: n }) => ({
			id: e,
			name: Ps(t.id, e, n)
		})));
	});
	var a = Ca(), o = a.firstChild, s = o.nextSibling, c = s.nextSibling;
	return W(s, () => t.name), W(a, R(Es, {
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
			return Ls({
				provider: t.id,
				model: r()
			});
		},
		onPick: (e) => Ss({ models: {
			...Q().models,
			[t.id]: e
		} })
	}), c), c.addEventListener("change", (e) => Cs(t, e.currentTarget.checked)), B(() => ({
		e: t.image,
		t: "Enable " + t.name,
		a: n(),
		o: n() && xs().length === 1,
		i: Pr()
	}), ({ e, t, a: n, o: r, i }, a) => {
		e !== a?.e && U(o, "src", e), t !== a?.t && U(c, "aria-label", t), n === a?.a && i || (c.checked = n), r !== a?.o && U(c, "disabled", r);
	}), a;
}
function Os() {
	var e = wa(), t = e.firstChild, n = t.firstChild, r = n.firstChild, i = n.nextSibling, a = t.nextSibling, o = a.firstChild, s = o.nextSibling, c = s.nextSibling, l = c.nextSibling, u = l.nextSibling;
	return n._$$click = () => bs(""), W(n, R(Z, { name: "back" }), r), W(i, R(z, {
		each: ws,
		children: ([e, t]) => (() => {
			var n = Ta(), r = n.firstChild, i = r.nextSibling;
			return n._$$click = () => bs(e), W(n, R(Z, { name: t }), r), W(n, e, i), B(() => $() === e ? "page" : void 0, (e) => {
				U(n, "aria-current", e);
			}), n;
		})()
	})), W(o, $), W(a, (() => {
		var e = V(() => $() === "General");
		return () => e() ? [
			Ea(),
			(() => {
				var e = Da();
				return W(e, R(Es, {
					id: "default-provider",
					label: "Default provider",
					get value() {
						return Q().provider;
					},
					get items() {
						return xs();
					},
					onPick: (e) => Ss({ provider: e })
				}), null), e;
			})(),
			(() => {
				var e = Oa(), t = e.firstChild.nextSibling;
				return t.addEventListener("blur", (e) => {
					e.currentTarget.value = String(Q().iterations);
				}), t._$$input = (e) => {
					let t = e.currentTarget;
					t.validity.valid && Number.isSafeInteger(t.valueAsNumber) && Ss({ iterations: t.valueAsNumber });
				}, B(() => Q().iterations, (e) => {
					t.value = e ?? "";
				}), e;
			})()
		] : void 0;
	})(), s), W(a, (() => {
		var e = V(() => $() === "Providers");
		return () => e() ? [ka(), R(z, {
			each: ps,
			children: (e) => R(Ds, { provider: e })
		})] : void 0;
	})(), c), W(a, (() => {
		var e = V(() => $() === "Appearance");
		return () => e() ? [
			Aa(),
			(() => {
				var e = ja(), t = e.firstChild.nextSibling;
				return t.addEventListener("change", (e) => Ss({ animate: e.currentTarget.checked })), B(() => Q().animate, (e) => {
					t.checked = e;
				}), e;
			})(),
			(() => {
				var e = Ma(), t = e.firstChild.nextSibling;
				return t.addEventListener("change", (e) => Ss({ wrap: e.currentTarget.checked })), B(() => Q().wrap, (e) => {
					t.checked = e;
				}), e;
			})()
		] : void 0;
	})(), l), W(a, (() => {
		var e = V(() => !!vs());
		return () => e() ? Na() : void 0;
	})(), u), e;
}
var ks = {
	gpt: ca,
	claude: la,
	gemini: pa,
	grok: da,
	composer: ua,
	kimi: ls,
	glm: us,
	deepseek: ds,
	muse: fs
}, [As, js] = L({}), Ms = /* @__PURE__ */ new Set();
function Ns(e, t) {
	return e === "opencode" ? t.slice(t.lastIndexOf("/") + 1) : t.replace(/^(codex|claudeAgent|cursor|antigravity)\//, "");
}
function Ps(e, t, n) {
	if (!t) return "Default";
	let r = Fs(Ns(e, t), n);
	return e === "opencode" && t.includes("/") ? r + " · " + t.slice(0, t.lastIndexOf("/")) : r;
}
function Fs(e, t) {
	return t ? t.replace(/^(opus|sonnet|haiku|fable)\b/i, "Claude $1") : /^(opus|sonnet|haiku|fable)$/.test(e) ? "Claude " + e.charAt(0).toUpperCase() + e.slice(1) : e.replace(/-\d{8}$/, "").replace(/^(claude-[a-z]+-\d+)-(\d+)/i, "$1.$2").replace(/^glm-(\d+)p(\d+)/, "glm-$1.$2").replace(/^deepseek-v(\d)(\d)/, "deepseek-V$1.$2").replace(/[-_]+/g, " ").replace(/\b[a-z]/g, (e) => e.toUpperCase()).replace(/^Gpt /, "GPT-").replace(/^Glm /, "GLM-").replace(/^Deepseek /, "DeepSeek ");
}
function Is(e) {
	return As()[e]?.find((e) => e.isDefault);
}
function Ls(e) {
	let t = e.model ? As()[e.provider]?.find((t) => t.id === e.model) : Is(e.provider);
	return Ps(e.provider, e.model || t?.id, t?.name);
}
var Rs = 150, zs = 9e5, Bs = 12e4, Vs = (e) => "looper.catalog.v1." + e, Hs = /* @__PURE__ */ new Set(["codex", "t3"]);
function Us(e) {
	try {
		let t = JSON.parse(localStorage.getItem(Vs(e)) ?? "null"), n = Date.now() - t?.timestamp;
		if (Array.isArray(t?.entries) && t.entries.every((e) => typeof e?.id == "string" && (e.name == null || typeof e.name == "string") && (e.isDefault == null || typeof e.isDefault == "boolean")) && n >= 0 && n < (t.entries.length ? zs : Bs)) return t.entries;
	} catch {
		return null;
	}
	return null;
}
async function Ws(e) {
	let t = [];
	for (let e of xs()) {
		if (!X || Hs.has(e.id)) {
			Gs(e);
			continue;
		}
		let n = Us(e.id);
		n === null ? e.id === Q().provider ? t.unshift(e) : t.push(e) : js((t) => ({
			...t,
			[e.id]: n
		}));
	}
	for (let n of t) {
		if (await new Promise((e) => setTimeout(e, Rs)), e.aborted) return;
		Q().disabled.includes(n.id) || await Gs(n);
	}
}
async function Gs(e) {
	let t = e.id;
	if (!(As()[t]?.length || Ms.has(t))) {
		Ms.add(t);
		try {
			let e = (X ? await X("models", { provider: t }) : await fetch("/api/models/" + t).then((e) => e.ok ? e.json() : [])).map((e) => typeof e == "string" ? { id: e } : e);
			if (js((n) => ({
				...n,
				[t]: e
			})), X && !Hs.has(t)) try {
				localStorage.setItem(Vs(t), JSON.stringify({
					timestamp: Date.now(),
					entries: e
				}));
			} catch {}
		} catch {
			js((e) => ({
				...e,
				[t]: []
			}));
		} finally {
			Ms.delete(t);
		}
	}
}
var Ks = (e) => e.toLowerCase().replace(/[^a-z0-9]/g, "");
function qs() {
	let [e, t] = L(null), n = () => {
		let t = Q().provider, n = e();
		return n && !Q().disabled.includes(n.provider) ? n : {
			provider: t,
			model: Q().models[t] ?? ""
		};
	}, [r, i] = L("codex"), [a, o] = L(""), [s, c] = L(!1), [l, u] = L(0), d = () => ps.find((e) => e.id === n().provider), f = kr(() => {
		if (!s()) return [];
		let e = Ks(a()), t = ps.filter((e) => e.id === r()).flatMap((t) => [{ id: "" }, ...As()[t.id] ?? []].map(({ id: e, name: n }) => ({
			id: e,
			name: Ps(t.id, e, n),
			image: ks[Ns(t.id, e).split("-").at(0) ?? ""] ?? t.image
		})).filter((t) => Ks(t.name).includes(e) || Ks(t.id).includes(e))), n = a().trim();
		return n && (r() !== "t3" || /^(codex|claudeAgent|cursor|antigravity)\/[^-]/.test(n)) && (r() !== "opencode" || /^[\w.-]+\/[^/-][^/]*(?:\/[^/]+)*$/.test(n)) && /^[\w][\w.:/@+[\]-]*$/.test(n) && !t.some((t) => t.id === n || Ks(t.name) === e) && t.push({
			id: n,
			name: "Use “" + n + "”",
			image: ps.find((e) => e.id === r()).image
		}), t;
	}), p = () => Math.min(l(), f().length - 1), m = () => document.querySelector("#model-trigger"), h = () => document.getElementById("model-menu"), g = () => document.querySelector("#model-search"), _ = () => {
		let e = h();
		if (!e || e.hidden) return;
		let t = m().getBoundingClientRect(), n = window.visualViewport, r = n?.offsetTop ?? 0, i = r + (n?.height ?? document.documentElement.clientHeight), a = document.querySelector(".native.mac .mast")?.getBoundingClientRect().bottom ?? 0, o = t.top - Math.max(r, a) - 18, s = i - t.bottom - 18, c = o > s && s < 340;
		e.style.left = Math.max(10, Math.min(t.left, document.documentElement.clientWidth - e.offsetWidth - 10)) + "px", e.style.top = (c ? t.top - 7 : t.bottom + 7) + "px", e.style.transform = c ? "translateY(-100%)" : "none", e.style.height = Math.max(0, Math.min(340, c ? o : s)) + "px";
	}, v = (e) => {
		c(!1), e && m().focus({ preventScroll: !0 });
	}, y = () => {
		let e = document.getElementById("model-row-" + p());
		if (!e) return;
		let t = e.parentElement;
		e.offsetTop < t.scrollTop ? t.scrollTop = e.offsetTop : e.offsetTop + e.offsetHeight > t.scrollTop + t.clientHeight && (t.scrollTop = e.offsetTop + e.offsetHeight - t.clientHeight);
	}, b = (e) => {
		i(e.id), o(""), u(0), Gs(e), mr(() => {
			_(), g().focus({ preventScroll: !0 }), document.getElementById("model-list").scrollTop = 0, (e.id === n().provider || Q().models[e.id]) && (u(Math.max(0, f().findIndex((t) => t.id === (e.id === n().provider ? n().model : Q().models[e.id])))), mr(y));
		});
	}, x = (e) => {
		t({
			provider: r(),
			model: e.id
		}), v(!0);
	}, ee = (e) => {
		if (e.key === "Escape") {
			e.preventDefault(), v(!0);
			return;
		}
		if (e.key === "Enter") {
			e.preventDefault();
			let t = f().at(p());
			!e.isComposing && t && x(t);
			return;
		}
		let t = f().length - 1, n = {
			ArrowDown: p() === t ? 0 : p() + 1,
			ArrowUp: p() <= 0 ? t : p() - 1,
			Home: 0,
			End: t
		}[e.key];
		n == null || t < 0 || a() && ["Home", "End"].includes(e.key) || (e.preventDefault(), u(n), mr(y));
	};
	mr(() => {
		let e = new AbortController();
		for (let t of [window, window.visualViewport]) for (let n of ["scroll", "resize"]) t?.addEventListener(n, _, {
			passive: !0,
			signal: e.signal
		});
		for (let t of ["pointerdown", "focusin"]) document.addEventListener(t, (e) => {
			s() && e.target instanceof Node && !h()?.contains(e.target) && !m().contains(e.target) && v(!1);
		}, { signal: e.signal });
		return () => e.abort();
	});
	var S = Pa(), C = S.firstChild, w = C.nextSibling, T = w.nextSibling, E = T.firstChild, te = E.nextSibling, ne = T.nextSibling, re = ne.firstChild, ie = re.nextSibling.firstChild, D = ie.firstChild, ae = ie.nextSibling, oe = ae.firstChild, se = oe.nextSibling;
	return T._$$click = () => {
		s() ? v(!0) : (c(!0), b(d()));
	}, W(te, () => Ls(n())), W(T, R(Z, { name: "down" }), null), ne._$$keydown = (e) => {
		e.key === "Escape" && v(!0), e.key === "Tab" && !e.shiftKey && e.target === g() && (e.preventDefault(), h()?.querySelector(".sources button")?.focus());
	}, W(re, R(z, {
		get each() {
			return xs();
		},
		children: (e) => (() => {
			var t = Fa(), n = t.firstChild;
			return t._$$click = () => b(e), B(() => ({
				e: e.name,
				t: e.name,
				a: Fo(r() === e.id),
				o: e.image
			}), ({ e, t: r, a: i, o: a }, o) => {
				e !== o?.e && U(t, "title", e), r !== o?.t && U(t, "aria-label", r), i !== o?.a && U(t, "aria-pressed", i), a !== o?.o && U(n, "src", a);
			}), t;
		})()
	})), W(ie, R(Z, { name: "search" }), D), D._$$keydown = ee, D._$$input = (e) => {
		o(e.currentTarget.value), u(0), document.getElementById("model-list").scrollTop = 0;
	}, W(ae, R(z, {
		get each() {
			return f();
		},
		children: (e, t) => (() => {
			var i = Ia(), a = i.firstChild, o = a.nextSibling;
			return i._$$click = () => x(e), i._$$mousedown = (e) => e.preventDefault(), i._$$mousemove = () => u(t()), W(o, () => e.name), W(i, (() => {
				var t = V(() => n().provider === r() && e.id === n().model);
				return () => t() ? R(Z, { name: "check" }) : void 0;
			})(), null), B(() => ({
				e: "model-row-" + t(),
				t: Fo(n().provider === r() && e.id === n().model),
				a: li(p() === t() ? "active" : ""),
				o: e.id || e.name,
				i: e.image
			}), ({ e, t, a: n, o: r, i: o }, s) => {
				e !== s?.e && U(i, "id", e), t !== s?.t && U(i, "aria-selected", t), ci(i, n, s?.a), r !== s?.o && U(i, "title", r), o !== s?.i && U(a, "src", o);
			}), i;
		})()
	}), oe), W(ae, (() => {
		var e = V(() => !(As()[r()] && As()[r()].length && f().length));
		return () => e() ? (() => {
			var e = La();
			return W(e, (() => {
				var e = V(() => !As()[r()]);
				return () => e() ? "Loading models…" : V(() => !As()[r()].length)() ? r() === "t3" || r() === "opencode" ? "Enter a provider/model ID above." : "No catalog available. Enter a model ID above." : "No matching models";
			})()), e;
		})() : void 0;
	})(), se), B(() => ({
		e: n().provider,
		t: n().model || (n().provider === "t3" ? Is("t3")?.id : "") || "",
		a: Fo(s()),
		o: "Model, " + d().name + ", " + Ls(n()),
		i: d().name + " · " + Ls(n()),
		n: d().image,
		s: !s(),
		h: Fo(s()),
		r: p() >= 0 ? "model-row-" + p() : void 0,
		d: a(),
		l: Pr()
	}), ({ e, t, a: n, o: r, i, n: a, s: o, h: s, r: c, d: l, l: u }, d) => {
		e === d?.e && u || (C.value = e ?? ""), t === d?.t && u || (w.value = t ?? ""), n !== d?.a && U(T, "aria-expanded", n), r !== d?.o && U(T, "aria-label", r), i !== d?.i && U(T, "title", i), a !== d?.n && U(E, "src", a), o !== d?.s && U(ne, "hidden", o), s !== d?.h && U(D, "aria-expanded", s), c !== d?.r && U(D, "aria-activedescendant", c), l === d?.d && u || (D.value = l ?? "");
	}), S;
}
var Js = [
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
], Ys = /* @__PURE__ */ new Map();
function Xs() {
	let e = () => Jo().find((e) => e.selected)?.path ?? G()?.project ?? "", [t, n] = L(Ys.get(e()) ?? ""), [r, i] = L();
	var a = Ra(), o = a.firstChild, s = o.nextSibling, c = s.firstChild, l = c.nextSibling, u = l.firstChild, d = u.firstChild, f = d.nextSibling, p = s.nextSibling;
	return a.addEventListener("submit", (n) => {
		if (n.preventDefault(), !t().trim() || K() || Ko()) return;
		Ys.delete(e());
		let r = new FormData(n.currentTarget), i = [
			"--provider",
			String(r.get("provider") ?? ""),
			"--experiments",
			String(Q().iterations)
		], a = String(r.get("model") ?? "").trim();
		a && i.push("--model", a), os("Drafting plan", "init", ...i, "--", t().trim());
	}), W(a, R(aa, { get paused() {
		return !Q().animate || !!$();
	} }), o), c._$$keydown = (e) => {
		e.key === "Enter" && (e.metaKey || e.ctrlKey) && !e.isComposing && !K() && (e.preventDefault(), e.currentTarget.form?.requestSubmit());
	}, c._$$input = (e) => n(e.currentTarget.value), fi(() => (e) => {
		i(e);
	}, c), W(l, R(qs, {}), u), W(u, () => K() || "Draft plan", d), W(u, R(Z, { name: "forward" }), f), W(p, (() => {
		var e = V(() => !t().trim());
		return () => e() ? R(z, {
			each: Js,
			children: (e) => (() => {
				var t = Ba(), i = t.firstChild, a = i.nextSibling;
				return t._$$click = () => {
					n(e.text), r()?.focus();
				}, W(t, R(Z, { get name() {
					return e.icon;
				} }), i), W(t, () => e.label, a), t;
			})()
		}) : (() => {
			var e = za();
			return W(e, () => navigator.platform.startsWith("Mac") ? "⌘" : "Ctrl", e.firstChild), e;
		})();
	})()), B(() => ({
		e: t(),
		t: !!K(),
		a: !!K() || !t().trim() || Ko(),
		o: Pr()
	}), ({ e, t, a: n, o: r }, i) => {
		e === i?.e && r || (c.value = e ?? ""), t !== i?.t && U(c, "readonly", t), n !== i?.a && U(u, "disabled", n);
	}), a;
}
var Zs = new Intl.NumberFormat("en-US", {
	notation: "compact",
	maximumSignificantDigits: 4
});
function Qs(e) {
	let [t, n] = L(), r = kr(() => {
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
	var a = Va();
	return W(a, (() => {
		var a = V(() => !!r().points.length);
		return () => a() ? [(() => {
			var a = Ha(), o = a.firstChild, s = o.firstChild.nextSibling, c = o.nextSibling, l = c.nextSibling, u = l.firstChild;
			return a._$$pointermove = (e) => {
				let t = e.currentTarget.getBoundingClientRect(), i = 100 * (e.clientX - t.left) / t.width;
				n(r().points.reduce((e, t) => Math.abs(t.x - i) < Math.abs(e.x - i) ? t : e).index);
			}, a.addEventListener("pointerleave", () => n(void 0)), W(c, R(z, {
				get each() {
					return r().points;
				},
				children: (n) => (() => {
					var r = Wa(), i = r.firstChild, a = i.firstChild, o = a.nextSibling;
					return r._$$click = () => {
						if (n.index > 0) {
							let e = document.getElementById("iteration-" + n.index);
							e?.focus({ preventScroll: !0 }), e?.click();
						}
					}, W(i, (() => {
						var e = V(() => !!n.index);
						return () => e() ? "#" + n.index : "Baseline";
					})(), a), W(i, () => Lo(n.value), o), B(() => ({
						e: n.index ? "pointer" : "crosshair",
						t: n.x + "%",
						a: n.y + "%",
						o: n.index === (t() ?? e.focused) ? 5 : 3.5,
						i: n.accepted ? "var(--accent)" : "var(--faint)",
						n: n.accepted ? "var(--accent)" : "var(--bg)"
					}), ({ e, t, a: n, o: i, i: a, n: o }, s) => {
						e !== s?.e && ui(r, "cursor", e), t !== s?.t && U(r, "cx", t), n !== s?.a && U(r, "cy", n), i !== s?.o && U(r, "r", i), a !== s?.i && U(r, "stroke", a), o !== s?.n && U(r, "fill", o);
					}), r;
				})()
			})), W(a, R(Nr, {
				get when() {
					return i();
				},
				children: (e) => (() => {
					var t = Ga(), n = t.firstChild, r = n.firstChild, i = r.nextSibling, a = i.nextSibling.nextSibling, o = a.nextSibling;
					return W(n, (() => {
						var t = V(() => !!e().index);
						return () => t() ? "#" + e().index : "Baseline";
					})(), r), W(n, () => Lo(e().value), i), W(n, () => Y().method.unit, a), W(n, (() => {
						var t = V(() => e().index > 0);
						return () => t() && " · " + e().outcome;
					})(), o), B(() => ({
						e: e().x + "%",
						t: li(e().x > 50 ? "flip" : "")
					}), ({ e, t: r }, i) => {
						e !== i?.e && ui(t, "left", e), ci(n, r, i?.t);
					}), t;
				})()
			}), l), W(u, () => Zs.format(r().high)), W(l, (() => {
				var e = V(() => r().low !== r().high);
				return () => e() ? (() => {
					var e = xa();
					return W(e, () => Zs.format(r().low)), e;
				})() : void 0;
			})(), null), B(() => r().path, (e) => {
				U(s, "d", e);
			}), a;
		})(), (() => {
			var e = Ua(), t = e.firstChild.nextSibling, n = t.nextSibling;
			return W(e, (() => {
				var e = V(() => !!r().points.some((e) => !e.accepted));
				return () => e() ? Ka() : void 0;
			})(), t), W(e, (() => {
				var e = V(() => !!J().count);
				return () => e() ? (() => {
					var e = qa();
					return W(e, () => J().count, null), e;
				})() : void 0;
			})(), n), e;
		})()] : (() => {
			var e = xa();
			return W(e, () => J().status === "running" ? "Measuring baseline…" : "Waiting for baseline"), e;
		})();
	})()), a;
}
var $s = [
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
function ec() {
	let [e, t] = L(), n = () => G().action, r = () => J().status === "running", i = () => J().phase === "orchestrator" ? Y().agents.orchestrator ?? Y().agents.experiment : Y().agents.experiment, a = () => ps.find((e) => e.id === i().provider);
	var o = Ja(), s = o.firstChild, c = s.firstChild, l = c.firstChild, u = l.firstChild, d = u.nextSibling, f = d.nextSibling, p = f.nextSibling, m = l.nextSibling, h = c.nextSibling, g = h.firstChild, _ = g.nextSibling, v = s.nextSibling, y = v.firstChild, b = y.firstChild, x = b.firstChild.nextSibling.firstChild, ee = x.nextSibling, S = b.nextSibling, C = S.firstChild.nextSibling, w = C.firstChild, T = w.nextSibling, E = S.nextSibling, te = v.nextSibling, ne = te.firstChild, re = te.nextSibling, ie = re.firstChild.nextSibling, D = ie.firstChild, ae = D.nextSibling, oe = re.nextSibling, se = oe.nextSibling;
	return W(d, () => J().status || "Draft"), W(l, R(Nr, {
		get when() {
			return a();
		},
		children: (e) => (() => {
			var t = Ya();
			return B(() => ({
				e: e().image,
				t: e().name
			}), ({ e, t: n }, r) => {
				e !== r?.e && U(t, "src", e), n !== r?.t && U(t, "alt", n);
			}), t;
		})()
	}), f), W(l, () => Ls(i()), p), W(p, () => G().elapsed), W(m, () => Y().objective), h._$$click = () => os(Io[n()], n()), W(h, (() => {
		var e = V(() => !!r());
		return () => e() ? Xa() : void 0;
	})(), g), W(h, () => K() || Io[n()], _), W(o, (() => {
		var e = V(() => !!J().message);
		return () => e() ? (() => {
			var e = Za();
			return W(e, () => J().message), e;
		})() : void 0;
	})(), v), W(x, () => Lo(J().score?.mean)), W(ee, () => Y().method.unit), W(y, (() => {
		var e = V(() => G().gain !== "—");
		return () => e() ? (() => {
			var e = Qa(), t = e.firstChild, n = t.nextSibling;
			return W(e, R(Z, { get name() {
				return Y().method.direction === "minimize" ? "fall" : "rise";
			} }), t), W(e, () => G().gain, n), e;
		})() : void 0;
	})(), S), W(C, () => Lo(J().initial?.mean), w), W(C, () => Y().method.unit, T), W(y, (() => {
		var e = V(() => Y().method.target != null);
		return () => e() ? (() => {
			var e = $a(), t = e.firstChild.nextSibling, n = t.firstChild, r = n.nextSibling;
			return W(t, () => Lo(Y().method.target), n), W(t, () => Y().method.unit, r), e;
		})() : void 0;
	})(), E), W(v, R(Qs, { get focused() {
		return e();
	} }), null), W(te, R(z, {
		each: $s,
		children: (e) => (() => {
			var t = Ta(), n = t.firstChild, r = n.nextSibling;
			return t._$$click = () => os(e.name, e.name.toLowerCase()), W(t, R(Z, { get name() {
				return e.icon;
			} }), n), W(t, () => e.name, r), B(() => !!K(), (e) => {
				U(t, "disabled", e);
			}), t;
		})()
	}), ne), ne._$$click = () => {
		confirm("Archive this objective and keep its history?") && os("Archive", "archive");
	}, W(ne, R(Z, { name: "archive" })), W(ie, () => J().count, D), W(ie, () => Y().budget.experiments, ae), W(o, (() => {
		var e = V(() => !!(r() || J().pending));
		return () => e() ? (() => {
			var e = eo(), t = e.firstChild, n = t.nextSibling, i = n.nextSibling;
			return W(t, (() => {
				var e = V(() => !!J().pending);
				return () => e() ? "#" + (J().count + 1) : "—";
			})()), W(n, () => J().pending?.idea.hypothesis || (J().phase === "orchestrator" ? "Choosing the next change" : J().initial ? "Preparing the next measurement" : "Establishing the baseline")), W(i, (() => {
				var e = V(() => !!r());
				return () => e() ? V(() => J().phase === "verification")() ? "Measuring" : J().phase === "orchestrator" ? "Planning" : "Running" : "Pending";
			})()), e;
		})() : void 0;
	})(), oe), W(o, R(z, {
		get each() {
			return Go();
		},
		keyed: (e) => e.id,
		get fallback() {
			return V(() => !!r())() ? null : to();
		},
		children: (e) => (() => {
			var n = no(), r = n.firstChild, i = r.nextSibling, a = i.nextSibling, o = a.nextSibling, s = o.firstChild, c = s.nextSibling;
			return n._$$click = () => os("Iteration " + e().id, "experiment", "show", String(e().id)), n.addEventListener("blur", () => t(void 0)), n.addEventListener("focus", () => t(e().id)), W(r, () => e().id, null), W(i, () => e().hypothesis), W(a, () => e().outcome), W(o, () => Lo(e().reading?.mean), s), W(o, (() => {
				var t = V(() => !!e().reading);
				return () => t() ? Y().method.unit : e().reading;
			})(), c), B(() => ({
				e: "iteration-" + e().id,
				t: !!K(),
				a: li(e().outcome)
			}), ({ e, t, a: r }, i) => {
				e !== i?.e && U(n, "id", e), t !== i?.t && U(n, "disabled", t), ci(a, r, i?.a);
			}), n;
		})()
	}), se), B(() => ({
		e: Fo(r()),
		t: li(J().status),
		a: li(r() ? "stop" : "primary"),
		o: !!K(),
		i: !!K() || r()
	}), ({ e, t, a: n, o: r, i }, a) => {
		e !== a?.e && U(o, "data-running", e), ci(u, t, a?.t), ci(h, n, a?.a), r !== a?.o && U(h, "disabled", r), i !== a?.i && U(ne, "disabled", i);
	}), o;
}
var tc = (e, t) => Lo(e) + " " + t + (e === 1 ? "" : "s");
function nc(e) {
	let t = () => e.plan.method;
	var n = ro(), r = n.firstChild, i = r.nextSibling, a = i.firstChild.nextSibling, o = a.firstChild, s = o.nextSibling, c = a.nextSibling.nextSibling, l = c.firstChild, u = l.nextSibling, d = u.nextSibling, f = c.nextSibling.nextSibling, p = f.firstChild, m = p.nextSibling, h = f.nextSibling.nextSibling, g = h.firstChild, _ = g.nextSibling, v = h.nextSibling, y = v.nextSibling, b = y.firstChild, x = y.nextSibling.nextSibling, ee = x.nextSibling.nextSibling, S = i.nextSibling, C = S.firstChild, w = C.nextSibling;
	return W(r, () => e.plan.objective), W(a, () => ps.find((t) => t.id === e.plan.agents.experiment.provider)?.name, o), W(a, () => Ls(e.plan.agents.experiment), s), W(c, () => t().direction === "maximize" ? "Maximize" : "Minimize", l), W(c, () => t().unit, u), W(c, (() => {
		var e = V(() => t().target != null);
		return () => e() ? " · target " + Lo(t().target) : "";
	})(), d), W(f, () => tc(e.plan.budget.experiments, "iteration"), p), W(f, () => tc(e.plan.budget.seconds, "second"), m), W(h, () => tc(t().samples, "sample"), g), W(h, () => tc(t().warmups, "warmup"), _), W(i, (() => {
		var e = V(() => !!t().setup);
		return () => e() ? [io(), (() => {
			var e = ao();
			return W(e.firstChild, () => t().setup), e;
		})()] : void 0;
	})(), v), W(b, () => t().metric), W(x, R(z, {
		get each() {
			return t().checks;
		},
		fallback: "None",
		children: (e) => (() => {
			var t = oo();
			return W(t, e), t;
		})()
	})), W(ee, R(z, {
		get each() {
			return t().protect;
		},
		fallback: "None",
		children: (e) => (() => {
			var t = oo();
			return W(t, e), t;
		})()
	})), W(n, (() => {
		var e = V(() => !!(t().rationale && t().rationale !== "User supplied"));
		return () => e() ? (() => {
			var e = Za();
			return W(e, () => t().rationale), e;
		})() : void 0;
	})(), S), W(C, R(Z, { name: "down" }), null), W(w, () => JSON.stringify(e.plan, null, 2)), n;
}
function rc() {
	let e = kr(() => Pi(q()?.text ?? "")), [t, n] = L(0), [r, i] = L(/* @__PURE__ */ new Set()), [a, o] = L(!1), [s, c] = L(!1), l = () => e().at(t()), u = kr(() => e().reduce((e, t) => ({
		added: e.added + t.added,
		removed: e.removed + t.removed
	}), {
		added: 0,
		removed: 0
	}));
	var d = so(), f = d.firstChild, p = f.firstChild, m = p.nextSibling, h = m.firstChild, g = f.nextSibling, _ = g.nextSibling, v = _.firstChild, y = v.firstChild, b = y.firstChild, x = b.nextSibling, ee = x.nextSibling, S = ee.nextSibling, C = y.nextSibling;
	return p._$$click = as, W(p, R(Z, { name: "back" })), W(h, () => Y().objective), W(m, (() => {
		var e = V(() => J().best === q()?.apply);
		return () => e() ? (() => {
			var e = co(), t = e.firstChild, n = t.nextSibling, r = n.nextSibling.nextSibling, i = r.nextSibling;
			return W(e, () => Lo(J().initial?.mean), t), W(e, () => Lo(J().score?.mean), n), W(e, () => Y().method.unit, r), W(e, (() => {
				var e = V(() => G()?.gain !== "—");
				return () => e() ? [
					" ",
					"· ",
					V(() => G()?.gain),
					" improvement"
				] : void 0;
			})(), i), e;
		})() : lo();
	})(), null), W(f, (() => {
		var e = V(() => !q()?.applied);
		return () => e() ? V(() => V(() => J().best === q()?.apply)() ? V(() => V(() => !s())() ? (() => {
			var e = po();
			return e._$$click = () => c(!0), B(() => !!K(), (t) => {
				U(e, "disabled", t);
			}), e;
		})() : (() => {
			var e = mo();
			return e._$$click = () => c(!1), B(() => !!K(), (t) => {
				U(e, "disabled", t);
			}), e;
		})()) : (() => {
			var e = fo();
			return e._$$click = () => {
				o(!1), n(0), i(/* @__PURE__ */ new Set()), c(!1), os("Review changes", "diff");
			}, B(() => !!K(), (t) => {
				U(e, "disabled", t);
			}), e;
		})()) : uo();
	})(), null), W(d, (() => {
		var t = V(() => !(!s() || q()?.applied || J().best !== q()?.apply));
		return () => t() ? (() => {
			var t = ho(), n = t.firstChild, i = n.firstChild.nextSibling, a = i.nextSibling.nextSibling, o = a.nextSibling.nextSibling, s = n.nextSibling;
			return W(n, () => tc(e().length, "file"), i), W(a, () => G()?.project), W(n, (() => {
				var t = V(() => e().length > 1 && r().size < e().length);
				return () => t() ? [
					" ",
					"· ",
					V(() => e().length - r().size),
					" unviewed"
				] : void 0;
			})(), o), s._$$click = () => {
				let e = q()?.apply;
				e && os("Apply", "apply", "--expected", e);
			}, W(s, () => K() || "Confirm apply"), B(() => !!K(), (e) => {
				U(s, "disabled", e);
			}), t;
		})() : void 0;
	})(), g), W(d, (() => {
		var e = V(() => !!Bo());
		return () => e() ? (() => {
			var e = go();
			return W(e, Bo), e;
		})() : void 0;
	})(), _), W(_, (() => {
		var i = V(() => e().length > 1);
		return () => i() ? (() => {
			var i = _o(), a = i.firstChild, o = a.firstChild, s = o.firstChild, c = o.nextSibling, l = c.nextSibling, d = a.nextSibling, f = d.firstChild, p = f.nextSibling;
			return W(o, () => tc(e().length, "file"), s), W(c, () => u().added, null), W(l, () => u().removed, null), W(d, () => r().size, f), W(d, () => e().length, p), W(i, R(z, {
				get each() {
					return e();
				},
				children: (e, i) => (() => {
					var a = vo(), o = a.firstChild;
					return a._$$click = () => {
						n(i()), document.querySelector(".patch-scroll")?.scrollTo(0, 0);
					}, W(a, R(Z, { get name() {
						return r().has(i()) ? "check" : "file";
					} }), o), W(o, () => e.path), B(() => ({
						e: Fo(i() === t()),
						t: e.path
					}), ({ e, t }, n) => {
						e !== n?.e && U(a, "aria-current", e), t !== n?.t && U(a, "title", t);
					}), a;
				})()
			}), null), i;
		})() : void 0;
	})(), v), W(b, () => l().path), W(x, () => l().added, null), W(ee, () => l().removed, null), S._$$click = () => o(!a()), W(y, (() => {
		var n = V(() => e().length > 1);
		return () => n() ? (() => {
			var e = yo(), n = e.firstChild;
			return n.addEventListener("change", (e) => {
				let n = new Set(r());
				e.currentTarget.checked ? n.add(t()) : n.delete(t()), i(n);
			}), B(() => r().has(t()), (e) => {
				n.checked = e;
			}), e;
		})() : void 0;
	})(), null), W(C, (() => {
		var e = V(() => !a() && l().rows.length < 5e3);
		return () => e() ? (() => {
			var e = bo();
			return W(e, R(z, {
				get each() {
					return l().rows;
				},
				children: (e) => (() => {
					var t = So(), n = t.firstChild, r = n.nextSibling, i = r.nextSibling;
					return W(n, () => e.before), W(r, () => e.after), W(i, () => e.line), B(() => li(e.kind), (e, n) => {
						ci(t, e, n);
					}), t;
				})()
			})), e;
		})() : (() => {
			var e = xo();
			return W(e, () => l().section), e;
		})();
	})()), B(() => ({
		e: q()?.apply?.toString(),
		t: l().path,
		a: Fo(a())
	}), ({ e, t, a: n }, r) => {
		e !== r?.e && U(h, "title", e), t !== r?.t && U(b, "title", t), n !== r?.a && U(S, "aria-pressed", n);
	}), d;
}
function ic() {
	var e = Co(), t = e.firstChild;
	return e.addEventListener("cancel", as), fi(() => (e) => {
		mr(() => e.showModal());
	}, e), W(e, (() => {
		var e = V(() => !q()?.apply);
		return () => e() ? [
			" ",
			(() => {
				var e = wo(), t = e.firstChild, n = t.nextSibling;
				return W(t, () => q()?.title), n._$$click = as, e;
			})(),
			R(Nr, {
				get when() {
					return q()?.plan;
				},
				get fallback() {
					var e = xo();
					return W(e, () => q()?.text), e;
				},
				children: (e) => R(nc, { get plan() {
					return e();
				} })
			}),
			R(Nr, {
				get when() {
					return Bo();
				},
				get children() {
					var e = go();
					return W(e, Bo), e;
				}
			}),
			(() => {
				var e = To();
				return W(e, (() => {
					var e = V(() => !!(q()?.digest && q()?.digest !== J().approved));
					return () => e() ? [(() => {
						var e = Eo();
						return e._$$click = () => {
							let e = prompt("What should the verifier change?");
							e && os("Revising", "revise", e);
						}, B(() => !!K(), (t) => {
							U(e, "disabled", t);
						}), e;
					})(), (() => {
						var e = Do();
						return e._$$click = () => {
							let e = q()?.digest;
							if (e) return os("Approve", "approve", e);
						}, W(e, () => K() || "Approve plan"), B(() => !!K(), (t) => {
							U(e, "disabled", t);
						}), e;
					})()] : void 0;
				})()), e;
			})()
		] : R(rc, {});
	})(), t), B(() => ({
		e: li(q()?.apply ? "review-window" : ""),
		t: q()?.title
	}), ({ e: t, t: n }, r) => {
		ci(e, t, r?.e), n !== r?.t && U(e, "aria-label", n);
	}), e;
}
var ac = /* @__PURE__ */ new Set([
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
function oc() {
	let e = document.querySelector(".mast"), t = { inset: -1 }, n = new ResizeObserver(() => {
		let n = e.querySelector(".mast-actions"), r = n ? Math.ceil(innerWidth - n.getBoundingClientRect().left) : 0;
		r !== t.inset && (t.inset = r, X?.("set_header_inset", { inset: r }));
	});
	return n.observe(e.querySelector("b")), n;
}
function sc() {
	return mr(() => {
		let e = new AbortController(), t = {
			capture: !0,
			signal: e.signal
		}, n = document.documentElement;
		X && (n.classList.add("native"), n.classList.toggle("mac", navigator.platform.startsWith("Mac")), document.addEventListener("keydown", (e) => {
			(e.metaKey || e.ctrlKey) && !$() && e.key.toLowerCase() === "o" && (e.preventDefault(), ts());
		}, t)), document.addEventListener("pointerdown", () => n.classList.add("pointer-focus"), t), document.addEventListener("keydown", (e) => {
			e.key === "," && (e.metaKey || e.ctrlKey) && !q() && !Ko() ? (e.preventDefault(), document.querySelector(".settings-button")?.focus(), bs("General")) : e.key === "Escape" && $() && !document.querySelector(".setting-options") && bs(""), (ac.has(e.key) || e.target instanceof Element && e.target.matches("[role=\"combobox\"]")) && n.classList.remove("pointer-focus");
		}, t);
		let r = X && n.classList.contains("mac") ? oc() : null;
		rs().finally(() => {
			e.signal.aborted || Ws(e.signal);
		});
		let i = setInterval(() => {
			document.hidden || K() || Ko() || G() === null || rs();
		}, 2e3);
		return () => {
			clearInterval(i), r?.disconnect(), e.abort(), n.classList.remove("pointer-focus");
		};
	}), [
		(() => {
			var e = Oo(), t = e.firstChild, n = t.firstChild, r = t.nextSibling, i = r.firstChild;
			return W(t, R(Zi, {}), n), W(r, (() => {
				var e = V(() => !$());
				return () => e() ? X ? V(() => V(() => !!(G() || Ho()))() ? [(() => {
					var e = Ao();
					return e._$$click = () => {
						Ss({ sidebar: !Xo() });
					}, W(e, R(Z, { name: "sidebar" })), B(() => Fo(Xo()), (t) => {
						U(e, "aria-expanded", t);
					}), e;
				})(), (() => {
					var e = jo(), t = e.firstChild, n = t.nextSibling;
					return W(e, R(Z, { name: "folder" }), t), W(e, R(Es, {
						id: "repo-menu",
						label: "Switch repository",
						get value() {
							return Jo().find((e) => e.selected)?.path ?? "";
						},
						get displayValue() {
							return G()?.project || "Open repository";
						},
						get disabled() {
							return Ko() || !!K();
						},
						get items() {
							return [...Qo().map((e) => ({
								id: e.path,
								name: $o(e.path) ?? e.path,
								description: e.objective ? [e.status, e.gain].join(" · ") : void 0
							})), {
								id: "",
								name: "Open repository…"
							}];
						},
						onPick: (e) => {
							e && Jo().some((t) => t.selected && t.path === e) || ts(e);
						}
					}), n), e;
				})()] : void 0) : (() => {
					var e = Mo(), t = e.firstChild, n = t.nextSibling;
					return W(e, R(Z, { name: "folder" }), t), W(t, () => G()?.project), W(n, (() => {
						var e = V(() => !!Ho());
						return () => e() ? "Offline" : G() ? "Local" : "Connecting";
					})()), B(() => li(Ho() ? "connection offline" : "connection"), (e, t) => {
						ci(n, e, t);
					}), e;
				})() : void 0;
			})(), i), i._$$click = () => bs($() ? "" : "General"), W(i, R(Z, { name: "settings" })), B(() => ({
				e: X && navigator.platform.startsWith("Mac") ? "false" : "deep",
				t: Fo(!!$()),
				a: Ko()
			}), ({ e: t, t: n, a: r }, a) => {
				t !== a?.e && U(e, "data-tauri-drag-region", t), n !== a?.t && U(i, "aria-pressed", n), r !== a?.a && U(i, "disabled", r);
			}), e;
		})(),
		V(() => V(() => !!$())() ? R(Os, {}) : void 0),
		(() => {
			var e = ko(), t = e.firstChild, n = t.firstChild, r = n.nextSibling;
			return W(e, (() => {
				var e = V(() => !!(X && Jo().length > 0));
				return () => e() ? R(es, {}) : void 0;
			})(), t), W(t, (() => {
				var e = V(() => !!(Ho() || Bo()));
				return () => e() ? (() => {
					var e = go();
					return W(e, () => Ho() || Bo()), e;
				})() : void 0;
			})(), n), W(t, (() => {
				var e = V(() => !!G());
				return () => e() ? [R(Nr, {
					get when() {
						return Y();
					},
					get fallback() {
						return R(Xs, {});
					},
					get children() {
						return R(ec, {});
					}
				}), R(Nr, {
					get when() {
						return q();
					},
					get children() {
						return R(ic, {});
					}
				})] : R(Nr, {
					get when() {
						return X && G() === null;
					},
					get fallback() {
						return Po();
					},
					get children() {
						var e = No(), t = e.firstChild, n = t.nextSibling, r = n.firstChild, i = r.nextSibling;
						return W(e, R(aa, { get paused() {
							return !Q().animate || !!$();
						} }), t), n._$$click = () => ts(), W(n, R(Z, { name: "folder" }), r), W(i, () => navigator.platform.startsWith("Mac") ? "⌘ O" : "Ctrl O"), B(() => Ko(), (e) => {
							U(n, "disabled", e);
						}), e;
					}
				});
			})(), r), B(() => ({
				e: !!$(),
				t: li(Q().wrap ? "workspace" : "workspace nowrap")
			}), ({ e: t, t: n }, r) => {
				t !== r?.e && U(e, "hidden", t), ci(e, n, r?.t);
			}), e;
		})()
	];
}
qr(sc, document.querySelector("main")), Yr([
	"click",
	"mousedown",
	"mousemove",
	"keydown",
	"input",
	"pointermove"
]);
