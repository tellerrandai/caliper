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
		S ||= [e], M();
	}
}
function C(e) {
	let t = S;
	if (S = void 0, t && !e) throw t[0];
}
function w(e, t = !1, n) {
	let r = e.R;
	if (r & 64) return;
	t && (n || e.T === null || e.T.me === null && e.T.Le === null || w(e, !1, !0), e.R = r | 64, e.X && (Kt(e), (e.m & 1 && e.T?.Re != null || r & 2048 || N.length) && M()));
	let i = n ? e.T.me : e.pe;
	for (n ? e.T.me = null : e.pe = null; i;) i.l &= -33, Ot(i, A), Lt(i), i.Me = i, w(i, !0), i = i.Ge;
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
	if (e.id != null) return ie(e.id, t ? e.be++ : e.be);
	throw Error();
}
function re(e) {
	return ne(e, !0);
}
function E(e, t, n) {
	return e?.id ?? (t ? n?.id : n?.id == null ? void 0 : re(n));
}
function ie(e, t) {
	let n = t.toString(36), r = n.length - 1;
	return e + (r ? String.fromCharCode(64 + r) : "") + n;
}
function ae() {
	return I;
}
function oe(e, t = I) {
	return t && (t.ke ? Array.isArray(t.ke) ? t.ke.push(e) : t.ke = [t.ke, e] : t.ke = e), e;
}
function se(e = !0) {
	w(this, e), S && !P.Y && C();
}
function ce(e) {
	let t = I, n = e?.transparent ?? !1, r = {
		id: E(e, n, t),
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
	return Qn(n, e, se.bind(n, !0));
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
var Ne = null, D = null, Pe = null;
function Fe(e, t) {
	if (P.Y && !t || D !== null) return Le(e);
	Pe === null ? Pe = k(e) : Re(k(e), Pe), M();
}
function O(e) {
	return e.T.Re = k(e.T.Re);
}
function Ie(e) {
	return e = k(e), je.indexOf(e) === -1 ? null : e;
}
function k(e) {
	for (; e.eo !== null;) e = e.eo;
	return e;
}
function Le(e) {
	let t = e && Ie(e), n = D;
	n === null ? (e === null || t) && (D = t || Me(!1)) : t && Re(t, n), P.Y || M();
}
function Re(e, t) {
	e = k(e), t = k(t), e === t || e.P || t.P || (e.eo = t, t.tt += e.tt, t.nt ||= e.nt, dt(t.ln, e.ln), dt(t.rn[0], e.rn[0]), dt(t.rn[1], e.rn[1]), dt(t.fn, e.fn), e.I !== null && dt(t.I ??= [], e.I), je.splice(je.indexOf(e), 1));
}
function ze(e) {
	return e.tt !== 0 || Ve(e.ln, e) || !!me?.(e);
}
var Be = null;
function Ve(e, t, n) {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (!(!(i.m & 1) || i.R & 64 || i.l & 8192 || i.T.Re !== null && O(i) !== t || n && !n(i, t))) {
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
	return !ye?.(e) && !(e.R & 32 && Ue(e, t));
}
function Ue(e, t) {
	for (; e?.R & 32;) e = e._parent;
	return e?.l & 256 && e.T?.Re != null && O(e) === k(t);
}
var We = [];
function Ge(e) {
	We.push(e);
}
var Ke = [];
function qe(e) {
	Ot(e, A), e.R &= -4, Ke.push(e);
}
function Je(e, t) {
	e.l |= 256, Ye(e, t);
}
function Ye(e, t) {
	let n = R(e);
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
	Qe ? ot() : Ze || (Ze = !0, !et && !P.Y && queueMicrotask(St));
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
			this.Y = !0, Bn(), Ne = null, Pe = null;
			try {
				Ht(), jt(A, e._e), this.settle(), j++, Ze = A.Et >= A.Fe || N.length !== 0, this.run(1), this.run(2);
			} finally {
				this.Y = !1, Pe = null;
			}
		}
	}
	settle() {
		fe?.() && jt(A, e._e);
		let t = D;
		D = null, de?.(t);
		let n = t !== null && !t.P ? k(t) : null;
		if (n !== null) {
			let e = N.length;
			for (let t = 0; t < e; t++) {
				let e = N[t];
				if (!(e.l & 2304) && (e.T === null || e.T.Re === null || !e.T.Re.P)) {
					if (e.ue === _ && e.m & 4 && e.i !== 1) continue;
					if (e.ue !== _ && !(e.m & 5) && e.T?.me == null && e.T?.Le == null && !e.T?.Te && Yn(e, e.le, e.ue)) {
						e.ue = _, e.l &= -129;
						continue;
					}
					Je(e, n);
				}
				e.l & 128 && Xe(e, n);
			}
			N.length = 0, Se?.(n), Ke.splice(0);
		} else {
			xt();
			for (let e = 0; e < We.length; e++) {
				let t = We[e];
				t.T?.U == null && !t.Ae && It(t);
			}
		}
		We.length &&= 0;
		let r = this.rn;
		this.rn = [[], []];
		for (let e = je.length - 1; e >= 0; e--) {
			let t = je[e];
			ze(t) || (D && k(D) === t && (D = null), je.splice(e, 1), pe?.(t), lt(t), e = je.length);
		}
		Ce?.();
		let i = n && Ie(n);
		we?.(i);
		let a = i !== null;
		for (let e = 0; e < 2; e++) a && dt(i.rn[e], r[e]), this.rn[e] = a || this.rn[e].length ? [].concat(a ? [] : r[e], this.rn[e]) : r[e];
		if (Ke.length !== 0) {
			let e = Ke.splice(0).sort((e, t) => e.he - t.he);
			for (let t = 0; t < e.length; t++) e[t].R & 64 || L(e[t]);
		}
		be?.();
	}
	run(e) {
		let t = this.rn[e - 1];
		t.length && (this.rn[e - 1] = [], Ct(t, e));
	}
	enqueue(e, t, n = Ne) {
		e && (n?.P ? n : this).rn[e - 1].push(t), M();
	}
	notify(e, t, n, r) {
		return _e?.(e, n & t, r) ? !0 : t & 1 ? (n & 1 && Ne === null && Le(null), !0) : !1;
	}
};
function ct(e) {
	let t;
	for (let n = 0; n < e.fn.length; n++) {
		let r = e.fn[n], a = r.T?.U?.source;
		if (!(r.R & 64 || r.m & 2 && (r.i || !(r.l & 8388608)) && a !== r && (a?.m ?? 2) & 2) && r.R & 2048) {
			t = 1, e.P || (r.R &= ~i), r.Ae = !1;
			for (let e = r.pe; e !== null; e = e.Ge) e.i && (e.Ae = !1);
			he?.(r), wt(r);
		}
	}
	return e.fn.length = 0, t;
}
function lt(e) {
	let t = ct(e);
	for (let t = 0; t < e.ln.length; t++) {
		let n = e.ln[t];
		n.T.Re !== null && O(n) === e && (n.T.Re = null, bt(n));
	}
	t ? P.rn[1].push(() => ut(e)) : ut(e);
}
function ut(e) {
	for (let t = 0; t < 2; t++) dt(P.rn[t], e.rn[t]), e.rn[t] = [];
}
function dt(e, t) {
	for (let n = 0; n < t.length; n++) e.push(t[n]);
}
var N = [];
function ft(e, t) {
	t.fn.push(e), e.R |= i;
}
function pt(e) {
	N.push(e), P.Y || Fn();
}
var mt = 0;
function ht() {
	mt++;
}
function gt(e) {
	e.we = mt;
	let t = !!(e.l & 512) && e.T?.De !== void 0;
	for (let n = e.o; n !== null; n = n.t) {
		let r = n.u;
		r.R & 4 && n.Ne === r.de && (n !== r._ || !e.X) && (r.R |= a), t && r.l & 8 ? r.R |= 256 : (wt(r), r.R & 8388608 && At(r._parent, 1));
	}
}
function _t(e) {
	e.Ae = !0, P.enqueue(e.i, e.W ??= st.q.bind(null, e));
}
function vt(e) {
	return e.ue !== _ && (e.le = e.ue, e.ue = _);
}
function yt(e) {
	return !(e.m & 4) && !!e.T?.Ee && !e.T.Ve && (e.ue = _, !0);
}
function bt(e) {
	if (!e.X) {
		e.l &= -385, vt(e);
		return;
	}
	let t = !!(e.m & 1) && (e.ue === _ || yt(e)), n = e.l & h;
	if (!t && e.T && (e.T.Te = null), e.l = t ? e.l & -1048833 | m : e.l & -3147137, n) {
		let t = e.ue;
		e.ue = _, e.ie = j + 1, un(e, 2, t);
	} else vt(e) && (e.m &= -5, e.T != null && (e.T.Ve = !1, e.T.je = _), e.i && e.i !== 3 && _t(e));
	e.Ie = !1, e.R &= ~r, e.T?.U ?? It(e), e.m & 1 || (e.m &= -5), t || e.T == null || e.T.me === null && e.T.Le === null || st.Ce(e, !1, !0);
}
function xt() {
	for (let e = 0; e < N.length; e++) {
		let t = N[e];
		t.l & 2304 || bt(t);
	}
	N.length = 0;
}
var P = new st();
function St(e) {
	if (tt > 0) return e ? e() : void 0;
	if (e) {
		et++;
		try {
			return e();
		} finally {
			try {
				St();
			} finally {
				et--;
			}
		}
	}
	if (!P.Y && !Qe) {
		for (; Ze;) P.flush();
		C();
	}
}
function Ct(e, t) {
	for (let n = 0; n < e.length; n++) e[n](t);
}
// node_modules/@solidjs/signals/dist/prod/core/heap.js
function wt(e) {
	A.Fe > e.he && (A.Fe = e.he), Et(e, A);
}
function Tt(e, t) {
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
function Et(e, t) {
	let n = e.R;
	n & 12 || (n & 1 ? e.R = n & -4 | 10 : (e.R = n | 8, t.p && At(e)), n & 16 || Tt(e, t));
}
function Dt(e, t) {
	let n = e.R;
	n & 28 || (e.R = n | 16, Tt(e, t));
}
function Ot(e, t) {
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
function kt(e) {
	if (!e.p) {
		e.p = !0;
		for (let t = 0; t <= e.Et; t++) for (let n = e.et[t]; n !== void 0; n = n.ve) n.R & 8 && At(n);
	}
}
function At(e, t = 2) {
	let n = e.R;
	if (!((n & 3) >= t)) {
		e.R = n & -4 | t;
		for (let t = e.o; t !== null; t = t.t) At(t.u, 1);
	}
}
function jt(e, t) {
	for (e.p = !1, e.Fe = 0; e.Fe <= e.Et; e.Fe++) {
		let n = e.et[e.Fe];
		for (; n !== void 0;) n.R & 8 ? t(n) : Mt(n, e), n = e.et[e.Fe];
	}
	e.Et = 0;
}
function Mt(e, t) {
	Ot(e, t);
	let n = e.he;
	for (let t = e.C; t; t = t.G) {
		let e = t.S;
		e.X && e.he >= n && (n = e.he + 1);
	}
	if (e.he !== n) {
		e.he = n, Nt(e, n);
		for (let n = e.o; n !== null; n = n.t) n.u !== e._parent && Dt(n.u, t);
	}
}
function Nt(e, t) {
	for (let n = e.pe; n; n = n.Ge) if (n.Qe) Nt(n, t);
	else if (n.he <= t) {
		let e = n.R & 24;
		Ot(n, A), n.he = t + 1, e && (e & 8 ? Et : Dt)(n, A), Nt(n, t + 1);
	}
}
// node_modules/@solidjs/signals/dist/prod/core/graph.js
var Pt;
function Ft(e) {
	let t = e.S, n = e.G, r = e.t, i = e.en;
	return r === null ? t.Ze = i : r.en = i, i === null ? (t.o = r, r === null && (t.l & 4096 ? Pt(t) : t.T?.Ye && ee(t.T.Ye), t.X && t.l & 32 && !(t.R & 32) && !(t.m & 1) && (Rt ? Rt.push(t) : Bt(t)))) : i.t = r, n;
}
function It(e) {
	let t = e._, n = t === null ? e.C : t.G;
	if (n !== null) {
		do
			n = Ft(n);
		while (n !== null);
		t === null ? e.C = null : t.G = null;
	}
}
function Lt(e) {
	e.C && (e._ = null, It(e));
}
var Rt = null, zt = (e) => Rt = e;
function Bt(e) {
	Ot(e, A), Lt(e), w(e, !0);
}
var Vt = new b();
function Ht() {
	if (Vt.size !== 0) {
		for (let e of Vt) !e.o && e.l & 32 && !(e.m & 1) && !(e.R & 96) && Bt(e);
		Vt.clear();
	}
}
function Ut(e, t) {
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
	n === null ? t.C = o : n.G = o, a === null ? e.o = o : a.t = o, ht();
}
// node_modules/@solidjs/signals/dist/prod/core/async.js
function Wt(e, t) {
	return !e.T?.se?.has(t) && ((R(e).se ??= new b()).add(t), !0);
}
function Gt(e, t) {
	let n = e.T?.se;
	return n?.delete(t) ? (n.size || (e.T.se = void 0), !0) : !1;
}
function Kt(e) {
	e.T !== null && (e.T.Ee = null);
}
function qt(e) {
	e.T !== null && (e.T.se = void 0);
}
function Jt(e, t) {
	for (let n = e.C; n; n = n.G) {
		let e = n.S;
		if (!(e.R & 64) && (e === t ? e.m & 1 : e.T?.se?.has(t))) return !0;
	}
	return !1;
}
function Yt(e, t) {
	R(e).fe = !0, t.source && Wt(e, t.source), e.m & 2 || Xt(e, t.source, t);
}
function Xt(t, n, r) {
	if (!n) {
		t.T !== null && (t.T.U = null);
		return;
	}
	let i = r instanceof e && r.source === n ? r : t.T?.U;
	R(t).U = i instanceof e && i.source === n ? i : new e(n);
}
function Zt(e, t) {
	for (let n = e.o; n !== null; n = n.t) t(n.u, n);
}
function Qt(e, t) {
	let n = new b(), r = (e) => {
		let i = n.has(e);
		t(e, i) !== !1 && !i && (n.add(e), Zt(e, r));
	};
	Zt(e, r);
}
function $t(e) {
	e.X && e.l & 32 && !e.o && !(e.R & 32) && !(e.m & 1) && (e.R & 8 ? e.R |= d : Bt(e));
}
function en(e) {
	let t;
	if (Qt(e, (e, n) => {
		!n && !e.o && e.l & 32 && (t ??= []).push(e);
	}), t) for (let e of t) $t(e);
}
function tn(e, n, r) {
	return !(e.l & 256 || r && e.R & 16384 && P.Y && !e.rr) || Ne ? !1 : (qt(e), e.T && (e.T.fe = !1), (e.m &= 6) & 2 || Xt(e), e.ue = n instanceof t ? n : new t(e, n), e.l |= 128 | h, rn(e), M(), !0);
}
function nn(e, t) {
	let n = !1;
	Qt(e, (e, r) => {
		!r && e.T?.U === t && (wt(e), n = !0);
	}), n && M();
}
function rn(e, t = e) {
	Gt(e, t);
	let n = !1, r;
	if (Qt(e, (i, a) => {
		if (a || t !== e && Jt(i, t) || !Gt(i, t)) return !1;
		i.ie = j;
		let o = i.T?.se?.values().next().value, s = i.m & 2;
		o ? s || Xt(i, o) : (i.m &= -2, s || Xt(i), i.l & 256 && !(t.m & 1) && Le(O(i)), i.T?.fe && (wt(i), n = !0), i.T !== null && (i.T.fe = !1), !i.o && i.l & 32 && (r ??= []).push(i), De?.(i, e));
	}), r) for (let e of r) $t(e);
	n && M();
}
function an(e) {
	return typeof e == "object" && !!e && typeof e.then == "function";
}
function on(e) {
	let t = e.T?.Se;
	t != null && (e.T.Se = null, t());
}
function sn(t, n, r, i) {
	let a = !1, o = !1;
	if (typeof n == "object" && n && kn(() => {
		a = n[Symbol.asyncIterator], o = !a && an(n);
	}), !o && !a) return t.T !== null && (t.T.Ee = null), t.Ie = !1, n;
	R(t).Ee = n, t.T.ce = nt || 0x7fffffff, t.T.se = void 0;
	let s, c = (r) => {
		if (t.T?.Ee !== n) return;
		let a = r instanceof e;
		a && t.Ie ? (Kt(t), Yt(t, r), t.ie = j) : ((a || !tn(t, r)) && (un(t, a ? 1 : 2, r), a || w(t, !1, !0)), a && rn(t), t.ie = j, a || en(t), i?.(r, a));
	}, l = (e, i) => {
		if (t.T?.Ee !== n || t.R & 2) return;
		let a = Ee && N.some((e) => e.ue !== _), o = t.m & 4;
		if (ln(t), r) {
			if (!r(e, o, c)) return;
		} else Xn(t, () => e);
		t.ue === _ && (t.Ie = !1, It(t)), rn(t), M(), (i || !a) && St(), i?.();
	}, u = () => t.l & 32 && !t.o && !(t.m & 1) ? (Bt(t), !0) : !1, d = (e, r) => {
		let i = e[Symbol.asyncIterator](), a = !1, o = !1, d = !r, f = () => {
			if (!o) {
				o = !0;
				try {
					let e = i.return?.();
					an(e) && e.then(void 0, () => {});
				} catch {}
			}
		};
		oe(f, r), R(t).Se = f;
		let p = () => {
			try {
				u() || m();
			} catch (e) {
				c(e);
			}
		}, m = () => {
			let e, r, f = !1, h = !1, g = !0, _ = i.next();
			if ((an(_) ? _ : { then: (e) => void e(_) }).then((r) => {
				if (g && d) e = r, f = !0, r.done && (o = !0);
				else if (t.T?.Ee !== n) return;
				else r.done ? (o = !0, a ? (M(), St()) : l(void 0), u()) : (a = !0, l(r.value, p));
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
		if (typeof e == "object" && e && kn(() => {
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
			throw new e(I);
		}
		t.Ie = !1;
	}
	return s;
}
function cn(e, t = !1) {
	e.T?.se && qt(e), e.T?.fe && (e.T.fe = !1), e.m = t ? 0 : e.m & 4, e.T?.U && Xt(e);
	let n = Cn(e);
	n && n.call(e);
}
function ln(e, t = !1) {
	let n = e.T?.se;
	n && (n.delete(e), n.size) ? (e.T.fe = !1, t && (e.m = 1), Xt(e, n.values().next().value)) : cn(e, t);
}
function un(n, r, i) {
	r === 2 && !(i instanceof t) && !(i instanceof e) && (i = new t(n, i));
	let a = r === 1 && i instanceof e && i.source;
	a ? (n.m & 2 && (n.T.Te = n.T.U), Wt(n, a)) : qt(n), n.m = r | (r === 2 ? n.m & 12 ? 8 : 0 : r === 1 && n.m & 8 ? 4 : n.m & 4), a ? Xt(n, a, i) : R(n).U = i;
	let o = Cn(n);
	o ? o.call(n) : dn(n, r, i);
}
function dn(t, n, r) {
	let i = n === 1 && r instanceof e && r.source;
	Zt(t, (e, a) => {
		e.ie = j, e.l & 16384 || n === 1 && a.Ne !== e.de ? (n !== 1 && Gt(e, t) && rn(e, t), wt(e), M()) : i && e.T?.se?.has(i) ? Ne === null && (e.l & 2304) == 256 && P.Y && !ve?.(e, i.ie === j) && Le(O(e)) : (i || n !== 1 && (e.T?.U !== r || e.T?.se)) && (pt(e), n !== 1 || (e.l & 2304) != 256 || e.i || Le(O(e)), un(e, n, r), e.rr?.st(n, r));
	});
}
st._e = (e) => {
	e.i === 3 ? (Ot(e, A), e.Ae = !0, P.enqueue(2, e.Z)) : e.R & 32 && !(e.R & 65536) ? qe(e) : L(e);
}, st.Ce = w;
var F = !1, I = null, fn;
function L(t, n = !1) {
	ht();
	let r = t.i, f, p = Ne, m = ue && (fn = n && (p || fn)), g = t.l & h;
	if (!n) {
		if (Ot(t, A), t.T !== null && (t.T.Ee = null, on(t)), t.l & 256) {
			let e = O(t);
			e.P || t.l & 524288 || (t.l & 8421376 ? e !== D && !(t.m & 4 || t.l & 1048576) && (t.ue !== _ && gt(t), t.ue = _, t.l &= -257) : Fe(e, ve?.(t, t.m & 4)));
		}
		if (r === 3 || t.l & 128) {
			let e = Rt;
			zt(f = []), w(t), zt(e);
		} else (t.pe !== null || t.ke !== null) && yn(t);
		t.l & 2097152 && (t.ue = _, t.l ^= h);
	}
	let v = t.m & 4, y = t.m & 2 && t.T?.U, b = !!(t.m & 1) && t.T?.se, x = t.T?.se?.has(t), S = !1, ee = !!(t.R & 8192) && !(t.T !== null && !t.T.Ve && (t.m & 1 || t.ue !== _ && !t.T.Ht && !(t.R & 1024))), C = I;
	I = t, t._ = null, t.de++;
	let te = t.R & d;
	t.R = 4 | t.R & (32 | o), t.ie = j;
	let T = t.ue === _ ? t.le : t.ue, ne = t.he, re = !1, E = !1, ie = F;
	F = !0;
	try {
		if (t.l & 64) T = t.X(T), t.T !== null && (t.T.Ee = null), t.Ie = !1;
		else {
			let e = t.T?.Ee, n = t.X(T), r = typeof n == "object" && !!n, i = t.T?.Ee !== e;
			T = i || !r ? n : sn(t, n), !i && !r && (t.T !== null && (t.T.Ee = null), t.Ie = !1);
		}
		t.m === 0 && t.T === null || cn(t, n);
	} catch (n) {
		let r = n instanceof e;
		if (r && t.Ie) Yt(t, n);
		else if ((r || !(S = tn(t, n, !0))) && (r && (R(t).fe = !0), un(t, r ? 1 : 2, n), r && x && !t.T?.Ee && rn(t)), (r || S) && b) for (let e of b) e !== t && (e.R & 64 || !(t.T?.se?.has(e) && (e.m & 1 || Jt(t, e)))) && rn(t, e);
	} finally {
		if (F = ie, re = (t.R & a) !== 0, E = !!(t.R & (m ? p || r || !(t.m & 1) ? 128 | s : 0 : 128)), t.R = t.R & (96 | i | s | c | l | u) | (n ? t.R & 256 : 0), I = C, f) for (let e of f) $t(e);
		t.T !== null && (t.T.Ve = ee && !!(t.m & 1));
	}
	if (t.R & 64) {
		Lt(t), Kt(t);
		return;
	}
	let ae = !!t.T?.U || S;
	if (!ae) {
		let e = t.ue === _, i = e ? t.le : t.ue, a = D ?? Pe, o = e && v && !r || !!t.T?.Te || !!(y && a) || !!g || !Yn(t, i, T);
		if (r && o && !(t.R & 262144 && !t.Ae && Object.is(t.ge, T)) && e && (t.Ae = !t.T?.U, n || P.enqueue(r, t.W ??= st.q.bind(null, t), null)), !ae) {
			if (o) (n ? !(a !== null && (E || vn(C)?.R & 128)) : r && t.ue === _) ? t.le = T : (t.ue = T, y && (t.T.Te = y), n && (Je(t, a), t.m |= 4, ve?.(t, !m && D))), t.o !== null && gt(t);
			else if (t.he != ne) for (let e = t.o; e !== null; e = e.t) Dt(e.u, A);
		}
		if (!o && !t.T?.U && (y && nn(t, y), b)) for (let e of b) e !== t && rn(t, e);
		x && !(t.m & 5) && rn(t);
	}
	if (n && E && t.m & 1) {
		let e = D ?? Pe;
		e && !e.P && (r && ve?.(t) === 2 || Je(t, e));
	}
	t.T?.U || t.ue !== _ || r && t.Ae || (n || r === 3 ? It(t) : Ge(t)), (t.ue !== _ || t.T !== null && (t.T.me !== null || t.T.Le !== null) || t.m & 5 && (!n || t.m & 1)) && (t.l |= 128, pt(t)), re && (wt(t), M()), te && $t(t);
}
function pn(e) {
	if (!(e.R & 68)) {
		if (e.R & 1) for (let t = e.C; t; t = t.G) {
			let n = t.S;
			if (n.X && pn(n), e.R & 2) break;
		}
		(e.R & 2 || e.m & 1 && e.T?.U && e.ie < j && !e.T?.Ee) && L(e), e.R &= 376 | r | i | s | c | l | u;
	}
}
function mn(e, t) {
	let n = t?.transparent ?? !1, r = typeof t == "object" && !!t && "loadingValue" in t, i = {
		id: E(t, n, I),
		l: (n ? 4 : 0) | !!t?.ownedWrite | (!I || t?.lazy ? 32 : 0) | (t?.sync ? 64 : 0) | (t?.ae ? 2 : 0) | (t?.xe ?? 0),
		ye: t?.equals ?? Dn,
		ke: null,
		A: I?.A ?? v,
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
		_parent: I,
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
	return t?.unobserved && (R(i).Ye = t.unobserved), Tn(i, t), i;
}
function R(e) {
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
function hn(e, t) {
	e.R |= 128, (t.m & 4 || e.i !== 1) && Fe(O(t), !e.i && e.m & 4 || ve?.(e));
}
function gn(e, t) {
	let n = Te && e.l & 32768, r = ue && Ne !== null;
	if (!(n && ke(e, t)) && !((!r || e.m & 4 && t.m & 1) && !n && (!(e.l & 1 << 23) || t.l & 1024))) {
		let i = O(t);
		if (r && Ne.over && k(Ne.over) === i && !n) return !1;
		if (!(!r && i === D && !n || _n(e, i))) return ft(e, i), (r || n) && ge(e, t), !0;
	}
	return hn(e, t), !1;
}
function _n(e, t) {
	return (e.m & 4 || e.l & 1048576) && e.l & 256 && O(e) === t;
}
function vn(e) {
	return e !== null && e.Qe ? e.Ke : e;
}
function yn(e) {
	x(e);
	let t = R(e);
	t.Le = e.ke, t.me = e.pe, e.ke = null, e.pe = null, e.be = 0;
}
function bn(e, t, n, r, i) {
	let a = i?.transparent ?? !1, o = {
		id: E(i, a, I),
		l: r << 23 | (a ? 4 : 0) | !!i?.ownedWrite | (i?.sync ? 64 : 0) | (i?.xe ?? 0),
		ye: !1,
		ke: null,
		A: I?.A ?? v,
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
		_parent: I,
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
	return i?.unobserved && (R(o).Ye = i.unobserved), Tn(o, wn), o;
}
var xn = null;
function Sn(e) {
	xn = e;
}
function Cn(e) {
	return e.i ? xn : null;
}
var wn = { lazy: !0 };
function Tn(e, t) {
	e.We = e;
	let n = I?.Qe ? I.Ke : I;
	I && te(I, e), n && (e.he = n.he + 1), Ae?.(e), !t?.lazy && L(e, !0);
}
function En(e, t) {
	let n = {
		ye: t?.equals ?? Dn,
		l: +!!t?.ownedWrite | (t?.ae ? 2 : 0),
		le: e,
		o: null,
		Ze: null,
		ie: j,
		ue: _,
		we: -1,
		T: null
	};
	return t?.unobserved && (R(n).Ye = t.unobserved), n;
}
function Dn(e, t) {
	return e === t;
}
var On = null;
function kn(e, t) {
	let n = F;
	F = !1;
	try {
		return e();
	} finally {
		F = n;
	}
}
var An = 0;
function jn(e) {
	let t = An;
	An = I;
	try {
		kn(e);
	} finally {
		An = t;
	}
}
function Mn(e, t) {
	if (e.R & 512) e.R &= -513, L(e, !0);
	else if (e.R & 64 && e.l & 32) {
		let t = e._parent;
		if (t !== null) {
			if (t.R & 64) {
				e.l &= -33;
				return;
			}
			e.R & 32 || te(t, e);
		}
		L(e, !0);
	}
}
function Nn(e, t) {
	return !t || e.ue === _ || t.l & 16;
}
var Pn = !1;
function Fn() {
	Pn = !0;
}
function In(e) {
	return P.Y || e.ue === _ || e.l & 4194304 ? _ : e.l & 256 ? e.T.Be === j ? e.T.je : _ : e.le;
}
function Ln(e) {
	let t = e.T;
	t.Be !== j && (t.je = e.ue, t.Be = j, Pn = !0);
}
var Rn = [];
function zn(e) {
	return e.R |= a, !0;
}
function Bn() {
	if (Pn = !1, Rn.length !== 0) {
		for (let e of Rn) e.l &= ~g;
		Rn.length = 0;
	}
}
function Vn(e, t) {
	e.he >= A.Fe || e.R & 1 ? (At(t), kt(A), pn(e)) : t.l & 65536 && pn(e);
	let n = e.he;
	e._parent === t ? e.R |= f : n >= t.he && Nt(t, t.he = n + 1);
}
function Hn() {
	return I.R & i;
}
function Un(e) {
	let t = I;
	if (t?.Qe && (t = t.Ke), On !== null) return On(e, t);
	if (typeof e.X == "function" && Mn(e), !e.X && e.T?.De === void 0 && (!Pn || e.ue === _) && !(e.l & 2048)) return t && (F && Ut(e, t), e.l & 256 && !(t.l & 16) && gn(t, e)) || !t || e.ue === _ || t.l & 16 || e.ue === e.le && Object.is(e.ue, e.le) ? e.le : (Kn(t), e.ue);
	let n = !1, r;
	if (t && (F && (r = Ut(e, t), e.X && Vn(e, t)), e.l & 256 && !(e.l & 2048) && !(t.l & 16) && (e.m & 4 ? hn(t, e) : n = gn(t, e))), e.m & 1 && !n) {
		if (t) {
			if (!(t.l & 16 || An !== 0 && !F) || e.m & 4) throw !F && e !== t && Ut(e, t), e.T?.U;
		} else if (e.m & 4) throw e.T?.U;
	}
	if (e.X && e.m & 2) {
		if (r && e.ie < j && !(e.R & 32)) return L(e), Un(e);
		throw !n && e.l & 2097152 && Gn(e, t), e.T?.U;
	}
	(n || !t) && Wn(e);
	let i = Gn(e, n ? null : t);
	return !t && typeof e.X == "function" && e.l & 32 && !(e.m & 1) && !e.o && (Vt.add(e), M()), i;
}
function Wn(e) {
	if (e.T?.Te) throw e.T.Te;
}
function Gn(t, n) {
	if (t.ue !== _ && t.m & 4 && (!n || n.l & 16)) {
		if (An !== 0) {
			let e = vn(I);
			if (e && t.l & 256 && _n(e, O(t))) return t.ue;
		}
		throw new e(null);
	}
	let r = n && Pn ? In(t) : _;
	if (r !== _) return zn(n), r;
	if (Nn(t, n)) return t.le;
	if (Kn(n, t), t.l & 2097152) throw t.ue;
	return t.ue;
}
function Kn(e, t) {
	t?.m & 4 || (e.R |= s);
}
function qn(e) {
	P.Y || e.l & 4194304 || (e.l |= g, Rn.push(e));
}
var Jn = null;
function Yn(t, n, r) {
	if (t.ye === Dn) return n === r;
	try {
		return t.ye && t.ye(n, r);
	} catch (n) {
		if (!(n instanceof e)) return un(t, 2, n), !0;
	}
}
function Xn(e, t) {
	Jn !== null && Jn(e);
	let n = e.ue === _ ? e.le : e.ue;
	if (typeof t == "function" && (t = t(n)), e.l & 256 && Le(O(e)), !(e.m & 4 || e.T?.Te || !Yn(e, n, t))) return t;
	let r = e.ue !== _;
	return r ? e.l & 256 && !P.Y && Ln(e) : pt(e), e.ue = t, I !== null && qn(e), e.X !== void 0 && (e.ie = j), r && e.we === mt || (gt(e), M()), t;
}
function Zn(e, t) {
	let n = e.l & 256 && !(e.R & 1024) && O(e) !== D;
	if (n && typeof t == "function") {
		let n = t(e.le);
		t = () => n;
	}
	return e.m & 2 && (e.T.Te = e.T.U, un(e, 0)), t = Xn(e, t), e.l &= ~h, n ? (e.R = e.R & -2 | 2, Et(e, A), M()) : e.ue !== _ && (e.R |= r), t;
}
function Qn(e, t, n) {
	let r = I, i = F;
	I = e, F = !1;
	try {
		return n === void 0 ? t() : t(n);
	} finally {
		I = r, F = i;
	}
}
function $n(e, t = !0) {
	try {
		return e();
	} finally {}
}
// node_modules/@solidjs/signals/dist/prod/core/identities.js
var er = null;
// node_modules/@solidjs/signals/dist/prod/core/effect.js
function tr(e, t, n, r) {
	let i = bn(e, t, n, r?.user ? 2 : 1, r);
	L(i, !0), r?.defer ? vt(i) : i.ue === _ && (i.T?.Re?.P || i.i === 2 || r?.schedule ? P.enqueue(i.i, ir.bind(null, i), i.T?.Re) : ir(i, 0));
}
function nr() {
	let e = this.m, t = this.T?.U;
	if (e & 2) {
		if (P.notify(this, 1, 0), this.i === 2) {
			this.m & 2 && _t(this);
			return;
		}
		rr(this, n(t));
	} else this.i === 2 ? e & 1 && this.Ae && !t?.source?.T?.Ve && (R(this).fe = !(this.Ae = !1)) : this.i === 1 && P.notify(this, 3, e, t);
}
function rr(e, t, n) {
	if (!P.notify(e, 2, 2)) throw at(t), t;
}
function ir(e, r) {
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
			rr(e, t);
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
		R(e).U = new t(e, n), e.m |= 2, rr(e, n);
	} finally {
		e.ge = e.le, e.Ae = !1, i && It(e);
	}
}
st.q = ir;
function ar(e, t) {
	let n = !1, r, i = () => {
		if (!a.Ae || a.R & 64 || xe?.(a)) return;
		let e = mt;
		n = !1;
		try {
			a.Ae = !1, L(a);
		} finally {}
		for (let t = a.C; t !== null; t = t.G) {
			let o = t.S;
			if (o.ue !== _ && !(o.l & 2048) && (o.ue !== o.le || !Object.is(o.ue, o.le))) {
				if (o.l & 256) n || (n = !0, O(o).rn[1].push(r ||= () => {
					n && (a.Ae = !0, i());
				}));
				else if (o.we <= e || o.X) {
					wt(a), M();
					break;
				}
			}
		}
	}, a = mn(() => {
		let t = a.ze;
		a.ze = void 0, t?.();
		let n = $n(e);
		a.ze = typeof n == "function" ? n : void 0;
	}, {
		...t,
		lazy: !0
	});
	a.ze = void 0, a.l = a.l & -33 | 16, a.Ae = !0, a.i = 3, a.Z = i, wt(a), M();
}
Sn(nr);
// node_modules/@solidjs/signals/dist/prod/store/types.js
var or = Symbol(0), sr = Symbol(0);
// node_modules/@solidjs/signals/dist/prod/signals.js
function cr(e) {
	let t = Un.bind(null, e);
	return t[y] = e, t;
}
function lr(e, t) {
	if (typeof e == "function") {
		let n = mn(e, t);
		return n.l &= -33, [cr(n), Zn.bind(null, n)];
	}
	let n = En(e, t);
	return er !== null && er(n), [cr(n), Xn.bind(null, n)];
}
function ur(e, t) {
	return cr(mn(e, t));
}
function dr(e, t, n) {
	tr(e, t, void 0, n);
}
function fr(e) {
	let t = ae();
	t && !(t.l & 16) ? ar(() => kn(e), void 0) : P.enqueue(2, function t() {
		if (A.Et >= A.Fe) return P.enqueue(2, t);
		e();
	});
}
// node_modules/@solidjs/signals/dist/prod/map.js
function pr(e, t, n) {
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
	}, s = mn(br.bind(o), void 0);
	return s.l &= -33, cr(s);
}
var mr = { ownedWrite: !0 };
function hr(e, t, n, r) {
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
	return gr(e, t, n, r, o, s, c);
}
function gr(e, t, n, r, i, a, o) {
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
function _r(e, t, n, r, i, a, o, s, c) {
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
function vr(e, t, n, r, i, a, o, s, c) {
	let l = e.ln, u = e.ct, d = e.lt, f = e.it, p = n - f, m, h;
	if (p > 0) for (l.length = n, u && (u.length = n), d && (d.length = n), m = f - 1, h = n - 1; m > i; m--, h--) l[h] = l[m], u && (u[h] = u[m]), d && (d[h] = d[m]);
	else if (p < 0) {
		for (m = i + 1, h = a + 1; m < f; m++, h++) l[h] = l[m], u && (u[h] = u[m]), d && (d[h] = d[m]);
		l.length = n, u && (u.length = n), d && (d.length = n);
	}
	for (h = r; h <= a; h++) l[h] = o[h - r], u && yr(u[h] = s[h - r], t[h]), d && Xn(d[h] = c[h - r], h);
	for (h = a + 1; h < n; h++) u && yr(u[h], t[h]), d && p !== 0 && Xn(d[h], h);
}
var yr = (e, t) => e.le === t && e.ue === _ || Xn(e, t);
function br() {
	this.H.Ke = ae();
	let e = this.st() || [];
	e[or];
	let t = e.length;
	return Qn(this.H, xr.bind(this, e, t)), this.ht;
}
function xr(e, t) {
	let n = e.slice(0), r, i, a, o, s, c = this.ct ? this.ut ? () => (o[a] = En(n[i], mr), this.ft(cr(o[a]), i)) : () => (o[a] = En(n[i], mr), s && (s[a] = En(i, mr)), this.ft(cr(o[a]), s ? cr(s[a]) : void 0)) : this.lt ? () => {
		let e = n[i];
		return s[a] = En(i, mr), this.ft(e, cr(s[a]));
	} : () => {
		let e = n[i];
		return this.ft(e);
	};
	if (t === 0) this.it !== 0 && (this.H.dispose(!1), this.ln = [], this.ot = [], this.ht = [], this.it = 0, this.ct &&= [], this.lt &&= []), this.L && !this.ht.length && (this.ln[0]?.dispose(), this.ht[0] = Qn(this.ln[0] = ce(), this.L));
	else if (this.it === 0) {
		let e = Array(t), l = Array(t);
		o = this.ct && Array(t), s = this.lt && Array(t);
		try {
			for (i = 0; i < t; i++) a = i, e[i] = Qn(l[i] = ce(), c);
		} catch (e) {
			for (r = 0; r <= i; r++) l[r]?.dispose();
			throw e;
		}
		this.ln[0] && this.ln[0].dispose(), this.ht = e, this.ln = l, o && (this.ct = o), s && (this.lt = s), this.ot = n, this.it = t;
	} else {
		let e, l, u, d, f, p, m, h, g;
		for (e = 0, l = Math.min(this.it, t); e < l && (this.ot[e] === n[e] || this.ct && Sr(this.Xe, this.ot[e], n[e])); e++) this.ct && yr(this.ct[e], n[e]);
		for (l = this.it - 1, u = t - 1; l >= e && u >= e && (this.ot[l] === n[u] || this.ct && Sr(this.Xe, this.ot[l], n[u])); l--, u--);
		if (e === t && this.it === t) {
			this.ot = n;
			return;
		}
		if (t <= this.it && l - e > 64 && this.ct === void 0 && this.lt === void 0) {
			let r = e + (u - e >> 1), i = n[r], a = Math.min(l, r + 32), o = Math.max(e, r - 32);
			for (; o <= a && this.ot[o] !== i;) o++;
			if (o <= a && hr(this, n, t, e)) return;
		}
		let _ = t - this.it, v = u - e + 1, y = Array(t), b = Array(v);
		o = this.ct ? Array(v) : void 0, s = this.lt ? Array(v) : void 0;
		let x = _ < 0 ? _r(this, n, e, l, u, y, b, o, s) : null;
		if (x !== null) x.length !== 0 && (h = x);
		else {
			for (p = /* @__PURE__ */ new Map(), m = Array(v), i = u; i >= e; i--) d = n[i], f = this.Xe ? this.Xe(d) : d, r = p.get(f), m[i - e] = r === void 0 ? -1 : r, p.set(f, i);
			for (r = e; r <= l; r++) d = this.ot[r], f = this.Xe ? this.Xe(d) : d, i = p.get(f), i !== void 0 && i !== -1 ? (y[i] = this.ht[r], b[i - e] = this.ln[r], o && (o[i - e] = this.ct[r]), s && (s[i - e] = this.lt[r]), i = m[i - e], p.set(f, i)) : (h ??= []).push(this.ln[r]);
			try {
				for (i = e; i <= u; i++) b[i - e] === void 0 && ((g ??= []).push(b[i - e] = ce()), a = i - e, y[i] = Qn(b[i - e], c));
			} catch (e) {
				if (g) for (r = 0; r < g.length; r++) g[r].dispose();
				throw e;
			}
		}
		for (r = 0; r < e; r++) y[r] = this.ht[r];
		for (i = u + 1; i < t; i++) y[i] = this.ht[i - _];
		if (vr(this, n, t, e, l, u, b, o, s), this.ht = y, this.it = t, this.ot = n, h) for (r = 0; r < h.length; r++) h[r].dispose();
	}
}
function Sr(e, t, n) {
	return !e || e(t) === e(n);
}
// node_modules/@solidjs/signals/dist/prod/flatten.js
function Cr(e, t) {
	if (typeof e == "function" && !e.length) {
		if (t?.doNotUnwrap) return e;
		do
			e = e();
		while (typeof e == "function" && !e.length);
	}
	if (!t?.skipNonRendered || e != null && e !== !0 && e !== !1 && e !== "") {
		if (Array.isArray(e)) {
			let n = [];
			return wr(e, n, t) ? () => {
				let e = [];
				return wr(n, e, {
					...t,
					doNotUnwrap: !1
				}), e;
			} : n;
		}
		return e;
	}
}
function wr(t, n = [], r) {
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
		Array.isArray(e) ? a = wr(e, n, r) || a : r?.skipNonRendered && (e == null || e === !0 || e === !1 || e === "") || n.push(e);
	} catch (t) {
		if (!(t instanceof e)) throw t;
		i = t;
	}
	if (i) throw i;
	return a;
}
// node_modules/solid-js/dist/solid.js
var Tr = !1, Er = {
	hydrating: !1,
	registry: void 0,
	done: !1
}, Dr = (...e) => ur(...e), z = lr, Or = le, kr = dr;
function B(e, t, n, r) {
	return kn(() => e(t || {}));
}
var Ar = (e) => {
	throw `Stale read from <${e}>.`;
};
function jr(e) {
	let t = "fallback" in e ? {
		keyed: e.keyed,
		fallback: () => e.fallback
	} : { keyed: e.keyed };
	return pr(() => e.each, e.children, t);
}
function Mr(e) {
	let t = e.keyed, n = ur(() => e.when, void 0), r = t ? n : ur(n, {
		equals: (e, t) => !e == !t,
		sync: !0
	});
	return ur(() => {
		let i = r();
		if (i) {
			let a = e.children;
			return typeof a == "function" && a.length > 0 ? kn(t ? () => a(i) : () => a(() => (r() || Ar("Show"), n())), Tr) : a;
		}
		return e.fallback;
	}, { sync: !0 });
}
// node_modules/solid-js/dist/internal.js
var Nr = Hn, Pr = Er, V = /*#__PURE__*/ Symbol("slot"), Fr = /*#__PURE__*/ Symbol("index"), Ir = {
	transparent: !0,
	sync: !0
}, Lr = { sync: !0 };
function H(e, t, n) {
	kr(e, t, n ? {
		sync: !0,
		...n,
		transparent: !n.scope
	} : Ir);
}
function U(e) {
	return ae() ? Dr(() => e(), Lr) : e;
}
function Rr(e, t, n, r) {
	let i = n.length, a = t.length, o = i, s = 0, c = 0, l, u, d, f;
	for (; s < a && t[s] === n[c];) s++, c++;
	if (s === a && c === o) return;
	let p = e.moveBefore && e.isConnected, m = r || e, h = (t, n) => {
		p && t.isConnected ? e.moveBefore(t, n) : e.insertBefore(t, n), (r || t[V]) && (t[V] = m);
	};
	if (!a) {
		for (let e of n) h(e, r);
		return;
	}
	let g = (t) => t && t.parentNode === e && (!(t = t[V]) || t === m), _ = (t) => {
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
			if (!l) for (l = 1, d = c; d < o;) n[d][Fr] = d++;
			if ((d = f[Fr]) >= 0 && n[d] === f) {
				if (c < d && d < o) {
					let i = s, l = 1;
					for (; ++i < a && i < o && t[i] === n[d + l];) l++;
					if (l > d - c) for (; c < d;) h(n[c++], f);
					else {
						let t = n[c++];
						s++, p ? h(t, f) : e.replaceChild(t, f), (r || t[V]) && (t[V] = m);
					}
				} else s++;
			} else f.remove(), s++;
		}
	}
}
var zr = "_$$", Br = "_$SOLID_EVENT_OWNER", Vr = Object.prototype.hasOwnProperty, Hr = {}, Ur = /* @__PURE__ */ new Set(), Wr = /* @__PURE__ */ new Map();
function Gr(e, t, n, r = {}) {
	let i;
	Jr(t);
	try {
		Or((a) => {
			i = a, r.onError && (ae()[rt] = r.onError);
			let o = e();
			t === document ? H(() => Cr(o), () => {}) : q(t, () => o, t.firstChild ? null : void 0, n, {
				...r.insertOptions,
				schedule: !0
			});
		}, { id: r.renderId }), St();
	} catch (e) {
		throw i && i(), Yr(t), e;
	}
	return () => {
		i(), Yr(t), t.textContent = "";
	};
}
function Kr(e, t, n) {
	let r = document.createElement("template");
	r.innerHTML = e;
	let i = r.content.firstChild;
	return n === 2 ? i.firstChild : i;
}
function W(e, t) {
	let n;
	return (r) => (n ||= Kr(e, r, t), t === 1 ? document.importNode(n, !0) : n.cloneNode(!0));
}
function qr(e) {
	for (let t of e) Ur.has(t) || (Ur.add(t), Wr.forEach((e, n) => $r(t, n, e)));
}
function Jr(e) {
	Xr(e, e);
}
function Yr(e) {
	Zr(e, e);
}
function Xr(e, t = e) {
	if (!e || !t) return;
	let n = Wr.get(e);
	n || Wr.set(e, n = {
		owners: /* @__PURE__ */ new Map(),
		handlers: /* @__PURE__ */ new Map()
	}), n.owners.set(t, (n.owners.get(t) || 0) + 1), Ur.forEach((t) => $r(t, e, n));
}
function Zr(e, t = e) {
	let n = Wr.get(e);
	if (!n) return;
	let r = n.owners.get(t);
	r > 1 ? n.owners.set(t, r - 1) : n.owners.delete(t), n.owners.size || (n.handlers.forEach((t, n) => {
		e.removeEventListener(n, Qr, !0), e.removeEventListener(n, t);
	}), Wr.delete(e));
}
function Qr(e) {
	delete e[Br];
}
function $r(e, t, n) {
	if (n.handlers.has(e)) return;
	let r = (e) => gi(e, t, n);
	n.handlers.set(e, r), t.addEventListener(e, Qr, !0), t.addEventListener(e, r);
}
var ei = (e) => e._$host || e.parentNode || e.host;
function ti(e, t) {
	let n = 0;
	for (; e;) {
		if (t.owners.has(e)) return {
			owner: e,
			distance: n
		};
		n++, e = ei(e);
	}
}
var ni = null, ri = [];
function ii(e, t) {
	for (let n = 0; n < e.length; n++) e[n](t);
}
function ai(e, t) {
	ni !== null && e._$claimed && ri.some((e) => e.includes(t.slice(t.indexOf(":") + 1))) && ii(ni, e);
}
function G(e, t, n) {
	if (fi(e)) return;
	let r = t === "multiple" && e.localName === "select";
	if (n == null || n === !1) e.removeAttribute(t);
	else if (e.setAttribute(t, n === !0 ? "" : n), r && !e._$multiple) {
		let t = e.options;
		for (let e = 0; e < t.length; e++) t[e].defaultSelected && (t[e].selected = !0);
	}
	r && (e._$multiple = !0), ai(e, t);
}
function oi(e, t, n) {
	if (typeof t == "number" && (t = "" + t), typeof n == "number" && (n = "" + n), fi(e)) {
		e._$classes = t && typeof t == "object" ? mi(t) : void 0;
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
	typeof n == "string" ? (r = {}, e.removeAttribute("class")) : r = e._$classes || mi(n || {}), t = mi(t);
	let i = Object.keys(t), a = Object.keys(r), o, s;
	for (o = 0, s = a.length; o < s; o++) {
		let n = a[o];
		n && n !== "undefined" && !Vr.call(t, n) && e.classList.remove(n);
	}
	for (o = 0, s = i.length; o < s; o++) {
		let n = i[o], a = !!t[n];
		n && n !== "undefined" && r[n] !== a && a && e.classList.add(n);
	}
	e._$classes = t;
}
function si(e) {
	if (typeof e != "object" || !e) return e;
	if (Array.isArray(e)) return e.map(si);
	if (e[sr] !== e) return e;
	let t = Reflect.ownKeys(e), n = {};
	for (let r = 0; r < t.length; r++) {
		let i = t[r];
		typeof i == "string" && (n[i] = e[i]);
	}
	return n;
}
function ci(e, t) {
	Array.isArray(e) ? e.flat(1e400).forEach((e) => e && e(t)) : e(t);
}
function li(e, t) {
	let n = kn(e);
	n !== void 0 && jn(() => ci(n, t));
}
var ui = { scope: !0 }, K = null, di = null;
function q(e, t, n, r, i) {
	let a = n !== void 0;
	if (a && !r && (r = []), K !== null && (r = K.claimInitial(e, a, r)), typeof t != "function" && (t = vi(t, r, a, !0), typeof t != "function")) {
		_i(e, t, r, n), di !== null && i && i.host && di(t, i.host);
		return;
	}
	if (a && r.length === 0) {
		let t = document.createTextNode("");
		e.insertBefore(t, n), r = [t];
	}
	let o = !1;
	H(() => {
		K !== null && (r = K.reclaimRegion(r, e, n));
		let s = vi(t(), r, a, !0), c = o;
		return o = !0, typeof s == "function" ? (H(() => (K !== null && (r = K.reclaimRegion(r, e, n)), vi(s, r, a)), (t) => {
			r = _i(e, t, r, n), di !== null && i && i.host && di(r, i.host);
		}, c && !(i && i.schedule) ? {
			...i,
			schedule: !0
		} : i), Hr) : s;
	}, (t) => {
		t !== Hr && (r = _i(e, t, r, n), di !== null && i && i.host && di(r, i.host));
	}, t.$s ? i ? {
		...i,
		scope: !0
	} : ui : i);
}
function fi(e) {
	return !Pr.hydrating || Pr.isClaiming && !Pr.isClaiming() ? !1 : !e || e.isConnected ? !0 : pi !== null && pi.claimed(e);
}
var pi = null;
function mi(e) {
	if (Array.isArray(e)) {
		let t = {};
		hi(e, t), e = t;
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
function hi(e, t) {
	for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n];
		Array.isArray(r) ? hi(r, t) : typeof r == "object" && r ? Object.assign(t, r) : typeof r != "boolean" && (r || r === 0) && (t[r] = !0);
	}
}
function gi(e, t, n) {
	if (K !== null && K.dedupEvent(e)) return;
	let r = e[Br], i;
	if (r) {
		if (r === !0 || r === t || !t.contains(r)) return;
		i = r;
	}
	let a = n.owners.size === 1 && n.owners.has(t) ? t : ti(e.target, n)?.owner;
	if (!a || a === i) return;
	e[Br] = a;
	let o = i || e.target, s = zr + e.type, c = (t, n) => Object.defineProperty(e, t, {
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
		for (; o && l() && !u();) o = ei(o);
	};
	if (i) i === e.target && (o = ei(i)), o && o !== a && d();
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
function _i(e, t, n, r) {
	if (K !== null && fi(e)) {
		if (t && t !== n) {
			let e = Array.isArray(t);
			for (let r of e ? t : [t]) if (r && r.nodeType) {
				if (!fi(r)) return n;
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
	if (K !== null && Pr.hydrating && t && t.length !== 0) {
		let r = [].concat(n ?? []), i = [].concat(t);
		if (i.every((t) => (t === r[0] && r.shift(), t?.parentNode === e))) {
			if (!r.length) return t;
			let e = 0, a;
			if ([].concat(n).every((t) => t === i[e] ? ++e : t.nodeType !== 1 || (a = Pr.registry?.get(t.getAttribute("_hk")) === t)) && a && e === i.length) return n;
		}
	}
	let i = typeof t;
	if (i === "string" || i === "number") {
		let r = typeof n;
		r === "string" || r === "number" ? e.firstChild.data = t : yi(e, n) ? e.textContent = t : (bi(e, n), e.insertBefore(document.createTextNode(t), e.firstChild));
	} else if (t === void 0) xi(e, n, r);
	else if (t.nodeType) Array.isArray(n) ? xi(e, n, r ?? null, t) : n != null && n.nodeType ? n.parentNode === e ? e.replaceChild(t, n) : e.appendChild(t) : n != null && e.firstChild ? e.replaceChild(t, e.firstChild) : e.appendChild(t), (r || t[V]) && (t[V] = r || e);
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
		t.length === 0 ? xi(e, n, r) : i ? Rr(e, n, t, r) : (n != null && xi(e, n), Rr(e, [], t));
	}
	return t;
}
function vi(e, t, n, r) {
	if (e = Cr(e, {
		skipNonRendered: !0,
		doNotUnwrap: r
	}), r && typeof e == "function") return e;
	if (n && !Array.isArray(e) && (e = [e ?? ""]), K !== null && Pr.hydrating && Array.isArray(e)) for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n], i = t && t[n], a = typeof r;
		(a === "string" || a === "number") && i && i.nodeType === 3 && fi(i) && (e[n] = i);
	}
	return e;
}
function yi(e, t) {
	if (t == null) return !0;
	if (Array.isArray(t)) return t.length ? e.firstChild === t[0] && e.lastChild === t[t.length - 1] : e.firstChild === null;
	if (t === "") return e.firstChild === null;
	if (t.nodeType) return e.firstChild === t && e.lastChild === t;
	let n = e.firstChild;
	return n !== null && n.nodeType === 3 && e.lastChild === n;
}
function bi(e, t) {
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
function xi(e, t, n, r) {
	if (n === void 0) return yi(e, t) ? e.textContent = "" : bi(e, t);
	if (t.length) {
		let i = !1;
		for (let a = t.length - 1; a >= 0; a--) {
			let o = t[a];
			if (r !== o) {
				let t = o[V], s = o.parentNode === e && (!t || t === (n || e));
				r && !i && !a ? s ? e.replaceChild(r, o) : e.insertBefore(r, n) : s && o.remove();
			} else i = !0;
		}
	} else r && e.insertBefore(r, n);
	r && (n || r[V]) && (r[V] = n || e);
}
// app.jsx
var Si = /* @__PURE__ */ W("<svg width=16 height=16 viewBox=\"0 0 24 24\"fill=none stroke=currentColor stroke-width=1.7 stroke-linecap=round stroke-linejoin=round aria-hidden=true><path>"), Ci = /* @__PURE__ */ W("<div class=provider><input type=hidden name=provider><input type=hidden name=model><button id=model-trigger type=button class=trigger aria-haspopup=dialog aria-controls=model-menu><img alt width=17 height=17><span></span></button><div id=model-menu role=dialog aria-label=\"Select model\"><div class=sources role=group aria-label=Providers></div><div class=model-content><div class=search><input id=model-search role=combobox aria-label=\"Search models\"placeholder=\"Search models…\"autocomplete=off aria-controls=model-list></div><ul role=listbox id=model-list aria-label=Models><!><!>"), wi = /* @__PURE__ */ W("<button type=button><img width=21 height=21 alt>"), Ti = /* @__PURE__ */ W("<li role=option><img width=17 height=17 alt><span>"), Ei = /* @__PURE__ */ W("<li class=hint>"), Di = /* @__PURE__ */ W("<svg class=terrain aria-hidden=true viewBox=\"0 0 600 120\"><defs><linearGradient id=silver><stop stop-color=#777 stop-opacity=0></stop><stop offset=.24 stop-color=#666></stop><stop offset=.53 stop-color=#dedede></stop><stop offset=.76 stop-color=#777></stop><stop offset=1 stop-color=#888 stop-opacity=0>"), Oi = /* @__PURE__ */ W("<svg><polyline fill=none stroke=url(#silver) stroke-width=.85></svg>", 2), ki = /* @__PURE__ */ W("<svg><animate attributeName=points dur=14s repeatCount=indefinite></svg>", 2), Ai = /* @__PURE__ */ W("<form class=setup><h1>What should we optimize?</h1><div class=composer><textarea name=objective aria-label=Objective required rows=3 placeholder=\"Describe what you want to improve…\"></textarea><div class=tools><div class=limit><button type=button aria-label=\"Fewer iterations\"></button><label><input aria-label=Iterations name=experiments type=number min=1 required><span></span></label><button type=button aria-label=\"More iterations\"></button></div><button class=primary title=\"Draft plan (Cmd or Ctrl + Enter)\"><!><!>"), ji = /* @__PURE__ */ W("<div class=plot>"), Mi = /* @__PURE__ */ W("<svg viewBox=\"0 0 900 176\"role=img aria-label=\"Measured score by iteration\"><path d=\"M10 22H890 M10 88H890 M10 154H890\"stroke=currentColor stroke-dasharray=\"3 5\"></path><polyline fill=none stroke=var(--trace) stroke-width=2.5>"), Ni = /* @__PURE__ */ W("<span>Waiting for baseline"), Pi = /* @__PURE__ */ W("<svg><circle r=4 fill=var(--trace)><title> · <!></svg>", 2), Fi = /* @__PURE__ */ W("<section class=heading><div><small><!> <!></small><h1></h1></div><button class=primary>"), Ii = /* @__PURE__ */ W("<section class=card><div class=stats><div><small>Best · </small><strong></strong></div><div><small>Baseline</small><strong></strong></div><div><small>Gain</small><strong></strong></div><div><small>Elapsed</small><strong></strong></div></div><footer><span> · <!></span><span>"), Li = /* @__PURE__ */ W("<nav><button>Archive"), Ri = /* @__PURE__ */ W("<h2>Iterations <span> / <!>"), zi = /* @__PURE__ */ W("<p>"), Bi = /* @__PURE__ */ W("<button>"), Vi = /* @__PURE__ */ W("<p>No completed iterations yet."), Hi = /* @__PURE__ */ W("<button class=row><span>#</span><b></b><span></span><em>"), Ui = /* @__PURE__ */ W("<section class=review><h3></h3><dl><dt>Model</dt><dd> · <!></dd><dt>Goal</dt><dd> <!><!></dd><dt>Budget</dt><dd> · <!></dd><dt>Sampling</dt><dd> · <!></dd><dt>Metric</dt><dd><code></code></dd><dt>Checks</dt><dd></dd><dt>Protected</dt><dd></dd></dl><details><summary>Full plan</summary><pre>"), Wi = /* @__PURE__ */ W("<dt>Setup"), Gi = /* @__PURE__ */ W("<dd><code>"), Ki = /* @__PURE__ */ W("<code>"), qi = /* @__PURE__ */ W("<dialog><header><h2></h2><button>Close</button></header><!><footer><!><!>"), Ji = /* @__PURE__ */ W("<pre>"), Yi = /* @__PURE__ */ W("<p role=alert>"), Xi = /* @__PURE__ */ W("<button>Revise"), Zi = /* @__PURE__ */ W("<button class=primary>"), Qi = /* @__PURE__ */ W("<button class=primary>Apply changes"), $i = /* @__PURE__ */ W("<header class=mast><b><svg width=23 height=23 viewBox=\"0 0 24 24\"fill=currentColor aria-hidden=true><path d=\"M22 2H10a10 10 0 0 0 0 20h12l-4-4h-8a6 6 0 0 1 0-12h8zM9 9h2v6H9zm4 0h2v4h-2zm4 0h2v6h-2z\"></path></svg>Caliper</b><div class=context><span></span><div>"), ea = /* @__PURE__ */ W("<p>Connecting…"), ta = {
	run: "Start run",
	stop: "Stop",
	resume: "Resume",
	diff: "Review changes",
	plan: "Review plan"
}, na = (e) => e == null ? "—" : e.toLocaleString("en-US", { maximumSignificantDigits: 6 }), [J, ra] = z(), [Y, ia] = z(""), [aa, oa] = z(""), [sa, ca] = z(""), [X, la] = z(), Z = () => J().run, Q = () => J().plan, ua = Dr(() => J()?.records.toReversed() ?? []);
async function da(e) {
	let t = await fetch(e ? "/api/command" : "/api/state", e ? {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(e)
	} : {}), n = await t.json();
	if (!t.ok) throw Error(n.error || t.statusText);
	return n;
}
async function fa() {
	try {
		let e = await da();
		ra(e);
		let t = e.plan?.agents.experiment.provider;
		["claude", "antigravity"].includes(t) && !Oa()[t] && Na({ id: t }), ca("");
	} catch (e) {
		ca("Dashboard disconnected · " + e.message);
	}
}
async function pa(e, ...t) {
	ia(e), oa("");
	try {
		let n = await da(t), [r] = t;
		[
			"plan",
			"init",
			"revise"
		].includes(r) ? la({
			title: "Evaluation plan",
			plan: n.plan,
			digest: n.digest
		}) : [
			"run",
			"resume",
			"stop",
			"archive",
			"approve"
		].includes(r) ? la() : la({
			title: e,
			text: r === "diff" ? n.patch || "No changes" : typeof n == "string" ? n || "No changes" : JSON.stringify(n, null, 2),
			apply: r === "diff" && n.patch && n.revision
		});
	} catch (e) {
		oa(e.message);
	} finally {
		await fa(), ia("");
	}
}
var ma = {
	search: "M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6",
	folder: "M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",
	check: "m5 12 4 4 10-10",
	down: "m6 9 6 6 6-6",
	forward: "M4 12h16m-7-7 7 7-7 7",
	tune: "M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
	minus: "M5 12h14",
	plus: "M5 12h14M12 5v14"
};
function ha(e) {
	var t = Si(), n = t.firstChild;
	return H(() => ma[e.name], (e) => {
		G(n, "d", e);
	}), t;
}
function $(e, t = "#efefef") {
	return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${t}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="${e}"/></svg>`);
}
var ga = $("M7 6l-5 6 5 6M17 6l5 6-5 6M14 4l-4 16"), _a = $("M12 2v20M2 12h20M7 3.34l10 17.32M3.34 7l17.32 10M3.34 17L20.66 7M7 20.66L17 3.34", "#e7855b"), va = $("M19 11a7.5 7.5 0 1 1-6-6M3 21L21 3M12 12h7"), ya = $("M2 19C7 18 8 4 12 4S17 18 22 19M8 16q4-5 8 0", "#78aaff"), ba = $("M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z", "#8daaff"), xa = $("M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"), Sa = $("M5 4v16M19 4L5 15M10 11l9 9"), Ca = $("M5 5h14L5 19h14M4 12h16"), wa = $("M3 6q9 0 9 9q0-9 9-9M3 12l9 8 9-8", "#5596ff"), Ta = $("M12 12C3-5-3 26 9 16L15 8C27-2 21 29 12 12Z", "#448aff"), Ea = [
	{
		id: "codex",
		name: "Codex",
		image: ga
	},
	{
		id: "claude",
		name: "Claude",
		image: _a
	},
	{
		id: "grok",
		name: "Grok",
		image: va
	},
	{
		id: "antigravity",
		name: "Antigravity",
		image: ya
	}
], Da = {
	gpt: ga,
	claude: _a,
	gemini: ba,
	grok: va,
	composer: xa,
	kimi: Sa,
	glm: Ca,
	deepseek: wa,
	muse: Ta
}, [Oa, ka] = z({}), Aa = /* @__PURE__ */ new Set();
function ja(e, t) {
	return e ? t ? t.replace(/^(opus|sonnet|haiku|fable)\b/i, "Claude $1") : /^(opus|sonnet|haiku|fable)$/.test(e) ? "Claude " + e.charAt(0).toUpperCase() + e.slice(1) : e.replace(/-\d{8}$/, "").replace(/^(claude-[a-z]+-\d+)-(\d+)/i, "$1.$2").replace(/^glm-(\d+)p(\d+)/, "glm-$1.$2").replace(/^deepseek-v(\d)(\d)/, "deepseek-V$1.$2").replace(/[-_]+/g, " ").replace(/\b[a-z]/g, (e) => e.toUpperCase()).replace(/^Gpt /, "GPT-").replace(/^Glm /, "GLM-").replace(/^Deepseek /, "DeepSeek ") : "Default model";
}
function Ma(e) {
	return ja(e.model, Oa()[e.provider]?.find((t) => t.id === e.model)?.name);
}
async function Na(e) {
	let t = e.id;
	if (!(Oa()[t]?.length || Aa.has(t))) {
		Aa.add(t);
		try {
			let e = await fetch("/api/models/" + t), n = e.ok ? await e.json() : [];
			ka((e) => ({
				...e,
				[t]: n.map((e) => typeof e == "string" ? { id: e } : e)
			}));
		} catch {
			ka((e) => ({
				...e,
				[t]: []
			}));
		} finally {
			Aa.delete(t);
		}
	}
}
var Pa = (e) => e.toLowerCase().replace(/[^a-z0-9]/g, "");
function Fa() {
	let [e, t] = z({
		provider: "codex",
		model: ""
	}), [n, r] = z("codex"), [i, a] = z(""), [o, s] = z(!1), [c, l] = z(0), u = () => Ea.find((t) => t.id === e().provider), d = Dr(() => {
		let e = Pa(i()), t = Ea.filter((e) => e.id === n()).flatMap((t) => [{ id: "" }, ...Oa()[t.id] ?? []].map(({ id: e, name: n }) => ({
			id: e,
			name: ja(e, n),
			image: Da[e.split("-").at(0)] ?? t.image
		})).filter((t) => Pa(t.name).includes(e) || Pa(t.id).includes(e))), r = i().trim();
		return r && /^[\w][\w.:/@+[\]-]*$/.test(r) && !t.some((t) => t.id === r || Pa(t.name) === e) && t.push({
			id: r,
			name: "Use “" + r + "”",
			image: Ea.find((e) => e.id === n()).image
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
		r(t.id), a(""), l(0), Na(t), fr(() => {
			g(), h().focus({ preventScroll: !0 }), document.getElementById("model-list").scrollTop = 0, t.id === e().provider && (l(Math.max(0, d().findIndex((t) => t.id === e().model))), fr(v));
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
		n == null || t < 0 || i() && ["Home", "End"].includes(e.key) || (e.preventDefault(), l(n), fr(v));
	};
	fr(() => {
		Na(u());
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
	var S = Ci(), ee = S.firstChild, C = ee.nextSibling, w = C.nextSibling, te = w.firstChild, T = te.nextSibling, ne = w.nextSibling, re = ne.firstChild, E = re.nextSibling.firstChild, ie = E.firstChild, ae = E.nextSibling, oe = ae.firstChild, se = oe.nextSibling;
	return w._$$click = () => {
		o() ? _(!0) : (s(!0), y(u()));
	}, q(T, (() => {
		var t = U(() => !!e().model);
		return () => t() ? Ma(e()) : u().name + " default";
	})()), q(w, B(ha, { name: "down" }), null), ne._$$keydown = (e) => {
		e.key === "Escape" && _(!0);
	}, q(re, B(jr, {
		each: Ea,
		children: (e) => (() => {
			var t = wi(), r = t.firstChild;
			return t._$$click = () => y(e), H(() => ({
				e: e.name,
				t: e.name,
				a: n() === e.id,
				o: e.image
			}), ({ e, t: n, a: i, o: a }, o) => {
				e !== o?.e && G(t, "title", e), n !== o?.t && G(t, "aria-label", n), i !== o?.a && G(t, "aria-pressed", i), a !== o?.o && G(r, "src", a);
			}), t;
		})()
	})), q(E, B(ha, { name: "search" }), ie), ie._$$keydown = x, ie._$$input = (e) => {
		a(e.currentTarget.value), l(0), document.getElementById("model-list").scrollTop = 0;
	}, q(ae, B(jr, {
		get each() {
			return d();
		},
		children: (t, r) => (() => {
			var i = Ti(), a = i.firstChild, o = a.nextSibling;
			return i._$$click = () => b(t), i._$$mousedown = (e) => e.preventDefault(), i._$$mousemove = () => l(r()), q(o, () => t.name), q(i, (() => {
				var r = U(() => e().provider === n() && t.id === e().model);
				return () => r() ? B(ha, { name: "check" }) : void 0;
			})(), null), H(() => ({
				e: "model-row-" + r(),
				t: e().provider === n() && t.id === e().model,
				a: si(f() === r() ? "active" : ""),
				o: t.id || t.name,
				i: t.image
			}), ({ e, t, a: n, o: r, i: o }, s) => {
				e !== s?.e && G(i, "id", e), t !== s?.t && G(i, "aria-selected", t), oi(i, n, s?.a), r !== s?.o && G(i, "title", r), o !== s?.i && G(a, "src", o);
			}), i;
		})()
	}), oe), q(ae, (() => {
		var e = U(() => !(Oa()[n()] && Oa()[n()].length && d().length));
		return () => e() ? (() => {
			var e = Ei();
			return q(e, (() => {
				var e = U(() => !Oa()[n()]);
				return () => e() ? "Loading models…" : Oa()[n()].length ? "No matching models" : "No catalog available. Enter a model ID above.";
			})()), e;
		})() : void 0;
	})(), se), H(() => ({
		e: e().provider,
		t: e().model,
		a: o(),
		o: "Model, " + u().name + ", " + Ma(e()),
		i: u().name + " · " + Ma(e()),
		n: u().image,
		s: !o(),
		h: o(),
		r: f() >= 0 ? "model-row-" + f() : void 0,
		d: i(),
		l: Nr()
	}), ({ e, t, a: n, o: r, i, n: a, s: o, h: s, r: c, d: l, l: u }, d) => {
		e === d?.e && u || (ee.value = e ?? ""), t === d?.t && u || (C.value = t ?? ""), n !== d?.a && G(w, "aria-expanded", n), r !== d?.o && G(w, "aria-label", r), i !== d?.i && G(w, "title", i), a !== d?.n && G(te, "src", a), o !== d?.s && G(ne, "hidden", o), s !== d?.h && G(ie, "aria-expanded", s), c !== d?.r && G(ie, "aria-activedescendant", c), l === d?.d && u || (ie.value = l ?? "");
	}), S;
}
function Ia(e, t) {
	let n = (e, t, n) => Math.exp(-(((e - t) / n) ** 2)), r = t - e * 3.2, i = t == null ? 0 : Math.sin(r), a = t == null ? 0 : Math.cos(r);
	return Array.from({ length: 151 }, (t, r) => {
		let o = r * 4, s = (29 + 8 * i) * n(o, 149 + e * 115 + 13 * a, 54) + (82 + 7 * a) * n(o, 325 - e * 92 + 23 * i, 62 + e * 8) + (35 - 9 * i) * n(o, 437 - e * 48 - 15 * a, 50);
		return o + "," + (95 + e * 18 - (1 - e ** 1.5) * s).toFixed(2);
	}).join(" ");
}
function La() {
	let e = matchMedia("(prefers-reduced-motion: reduce)"), [t, n] = z(!e.matches);
	fr(() => {
		let t = () => n(!e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	});
	let r = Array.from({ length: 28 }, (e, t) => t / 27);
	var i = Di();
	return q(i, B(jr, {
		each: r,
		children: (e, n) => (() => {
			var r = Oi();
			return q(r, (() => {
				var n = U(() => !!(t() && e < 1));
				return () => n() ? (() => {
					var t = ki();
					return H(() => Array.from({ length: 25 }, (t, n) => Ia(e, n * Math.PI / 12)).join(";"), (e) => {
						G(t, "values", e);
					}), t;
				})() : void 0;
			})()), H(() => ({
				e: Ia(e),
				t: .88 - n() * .028
			}), ({ e, t }, n) => {
				e !== n?.e && G(r, "points", e), t !== n?.t && G(r, "opacity", t);
			}), r;
		})()
	}), null), i;
}
function Ra() {
	let [e, t] = z("20"), n = (e) => t((t) => String(Math.max(1, Number(t) + e)));
	var r = Ai(), i = r.firstChild, a = i.nextSibling.firstChild, o = a.nextSibling, s = o.firstChild, c = s.firstChild, l = c.nextSibling, u = l.firstChild, d = u.nextSibling, f = l.nextSibling, p = s.nextSibling, m = p.firstChild, h = m.nextSibling;
	return r.addEventListener("submit", (e) => {
		e.preventDefault();
		let t = new FormData(e.currentTarget), n = [
			"--provider",
			t.get("provider"),
			"--experiments",
			t.get("experiments")
		], r = t.get("model").trim();
		r && n.push("--model", r), pa("Drafting plan", "init", ...n, "--", t.get("objective"));
	}), q(r, B(La, {}), i), a._$$keydown = (e) => {
		e.key === "Enter" && (e.metaKey || e.ctrlKey) && !e.isComposing && !Y() && (e.preventDefault(), e.currentTarget.form.requestSubmit());
	}, q(o, B(Fa, {}), s), c._$$click = () => n(-1), q(c, B(ha, { name: "minus" })), u._$$input = (e) => t(e.currentTarget.value), q(d, () => e() === "1" ? "Iteration" : "Iterations"), f._$$click = () => n(1), q(f, B(ha, { name: "plus" })), q(p, () => Y() || "Draft plan", m), q(p, B(ha, { name: "forward" }), h), H(() => ({
		e: Number(e()) <= 1,
		t: e(),
		a: !!Y(),
		o: Nr()
	}), ({ e, t, a: n, o: r }, i) => {
		e !== i?.e && G(c, "disabled", e), t === i?.t && r || (u.value = t ?? ""), n !== i?.a && G(p, "disabled", n);
	}), r;
}
function za() {
	let e = Dr(() => {
		let e = [Z().initial?.mean, ...J().records.map((e) => e.reading?.mean)], t = e.filter(Number.isFinite), n = Math.min(...t), r = Math.max(...t);
		return e.flatMap((t, i) => t == null ? [] : [{
			index: i,
			value: t,
			x: 10 + i * 880 / Math.max(1, e.length - 1),
			y: r === n ? 88 : 154 - 132 * (t - n) / (r - n)
		}]);
	});
	var t = ji();
	return q(t, (() => {
		var t = U(() => !!e().length);
		return () => t() ? (() => {
			var t = Mi(), n = t.firstChild.nextSibling;
			return q(t, B(jr, {
				get each() {
					return e();
				},
				children: (e) => (() => {
					var t = Pi(), n = t.firstChild, r = n.firstChild, i = r.nextSibling;
					return q(n, (() => {
						var t = U(() => !!e.index);
						return () => t() ? "#" + e.index : "Baseline";
					})(), r), q(n, () => na(e.value), i), H(() => ({
						e: e.x,
						t: e.y
					}), ({ e, t: n }, r) => {
						e !== r?.e && G(t, "cx", e), n !== r?.t && G(t, "cy", n);
					}), t;
				})()
			}), null), H(() => e().map((e) => e.x + "," + e.y).join(" "), (e) => {
				G(n, "points", e);
			}), t;
		})() : Ni();
	})()), t;
}
function Ba() {
	let e = () => J().action;
	return [
		(() => {
			var t = Fi(), n = t.firstChild, r = n.firstChild, i = r.firstChild, a = i.nextSibling, o = a.nextSibling, s = r.nextSibling, c = n.nextSibling;
			return q(r, (() => {
				var e = U(() => !!Q().agents.experiment.model);
				return () => e() ? Ma(Q().agents.experiment) + " · " : Q().agents.experiment.model;
			})(), i), q(r, () => Z().status || "Draft", a), q(r, (() => {
				var e = U(() => !!Z().phase);
				return () => e() ? " · " + Z().phase : Z().phase;
			})(), o), q(s, () => Q().objective), c._$$click = () => pa(ta[e()], e()), q(c, () => Y() || ta[e()]), H(() => !!Y(), (e) => {
				G(c, "disabled", e);
			}), t;
		})(),
		U(() => U(() => !!Z().message)() ? (() => {
			var e = zi();
			return q(e, () => Z().message), e;
		})() : void 0),
		(() => {
			var e = Ii(), t = e.firstChild, n = t.firstChild, r = n.firstChild, i = r.nextSibling, a = n.nextSibling, o = a.firstChild.nextSibling, s = a.nextSibling, c = s.firstChild.nextSibling, l = s.nextSibling.firstChild.nextSibling, u = t.nextSibling, d = u.firstChild, f = d.firstChild, p = f.nextSibling, m = d.nextSibling;
			return q(r, () => Q().method.unit, null), q(i, () => na(Z().score?.mean)), q(o, () => na(Z().initial?.mean)), q(c, () => J().gain), q(l, () => J().elapsed), q(e, B(za, {}), u), q(d, () => Q().method.direction, f), q(d, () => Q().method.unit, p), q(m, (() => {
				var e = U(() => Q().method.target != null);
				return () => e() && "Target " + na(Q().method.target);
			})()), e;
		})(),
		(() => {
			var e = Li(), t = e.firstChild;
			return q(e, B(jr, {
				each: [
					"Plan",
					"Journal",
					"Scratchpad",
					"Diff"
				],
				children: (e) => (() => {
					var t = Bi();
					return t._$$click = () => pa(e, e.toLowerCase()), q(t, e), H(() => !!Y(), (e) => {
						G(t, "disabled", e);
					}), t;
				})()
			}), t), t._$$click = () => {
				confirm("Archive this objective and keep its history?") && pa("Archive", "archive");
			}, H(() => !!Y() || Z().status === "running", (e) => {
				G(t, "disabled", e);
			}), e;
		})(),
		(() => {
			var e = Ri(), t = e.firstChild.nextSibling, n = t.firstChild, r = n.nextSibling;
			return q(t, () => Z().count, n), q(t, () => Q().budget.experiments, r), e;
		})(),
		U(() => U(() => !!Z().pending)() ? (() => {
			var e = zi();
			return q(e, () => Z().pending.idea.hypothesis), e;
		})() : void 0),
		B(jr, {
			get each() {
				return ua();
			},
			keyed: (e) => e.id,
			get fallback() {
				return Vi();
			},
			children: (e) => (() => {
				var t = Hi(), n = t.firstChild, r = n.nextSibling, i = r.nextSibling, a = i.nextSibling;
				return t._$$click = () => pa("Iteration " + e().id, "experiment", "show", String(e().id)), q(n, () => e().id, null), q(r, () => e().hypothesis), q(i, () => e().outcome), q(a, () => na(e().reading?.mean)), H(() => ({
					e: !!Y(),
					t: si(e().outcome)
				}), ({ e, t: n }, r) => {
					e !== r?.e && G(t, "disabled", e), oi(i, n, r?.t);
				}), t;
			})()
		})
	];
}
var Va = (e, t) => na(e) + " " + t + (e === 1 ? "" : "s");
function Ha(e) {
	let t = () => e.plan.method;
	var n = Ui(), r = n.firstChild, i = r.nextSibling, a = i.firstChild.nextSibling, o = a.firstChild, s = o.nextSibling, c = a.nextSibling.nextSibling, l = c.firstChild, u = l.nextSibling, d = u.nextSibling, f = c.nextSibling.nextSibling, p = f.firstChild, m = p.nextSibling, h = f.nextSibling.nextSibling, g = h.firstChild, _ = g.nextSibling, v = h.nextSibling, y = v.nextSibling, b = y.firstChild, x = y.nextSibling.nextSibling, S = x.nextSibling.nextSibling, ee = i.nextSibling, C = ee.firstChild, w = C.nextSibling;
	return q(r, () => e.plan.objective), q(a, () => Ea.find((t) => t.id === e.plan.agents.experiment.provider)?.name, o), q(a, () => Ma(e.plan.agents.experiment), s), q(c, () => t().direction === "maximize" ? "Maximize" : "Minimize", l), q(c, () => t().unit, u), q(c, (() => {
		var e = U(() => t().target != null);
		return () => e() ? " · target " + na(t().target) : "";
	})(), d), q(f, () => Va(e.plan.budget.experiments, "iteration"), p), q(f, () => Va(e.plan.budget.seconds, "second"), m), q(h, () => Va(t().samples, "sample"), g), q(h, () => Va(t().warmups, "warmup"), _), q(i, (() => {
		var e = U(() => !!t().setup);
		return () => e() ? [Wi(), (() => {
			var e = Gi();
			return q(e.firstChild, () => t().setup), e;
		})()] : void 0;
	})(), v), q(b, () => t().metric), q(x, B(jr, {
		get each() {
			return t().checks;
		},
		fallback: "None",
		children: (e) => (() => {
			var t = Ki();
			return q(t, e), t;
		})()
	})), q(S, B(jr, {
		get each() {
			return t().protect;
		},
		fallback: "None",
		children: (e) => (() => {
			var t = Ki();
			return q(t, e), t;
		})()
	})), q(n, (() => {
		var e = U(() => !!(t().rationale && t().rationale !== "User supplied"));
		return () => e() ? (() => {
			var e = zi();
			return q(e, () => t().rationale), e;
		})() : void 0;
	})(), ee), q(C, B(ha, { name: "down" }), null), q(w, () => JSON.stringify(e.plan, null, 2)), n;
}
function Ua() {
	var e = qi(), t = e.firstChild, n = t.firstChild, r = n.nextSibling, i = t.nextSibling, a = i.nextSibling, o = a.firstChild, s = o.nextSibling;
	return e.addEventListener("cancel", () => la()), li(() => (e) => {
		fr(() => e.showModal());
	}, e), q(n, () => X()?.title), r._$$click = () => {
		la(), oa("");
	}, q(e, B(Mr, {
		get when() {
			return X()?.plan;
		},
		get fallback() {
			var e = Ji();
			return q(e, () => X()?.text), e;
		},
		children: (e) => B(Ha, { get plan() {
			return e();
		} })
	}), i), q(e, (() => {
		var e = U(() => !!aa());
		return () => e() ? (() => {
			var e = Yi();
			return q(e, aa), e;
		})() : void 0;
	})(), a), q(a, (() => {
		var e = U(() => !!(X()?.digest && X()?.digest !== Z().approved));
		return () => e() ? [(() => {
			var e = Xi();
			return e._$$click = () => {
				let e = prompt("What should the verifier change?");
				e && pa("Revising", "revise", e);
			}, H(() => !!Y(), (t) => {
				G(e, "disabled", t);
			}), e;
		})(), (() => {
			var e = Zi();
			return e._$$click = () => pa("Approve", "approve", X().digest), q(e, () => Y() || "Approve plan"), H(() => !!Y(), (t) => {
				G(e, "disabled", t);
			}), e;
		})()] : void 0;
	})(), o), q(a, (() => {
		var e = U(() => !!X()?.apply);
		return () => e() ? (() => {
			var e = Qi();
			return e._$$click = () => pa("Apply", "apply", "--expected", X().apply), H(() => !!Y(), (t) => {
				G(e, "disabled", t);
			}), e;
		})() : void 0;
	})(), s), H(() => X()?.title, (t) => {
		G(e, "aria-label", t);
	}), e;
}
var Wa = /* @__PURE__ */ new Set([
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
function Ga() {
	return fr(() => {
		let e = new AbortController(), t = {
			capture: !0,
			signal: e.signal
		}, n = document.documentElement;
		document.addEventListener("pointerdown", () => n.classList.add("pointer-focus"), t), document.addEventListener("keydown", (e) => {
			(Wa.has(e.key) || e.target.matches("[role=\"combobox\"]")) && n.classList.remove("pointer-focus");
		}, t), fa();
		let r = setInterval(() => {
			!document.hidden && !Y() && fa();
		}, 2e3);
		return () => {
			clearInterval(r), e.abort(), n.classList.remove("pointer-focus");
		};
	}), [
		(() => {
			var e = $i(), t = e.firstChild.nextSibling, n = t.firstChild, r = n.nextSibling;
			return q(t, B(ha, { name: "folder" }), n), q(n, () => J()?.project), q(r, (() => {
				var e = U(() => !!sa());
				return () => e() ? "Offline" : J() ? "Local" : "Connecting";
			})()), H(() => si(sa() ? "connection offline" : "connection"), (e, t) => {
				oi(r, e, t);
			}), e;
		})(),
		U(() => U(() => !!(sa() || aa()))() ? (() => {
			var e = Yi();
			return q(e, () => sa() || aa()), e;
		})() : void 0),
		U(() => U(() => !!J())() ? [B(Mr, {
			get when() {
				return Q();
			},
			get fallback() {
				return B(Ra, {});
			},
			get children() {
				return B(Ba, {});
			}
		}), B(Mr, {
			get when() {
				return X();
			},
			get children() {
				return B(Ua, {});
			}
		})] : ea())
	];
}
Gr(Ga, document.querySelector("main")), qr([
	"click",
	"keydown",
	"input",
	"mousemove",
	"mousedown"
]);
