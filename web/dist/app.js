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
		S ||= [e], A();
	}
}
function te(e) {
	let t = S;
	if (S = void 0, t && !e) throw t[0];
}
function C(e, t = !1, n) {
	let r = e.R;
	if (r & 64) return;
	t && (n || e.T === null || e.T.me === null && e.T.Le === null || C(e, !1, !0), e.R = r | 64, e.X && (Jt(e), (e.m & 1 && e.T?.Re != null || r & 2048 || j.length) && A()));
	let i = n ? e.T.me : e.pe;
	for (n ? e.T.me = null : e.pe = null; i;) i.l &= -33, At(i, O), zt(i), i.Me = i, C(i, !0), i = i.Ge;
	if (n || (e.be = 0), t && !n && !(r & 32) && e._parent !== null && !(e._parent.R & 64)) {
		let t = e.Me, n = e.Ge;
		t === null ? e._parent.pe = n : t.Ge = n, n !== null && (n.Me = t), e.Me = null;
	}
	if (w(e, n), t && e.ze) {
		let t = e.ze;
		e.ze = void 0, ee(t);
	}
}
function ne(e, t) {
	let n = e.pe;
	t.Me = null, t.Ge = n, n !== null && (n.Me = t), e.pe = t;
}
function w(e, t) {
	let n = t ? e.T.Le : e.ke;
	if (n) {
		if (t ? e.T.Le = null : e.ke = null, Array.isArray(n)) for (let e = n.length - 1; e >= 0; e--) ee(n[e]);
		else ee(n);
	}
}
function re(e, t) {
	for (; e.l & 4 && e._parent;) e = e._parent;
	if (e.id != null) return oe(e.id, t ? e.be++ : e.be);
	throw Error();
}
function ie(e) {
	return re(e, !0);
}
function ae(e, t, n) {
	return e?.id ?? (t ? n?.id : n?.id == null ? void 0 : ie(n));
}
function oe(e, t) {
	let n = t.toString(36), r = n.length - 1;
	return e + (r ? String.fromCharCode(64 + r) : "") + n;
}
function se() {
	return P;
}
function ce(e, t = P) {
	return t && (t.ke ? Array.isArray(t.ke) ? t.ke.push(e) : t.ke = [t.ke, e] : t.ke = e), e;
}
function le(e = !0) {
	C(this, e), S && !M.Y && te();
}
function ue(e) {
	let t = P, n = e?.transparent ?? !1, r = {
		id: ae(e, n, t),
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
		dispose: le
	};
	return t && ne(t, r), r;
}
function de(e, t) {
	let n = ue(t);
	return er(n, e, le.bind(n, !0));
}
// node_modules/@solidjs/signals/dist/prod/core/scheduler.js
var fe = null, pe = null, me = null, he = null, ge = null, _e = null, ve = null, ye = null, be = null, xe = null, Se = null, Ce = null, we = null, Te = null, Ee = null, De = null, Oe = null, ke = null, Ae = null, je = null, Me = void 0, Ne = [];
function Pe(e, t = null) {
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
	return e || Ne.push(n), n;
}
var Fe = null, T = null, Ie = null;
function Le(e, t) {
	if (M.Y && !t || T !== null) return ze(e);
	Ie === null ? Ie = D(e) : Be(D(e), Ie), A();
}
function E(e) {
	return e.T.Re = D(e.T.Re);
}
function Re(e) {
	return e = D(e), Ne.indexOf(e) === -1 ? null : e;
}
function D(e) {
	for (; e.eo !== null;) e = e.eo;
	return e;
}
function ze(e) {
	let t = e && Re(e), n = T;
	n === null ? (e === null || t) && (T = t || Pe(!1)) : t && Be(t, n), M.Y || A();
}
function Be(e, t) {
	e = D(e), t = D(t), e === t || e.P || t.P || (e.eo = t, t.tt += e.tt, t.nt ||= e.nt, pt(t.ln, e.ln), pt(t.rn[0], e.rn[0]), pt(t.rn[1], e.rn[1]), pt(t.fn, e.fn), e.I !== null && pt(t.I ??= [], e.I), Ne.splice(Ne.indexOf(e), 1));
}
function Ve(e) {
	return e.tt !== 0 || Ue(e.ln, e) || !!ge?.(e);
}
var He = null;
function Ue(e, t, n) {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (!(!(i.m & 1) || i.R & 64 || i.l & 8192 || i.T.Re !== null && E(i) !== t || n && !n(i, t))) {
			if (i.i === 1) {
				if (We(i, He ?? t)) return !0;
			} else for (let e = i.o; e !== null; e = e.t) {
				let n = e.u;
				if ((n.i === 1 && n.m & 1 || n.R & 2048 || n.l & 16384 && n.m === 1) && (e.Ne === n.de || n.T?.U != null) && !(n.R & 64) && We(n, He ?? t)) return !0;
			}
		}
	}
	return !1;
}
function We(e, t) {
	return !xe?.(e) && !(e.R & 32 && Ge(e, t));
}
function Ge(e, t) {
	for (; e?.R & 32;) e = e._parent;
	return e?.l & 256 && e.T?.Re != null && E(e) === D(t);
}
var Ke = [];
function qe(e) {
	Ke.push(e);
}
var Je = [];
function Ye(e) {
	At(e, O), e.R &= -4, Je.push(e);
}
function Xe(e, t) {
	e.l |= 256, Ze(e, t);
}
function Ze(e, t) {
	let n = I(e);
	n.Re !== t && (n.Re = t, t.ln.push(e));
}
function Qe(e, t) {
	for (let n = e.pe; n !== null; n = n.Ge) n.T?.Re?.P || (n.X !== void 0 && (n.l & 256 || Xe(n, t), n.l |= p), Qe(n, t));
}
var O = {
	et: Array(2e3).fill(void 0),
	p: !1,
	Fe: 0,
	Et: 0
}, k = 0, $e = !1, et = !1, tt = !1, nt = 0, rt = 0, it = 0;
function A() {
	et ? ct() : $e || ($e = !0, !nt && !M.Y && queueMicrotask(wt));
}
var at = Symbol.for("solid-js/root-error-hook"), ot = "[REACTIVITY_HALTED]";
function st(e) {
	if (et) return;
	et = !0, te(!0);
	let t = ot, n = e !== void 0 && globalThis.reportError;
	n || e === void 0 ? console.error(t) : console.error(t, e), n && n(e);
}
function ct() {
	tt || (tt = !0, console.error(ot));
}
var lt = class e {
	rn = [[], []];
	Y = !1;
	flush() {
		if (!this.Y) {
			this.Y = !0, Hn(), Fe = null, Ie = null;
			try {
				Wt(), Nt(O, e._e), this.settle(), k++, $e = O.Et >= O.Fe || j.length !== 0, this.run(1), this.run(2);
			} finally {
				this.Y = !1, Ie = null;
			}
		}
	}
	settle() {
		me?.() && Nt(O, e._e);
		let t = T;
		T = null, pe?.(t);
		let n = t !== null && !t.P ? D(t) : null;
		if (n !== null) {
			let e = j.length;
			for (let t = 0; t < e; t++) {
				let e = j[t];
				if (!(e.l & 2304) && (e.T === null || e.T.Re === null || !e.T.Re.P)) {
					if (e.ue === _ && e.m & 4 && e.i !== 1) continue;
					if (e.ue !== _ && !(e.m & 5) && e.T?.me == null && e.T?.Le == null && !e.T?.Te && Zn(e, e.le, e.ue)) {
						e.ue = _, e.l &= -129;
						continue;
					}
					Xe(e, n);
				}
				e.l & 128 && Qe(e, n);
			}
			j.length = 0, we?.(n), Je.splice(0);
		} else {
			Ct();
			for (let e = 0; e < Ke.length; e++) {
				let t = Ke[e];
				t.T?.U == null && !t.Ae && Rt(t);
			}
		}
		Ke.length &&= 0;
		let r = this.rn;
		this.rn = [[], []];
		for (let e = Ne.length - 1; e >= 0; e--) {
			let t = Ne[e];
			Ve(t) || (T && D(T) === t && (T = null), Ne.splice(e, 1), he?.(t), dt(t), e = Ne.length);
		}
		Te?.();
		let i = n && Re(n);
		Ee?.(i);
		let a = i !== null;
		for (let e = 0; e < 2; e++) a && pt(i.rn[e], r[e]), this.rn[e] = a || this.rn[e].length ? [].concat(a ? [] : r[e], this.rn[e]) : r[e];
		if (Je.length !== 0) {
			let e = Je.splice(0).sort((e, t) => e.he - t.he);
			for (let t = 0; t < e.length; t++) e[t].R & 64 || F(e[t]);
		}
		Se?.();
	}
	run(e) {
		let t = this.rn[e - 1];
		t.length && (this.rn[e - 1] = [], Tt(t, e));
	}
	enqueue(e, t, n = Fe) {
		e && (n?.P ? n : this).rn[e - 1].push(t), A();
	}
	notify(e, t, n, r) {
		return ye?.(e, n & t, r) ? !0 : t & 1 ? (n & 1 && Fe === null && ze(null), !0) : !1;
	}
};
function ut(e) {
	let t;
	for (let n = 0; n < e.fn.length; n++) {
		let r = e.fn[n], a = r.T?.U?.source;
		if (!(r.R & 64 || r.m & 2 && (r.i || !(r.l & 8388608)) && a !== r && (a?.m ?? 2) & 2) && r.R & 2048) {
			t = 1, e.P || (r.R &= ~i), r.Ae = !1;
			for (let e = r.pe; e !== null; e = e.Ge) e.i && (e.Ae = !1);
			_e?.(r), Et(r);
		}
	}
	return e.fn.length = 0, t;
}
function dt(e) {
	let t = ut(e);
	for (let t = 0; t < e.ln.length; t++) {
		let n = e.ln[t];
		n.T.Re !== null && E(n) === e && (n.T.Re = null, St(n));
	}
	t ? M.rn[1].push(() => ft(e)) : ft(e);
}
function ft(e) {
	for (let t = 0; t < 2; t++) pt(M.rn[t], e.rn[t]), e.rn[t] = [];
}
function pt(e, t) {
	for (let n = 0; n < t.length; n++) e.push(t[n]);
}
var j = [];
function mt(e, t) {
	t.fn.push(e), e.R |= i;
}
function ht(e) {
	j.push(e), M.Y || Ln();
}
var gt = 0;
function _t() {
	gt++;
}
function vt(e) {
	e.we = gt;
	let t = !!(e.l & 512) && e.T?.De !== void 0;
	for (let n = e.o; n !== null; n = n.t) {
		let r = n.u;
		r.R & 4 && n.Ne === r.de && (n !== r._ || !e.X) && (r.R |= a), t && r.l & 8 ? r.R |= 256 : (Et(r), r.R & 8388608 && Mt(r._parent, 1));
	}
}
function yt(e) {
	e.Ae = !0, M.enqueue(e.i, e.W ??= lt.q.bind(null, e));
}
function bt(e) {
	return e.ue !== _ && (e.le = e.ue, e.ue = _);
}
function xt(e) {
	return !(e.m & 4) && !!e.T?.Ee && !e.T.Ve && (e.ue = _, !0);
}
function St(e) {
	if (!e.X) {
		e.l &= -385, bt(e);
		return;
	}
	let t = !!(e.m & 1) && (e.ue === _ || xt(e)), n = e.l & h;
	if (!t && e.T && (e.T.Te = null), e.l = t ? e.l & -1048833 | m : e.l & -3147137, n) {
		let t = e.ue;
		e.ue = _, e.ie = k + 1, fn(e, 2, t);
	} else bt(e) && (e.m &= -5, e.T != null && (e.T.Ve = !1, e.T.je = _), e.i && e.i !== 3 && yt(e));
	e.Ie = !1, e.R &= ~r, e.T?.U ?? Rt(e), e.m & 1 || (e.m &= -5), t || e.T == null || e.T.me === null && e.T.Le === null || lt.Ce(e, !1, !0);
}
function Ct() {
	for (let e = 0; e < j.length; e++) {
		let t = j[e];
		t.l & 2304 || St(t);
	}
	j.length = 0;
}
var M = new lt();
function wt(e) {
	if (rt > 0) return e ? e() : void 0;
	if (e) {
		nt++;
		try {
			return e();
		} finally {
			try {
				wt();
			} finally {
				nt--;
			}
		}
	}
	if (!M.Y && !et) {
		for (; $e;) M.flush();
		te();
	}
}
function Tt(e, t) {
	for (let n = 0; n < e.length; n++) e[n](t);
}
// node_modules/@solidjs/signals/dist/prod/core/heap.js
function Et(e) {
	O.Fe > e.he && (O.Fe = e.he), Ot(e, O);
}
function Dt(e, t) {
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
function Ot(e, t) {
	let n = e.R;
	n & 12 || (n & 1 ? e.R = n & -4 | 10 : (e.R = n | 8, t.p && Mt(e)), n & 16 || Dt(e, t));
}
function kt(e, t) {
	let n = e.R;
	n & 28 || (e.R = n | 16, Dt(e, t));
}
function At(e, t) {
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
function jt(e) {
	if (!e.p) {
		e.p = !0;
		for (let t = 0; t <= e.Et; t++) for (let n = e.et[t]; n !== void 0; n = n.ve) n.R & 8 && Mt(n);
	}
}
function Mt(e, t = 2) {
	let n = e.R;
	if (!((n & 3) >= t)) {
		e.R = n & -4 | t;
		for (let t = e.o; t !== null; t = t.t) Mt(t.u, 1);
	}
}
function Nt(e, t) {
	for (e.p = !1, e.Fe = 0; e.Fe <= e.Et; e.Fe++) {
		let n = e.et[e.Fe];
		for (; n !== void 0;) n.R & 8 ? t(n) : Pt(n, e), n = e.et[e.Fe];
	}
	e.Et = 0;
}
function Pt(e, t) {
	At(e, t);
	let n = e.he;
	for (let t = e.C; t; t = t.G) {
		let e = t.S;
		e.X && e.he >= n && (n = e.he + 1);
	}
	if (e.he !== n) {
		e.he = n, Ft(e, n);
		for (let n = e.o; n !== null; n = n.t) n.u !== e._parent && kt(n.u, t);
	}
}
function Ft(e, t) {
	for (let n = e.pe; n; n = n.Ge) if (n.Qe) Ft(n, t);
	else if (n.he <= t) {
		let e = n.R & 24;
		At(n, O), n.he = t + 1, e && (e & 8 ? Ot : kt)(n, O), Ft(n, t + 1);
	}
}
// node_modules/@solidjs/signals/dist/prod/core/graph.js
var It;
function Lt(e) {
	let t = e.S, n = e.G, r = e.t, i = e.en;
	return r === null ? t.Ze = i : r.en = i, i === null ? (t.o = r, r === null && (t.l & 4096 ? It(t) : t.T?.Ye && ee(t.T.Ye), t.X && t.l & 32 && !(t.R & 32) && !(t.m & 1) && (Bt ? Bt.push(t) : Ht(t)))) : i.t = r, n;
}
function Rt(e) {
	let t = e._, n = t === null ? e.C : t.G;
	if (n !== null) {
		do
			n = Lt(n);
		while (n !== null);
		t === null ? e.C = null : t.G = null;
	}
}
function zt(e) {
	e.C && (e._ = null, Rt(e));
}
var Bt = null, Vt = (e) => Bt = e;
function Ht(e) {
	At(e, O), zt(e), C(e, !0);
}
var Ut = new b();
function Wt() {
	if (Ut.size !== 0) {
		for (let e of Ut) !e.o && e.l & 32 && !(e.m & 1) && !(e.R & 96) && Ht(e);
		Ut.clear();
	}
}
function Gt(e, t) {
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
	n === null ? t.C = o : n.G = o, a === null ? e.o = o : a.t = o, _t();
}
// node_modules/@solidjs/signals/dist/prod/core/async.js
function Kt(e, t) {
	return !e.T?.se?.has(t) && ((I(e).se ??= new b()).add(t), !0);
}
function qt(e, t) {
	let n = e.T?.se;
	return n?.delete(t) ? (n.size || (e.T.se = void 0), !0) : !1;
}
function Jt(e) {
	e.T !== null && (e.T.Ee = null);
}
function Yt(e) {
	e.T !== null && (e.T.se = void 0);
}
function Xt(e, t) {
	for (let n = e.C; n; n = n.G) {
		let e = n.S;
		if (!(e.R & 64) && (e === t ? e.m & 1 : e.T?.se?.has(t))) return !0;
	}
	return !1;
}
function Zt(e, t) {
	I(e).fe = !0, t.source && Kt(e, t.source), e.m & 2 || Qt(e, t.source, t);
}
function Qt(t, n, r) {
	if (!n) {
		t.T !== null && (t.T.U = null);
		return;
	}
	let i = r instanceof e && r.source === n ? r : t.T?.U;
	I(t).U = i instanceof e && i.source === n ? i : new e(n);
}
function $t(e, t) {
	for (let n = e.o; n !== null; n = n.t) t(n.u, n);
}
function en(e, t) {
	let n = new b(), r = (e) => {
		let i = n.has(e);
		t(e, i) !== !1 && !i && (n.add(e), $t(e, r));
	};
	$t(e, r);
}
function tn(e) {
	e.X && e.l & 32 && !e.o && !(e.R & 32) && !(e.m & 1) && (e.R & 8 ? e.R |= d : Ht(e));
}
function nn(e) {
	let t;
	if (en(e, (e, n) => {
		!n && !e.o && e.l & 32 && (t ??= []).push(e);
	}), t) for (let e of t) tn(e);
}
function rn(e, n, r) {
	return !(e.l & 256 || r && e.R & 16384 && M.Y && !e.rr) || Fe ? !1 : (Yt(e), e.T && (e.T.fe = !1), (e.m &= 6) & 2 || Qt(e), e.ue = n instanceof t ? n : new t(e, n), e.l |= 128 | h, on(e), A(), !0);
}
function an(e, t) {
	let n = !1;
	en(e, (e, r) => {
		!r && e.T?.U === t && (Et(e), n = !0);
	}), n && A();
}
function on(e, t = e) {
	qt(e, t);
	let n = !1, r;
	if (en(e, (i, a) => {
		if (a || t !== e && Xt(i, t) || !qt(i, t)) return !1;
		i.ie = k;
		let o = i.T?.se?.values().next().value, s = i.m & 2;
		o ? s || Qt(i, o) : (i.m &= -2, s || Qt(i), i.l & 256 && !(t.m & 1) && ze(E(i)), i.T?.fe && (Et(i), n = !0), i.T !== null && (i.T.fe = !1), !i.o && i.l & 32 && (r ??= []).push(i), ke?.(i, e));
	}), r) for (let e of r) tn(e);
	n && A();
}
function sn(e) {
	return typeof e == "object" && !!e && typeof e.then == "function";
}
function cn(e) {
	let t = e.T?.Se;
	t != null && (e.T.Se = null, t());
}
function ln(t, n, r, i) {
	let a = !1, o = !1;
	if (typeof n == "object" && n && jn(() => {
		a = n[Symbol.asyncIterator], o = !a && sn(n);
	}), !o && !a) return t.T !== null && (t.T.Ee = null), t.Ie = !1, n;
	I(t).Ee = n, t.T.ce = it || 0x7fffffff, t.T.se = void 0;
	let s, c = (r) => {
		if (t.T?.Ee !== n) return;
		let a = r instanceof e;
		a && t.Ie ? (Jt(t), Zt(t, r), t.ie = k) : ((a || !rn(t, r)) && (fn(t, a ? 1 : 2, r), a || C(t, !1, !0)), a && on(t), t.ie = k, a || nn(t), i?.(r, a));
	}, l = (e, i) => {
		if (t.T?.Ee !== n || t.R & 2) return;
		let a = Oe && j.some((e) => e.ue !== _), o = t.m & 4;
		if (dn(t), r) {
			if (!r(e, o, c)) return;
		} else Qn(t, () => e);
		t.ue === _ && (t.Ie = !1, Rt(t)), on(t), A(), (i || !a) && wt(), i?.();
	}, u = () => t.l & 32 && !t.o && !(t.m & 1) ? (Ht(t), !0) : !1, d = (e, r) => {
		let i = e[Symbol.asyncIterator](), a = !1, o = !1, d = !r, f = () => {
			if (!o) {
				o = !0;
				try {
					let e = i.return?.();
					sn(e) && e.then(void 0, () => {});
				} catch {}
			}
		};
		ce(f, r), I(t).Se = f;
		let p = () => {
			try {
				u() || m();
			} catch (e) {
				c(e);
			}
		}, m = () => {
			let e, r, f = !1, h = !1, g = !0, _ = i.next();
			if ((sn(_) ? _ : { then: (e) => void e(_) }).then((r) => {
				if (g && d) e = r, f = !0, r.done && (o = !0);
				else if (t.T?.Ee !== n) return;
				else r.done ? (o = !0, a ? (A(), wt()) : l(void 0), u()) : (a = !0, l(r.value, p));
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
			throw new e(P);
		}
		t.Ie = !1;
	}
	return s;
}
function un(e, t = !1) {
	e.T?.se && Yt(e), e.T?.fe && (e.T.fe = !1), e.m = t ? 0 : e.m & 4, e.T?.U && Qt(e);
	let n = Tn(e);
	n && n.call(e);
}
function dn(e, t = !1) {
	let n = e.T?.se;
	n && (n.delete(e), n.size) ? (e.T.fe = !1, t && (e.m = 1), Qt(e, n.values().next().value)) : un(e, t);
}
function fn(n, r, i) {
	r === 2 && !(i instanceof t) && !(i instanceof e) && (i = new t(n, i));
	let a = r === 1 && i instanceof e && i.source;
	a ? (n.m & 2 && (n.T.Te = n.T.U), Kt(n, a)) : Yt(n), n.m = r | (r === 2 ? n.m & 12 ? 8 : 0 : r === 1 && n.m & 8 ? 4 : n.m & 4), a ? Qt(n, a, i) : I(n).U = i;
	let o = Tn(n);
	o ? o.call(n) : pn(n, r, i);
}
function pn(t, n, r) {
	let i = n === 1 && r instanceof e && r.source;
	$t(t, (e, a) => {
		e.ie = k, e.l & 16384 || n === 1 && a.Ne !== e.de ? (n !== 1 && qt(e, t) && on(e, t), Et(e), A()) : i && e.T?.se?.has(i) ? Fe === null && (e.l & 2304) == 256 && M.Y && !be?.(e, i.ie === k) && ze(E(e)) : (i || n !== 1 && (e.T?.U !== r || e.T?.se)) && (ht(e), n !== 1 || (e.l & 2304) != 256 || e.i || ze(E(e)), fn(e, n, r), e.rr?.st(n, r));
	});
}
lt._e = (e) => {
	e.i === 3 ? (At(e, O), e.Ae = !0, M.enqueue(2, e.Z)) : e.R & 32 && !(e.R & 65536) ? Ye(e) : F(e);
}, lt.Ce = C;
var N = !1, P = null, mn;
function F(t, n = !1) {
	_t();
	let r = t.i, f, p = Fe, m = fe && (mn = n && (p || mn)), g = t.l & h;
	if (!n) {
		if (At(t, O), t.T !== null && (t.T.Ee = null, cn(t)), t.l & 256) {
			let e = E(t);
			e.P || t.l & 524288 || (t.l & 8421376 ? e !== T && !(t.m & 4 || t.l & 1048576) && (t.ue !== _ && vt(t), t.ue = _, t.l &= -257) : Le(e, be?.(t, t.m & 4)));
		}
		if (r === 3 || t.l & 128) {
			let e = Bt;
			Vt(f = []), C(t), Vt(e);
		} else (t.pe !== null || t.ke !== null) && xn(t);
		t.l & 2097152 && (t.ue = _, t.l ^= h);
	}
	let v = t.m & 4, y = t.m & 2 && t.T?.U, b = !!(t.m & 1) && t.T?.se, x = t.T?.se?.has(t), S = !1, ee = !!(t.R & 8192) && !(t.T !== null && !t.T.Ve && (t.m & 1 || t.ue !== _ && !t.T.Ht && !(t.R & 1024))), te = P;
	P = t, t._ = null, t.de++;
	let ne = t.R & d;
	t.R = 4 | t.R & (32 | o), t.ie = k;
	let w = t.ue === _ ? t.le : t.ue, re = t.he, ie = !1, ae = !1, oe = N;
	N = !0;
	try {
		if (t.l & 64) w = t.X(w), t.T !== null && (t.T.Ee = null), t.Ie = !1;
		else {
			let e = t.T?.Ee, n = t.X(w), r = typeof n == "object" && !!n, i = t.T?.Ee !== e;
			w = i || !r ? n : ln(t, n), !i && !r && (t.T !== null && (t.T.Ee = null), t.Ie = !1);
		}
		t.m === 0 && t.T === null || un(t, n);
	} catch (n) {
		let r = n instanceof e;
		if (r && t.Ie) Zt(t, n);
		else if ((r || !(S = rn(t, n, !0))) && (r && (I(t).fe = !0), fn(t, r ? 1 : 2, n), r && x && !t.T?.Ee && on(t)), (r || S) && b) for (let e of b) e !== t && (e.R & 64 || !(t.T?.se?.has(e) && (e.m & 1 || Xt(t, e)))) && on(t, e);
	} finally {
		if (N = oe, ie = (t.R & a) !== 0, ae = !!(t.R & (m ? p || r || !(t.m & 1) ? 128 | s : 0 : 128)), t.R = t.R & (96 | i | s | c | l | u) | (n ? t.R & 256 : 0), P = te, f) for (let e of f) tn(e);
		t.T !== null && (t.T.Ve = ee && !!(t.m & 1));
	}
	if (t.R & 64) {
		zt(t), Jt(t);
		return;
	}
	let se = !!t.T?.U || S;
	if (!se) {
		let e = t.ue === _, i = e ? t.le : t.ue, a = T ?? Ie, o = e && v && !r || !!t.T?.Te || !!(y && a) || !!g || !Zn(t, i, w);
		if (r && o && !(t.R & 262144 && !t.Ae && Object.is(t.ge, w)) && e && (t.Ae = !t.T?.U, n || M.enqueue(r, t.W ??= lt.q.bind(null, t), null)), !se) {
			if (o) (n ? !(a !== null && (ae || bn(te)?.R & 128)) : r && t.ue === _) ? t.le = w : (t.ue = w, y && (t.T.Te = y), n && (Xe(t, a), t.m |= 4, be?.(t, !m && T))), t.o !== null && vt(t);
			else if (t.he != re) for (let e = t.o; e !== null; e = e.t) kt(e.u, O);
		}
		if (!o && !t.T?.U && (y && an(t, y), b)) for (let e of b) e !== t && on(t, e);
		x && !(t.m & 5) && on(t);
	}
	if (n && ae && t.m & 1) {
		let e = T ?? Ie;
		e && !e.P && (r && be?.(t) === 2 || Xe(t, e));
	}
	t.T?.U || t.ue !== _ || r && t.Ae || (n || r === 3 ? Rt(t) : qe(t)), (t.ue !== _ || t.T !== null && (t.T.me !== null || t.T.Le !== null) || t.m & 5 && (!n || t.m & 1)) && (t.l |= 128, ht(t)), ie && (Et(t), A()), ne && tn(t);
}
function hn(e) {
	if (!(e.R & 68)) {
		if (e.R & 1) for (let t = e.C; t; t = t.G) {
			let n = t.S;
			if (n.X && hn(n), e.R & 2) break;
		}
		(e.R & 2 || e.m & 1 && e.T?.U && e.ie < k && !e.T?.Ee) && F(e), e.R &= 376 | r | i | s | c | l | u;
	}
}
function gn(e, t) {
	let n = t?.transparent ?? !1, r = typeof t == "object" && !!t && "loadingValue" in t, i = {
		id: ae(t, n, P),
		l: (n ? 4 : 0) | !!t?.ownedWrite | (!P || t?.lazy ? 32 : 0) | (t?.sync ? 64 : 0) | (t?.ae ? 2 : 0) | (t?.xe ?? 0),
		ye: t?.equals ?? kn,
		ke: null,
		A: P?.A ?? v,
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
		_parent: P,
		Ge: null,
		Me: null,
		pe: null,
		R: t?.lazy ? 512 : 0,
		m: r ? 0 : 4,
		ie: k,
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
	e.R |= 128, (t.m & 4 || e.i !== 1) && Le(E(t), !e.i && e.m & 4 || be?.(e));
}
function vn(e, t) {
	let n = De && e.l & 32768, r = fe && Fe !== null;
	if (!(n && je(e, t)) && !((!r || e.m & 4 && t.m & 1) && !n && (!(e.l & 1 << 23) || t.l & 1024))) {
		let i = E(t);
		if (r && Fe.over && D(Fe.over) === i && !n) return !1;
		if (!(!r && i === T && !n || yn(e, i))) return mt(e, i), (r || n) && ve(e, t), !0;
	}
	return _n(e, t), !1;
}
function yn(e, t) {
	return (e.m & 4 || e.l & 1048576) && e.l & 256 && E(e) === t;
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
		id: ae(i, a, P),
		l: r << 23 | (a ? 4 : 0) | !!i?.ownedWrite | (i?.sync ? 64 : 0) | (i?.xe ?? 0),
		ye: !1,
		ke: null,
		A: P?.A ?? v,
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
		_parent: P,
		Ge: null,
		Me: null,
		pe: null,
		R: 512,
		m: 4,
		ie: k,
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
	let n = P?.Qe ? P.Ke : P;
	P && ne(P, e), n && (e.he = n.he + 1), Me?.(e), !t?.lazy && F(e, !0);
}
function On(e, t) {
	let n = {
		ye: t?.equals ?? kn,
		l: +!!t?.ownedWrite | (t?.ae ? 2 : 0),
		le: e,
		o: null,
		Ze: null,
		ie: k,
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
	let n = N;
	N = !1;
	try {
		return e();
	} finally {
		N = n;
	}
}
var Mn = 0;
function Nn(e) {
	let t = Mn;
	Mn = P;
	try {
		jn(e);
	} finally {
		Mn = t;
	}
}
function Pn(e, t) {
	if (e.R & 512) e.R &= -513, F(e, !0);
	else if (e.R & 64 && e.l & 32) {
		let t = e._parent;
		if (t !== null) {
			if (t.R & 64) {
				e.l &= -33;
				return;
			}
			e.R & 32 || ne(t, e);
		}
		F(e, !0);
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
	return M.Y || e.ue === _ || e.l & 4194304 ? _ : e.l & 256 ? e.T.Be === k ? e.T.je : _ : e.le;
}
function zn(e) {
	let t = e.T;
	t.Be !== k && (t.je = e.ue, t.Be = k, In = !0);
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
	e.he >= O.Fe || e.R & 1 ? (Mt(t), jt(O), hn(e)) : t.l & 65536 && hn(e);
	let n = e.he;
	e._parent === t ? e.R |= f : n >= t.he && Ft(t, t.he = n + 1);
}
function Wn() {
	return P.R & i;
}
function Gn(e) {
	let t = P;
	if (t?.Qe && (t = t.Ke), An !== null) return An(e, t);
	if (typeof e.X == "function" && Pn(e), !e.X && e.T?.De === void 0 && (!In || e.ue === _) && !(e.l & 2048)) return t && (N && Gt(e, t), e.l & 256 && !(t.l & 16) && vn(t, e)) || !t || e.ue === _ || t.l & 16 || e.ue === e.le && Object.is(e.ue, e.le) ? e.le : (Jn(t), e.ue);
	let n = !1, r;
	if (t && (N && (r = Gt(e, t), e.X && Un(e, t)), e.l & 256 && !(e.l & 2048) && !(t.l & 16) && (e.m & 4 ? _n(t, e) : n = vn(t, e))), e.m & 1 && !n) {
		if (t) {
			if (!(t.l & 16 || Mn !== 0 && !N) || e.m & 4) throw !N && e !== t && Gt(e, t), e.T?.U;
		} else if (e.m & 4) throw e.T?.U;
	}
	if (e.X && e.m & 2) {
		if (r && e.ie < k && !(e.R & 32)) return F(e), Gn(e);
		throw !n && e.l & 2097152 && qn(e, t), e.T?.U;
	}
	(n || !t) && Kn(e);
	let i = qn(e, n ? null : t);
	return !t && typeof e.X == "function" && e.l & 32 && !(e.m & 1) && !e.o && (Ut.add(e), A()), i;
}
function Kn(e) {
	if (e.T?.Te) throw e.T.Te;
}
function qn(t, n) {
	if (t.ue !== _ && t.m & 4 && (!n || n.l & 16)) {
		if (Mn !== 0) {
			let e = bn(P);
			if (e && t.l & 256 && yn(e, E(t))) return t.ue;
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
	M.Y || e.l & 4194304 || (e.l |= g, Bn.push(e));
}
var Xn = null;
function Zn(t, n, r) {
	if (t.ye === kn) return n === r;
	try {
		return t.ye && t.ye(n, r);
	} catch (n) {
		if (!(n instanceof e)) return fn(t, 2, n), !0;
	}
}
function Qn(e, t) {
	Xn !== null && Xn(e);
	let n = e.ue === _ ? e.le : e.ue;
	if (typeof t == "function" && (t = t(n)), e.l & 256 && ze(E(e)), !(e.m & 4 || e.T?.Te || !Zn(e, n, t))) return t;
	let r = e.ue !== _;
	return r ? e.l & 256 && !M.Y && zn(e) : ht(e), e.ue = t, P !== null && Yn(e), e.X !== void 0 && (e.ie = k), r && e.we === gt || (vt(e), A()), t;
}
function $n(e, t) {
	let n = e.l & 256 && !(e.R & 1024) && E(e) !== T;
	if (n && typeof t == "function") {
		let n = t(e.le);
		t = () => n;
	}
	return e.m & 2 && (e.T.Te = e.T.U, fn(e, 0)), t = Qn(e, t), e.l &= ~h, n ? (e.R = e.R & -2 | 2, Ot(e, O), A()) : e.ue !== _ && (e.R |= r), t;
}
function er(e, t, n) {
	let r = P, i = N;
	P = e, N = !1;
	try {
		return n === void 0 ? t() : t(n);
	} finally {
		P = r, N = i;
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
	F(i, !0), r?.defer ? bt(i) : i.ue === _ && (i.T?.Re?.P || i.i === 2 || r?.schedule ? M.enqueue(i.i, or.bind(null, i), i.T?.Re) : or(i, 0));
}
function ir() {
	let e = this.m, t = this.T?.U;
	if (e & 2) {
		if (M.notify(this, 1, 0), this.i === 2) {
			this.m & 2 && yt(this);
			return;
		}
		ar(this, n(t));
	} else this.i === 2 ? e & 1 && this.Ae && !t?.source?.T?.Ve && (I(this).fe = !(this.Ae = !1)) : this.i === 1 && M.notify(this, 3, e, t);
}
function ar(e, t, n) {
	if (!M.notify(e, 2, 2)) throw st(t), t;
}
function or(e, r) {
	if (!e.Ae || e.R & 64 || r && Ce?.(e) || r && Ae?.(e)) return;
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
		e.ge = e.le, e.Ae = !1, i && Rt(e);
	}
}
lt.q = or;
function sr(e, t) {
	let n = !1, r, i = () => {
		if (!a.Ae || a.R & 64 || Ce?.(a)) return;
		let e = gt;
		n = !1;
		try {
			a.Ae = !1, F(a);
		} finally {}
		for (let t = a.C; t !== null; t = t.G) {
			let o = t.S;
			if (o.ue !== _ && !(o.l & 2048) && (o.ue !== o.le || !Object.is(o.ue, o.le))) {
				if (o.l & 256) n || (n = !0, E(o).rn[1].push(r ||= () => {
					n && (a.Ae = !0, i());
				}));
				else if (o.we <= e || o.X) {
					Et(a), A();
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
	a.ze = void 0, a.l = a.l & -33 | 16, a.Ae = !0, a.i = 3, a.Z = i, Et(a), A();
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
	let t = se();
	t && !(t.l & 16) ? sr(() => jn(e), void 0) : M.enqueue(2, function t() {
		if (O.Et >= O.Fe) return M.enqueue(2, t);
		e();
	});
}
// node_modules/@solidjs/signals/dist/prod/map.js
function hr(e, t, n) {
	let r = typeof n?.keyed == "function" ? n.keyed : void 0, i = t.length > 1, a = t, o = {
		H: ue(),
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
	this.H.Ke = se();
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
	if (t === 0) this.it !== 0 && (this.H.dispose(!1), this.ln = [], this.ot = [], this.ht = [], this.it = 0, this.ct &&= [], this.lt &&= []), this.L && !this.ht.length && (this.ln[0]?.dispose(), this.ht[0] = er(this.ln[0] = ue(), this.L));
	else if (this.it === 0) {
		let e = Array(t), l = Array(t);
		o = this.ct && Array(t), s = this.lt && Array(t);
		try {
			for (i = 0; i < t; i++) a = i, e[i] = er(l[i] = ue(), c);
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
				for (i = e; i <= u; i++) b[i - e] === void 0 && ((g ??= []).push(b[i - e] = ue()), a = i - e, y[i] = er(b[i - e], c));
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
}, kr = (...e) => fr(...e), L = dr, Ar = de, jr = pr;
function R(e, t, n, r) {
	return jn(() => e(t || {}));
}
var Mr = (e) => {
	throw `Stale read from <${e}>.`;
};
function Nr(e) {
	let t = "fallback" in e ? {
		keyed: e.keyed,
		fallback: () => e.fallback
	} : { keyed: e.keyed };
	return hr(() => e.each, e.children, t);
}
function Pr(e) {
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
var Fr = Wn, Ir = Or, z = /*#__PURE__*/ Symbol("slot"), Lr = /*#__PURE__*/ Symbol("index"), Rr = {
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
	return se() ? kr(() => e(), zr) : e;
}
function Br(e, t, n, r) {
	let i = n.length, a = t.length, o = i, s = 0, c = 0, l, u, d, f;
	for (; s < a && t[s] === n[c];) s++, c++;
	if (s === a && c === o) return;
	let p = e.moveBefore && e.isConnected, m = r || e, h = (t, n) => {
		p && t.isConnected ? e.moveBefore(t, n) : e.insertBefore(t, n), (r || t[z]) && (t[z] = m);
	};
	if (!a) {
		for (let e of n) h(e, r);
		return;
	}
	let g = (t) => t && t.parentNode === e && (!(t = t[z]) || t === m), _ = (t) => {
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
						s++, p ? h(t, f) : e.replaceChild(t, f), (r || t[z]) && (t[z] = m);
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
			i = a, r.onError && (se()[at] = r.onError);
			let o = e();
			t === document ? B(() => Tr(o), () => {}) : G(t, () => o, t.firstChild ? null : void 0, n, {
				...r.insertOptions,
				schedule: !0
			});
		}, { id: r.renderId }), wt();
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
	let r = (e) => vi(e, t, n);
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
	if (mi(e)) return;
	let r = t === "multiple" && e.localName === "select";
	if (n == null || n === !1) e.removeAttribute(t);
	else if (e.setAttribute(t, n === !0 ? "" : n), r && !e._$multiple) {
		let t = e.options;
		for (let e = 0; e < t.length; e++) t[e].defaultSelected && (t[e].selected = !0);
	}
	r && (e._$multiple = !0), si(e, t);
}
function ci(e, t, n) {
	if (typeof t == "number" && (t = "" + t), typeof n == "number" && (n = "" + n), mi(e)) {
		e._$classes = t && typeof t == "object" ? gi(t) : void 0;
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
	typeof n == "string" ? (r = {}, e.removeAttribute("class")) : r = e._$classes || gi(n || {}), t = gi(t);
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
function ui(e, t) {
	Array.isArray(e) ? e.flat(1e400).forEach((e) => e && e(t)) : e(t);
}
function di(e, t) {
	let n = jn(e);
	n !== void 0 && Nn(() => ui(n, t));
}
var fi = { scope: !0 }, W = null, pi = null;
function G(e, t, n, r, i) {
	let a = n !== void 0;
	if (a && !r && (r = []), W !== null && (r = W.claimInitial(e, a, r)), typeof t != "function" && (t = bi(t, r, a, !0), typeof t != "function")) {
		yi(e, t, r, n), pi !== null && i && i.host && pi(t, i.host);
		return;
	}
	if (a && r.length === 0) {
		let t = document.createTextNode("");
		e.insertBefore(t, n), r = [t];
	}
	let o = !1;
	B(() => {
		W !== null && (r = W.reclaimRegion(r, e, n));
		let s = bi(t(), r, a, !0), c = o;
		return o = !0, typeof s == "function" ? (B(() => (W !== null && (r = W.reclaimRegion(r, e, n)), bi(s, r, a)), (t) => {
			r = yi(e, t, r, n), pi !== null && i && i.host && pi(r, i.host);
		}, c && !(i && i.schedule) ? {
			...i,
			schedule: !0
		} : i), Wr) : s;
	}, (t) => {
		t !== Wr && (r = yi(e, t, r, n), pi !== null && i && i.host && pi(r, i.host));
	}, t.$s ? i ? {
		...i,
		scope: !0
	} : fi : i);
}
function mi(e) {
	return !Ir.hydrating || Ir.isClaiming && !Ir.isClaiming() ? !1 : !e || e.isConnected ? !0 : hi !== null && hi.claimed(e);
}
var hi = null;
function gi(e) {
	if (Array.isArray(e)) {
		let t = {};
		_i(e, t), e = t;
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
function _i(e, t) {
	for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n];
		Array.isArray(r) ? _i(r, t) : typeof r == "object" && r ? Object.assign(t, r) : typeof r != "boolean" && (r || r === 0) && (t[r] = !0);
	}
}
function vi(e, t, n) {
	if (W !== null && W.dedupEvent(e)) return;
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
function yi(e, t, n, r) {
	if (W !== null && mi(e)) {
		if (t && t !== n) {
			let e = Array.isArray(t);
			for (let r of e ? t : [t]) if (r && r.nodeType) {
				if (!mi(r)) return n;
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
	if (W !== null && Ir.hydrating && t && t.length !== 0) {
		let r = [].concat(n ?? []), i = [].concat(t);
		if (i.every((t) => (t === r[0] && r.shift(), t?.parentNode === e))) {
			if (!r.length) return t;
			let e = 0, a;
			if ([].concat(n).every((t) => t === i[e] ? ++e : t.nodeType !== 1 || (a = Ir.registry?.get(t.getAttribute("_hk")) === t)) && a && e === i.length) return n;
		}
	}
	let i = typeof t;
	if (i === "string" || i === "number") {
		let r = typeof n;
		r === "string" || r === "number" ? e.firstChild.data = t : xi(e, n) ? e.textContent = t : (Si(e, n), e.insertBefore(document.createTextNode(t), e.firstChild));
	} else if (t === void 0) Ci(e, n, r);
	else if (t.nodeType) Array.isArray(n) ? Ci(e, n, r ?? null, t) : n != null && n.nodeType ? n.parentNode === e ? e.replaceChild(t, n) : e.appendChild(t) : n != null && e.firstChild ? e.replaceChild(t, e.firstChild) : e.appendChild(t), (r || t[z]) && (t[z] = r || e);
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
		t.length === 0 ? Ci(e, n, r) : i ? Br(e, n, t, r) : (n != null && Ci(e, n), Br(e, [], t));
	}
	return t;
}
function bi(e, t, n, r) {
	if (e = Tr(e, {
		skipNonRendered: !0,
		doNotUnwrap: r
	}), r && typeof e == "function") return e;
	if (n && !Array.isArray(e) && (e = [e ?? ""]), W !== null && Ir.hydrating && Array.isArray(e)) for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n], i = t && t[n], a = typeof r;
		(a === "string" || a === "number") && i && i.nodeType === 3 && mi(i) && (e[n] = i);
	}
	return e;
}
function xi(e, t) {
	if (t == null) return !0;
	if (Array.isArray(t)) return t.length ? e.firstChild === t[0] && e.lastChild === t[t.length - 1] : e.firstChild === null;
	if (t === "") return e.firstChild === null;
	if (t.nodeType) return e.firstChild === t && e.lastChild === t;
	let n = e.firstChild;
	return n !== null && n.nodeType === 3 && e.lastChild === n;
}
function Si(e, t) {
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
function Ci(e, t, n, r) {
	if (n === void 0) return xi(e, t) ? e.textContent = "" : Si(e, t);
	if (t.length) {
		let i = !1;
		for (let a = t.length - 1; a >= 0; a--) {
			let o = t[a];
			if (r !== o) {
				let t = o[z], s = o.parentNode === e && (!t || t === (n || e));
				r && !i && !a ? s ? e.replaceChild(r, o) : e.insertBefore(r, n) : s && o.remove();
			} else i = !0;
		}
	} else r && e.insertBefore(r, n);
	r && (n || r[z]) && (r[z] = n || e);
}
// app.jsx
var wi = /* @__PURE__ */ H("<svg width=16 height=16 viewBox=\"0 0 24 24\"fill=none stroke=currentColor stroke-width=1.7 stroke-linecap=round stroke-linejoin=round aria-hidden=true><path>"), Ti = /* @__PURE__ */ H("<div class=provider><input type=hidden name=provider><input type=hidden name=model><button id=model-trigger type=button class=trigger aria-haspopup=dialog aria-controls=model-menu><img alt width=17 height=17><span></span></button><div id=model-menu role=dialog aria-label=\"Select model\"><div class=sources role=group aria-label=Providers></div><div class=model-content><div class=search><input id=model-search role=combobox aria-label=\"Search models\"placeholder=\"Search models…\"autocomplete=off aria-controls=model-list></div><ul role=listbox id=model-list aria-label=Models><!><!>"), Ei = /* @__PURE__ */ H("<button type=button><img width=21 height=21 alt>"), Di = /* @__PURE__ */ H("<li role=option><img width=17 height=17 alt><span>"), Oi = /* @__PURE__ */ H("<li class=hint>"), ki = /* @__PURE__ */ H("<svg class=terrain aria-hidden=true viewBox=\"0 0 600 120\"><defs><linearGradient id=silver><stop stop-color=#777 stop-opacity=0></stop><stop offset=.24 stop-color=#666></stop><stop offset=.53 stop-color=#dedede></stop><stop offset=.76 stop-color=#777></stop><stop offset=1 stop-color=#888 stop-opacity=0>"), Ai = /* @__PURE__ */ H("<svg><polyline fill=none stroke=url(#silver) stroke-width=.85></svg>", 2), ji = /* @__PURE__ */ H("<svg><animate attributeName=points dur=14s repeatCount=indefinite></svg>", 2), Mi = /* @__PURE__ */ H("<form class=setup><h1>What should we optimize?</h1><div class=composer><textarea name=objective aria-label=Objective required rows=3 placeholder=\"Describe what you want to improve…\"></textarea><div class=tools><div class=limit><button type=button aria-label=\"Fewer iterations\"></button><label><input aria-label=Iterations name=experiments type=number min=1 required><span></span></label><button type=button aria-label=\"More iterations\"></button></div><button class=primary title=\"Draft plan (Cmd or Ctrl + Enter)\"><!><!>"), Ni = /* @__PURE__ */ H("<div class=plot>"), Pi = /* @__PURE__ */ H("<svg viewBox=\"0 0 900 176\"role=img aria-label=\"Measured score by iteration\"><path d=\"M10 22H890 M10 88H890 M10 154H890\"stroke=currentColor stroke-dasharray=\"3 5\"></path><polyline fill=none stroke=var(--trace) stroke-width=2.5>"), Fi = /* @__PURE__ */ H("<span>Waiting for baseline"), Ii = /* @__PURE__ */ H("<svg><circle r=4 fill=var(--trace)><title> · <!></svg>", 2), Li = /* @__PURE__ */ H("<section class=heading><div><small><!> <!></small><h1></h1></div><button class=primary>"), Ri = /* @__PURE__ */ H("<section class=card><div class=stats><div><small>Best · </small><strong></strong></div><div><small>Baseline</small><strong></strong></div><div><small>Gain</small><strong></strong></div><div><small>Elapsed</small><strong></strong></div></div><footer><span> · <!></span><span>"), zi = /* @__PURE__ */ H("<nav><button>Archive"), Bi = /* @__PURE__ */ H("<h2>Iterations <span> / <!>"), Vi = /* @__PURE__ */ H("<p>"), Hi = /* @__PURE__ */ H("<button>"), Ui = /* @__PURE__ */ H("<p>No completed iterations yet."), Wi = /* @__PURE__ */ H("<button class=row><span>#</span><b></b><span></span><em>"), Gi = /* @__PURE__ */ H("<section class=review><h3></h3><dl><dt>Model</dt><dd> · <!></dd><dt>Goal</dt><dd> <!><!></dd><dt>Budget</dt><dd> · <!></dd><dt>Sampling</dt><dd> · <!></dd><dt>Metric</dt><dd><code></code></dd><dt>Checks</dt><dd></dd><dt>Protected</dt><dd></dd></dl><details><summary>Full plan</summary><pre>"), Ki = /* @__PURE__ */ H("<dt>Setup"), qi = /* @__PURE__ */ H("<dd><code>"), Ji = /* @__PURE__ */ H("<code>"), Yi = /* @__PURE__ */ H("<dialog><header><h2></h2><button>Close</button></header><!><footer><!><!>"), Xi = /* @__PURE__ */ H("<pre>"), Zi = /* @__PURE__ */ H("<p role=alert>"), Qi = /* @__PURE__ */ H("<button>Revise"), $i = /* @__PURE__ */ H("<button class=primary>"), ea = /* @__PURE__ */ H("<button class=primary>Apply changes"), ta = /* @__PURE__ */ H("<header class=mast data-tauri-drag-region><b><svg width=29 height=22 viewBox=\"-1 0 34 24\"fill=none stroke=currentColor stroke-width=3.3 aria-hidden=true><path d=\"M16 12C13 8 11 5.5 7.5 5.5a6.5 6.5 0 1 0 0 13C14 18.5 18 5.5 24.5 5.5a6.5 6.5 0 1 1 0 13C21 18.5 19 16 16 12Z\"></path></svg>Looper"), na = /* @__PURE__ */ H("<div class=context><span></span><div>"), ra = /* @__PURE__ */ H("<button type=button class=\"context project\"title=\"Open repository\"aria-keyshortcuts=\"Meta+O Control+O\"><span></span><!>"), ia = /* @__PURE__ */ H("<section class=\"setup welcome\"><h1>Choose a repository</h1><button type=button class=primary>Open repository<kbd>"), aa = /* @__PURE__ */ H("<p>Connecting…"), oa = {
	run: "Start run",
	stop: "Stop",
	resume: "Resume",
	diff: "Review changes",
	plan: "Review plan"
}, sa = (e) => e == null ? "—" : e.toLocaleString("en-US", { maximumSignificantDigits: 6 }), [K, ca] = L(), [q, la] = L(""), [ua, da] = L(""), [fa, pa] = L(""), [J, ma] = L(), Y = () => K().run, X = () => K().plan, ha = kr(() => K()?.records.toReversed() ?? []), Z = window.__TAURI__?.core.invoke, [ga, _a] = L(!1);
async function va() {
	if (!(!Z || ga() || q() || J())) {
		_a(!0), da("");
		try {
			await Z("choose_repository") && (ca(null), await ba());
		} catch (e) {
			da(String(e));
		} finally {
			_a(!1);
		}
	}
}
async function ya(e) {
	if (Z) try {
		return await Z("dashboard", { args: e ?? null });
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
async function ba() {
	try {
		ca(await ya()), pa("");
	} catch (e) {
		pa("Dashboard disconnected · " + e.message);
	}
}
async function xa(e, ...t) {
	la(e), da("");
	try {
		let n = await ya(t), [r] = t;
		[
			"plan",
			"init",
			"revise"
		].includes(r) ? ma({
			title: "Evaluation plan",
			plan: n.plan,
			digest: n.digest
		}) : [
			"run",
			"resume",
			"stop",
			"archive",
			"approve"
		].includes(r) ? ma() : ma({
			title: e,
			text: r === "diff" ? n.patch || "No changes" : typeof n == "string" ? n || "No changes" : JSON.stringify(n, null, 2),
			apply: r === "diff" && n.patch && n.revision
		});
	} catch (e) {
		da(e.message);
	} finally {
		await ba(), la("");
	}
}
var Sa = {
	search: "M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6",
	folder: "M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",
	check: "m5 12 4 4 10-10",
	down: "m6 9 6 6 6-6",
	forward: "M4 12h16m-7-7 7 7-7 7",
	tune: "M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
	minus: "M5 12h14",
	plus: "M5 12h14M12 5v14"
};
function Q(e) {
	var t = wi(), n = t.firstChild;
	return B(() => Sa[e.name], (e) => {
		U(n, "d", e);
	}), t;
}
function $(e, t = "#efefef") {
	return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${t}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="${e}"/></svg>`);
}
var Ca = $("M7 6l-5 6 5 6M17 6l5 6-5 6M14 4l-4 16"), wa = $("M12 2v20M2 12h20M7 3.34l10 17.32M3.34 7l17.32 10M3.34 17L20.66 7M7 20.66L17 3.34", "#e7855b"), Ta = $("M19 11a7.5 7.5 0 1 1-6-6M3 21L21 3M12 12h7"), Ea = $("M2 19C7 18 8 4 12 4S17 18 22 19M8 16q4-5 8 0", "#78aaff"), Da = $("M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z", "#8daaff"), Oa = $("M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"), ka = $("M5 4v16M19 4L5 15M10 11l9 9"), Aa = $("M5 5h14L5 19h14M4 12h16"), ja = $("M3 6q9 0 9 9q0-9 9-9M3 12l9 8 9-8", "#5596ff"), Ma = $("M12 12C3-5-3 26 9 16L15 8C27-2 21 29 12 12Z", "#448aff"), Na = [
	{
		id: "codex",
		name: "Codex",
		image: Ca
	},
	{
		id: "claude",
		name: "Claude",
		image: wa
	},
	{
		id: "grok",
		name: "Grok",
		image: Ta
	},
	{
		id: "antigravity",
		name: "Antigravity",
		image: Ea
	}
], Pa = {
	gpt: Ca,
	claude: wa,
	gemini: Da,
	grok: Ta,
	composer: Oa,
	kimi: ka,
	glm: Aa,
	deepseek: ja,
	muse: Ma
}, [Fa, Ia] = L({}), La = /* @__PURE__ */ new Set();
function Ra(e, t) {
	return e ? t ? t.replace(/^(opus|sonnet|haiku|fable)\b/i, "Claude $1") : /^(opus|sonnet|haiku|fable)$/.test(e) ? "Claude " + e.charAt(0).toUpperCase() + e.slice(1) : e.replace(/-\d{8}$/, "").replace(/^(claude-[a-z]+-\d+)-(\d+)/i, "$1.$2").replace(/^glm-(\d+)p(\d+)/, "glm-$1.$2").replace(/^deepseek-v(\d)(\d)/, "deepseek-V$1.$2").replace(/[-_]+/g, " ").replace(/\b[a-z]/g, (e) => e.toUpperCase()).replace(/^Gpt /, "GPT-").replace(/^Glm /, "GLM-").replace(/^Deepseek /, "DeepSeek ") : "Default model";
}
function za(e) {
	return Ra(e.model, Fa()[e.provider]?.find((t) => t.id === e.model)?.name);
}
async function Ba(e) {
	let t = e.id;
	if (!(Fa()[t]?.length || La.has(t))) {
		La.add(t);
		try {
			let e = Z ? await Z("models", { provider: t }) : await fetch("/api/models/" + t).then((e) => e.ok ? e.json() : []);
			Ia((n) => ({
				...n,
				[t]: e.map((e) => typeof e == "string" ? { id: e } : e)
			}));
		} catch {
			Ia((e) => ({
				...e,
				[t]: []
			}));
		} finally {
			La.delete(t);
		}
	}
}
var Va = (e) => e.toLowerCase().replace(/[^a-z0-9]/g, "");
function Ha() {
	let [e, t] = L({
		provider: "codex",
		model: ""
	}), [n, r] = L("codex"), [i, a] = L(""), [o, s] = L(!1), [c, l] = L(0), u = () => Na.find((t) => t.id === e().provider), d = kr(() => {
		let e = Va(i()), t = Na.filter((e) => e.id === n()).flatMap((t) => [{ id: "" }, ...Fa()[t.id] ?? []].map(({ id: e, name: n }) => ({
			id: e,
			name: Ra(e, n),
			image: Pa[e.split("-").at(0)] ?? t.image
		})).filter((t) => Va(t.name).includes(e) || Va(t.id).includes(e))), r = i().trim();
		return r && /^[\w][\w.:/@+[\]-]*$/.test(r) && !t.some((t) => t.id === r || Va(t.name) === e) && t.push({
			id: r,
			name: "Use “" + r + "”",
			image: Na.find((e) => e.id === n()).image
		}), t;
	}), f = () => Math.min(c(), d().length - 1), p = () => document.getElementById("model-trigger"), m = () => document.getElementById("model-menu"), h = () => document.getElementById("model-search"), g = () => {
		let e = m();
		if (!e || e.hidden) return;
		let t = p().getBoundingClientRect(), n = window.visualViewport, r = n?.offsetTop ?? 0, i = r + (n?.height ?? document.documentElement.clientHeight), a = t.top - r - 18, o = i - t.bottom - 18, s = a > o && o < 340;
		e.style.left = Math.max(10, Math.min(t.left, document.documentElement.clientWidth - e.offsetWidth - 10)) + "px", e.style.top = (s ? t.top - 7 : t.bottom + 7) + "px", e.style.transform = s ? "translateY(-100%)" : "none", e.style.height = Math.max(0, Math.min(340, s ? a : o)) + "px";
	}, _ = (e) => {
		s(!1), e && p().focus({ preventScroll: !0 });
	}, v = () => {
		let e = document.getElementById("model-row-" + f());
		if (!e) return;
		let t = e.parentElement;
		e.offsetTop < t.scrollTop ? t.scrollTop = e.offsetTop : e.offsetTop + e.offsetHeight > t.scrollTop + t.clientHeight && (t.scrollTop = e.offsetTop + e.offsetHeight - t.clientHeight);
	}, y = (t) => {
		r(t.id), a(""), l(0), Ba(t), mr(() => {
			g(), h().focus({ preventScroll: !0 }), document.getElementById("model-list").scrollTop = 0, t.id === e().provider && (l(Math.max(0, d().findIndex((t) => t.id === e().model))), mr(v));
		});
	}, b = (e) => {
		t({
			provider: n(),
			model: e.id
		}), _(!0);
	}, x = (e) => {
		if (e.key === "Escape") {
			e.preventDefault(), _(!0);
			return;
		}
		if (e.key === "Enter") {
			e.preventDefault(), !e.isComposing && d().at(f()) && b(d().at(f()));
			return;
		}
		let t = d().length - 1, n = {
			ArrowDown: f() === t ? 0 : f() + 1,
			ArrowUp: f() <= 0 ? t : f() - 1,
			Home: 0,
			End: t
		}[e.key];
		n == null || t < 0 || i() && ["Home", "End"].includes(e.key) || (e.preventDefault(), l(n), mr(v));
	};
	mr(() => {
		let e = new AbortController();
		for (let t of [window, window.visualViewport]) for (let n of ["scroll", "resize"]) t?.addEventListener(n, g, {
			passive: !0,
			signal: e.signal
		});
		for (let t of ["pointerdown", "focusin"]) document.addEventListener(t, (e) => {
			o() && !m().contains(e.target) && !p().contains(e.target) && _(!1);
		}, { signal: e.signal });
		return () => e.abort();
	});
	var S = Ti(), ee = S.firstChild, te = ee.nextSibling, C = te.nextSibling, ne = C.firstChild, w = ne.nextSibling, re = C.nextSibling, ie = re.firstChild, ae = ie.nextSibling.firstChild, oe = ae.firstChild, se = ae.nextSibling, ce = se.firstChild, le = ce.nextSibling;
	return C._$$click = () => {
		o() ? _(!0) : (s(!0), y(u()));
	}, G(w, (() => {
		var t = V(() => !!e().model);
		return () => t() ? za(e()) : u().name + " default";
	})()), G(C, R(Q, { name: "down" }), null), re._$$keydown = (e) => {
		e.key === "Escape" && _(!0);
	}, G(ie, R(Nr, {
		each: Na,
		children: (e) => (() => {
			var t = Ei(), r = t.firstChild;
			return t._$$click = () => y(e), B(() => ({
				e: e.name,
				t: e.name,
				a: n() === e.id,
				o: e.image
			}), ({ e, t: n, a: i, o: a }, o) => {
				e !== o?.e && U(t, "title", e), n !== o?.t && U(t, "aria-label", n), i !== o?.a && U(t, "aria-pressed", i), a !== o?.o && U(r, "src", a);
			}), t;
		})()
	})), G(ae, R(Q, { name: "search" }), oe), oe._$$keydown = x, oe._$$input = (e) => {
		a(e.currentTarget.value), l(0), document.getElementById("model-list").scrollTop = 0;
	}, G(se, R(Nr, {
		get each() {
			return d();
		},
		children: (t, r) => (() => {
			var i = Di(), a = i.firstChild, o = a.nextSibling;
			return i._$$click = () => b(t), i._$$mousedown = (e) => e.preventDefault(), i._$$mousemove = () => l(r()), G(o, () => t.name), G(i, (() => {
				var r = V(() => e().provider === n() && t.id === e().model);
				return () => r() ? R(Q, { name: "check" }) : void 0;
			})(), null), B(() => ({
				e: "model-row-" + r(),
				t: e().provider === n() && t.id === e().model,
				a: li(f() === r() ? "active" : ""),
				o: t.id || t.name,
				i: t.image
			}), ({ e, t, a: n, o: r, i: o }, s) => {
				e !== s?.e && U(i, "id", e), t !== s?.t && U(i, "aria-selected", t), ci(i, n, s?.a), r !== s?.o && U(i, "title", r), o !== s?.i && U(a, "src", o);
			}), i;
		})()
	}), ce), G(se, (() => {
		var e = V(() => !(Fa()[n()] && Fa()[n()].length && d().length));
		return () => e() ? (() => {
			var e = Oi();
			return G(e, (() => {
				var e = V(() => !Fa()[n()]);
				return () => e() ? "Loading models…" : Fa()[n()].length ? "No matching models" : "No catalog available. Enter a model ID above.";
			})()), e;
		})() : void 0;
	})(), le), B(() => ({
		e: e().provider,
		t: e().model,
		a: o(),
		o: "Model, " + u().name + ", " + za(e()),
		i: u().name + " · " + za(e()),
		n: u().image,
		s: !o(),
		h: o(),
		r: f() >= 0 ? "model-row-" + f() : void 0,
		d: i(),
		l: Fr()
	}), ({ e, t, a: n, o: r, i, n: a, s: o, h: s, r: c, d: l, l: u }, d) => {
		e === d?.e && u || (ee.value = e ?? ""), t === d?.t && u || (te.value = t ?? ""), n !== d?.a && U(C, "aria-expanded", n), r !== d?.o && U(C, "aria-label", r), i !== d?.i && U(C, "title", i), a !== d?.n && U(ne, "src", a), o !== d?.s && U(re, "hidden", o), s !== d?.h && U(oe, "aria-expanded", s), c !== d?.r && U(oe, "aria-activedescendant", c), l === d?.d && u || (oe.value = l ?? "");
	}), S;
}
function Ua(e, t) {
	let n = (e, t, n) => Math.exp(-(((e - t) / n) ** 2)), r = t - e * 3.2, i = t == null ? 0 : Math.sin(r), a = t == null ? 0 : Math.cos(r);
	return Array.from({ length: 151 }, (t, r) => {
		let o = r * 4, s = (29 + 8 * i) * n(o, 149 + e * 115 + 13 * a, 54) + (82 + 7 * a) * n(o, 325 - e * 92 + 23 * i, 62 + e * 8) + (35 - 9 * i) * n(o, 437 - e * 48 - 15 * a, 50);
		return o + "," + (95 + e * 18 - (1 - e ** 1.5) * s).toFixed(2);
	}).join(" ");
}
function Wa() {
	let e = matchMedia("(prefers-reduced-motion: reduce)"), [t, n] = L(!e.matches);
	mr(() => {
		let t = () => n(!e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	});
	let r = Array.from({ length: 28 }, (e, t) => t / 27);
	var i = ki();
	return G(i, R(Nr, {
		each: r,
		children: (e, n) => (() => {
			var r = Ai();
			return G(r, (() => {
				var n = V(() => !!(t() && e < 1));
				return () => n() ? (() => {
					var t = ji();
					return B(() => Array.from({ length: 25 }, (t, n) => Ua(e, n * Math.PI / 12)).join(";"), (e) => {
						U(t, "values", e);
					}), t;
				})() : void 0;
			})()), B(() => ({
				e: Ua(e),
				t: .88 - n() * .028
			}), ({ e, t }, n) => {
				e !== n?.e && U(r, "points", e), t !== n?.t && U(r, "opacity", t);
			}), r;
		})()
	}), null), i;
}
function Ga() {
	let [e, t] = L("20"), n = (e) => t((t) => String(Math.max(1, Number(t) + e)));
	var r = Mi(), i = r.firstChild, a = i.nextSibling.firstChild, o = a.nextSibling, s = o.firstChild, c = s.firstChild, l = c.nextSibling, u = l.firstChild, d = u.nextSibling, f = l.nextSibling, p = s.nextSibling, m = p.firstChild, h = m.nextSibling;
	return r.addEventListener("submit", (e) => {
		e.preventDefault();
		let t = new FormData(e.currentTarget), n = [
			"--provider",
			t.get("provider"),
			"--experiments",
			t.get("experiments")
		], r = t.get("model").trim();
		r && n.push("--model", r), xa("Drafting plan", "init", ...n, "--", t.get("objective"));
	}), G(r, R(Wa, {}), i), a._$$keydown = (e) => {
		e.key === "Enter" && (e.metaKey || e.ctrlKey) && !e.isComposing && !q() && (e.preventDefault(), e.currentTarget.form.requestSubmit());
	}, G(o, R(Ha, {}), s), c._$$click = () => n(-1), G(c, R(Q, { name: "minus" })), u._$$input = (e) => t(e.currentTarget.value), G(d, () => e() === "1" ? "Iteration" : "Iterations"), f._$$click = () => n(1), G(f, R(Q, { name: "plus" })), G(p, () => q() || "Draft plan", m), G(p, R(Q, { name: "forward" }), h), B(() => ({
		e: Number(e()) <= 1,
		t: e(),
		a: !!q(),
		o: Fr()
	}), ({ e, t, a: n, o: r }, i) => {
		e !== i?.e && U(c, "disabled", e), t === i?.t && r || (u.value = t ?? ""), n !== i?.a && U(p, "disabled", n);
	}), r;
}
function Ka() {
	let e = kr(() => {
		let e = [Y().initial?.mean, ...K().records.map((e) => e.reading?.mean)], t = e.filter(Number.isFinite), n = Math.min(...t), r = Math.max(...t);
		return e.flatMap((t, i) => t == null ? [] : [{
			index: i,
			value: t,
			x: 10 + i * 880 / Math.max(1, e.length - 1),
			y: r === n ? 88 : 154 - 132 * (t - n) / (r - n)
		}]);
	});
	var t = Ni();
	return G(t, (() => {
		var t = V(() => !!e().length);
		return () => t() ? (() => {
			var t = Pi(), n = t.firstChild.nextSibling;
			return G(t, R(Nr, {
				get each() {
					return e();
				},
				children: (e) => (() => {
					var t = Ii(), n = t.firstChild, r = n.firstChild, i = r.nextSibling;
					return G(n, (() => {
						var t = V(() => !!e.index);
						return () => t() ? "#" + e.index : "Baseline";
					})(), r), G(n, () => sa(e.value), i), B(() => ({
						e: e.x,
						t: e.y
					}), ({ e, t: n }, r) => {
						e !== r?.e && U(t, "cx", e), n !== r?.t && U(t, "cy", n);
					}), t;
				})()
			}), null), B(() => e().map((e) => e.x + "," + e.y).join(" "), (e) => {
				U(n, "points", e);
			}), t;
		})() : Fi();
	})()), t;
}
function qa() {
	let e = () => K().action;
	return [
		(() => {
			var t = Li(), n = t.firstChild, r = n.firstChild, i = r.firstChild, a = i.nextSibling, o = a.nextSibling, s = r.nextSibling, c = n.nextSibling;
			return G(r, (() => {
				var e = V(() => !!X().agents.experiment.model);
				return () => e() ? za(X().agents.experiment) + " · " : X().agents.experiment.model;
			})(), i), G(r, () => Y().status || "Draft", a), G(r, (() => {
				var e = V(() => !!Y().phase);
				return () => e() ? " · " + Y().phase : Y().phase;
			})(), o), G(s, () => X().objective), c._$$click = () => xa(oa[e()], e()), G(c, () => q() || oa[e()]), B(() => !!q(), (e) => {
				U(c, "disabled", e);
			}), t;
		})(),
		V(() => V(() => !!Y().message)() ? (() => {
			var e = Vi();
			return G(e, () => Y().message), e;
		})() : void 0),
		(() => {
			var e = Ri(), t = e.firstChild, n = t.firstChild, r = n.firstChild, i = r.nextSibling, a = n.nextSibling, o = a.firstChild.nextSibling, s = a.nextSibling, c = s.firstChild.nextSibling, l = s.nextSibling.firstChild.nextSibling, u = t.nextSibling, d = u.firstChild, f = d.firstChild, p = f.nextSibling, m = d.nextSibling;
			return G(r, () => X().method.unit, null), G(i, () => sa(Y().score?.mean)), G(o, () => sa(Y().initial?.mean)), G(c, () => K().gain), G(l, () => K().elapsed), G(e, R(Ka, {}), u), G(d, () => X().method.direction, f), G(d, () => X().method.unit, p), G(m, (() => {
				var e = V(() => X().method.target != null);
				return () => e() && "Target " + sa(X().method.target);
			})()), e;
		})(),
		(() => {
			var e = zi(), t = e.firstChild;
			return G(e, R(Nr, {
				each: [
					"Plan",
					"Journal",
					"Scratchpad",
					"Diff"
				],
				children: (e) => (() => {
					var t = Hi();
					return t._$$click = () => xa(e, e.toLowerCase()), G(t, e), B(() => !!q(), (e) => {
						U(t, "disabled", e);
					}), t;
				})()
			}), t), t._$$click = () => {
				confirm("Archive this objective and keep its history?") && xa("Archive", "archive");
			}, B(() => !!q() || Y().status === "running", (e) => {
				U(t, "disabled", e);
			}), e;
		})(),
		(() => {
			var e = Bi(), t = e.firstChild.nextSibling, n = t.firstChild, r = n.nextSibling;
			return G(t, () => Y().count, n), G(t, () => X().budget.experiments, r), e;
		})(),
		V(() => V(() => !!Y().pending)() ? (() => {
			var e = Vi();
			return G(e, () => Y().pending.idea.hypothesis), e;
		})() : void 0),
		R(Nr, {
			get each() {
				return ha();
			},
			keyed: (e) => e.id,
			get fallback() {
				return Ui();
			},
			children: (e) => (() => {
				var t = Wi(), n = t.firstChild, r = n.nextSibling, i = r.nextSibling, a = i.nextSibling;
				return t._$$click = () => xa("Iteration " + e().id, "experiment", "show", String(e().id)), G(n, () => e().id, null), G(r, () => e().hypothesis), G(i, () => e().outcome), G(a, () => sa(e().reading?.mean)), B(() => ({
					e: !!q(),
					t: li(e().outcome)
				}), ({ e, t: n }, r) => {
					e !== r?.e && U(t, "disabled", e), ci(i, n, r?.t);
				}), t;
			})()
		})
	];
}
var Ja = (e, t) => sa(e) + " " + t + (e === 1 ? "" : "s");
function Ya(e) {
	let t = () => e.plan.method;
	var n = Gi(), r = n.firstChild, i = r.nextSibling, a = i.firstChild.nextSibling, o = a.firstChild, s = o.nextSibling, c = a.nextSibling.nextSibling, l = c.firstChild, u = l.nextSibling, d = u.nextSibling, f = c.nextSibling.nextSibling, p = f.firstChild, m = p.nextSibling, h = f.nextSibling.nextSibling, g = h.firstChild, _ = g.nextSibling, v = h.nextSibling, y = v.nextSibling, b = y.firstChild, x = y.nextSibling.nextSibling, S = x.nextSibling.nextSibling, ee = i.nextSibling, te = ee.firstChild, C = te.nextSibling;
	return G(r, () => e.plan.objective), G(a, () => Na.find((t) => t.id === e.plan.agents.experiment.provider)?.name, o), G(a, () => za(e.plan.agents.experiment), s), G(c, () => t().direction === "maximize" ? "Maximize" : "Minimize", l), G(c, () => t().unit, u), G(c, (() => {
		var e = V(() => t().target != null);
		return () => e() ? " · target " + sa(t().target) : "";
	})(), d), G(f, () => Ja(e.plan.budget.experiments, "iteration"), p), G(f, () => Ja(e.plan.budget.seconds, "second"), m), G(h, () => Ja(t().samples, "sample"), g), G(h, () => Ja(t().warmups, "warmup"), _), G(i, (() => {
		var e = V(() => !!t().setup);
		return () => e() ? [Ki(), (() => {
			var e = qi();
			return G(e.firstChild, () => t().setup), e;
		})()] : void 0;
	})(), v), G(b, () => t().metric), G(x, R(Nr, {
		get each() {
			return t().checks;
		},
		fallback: "None",
		children: (e) => (() => {
			var t = Ji();
			return G(t, e), t;
		})()
	})), G(S, R(Nr, {
		get each() {
			return t().protect;
		},
		fallback: "None",
		children: (e) => (() => {
			var t = Ji();
			return G(t, e), t;
		})()
	})), G(n, (() => {
		var e = V(() => !!(t().rationale && t().rationale !== "User supplied"));
		return () => e() ? (() => {
			var e = Vi();
			return G(e, () => t().rationale), e;
		})() : void 0;
	})(), ee), G(te, R(Q, { name: "down" }), null), G(C, () => JSON.stringify(e.plan, null, 2)), n;
}
function Xa() {
	var e = Yi(), t = e.firstChild, n = t.firstChild, r = n.nextSibling, i = t.nextSibling, a = i.nextSibling, o = a.firstChild, s = o.nextSibling;
	return e.addEventListener("cancel", () => ma()), di(() => (e) => {
		mr(() => e.showModal());
	}, e), G(n, () => J()?.title), r._$$click = () => {
		ma(), da("");
	}, G(e, R(Pr, {
		get when() {
			return J()?.plan;
		},
		get fallback() {
			var e = Xi();
			return G(e, () => J()?.text), e;
		},
		children: (e) => R(Ya, { get plan() {
			return e();
		} })
	}), i), G(e, (() => {
		var e = V(() => !!ua());
		return () => e() ? (() => {
			var e = Zi();
			return G(e, ua), e;
		})() : void 0;
	})(), a), G(a, (() => {
		var e = V(() => !!(J()?.digest && J()?.digest !== Y().approved));
		return () => e() ? [(() => {
			var e = Qi();
			return e._$$click = () => {
				let e = prompt("What should the verifier change?");
				e && xa("Revising", "revise", e);
			}, B(() => !!q(), (t) => {
				U(e, "disabled", t);
			}), e;
		})(), (() => {
			var e = $i();
			return e._$$click = () => xa("Approve", "approve", J().digest), G(e, () => q() || "Approve plan"), B(() => !!q(), (t) => {
				U(e, "disabled", t);
			}), e;
		})()] : void 0;
	})(), o), G(a, (() => {
		var e = V(() => !!J()?.apply);
		return () => e() ? (() => {
			var e = ea();
			return e._$$click = () => xa("Apply", "apply", "--expected", J().apply), B(() => !!q(), (t) => {
				U(e, "disabled", t);
			}), e;
		})() : void 0;
	})(), s), B(() => J()?.title, (t) => {
		U(e, "aria-label", t);
	}), e;
}
var Za = /* @__PURE__ */ new Set([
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
function Qa() {
	return mr(() => {
		let e = new AbortController(), t = {
			capture: !0,
			signal: e.signal
		}, n = document.documentElement;
		Z && (n.classList.add("native"), n.classList.toggle("mac", navigator.platform.startsWith("Mac")), document.addEventListener("keydown", (e) => {
			(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "o" && (e.preventDefault(), va());
		}, t)), document.addEventListener("pointerdown", () => n.classList.add("pointer-focus"), t), document.addEventListener("keydown", (e) => {
			(Za.has(e.key) || e.target.matches("[role=\"combobox\"]")) && n.classList.remove("pointer-focus");
		}, t);
		for (let e of Na) Ba(e);
		ba();
		let r = setInterval(() => {
			document.hidden || q() || ga() || K() === null || ba();
		}, 2e3);
		return () => {
			clearInterval(r), e.abort(), n.classList.remove("pointer-focus");
		};
	}), [
		(() => {
			var e = ta();
			return G(e, Z ? V(() => V(() => !!(K() || fa()))() ? (() => {
				var e = ra(), t = e.firstChild, n = t.nextSibling;
				return e._$$click = va, G(e, R(Q, { name: "folder" }), t), G(t, () => K()?.project || "Open repository"), G(e, R(Q, { name: "down" }), n), B(() => ga() || !!q(), (t) => {
					U(e, "disabled", t);
				}), e;
			})() : void 0) : (() => {
				var e = na(), t = e.firstChild, n = t.nextSibling;
				return G(e, R(Q, { name: "folder" }), t), G(t, () => K()?.project), G(n, (() => {
					var e = V(() => !!fa());
					return () => e() ? "Offline" : K() ? "Local" : "Connecting";
				})()), B(() => li(fa() ? "connection offline" : "connection"), (e, t) => {
					ci(n, e, t);
				}), e;
			})(), null), e;
		})(),
		V(() => V(() => !!(fa() || ua()))() ? (() => {
			var e = Zi();
			return G(e, () => fa() || ua()), e;
		})() : void 0),
		V(() => V(() => !!K())() ? [R(Pr, {
			get when() {
				return X();
			},
			get fallback() {
				return R(Ga, {});
			},
			get children() {
				return R(qa, {});
			}
		}), R(Pr, {
			get when() {
				return J();
			},
			get children() {
				return R(Xa, {});
			}
		})] : R(Pr, {
			get when() {
				return Z && K() === null;
			},
			get fallback() {
				return aa();
			},
			get children() {
				var e = ia(), t = e.firstChild, n = t.nextSibling, r = n.firstChild, i = r.nextSibling;
				return G(e, R(Wa, {}), t), n._$$click = va, G(n, R(Q, { name: "folder" }), r), G(i, () => navigator.platform.startsWith("Mac") ? "⌘ O" : "Ctrl O"), B(() => ga(), (e) => {
					U(n, "disabled", e);
				}), e;
			}
		}))
	];
}
qr(Qa, document.querySelector("main")), Yr([
	"click",
	"keydown",
	"input",
	"mousemove",
	"mousedown"
]);
