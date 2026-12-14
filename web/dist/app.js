/*! MIT License

Copyright (c) 2023 LobeHub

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
function C(e) {
	try {
		e();
	} catch (e) {
		S ||= [e], N();
	}
}
function w(e) {
	let t = S;
	if (S = void 0, t && !e) throw t[0];
}
function T(e, t = !1, n) {
	let r = e.R;
	if (r & 64) return;
	t && (n || e.T === null || e.T.me === null && e.T.Le === null || T(e, !1, !0), e.R = r | 64, e.X && (Gt(e), (e.m & 1 && e.T?.Re != null || r & 2048 || P.length) && N()));
	let i = n ? e.T.me : e.pe;
	for (n ? e.T.me = null : e.pe = null; i;) i.l &= -33, Dt(i, j), It(i), i.Me = i, T(i, !0), i = i.Ge;
	if (n || (e.be = 0), t && !n && !(r & 32) && e._parent !== null && !(e._parent.R & 64)) {
		let t = e.Me, n = e.Ge;
		t === null ? e._parent.pe = n : t.Ge = n, n !== null && (n.Me = t), e.Me = null;
	}
	if (E(e, n), t && e.ze) {
		let t = e.ze;
		e.ze = void 0, C(t);
	}
}
function ee(e, t) {
	let n = e.pe;
	t.Me = null, t.Ge = n, n !== null && (n.Me = t), e.pe = t;
}
function E(e, t) {
	let n = t ? e.T.Le : e.ke;
	if (n) {
		if (t ? e.T.Le = null : e.ke = null, Array.isArray(n)) for (let e = n.length - 1; e >= 0; e--) C(n[e]);
		else C(n);
	}
}
function te(e, t) {
	for (; e.l & 4 && e._parent;) e = e._parent;
	if (e.id != null) return re(e.id, t ? e.be++ : e.be);
	throw Error();
}
function ne(e) {
	return te(e, !0);
}
function D(e, t, n) {
	return e?.id ?? (t ? n?.id : n?.id == null ? void 0 : ne(n));
}
function re(e, t) {
	let n = t.toString(36), r = n.length - 1;
	return e + (r ? String.fromCharCode(64 + r) : "") + n;
}
function ie() {
	return L;
}
function ae(e, t = L) {
	return t && (t.ke ? Array.isArray(t.ke) ? t.ke.push(e) : t.ke = [t.ke, e] : t.ke = e), e;
}
function oe(e = !0) {
	T(this, e), S && !F.Y && w();
}
function se(e) {
	let t = L, n = e?.transparent ?? !1, r = {
		id: D(e, n, t),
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
	return t && ee(t, r), r;
}
function ce(e, t) {
	let n = se(t);
	return Zn(n, e, oe.bind(n, !0));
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
	if (F.Y && !t || O !== null) return Ie(e);
	Ne === null ? Ne = A(e) : Le(A(e), Ne), N();
}
function k(e) {
	return e.T.Re = A(e.T.Re);
}
function Fe(e) {
	return e = A(e), Ae.indexOf(e) === -1 ? null : e;
}
function A(e) {
	for (; e.eo !== null;) e = e.eo;
	return e;
}
function Ie(e) {
	let t = e && Fe(e), n = O;
	n === null ? (e === null || t) && (O = t || je(!1)) : t && Le(t, n), F.Y || N();
}
function Le(e, t) {
	e = A(e), t = A(t), e === t || e.P || t.P || (e.eo = t, t.tt += e.tt, t.nt ||= e.nt, ut(t.ln, e.ln), ut(t.rn[0], e.rn[0]), ut(t.rn[1], e.rn[1]), ut(t.fn, e.fn), e.I !== null && ut(t.I ??= [], e.I), Ae.splice(Ae.indexOf(e), 1));
}
function Re(e) {
	return e.tt !== 0 || Be(e.ln, e) || !!pe?.(e);
}
var ze = null;
function Be(e, t, n) {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (!(!(i.m & 1) || i.R & 64 || i.l & 8192 || i.T.Re !== null && k(i) !== t || n && !n(i, t))) {
			if (i.i === 1) {
				if (Ve(i, ze ?? t)) return !0;
			} else for (let e = i.o; e !== null; e = e.t) {
				let n = e.u;
				if ((n.i === 1 && n.m & 1 || n.R & 2048 || n.l & 16384 && n.m === 1) && (e.Ne === n.de || n.T?.U != null) && !(n.R & 64) && Ve(n, ze ?? t)) return !0;
			}
		}
	}
	return !1;
}
function Ve(e, t) {
	return !ve?.(e) && !(e.R & 32 && He(e, t));
}
function He(e, t) {
	for (; e?.R & 32;) e = e._parent;
	return e?.l & 256 && e.T?.Re != null && k(e) === A(t);
}
var Ue = [];
function We(e) {
	Ue.push(e);
}
var Ge = [];
function Ke(e) {
	Dt(e, j), e.R &= -4, Ge.push(e);
}
function qe(e, t) {
	e.l |= 256, Je(e, t);
}
function Je(e, t) {
	let n = z(e);
	n.Re !== t && (n.Re = t, t.ln.push(e));
}
function Ye(e, t) {
	for (let n = e.pe; n !== null; n = n.Ge) n.T?.Re?.P || (n.X !== void 0 && (n.l & 256 || qe(n, t), n.l |= p), Ye(n, t));
}
var j = {
	et: Array(2e3).fill(void 0),
	p: !1,
	Fe: 0,
	Et: 0
}, M = 0, Xe = !1, Ze = !1, Qe = !1, $e = 0, et = 0, tt = 0;
function N() {
	Ze ? at() : Xe || (Xe = !0, !$e && !F.Y && queueMicrotask(xt));
}
var nt = Symbol.for("solid-js/root-error-hook"), rt = "[REACTIVITY_HALTED]";
function it(e) {
	if (Ze) return;
	Ze = !0, w(!0);
	let t = rt, n = e !== void 0 && globalThis.reportError;
	n || e === void 0 ? console.error(t) : console.error(t, e), n && n(e);
}
function at() {
	Qe || (Qe = !0, console.error(rt));
}
var ot = class e {
	rn = [[], []];
	Y = !1;
	flush() {
		if (!this.Y) {
			this.Y = !0, zn(), Me = null, Ne = null;
			try {
				Vt(), At(j, e._e), this.settle(), M++, Xe = j.Et >= j.Fe || P.length !== 0, this.run(1), this.run(2);
			} finally {
				this.Y = !1, Ne = null;
			}
		}
	}
	settle() {
		de?.() && At(j, e._e);
		let t = O;
		O = null, ue?.(t);
		let n = t !== null && !t.P ? A(t) : null;
		if (n !== null) {
			let e = P.length;
			for (let t = 0; t < e; t++) {
				let e = P[t];
				if (!(e.l & 2304) && (e.T === null || e.T.Re === null || !e.T.Re.P)) {
					if (e.ue === _ && e.m & 4 && e.i !== 1) continue;
					if (e.ue !== _ && !(e.m & 5) && e.T?.me == null && e.T?.Le == null && !e.T?.Te && Jn(e, e.le, e.ue)) {
						e.ue = _, e.l &= -129;
						continue;
					}
					qe(e, n);
				}
				e.l & 128 && Ye(e, n);
			}
			P.length = 0, xe?.(n), Ge.splice(0);
		} else {
			bt();
			for (let e = 0; e < Ue.length; e++) {
				let t = Ue[e];
				t.T?.U == null && !t.Ae && Ft(t);
			}
		}
		Ue.length &&= 0;
		let r = this.rn;
		this.rn = [[], []];
		for (let e = Ae.length - 1; e >= 0; e--) {
			let t = Ae[e];
			Re(t) || (O && A(O) === t && (O = null), Ae.splice(e, 1), fe?.(t), ct(t), e = Ae.length);
		}
		Se?.();
		let i = n && Fe(n);
		Ce?.(i);
		let a = i !== null;
		for (let e = 0; e < 2; e++) a && ut(i.rn[e], r[e]), this.rn[e] = a || this.rn[e].length ? [].concat(a ? [] : r[e], this.rn[e]) : r[e];
		if (Ge.length !== 0) {
			let e = Ge.splice(0).sort((e, t) => e.he - t.he);
			for (let t = 0; t < e.length; t++) e[t].R & 64 || R(e[t]);
		}
		ye?.();
	}
	run(e) {
		let t = this.rn[e - 1];
		t.length && (this.rn[e - 1] = [], St(t, e));
	}
	enqueue(e, t, n = Me) {
		e && (n?.P ? n : this).rn[e - 1].push(t), N();
	}
	notify(e, t, n, r) {
		return ge?.(e, n & t, r) ? !0 : t & 1 ? (n & 1 && Me === null && Ie(null), !0) : !1;
	}
};
function st(e) {
	let t;
	for (let n = 0; n < e.fn.length; n++) {
		let r = e.fn[n], a = r.T?.U?.source;
		if (!(r.R & 64 || r.m & 2 && (r.i || !(r.l & 8388608)) && a !== r && (a?.m ?? 2) & 2) && r.R & 2048) {
			t = 1, e.P || (r.R &= ~i), r.Ae = !1;
			for (let e = r.pe; e !== null; e = e.Ge) e.i && (e.Ae = !1);
			me?.(r), Ct(r);
		}
	}
	return e.fn.length = 0, t;
}
function ct(e) {
	let t = st(e);
	for (let t = 0; t < e.ln.length; t++) {
		let n = e.ln[t];
		n.T.Re !== null && k(n) === e && (n.T.Re = null, yt(n));
	}
	t ? F.rn[1].push(() => lt(e)) : lt(e);
}
function lt(e) {
	for (let t = 0; t < 2; t++) ut(F.rn[t], e.rn[t]), e.rn[t] = [];
}
function ut(e, t) {
	for (let n = 0; n < t.length; n++) e.push(t[n]);
}
var P = [];
function dt(e, t) {
	t.fn.push(e), e.R |= i;
}
function ft(e) {
	P.push(e), F.Y || Pn();
}
var pt = 0;
function mt() {
	pt++;
}
function ht(e) {
	e.we = pt;
	let t = !!(e.l & 512) && e.T?.De !== void 0;
	for (let n = e.o; n !== null; n = n.t) {
		let r = n.u;
		r.R & 4 && n.Ne === r.de && (n !== r._ || !e.X) && (r.R |= a), t && r.l & 8 ? r.R |= 256 : (Ct(r), r.R & 8388608 && kt(r._parent, 1));
	}
}
function gt(e) {
	e.Ae = !0, F.enqueue(e.i, e.W ??= ot.q.bind(null, e));
}
function _t(e) {
	return e.ue !== _ && (e.le = e.ue, e.ue = _);
}
function vt(e) {
	return !(e.m & 4) && !!e.T?.Ee && !e.T.Ve && (e.ue = _, !0);
}
function yt(e) {
	if (!e.X) {
		e.l &= -385, _t(e);
		return;
	}
	let t = !!(e.m & 1) && (e.ue === _ || vt(e)), n = e.l & h;
	if (!t && e.T && (e.T.Te = null), e.l = t ? e.l & -1048833 | m : e.l & -3147137, n) {
		let t = e.ue;
		e.ue = _, e.ie = M + 1, ln(e, 2, t);
	} else _t(e) && (e.m &= -5, e.T != null && (e.T.Ve = !1, e.T.je = _), e.i && e.i !== 3 && gt(e));
	e.Ie = !1, e.R &= ~r, e.T?.U ?? Ft(e), e.m & 1 || (e.m &= -5), t || e.T == null || e.T.me === null && e.T.Le === null || ot.Ce(e, !1, !0);
}
function bt() {
	for (let e = 0; e < P.length; e++) {
		let t = P[e];
		t.l & 2304 || yt(t);
	}
	P.length = 0;
}
var F = new ot();
function xt(e) {
	if (et > 0) return e ? e() : void 0;
	if (e) {
		$e++;
		try {
			return e();
		} finally {
			try {
				xt();
			} finally {
				$e--;
			}
		}
	}
	if (!F.Y && !Ze) {
		for (; Xe;) F.flush();
		w();
	}
}
function St(e, t) {
	for (let n = 0; n < e.length; n++) e[n](t);
}
// node_modules/@solidjs/signals/dist/prod/core/heap.js
function Ct(e) {
	j.Fe > e.he && (j.Fe = e.he), Tt(e, j);
}
function wt(e, t) {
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
function Tt(e, t) {
	let n = e.R;
	n & 12 || (n & 1 ? e.R = n & -4 | 10 : (e.R = n | 8, t.p && kt(e)), n & 16 || wt(e, t));
}
function Et(e, t) {
	let n = e.R;
	n & 28 || (e.R = n | 16, wt(e, t));
}
function Dt(e, t) {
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
function Ot(e) {
	if (!e.p) {
		e.p = !0;
		for (let t = 0; t <= e.Et; t++) for (let n = e.et[t]; n !== void 0; n = n.ve) n.R & 8 && kt(n);
	}
}
function kt(e, t = 2) {
	let n = e.R;
	if (!((n & 3) >= t)) {
		e.R = n & -4 | t;
		for (let t = e.o; t !== null; t = t.t) kt(t.u, 1);
	}
}
function At(e, t) {
	for (e.p = !1, e.Fe = 0; e.Fe <= e.Et; e.Fe++) {
		let n = e.et[e.Fe];
		for (; n !== void 0;) n.R & 8 ? t(n) : jt(n, e), n = e.et[e.Fe];
	}
	e.Et = 0;
}
function jt(e, t) {
	Dt(e, t);
	let n = e.he;
	for (let t = e.C; t; t = t.G) {
		let e = t.S;
		e.X && e.he >= n && (n = e.he + 1);
	}
	if (e.he !== n) {
		e.he = n, Mt(e, n);
		for (let n = e.o; n !== null; n = n.t) n.u !== e._parent && Et(n.u, t);
	}
}
function Mt(e, t) {
	for (let n = e.pe; n; n = n.Ge) if (n.Qe) Mt(n, t);
	else if (n.he <= t) {
		let e = n.R & 24;
		Dt(n, j), n.he = t + 1, e && (e & 8 ? Tt : Et)(n, j), Mt(n, t + 1);
	}
}
// node_modules/@solidjs/signals/dist/prod/core/graph.js
var Nt;
function Pt(e) {
	let t = e.S, n = e.G, r = e.t, i = e.en;
	return r === null ? t.Ze = i : r.en = i, i === null ? (t.o = r, r === null && (t.l & 4096 ? Nt(t) : t.T?.Ye && C(t.T.Ye), t.X && t.l & 32 && !(t.R & 32) && !(t.m & 1) && (Lt ? Lt.push(t) : zt(t)))) : i.t = r, n;
}
function Ft(e) {
	let t = e._, n = t === null ? e.C : t.G;
	if (n !== null) {
		do
			n = Pt(n);
		while (n !== null);
		t === null ? e.C = null : t.G = null;
	}
}
function It(e) {
	e.C && (e._ = null, Ft(e));
}
var Lt = null, Rt = (e) => Lt = e;
function zt(e) {
	Dt(e, j), It(e), T(e, !0);
}
var Bt = new b();
function Vt() {
	if (Bt.size !== 0) {
		for (let e of Bt) !e.o && e.l & 32 && !(e.m & 1) && !(e.R & 96) && zt(e);
		Bt.clear();
	}
}
function Ht(e, t) {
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
	n === null ? t.C = o : n.G = o, a === null ? e.o = o : a.t = o, mt();
}
// node_modules/@solidjs/signals/dist/prod/core/async.js
function Ut(e, t) {
	return !e.T?.se?.has(t) && ((z(e).se ??= new b()).add(t), !0);
}
function Wt(e, t) {
	let n = e.T?.se;
	return n?.delete(t) ? (n.size || (e.T.se = void 0), !0) : !1;
}
function Gt(e) {
	e.T !== null && (e.T.Ee = null);
}
function Kt(e) {
	e.T !== null && (e.T.se = void 0);
}
function qt(e, t) {
	for (let n = e.C; n; n = n.G) {
		let e = n.S;
		if (!(e.R & 64) && (e === t ? e.m & 1 : e.T?.se?.has(t))) return !0;
	}
	return !1;
}
function Jt(e, t) {
	z(e).fe = !0, t.source && Ut(e, t.source), e.m & 2 || Yt(e, t.source, t);
}
function Yt(t, n, r) {
	if (!n) {
		t.T !== null && (t.T.U = null);
		return;
	}
	let i = r instanceof e && r.source === n ? r : t.T?.U;
	z(t).U = i instanceof e && i.source === n ? i : new e(n);
}
function Xt(e, t) {
	for (let n = e.o; n !== null; n = n.t) t(n.u, n);
}
function Zt(e, t) {
	let n = new b(), r = (e) => {
		let i = n.has(e);
		t(e, i) !== !1 && !i && (n.add(e), Xt(e, r));
	};
	Xt(e, r);
}
function Qt(e) {
	e.X && e.l & 32 && !e.o && !(e.R & 32) && !(e.m & 1) && (e.R & 8 ? e.R |= d : zt(e));
}
function $t(e) {
	let t;
	if (Zt(e, (e, n) => {
		!n && !e.o && e.l & 32 && (t ??= []).push(e);
	}), t) for (let e of t) Qt(e);
}
function en(e, n, r) {
	return !(e.l & 256 || r && e.R & 16384 && F.Y && !e.rr) || Me ? !1 : (Kt(e), e.T && (e.T.fe = !1), (e.m &= 6) & 2 || Yt(e), e.ue = n instanceof t ? n : new t(e, n), e.l |= 128 | h, nn(e), N(), !0);
}
function tn(e, t) {
	let n = !1;
	Zt(e, (e, r) => {
		!r && e.T?.U === t && (Ct(e), n = !0);
	}), n && N();
}
function nn(e, t = e) {
	Wt(e, t);
	let n = !1, r;
	if (Zt(e, (i, a) => {
		if (a || t !== e && qt(i, t) || !Wt(i, t)) return !1;
		i.ie = M;
		let o = i.T?.se?.values().next().value, s = i.m & 2;
		o ? s || Yt(i, o) : (i.m &= -2, s || Yt(i), i.l & 256 && !(t.m & 1) && Ie(k(i)), i.T?.fe && (Ct(i), n = !0), i.T !== null && (i.T.fe = !1), !i.o && i.l & 32 && (r ??= []).push(i), Ee?.(i, e));
	}), r) for (let e of r) Qt(e);
	n && N();
}
function rn(e) {
	return typeof e == "object" && !!e && typeof e.then == "function";
}
function an(e) {
	let t = e.T?.Se;
	t != null && (e.T.Se = null, t());
}
function on(t, n, r, i) {
	let a = !1, o = !1;
	if (typeof n == "object" && n && On(() => {
		a = n[Symbol.asyncIterator], o = !a && rn(n);
	}), !o && !a) return t.T !== null && (t.T.Ee = null), t.Ie = !1, n;
	z(t).Ee = n, t.T.ce = tt || 0x7fffffff, t.T.se = void 0;
	let s, c = (r) => {
		if (t.T?.Ee !== n) return;
		let a = r instanceof e;
		a && t.Ie ? (Gt(t), Jt(t, r), t.ie = M) : ((a || !en(t, r)) && (ln(t, a ? 1 : 2, r), a || T(t, !1, !0)), a && nn(t), t.ie = M, a || $t(t), i?.(r, a));
	}, l = (e, i) => {
		if (t.T?.Ee !== n || t.R & 2) return;
		let a = Te && P.some((e) => e.ue !== _), o = t.m & 4;
		if (cn(t), r) {
			if (!r(e, o, c)) return;
		} else Yn(t, () => e);
		t.ue === _ && (t.Ie = !1, Ft(t)), nn(t), N(), (i || !a) && xt(), i?.();
	}, u = () => t.l & 32 && !t.o && !(t.m & 1) ? (zt(t), !0) : !1, d = (e, r) => {
		let i = e[Symbol.asyncIterator](), a = !1, o = !1, d = !r, f = () => {
			if (!o) {
				o = !0;
				try {
					let e = i.return?.();
					rn(e) && e.then(void 0, () => {});
				} catch {}
			}
		};
		ae(f, r), z(t).Se = f;
		let p = () => {
			try {
				u() || m();
			} catch (e) {
				c(e);
			}
		}, m = () => {
			let e, r, f = !1, h = !1, g = !0, _ = i.next();
			if ((rn(_) ? _ : { then: (e) => void e(_) }).then((r) => {
				if (g && d) e = r, f = !0, r.done && (o = !0);
				else if (t.T?.Ee !== n) return;
				else r.done ? (o = !0, a ? (N(), xt()) : l(void 0), u()) : (a = !0, l(r.value, p));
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
		if (typeof e == "object" && e && On(() => {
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
			throw new e(L);
		}
		t.Ie = !1;
	}
	return s;
}
function sn(e, t = !1) {
	e.T?.se && Kt(e), e.T?.fe && (e.T.fe = !1), e.m = t ? 0 : e.m & 4, e.T?.U && Yt(e);
	let n = Sn(e);
	n && n.call(e);
}
function cn(e, t = !1) {
	let n = e.T?.se;
	n && (n.delete(e), n.size) ? (e.T.fe = !1, t && (e.m = 1), Yt(e, n.values().next().value)) : sn(e, t);
}
function ln(n, r, i) {
	r === 2 && !(i instanceof t) && !(i instanceof e) && (i = new t(n, i));
	let a = r === 1 && i instanceof e && i.source;
	a ? (n.m & 2 && (n.T.Te = n.T.U), Ut(n, a)) : Kt(n), n.m = r | (r === 2 ? n.m & 12 ? 8 : 0 : r === 1 && n.m & 8 ? 4 : n.m & 4), a ? Yt(n, a, i) : z(n).U = i;
	let o = Sn(n);
	o ? o.call(n) : un(n, r, i);
}
function un(t, n, r) {
	let i = n === 1 && r instanceof e && r.source;
	Xt(t, (e, a) => {
		e.ie = M, e.l & 16384 || n === 1 && a.Ne !== e.de ? (n !== 1 && Wt(e, t) && nn(e, t), Ct(e), N()) : i && e.T?.se?.has(i) ? Me === null && (e.l & 2304) == 256 && F.Y && !_e?.(e, i.ie === M) && Ie(k(e)) : (i || n !== 1 && (e.T?.U !== r || e.T?.se)) && (ft(e), n !== 1 || (e.l & 2304) != 256 || e.i || Ie(k(e)), ln(e, n, r), e.rr?.st(n, r));
	});
}
ot._e = (e) => {
	e.i === 3 ? (Dt(e, j), e.Ae = !0, F.enqueue(2, e.Z)) : e.R & 32 && !(e.R & 65536) ? Ke(e) : R(e);
}, ot.Ce = T;
var I = !1, L = null, dn;
function R(t, n = !1) {
	mt();
	let r = t.i, f, p = Me, m = le && (dn = n && (p || dn)), g = t.l & h;
	if (!n) {
		if (Dt(t, j), t.T !== null && (t.T.Ee = null, an(t)), t.l & 256) {
			let e = k(t);
			e.P || t.l & 524288 || (t.l & 8421376 ? e !== O && !(t.m & 4 || t.l & 1048576) && (t.ue !== _ && ht(t), t.ue = _, t.l &= -257) : Pe(e, _e?.(t, t.m & 4)));
		}
		if (r === 3 || t.l & 128) {
			let e = Lt;
			Rt(f = []), T(t), Rt(e);
		} else (t.pe !== null || t.ke !== null) && vn(t);
		t.l & 2097152 && (t.ue = _, t.l ^= h);
	}
	let v = t.m & 4, y = t.m & 2 && t.T?.U, b = !!(t.m & 1) && t.T?.se, x = t.T?.se?.has(t), S = !1, C = !!(t.R & 8192) && !(t.T !== null && !t.T.Ve && (t.m & 1 || t.ue !== _ && !t.T.Ht && !(t.R & 1024))), w = L;
	L = t, t._ = null, t.de++;
	let ee = t.R & d;
	t.R = 4 | t.R & (32 | o), t.ie = M;
	let E = t.ue === _ ? t.le : t.ue, te = t.he, ne = !1, D = !1, re = I;
	I = !0;
	try {
		if (t.l & 64) E = t.X(E), t.T !== null && (t.T.Ee = null), t.Ie = !1;
		else {
			let e = t.T?.Ee, n = t.X(E), r = typeof n == "object" && !!n, i = t.T?.Ee !== e;
			E = i || !r ? n : on(t, n), !i && !r && (t.T !== null && (t.T.Ee = null), t.Ie = !1);
		}
		t.m === 0 && t.T === null || sn(t, n);
	} catch (n) {
		let r = n instanceof e;
		if (r && t.Ie) Jt(t, n);
		else if ((r || !(S = en(t, n, !0))) && (r && (z(t).fe = !0), ln(t, r ? 1 : 2, n), r && x && !t.T?.Ee && nn(t)), (r || S) && b) for (let e of b) e !== t && (e.R & 64 || !(t.T?.se?.has(e) && (e.m & 1 || qt(t, e)))) && nn(t, e);
	} finally {
		if (I = re, ne = (t.R & a) !== 0, D = !!(t.R & (m ? p || r || !(t.m & 1) ? 128 | s : 0 : 128)), t.R = t.R & (96 | i | s | c | l | u) | (n ? t.R & 256 : 0), L = w, f) for (let e of f) Qt(e);
		t.T !== null && (t.T.Ve = C && !!(t.m & 1));
	}
	if (t.R & 64) {
		It(t), Gt(t);
		return;
	}
	let ie = !!t.T?.U || S;
	if (!ie) {
		let e = t.ue === _, i = e ? t.le : t.ue, a = O ?? Ne, o = e && v && !r || !!t.T?.Te || !!(y && a) || !!g || !Jn(t, i, E);
		if (r && o && !(t.R & 262144 && !t.Ae && Object.is(t.ge, E)) && e && (t.Ae = !t.T?.U, n || F.enqueue(r, t.W ??= ot.q.bind(null, t), null)), !ie) {
			if (o) (n ? !(a !== null && (D || _n(w)?.R & 128)) : r && t.ue === _) ? t.le = E : (t.ue = E, y && (t.T.Te = y), n && (qe(t, a), t.m |= 4, _e?.(t, !m && O))), t.o !== null && ht(t);
			else if (t.he != te) for (let e = t.o; e !== null; e = e.t) Et(e.u, j);
		}
		if (!o && !t.T?.U && (y && tn(t, y), b)) for (let e of b) e !== t && nn(t, e);
		x && !(t.m & 5) && nn(t);
	}
	if (n && D && t.m & 1) {
		let e = O ?? Ne;
		e && !e.P && (r && _e?.(t) === 2 || qe(t, e));
	}
	t.T?.U || t.ue !== _ || r && t.Ae || (n || r === 3 ? Ft(t) : We(t)), (t.ue !== _ || t.T !== null && (t.T.me !== null || t.T.Le !== null) || t.m & 5 && (!n || t.m & 1)) && (t.l |= 128, ft(t)), ne && (Ct(t), N()), ee && Qt(t);
}
function fn(e) {
	if (!(e.R & 68)) {
		if (e.R & 1) for (let t = e.C; t; t = t.G) {
			let n = t.S;
			if (n.X && fn(n), e.R & 2) break;
		}
		(e.R & 2 || e.m & 1 && e.T?.U && e.ie < M && !e.T?.Ee) && R(e), e.R &= 376 | r | i | s | c | l | u;
	}
}
function pn(e, t) {
	let n = t?.transparent ?? !1, r = typeof t == "object" && !!t && "loadingValue" in t, i = {
		id: D(t, n, L),
		l: (n ? 4 : 0) | !!t?.ownedWrite | (!L || t?.lazy ? 32 : 0) | (t?.sync ? 64 : 0) | (t?.ae ? 2 : 0) | (t?.xe ?? 0),
		ye: t?.equals ?? En,
		ke: null,
		A: L?.A ?? v,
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
		_parent: L,
		Ge: null,
		Me: null,
		pe: null,
		R: t?.lazy ? 512 : 0,
		m: r ? 0 : 4,
		ie: M,
		ue: _,
		we: -1,
		Ie: r,
		T: null
	};
	return t?.unobserved && (z(i).Ye = t.unobserved), wn(i, t), i;
}
function z(e) {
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
function mn(e, t) {
	e.R |= 128, (t.m & 4 || e.i !== 1) && Pe(k(t), !e.i && e.m & 4 || _e?.(e));
}
function hn(e, t) {
	let n = we && e.l & 32768, r = le && Me !== null;
	if (!(n && Oe(e, t)) && !((!r || e.m & 4 && t.m & 1) && !n && (!(e.l & 1 << 23) || t.l & 1024))) {
		let i = k(t);
		if (r && Me.over && A(Me.over) === i && !n) return !1;
		if (!(!r && i === O && !n || gn(e, i))) return dt(e, i), (r || n) && he(e, t), !0;
	}
	return mn(e, t), !1;
}
function gn(e, t) {
	return (e.m & 4 || e.l & 1048576) && e.l & 256 && k(e) === t;
}
function _n(e) {
	return e !== null && e.Qe ? e.Ke : e;
}
function vn(e) {
	x(e);
	let t = z(e);
	t.Le = e.ke, t.me = e.pe, e.ke = null, e.pe = null, e.be = 0;
}
function yn(e, t, n, r, i) {
	let a = i?.transparent ?? !1, o = {
		id: D(i, a, L),
		l: r << 23 | (a ? 4 : 0) | !!i?.ownedWrite | (i?.sync ? 64 : 0) | (i?.xe ?? 0),
		ye: !1,
		ke: null,
		A: L?.A ?? v,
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
		_parent: L,
		Ge: null,
		Me: null,
		pe: null,
		R: 512,
		m: 4,
		ie: M,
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
	return i?.unobserved && (z(o).Ye = i.unobserved), wn(o, Cn), o;
}
var bn = null;
function xn(e) {
	bn = e;
}
function Sn(e) {
	return e.i ? bn : null;
}
var Cn = { lazy: !0 };
function wn(e, t) {
	e.We = e;
	let n = L?.Qe ? L.Ke : L;
	L && ee(L, e), n && (e.he = n.he + 1), ke?.(e), !t?.lazy && R(e, !0);
}
function Tn(e, t) {
	let n = {
		ye: t?.equals ?? En,
		l: +!!t?.ownedWrite | (t?.ae ? 2 : 0),
		le: e,
		o: null,
		Ze: null,
		ie: M,
		ue: _,
		we: -1,
		T: null
	};
	return t?.unobserved && (z(n).Ye = t.unobserved), n;
}
function En(e, t) {
	return e === t;
}
var Dn = null;
function On(e, t) {
	let n = I;
	I = !1;
	try {
		return e();
	} finally {
		I = n;
	}
}
var kn = 0;
function An(e) {
	let t = kn;
	kn = L;
	try {
		On(e);
	} finally {
		kn = t;
	}
}
function jn(e, t) {
	if (e.R & 512) e.R &= -513, R(e, !0);
	else if (e.R & 64 && e.l & 32) {
		let t = e._parent;
		if (t !== null) {
			if (t.R & 64) {
				e.l &= -33;
				return;
			}
			e.R & 32 || ee(t, e);
		}
		R(e, !0);
	}
}
function Mn(e, t) {
	return !t || e.ue === _ || t.l & 16;
}
var Nn = !1;
function Pn() {
	Nn = !0;
}
function Fn(e) {
	return F.Y || e.ue === _ || e.l & 4194304 ? _ : e.l & 256 ? e.T.Be === M ? e.T.je : _ : e.le;
}
function In(e) {
	let t = e.T;
	t.Be !== M && (t.je = e.ue, t.Be = M, Nn = !0);
}
var Ln = [];
function Rn(e) {
	return e.R |= a, !0;
}
function zn() {
	if (Nn = !1, Ln.length !== 0) {
		for (let e of Ln) e.l &= ~g;
		Ln.length = 0;
	}
}
function Bn(e, t) {
	e.he >= j.Fe || e.R & 1 ? (kt(t), Ot(j), fn(e)) : t.l & 65536 && fn(e);
	let n = e.he;
	e._parent === t ? e.R |= f : n >= t.he && Mt(t, t.he = n + 1);
}
function Vn() {
	return L.R & i;
}
function Hn(e) {
	let t = L;
	if (t?.Qe && (t = t.Ke), Dn !== null) return Dn(e, t);
	if (typeof e.X == "function" && jn(e), !e.X && e.T?.De === void 0 && (!Nn || e.ue === _) && !(e.l & 2048)) return t && (I && Ht(e, t), e.l & 256 && !(t.l & 16) && hn(t, e)) || !t || e.ue === _ || t.l & 16 || e.ue === e.le && Object.is(e.ue, e.le) ? e.le : (Gn(t), e.ue);
	let n = !1, r;
	if (t && (I && (r = Ht(e, t), e.X && Bn(e, t)), e.l & 256 && !(e.l & 2048) && !(t.l & 16) && (e.m & 4 ? mn(t, e) : n = hn(t, e))), e.m & 1 && !n) {
		if (t) {
			if (!(t.l & 16 || kn !== 0 && !I) || e.m & 4) throw !I && e !== t && Ht(e, t), e.T?.U;
		} else if (e.m & 4) throw e.T?.U;
	}
	if (e.X && e.m & 2) {
		if (r && e.ie < M && !(e.R & 32)) return R(e), Hn(e);
		throw !n && e.l & 2097152 && Wn(e, t), e.T?.U;
	}
	(n || !t) && Un(e);
	let i = Wn(e, n ? null : t);
	return !t && typeof e.X == "function" && e.l & 32 && !(e.m & 1) && !e.o && (Bt.add(e), N()), i;
}
function Un(e) {
	if (e.T?.Te) throw e.T.Te;
}
function Wn(t, n) {
	if (t.ue !== _ && t.m & 4 && (!n || n.l & 16)) {
		if (kn !== 0) {
			let e = _n(L);
			if (e && t.l & 256 && gn(e, k(t))) return t.ue;
		}
		throw new e(null);
	}
	let r = n && Nn ? Fn(t) : _;
	if (r !== _) return Rn(n), r;
	if (Mn(t, n)) return t.le;
	if (Gn(n, t), t.l & 2097152) throw t.ue;
	return t.ue;
}
function Gn(e, t) {
	t?.m & 4 || (e.R |= s);
}
function Kn(e) {
	F.Y || e.l & 4194304 || (e.l |= g, Ln.push(e));
}
var qn = null;
function Jn(t, n, r) {
	if (t.ye === En) return n === r;
	try {
		return t.ye && t.ye(n, r);
	} catch (n) {
		if (!(n instanceof e)) return ln(t, 2, n), !0;
	}
}
function Yn(e, t) {
	qn !== null && qn(e);
	let n = e.ue === _ ? e.le : e.ue;
	if (typeof t == "function" && (t = t(n)), e.l & 256 && Ie(k(e)), !(e.m & 4 || e.T?.Te || !Jn(e, n, t))) return t;
	let r = e.ue !== _;
	return r ? e.l & 256 && !F.Y && In(e) : ft(e), e.ue = t, L !== null && Kn(e), e.X !== void 0 && (e.ie = M), r && e.we === pt || (ht(e), N()), t;
}
function Xn(e, t) {
	let n = e.l & 256 && !(e.R & 1024) && k(e) !== O;
	if (n && typeof t == "function") {
		let n = t(e.le);
		t = () => n;
	}
	return e.m & 2 && (e.T.Te = e.T.U, ln(e, 0)), t = Yn(e, t), e.l &= ~h, n ? (e.R = e.R & -2 | 2, Tt(e, j), N()) : e.ue !== _ && (e.R |= r), t;
}
function Zn(e, t, n) {
	let r = L, i = I;
	L = e, I = !1;
	try {
		return n === void 0 ? t() : t(n);
	} finally {
		L = r, I = i;
	}
}
function Qn(e, t = !0) {
	try {
		return e();
	} finally {}
}
// node_modules/@solidjs/signals/dist/prod/core/identities.js
var $n = null;
// node_modules/@solidjs/signals/dist/prod/core/effect.js
function er(e, t, n, r) {
	let i = yn(e, t, n, r?.user ? 2 : 1, r);
	R(i, !0), r?.defer ? _t(i) : i.ue === _ && (i.T?.Re?.P || i.i === 2 || r?.schedule ? F.enqueue(i.i, rr.bind(null, i), i.T?.Re) : rr(i, 0));
}
function tr() {
	let e = this.m, t = this.T?.U;
	if (e & 2) {
		if (F.notify(this, 1, 0), this.i === 2) {
			this.m & 2 && gt(this);
			return;
		}
		nr(this, n(t));
	} else this.i === 2 ? e & 1 && this.Ae && !t?.source?.T?.Ve && (z(this).fe = !(this.Ae = !1)) : this.i === 1 && F.notify(this, 3, e, t);
}
function nr(e, t, n) {
	if (!F.notify(e, 2, 2)) throw it(t), t;
}
function rr(e, r) {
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
			nr(e, t);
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
		z(e).U = new t(e, n), e.m |= 2, nr(e, n);
	} finally {
		e.ge = e.le, e.Ae = !1, i && Ft(e);
	}
}
ot.q = rr;
function ir(e, t) {
	let n = !1, r, i = () => {
		if (!a.Ae || a.R & 64 || be?.(a)) return;
		let e = pt;
		n = !1;
		try {
			a.Ae = !1, R(a);
		} finally {}
		for (let t = a.C; t !== null; t = t.G) {
			let o = t.S;
			if (o.ue !== _ && !(o.l & 2048) && (o.ue !== o.le || !Object.is(o.ue, o.le))) {
				if (o.l & 256) n || (n = !0, k(o).rn[1].push(r ||= () => {
					n && (a.Ae = !0, i());
				}));
				else if (o.we <= e || o.X) {
					Ct(a), N();
					break;
				}
			}
		}
	}, a = pn(() => {
		let t = a.ze;
		a.ze = void 0, t?.();
		let n = Qn(e);
		a.ze = typeof n == "function" ? n : void 0;
	}, {
		...t,
		lazy: !0
	});
	a.ze = void 0, a.l = a.l & -33 | 16, a.Ae = !0, a.i = 3, a.Z = i, Ct(a), N();
}
xn(tr);
// node_modules/@solidjs/signals/dist/prod/store/types.js
var ar = Symbol(0), or = Symbol(0);
// node_modules/@solidjs/signals/dist/prod/signals.js
function sr(e) {
	let t = Hn.bind(null, e);
	return t[y] = e, t;
}
function cr(e, t) {
	if (typeof e == "function") {
		let n = pn(e, t);
		return n.l &= -33, [sr(n), Xn.bind(null, n)];
	}
	let n = Tn(e, t);
	return $n !== null && $n(n), [sr(n), Yn.bind(null, n)];
}
function lr(e, t) {
	return sr(pn(e, t));
}
function ur(e, t, n) {
	er(e, t, void 0, n);
}
function dr(e) {
	let t = ie();
	t && !(t.l & 16) ? ir(() => On(e), void 0) : F.enqueue(2, function t() {
		if (j.Et >= j.Fe) return F.enqueue(2, t);
		e();
	});
}
// node_modules/@solidjs/signals/dist/prod/map.js
function fr(e, t, n) {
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
	}, s = pn(yr.bind(o), void 0);
	return s.l &= -33, sr(s);
}
var pr = { ownedWrite: !0 };
function mr(e, t, n, r) {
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
	return hr(e, t, n, r, o, s, c);
}
function hr(e, t, n, r, i, a, o) {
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
function gr(e, t, n, r, i, a, o, s, c) {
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
function _r(e, t, n, r, i, a, o, s, c) {
	let l = e.ln, u = e.ct, d = e.lt, f = e.it, p = n - f, m, h;
	if (p > 0) for (l.length = n, u && (u.length = n), d && (d.length = n), m = f - 1, h = n - 1; m > i; m--, h--) l[h] = l[m], u && (u[h] = u[m]), d && (d[h] = d[m]);
	else if (p < 0) {
		for (m = i + 1, h = a + 1; m < f; m++, h++) l[h] = l[m], u && (u[h] = u[m]), d && (d[h] = d[m]);
		l.length = n, u && (u.length = n), d && (d.length = n);
	}
	for (h = r; h <= a; h++) l[h] = o[h - r], u && vr(u[h] = s[h - r], t[h]), d && Yn(d[h] = c[h - r], h);
	for (h = a + 1; h < n; h++) u && vr(u[h], t[h]), d && p !== 0 && Yn(d[h], h);
}
var vr = (e, t) => e.le === t && e.ue === _ || Yn(e, t);
function yr() {
	this.H.Ke = ie();
	let e = this.st() || [];
	e[ar];
	let t = e.length;
	return Zn(this.H, br.bind(this, e, t)), this.ht;
}
function br(e, t) {
	let n = e.slice(0), r, i, a, o, s, c = this.ct ? this.ut ? () => (o[a] = Tn(n[i], pr), this.ft(sr(o[a]), i)) : () => (o[a] = Tn(n[i], pr), s && (s[a] = Tn(i, pr)), this.ft(sr(o[a]), s ? sr(s[a]) : void 0)) : this.lt ? () => {
		let e = n[i];
		return s[a] = Tn(i, pr), this.ft(e, sr(s[a]));
	} : () => {
		let e = n[i];
		return this.ft(e);
	};
	if (t === 0) this.it !== 0 && (this.H.dispose(!1), this.ln = [], this.ot = [], this.ht = [], this.it = 0, this.ct &&= [], this.lt &&= []), this.L && !this.ht.length && (this.ln[0]?.dispose(), this.ht[0] = Zn(this.ln[0] = se(), this.L));
	else if (this.it === 0) {
		let e = Array(t), l = Array(t);
		o = this.ct && Array(t), s = this.lt && Array(t);
		try {
			for (i = 0; i < t; i++) a = i, e[i] = Zn(l[i] = se(), c);
		} catch (e) {
			for (r = 0; r <= i; r++) l[r]?.dispose();
			throw e;
		}
		this.ln[0] && this.ln[0].dispose(), this.ht = e, this.ln = l, o && (this.ct = o), s && (this.lt = s), this.ot = n, this.it = t;
	} else {
		let e, l, u, d, f, p, m, h, g;
		for (e = 0, l = Math.min(this.it, t); e < l && (this.ot[e] === n[e] || this.ct && xr(this.Xe, this.ot[e], n[e])); e++) this.ct && vr(this.ct[e], n[e]);
		for (l = this.it - 1, u = t - 1; l >= e && u >= e && (this.ot[l] === n[u] || this.ct && xr(this.Xe, this.ot[l], n[u])); l--, u--);
		if (e === t && this.it === t) {
			this.ot = n;
			return;
		}
		if (t <= this.it && l - e > 64 && this.ct === void 0 && this.lt === void 0) {
			let r = e + (u - e >> 1), i = n[r], a = Math.min(l, r + 32), o = Math.max(e, r - 32);
			for (; o <= a && this.ot[o] !== i;) o++;
			if (o <= a && mr(this, n, t, e)) return;
		}
		let _ = t - this.it, v = u - e + 1, y = Array(t), b = Array(v);
		o = this.ct ? Array(v) : void 0, s = this.lt ? Array(v) : void 0;
		let x = _ < 0 ? gr(this, n, e, l, u, y, b, o, s) : null;
		if (x !== null) x.length !== 0 && (h = x);
		else {
			for (p = /* @__PURE__ */ new Map(), m = Array(v), i = u; i >= e; i--) d = n[i], f = this.Xe ? this.Xe(d) : d, r = p.get(f), m[i - e] = r === void 0 ? -1 : r, p.set(f, i);
			for (r = e; r <= l; r++) d = this.ot[r], f = this.Xe ? this.Xe(d) : d, i = p.get(f), i !== void 0 && i !== -1 ? (y[i] = this.ht[r], b[i - e] = this.ln[r], o && (o[i - e] = this.ct[r]), s && (s[i - e] = this.lt[r]), i = m[i - e], p.set(f, i)) : (h ??= []).push(this.ln[r]);
			try {
				for (i = e; i <= u; i++) b[i - e] === void 0 && ((g ??= []).push(b[i - e] = se()), a = i - e, y[i] = Zn(b[i - e], c));
			} catch (e) {
				if (g) for (r = 0; r < g.length; r++) g[r].dispose();
				throw e;
			}
		}
		for (r = 0; r < e; r++) y[r] = this.ht[r];
		for (i = u + 1; i < t; i++) y[i] = this.ht[i - _];
		if (_r(this, n, t, e, l, u, b, o, s), this.ht = y, this.it = t, this.ot = n, h) for (r = 0; r < h.length; r++) h[r].dispose();
	}
}
function xr(e, t, n) {
	return !e || e(t) === e(n);
}
// node_modules/@solidjs/signals/dist/prod/flatten.js
function Sr(e, t) {
	if (typeof e == "function" && !e.length) {
		if (t?.doNotUnwrap) return e;
		do
			e = e();
		while (typeof e == "function" && !e.length);
	}
	if (!t?.skipNonRendered || e != null && e !== !0 && e !== !1 && e !== "") {
		if (Array.isArray(e)) {
			let n = [];
			return Cr(e, n, t) ? () => {
				let e = [];
				return Cr(n, e, {
					...t,
					doNotUnwrap: !1
				}), e;
			} : n;
		}
		return e;
	}
}
function Cr(t, n = [], r) {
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
		Array.isArray(e) ? a = Cr(e, n, r) || a : r?.skipNonRendered && (e == null || e === !0 || e === !1 || e === "") || n.push(e);
	} catch (t) {
		if (!(t instanceof e)) throw t;
		i = t;
	}
	if (i) throw i;
	return a;
}
// node_modules/solid-js/dist/solid.js
var wr = !1, Tr = {
	hydrating: !1,
	registry: void 0,
	done: !1
}, Er = (...e) => lr(...e), B = cr, Dr = ce, Or = ur;
function V(e, t, n, r) {
	return On(() => e(t || {}));
}
var kr = (e) => {
	throw `Stale read from <${e}>.`;
};
function Ar(e) {
	let t = "fallback" in e ? {
		keyed: e.keyed,
		fallback: () => e.fallback
	} : { keyed: e.keyed };
	return fr(() => e.each, e.children, t);
}
function jr(e) {
	let t = e.keyed, n = lr(() => e.when, void 0), r = t ? n : lr(n, {
		equals: (e, t) => !e == !t,
		sync: !0
	});
	return lr(() => {
		let i = r();
		if (i) {
			let a = e.children;
			return typeof a == "function" && a.length > 0 ? On(t ? () => a(i) : () => a(() => (r() || kr("Show"), n())), wr) : a;
		}
		return e.fallback;
	}, { sync: !0 });
}
// node_modules/solid-js/dist/internal.js
var Mr = Vn, Nr = Tr, H = /*#__PURE__*/ Symbol("slot"), Pr = /*#__PURE__*/ Symbol("index"), Fr = {
	transparent: !0,
	sync: !0
}, Ir = { sync: !0 };
function U(e, t, n) {
	Or(e, t, n ? {
		sync: !0,
		...n,
		transparent: !n.scope
	} : Fr);
}
function W(e) {
	return ie() ? Er(() => e(), Ir) : e;
}
function Lr(e, t, n, r) {
	let i = n.length, a = t.length, o = i, s = 0, c = 0, l, u, d, f;
	for (; s < a && t[s] === n[c];) s++, c++;
	if (s === a && c === o) return;
	let p = e.moveBefore && e.isConnected, m = r || e, h = (t, n) => {
		p && t.isConnected ? e.moveBefore(t, n) : e.insertBefore(t, n), (r || t[H]) && (t[H] = m);
	};
	if (!a) {
		for (let e of n) h(e, r);
		return;
	}
	let g = (t) => t && t.parentNode === e && (!(t = t[H]) || t === m), _ = (t) => {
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
			if (!l) for (l = 1, d = c; d < o;) n[d][Pr] = d++;
			if ((d = f[Pr]) >= 0 && n[d] === f) {
				if (c < d && d < o) {
					let i = s, l = 1;
					for (; ++i < a && i < o && t[i] === n[d + l];) l++;
					if (l > d - c) for (; c < d;) h(n[c++], f);
					else {
						let t = n[c++];
						s++, p ? h(t, f) : e.replaceChild(t, f), (r || t[H]) && (t[H] = m);
					}
				} else s++;
			} else f.remove(), s++;
		}
	}
}
var Rr = "_$$", zr = "_$SOLID_EVENT_OWNER", Br = Object.prototype.hasOwnProperty, Vr = {}, Hr = /* @__PURE__ */ new Set(), Ur = /* @__PURE__ */ new Map();
function Wr(e, t, n, r = {}) {
	let i;
	qr(t);
	try {
		Dr((a) => {
			i = a, r.onError && (ie()[nt] = r.onError);
			let o = e();
			t === document ? U(() => Sr(o), () => {}) : J(t, () => o, t.firstChild ? null : void 0, n, {
				...r.insertOptions,
				schedule: !0
			});
		}, { id: r.renderId }), xt();
	} catch (e) {
		throw i && i(), Jr(t), e;
	}
	return () => {
		i(), Jr(t), t.textContent = "";
	};
}
function Gr(e, t, n) {
	let r = document.createElement("template");
	r.innerHTML = e;
	let i = r.content.firstChild;
	return n === 2 ? i.firstChild : i;
}
function G(e, t) {
	let n;
	return (r) => (n ||= Gr(e, r, t), t === 1 ? document.importNode(n, !0) : n.cloneNode(!0));
}
function Kr(e) {
	for (let t of e) Hr.has(t) || (Hr.add(t), Ur.forEach((e, n) => Qr(t, n, e)));
}
function qr(e) {
	Yr(e, e);
}
function Jr(e) {
	Xr(e, e);
}
function Yr(e, t = e) {
	if (!e || !t) return;
	let n = Ur.get(e);
	n || Ur.set(e, n = {
		owners: /* @__PURE__ */ new Map(),
		handlers: /* @__PURE__ */ new Map()
	}), n.owners.set(t, (n.owners.get(t) || 0) + 1), Hr.forEach((t) => Qr(t, e, n));
}
function Xr(e, t = e) {
	let n = Ur.get(e);
	if (!n) return;
	let r = n.owners.get(t);
	r > 1 ? n.owners.set(t, r - 1) : n.owners.delete(t), n.owners.size || (n.handlers.forEach((t, n) => {
		e.removeEventListener(n, Zr, !0), e.removeEventListener(n, t);
	}), Ur.delete(e));
}
function Zr(e) {
	delete e[zr];
}
function Qr(e, t, n) {
	if (n.handlers.has(e)) return;
	let r = (e) => hi(e, t, n);
	n.handlers.set(e, r), t.addEventListener(e, Zr, !0), t.addEventListener(e, r);
}
var $r = (e) => e._$host || e.parentNode || e.host;
function ei(e, t) {
	let n = 0;
	for (; e;) {
		if (t.owners.has(e)) return {
			owner: e,
			distance: n
		};
		n++, e = $r(e);
	}
}
var ti = null, ni = [];
function ri(e, t) {
	for (let n = 0; n < e.length; n++) e[n](t);
}
function ii(e, t) {
	ti !== null && e._$claimed && ni.some((e) => e.includes(t.slice(t.indexOf(":") + 1))) && ri(ti, e);
}
function K(e, t, n) {
	if (di(e)) return;
	let r = t === "multiple" && e.localName === "select";
	if (n == null || n === !1) e.removeAttribute(t);
	else if (e.setAttribute(t, n === !0 ? "" : n), r && !e._$multiple) {
		let t = e.options;
		for (let e = 0; e < t.length; e++) t[e].defaultSelected && (t[e].selected = !0);
	}
	r && (e._$multiple = !0), ii(e, t);
}
function ai(e, t, n) {
	if (typeof t == "number" && (t = "" + t), typeof n == "number" && (n = "" + n), di(e)) {
		e._$classes = t && typeof t == "object" ? pi(t) : void 0;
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
	typeof n == "string" ? (r = {}, e.removeAttribute("class")) : r = e._$classes || pi(n || {}), t = pi(t);
	let i = Object.keys(t), a = Object.keys(r), o, s;
	for (o = 0, s = a.length; o < s; o++) {
		let n = a[o];
		n && n !== "undefined" && !Br.call(t, n) && e.classList.remove(n);
	}
	for (o = 0, s = i.length; o < s; o++) {
		let n = i[o], a = !!t[n];
		n && n !== "undefined" && r[n] !== a && a && e.classList.add(n);
	}
	e._$classes = t;
}
function oi(e) {
	if (typeof e != "object" || !e) return e;
	if (Array.isArray(e)) return e.map(oi);
	if (e[or] !== e) return e;
	let t = Reflect.ownKeys(e), n = {};
	for (let r = 0; r < t.length; r++) {
		let i = t[r];
		typeof i == "string" && (n[i] = e[i]);
	}
	return n;
}
function si(e, t) {
	Array.isArray(e) ? e.flat(1e400).forEach((e) => e && e(t)) : e(t);
}
function ci(e, t) {
	let n = On(e);
	n !== void 0 && An(() => si(n, t));
}
var li = { scope: !0 }, q = null, ui = null;
function J(e, t, n, r, i) {
	let a = n !== void 0;
	if (a && !r && (r = []), q !== null && (r = q.claimInitial(e, a, r)), typeof t != "function" && (t = _i(t, r, a, !0), typeof t != "function")) {
		gi(e, t, r, n), ui !== null && i && i.host && ui(t, i.host);
		return;
	}
	if (a && r.length === 0) {
		let t = document.createTextNode("");
		e.insertBefore(t, n), r = [t];
	}
	let o = !1;
	U(() => {
		q !== null && (r = q.reclaimRegion(r, e, n));
		let s = _i(t(), r, a, !0), c = o;
		return o = !0, typeof s == "function" ? (U(() => (q !== null && (r = q.reclaimRegion(r, e, n)), _i(s, r, a)), (t) => {
			r = gi(e, t, r, n), ui !== null && i && i.host && ui(r, i.host);
		}, c && !(i && i.schedule) ? {
			...i,
			schedule: !0
		} : i), Vr) : s;
	}, (t) => {
		t !== Vr && (r = gi(e, t, r, n), ui !== null && i && i.host && ui(r, i.host));
	}, t.$s ? i ? {
		...i,
		scope: !0
	} : li : i);
}
function di(e) {
	return !Nr.hydrating || Nr.isClaiming && !Nr.isClaiming() ? !1 : !e || e.isConnected ? !0 : fi !== null && fi.claimed(e);
}
var fi = null;
function pi(e) {
	if (Array.isArray(e)) {
		let t = {};
		mi(e, t), e = t;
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
function mi(e, t) {
	for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n];
		Array.isArray(r) ? mi(r, t) : typeof r == "object" && r ? Object.assign(t, r) : typeof r != "boolean" && (r || r === 0) && (t[r] = !0);
	}
}
function hi(e, t, n) {
	if (q !== null && q.dedupEvent(e)) return;
	let r = e[zr], i;
	if (r) {
		if (r === !0 || r === t || !t.contains(r)) return;
		i = r;
	}
	let a = n.owners.size === 1 && n.owners.has(t) ? t : ei(e.target, n)?.owner;
	if (!a || a === i) return;
	e[zr] = a;
	let o = i || e.target, s = Rr + e.type, c = (t, n) => Object.defineProperty(e, t, {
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
		for (; o && l() && !u();) o = $r(o);
	};
	if (i) i === e.target && (o = $r(i)), o && o !== a && d();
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
function gi(e, t, n, r) {
	if (q !== null && di(e)) {
		if (t && t !== n) {
			let e = Array.isArray(t);
			for (let r of e ? t : [t]) if (r && r.nodeType) {
				if (!di(r)) return n;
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
	if (q !== null && Nr.hydrating && t && t.length !== 0) {
		let r = [].concat(n ?? []), i = [].concat(t);
		if (i.every((t) => (t === r[0] && r.shift(), t?.parentNode === e))) {
			if (!r.length) return t;
			let e = 0, a;
			if ([].concat(n).every((t) => t === i[e] ? ++e : t.nodeType !== 1 || (a = Nr.registry?.get(t.getAttribute("_hk")) === t)) && a && e === i.length) return n;
		}
	}
	let i = typeof t;
	if (i === "string" || i === "number") {
		let r = typeof n;
		r === "string" || r === "number" ? e.firstChild.data = t : vi(e, n) ? e.textContent = t : (yi(e, n), e.insertBefore(document.createTextNode(t), e.firstChild));
	} else if (t === void 0) bi(e, n, r);
	else if (t.nodeType) Array.isArray(n) ? bi(e, n, r ?? null, t) : n != null && n.nodeType ? n.parentNode === e ? e.replaceChild(t, n) : e.appendChild(t) : n != null && e.firstChild ? e.replaceChild(t, e.firstChild) : e.appendChild(t), (r || t[H]) && (t[H] = r || e);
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
		t.length === 0 ? bi(e, n, r) : i ? Lr(e, n, t, r) : (n != null && bi(e, n), Lr(e, [], t));
	}
	return t;
}
function _i(e, t, n, r) {
	if (e = Sr(e, {
		skipNonRendered: !0,
		doNotUnwrap: r
	}), r && typeof e == "function") return e;
	if (n && !Array.isArray(e) && (e = [e ?? ""]), q !== null && Nr.hydrating && Array.isArray(e)) for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n], i = t && t[n], a = typeof r;
		(a === "string" || a === "number") && i && i.nodeType === 3 && di(i) && (e[n] = i);
	}
	return e;
}
function vi(e, t) {
	if (t == null) return !0;
	if (Array.isArray(t)) return t.length ? e.firstChild === t[0] && e.lastChild === t[t.length - 1] : e.firstChild === null;
	if (t === "") return e.firstChild === null;
	if (t.nodeType) return e.firstChild === t && e.lastChild === t;
	let n = e.firstChild;
	return n !== null && n.nodeType === 3 && e.lastChild === n;
}
function yi(e, t) {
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
function bi(e, t, n, r) {
	if (n === void 0) return vi(e, t) ? e.textContent = "" : yi(e, t);
	if (t.length) {
		let i = !1;
		for (let a = t.length - 1; a >= 0; a--) {
			let o = t[a];
			if (r !== o) {
				let t = o[H], s = o.parentNode === e && (!t || t === (n || e));
				r && !i && !a ? s ? e.replaceChild(r, o) : e.insertBefore(r, n) : s && o.remove();
			} else i = !0;
		}
	} else r && e.insertBefore(r, n);
	r && (n || r[H]) && (r[H] = n || e);
}
// node_modules/@lobehub/icons-static-svg/icons/antigravity-color.svg
var xi = "data:image/svg+xml,%3csvg%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eAntigravity%3c/title%3e%3cmask%20height='23'%20id='lobe-icons-antigravity-0-_R_0_'%20maskUnits='userSpaceOnUse'%20width='24'%20x='0'%20y='1'%3e%3cpath%20d='M21.751%2022.607c1.34%201.005%203.35.335%201.508-1.508C17.73%2015.74%2018.904%201%2012.037%201%205.17%201%206.342%2015.74.815%2021.1c-2.01%202.009.167%202.511%201.507%201.506%205.192-3.517%204.857-9.714%209.715-9.714%204.857%200%204.522%206.197%209.714%209.715z'%20fill='%23fff'%3e%3c/path%3e%3c/mask%3e%3cg%20mask='url(%23lobe-icons-antigravity-0-_R_0_)'%3e%3cg%20filter='url(%23lobe-icons-antigravity-1-_R_0_)'%3e%3cpath%20d='M-1.018-3.992c-.408%203.591%202.686%206.89%206.91%207.37%204.225.48%207.98-2.043%208.387-5.633.408-3.59-2.686-6.89-6.91-7.37-4.225-.479-7.98%202.043-8.387%205.633z'%20fill='%23FFE432'%3e%3c/path%3e%3c/g%3e%3cg%20filter='url(%23lobe-icons-antigravity-2-_R_0_)'%3e%3cpath%20d='M15.269%207.747c1.058%204.557%205.691%207.374%2010.348%206.293%204.657-1.082%207.575-5.653%206.516-10.21-1.058-4.556-5.691-7.374-10.348-6.292-4.657%201.082-7.575%205.653-6.516%2010.21z'%20fill='%23FC413D'%3e%3c/path%3e%3c/g%3e%3cg%20filter='url(%23lobe-icons-antigravity-3-_R_0_)'%3e%3cpath%20d='M-12.443%2010.804c1.338%204.703%207.36%207.11%2013.453%205.378%206.092-1.733%209.947-6.95%208.61-11.652C8.282-.173%202.26-2.58-3.833-.848-9.925.884-13.78%206.1-12.443%2010.804z'%20fill='%2300B95C'%3e%3c/path%3e%3c/g%3e%3cg%20filter='url(%23lobe-icons-antigravity-4-_R_0_)'%3e%3cpath%20d='M-12.443%2010.804c1.338%204.703%207.36%207.11%2013.453%205.378%206.092-1.733%209.947-6.95%208.61-11.652C8.282-.173%202.26-2.58-3.833-.848-9.925.884-13.78%206.1-12.443%2010.804z'%20fill='%2300B95C'%3e%3c/path%3e%3c/g%3e%3cg%20filter='url(%23lobe-icons-antigravity-5-_R_0_)'%3e%3cpath%20d='M-7.608%2014.703c3.352%203.424%209.126%203.208%2012.896-.483%203.77-3.69%204.108-9.459.756-12.883C2.69-2.087-3.083-1.871-6.853%201.82c-3.77%203.69-4.108%209.458-.755%2012.883z'%20fill='%2300B95C'%3e%3c/path%3e%3c/g%3e%3cg%20filter='url(%23lobe-icons-antigravity-6-_R_0_)'%3e%3cpath%20d='M9.932%2027.617c1.04%204.482%205.384%207.303%209.7%206.3%204.316-1.002%206.971-5.448%205.93-9.93-1.04-4.483-5.384-7.304-9.7-6.301-4.316%201.002-6.971%205.448-5.93%209.93z'%20fill='%233186FF'%3e%3c/path%3e%3c/g%3e%3cg%20filter='url(%23lobe-icons-antigravity-7-_R_0_)'%3e%3cpath%20d='M2.572-8.185C.392-3.329%202.778%202.472%207.9%204.771c5.122%202.3%2011.042.227%2013.222-4.63%202.18-4.855-.205-10.656-5.327-12.955-5.122-2.3-11.042-.227-13.222%204.63z'%20fill='%23FBBC04'%3e%3c/path%3e%3c/g%3e%3cg%20filter='url(%23lobe-icons-antigravity-8-_R_0_)'%3e%3cpath%20d='M-3.267%2038.686c-5.277-2.072%203.742-19.117%205.984-24.83%202.243-5.712%208.34-8.664%2013.616-6.592%205.278%202.071%2011.533%2013.482%209.29%2019.195-2.242%205.713-23.613%2014.298-28.89%2012.227z'%20fill='%233186FF'%3e%3c/path%3e%3c/g%3e%3cg%20filter='url(%23lobe-icons-antigravity-9-_R_0_)'%3e%3cpath%20d='M28.71%2017.471c-1.413%201.649-5.1.808-8.236-1.878-3.135-2.687-4.531-6.201-3.118-7.85%201.412-1.649%205.1-.808%208.235%201.878s4.532%206.2%203.119%207.85z'%20fill='%23749BFF'%3e%3c/path%3e%3c/g%3e%3cg%20filter='url(%23lobe-icons-antigravity-10-_R_0_)'%3e%3cpath%20d='M18.163%209.077c5.81%203.93%2012.502%204.19%2014.946.577%202.443-3.612-.287-9.727-6.098-13.658-5.81-3.931-12.502-4.19-14.946-.577-2.443%203.612.287%209.727%206.098%2013.658z'%20fill='%23FC413D'%3e%3c/path%3e%3c/g%3e%3cg%20filter='url(%23lobe-icons-antigravity-11-_R_0_)'%3e%3cpath%20d='M-.915%202.684c-1.44%203.473-.97%206.967%201.05%207.804%202.02.837%204.824-1.3%206.264-4.772%201.44-3.473.97-6.967-1.05-7.804-2.02-.837-4.824%201.3-6.264%204.772z'%20fill='%23FFEE48'%3e%3c/path%3e%3c/g%3e%3c/g%3e%3cdefs%3e%3cfilter%20color-interpolation-filters='sRGB'%20filterUnits='userSpaceOnUse'%20height='17.587'%20id='lobe-icons-antigravity-1-_R_0_'%20width='19.838'%20x='-3.288'%20y='-11.917'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'%3e%3c/feFlood%3e%3cfeBlend%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'%3e%3c/feBlend%3e%3cfeGaussianBlur%20result='effect1_foregroundBlur_977_115'%20stdDeviation='1.117'%3e%3c/feGaussianBlur%3e%3c/filter%3e%3cfilter%20color-interpolation-filters='sRGB'%20filterUnits='userSpaceOnUse'%20height='38.565'%20id='lobe-icons-antigravity-2-_R_0_'%20width='38.9'%20x='4.251'%20y='-13.493'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'%3e%3c/feFlood%3e%3cfeBlend%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'%3e%3c/feBlend%3e%3cfeGaussianBlur%20result='effect1_foregroundBlur_977_115'%20stdDeviation='5.4'%3e%3c/feGaussianBlur%3e%3c/filter%3e%3cfilter%20color-interpolation-filters='sRGB'%20filterUnits='userSpaceOnUse'%20height='36.517'%20id='lobe-icons-antigravity-3-_R_0_'%20width='40.955'%20x='-21.889'%20y='-10.592'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'%3e%3c/feFlood%3e%3cfeBlend%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'%3e%3c/feBlend%3e%3cfeGaussianBlur%20result='effect1_foregroundBlur_977_115'%20stdDeviation='4.591'%3e%3c/feGaussianBlur%3e%3c/filter%3e%3cfilter%20color-interpolation-filters='sRGB'%20filterUnits='userSpaceOnUse'%20height='36.517'%20id='lobe-icons-antigravity-4-_R_0_'%20width='40.955'%20x='-21.889'%20y='-10.592'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'%3e%3c/feFlood%3e%3cfeBlend%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'%3e%3c/feBlend%3e%3cfeGaussianBlur%20result='effect1_foregroundBlur_977_115'%20stdDeviation='4.591'%3e%3c/feGaussianBlur%3e%3c/filter%3e%3cfilter%20color-interpolation-filters='sRGB'%20filterUnits='userSpaceOnUse'%20height='36.595'%20id='lobe-icons-antigravity-5-_R_0_'%20width='36.632'%20x='-19.099'%20y='-10.278'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'%3e%3c/feFlood%3e%3cfeBlend%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'%3e%3c/feBlend%3e%3cfeGaussianBlur%20result='effect1_foregroundBlur_977_115'%20stdDeviation='4.591'%3e%3c/feGaussianBlur%3e%3c/filter%3e%3cfilter%20color-interpolation-filters='sRGB'%20filterUnits='userSpaceOnUse'%20height='34.087'%20id='lobe-icons-antigravity-6-_R_0_'%20width='33.533'%20x='.981'%20y='8.758'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'%3e%3c/feFlood%3e%3cfeBlend%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'%3e%3c/feBlend%3e%3cfeGaussianBlur%20result='effect1_foregroundBlur_977_115'%20stdDeviation='4.363'%3e%3c/feGaussianBlur%3e%3c/filter%3e%3cfilter%20color-interpolation-filters='sRGB'%20filterUnits='userSpaceOnUse'%20height='35.276'%20id='lobe-icons-antigravity-7-_R_0_'%20width='35.978'%20x='-6.143'%20y='-21.659'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'%3e%3c/feFlood%3e%3cfeBlend%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'%3e%3c/feBlend%3e%3cfeGaussianBlur%20result='effect1_foregroundBlur_977_115'%20stdDeviation='3.954'%3e%3c/feGaussianBlur%3e%3c/filter%3e%3cfilter%20color-interpolation-filters='sRGB'%20filterUnits='userSpaceOnUse'%20height='46.523'%20id='lobe-icons-antigravity-8-_R_0_'%20width='45.114'%20x='-11.96'%20y='-.46'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'%3e%3c/feFlood%3e%3cfeBlend%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'%3e%3c/feBlend%3e%3cfeGaussianBlur%20result='effect1_foregroundBlur_977_115'%20stdDeviation='3.531'%3e%3c/feGaussianBlur%3e%3c/filter%3e%3cfilter%20color-interpolation-filters='sRGB'%20filterUnits='userSpaceOnUse'%20height='24.054'%20id='lobe-icons-antigravity-9-_R_0_'%20width='25.094'%20x='10.485'%20y='.58'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'%3e%3c/feFlood%3e%3cfeBlend%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'%3e%3c/feBlend%3e%3cfeGaussianBlur%20result='effect1_foregroundBlur_977_115'%20stdDeviation='3.159'%3e%3c/feGaussianBlur%3e%3c/filter%3e%3cfilter%20color-interpolation-filters='sRGB'%20filterUnits='userSpaceOnUse'%20height='30.007'%20id='lobe-icons-antigravity-10-_R_0_'%20width='33.508'%20x='5.833'%20y='-12.467'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'%3e%3c/feFlood%3e%3cfeBlend%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'%3e%3c/feBlend%3e%3cfeGaussianBlur%20result='effect1_foregroundBlur_977_115'%20stdDeviation='2.669'%3e%3c/feGaussianBlur%3e%3c/filter%3e%3cfilter%20color-interpolation-filters='sRGB'%20filterUnits='userSpaceOnUse'%20height='26.151'%20id='lobe-icons-antigravity-11-_R_0_'%20width='22.194'%20x='-8.355'%20y='-8.876'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'%3e%3c/feFlood%3e%3cfeBlend%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'%3e%3c/feBlend%3e%3cfeGaussianBlur%20result='effect1_foregroundBlur_977_115'%20stdDeviation='3.303'%3e%3c/feGaussianBlur%3e%3c/filter%3e%3c/defs%3e%3c/svg%3e", Si = "data:image/svg+xml,%3csvg%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eMeta%3c/title%3e%3cpath%20d='M6.897%204h-.024l-.031%202.615h.022c1.715%200%203.046%201.357%205.94%206.246l.175.297.012.02%201.62-2.438-.012-.019a48.763%2048.763%200%2000-1.098-1.716%2028.01%2028.01%200%2000-1.175-1.629C10.413%204.932%208.812%204%206.896%204z'%20fill='url(%23lobe-icons-meta-0-_R_0_)'%3e%3c/path%3e%3cpath%20d='M6.873%204C4.95%204.01%203.247%205.258%202.02%207.17a4.352%204.352%200%2000-.01.017l2.254%201.231.011-.017c.718-1.083%201.61-1.774%202.568-1.785h.021L6.896%204h-.023z'%20fill='url(%23lobe-icons-meta-1-_R_0_)'%3e%3c/path%3e%3cpath%20d='M2.019%207.17l-.011.017C1.2%208.447.598%209.995.274%2011.664l-.005.022%202.534.6.004-.022c.27-1.467.786-2.828%201.456-3.845l.011-.017L2.02%207.17z'%20fill='url(%23lobe-icons-meta-2-_R_0_)'%3e%3c/path%3e%3cpath%20d='M2.807%2012.264l-2.533-.6-.005.022c-.177.918-.267%201.851-.269%202.786v.023l2.598.233v-.023a12.591%2012.591%200%2001.21-2.44z'%20fill='url(%23lobe-icons-meta-3-_R_0_)'%3e%3c/path%3e%3cpath%20d='M2.677%2015.537a5.462%205.462%200%2001-.079-.813v-.022L0%2014.468v.024a8.89%208.89%200%2000.146%201.652l2.535-.585a4.106%204.106%200%2001-.004-.022z'%20fill='url(%23lobe-icons-meta-4-_R_0_)'%3e%3c/path%3e%3cpath%20d='M3.27%2016.89c-.284-.31-.484-.756-.589-1.328l-.004-.021-2.535.585.004.021c.192%201.01.568%201.85%201.106%202.487l.014.017%202.018-1.745a2.106%202.106%200%2001-.015-.016z'%20fill='url(%23lobe-icons-meta-5-_R_0_)'%3e%3c/path%3e%3cpath%20d='M10.78%209.654c-1.528%202.35-2.454%203.825-2.454%203.825-2.035%203.2-2.739%203.917-3.871%203.917a1.545%201.545%200%2001-1.186-.508l-2.017%201.744.014.017C2.01%2019.518%203.058%2020%204.356%2020c1.963%200%203.374-.928%205.884-5.33l1.766-3.13a41.283%2041.283%200%2000-1.227-1.886z'%20fill='%230082FB'%3e%3c/path%3e%3cpath%20d='M13.502%205.946l-.016.016c-.4.43-.786.908-1.16%201.416.378.483.768%201.024%201.175%201.63.48-.743.928-1.345%201.367-1.807l.016-.016-1.382-1.24z'%20fill='url(%23lobe-icons-meta-6-_R_0_)'%3e%3c/path%3e%3cpath%20d='M20.918%205.713C19.853%204.633%2018.583%204%2017.225%204c-1.432%200-2.637.787-3.723%201.944l-.016.016%201.382%201.24.016-.017c.715-.747%201.408-1.12%202.176-1.12.826%200%201.6.39%202.27%201.075l.015.016%201.589-1.425-.016-.016z'%20fill='%230082FB'%3e%3c/path%3e%3cpath%20d='M23.998%2014.125c-.06-3.467-1.27-6.566-3.064-8.396l-.016-.016-1.588%201.424.015.016c1.35%201.392%202.277%203.98%202.361%206.971v.023h2.292v-.022z'%20fill='url(%23lobe-icons-meta-7-_R_0_)'%3e%3c/path%3e%3cpath%20d='M23.998%2014.15v-.023h-2.292v.022c.004.14.006.282.006.424%200%20.815-.121%201.474-.368%201.95l-.011.022%201.708%201.782.013-.02c.62-.96.946-2.293.946-3.91%200-.083%200-.165-.002-.247z'%20fill='url(%23lobe-icons-meta-8-_R_0_)'%3e%3c/path%3e%3cpath%20d='M21.344%2016.52l-.011.02c-.214.402-.519.67-.917.787l.778%202.462a3.493%203.493%200%2000.438-.182%203.558%203.558%200%20001.366-1.218l.044-.065.012-.02-1.71-1.784z'%20fill='url(%23lobe-icons-meta-9-_R_0_)'%3e%3c/path%3e%3cpath%20d='M19.92%2017.393c-.262%200-.492-.039-.718-.14l-.798%202.522c.449.153.927.222%201.46.222.492%200%20.943-.073%201.352-.215l-.78-2.462c-.167.05-.341.075-.517.073z'%20fill='url(%23lobe-icons-meta-10-_R_0_)'%3e%3c/path%3e%3cpath%20d='M18.323%2016.534l-.014-.017-1.836%201.914.016.017c.637.682%201.246%201.105%201.937%201.337l.797-2.52c-.291-.125-.573-.353-.9-.731z'%20fill='url(%23lobe-icons-meta-11-_R_0_)'%3e%3c/path%3e%3cpath%20d='M18.309%2016.515c-.55-.642-1.232-1.712-2.303-3.44l-1.396-2.336-.011-.02-1.62%202.438.012.02.989%201.668c.959%201.61%201.74%202.774%202.493%203.585l.016.016%201.834-1.914a2.353%202.353%200%2001-.014-.017z'%20fill='url(%23lobe-icons-meta-12-_R_0_)'%3e%3c/path%3e%3cdefs%3e%3clinearGradient%20id='lobe-icons-meta-0-_R_0_'%20x1='75.897%25'%20x2='26.312%25'%20y1='89.199%25'%20y2='12.194%25'%3e%3cstop%20offset='.06%25'%20stop-color='%230867DF'%3e%3c/stop%3e%3cstop%20offset='45.39%25'%20stop-color='%230668E1'%3e%3c/stop%3e%3cstop%20offset='85.91%25'%20stop-color='%230064E0'%3e%3c/stop%3e%3c/linearGradient%3e%3clinearGradient%20id='lobe-icons-meta-1-_R_0_'%20x1='21.67%25'%20x2='97.068%25'%20y1='75.874%25'%20y2='23.985%25'%3e%3cstop%20offset='13.23%25'%20stop-color='%230064DF'%3e%3c/stop%3e%3cstop%20offset='99.88%25'%20stop-color='%230064E0'%3e%3c/stop%3e%3c/linearGradient%3e%3clinearGradient%20id='lobe-icons-meta-2-_R_0_'%20x1='38.263%25'%20x2='60.895%25'%20y1='89.127%25'%20y2='16.131%25'%3e%3cstop%20offset='1.47%25'%20stop-color='%230072EC'%3e%3c/stop%3e%3cstop%20offset='68.81%25'%20stop-color='%230064DF'%3e%3c/stop%3e%3c/linearGradient%3e%3clinearGradient%20id='lobe-icons-meta-3-_R_0_'%20x1='47.032%25'%20x2='52.15%25'%20y1='90.19%25'%20y2='15.745%25'%3e%3cstop%20offset='7.31%25'%20stop-color='%23007CF6'%3e%3c/stop%3e%3cstop%20offset='99.43%25'%20stop-color='%230072EC'%3e%3c/stop%3e%3c/linearGradient%3e%3clinearGradient%20id='lobe-icons-meta-4-_R_0_'%20x1='52.155%25'%20x2='47.591%25'%20y1='58.301%25'%20y2='37.004%25'%3e%3cstop%20offset='7.31%25'%20stop-color='%23007FF9'%3e%3c/stop%3e%3cstop%20offset='100%25'%20stop-color='%23007CF6'%3e%3c/stop%3e%3c/linearGradient%3e%3clinearGradient%20id='lobe-icons-meta-5-_R_0_'%20x1='37.689%25'%20x2='61.961%25'%20y1='12.502%25'%20y2='63.624%25'%3e%3cstop%20offset='7.31%25'%20stop-color='%23007FF9'%3e%3c/stop%3e%3cstop%20offset='100%25'%20stop-color='%230082FB'%3e%3c/stop%3e%3c/linearGradient%3e%3clinearGradient%20id='lobe-icons-meta-6-_R_0_'%20x1='34.808%25'%20x2='62.313%25'%20y1='68.859%25'%20y2='23.174%25'%3e%3cstop%20offset='27.99%25'%20stop-color='%23007FF8'%3e%3c/stop%3e%3cstop%20offset='91.41%25'%20stop-color='%230082FB'%3e%3c/stop%3e%3c/linearGradient%3e%3clinearGradient%20id='lobe-icons-meta-7-_R_0_'%20x1='43.762%25'%20x2='57.602%25'%20y1='6.235%25'%20y2='98.514%25'%3e%3cstop%20offset='0%25'%20stop-color='%230082FB'%3e%3c/stop%3e%3cstop%20offset='99.95%25'%20stop-color='%230081FA'%3e%3c/stop%3e%3c/linearGradient%3e%3clinearGradient%20id='lobe-icons-meta-8-_R_0_'%20x1='60.055%25'%20x2='39.88%25'%20y1='4.661%25'%20y2='69.077%25'%3e%3cstop%20offset='6.19%25'%20stop-color='%230081FA'%3e%3c/stop%3e%3cstop%20offset='100%25'%20stop-color='%230080F9'%3e%3c/stop%3e%3c/linearGradient%3e%3clinearGradient%20id='lobe-icons-meta-9-_R_0_'%20x1='30.282%25'%20x2='61.081%25'%20y1='59.32%25'%20y2='33.244%25'%3e%3cstop%20offset='0%25'%20stop-color='%23027AF3'%3e%3c/stop%3e%3cstop%20offset='100%25'%20stop-color='%230080F9'%3e%3c/stop%3e%3c/linearGradient%3e%3clinearGradient%20id='lobe-icons-meta-10-_R_0_'%20x1='20.433%25'%20x2='82.112%25'%20y1='50.001%25'%20y2='50.001%25'%3e%3cstop%20offset='0%25'%20stop-color='%230377EF'%3e%3c/stop%3e%3cstop%20offset='99.94%25'%20stop-color='%230279F1'%3e%3c/stop%3e%3c/linearGradient%3e%3clinearGradient%20id='lobe-icons-meta-11-_R_0_'%20x1='40.303%25'%20x2='72.394%25'%20y1='35.298%25'%20y2='57.811%25'%3e%3cstop%20offset='.19%25'%20stop-color='%230471E9'%3e%3c/stop%3e%3cstop%20offset='100%25'%20stop-color='%230377EF'%3e%3c/stop%3e%3c/linearGradient%3e%3clinearGradient%20id='lobe-icons-meta-12-_R_0_'%20x1='32.254%25'%20x2='68.003%25'%20y1='19.719%25'%20y2='84.908%25'%3e%3cstop%20offset='27.65%25'%20stop-color='%230867DF'%3e%3c/stop%3e%3cstop%20offset='100%25'%20stop-color='%230471E9'%3e%3c/stop%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", Ci = "data:image/svg+xml,%3csvg%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eDeepSeek%3c/title%3e%3cpath%20d='M23.748%204.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434%201.202-.422%201.84.027%201.436.633%202.58%201.838%203.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526%205.526%200%2001-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365%2011.365%200%2000-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055%203.055%200%2001-.465.137%209.597%209.597%200%2000-2.883-.102c-1.885.21-3.39%201.102-4.497%202.623C.082%208.606-.231%2010.684.152%2012.85c.403%202.284%201.569%204.175%203.36%205.653%201.858%201.533%203.997%202.284%206.438%202.14%201.482-.085%203.133-.284%204.994-1.86.47.234.962.327%201.78.397.63.059%201.236-.03%201.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926%201.096-1.296%202.746-2.642%203.392-7.003.05-.347.007-.565%200-.845-.004-.17.035-.237.23-.256a4.173%204.173%200%20001.545-.475c1.396-.763%201.96-2.015%202.093-3.517.02-.23-.004-.467-.247-.588zM11.581%2018c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696%204.696%200%20011.529-.039c2.132.312%203.946%201.265%205.468%202.774.868.86%201.525%201.887%202.202%202.891.72%201.066%201.494%202.082%202.48%202.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306%200%2001.415-.287.302.302%200%2001.2.288.306.306%200%2001-.31.307.303.303%200%2001-.304-.308zm3.11%201.596c-.2.081-.399.151-.59.16a1.245%201.245%200%2001-.798-.254c-.274-.23-.47-.358-.552-.758a1.73%201.73%200%2001.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559%200%2001-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136%201.146.016.352.144.618.408%201.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z'%20fill='%234D6BFE'%3e%3c/path%3e%3c/svg%3e", wi = "data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eZ.ai%3c/title%3e%3cpath%20d='M12.105%202L9.927%204.953H.653L2.83%202h9.276zM23.254%2019.048L21.078%2022h-9.242l2.174-2.952h9.244zM24%202L9.264%2022H0L14.736%202H24z'%3e%3c/path%3e%3c/svg%3e", Ti = "data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eKimi%3c/title%3e%3cpath%20d='M21.846%200a1.923%201.923%200%20110%203.846H20.15a.226.226%200%2001-.227-.226V1.923C19.923.861%2020.784%200%2021.846%200z'%3e%3c/path%3e%3cpath%20d='M11.065%2011.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164%200%2000-.117.051l-7.82%207.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103%200-.186.103-.186.23V19.77c0%20.128.083.23.186.23h2.69c.103%200%20.186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158%200%2001.205-.023l6.484%204.772a7.677%207.677%200%20003.453%201.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028%205.028%200%2001-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z'%3e%3c/path%3e%3c/svg%3e", Ei = "data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eCursor%3c/title%3e%3cpath%20d='M22.106%205.68L12.5.135a.998.998%200%2000-.998%200L1.893%205.68a.84.84%200%2000-.419.726v11.186c0%20.3.16.577.42.727l9.607%205.547a.999.999%200%2000.998%200l9.608-5.547a.84.84%200%2000.42-.727V6.407a.84.84%200%2000-.42-.726zm-.603%201.176L12.228%2022.92c-.063.108-.228.064-.228-.061V12.34a.59.59%200%2000-.295-.51l-9.11-5.26c-.107-.062-.063-.228.062-.228h18.55c.264%200%20.428.286.296.514z'%3e%3c/path%3e%3c/svg%3e", Di = "data:image/svg+xml,%3csvg%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eGemini%3c/title%3e%3cpath%20d='M20.616%2010.835a14.147%2014.147%200%2001-4.45-3.001%2014.111%2014.111%200%2001-3.678-6.452.503.503%200%2000-.975%200%2014.134%2014.134%200%2001-3.679%206.452%2014.155%2014.155%200%2001-4.45%203.001c-.65.28-1.318.505-2.002.678a.502.502%200%20000%20.975c.684.172%201.35.397%202.002.677a14.147%2014.147%200%20014.45%203.001%2014.112%2014.112%200%20013.679%206.453.502.502%200%2000.975%200c.172-.685.397-1.351.677-2.003a14.145%2014.145%200%20013.001-4.45%2014.113%2014.113%200%20016.453-3.678.503.503%200%20000-.975%2013.245%2013.245%200%2001-2.003-.678z'%20fill='%233186FF'%3e%3c/path%3e%3cpath%20d='M20.616%2010.835a14.147%2014.147%200%2001-4.45-3.001%2014.111%2014.111%200%2001-3.678-6.452.503.503%200%2000-.975%200%2014.134%2014.134%200%2001-3.679%206.452%2014.155%2014.155%200%2001-4.45%203.001c-.65.28-1.318.505-2.002.678a.502.502%200%20000%20.975c.684.172%201.35.397%202.002.677a14.147%2014.147%200%20014.45%203.001%2014.112%2014.112%200%20013.679%206.453.502.502%200%2000.975%200c.172-.685.397-1.351.677-2.003a14.145%2014.145%200%20013.001-4.45%2014.113%2014.113%200%20016.453-3.678.503.503%200%20000-.975%2013.245%2013.245%200%2001-2.003-.678z'%20fill='url(%23lobe-icons-gemini-0-_R_0_)'%3e%3c/path%3e%3cpath%20d='M20.616%2010.835a14.147%2014.147%200%2001-4.45-3.001%2014.111%2014.111%200%2001-3.678-6.452.503.503%200%2000-.975%200%2014.134%2014.134%200%2001-3.679%206.452%2014.155%2014.155%200%2001-4.45%203.001c-.65.28-1.318.505-2.002.678a.502.502%200%20000%20.975c.684.172%201.35.397%202.002.677a14.147%2014.147%200%20014.45%203.001%2014.112%2014.112%200%20013.679%206.453.502.502%200%2000.975%200c.172-.685.397-1.351.677-2.003a14.145%2014.145%200%20013.001-4.45%2014.113%2014.113%200%20016.453-3.678.503.503%200%20000-.975%2013.245%2013.245%200%2001-2.003-.678z'%20fill='url(%23lobe-icons-gemini-1-_R_0_)'%3e%3c/path%3e%3cpath%20d='M20.616%2010.835a14.147%2014.147%200%2001-4.45-3.001%2014.111%2014.111%200%2001-3.678-6.452.503.503%200%2000-.975%200%2014.134%2014.134%200%2001-3.679%206.452%2014.155%2014.155%200%2001-4.45%203.001c-.65.28-1.318.505-2.002.678a.502.502%200%20000%20.975c.684.172%201.35.397%202.002.677a14.147%2014.147%200%20014.45%203.001%2014.112%2014.112%200%20013.679%206.453.502.502%200%2000.975%200c.172-.685.397-1.351.677-2.003a14.145%2014.145%200%20013.001-4.45%2014.113%2014.113%200%20016.453-3.678.503.503%200%20000-.975%2013.245%2013.245%200%2001-2.003-.678z'%20fill='url(%23lobe-icons-gemini-2-_R_0_)'%3e%3c/path%3e%3cdefs%3e%3clinearGradient%20gradientUnits='userSpaceOnUse'%20id='lobe-icons-gemini-0-_R_0_'%20x1='7'%20x2='11'%20y1='15.5'%20y2='12'%3e%3cstop%20stop-color='%2308B962'%3e%3c/stop%3e%3cstop%20offset='1'%20stop-color='%2308B962'%20stop-opacity='0'%3e%3c/stop%3e%3c/linearGradient%3e%3clinearGradient%20gradientUnits='userSpaceOnUse'%20id='lobe-icons-gemini-1-_R_0_'%20x1='8'%20x2='11.5'%20y1='5.5'%20y2='11'%3e%3cstop%20stop-color='%23F94543'%3e%3c/stop%3e%3cstop%20offset='1'%20stop-color='%23F94543'%20stop-opacity='0'%3e%3c/stop%3e%3c/linearGradient%3e%3clinearGradient%20gradientUnits='userSpaceOnUse'%20id='lobe-icons-gemini-2-_R_0_'%20x1='3.5'%20x2='17.5'%20y1='13.5'%20y2='12'%3e%3cstop%20stop-color='%23FABC12'%3e%3c/stop%3e%3cstop%20offset='.46'%20stop-color='%23FABC12'%20stop-opacity='0'%3e%3c/stop%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", Oi = "data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eGrok%3c/title%3e%3cpath%20d='M9.27%2015.29l7.978-5.897c.391-.29.95-.177%201.137.272.98%202.369.542%205.215-1.41%207.169-1.951%201.954-4.667%202.382-7.149%201.406l-2.711%201.257c3.889%202.661%208.611%202.003%2011.562-.953%202.341-2.344%203.066-5.539%202.388-8.42l.006.007c-.983-4.232.242-5.924%202.75-9.383.06-.082.12-.164.179-.248l-3.301%203.305v-.01L9.267%2015.292M7.623%2016.723c-2.792-2.67-2.31-6.801.071-9.184%201.761-1.763%204.647-2.483%207.166-1.425l2.705-1.25a7.808%207.808%200%2000-1.829-1A8.975%208.975%200%20005.984%205.83c-2.533%202.536-3.33%206.436-1.962%209.764%201.022%202.487-.653%204.246-2.34%206.022-.599.63-1.199%201.259-1.682%201.925l7.62-6.815'%3e%3c/path%3e%3c/svg%3e", ki = "data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eOpenAI%3c/title%3e%3cpath%20d='M9.205%208.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357%201.356-.523%202.117-.523%202.854%200%204.662%202.212%204.662%204.566%200%20.167%200%20.357-.024.547l-4.71-2.759a.797.797%200%2000-.856%200l-5.97%203.473zm10.609%208.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473%201.95-1.118a.433.433%200%2001.476%200l4.543%202.617c1.309.76%202.189%202.378%202.189%203.948%200%201.808-1.07%203.473-2.76%204.163zM7.802%2012.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545%201.95-4.472%204.591-4.472%201%200%201.927.333%202.712.928L8.23%205.067c-.285.166-.428.404-.428.737v6.898zM12%2015.128l-2.795-1.57v-3.33L12%208.658l2.795%201.57v3.33L12%2015.128zm1.796%207.23c-1%200-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974%201.142c.167.095.238.238.238.428v5.233c0%202.545-1.974%204.472-4.614%204.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482%204.482%200%20014.21%206.327v5.423c0%20.333.143.571.428.738l5.947%203.449-1.95%201.118a.432.432%200%2001-.476%200zm-.262%203.9c-2.688%200-4.662-2.021-4.662-4.519%200-.19.024-.38.047-.57l4.686%202.71c.286.167.571.167.856%200l5.97-3.448v2.26c0%20.19-.07.333-.237.428l-4.543%202.616c-.619.357-1.356.523-2.117.523zm5.899%202.83a5.947%205.947%200%20005.827-4.756C22.287%2018.339%2024%2015.84%2024%2013.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498%200-3.401-2.759-5.947-5.946-5.947-.642%200-1.26.095-1.88.31A5.962%205.962%200%200010.205%200a5.947%205.947%200%2000-5.827%204.757C1.713%205.447%200%207.945%200%2010.49c0%201.666.713%203.283%201.998%204.448-.119.5-.19%201-.19%201.499%200%203.401%202.759%205.946%205.946%205.946.642%200%201.26-.095%201.88-.309a5.96%205.96%200%20004.162%201.713z'%3e%3c/path%3e%3c/svg%3e", Ai = "data:image/svg+xml,%3csvg%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eClaude%3c/title%3e%3cpath%20d='M4.709%2015.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0%2011.784l.055-.352.48-.321.686.06%201.52.103%202.278.158%201.652.097%202.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686%201.908%201.476%202.491%201.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97%202.97%200%2001-.104-.729L6.283.134%206.696%200l.996.134.42.364.62%201.414%201.002%202.229%201.555%203.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286%201.851-.559%202.903-.364%201.942h.212l.243-.242.985-1.306%201.652-2.064.73-.82.85-.904.547-.431h1.033l.76%201.129-.34%201.166-1.064%201.347-.881%201.142-1.264%201.7-.79%201.36.073.11.188-.02%202.856-.606%201.543-.28%201.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061%201.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093%201.068%202.006%201.81%202.509%202.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649%202.345%203.521.122%201.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674%207.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434%201.967-2.18%202.945-1.726%201.845-.414.164-.717-.37.067-.662.401-.589%202.388-3.036%201.44-1.882.93-1.086-.006-.158h-.055L4.132%2018.56l-1.13.146-.487-.456.061-.746.231-.243%201.908-1.312-.006.006z'%20fill='%23D97757'%20fill-rule='nonzero'%3e%3c/path%3e%3c/svg%3e", ji = /* @__PURE__ */ G("<svg width=16 height=16 viewBox=\"0 0 24 24\"fill=none stroke=currentColor stroke-width=1.7 stroke-linecap=round stroke-linejoin=round aria-hidden=true><path>"), Mi = /* @__PURE__ */ G("<div class=provider><input type=hidden name=provider><input type=hidden name=model><button id=model-trigger type=button class=trigger aria-haspopup=dialog aria-controls=model-menu><img alt width=17 height=17><span></span></button><div id=model-menu role=dialog aria-label=\"Select model\"><div class=sources role=group aria-label=Providers></div><div class=model-content><div class=search><input id=model-search role=combobox aria-label=\"Search models\"placeholder=\"Search models…\"autocomplete=off aria-controls=model-list></div><ul role=listbox id=model-list aria-label=Models><!><!>"), Ni = /* @__PURE__ */ G("<button type=button><img width=21 height=21 alt>"), Pi = /* @__PURE__ */ G("<li role=option><img width=17 height=17 alt><span>"), Fi = /* @__PURE__ */ G("<li class=hint>"), Ii = /* @__PURE__ */ G("<svg class=terrain aria-hidden=true viewBox=\"0 0 600 120\"><defs><linearGradient id=silver><stop stop-color=#777 stop-opacity=0></stop><stop offset=.24 stop-color=#666></stop><stop offset=.53 stop-color=#dedede></stop><stop offset=.76 stop-color=#777></stop><stop offset=1 stop-color=#888 stop-opacity=0>"), Li = /* @__PURE__ */ G("<svg><polyline fill=none stroke=url(#silver) stroke-width=.85></svg>", 2), Ri = /* @__PURE__ */ G("<svg><animate attributeName=points dur=14s repeatCount=indefinite></svg>", 2), zi = /* @__PURE__ */ G("<form class=setup><h1>What should we optimize?</h1><div class=composer><textarea name=objective aria-label=Objective required rows=3 placeholder=\"Describe what you want to improve…\"></textarea><div class=tools><div class=limit><button type=button aria-label=\"Fewer iterations\"></button><label><input aria-label=Iterations name=experiments type=number min=1 required><span></span></label><button type=button aria-label=\"More iterations\"></button></div><button class=primary title=\"Draft plan (Cmd or Ctrl + Enter)\"><!><!>"), Bi = /* @__PURE__ */ G("<div class=plot>"), Vi = /* @__PURE__ */ G("<svg viewBox=\"0 0 900 176\"role=img aria-label=\"Measured score by iteration\"><path d=\"M10 22H890 M10 88H890 M10 154H890\"stroke=currentColor stroke-dasharray=\"3 5\"></path><polyline fill=none stroke=var(--trace) stroke-width=2.5>"), Hi = /* @__PURE__ */ G("<span>Waiting for baseline"), Ui = /* @__PURE__ */ G("<svg><circle r=4 fill=var(--trace)><title> · <!></svg>", 2), Wi = /* @__PURE__ */ G("<section class=heading><div><small><!> <!></small><h1></h1></div><button class=primary>"), Gi = /* @__PURE__ */ G("<section class=card><div class=stats><div><small>Best · </small><strong></strong></div><div><small>Baseline</small><strong></strong></div><div><small>Gain</small><strong></strong></div><div><small>Elapsed</small><strong></strong></div></div><footer><span> · <!></span><span>"), Ki = /* @__PURE__ */ G("<nav><button>Archive"), qi = /* @__PURE__ */ G("<h2>Iterations <span> / <!>"), Ji = /* @__PURE__ */ G("<p>"), Yi = /* @__PURE__ */ G("<button>"), Xi = /* @__PURE__ */ G("<p>No completed iterations yet."), Zi = /* @__PURE__ */ G("<button class=row><span>#</span><b></b><span></span><em>"), Qi = /* @__PURE__ */ G("<section class=review><h3></h3><dl><dt>Model</dt><dd> · <!></dd><dt>Goal</dt><dd> <!><!></dd><dt>Budget</dt><dd> · <!></dd><dt>Sampling</dt><dd> · <!></dd><dt>Metric</dt><dd><code></code></dd><dt>Checks</dt><dd></dd><dt>Protected</dt><dd></dd></dl><details><summary>Full plan</summary><pre>"), $i = /* @__PURE__ */ G("<dt>Setup"), ea = /* @__PURE__ */ G("<dd><code>"), ta = /* @__PURE__ */ G("<code>"), na = /* @__PURE__ */ G("<dialog><header><h2></h2><button>Close</button></header><!><footer><!><!>"), ra = /* @__PURE__ */ G("<pre>"), ia = /* @__PURE__ */ G("<p role=alert>"), aa = /* @__PURE__ */ G("<button>Revise"), oa = /* @__PURE__ */ G("<button class=primary>"), sa = /* @__PURE__ */ G("<button class=primary>Apply changes"), ca = /* @__PURE__ */ G("<header class=mast><b><svg width=23 height=23 viewBox=\"0 0 24 24\"fill=currentColor aria-hidden=true><path d=\"M22 2H10a10 10 0 0 0 0 20h12l-4-4h-8a6 6 0 0 1 0-12h8zM9 9h2v6H9zm4 0h2v4h-2zm4 0h2v6h-2z\"></path></svg>Caliper</b><div class=context><span></span><div>"), la = /* @__PURE__ */ G("<p>Connecting…"), ua = {
	run: "Start run",
	stop: "Stop",
	resume: "Resume",
	diff: "Review changes",
	plan: "Review plan"
}, da = (e) => e == null ? "—" : e.toLocaleString("en-US", { maximumSignificantDigits: 6 }), [Y, fa] = B(), [X, pa] = B(""), [ma, ha] = B(""), [ga, _a] = B(""), [Z, va] = B(), Q = () => Y().run, $ = () => Y().plan, ya = Er(() => Y()?.records.toReversed() ?? []);
async function ba(e) {
	let t = await fetch(e ? "/api/command" : "/api/state", e ? {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(e)
	} : {}), n = await t.json();
	if (!t.ok) throw Error(n.error || t.statusText);
	return n;
}
async function xa() {
	try {
		let e = await ba();
		fa(e);
		let t = e.plan?.agents.experiment.provider;
		["claude", "antigravity"].includes(t) && !Da()[t] && Ma({ id: t }), _a("");
	} catch (e) {
		_a("Dashboard disconnected · " + e.message);
	}
}
async function Sa(e, ...t) {
	pa(e), ha("");
	try {
		let n = await ba(t), [r] = t;
		[
			"plan",
			"init",
			"revise"
		].includes(r) ? va({
			title: "Evaluation plan",
			plan: n.plan,
			digest: n.digest
		}) : [
			"run",
			"resume",
			"stop",
			"archive",
			"approve"
		].includes(r) ? va() : va({
			title: e,
			text: r === "diff" ? n.patch || "No changes" : typeof n == "string" ? n || "No changes" : JSON.stringify(n, null, 2),
			apply: r === "diff" && n.patch && n.revision
		});
	} catch (e) {
		ha(e.message);
	} finally {
		await xa(), pa("");
	}
}
var Ca = {
	search: "M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6",
	folder: "M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",
	check: "m5 12 4 4 10-10",
	down: "m6 9 6 6 6-6",
	forward: "M4 12h16m-7-7 7 7-7 7",
	tune: "M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
	minus: "M5 12h14",
	plus: "M5 12h14M12 5v14"
};
function wa(e) {
	var t = ji(), n = t.firstChild;
	return U(() => Ca[e.name], (e) => {
		K(n, "d", e);
	}), t;
}
var Ta = [
	{
		id: "codex",
		name: "Codex",
		image: ki
	},
	{
		id: "claude",
		name: "Claude",
		image: Ai
	},
	{
		id: "grok",
		name: "Grok",
		image: Oi
	},
	{
		id: "antigravity",
		name: "Antigravity",
		image: xi
	}
], Ea = {
	gpt: ki,
	claude: Ai,
	gemini: Di,
	grok: Oi,
	composer: Ei,
	kimi: Ti,
	glm: wi,
	deepseek: Ci,
	muse: Si
}, [Da, Oa] = B({}), ka = /* @__PURE__ */ new Set();
function Aa(e, t) {
	return e ? t ? t.replace(/^(opus|sonnet|haiku|fable)\b/i, "Claude $1") : /^(opus|sonnet|haiku|fable)$/.test(e) ? "Claude " + e.charAt(0).toUpperCase() + e.slice(1) : e.replace(/-\d{8}$/, "").replace(/^(claude-[a-z]+-\d+)-(\d+)/i, "$1.$2").replace(/^glm-(\d+)p(\d+)/, "glm-$1.$2").replace(/^deepseek-v(\d)(\d)/, "deepseek-V$1.$2").replace(/[-_]+/g, " ").replace(/\b[a-z]/g, (e) => e.toUpperCase()).replace(/^Gpt /, "GPT-").replace(/^Glm /, "GLM-").replace(/^Deepseek /, "DeepSeek ") : "Default model";
}
function ja(e) {
	return Aa(e.model, Da()[e.provider]?.find((t) => t.id === e.model)?.name);
}
async function Ma(e) {
	let t = e.id;
	if (!(Da()[t]?.length || ka.has(t))) {
		ka.add(t);
		try {
			let e = await fetch("/api/models/" + t), n = e.ok ? await e.json() : [];
			Oa((e) => ({
				...e,
				[t]: n.map((e) => typeof e == "string" ? { id: e } : e)
			}));
		} catch {
			Oa((e) => ({
				...e,
				[t]: []
			}));
		} finally {
			ka.delete(t);
		}
	}
}
var Na = (e) => e.toLowerCase().replace(/[^a-z0-9]/g, "");
function Pa() {
	let [e, t] = B({
		provider: "codex",
		model: ""
	}), [n, r] = B("codex"), [i, a] = B(""), [o, s] = B(!1), [c, l] = B(0), u = () => Ta.find((t) => t.id === e().provider), d = Er(() => {
		let e = Na(i()), t = Ta.filter((e) => e.id === n()).flatMap((t) => [{ id: "" }, ...Da()[t.id] ?? []].map(({ id: e, name: n }) => ({
			id: e,
			name: Aa(e, n),
			image: Ea[e.split("-").at(0)] ?? t.image
		})).filter((t) => Na(t.name).includes(e) || Na(t.id).includes(e))), r = i().trim();
		return r && /^[\w][\w.:/@+\[\]-]*$/.test(r) && !t.some((t) => t.id === r || Na(t.name) === e) && t.push({
			id: r,
			name: "Use “" + r + "”",
			image: Ta.find((e) => e.id === n()).image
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
		r(t.id), a(""), l(0), Ma(t), dr(() => {
			g(), h().focus({ preventScroll: !0 }), document.getElementById("model-list").scrollTop = 0, t.id === e().provider && (l(Math.max(0, d().findIndex((t) => t.id === e().model))), dr(v));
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
		n == null || t < 0 || i() && ["Home", "End"].includes(e.key) || (e.preventDefault(), l(n), dr(v));
	};
	dr(() => {
		Ma(u());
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
	var S = Mi(), C = S.firstChild, w = C.nextSibling, T = w.nextSibling, ee = T.firstChild, E = ee.nextSibling, te = T.nextSibling, ne = te.firstChild, D = ne.nextSibling.firstChild, re = D.firstChild, ie = D.nextSibling, ae = ie.firstChild, oe = ae.nextSibling;
	return T._$$click = () => {
		o() ? _(!0) : (s(!0), y(u()));
	}, J(E, (() => {
		var t = W(() => !!e().model);
		return () => t() ? ja(e()) : u().name + " default";
	})()), J(T, V(wa, { name: "down" }), null), te._$$keydown = (e) => {
		e.key === "Escape" && _(!0);
	}, J(ne, V(Ar, {
		each: Ta,
		children: (e) => (() => {
			var t = Ni(), r = t.firstChild;
			return t._$$click = () => y(e), U(() => ({
				e: e.name,
				t: e.name,
				a: n() === e.id,
				o: oi([
					"data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eOpenAI%3c/title%3e%3cpath%20d='M9.205%208.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357%201.356-.523%202.117-.523%202.854%200%204.662%202.212%204.662%204.566%200%20.167%200%20.357-.024.547l-4.71-2.759a.797.797%200%2000-.856%200l-5.97%203.473zm10.609%208.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473%201.95-1.118a.433.433%200%2001.476%200l4.543%202.617c1.309.76%202.189%202.378%202.189%203.948%200%201.808-1.07%203.473-2.76%204.163zM7.802%2012.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545%201.95-4.472%204.591-4.472%201%200%201.927.333%202.712.928L8.23%205.067c-.285.166-.428.404-.428.737v6.898zM12%2015.128l-2.795-1.57v-3.33L12%208.658l2.795%201.57v3.33L12%2015.128zm1.796%207.23c-1%200-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974%201.142c.167.095.238.238.238.428v5.233c0%202.545-1.974%204.472-4.614%204.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482%204.482%200%20014.21%206.327v5.423c0%20.333.143.571.428.738l5.947%203.449-1.95%201.118a.432.432%200%2001-.476%200zm-.262%203.9c-2.688%200-4.662-2.021-4.662-4.519%200-.19.024-.38.047-.57l4.686%202.71c.286.167.571.167.856%200l5.97-3.448v2.26c0%20.19-.07.333-.237.428l-4.543%202.616c-.619.357-1.356.523-2.117.523zm5.899%202.83a5.947%205.947%200%20005.827-4.756C22.287%2018.339%2024%2015.84%2024%2013.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498%200-3.401-2.759-5.947-5.946-5.947-.642%200-1.26.095-1.88.31A5.962%205.962%200%200010.205%200a5.947%205.947%200%2000-5.827%204.757C1.713%205.447%200%207.945%200%2010.49c0%201.666.713%203.283%201.998%204.448-.119.5-.19%201-.19%201.499%200%203.401%202.759%205.946%205.946%205.946.642%200%201.26-.095%201.88-.309a5.96%205.96%200%20004.162%201.713z'%3e%3c/path%3e%3c/svg%3e",
					"data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eGrok%3c/title%3e%3cpath%20d='M9.27%2015.29l7.978-5.897c.391-.29.95-.177%201.137.272.98%202.369.542%205.215-1.41%207.169-1.951%201.954-4.667%202.382-7.149%201.406l-2.711%201.257c3.889%202.661%208.611%202.003%2011.562-.953%202.341-2.344%203.066-5.539%202.388-8.42l.006.007c-.983-4.232.242-5.924%202.75-9.383.06-.082.12-.164.179-.248l-3.301%203.305v-.01L9.267%2015.292M7.623%2016.723c-2.792-2.67-2.31-6.801.071-9.184%201.761-1.763%204.647-2.483%207.166-1.425l2.705-1.25a7.808%207.808%200%2000-1.829-1A8.975%208.975%200%20005.984%205.83c-2.533%202.536-3.33%206.436-1.962%209.764%201.022%202.487-.653%204.246-2.34%206.022-.599.63-1.199%201.259-1.682%201.925l7.62-6.815'%3e%3c/path%3e%3c/svg%3e",
					"data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eCursor%3c/title%3e%3cpath%20d='M22.106%205.68L12.5.135a.998.998%200%2000-.998%200L1.893%205.68a.84.84%200%2000-.419.726v11.186c0%20.3.16.577.42.727l9.607%205.547a.999.999%200%2000.998%200l9.608-5.547a.84.84%200%2000.42-.727V6.407a.84.84%200%2000-.42-.726zm-.603%201.176L12.228%2022.92c-.063.108-.228.064-.228-.061V12.34a.59.59%200%2000-.295-.51l-9.11-5.26c-.107-.062-.063-.228.062-.228h18.55c.264%200%20.428.286.296.514z'%3e%3c/path%3e%3c/svg%3e",
					"data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eKimi%3c/title%3e%3cpath%20d='M21.846%200a1.923%201.923%200%20110%203.846H20.15a.226.226%200%2001-.227-.226V1.923C19.923.861%2020.784%200%2021.846%200z'%3e%3c/path%3e%3cpath%20d='M11.065%2011.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164%200%2000-.117.051l-7.82%207.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103%200-.186.103-.186.23V19.77c0%20.128.083.23.186.23h2.69c.103%200%20.186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158%200%2001.205-.023l6.484%204.772a7.677%207.677%200%20003.453%201.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028%205.028%200%2001-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z'%3e%3c/path%3e%3c/svg%3e",
					"data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eZ.ai%3c/title%3e%3cpath%20d='M12.105%202L9.927%204.953H.653L2.83%202h9.276zM23.254%2019.048L21.078%2022h-9.242l2.174-2.952h9.244zM24%202L9.264%2022H0L14.736%202H24z'%3e%3c/path%3e%3c/svg%3e"
				].includes(e.image) ? "mono" : ""),
				i: e.image
			}), ({ e, t: n, a: i, o: a, i: o }, s) => {
				e !== s?.e && K(t, "title", e), n !== s?.t && K(t, "aria-label", n), i !== s?.a && K(t, "aria-pressed", i), ai(r, a, s?.o), o !== s?.i && K(r, "src", o);
			}), t;
		})()
	})), J(D, V(wa, { name: "search" }), re), re._$$keydown = x, re._$$input = (e) => {
		a(e.currentTarget.value), l(0), document.getElementById("model-list").scrollTop = 0;
	}, J(ie, V(Ar, {
		get each() {
			return d();
		},
		children: (t, r) => (() => {
			var i = Pi(), a = i.firstChild, o = a.nextSibling;
			return i._$$click = () => b(t), i._$$mousedown = (e) => e.preventDefault(), i._$$mousemove = () => l(r()), J(o, () => t.name), J(i, (() => {
				var r = W(() => e().provider === n() && t.id === e().model);
				return () => r() ? V(wa, { name: "check" }) : void 0;
			})(), null), U(() => ({
				e: "model-row-" + r(),
				t: e().provider === n() && t.id === e().model,
				a: oi(f() === r() ? "active" : ""),
				o: t.id || t.name,
				i: oi([
					"data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eOpenAI%3c/title%3e%3cpath%20d='M9.205%208.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357%201.356-.523%202.117-.523%202.854%200%204.662%202.212%204.662%204.566%200%20.167%200%20.357-.024.547l-4.71-2.759a.797.797%200%2000-.856%200l-5.97%203.473zm10.609%208.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473%201.95-1.118a.433.433%200%2001.476%200l4.543%202.617c1.309.76%202.189%202.378%202.189%203.948%200%201.808-1.07%203.473-2.76%204.163zM7.802%2012.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545%201.95-4.472%204.591-4.472%201%200%201.927.333%202.712.928L8.23%205.067c-.285.166-.428.404-.428.737v6.898zM12%2015.128l-2.795-1.57v-3.33L12%208.658l2.795%201.57v3.33L12%2015.128zm1.796%207.23c-1%200-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974%201.142c.167.095.238.238.238.428v5.233c0%202.545-1.974%204.472-4.614%204.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482%204.482%200%20014.21%206.327v5.423c0%20.333.143.571.428.738l5.947%203.449-1.95%201.118a.432.432%200%2001-.476%200zm-.262%203.9c-2.688%200-4.662-2.021-4.662-4.519%200-.19.024-.38.047-.57l4.686%202.71c.286.167.571.167.856%200l5.97-3.448v2.26c0%20.19-.07.333-.237.428l-4.543%202.616c-.619.357-1.356.523-2.117.523zm5.899%202.83a5.947%205.947%200%20005.827-4.756C22.287%2018.339%2024%2015.84%2024%2013.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498%200-3.401-2.759-5.947-5.946-5.947-.642%200-1.26.095-1.88.31A5.962%205.962%200%200010.205%200a5.947%205.947%200%2000-5.827%204.757C1.713%205.447%200%207.945%200%2010.49c0%201.666.713%203.283%201.998%204.448-.119.5-.19%201-.19%201.499%200%203.401%202.759%205.946%205.946%205.946.642%200%201.26-.095%201.88-.309a5.96%205.96%200%20004.162%201.713z'%3e%3c/path%3e%3c/svg%3e",
					"data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eGrok%3c/title%3e%3cpath%20d='M9.27%2015.29l7.978-5.897c.391-.29.95-.177%201.137.272.98%202.369.542%205.215-1.41%207.169-1.951%201.954-4.667%202.382-7.149%201.406l-2.711%201.257c3.889%202.661%208.611%202.003%2011.562-.953%202.341-2.344%203.066-5.539%202.388-8.42l.006.007c-.983-4.232.242-5.924%202.75-9.383.06-.082.12-.164.179-.248l-3.301%203.305v-.01L9.267%2015.292M7.623%2016.723c-2.792-2.67-2.31-6.801.071-9.184%201.761-1.763%204.647-2.483%207.166-1.425l2.705-1.25a7.808%207.808%200%2000-1.829-1A8.975%208.975%200%20005.984%205.83c-2.533%202.536-3.33%206.436-1.962%209.764%201.022%202.487-.653%204.246-2.34%206.022-.599.63-1.199%201.259-1.682%201.925l7.62-6.815'%3e%3c/path%3e%3c/svg%3e",
					"data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eCursor%3c/title%3e%3cpath%20d='M22.106%205.68L12.5.135a.998.998%200%2000-.998%200L1.893%205.68a.84.84%200%2000-.419.726v11.186c0%20.3.16.577.42.727l9.607%205.547a.999.999%200%2000.998%200l9.608-5.547a.84.84%200%2000.42-.727V6.407a.84.84%200%2000-.42-.726zm-.603%201.176L12.228%2022.92c-.063.108-.228.064-.228-.061V12.34a.59.59%200%2000-.295-.51l-9.11-5.26c-.107-.062-.063-.228.062-.228h18.55c.264%200%20.428.286.296.514z'%3e%3c/path%3e%3c/svg%3e",
					"data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eKimi%3c/title%3e%3cpath%20d='M21.846%200a1.923%201.923%200%20110%203.846H20.15a.226.226%200%2001-.227-.226V1.923C19.923.861%2020.784%200%2021.846%200z'%3e%3c/path%3e%3cpath%20d='M11.065%2011.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164%200%2000-.117.051l-7.82%207.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103%200-.186.103-.186.23V19.77c0%20.128.083.23.186.23h2.69c.103%200%20.186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158%200%2001.205-.023l6.484%204.772a7.677%207.677%200%20003.453%201.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028%205.028%200%2001-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z'%3e%3c/path%3e%3c/svg%3e",
					"data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eZ.ai%3c/title%3e%3cpath%20d='M12.105%202L9.927%204.953H.653L2.83%202h9.276zM23.254%2019.048L21.078%2022h-9.242l2.174-2.952h9.244zM24%202L9.264%2022H0L14.736%202H24z'%3e%3c/path%3e%3c/svg%3e"
				].includes(t.image) ? "mono" : ""),
				n: t.image
			}), ({ e, t, a: n, o: r, i: o, n: s }, c) => {
				e !== c?.e && K(i, "id", e), t !== c?.t && K(i, "aria-selected", t), ai(i, n, c?.a), r !== c?.o && K(i, "title", r), ai(a, o, c?.i), s !== c?.n && K(a, "src", s);
			}), i;
		})()
	}), ae), J(ie, (() => {
		var e = W(() => !(Da()[n()] && Da()[n()].length && d().length));
		return () => e() ? (() => {
			var e = Fi();
			return J(e, (() => {
				var e = W(() => !Da()[n()]);
				return () => e() ? "Loading models…" : Da()[n()].length ? "No matching models" : "No catalog available. Enter a model ID above.";
			})()), e;
		})() : void 0;
	})(), oe), U(() => ({
		e: e().provider,
		t: e().model,
		a: o(),
		o: "Model, " + u().name + ", " + ja(e()),
		i: u().name + " · " + ja(e()),
		n: oi([
			"data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eOpenAI%3c/title%3e%3cpath%20d='M9.205%208.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357%201.356-.523%202.117-.523%202.854%200%204.662%202.212%204.662%204.566%200%20.167%200%20.357-.024.547l-4.71-2.759a.797.797%200%2000-.856%200l-5.97%203.473zm10.609%208.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473%201.95-1.118a.433.433%200%2001.476%200l4.543%202.617c1.309.76%202.189%202.378%202.189%203.948%200%201.808-1.07%203.473-2.76%204.163zM7.802%2012.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545%201.95-4.472%204.591-4.472%201%200%201.927.333%202.712.928L8.23%205.067c-.285.166-.428.404-.428.737v6.898zM12%2015.128l-2.795-1.57v-3.33L12%208.658l2.795%201.57v3.33L12%2015.128zm1.796%207.23c-1%200-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974%201.142c.167.095.238.238.238.428v5.233c0%202.545-1.974%204.472-4.614%204.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482%204.482%200%20014.21%206.327v5.423c0%20.333.143.571.428.738l5.947%203.449-1.95%201.118a.432.432%200%2001-.476%200zm-.262%203.9c-2.688%200-4.662-2.021-4.662-4.519%200-.19.024-.38.047-.57l4.686%202.71c.286.167.571.167.856%200l5.97-3.448v2.26c0%20.19-.07.333-.237.428l-4.543%202.616c-.619.357-1.356.523-2.117.523zm5.899%202.83a5.947%205.947%200%20005.827-4.756C22.287%2018.339%2024%2015.84%2024%2013.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498%200-3.401-2.759-5.947-5.946-5.947-.642%200-1.26.095-1.88.31A5.962%205.962%200%200010.205%200a5.947%205.947%200%2000-5.827%204.757C1.713%205.447%200%207.945%200%2010.49c0%201.666.713%203.283%201.998%204.448-.119.5-.19%201-.19%201.499%200%203.401%202.759%205.946%205.946%205.946.642%200%201.26-.095%201.88-.309a5.96%205.96%200%20004.162%201.713z'%3e%3c/path%3e%3c/svg%3e",
			"data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eGrok%3c/title%3e%3cpath%20d='M9.27%2015.29l7.978-5.897c.391-.29.95-.177%201.137.272.98%202.369.542%205.215-1.41%207.169-1.951%201.954-4.667%202.382-7.149%201.406l-2.711%201.257c3.889%202.661%208.611%202.003%2011.562-.953%202.341-2.344%203.066-5.539%202.388-8.42l.006.007c-.983-4.232.242-5.924%202.75-9.383.06-.082.12-.164.179-.248l-3.301%203.305v-.01L9.267%2015.292M7.623%2016.723c-2.792-2.67-2.31-6.801.071-9.184%201.761-1.763%204.647-2.483%207.166-1.425l2.705-1.25a7.808%207.808%200%2000-1.829-1A8.975%208.975%200%20005.984%205.83c-2.533%202.536-3.33%206.436-1.962%209.764%201.022%202.487-.653%204.246-2.34%206.022-.599.63-1.199%201.259-1.682%201.925l7.62-6.815'%3e%3c/path%3e%3c/svg%3e",
			"data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eCursor%3c/title%3e%3cpath%20d='M22.106%205.68L12.5.135a.998.998%200%2000-.998%200L1.893%205.68a.84.84%200%2000-.419.726v11.186c0%20.3.16.577.42.727l9.607%205.547a.999.999%200%2000.998%200l9.608-5.547a.84.84%200%2000.42-.727V6.407a.84.84%200%2000-.42-.726zm-.603%201.176L12.228%2022.92c-.063.108-.228.064-.228-.061V12.34a.59.59%200%2000-.295-.51l-9.11-5.26c-.107-.062-.063-.228.062-.228h18.55c.264%200%20.428.286.296.514z'%3e%3c/path%3e%3c/svg%3e",
			"data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eKimi%3c/title%3e%3cpath%20d='M21.846%200a1.923%201.923%200%20110%203.846H20.15a.226.226%200%2001-.227-.226V1.923C19.923.861%2020.784%200%2021.846%200z'%3e%3c/path%3e%3cpath%20d='M11.065%2011.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164%200%2000-.117.051l-7.82%207.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103%200-.186.103-.186.23V19.77c0%20.128.083.23.186.23h2.69c.103%200%20.186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158%200%2001.205-.023l6.484%204.772a7.677%207.677%200%20003.453%201.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028%205.028%200%2001-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z'%3e%3c/path%3e%3c/svg%3e",
			"data:image/svg+xml,%3csvg%20fill='currentColor'%20fill-rule='evenodd'%20height='1em'%20style='flex:none;line-height:1'%20viewBox='0%200%2024%2024'%20width='1em'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eZ.ai%3c/title%3e%3cpath%20d='M12.105%202L9.927%204.953H.653L2.83%202h9.276zM23.254%2019.048L21.078%2022h-9.242l2.174-2.952h9.244zM24%202L9.264%2022H0L14.736%202H24z'%3e%3c/path%3e%3c/svg%3e"
		].includes(u().image) ? "mono" : ""),
		s: u().image,
		h: !o(),
		r: o(),
		d: f() >= 0 ? "model-row-" + f() : void 0,
		l: i(),
		u: Mr()
	}), ({ e, t, a: n, o: r, i, n: a, s: o, h: s, r: c, d: l, l: u, u: d }, f) => {
		e === f?.e && d || (C.value = e ?? ""), t === f?.t && d || (w.value = t ?? ""), n !== f?.a && K(T, "aria-expanded", n), r !== f?.o && K(T, "aria-label", r), i !== f?.i && K(T, "title", i), ai(ee, a, f?.n), o !== f?.s && K(ee, "src", o), s !== f?.h && K(te, "hidden", s), c !== f?.r && K(re, "aria-expanded", c), l !== f?.d && K(re, "aria-activedescendant", l), u === f?.l && d || (re.value = u ?? "");
	}), S;
}
function Fa(e, t) {
	let n = (e, t, n) => Math.exp(-(((e - t) / n) ** 2)), r = t - e * 3.2, i = t == null ? 0 : Math.sin(r), a = t == null ? 0 : Math.cos(r);
	return Array.from({ length: 151 }, (t, r) => {
		let o = r * 4, s = (29 + 8 * i) * n(o, 149 + e * 115 + 13 * a, 54) + (82 + 7 * a) * n(o, 325 - e * 92 + 23 * i, 62 + e * 8) + (35 - 9 * i) * n(o, 437 - e * 48 - 15 * a, 50);
		return o + "," + (95 + e * 18 - (1 - e ** 1.5) * s).toFixed(2);
	}).join(" ");
}
function Ia() {
	let e = matchMedia("(prefers-reduced-motion: reduce)"), [t, n] = B(!e.matches);
	dr(() => {
		let t = () => n(!e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	});
	let r = Array.from({ length: 28 }, (e, t) => t / 27);
	var i = Ii();
	return J(i, V(Ar, {
		each: r,
		children: (e, n) => (() => {
			var r = Li();
			return J(r, (() => {
				var n = W(() => !!(t() && e < 1));
				return () => n() ? (() => {
					var t = Ri();
					return U(() => Array.from({ length: 25 }, (t, n) => Fa(e, n * Math.PI / 12)).join(";"), (e) => {
						K(t, "values", e);
					}), t;
				})() : void 0;
			})()), U(() => ({
				e: Fa(e),
				t: .88 - n() * .028
			}), ({ e, t }, n) => {
				e !== n?.e && K(r, "points", e), t !== n?.t && K(r, "opacity", t);
			}), r;
		})()
	}), null), i;
}
function La() {
	let [e, t] = B("20"), n = (e) => t((t) => String(Math.max(1, Number(t) + e)));
	var r = zi(), i = r.firstChild, a = i.nextSibling.firstChild, o = a.nextSibling, s = o.firstChild, c = s.firstChild, l = c.nextSibling, u = l.firstChild, d = u.nextSibling, f = l.nextSibling, p = s.nextSibling, m = p.firstChild, h = m.nextSibling;
	return r.addEventListener("submit", (e) => {
		e.preventDefault();
		let t = new FormData(e.currentTarget), n = [
			"--provider",
			t.get("provider"),
			"--experiments",
			t.get("experiments")
		], r = t.get("model").trim();
		r && n.push("--model", r), Sa("Drafting plan", "init", ...n, "--", t.get("objective"));
	}), J(r, V(Ia, {}), i), a._$$keydown = (e) => {
		e.key === "Enter" && (e.metaKey || e.ctrlKey) && !e.isComposing && !X() && (e.preventDefault(), e.currentTarget.form.requestSubmit());
	}, J(o, V(Pa, {}), s), c._$$click = () => n(-1), J(c, V(wa, { name: "minus" })), u._$$input = (e) => t(e.currentTarget.value), J(d, () => e() === "1" ? "Iteration" : "Iterations"), f._$$click = () => n(1), J(f, V(wa, { name: "plus" })), J(p, () => X() || "Draft plan", m), J(p, V(wa, { name: "forward" }), h), U(() => ({
		e: Number(e()) <= 1,
		t: e(),
		a: !!X(),
		o: Mr()
	}), ({ e, t, a: n, o: r }, i) => {
		e !== i?.e && K(c, "disabled", e), t === i?.t && r || (u.value = t ?? ""), n !== i?.a && K(p, "disabled", n);
	}), r;
}
function Ra() {
	let e = Er(() => {
		let e = [Q().initial?.mean, ...Y().records.map((e) => e.reading?.mean)], t = e.filter(Number.isFinite), n = Math.min(...t), r = Math.max(...t);
		return e.flatMap((t, i) => t == null ? [] : [{
			index: i,
			value: t,
			x: 10 + i * 880 / Math.max(1, e.length - 1),
			y: r === n ? 88 : 154 - 132 * (t - n) / (r - n)
		}]);
	});
	var t = Bi();
	return J(t, (() => {
		var t = W(() => !!e().length);
		return () => t() ? (() => {
			var t = Vi(), n = t.firstChild.nextSibling;
			return J(t, V(Ar, {
				get each() {
					return e();
				},
				children: (e) => (() => {
					var t = Ui(), n = t.firstChild, r = n.firstChild, i = r.nextSibling;
					return J(n, (() => {
						var t = W(() => !!e.index);
						return () => t() ? "#" + e.index : "Baseline";
					})(), r), J(n, () => da(e.value), i), U(() => ({
						e: e.x,
						t: e.y
					}), ({ e, t: n }, r) => {
						e !== r?.e && K(t, "cx", e), n !== r?.t && K(t, "cy", n);
					}), t;
				})()
			}), null), U(() => e().map((e) => e.x + "," + e.y).join(" "), (e) => {
				K(n, "points", e);
			}), t;
		})() : Hi();
	})()), t;
}
function za() {
	let e = () => Y().action;
	return [
		(() => {
			var t = Wi(), n = t.firstChild, r = n.firstChild, i = r.firstChild, a = i.nextSibling, o = a.nextSibling, s = r.nextSibling, c = n.nextSibling;
			return J(r, (() => {
				var e = W(() => !!$().agents.experiment.model);
				return () => e() ? ja($().agents.experiment) + " · " : $().agents.experiment.model;
			})(), i), J(r, () => Q().status || "Draft", a), J(r, (() => {
				var e = W(() => !!Q().phase);
				return () => e() ? " · " + Q().phase : Q().phase;
			})(), o), J(s, () => $().objective), c._$$click = () => Sa(ua[e()], e()), J(c, () => X() || ua[e()]), U(() => !!X(), (e) => {
				K(c, "disabled", e);
			}), t;
		})(),
		W(() => W(() => !!Q().message)() ? (() => {
			var e = Ji();
			return J(e, () => Q().message), e;
		})() : void 0),
		(() => {
			var e = Gi(), t = e.firstChild, n = t.firstChild, r = n.firstChild, i = r.nextSibling, a = n.nextSibling, o = a.firstChild.nextSibling, s = a.nextSibling, c = s.firstChild.nextSibling, l = s.nextSibling.firstChild.nextSibling, u = t.nextSibling, d = u.firstChild, f = d.firstChild, p = f.nextSibling, m = d.nextSibling;
			return J(r, () => $().method.unit, null), J(i, () => da(Q().score?.mean)), J(o, () => da(Q().initial?.mean)), J(c, () => Y().gain), J(l, () => Y().elapsed), J(e, V(Ra, {}), u), J(d, () => $().method.direction, f), J(d, () => $().method.unit, p), J(m, (() => {
				var e = W(() => $().method.target != null);
				return () => e() && "Target " + da($().method.target);
			})()), e;
		})(),
		(() => {
			var e = Ki(), t = e.firstChild;
			return J(e, V(Ar, {
				each: [
					"Plan",
					"Journal",
					"Scratchpad",
					"Diff"
				],
				children: (e) => (() => {
					var t = Yi();
					return t._$$click = () => Sa(e, e.toLowerCase()), J(t, e), U(() => !!X(), (e) => {
						K(t, "disabled", e);
					}), t;
				})()
			}), t), t._$$click = () => {
				confirm("Archive this objective and keep its history?") && Sa("Archive", "archive");
			}, U(() => !!X() || Q().status === "running", (e) => {
				K(t, "disabled", e);
			}), e;
		})(),
		(() => {
			var e = qi(), t = e.firstChild.nextSibling, n = t.firstChild, r = n.nextSibling;
			return J(t, () => Q().count, n), J(t, () => $().budget.experiments, r), e;
		})(),
		W(() => W(() => !!Q().pending)() ? (() => {
			var e = Ji();
			return J(e, () => Q().pending.idea.hypothesis), e;
		})() : void 0),
		V(Ar, {
			get each() {
				return ya();
			},
			keyed: (e) => e.id,
			get fallback() {
				return Xi();
			},
			children: (e) => (() => {
				var t = Zi(), n = t.firstChild, r = n.nextSibling, i = r.nextSibling, a = i.nextSibling;
				return t._$$click = () => Sa("Iteration " + e().id, "experiment", "show", String(e().id)), J(n, () => e().id, null), J(r, () => e().hypothesis), J(i, () => e().outcome), J(a, () => da(e().reading?.mean)), U(() => ({
					e: !!X(),
					t: oi(e().outcome)
				}), ({ e, t: n }, r) => {
					e !== r?.e && K(t, "disabled", e), ai(i, n, r?.t);
				}), t;
			})()
		})
	];
}
var Ba = (e, t) => da(e) + " " + t + (e === 1 ? "" : "s");
function Va(e) {
	let t = () => e.plan.method;
	var n = Qi(), r = n.firstChild, i = r.nextSibling, a = i.firstChild.nextSibling, o = a.firstChild, s = o.nextSibling, c = a.nextSibling.nextSibling, l = c.firstChild, u = l.nextSibling, d = u.nextSibling, f = c.nextSibling.nextSibling, p = f.firstChild, m = p.nextSibling, h = f.nextSibling.nextSibling, g = h.firstChild, _ = g.nextSibling, v = h.nextSibling, y = v.nextSibling, b = y.firstChild, x = y.nextSibling.nextSibling, S = x.nextSibling.nextSibling, C = i.nextSibling, w = C.firstChild, T = w.nextSibling;
	return J(r, () => e.plan.objective), J(a, () => Ta.find((t) => t.id === e.plan.agents.experiment.provider)?.name, o), J(a, () => ja(e.plan.agents.experiment), s), J(c, () => t().direction === "maximize" ? "Maximize" : "Minimize", l), J(c, () => t().unit, u), J(c, (() => {
		var e = W(() => t().target != null);
		return () => e() ? " · target " + da(t().target) : "";
	})(), d), J(f, () => Ba(e.plan.budget.experiments, "iteration"), p), J(f, () => Ba(e.plan.budget.seconds, "second"), m), J(h, () => Ba(t().samples, "sample"), g), J(h, () => Ba(t().warmups, "warmup"), _), J(i, (() => {
		var e = W(() => !!t().setup);
		return () => e() ? [$i(), (() => {
			var e = ea();
			return J(e.firstChild, () => t().setup), e;
		})()] : void 0;
	})(), v), J(b, () => t().metric), J(x, V(Ar, {
		get each() {
			return t().checks;
		},
		fallback: "None",
		children: (e) => (() => {
			var t = ta();
			return J(t, e), t;
		})()
	})), J(S, V(Ar, {
		get each() {
			return t().protect;
		},
		fallback: "None",
		children: (e) => (() => {
			var t = ta();
			return J(t, e), t;
		})()
	})), J(n, (() => {
		var e = W(() => !!(t().rationale && t().rationale !== "User supplied"));
		return () => e() ? (() => {
			var e = Ji();
			return J(e, () => t().rationale), e;
		})() : void 0;
	})(), C), J(w, V(wa, { name: "down" }), null), J(T, () => JSON.stringify(e.plan, null, 2)), n;
}
function Ha() {
	var e = na(), t = e.firstChild, n = t.firstChild, r = n.nextSibling, i = t.nextSibling, a = i.nextSibling, o = a.firstChild, s = o.nextSibling;
	return e.addEventListener("cancel", () => va()), ci(() => (e) => {
		dr(() => e.showModal());
	}, e), J(n, () => Z()?.title), r._$$click = () => {
		va(), ha("");
	}, J(e, V(jr, {
		get when() {
			return Z()?.plan;
		},
		get fallback() {
			var e = ra();
			return J(e, () => Z()?.text), e;
		},
		children: (e) => V(Va, { get plan() {
			return e();
		} })
	}), i), J(e, (() => {
		var e = W(() => !!ma());
		return () => e() ? (() => {
			var e = ia();
			return J(e, ma), e;
		})() : void 0;
	})(), a), J(a, (() => {
		var e = W(() => !!(Z()?.digest && Z()?.digest !== Q().approved));
		return () => e() ? [(() => {
			var e = aa();
			return e._$$click = () => {
				let e = prompt("What should the verifier change?");
				e && Sa("Revising", "revise", e);
			}, U(() => !!X(), (t) => {
				K(e, "disabled", t);
			}), e;
		})(), (() => {
			var e = oa();
			return e._$$click = () => Sa("Approve", "approve", Z().digest), J(e, () => X() || "Approve plan"), U(() => !!X(), (t) => {
				K(e, "disabled", t);
			}), e;
		})()] : void 0;
	})(), o), J(a, (() => {
		var e = W(() => !!Z()?.apply);
		return () => e() ? (() => {
			var e = sa();
			return e._$$click = () => Sa("Apply", "apply", "--expected", Z().apply), U(() => !!X(), (t) => {
				K(e, "disabled", t);
			}), e;
		})() : void 0;
	})(), s), U(() => Z()?.title, (t) => {
		K(e, "aria-label", t);
	}), e;
}
var Ua = /* @__PURE__ */ new Set([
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
function Wa() {
	return dr(() => {
		let e = new AbortController(), t = {
			capture: !0,
			signal: e.signal
		}, n = document.documentElement;
		document.addEventListener("pointerdown", () => n.classList.add("pointer-focus"), t), document.addEventListener("keydown", (e) => {
			(Ua.has(e.key) || e.target.matches("[role=\"combobox\"]")) && n.classList.remove("pointer-focus");
		}, t), xa();
		let r = setInterval(() => {
			!document.hidden && !X() && xa();
		}, 2e3);
		return () => {
			clearInterval(r), e.abort(), n.classList.remove("pointer-focus");
		};
	}), [
		(() => {
			var e = ca(), t = e.firstChild.nextSibling, n = t.firstChild, r = n.nextSibling;
			return J(t, V(wa, { name: "folder" }), n), J(n, () => Y()?.project), J(r, (() => {
				var e = W(() => !!ga());
				return () => e() ? "Offline" : Y() ? "Local" : "Connecting";
			})()), U(() => oi(ga() ? "connection offline" : "connection"), (e, t) => {
				ai(r, e, t);
			}), e;
		})(),
		W(() => W(() => !!(ga() || ma()))() ? (() => {
			var e = ia();
			return J(e, () => ga() || ma()), e;
		})() : void 0),
		W(() => W(() => !!Y())() ? [V(jr, {
			get when() {
				return $();
			},
			get fallback() {
				return V(La, {});
			},
			get children() {
				return V(za, {});
			}
		}), V(jr, {
			get when() {
				return Z();
			},
			get children() {
				return V(Ha, {});
			}
		})] : la())
	];
}
Wr(Wa, document.querySelector("main")), Kr([
	"click",
	"keydown",
	"input",
	"mousemove",
	"mousedown"
]);
