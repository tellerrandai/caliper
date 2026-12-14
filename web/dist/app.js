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
		S ||= [e], j();
	}
}
function C(e) {
	let t = S;
	if (S = void 0, t && !e) throw t[0];
}
function w(e, t = !1, n) {
	let r = e.R;
	if (r & 64) return;
	t && (n || e.T === null || e.T.me === null && e.T.Le === null || w(e, !1, !0), e.R = r | 64, e.X && (qt(e), (e.m & 1 && e.T?.Re != null || r & 2048 || M.length) && j()));
	let i = n ? e.T.me : e.pe;
	for (n ? e.T.me = null : e.pe = null; i;) i.l &= -33, kt(i, k), Rt(i), i.Me = i, w(i, !0), i = i.Ge;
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
function oe() {
	return F;
}
function se(e, t = F) {
	return t && (t.ke ? Array.isArray(t.ke) ? t.ke.push(e) : t.ke = [t.ke, e] : t.ke = e), e;
}
function ce(e = !0) {
	w(this, e), S && !N.Y && C();
}
function le(e) {
	let t = F, n = e?.transparent ?? !1, r = {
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
		dispose: ce
	};
	return t && te(t, r), r;
}
function ue(e, t) {
	let n = le(t);
	return $n(n, e, ce.bind(n, !0));
}
// node_modules/@solidjs/signals/dist/prod/core/scheduler.js
var de = null, fe = null, pe = null, me = null, he = null, ge = null, _e = null, ve = null, ye = null, be = null, xe = null, Se = null, Ce = null, we = null, Te = null, Ee = null, De = null, Oe = null, ke = null, Ae = null, je = void 0, Me = [];
function Ne(e, t = null) {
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
	return e || Me.push(n), n;
}
var Pe = null, E = null, Fe = null;
function Ie(e, t) {
	if (N.Y && !t || E !== null) return Re(e);
	Fe === null ? Fe = O(e) : ze(O(e), Fe), j();
}
function D(e) {
	return e.T.Re = O(e.T.Re);
}
function Le(e) {
	return e = O(e), Me.indexOf(e) === -1 ? null : e;
}
function O(e) {
	for (; e.eo !== null;) e = e.eo;
	return e;
}
function Re(e) {
	let t = e && Le(e), n = E;
	n === null ? (e === null || t) && (E = t || Ne(!1)) : t && ze(t, n), N.Y || j();
}
function ze(e, t) {
	e = O(e), t = O(t), e === t || e.P || t.P || (e.eo = t, t.tt += e.tt, t.nt ||= e.nt, ft(t.ln, e.ln), ft(t.rn[0], e.rn[0]), ft(t.rn[1], e.rn[1]), ft(t.fn, e.fn), e.I !== null && ft(t.I ??= [], e.I), Me.splice(Me.indexOf(e), 1));
}
function Be(e) {
	return e.tt !== 0 || He(e.ln, e) || !!he?.(e);
}
var Ve = null;
function He(e, t, n) {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (!(!(i.m & 1) || i.R & 64 || i.l & 8192 || i.T.Re !== null && D(i) !== t || n && !n(i, t))) {
			if (i.i === 1) {
				if (Ue(i, Ve ?? t)) return !0;
			} else for (let e = i.o; e !== null; e = e.t) {
				let n = e.u;
				if ((n.i === 1 && n.m & 1 || n.R & 2048 || n.l & 16384 && n.m === 1) && (e.Ne === n.de || n.T?.U != null) && !(n.R & 64) && Ue(n, Ve ?? t)) return !0;
			}
		}
	}
	return !1;
}
function Ue(e, t) {
	return !be?.(e) && !(e.R & 32 && We(e, t));
}
function We(e, t) {
	for (; e?.R & 32;) e = e._parent;
	return e?.l & 256 && e.T?.Re != null && D(e) === O(t);
}
var Ge = [];
function Ke(e) {
	Ge.push(e);
}
var qe = [];
function Je(e) {
	kt(e, k), e.R &= -4, qe.push(e);
}
function Ye(e, t) {
	e.l |= 256, Xe(e, t);
}
function Xe(e, t) {
	let n = L(e);
	n.Re !== t && (n.Re = t, t.ln.push(e));
}
function Ze(e, t) {
	for (let n = e.pe; n !== null; n = n.Ge) n.T?.Re?.P || (n.X !== void 0 && (n.l & 256 || Ye(n, t), n.l |= p), Ze(n, t));
}
var k = {
	et: Array(2e3).fill(void 0),
	p: !1,
	Fe: 0,
	Et: 0
}, A = 0, Qe = !1, $e = !1, et = !1, tt = 0, nt = 0, rt = 0;
function j() {
	$e ? st() : Qe || (Qe = !0, !tt && !N.Y && queueMicrotask(Ct));
}
var it = Symbol.for("solid-js/root-error-hook"), at = "[REACTIVITY_HALTED]";
function ot(e) {
	if ($e) return;
	$e = !0, C(!0);
	let t = at, n = e !== void 0 && globalThis.reportError;
	n || e === void 0 ? console.error(t) : console.error(t, e), n && n(e);
}
function st() {
	et || (et = !0, console.error(at));
}
var ct = class e {
	rn = [[], []];
	Y = !1;
	flush() {
		if (!this.Y) {
			this.Y = !0, Vn(), Pe = null, Fe = null;
			try {
				Ut(), Mt(k, e._e), this.settle(), A++, Qe = k.Et >= k.Fe || M.length !== 0, this.run(1), this.run(2);
			} finally {
				this.Y = !1, Fe = null;
			}
		}
	}
	settle() {
		pe?.() && Mt(k, e._e);
		let t = E;
		E = null, fe?.(t);
		let n = t !== null && !t.P ? O(t) : null;
		if (n !== null) {
			let e = M.length;
			for (let t = 0; t < e; t++) {
				let e = M[t];
				if (!(e.l & 2304) && (e.T === null || e.T.Re === null || !e.T.Re.P)) {
					if (e.ue === _ && e.m & 4 && e.i !== 1) continue;
					if (e.ue !== _ && !(e.m & 5) && e.T?.me == null && e.T?.Le == null && !e.T?.Te && Xn(e, e.le, e.ue)) {
						e.ue = _, e.l &= -129;
						continue;
					}
					Ye(e, n);
				}
				e.l & 128 && Ze(e, n);
			}
			M.length = 0, Ce?.(n), qe.splice(0);
		} else {
			St();
			for (let e = 0; e < Ge.length; e++) {
				let t = Ge[e];
				t.T?.U == null && !t.Ae && Lt(t);
			}
		}
		Ge.length &&= 0;
		let r = this.rn;
		this.rn = [[], []];
		for (let e = Me.length - 1; e >= 0; e--) {
			let t = Me[e];
			Be(t) || (E && O(E) === t && (E = null), Me.splice(e, 1), me?.(t), ut(t), e = Me.length);
		}
		we?.();
		let i = n && Le(n);
		Te?.(i);
		let a = i !== null;
		for (let e = 0; e < 2; e++) a && ft(i.rn[e], r[e]), this.rn[e] = a || this.rn[e].length ? [].concat(a ? [] : r[e], this.rn[e]) : r[e];
		if (qe.length !== 0) {
			let e = qe.splice(0).sort((e, t) => e.he - t.he);
			for (let t = 0; t < e.length; t++) e[t].R & 64 || I(e[t]);
		}
		xe?.();
	}
	run(e) {
		let t = this.rn[e - 1];
		t.length && (this.rn[e - 1] = [], wt(t, e));
	}
	enqueue(e, t, n = Pe) {
		e && (n?.P ? n : this).rn[e - 1].push(t), j();
	}
	notify(e, t, n, r) {
		return ve?.(e, n & t, r) ? !0 : t & 1 ? (n & 1 && Pe === null && Re(null), !0) : !1;
	}
};
function lt(e) {
	let t;
	for (let n = 0; n < e.fn.length; n++) {
		let r = e.fn[n], a = r.T?.U?.source;
		if (!(r.R & 64 || r.m & 2 && (r.i || !(r.l & 8388608)) && a !== r && (a?.m ?? 2) & 2) && r.R & 2048) {
			t = 1, e.P || (r.R &= ~i), r.Ae = !1;
			for (let e = r.pe; e !== null; e = e.Ge) e.i && (e.Ae = !1);
			ge?.(r), Tt(r);
		}
	}
	return e.fn.length = 0, t;
}
function ut(e) {
	let t = lt(e);
	for (let t = 0; t < e.ln.length; t++) {
		let n = e.ln[t];
		n.T.Re !== null && D(n) === e && (n.T.Re = null, xt(n));
	}
	t ? N.rn[1].push(() => dt(e)) : dt(e);
}
function dt(e) {
	for (let t = 0; t < 2; t++) ft(N.rn[t], e.rn[t]), e.rn[t] = [];
}
function ft(e, t) {
	for (let n = 0; n < t.length; n++) e.push(t[n]);
}
var M = [];
function pt(e, t) {
	t.fn.push(e), e.R |= i;
}
function mt(e) {
	M.push(e), N.Y || In();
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
	e.Ae = !0, N.enqueue(e.i, e.W ??= ct.q.bind(null, e));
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
		e.ue = _, e.ie = A + 1, dn(e, 2, t);
	} else yt(e) && (e.m &= -5, e.T != null && (e.T.Ve = !1, e.T.je = _), e.i && e.i !== 3 && vt(e));
	e.Ie = !1, e.R &= ~r, e.T?.U ?? Lt(e), e.m & 1 || (e.m &= -5), t || e.T == null || e.T.me === null && e.T.Le === null || ct.Ce(e, !1, !0);
}
function St() {
	for (let e = 0; e < M.length; e++) {
		let t = M[e];
		t.l & 2304 || xt(t);
	}
	M.length = 0;
}
var N = new ct();
function Ct(e) {
	if (nt > 0) return e ? e() : void 0;
	if (e) {
		tt++;
		try {
			return e();
		} finally {
			try {
				Ct();
			} finally {
				tt--;
			}
		}
	}
	if (!N.Y && !$e) {
		for (; Qe;) N.flush();
		C();
	}
}
function wt(e, t) {
	for (let n = 0; n < e.length; n++) e[n](t);
}
// node_modules/@solidjs/signals/dist/prod/core/heap.js
function Tt(e) {
	k.Fe > e.he && (k.Fe = e.he), Dt(e, k);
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
		kt(n, k), n.he = t + 1, e && (e & 8 ? Dt : Ot)(n, k), Pt(n, t + 1);
	}
}
// node_modules/@solidjs/signals/dist/prod/core/graph.js
var Ft;
function It(e) {
	let t = e.S, n = e.G, r = e.t, i = e.en;
	return r === null ? t.Ze = i : r.en = i, i === null ? (t.o = r, r === null && (t.l & 4096 ? Ft(t) : t.T?.Ye && ee(t.T.Ye), t.X && t.l & 32 && !(t.R & 32) && !(t.m & 1) && (zt ? zt.push(t) : Vt(t)))) : i.t = r, n;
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
	kt(e, k), Rt(e), w(e, !0);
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
	return !e.T?.se?.has(t) && ((L(e).se ??= new b()).add(t), !0);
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
	L(e).fe = !0, t.source && Gt(e, t.source), e.m & 2 || Zt(e, t.source, t);
}
function Zt(t, n, r) {
	if (!n) {
		t.T !== null && (t.T.U = null);
		return;
	}
	let i = r instanceof e && r.source === n ? r : t.T?.U;
	L(t).U = i instanceof e && i.source === n ? i : new e(n);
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
	return !(e.l & 256 || r && e.R & 16384 && N.Y && !e.rr) || Pe ? !1 : (Jt(e), e.T && (e.T.fe = !1), (e.m &= 6) & 2 || Zt(e), e.ue = n instanceof t ? n : new t(e, n), e.l |= 128 | h, an(e), j(), !0);
}
function rn(e, t) {
	let n = !1;
	$t(e, (e, r) => {
		!r && e.T?.U === t && (Tt(e), n = !0);
	}), n && j();
}
function an(e, t = e) {
	Kt(e, t);
	let n = !1, r;
	if ($t(e, (i, a) => {
		if (a || t !== e && Yt(i, t) || !Kt(i, t)) return !1;
		i.ie = A;
		let o = i.T?.se?.values().next().value, s = i.m & 2;
		o ? s || Zt(i, o) : (i.m &= -2, s || Zt(i), i.l & 256 && !(t.m & 1) && Re(D(i)), i.T?.fe && (Tt(i), n = !0), i.T !== null && (i.T.fe = !1), !i.o && i.l & 32 && (r ??= []).push(i), Oe?.(i, e));
	}), r) for (let e of r) en(e);
	n && j();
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
	if (typeof n == "object" && n && An(() => {
		a = n[Symbol.asyncIterator], o = !a && on(n);
	}), !o && !a) return t.T !== null && (t.T.Ee = null), t.Ie = !1, n;
	L(t).Ee = n, t.T.ce = rt || 0x7fffffff, t.T.se = void 0;
	let s, c = (r) => {
		if (t.T?.Ee !== n) return;
		let a = r instanceof e;
		a && t.Ie ? (qt(t), Xt(t, r), t.ie = A) : ((a || !nn(t, r)) && (dn(t, a ? 1 : 2, r), a || w(t, !1, !0)), a && an(t), t.ie = A, a || tn(t), i?.(r, a));
	}, l = (e, i) => {
		if (t.T?.Ee !== n || t.R & 2) return;
		let a = De && M.some((e) => e.ue !== _), o = t.m & 4;
		if (un(t), r) {
			if (!r(e, o, c)) return;
		} else Zn(t, () => e);
		t.ue === _ && (t.Ie = !1, Lt(t)), an(t), j(), (i || !a) && Ct(), i?.();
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
		se(f, r), L(t).Se = f;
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
				else r.done ? (o = !0, a ? (j(), Ct()) : l(void 0), u()) : (a = !0, l(r.value, p));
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
		if (typeof e == "object" && e && An(() => {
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
	let n = wn(e);
	n && n.call(e);
}
function un(e, t = !1) {
	let n = e.T?.se;
	n && (n.delete(e), n.size) ? (e.T.fe = !1, t && (e.m = 1), Zt(e, n.values().next().value)) : ln(e, t);
}
function dn(n, r, i) {
	r === 2 && !(i instanceof t) && !(i instanceof e) && (i = new t(n, i));
	let a = r === 1 && i instanceof e && i.source;
	a ? (n.m & 2 && (n.T.Te = n.T.U), Gt(n, a)) : Jt(n), n.m = r | (r === 2 ? n.m & 12 ? 8 : 0 : r === 1 && n.m & 8 ? 4 : n.m & 4), a ? Zt(n, a, i) : L(n).U = i;
	let o = wn(n);
	o ? o.call(n) : fn(n, r, i);
}
function fn(t, n, r) {
	let i = n === 1 && r instanceof e && r.source;
	Qt(t, (e, a) => {
		e.ie = A, e.l & 16384 || n === 1 && a.Ne !== e.de ? (n !== 1 && Kt(e, t) && an(e, t), Tt(e), j()) : i && e.T?.se?.has(i) ? Pe === null && (e.l & 2304) == 256 && N.Y && !ye?.(e, i.ie === A) && Re(D(e)) : (i || n !== 1 && (e.T?.U !== r || e.T?.se)) && (mt(e), n !== 1 || (e.l & 2304) != 256 || e.i || Re(D(e)), dn(e, n, r), e.rr?.st(n, r));
	});
}
ct._e = (e) => {
	e.i === 3 ? (kt(e, k), e.Ae = !0, N.enqueue(2, e.Z)) : e.R & 32 && !(e.R & 65536) ? Je(e) : I(e);
}, ct.Ce = w;
var P = !1, F = null, pn;
function I(t, n = !1) {
	gt();
	let r = t.i, f, p = Pe, m = de && (pn = n && (p || pn)), g = t.l & h;
	if (!n) {
		if (kt(t, k), t.T !== null && (t.T.Ee = null, sn(t)), t.l & 256) {
			let e = D(t);
			e.P || t.l & 524288 || (t.l & 8421376 ? e !== E && !(t.m & 4 || t.l & 1048576) && (t.ue !== _ && _t(t), t.ue = _, t.l &= -257) : Ie(e, ye?.(t, t.m & 4)));
		}
		if (r === 3 || t.l & 128) {
			let e = zt;
			Bt(f = []), w(t), Bt(e);
		} else (t.pe !== null || t.ke !== null) && bn(t);
		t.l & 2097152 && (t.ue = _, t.l ^= h);
	}
	let v = t.m & 4, y = t.m & 2 && t.T?.U, b = !!(t.m & 1) && t.T?.se, x = t.T?.se?.has(t), S = !1, ee = !!(t.R & 8192) && !(t.T !== null && !t.T.Ve && (t.m & 1 || t.ue !== _ && !t.T.Ht && !(t.R & 1024))), C = F;
	F = t, t._ = null, t.de++;
	let te = t.R & d;
	t.R = 4 | t.R & (32 | o), t.ie = A;
	let T = t.ue === _ ? t.le : t.ue, ne = t.he, re = !1, ie = !1, ae = P;
	P = !0;
	try {
		if (t.l & 64) T = t.X(T), t.T !== null && (t.T.Ee = null), t.Ie = !1;
		else {
			let e = t.T?.Ee, n = t.X(T), r = typeof n == "object" && !!n, i = t.T?.Ee !== e;
			T = i || !r ? n : cn(t, n), !i && !r && (t.T !== null && (t.T.Ee = null), t.Ie = !1);
		}
		t.m === 0 && t.T === null || ln(t, n);
	} catch (n) {
		let r = n instanceof e;
		if (r && t.Ie) Xt(t, n);
		else if ((r || !(S = nn(t, n, !0))) && (r && (L(t).fe = !0), dn(t, r ? 1 : 2, n), r && x && !t.T?.Ee && an(t)), (r || S) && b) for (let e of b) e !== t && (e.R & 64 || !(t.T?.se?.has(e) && (e.m & 1 || Yt(t, e)))) && an(t, e);
	} finally {
		if (P = ae, re = (t.R & a) !== 0, ie = !!(t.R & (m ? p || r || !(t.m & 1) ? 128 | s : 0 : 128)), t.R = t.R & (96 | i | s | c | l | u) | (n ? t.R & 256 : 0), F = C, f) for (let e of f) en(e);
		t.T !== null && (t.T.Ve = ee && !!(t.m & 1));
	}
	if (t.R & 64) {
		Rt(t), qt(t);
		return;
	}
	let oe = !!t.T?.U || S;
	if (!oe) {
		let e = t.ue === _, i = e ? t.le : t.ue, a = E ?? Fe, o = e && v && !r || !!t.T?.Te || !!(y && a) || !!g || !Xn(t, i, T);
		if (r && o && !(t.R & 262144 && !t.Ae && Object.is(t.ge, T)) && e && (t.Ae = !t.T?.U, n || N.enqueue(r, t.W ??= ct.q.bind(null, t), null)), !oe) {
			if (o) (n ? !(a !== null && (ie || yn(C)?.R & 128)) : r && t.ue === _) ? t.le = T : (t.ue = T, y && (t.T.Te = y), n && (Ye(t, a), t.m |= 4, ye?.(t, !m && E))), t.o !== null && _t(t);
			else if (t.he != ne) for (let e = t.o; e !== null; e = e.t) Ot(e.u, k);
		}
		if (!o && !t.T?.U && (y && rn(t, y), b)) for (let e of b) e !== t && an(t, e);
		x && !(t.m & 5) && an(t);
	}
	if (n && ie && t.m & 1) {
		let e = E ?? Fe;
		e && !e.P && (r && ye?.(t) === 2 || Ye(t, e));
	}
	t.T?.U || t.ue !== _ || r && t.Ae || (n || r === 3 ? Lt(t) : Ke(t)), (t.ue !== _ || t.T !== null && (t.T.me !== null || t.T.Le !== null) || t.m & 5 && (!n || t.m & 1)) && (t.l |= 128, mt(t)), re && (Tt(t), j()), te && en(t);
}
function mn(e) {
	if (!(e.R & 68)) {
		if (e.R & 1) for (let t = e.C; t; t = t.G) {
			let n = t.S;
			if (n.X && mn(n), e.R & 2) break;
		}
		(e.R & 2 || e.m & 1 && e.T?.U && e.ie < A && !e.T?.Ee) && I(e), e.R &= 376 | r | i | s | c | l | u;
	}
}
function hn(e, t) {
	let n = t?.transparent ?? !1, r = typeof t == "object" && !!t && "loadingValue" in t, i = {
		id: ie(t, n, F),
		l: (n ? 4 : 0) | !!t?.ownedWrite | (!F || t?.lazy ? 32 : 0) | (t?.sync ? 64 : 0) | (t?.ae ? 2 : 0) | (t?.xe ?? 0),
		ye: t?.equals ?? On,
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
		ie: A,
		ue: _,
		we: -1,
		Ie: r,
		T: null
	};
	return t?.unobserved && (L(i).Ye = t.unobserved), En(i, t), i;
}
function L(e) {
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
function gn(e, t) {
	e.R |= 128, (t.m & 4 || e.i !== 1) && Ie(D(t), !e.i && e.m & 4 || ye?.(e));
}
function _n(e, t) {
	let n = Ee && e.l & 32768, r = de && Pe !== null;
	if (!(n && Ae(e, t)) && !((!r || e.m & 4 && t.m & 1) && !n && (!(e.l & 1 << 23) || t.l & 1024))) {
		let i = D(t);
		if (r && Pe.over && O(Pe.over) === i && !n) return !1;
		if (!(!r && i === E && !n || vn(e, i))) return pt(e, i), (r || n) && _e(e, t), !0;
	}
	return gn(e, t), !1;
}
function vn(e, t) {
	return (e.m & 4 || e.l & 1048576) && e.l & 256 && D(e) === t;
}
function yn(e) {
	return e !== null && e.Qe ? e.Ke : e;
}
function bn(e) {
	x(e);
	let t = L(e);
	t.Le = e.ke, t.me = e.pe, e.ke = null, e.pe = null, e.be = 0;
}
function xn(e, t, n, r, i) {
	let a = i?.transparent ?? !1, o = {
		id: ie(i, a, F),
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
		ie: A,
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
	return i?.unobserved && (L(o).Ye = i.unobserved), En(o, Tn), o;
}
var Sn = null;
function Cn(e) {
	Sn = e;
}
function wn(e) {
	return e.i ? Sn : null;
}
var Tn = { lazy: !0 };
function En(e, t) {
	e.We = e;
	let n = F?.Qe ? F.Ke : F;
	F && te(F, e), n && (e.he = n.he + 1), je?.(e), !t?.lazy && I(e, !0);
}
function Dn(e, t) {
	let n = {
		ye: t?.equals ?? On,
		l: +!!t?.ownedWrite | (t?.ae ? 2 : 0),
		le: e,
		o: null,
		Ze: null,
		ie: A,
		ue: _,
		we: -1,
		T: null
	};
	return t?.unobserved && (L(n).Ye = t.unobserved), n;
}
function On(e, t) {
	return e === t;
}
var kn = null;
function An(e, t) {
	let n = P;
	P = !1;
	try {
		return e();
	} finally {
		P = n;
	}
}
var jn = 0;
function Mn(e) {
	let t = jn;
	jn = F;
	try {
		An(e);
	} finally {
		jn = t;
	}
}
function Nn(e, t) {
	if (e.R & 512) e.R &= -513, I(e, !0);
	else if (e.R & 64 && e.l & 32) {
		let t = e._parent;
		if (t !== null) {
			if (t.R & 64) {
				e.l &= -33;
				return;
			}
			e.R & 32 || te(t, e);
		}
		I(e, !0);
	}
}
function Pn(e, t) {
	return !t || e.ue === _ || t.l & 16;
}
var Fn = !1;
function In() {
	Fn = !0;
}
function Ln(e) {
	return N.Y || e.ue === _ || e.l & 4194304 ? _ : e.l & 256 ? e.T.Be === A ? e.T.je : _ : e.le;
}
function Rn(e) {
	let t = e.T;
	t.Be !== A && (t.je = e.ue, t.Be = A, Fn = !0);
}
var zn = [];
function Bn(e) {
	return e.R |= a, !0;
}
function Vn() {
	if (Fn = !1, zn.length !== 0) {
		for (let e of zn) e.l &= ~g;
		zn.length = 0;
	}
}
function Hn(e, t) {
	e.he >= k.Fe || e.R & 1 ? (jt(t), At(k), mn(e)) : t.l & 65536 && mn(e);
	let n = e.he;
	e._parent === t ? e.R |= f : n >= t.he && Pt(t, t.he = n + 1);
}
function Un() {
	return F.R & i;
}
function Wn(e) {
	let t = F;
	if (t?.Qe && (t = t.Ke), kn !== null) return kn(e, t);
	if (typeof e.X == "function" && Nn(e), !e.X && e.T?.De === void 0 && (!Fn || e.ue === _) && !(e.l & 2048)) return t && (P && Wt(e, t), e.l & 256 && !(t.l & 16) && _n(t, e)) || !t || e.ue === _ || t.l & 16 || e.ue === e.le && Object.is(e.ue, e.le) ? e.le : (qn(t), e.ue);
	let n = !1, r;
	if (t && (P && (r = Wt(e, t), e.X && Hn(e, t)), e.l & 256 && !(e.l & 2048) && !(t.l & 16) && (e.m & 4 ? gn(t, e) : n = _n(t, e))), e.m & 1 && !n) {
		if (t) {
			if (!(t.l & 16 || jn !== 0 && !P) || e.m & 4) throw !P && e !== t && Wt(e, t), e.T?.U;
		} else if (e.m & 4) throw e.T?.U;
	}
	if (e.X && e.m & 2) {
		if (r && e.ie < A && !(e.R & 32)) return I(e), Wn(e);
		throw !n && e.l & 2097152 && Kn(e, t), e.T?.U;
	}
	(n || !t) && Gn(e);
	let i = Kn(e, n ? null : t);
	return !t && typeof e.X == "function" && e.l & 32 && !(e.m & 1) && !e.o && (Ht.add(e), j()), i;
}
function Gn(e) {
	if (e.T?.Te) throw e.T.Te;
}
function Kn(t, n) {
	if (t.ue !== _ && t.m & 4 && (!n || n.l & 16)) {
		if (jn !== 0) {
			let e = yn(F);
			if (e && t.l & 256 && vn(e, D(t))) return t.ue;
		}
		throw new e(null);
	}
	let r = n && Fn ? Ln(t) : _;
	if (r !== _) return Bn(n), r;
	if (Pn(t, n)) return t.le;
	if (qn(n, t), t.l & 2097152) throw t.ue;
	return t.ue;
}
function qn(e, t) {
	t?.m & 4 || (e.R |= s);
}
function Jn(e) {
	N.Y || e.l & 4194304 || (e.l |= g, zn.push(e));
}
var Yn = null;
function Xn(t, n, r) {
	if (t.ye === On) return n === r;
	try {
		return t.ye && t.ye(n, r);
	} catch (n) {
		if (!(n instanceof e)) return dn(t, 2, n), !0;
	}
}
function Zn(e, t) {
	Yn !== null && Yn(e);
	let n = e.ue === _ ? e.le : e.ue;
	if (typeof t == "function" && (t = t(n)), e.l & 256 && Re(D(e)), !(e.m & 4 || e.T?.Te || !Xn(e, n, t))) return t;
	let r = e.ue !== _;
	return r ? e.l & 256 && !N.Y && Rn(e) : mt(e), e.ue = t, F !== null && Jn(e), e.X !== void 0 && (e.ie = A), r && e.we === ht || (_t(e), j()), t;
}
function Qn(e, t) {
	let n = e.l & 256 && !(e.R & 1024) && D(e) !== E;
	if (n && typeof t == "function") {
		let n = t(e.le);
		t = () => n;
	}
	return e.m & 2 && (e.T.Te = e.T.U, dn(e, 0)), t = Zn(e, t), e.l &= ~h, n ? (e.R = e.R & -2 | 2, Dt(e, k), j()) : e.ue !== _ && (e.R |= r), t;
}
function $n(e, t, n) {
	let r = F, i = P;
	F = e, P = !1;
	try {
		return n === void 0 ? t() : t(n);
	} finally {
		F = r, P = i;
	}
}
function er(e, t = !0) {
	try {
		return e();
	} finally {}
}
// node_modules/@solidjs/signals/dist/prod/core/identities.js
var tr = null;
// node_modules/@solidjs/signals/dist/prod/core/effect.js
function nr(e, t, n, r) {
	let i = xn(e, t, n, r?.user ? 2 : 1, r);
	I(i, !0), r?.defer ? yt(i) : i.ue === _ && (i.T?.Re?.P || i.i === 2 || r?.schedule ? N.enqueue(i.i, ar.bind(null, i), i.T?.Re) : ar(i, 0));
}
function rr() {
	let e = this.m, t = this.T?.U;
	if (e & 2) {
		if (N.notify(this, 1, 0), this.i === 2) {
			this.m & 2 && vt(this);
			return;
		}
		ir(this, n(t));
	} else this.i === 2 ? e & 1 && this.Ae && !t?.source?.T?.Ve && (L(this).fe = !(this.Ae = !1)) : this.i === 1 && N.notify(this, 3, e, t);
}
function ir(e, t, n) {
	if (!N.notify(e, 2, 2)) throw ot(t), t;
}
function ar(e, r) {
	if (!e.Ae || e.R & 64 || r && Se?.(e) || r && ke?.(e)) return;
	if (e.m & 2 && e.i === 2) {
		let t = n(e.T?.U);
		e.ge = e.le, e.Ae = !1;
		try {
			e.Je ? e.Je(t, () => {
				let t = e.ze;
				e.ze = void 0, t?.();
			}) : console.error(t);
		} catch (t) {
			ir(e, t);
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
		L(e).U = new t(e, n), e.m |= 2, ir(e, n);
	} finally {
		e.ge = e.le, e.Ae = !1, i && Lt(e);
	}
}
ct.q = ar;
function or(e, t) {
	let n = !1, r, i = () => {
		if (!a.Ae || a.R & 64 || Se?.(a)) return;
		let e = ht;
		n = !1;
		try {
			a.Ae = !1, I(a);
		} finally {}
		for (let t = a.C; t !== null; t = t.G) {
			let o = t.S;
			if (o.ue !== _ && !(o.l & 2048) && (o.ue !== o.le || !Object.is(o.ue, o.le))) {
				if (o.l & 256) n || (n = !0, D(o).rn[1].push(r ||= () => {
					n && (a.Ae = !0, i());
				}));
				else if (o.we <= e || o.X) {
					Tt(a), j();
					break;
				}
			}
		}
	}, a = hn(() => {
		let t = a.ze;
		a.ze = void 0, t?.();
		let n = er(e);
		a.ze = typeof n == "function" ? n : void 0;
	}, {
		...t,
		lazy: !0
	});
	a.ze = void 0, a.l = a.l & -33 | 16, a.Ae = !0, a.i = 3, a.Z = i, Tt(a), j();
}
Cn(rr);
// node_modules/@solidjs/signals/dist/prod/store/types.js
var sr = Symbol(0), cr = Symbol(0);
// node_modules/@solidjs/signals/dist/prod/signals.js
function lr(e) {
	let t = Wn.bind(null, e);
	return t[y] = e, t;
}
function ur(e, t) {
	if (typeof e == "function") {
		let n = hn(e, t);
		return n.l &= -33, [lr(n), Qn.bind(null, n)];
	}
	let n = Dn(e, t);
	return tr !== null && tr(n), [lr(n), Zn.bind(null, n)];
}
function dr(e, t) {
	return lr(hn(e, t));
}
function fr(e, t, n) {
	nr(e, t, void 0, n);
}
function pr(e) {
	let t = oe();
	t && !(t.l & 16) ? or(() => An(e), void 0) : N.enqueue(2, function t() {
		if (k.Et >= k.Fe) return N.enqueue(2, t);
		e();
	});
}
// node_modules/@solidjs/signals/dist/prod/map.js
function mr(e, t, n) {
	let r = typeof n?.keyed == "function" ? n.keyed : void 0, i = t.length > 1, a = t, o = {
		H: le(),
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
	}, s = hn(xr.bind(o), void 0);
	return s.l &= -33, lr(s);
}
var hr = { ownedWrite: !0 };
function gr(e, t, n, r) {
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
	return _r(e, t, n, r, o, s, c);
}
function _r(e, t, n, r, i, a, o) {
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
function vr(e, t, n, r, i, a, o, s, c) {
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
function yr(e, t, n, r, i, a, o, s, c) {
	let l = e.ln, u = e.ct, d = e.lt, f = e.it, p = n - f, m, h;
	if (p > 0) for (l.length = n, u && (u.length = n), d && (d.length = n), m = f - 1, h = n - 1; m > i; m--, h--) l[h] = l[m], u && (u[h] = u[m]), d && (d[h] = d[m]);
	else if (p < 0) {
		for (m = i + 1, h = a + 1; m < f; m++, h++) l[h] = l[m], u && (u[h] = u[m]), d && (d[h] = d[m]);
		l.length = n, u && (u.length = n), d && (d.length = n);
	}
	for (h = r; h <= a; h++) l[h] = o[h - r], u && br(u[h] = s[h - r], t[h]), d && Zn(d[h] = c[h - r], h);
	for (h = a + 1; h < n; h++) u && br(u[h], t[h]), d && p !== 0 && Zn(d[h], h);
}
var br = (e, t) => e.le === t && e.ue === _ || Zn(e, t);
function xr() {
	this.H.Ke = oe();
	let e = this.st() || [];
	e[sr];
	let t = e.length;
	return $n(this.H, Sr.bind(this, e, t)), this.ht;
}
function Sr(e, t) {
	let n = e.slice(0), r, i, a, o, s, c = this.ct ? this.ut ? () => (o[a] = Dn(n[i], hr), this.ft(lr(o[a]), i)) : () => (o[a] = Dn(n[i], hr), s && (s[a] = Dn(i, hr)), this.ft(lr(o[a]), s ? lr(s[a]) : void 0)) : this.lt ? () => {
		let e = n[i];
		return s[a] = Dn(i, hr), this.ft(e, lr(s[a]));
	} : () => {
		let e = n[i];
		return this.ft(e);
	};
	if (t === 0) this.it !== 0 && (this.H.dispose(!1), this.ln = [], this.ot = [], this.ht = [], this.it = 0, this.ct &&= [], this.lt &&= []), this.L && !this.ht.length && (this.ln[0]?.dispose(), this.ht[0] = $n(this.ln[0] = le(), this.L));
	else if (this.it === 0) {
		let e = Array(t), l = Array(t);
		o = this.ct && Array(t), s = this.lt && Array(t);
		try {
			for (i = 0; i < t; i++) a = i, e[i] = $n(l[i] = le(), c);
		} catch (e) {
			for (r = 0; r <= i; r++) l[r]?.dispose();
			throw e;
		}
		this.ln[0] && this.ln[0].dispose(), this.ht = e, this.ln = l, o && (this.ct = o), s && (this.lt = s), this.ot = n, this.it = t;
	} else {
		let e, l, u, d, f, p, m, h, g;
		for (e = 0, l = Math.min(this.it, t); e < l && (this.ot[e] === n[e] || this.ct && Cr(this.Xe, this.ot[e], n[e])); e++) this.ct && br(this.ct[e], n[e]);
		for (l = this.it - 1, u = t - 1; l >= e && u >= e && (this.ot[l] === n[u] || this.ct && Cr(this.Xe, this.ot[l], n[u])); l--, u--);
		if (e === t && this.it === t) {
			this.ot = n;
			return;
		}
		if (t <= this.it && l - e > 64 && this.ct === void 0 && this.lt === void 0) {
			let r = e + (u - e >> 1), i = n[r], a = Math.min(l, r + 32), o = Math.max(e, r - 32);
			for (; o <= a && this.ot[o] !== i;) o++;
			if (o <= a && gr(this, n, t, e)) return;
		}
		let _ = t - this.it, v = u - e + 1, y = Array(t), b = Array(v);
		o = this.ct ? Array(v) : void 0, s = this.lt ? Array(v) : void 0;
		let x = _ < 0 ? vr(this, n, e, l, u, y, b, o, s) : null;
		if (x !== null) x.length !== 0 && (h = x);
		else {
			for (p = /* @__PURE__ */ new Map(), m = Array(v), i = u; i >= e; i--) d = n[i], f = this.Xe ? this.Xe(d) : d, r = p.get(f), m[i - e] = r === void 0 ? -1 : r, p.set(f, i);
			for (r = e; r <= l; r++) d = this.ot[r], f = this.Xe ? this.Xe(d) : d, i = p.get(f), i !== void 0 && i !== -1 ? (y[i] = this.ht[r], b[i - e] = this.ln[r], o && (o[i - e] = this.ct[r]), s && (s[i - e] = this.lt[r]), i = m[i - e], p.set(f, i)) : (h ??= []).push(this.ln[r]);
			try {
				for (i = e; i <= u; i++) b[i - e] === void 0 && ((g ??= []).push(b[i - e] = le()), a = i - e, y[i] = $n(b[i - e], c));
			} catch (e) {
				if (g) for (r = 0; r < g.length; r++) g[r].dispose();
				throw e;
			}
		}
		for (r = 0; r < e; r++) y[r] = this.ht[r];
		for (i = u + 1; i < t; i++) y[i] = this.ht[i - _];
		if (yr(this, n, t, e, l, u, b, o, s), this.ht = y, this.it = t, this.ot = n, h) for (r = 0; r < h.length; r++) h[r].dispose();
	}
}
function Cr(e, t, n) {
	return !e || e(t) === e(n);
}
// node_modules/@solidjs/signals/dist/prod/flatten.js
function wr(e, t) {
	if (typeof e == "function" && !e.length) {
		if (t?.doNotUnwrap) return e;
		do
			e = e();
		while (typeof e == "function" && !e.length);
	}
	if (!t?.skipNonRendered || e != null && e !== !0 && e !== !1 && e !== "") {
		if (Array.isArray(e)) {
			let n = [];
			return Tr(e, n, t) ? () => {
				let e = [];
				return Tr(n, e, {
					...t,
					doNotUnwrap: !1
				}), e;
			} : n;
		}
		return e;
	}
}
function Tr(t, n = [], r) {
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
		Array.isArray(e) ? a = Tr(e, n, r) || a : r?.skipNonRendered && (e == null || e === !0 || e === !1 || e === "") || n.push(e);
	} catch (t) {
		if (!(t instanceof e)) throw t;
		i = t;
	}
	if (i) throw i;
	return a;
}
// node_modules/solid-js/dist/solid.js
var Er = !1, Dr = {
	hydrating: !1,
	registry: void 0,
	done: !1
}, Or = (...e) => dr(...e), R = ur, kr = ue, Ar = fr;
function z(e, t, n, r) {
	return An(() => e(t || {}));
}
var jr = (e) => {
	throw `Stale read from <${e}>.`;
};
function Mr(e) {
	let t = "fallback" in e ? {
		keyed: e.keyed,
		fallback: () => e.fallback
	} : { keyed: e.keyed };
	return mr(() => e.each, e.children, t);
}
function Nr(e) {
	let t = e.keyed, n = dr(() => e.when, void 0), r = t ? n : dr(n, {
		equals: (e, t) => !e == !t,
		sync: !0
	});
	return dr(() => {
		let i = r();
		if (i) {
			let a = e.children;
			return typeof a == "function" && a.length > 0 ? An(t ? () => a(i) : () => a(() => (r() || jr("Show"), n())), Er) : a;
		}
		return e.fallback;
	}, { sync: !0 });
}
// node_modules/solid-js/dist/internal.js
var Pr = Un, Fr = Dr, B = /*#__PURE__*/ Symbol("slot"), Ir = /*#__PURE__*/ Symbol("index"), Lr = {
	transparent: !0,
	sync: !0
}, Rr = { sync: !0 };
function V(e, t, n) {
	Ar(e, t, n ? {
		sync: !0,
		...n,
		transparent: !n.scope
	} : Lr);
}
function H(e) {
	return oe() ? Or(() => e(), Rr) : e;
}
function zr(e, t, n, r) {
	let i = n.length, a = t.length, o = i, s = 0, c = 0, l, u, d, f;
	for (; s < a && t[s] === n[c];) s++, c++;
	if (s === a && c === o) return;
	let p = e.moveBefore && e.isConnected, m = r || e, h = (t, n) => {
		p && t.isConnected ? e.moveBefore(t, n) : e.insertBefore(t, n), (r || t[B]) && (t[B] = m);
	};
	if (!a) {
		for (let e of n) h(e, r);
		return;
	}
	let g = (t) => t && t.parentNode === e && (!(t = t[B]) || t === m), _ = (t) => {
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
			if (!l) for (l = 1, d = c; d < o;) n[d][Ir] = d++;
			if ((d = f[Ir]) >= 0 && n[d] === f) {
				if (c < d && d < o) {
					let i = s, l = 1;
					for (; ++i < a && i < o && t[i] === n[d + l];) l++;
					if (l > d - c) for (; c < d;) h(n[c++], f);
					else {
						let t = n[c++];
						s++, p ? h(t, f) : e.replaceChild(t, f), (r || t[B]) && (t[B] = m);
					}
				} else s++;
			} else f.remove(), s++;
		}
	}
}
var Br = "_$$", Vr = "_$SOLID_EVENT_OWNER", Hr = Object.prototype.hasOwnProperty, Ur = {}, Wr = /* @__PURE__ */ new Set(), Gr = /* @__PURE__ */ new Map();
function Kr(e, t, n, r = {}) {
	let i;
	Yr(t);
	try {
		kr((a) => {
			i = a, r.onError && (oe()[it] = r.onError);
			let o = e();
			t === document ? V(() => wr(o), () => {}) : K(t, () => o, t.firstChild ? null : void 0, n, {
				...r.insertOptions,
				schedule: !0
			});
		}, { id: r.renderId }), Ct();
	} catch (e) {
		throw i && i(), Xr(t), e;
	}
	return () => {
		i(), Xr(t), t.textContent = "";
	};
}
function qr(e, t, n) {
	let r = document.createElement("template");
	r.innerHTML = e;
	let i = r.content.firstChild;
	return n === 2 ? i.firstChild : i;
}
function U(e, t) {
	let n;
	return (r) => (n ||= qr(e, r, t), t === 1 ? document.importNode(n, !0) : n.cloneNode(!0));
}
function Jr(e) {
	for (let t of e) Wr.has(t) || (Wr.add(t), Gr.forEach((e, n) => ei(t, n, e)));
}
function Yr(e) {
	Zr(e, e);
}
function Xr(e) {
	Qr(e, e);
}
function Zr(e, t = e) {
	if (!e || !t) return;
	let n = Gr.get(e);
	n || Gr.set(e, n = {
		owners: /* @__PURE__ */ new Map(),
		handlers: /* @__PURE__ */ new Map()
	}), n.owners.set(t, (n.owners.get(t) || 0) + 1), Wr.forEach((t) => ei(t, e, n));
}
function Qr(e, t = e) {
	let n = Gr.get(e);
	if (!n) return;
	let r = n.owners.get(t);
	r > 1 ? n.owners.set(t, r - 1) : n.owners.delete(t), n.owners.size || (n.handlers.forEach((t, n) => {
		e.removeEventListener(n, $r, !0), e.removeEventListener(n, t);
	}), Gr.delete(e));
}
function $r(e) {
	delete e[Vr];
}
function ei(e, t, n) {
	if (n.handlers.has(e)) return;
	let r = (e) => _i(e, t, n);
	n.handlers.set(e, r), t.addEventListener(e, $r, !0), t.addEventListener(e, r);
}
var ti = (e) => e._$host || e.parentNode || e.host;
function ni(e, t) {
	let n = 0;
	for (; e;) {
		if (t.owners.has(e)) return {
			owner: e,
			distance: n
		};
		n++, e = ti(e);
	}
}
var ri = null, ii = [];
function ai(e, t) {
	for (let n = 0; n < e.length; n++) e[n](t);
}
function oi(e, t) {
	ri !== null && e._$claimed && ii.some((e) => e.includes(t.slice(t.indexOf(":") + 1))) && ai(ri, e);
}
function W(e, t, n) {
	if (pi(e)) return;
	let r = t === "multiple" && e.localName === "select";
	if (n == null || n === !1) e.removeAttribute(t);
	else if (e.setAttribute(t, n === !0 ? "" : n), r && !e._$multiple) {
		let t = e.options;
		for (let e = 0; e < t.length; e++) t[e].defaultSelected && (t[e].selected = !0);
	}
	r && (e._$multiple = !0), oi(e, t);
}
function si(e, t, n) {
	if (typeof t == "number" && (t = "" + t), typeof n == "number" && (n = "" + n), pi(e)) {
		e._$classes = t && typeof t == "object" ? hi(t) : void 0;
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
	typeof n == "string" ? (r = {}, e.removeAttribute("class")) : r = e._$classes || hi(n || {}), t = hi(t);
	let i = Object.keys(t), a = Object.keys(r), o, s;
	for (o = 0, s = a.length; o < s; o++) {
		let n = a[o];
		n && n !== "undefined" && !Hr.call(t, n) && e.classList.remove(n);
	}
	for (o = 0, s = i.length; o < s; o++) {
		let n = i[o], a = !!t[n];
		n && n !== "undefined" && r[n] !== a && a && e.classList.add(n);
	}
	e._$classes = t;
}
function ci(e) {
	if (typeof e != "object" || !e) return e;
	if (Array.isArray(e)) return e.map(ci);
	if (e[cr] !== e) return e;
	let t = Reflect.ownKeys(e), n = {};
	for (let r = 0; r < t.length; r++) {
		let i = t[r];
		typeof i == "string" && (n[i] = e[i]);
	}
	return n;
}
function li(e, t) {
	Array.isArray(e) ? e.flat(1e400).forEach((e) => e && e(t)) : e(t);
}
function ui(e, t) {
	let n = An(e);
	n !== void 0 && Mn(() => li(n, t));
}
var di = { scope: !0 }, G = null, fi = null;
function K(e, t, n, r, i) {
	let a = n !== void 0;
	if (a && !r && (r = []), G !== null && (r = G.claimInitial(e, a, r)), typeof t != "function" && (t = yi(t, r, a, !0), typeof t != "function")) {
		vi(e, t, r, n), fi !== null && i && i.host && fi(t, i.host);
		return;
	}
	if (a && r.length === 0) {
		let t = document.createTextNode("");
		e.insertBefore(t, n), r = [t];
	}
	let o = !1;
	V(() => {
		G !== null && (r = G.reclaimRegion(r, e, n));
		let s = yi(t(), r, a, !0), c = o;
		return o = !0, typeof s == "function" ? (V(() => (G !== null && (r = G.reclaimRegion(r, e, n)), yi(s, r, a)), (t) => {
			r = vi(e, t, r, n), fi !== null && i && i.host && fi(r, i.host);
		}, c && !(i && i.schedule) ? {
			...i,
			schedule: !0
		} : i), Ur) : s;
	}, (t) => {
		t !== Ur && (r = vi(e, t, r, n), fi !== null && i && i.host && fi(r, i.host));
	}, t.$s ? i ? {
		...i,
		scope: !0
	} : di : i);
}
function pi(e) {
	return !Fr.hydrating || Fr.isClaiming && !Fr.isClaiming() ? !1 : !e || e.isConnected ? !0 : mi !== null && mi.claimed(e);
}
var mi = null;
function hi(e) {
	if (Array.isArray(e)) {
		let t = {};
		gi(e, t), e = t;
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
function gi(e, t) {
	for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n];
		Array.isArray(r) ? gi(r, t) : typeof r == "object" && r ? Object.assign(t, r) : typeof r != "boolean" && (r || r === 0) && (t[r] = !0);
	}
}
function _i(e, t, n) {
	if (G !== null && G.dedupEvent(e)) return;
	let r = e[Vr], i;
	if (r) {
		if (r === !0 || r === t || !t.contains(r)) return;
		i = r;
	}
	let a = n.owners.size === 1 && n.owners.has(t) ? t : ni(e.target, n)?.owner;
	if (!a || a === i) return;
	e[Vr] = a;
	let o = i || e.target, s = Br + e.type, c = (t, n) => Object.defineProperty(e, t, {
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
		for (; o && l() && !u();) o = ti(o);
	};
	if (i) i === e.target && (o = ti(i)), o && o !== a && d();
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
function vi(e, t, n, r) {
	if (G !== null && pi(e)) {
		if (t && t !== n) {
			let e = Array.isArray(t);
			for (let r of e ? t : [t]) if (r && r.nodeType) {
				if (!pi(r)) return n;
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
	if (G !== null && Fr.hydrating && t && t.length !== 0) {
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
		r === "string" || r === "number" ? e.firstChild.data = t : bi(e, n) ? e.textContent = t : (xi(e, n), e.insertBefore(document.createTextNode(t), e.firstChild));
	} else if (t === void 0) Si(e, n, r);
	else if (t.nodeType) Array.isArray(n) ? Si(e, n, r ?? null, t) : n != null && n.nodeType ? n.parentNode === e ? e.replaceChild(t, n) : e.appendChild(t) : n != null && e.firstChild ? e.replaceChild(t, e.firstChild) : e.appendChild(t), (r || t[B]) && (t[B] = r || e);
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
		t.length === 0 ? Si(e, n, r) : i ? zr(e, n, t, r) : (n != null && Si(e, n), zr(e, [], t));
	}
	return t;
}
function yi(e, t, n, r) {
	if (e = wr(e, {
		skipNonRendered: !0,
		doNotUnwrap: r
	}), r && typeof e == "function") return e;
	if (n && !Array.isArray(e) && (e = [e ?? ""]), G !== null && Fr.hydrating && Array.isArray(e)) for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n], i = t && t[n], a = typeof r;
		(a === "string" || a === "number") && i && i.nodeType === 3 && pi(i) && (e[n] = i);
	}
	return e;
}
function bi(e, t) {
	if (t == null) return !0;
	if (Array.isArray(t)) return t.length ? e.firstChild === t[0] && e.lastChild === t[t.length - 1] : e.firstChild === null;
	if (t === "") return e.firstChild === null;
	if (t.nodeType) return e.firstChild === t && e.lastChild === t;
	let n = e.firstChild;
	return n !== null && n.nodeType === 3 && e.lastChild === n;
}
function xi(e, t) {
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
function Si(e, t, n, r) {
	if (n === void 0) return bi(e, t) ? e.textContent = "" : xi(e, t);
	if (t.length) {
		let i = !1;
		for (let a = t.length - 1; a >= 0; a--) {
			let o = t[a];
			if (r !== o) {
				let t = o[B], s = o.parentNode === e && (!t || t === (n || e));
				r && !i && !a ? s ? e.replaceChild(r, o) : e.insertBefore(r, n) : s && o.remove();
			} else i = !0;
		}
	} else r && e.insertBefore(r, n);
	r && (n || r[B]) && (r[B] = n || e);
}
// icons/openai.svg
var Ci = "data:image/svg+xml,%3c!--%20https://openai.com/favicon.svg%20--%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='28%2028%20124%20124'%20fill='white'%3e%3cpath%20d='M75.91%2073.628V62.232c0-.96.36-1.68%201.199-2.16l22.912-13.194c3.119-1.8%206.838-2.639%2010.676-2.639%2014.394%200%2023.511%2011.157%2023.511%2023.032%200%20.839%200%201.799-.12%202.758l-23.752-13.914c-1.439-.84-2.879-.84-4.318%200L75.91%2073.627Zm53.499%2044.383v-27.23c0-1.68-.72-2.88-2.159-3.719L97.142%2069.55l9.836-5.638c.839-.48%201.559-.48%202.399%200l22.912%2013.195c6.598%203.839%2011.035%2011.995%2011.035%2019.912%200%209.116-5.397%2017.513-13.915%2020.992v.001Zm-60.577-23.99-9.836-5.758c-.84-.48-1.2-1.2-1.2-2.16v-26.39c0-12.834%209.837-22.55%2023.152-22.55%205.039%200%209.716%201.679%2013.676%204.678L70.993%2055.516c-1.44.84-2.16%202.039-2.16%203.719v34.787-.002Zm21.173%2012.234L75.91%2098.339V81.546l14.095-7.917%2014.094%207.917v16.793l-14.094%207.916Zm9.056%2036.467c-5.038%200-9.716-1.68-13.675-4.678l23.631-13.676c1.439-.839%202.159-2.038%202.159-3.718V85.863l9.956%205.757c.84.48%201.2%201.2%201.2%202.16v26.389c0%2012.835-9.957%2022.552-23.27%2022.552v.001Zm-28.43-26.75L47.72%20102.778c-6.599-3.84-11.036-11.996-11.036-19.913%200-9.236%205.518-17.513%2014.034-20.992v27.35c0%201.68.72%202.879%202.16%203.718l29.989%2017.393-9.837%205.638c-.84.48-1.56.48-2.399%200Zm-1.318%2019.673c-13.555%200-23.512-10.196-23.512-22.792%200-.959.12-1.919.24-2.879l23.63%2013.675c1.44.84%202.88.84%204.32%200l30.108-17.392v11.395c0%20.96-.361%201.68-1.2%202.16l-22.912%2013.194c-3.119%201.8-6.837%202.639-10.675%202.639Zm29.748%2014.274c14.515%200%2026.63-10.316%2029.39-23.991%2013.434-3.479%2022.071-16.074%2022.071-28.91%200-8.396-3.598-16.553-10.076-22.43.6-2.52.96-5.039.96-7.557%200-17.153-13.915-29.99-29.989-29.99-3.239%200-6.358.48-9.477%201.56-5.398-5.278-12.835-8.637-20.992-8.637-14.515%200-26.63%2010.316-29.39%2023.991-13.434%203.48-22.07%2016.074-22.07%2028.91%200%208.396%203.598%2016.553%2010.075%2022.431-.6%202.519-.96%205.038-.96%207.556%200%2017.154%2013.915%2029.989%2029.99%2029.989%203.238%200%206.357-.479%209.476-1.559%205.397%205.278%2012.835%208.637%2020.992%208.637Z'/%3e%3c/svg%3e", wi = "data:image/svg+xml,%3c!--%20https://claude.com/icon.svg%20--%3e%3csvg%20width='248'%20height='248'%20viewBox='0%200%20248%20248'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M52.4285%20162.873L98.7844%20136.879L99.5485%20134.602L98.7844%20133.334H96.4921L88.7237%20132.862L62.2346%20132.153L39.3113%20131.207L17.0249%20130.026L11.4214%20128.844L6.2%20121.873L6.7094%20118.447L11.4214%20115.257L18.171%20115.847L33.0711%20116.911L55.485%20118.447L71.6586%20119.392L95.728%20121.873H99.5485L100.058%20120.337L98.7844%20119.392L97.7656%20118.447L74.5877%20102.732L49.4995%2086.1905L36.3823%2076.62L29.3779%2071.7757L25.8121%2067.2858L24.2839%2057.3608L30.6515%2050.2716L39.3113%2050.8623L41.4763%2051.4531L50.2636%2058.1879L68.9842%2072.7209L93.4357%2090.6804L97.0015%2093.6343L98.4374%2092.6652L98.6571%2091.9801L97.0015%2089.2625L83.757%2065.2772L69.621%2040.8192L63.2534%2030.6579L61.5978%2024.632C60.9565%2022.1032%2060.579%2020.0111%2060.579%2017.4246L67.8381%207.49965L71.9133%206.19995L81.7193%207.49965L85.7946%2011.0443L91.9074%2024.9865L101.714%2046.8451L116.996%2076.62L121.453%2085.4816L123.873%2093.6343L124.764%2096.1155H126.292V94.6976L127.566%2077.9197L129.858%2057.3608L132.15%2030.8942L132.915%2023.4505L136.608%2014.4708L143.994%209.62643L149.725%2012.344L154.437%2019.0788L153.8%2023.4505L150.998%2041.6463L145.522%2070.1215L141.957%2089.2625H143.994L146.414%2086.7813L156.093%2074.0206L172.266%2053.698L179.398%2045.6635L187.803%2036.802L193.152%2032.5484H203.34L210.726%2043.6549L207.415%2055.1159L196.972%2068.3492L188.312%2079.5739L175.896%2096.2095L168.191%20109.585L168.882%20110.689L170.738%20110.53L198.755%20104.504L213.91%20101.787L231.994%2098.7149L240.144%20102.496L241.036%20106.395L237.852%20114.311L218.495%20119.037L195.826%20123.645L162.07%20131.592L161.696%20131.893L162.137%20132.547L177.36%20133.925L183.855%20134.279H199.774L229.447%20136.524L237.215%20141.605L241.8%20147.867L241.036%20152.711L229.065%20158.737L213.019%20154.956L175.45%20145.977L162.587%20142.787H160.805V143.85L171.502%20154.366L191.242%20172.089L215.82%20195.011L217.094%20200.682L213.91%20205.172L210.599%20204.699L188.949%20188.394L180.544%20181.069L161.696%20165.118H160.422V166.772L164.752%20173.152L187.803%20207.771L188.949%20218.405L187.294%20221.832L181.308%20223.959L174.813%20222.777L161.187%20203.754L147.305%20182.486L136.098%20163.345L134.745%20164.2L128.075%20235.42L125.019%20239.082L117.887%20241.8L111.902%20237.31L108.718%20229.984L111.902%20215.452L115.722%20196.547L118.779%20181.541L121.58%20162.873L123.291%20156.636L123.14%20156.219L121.773%20156.449L107.699%20175.752L86.304%20204.699L69.3663%20222.777L65.291%20224.431L58.2867%20220.768L58.9235%20214.27L62.8713%20208.48L86.304%20178.705L100.44%20160.155L109.551%20149.507L109.462%20147.967L108.959%20147.924L46.6977%20188.512L35.6182%20189.93L30.7788%20185.44L31.4156%20178.115L33.7079%20175.752L52.4285%20162.873Z'%20fill='%23D97757'/%3e%3c/svg%3e", Ti = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20id='Ebene_1'%20xmlns='http://www.w3.org/2000/svg'%20version='1.1'%20viewBox='0%200%20466.73%20532.09'%3e%3c!--%20Generator:%20Adobe%20Illustrator%2029.6.1,%20SVG%20Export%20Plug-In%20.%20SVG%20Version:%202.1.1%20Build%209)%20--%3e%3cdefs%3e%3cstyle%3e%20.st0%20{%20fill:%20%23edecec;%20}%20%3c/style%3e%3c/defs%3e%3cpath%20class='st0'%20d='M457.43,125.94L244.42,2.96c-6.84-3.95-15.28-3.95-22.12,0L9.3,125.94c-5.75,3.32-9.3,9.46-9.3,16.11v247.99c0,6.65,3.55,12.79,9.3,16.11l213.01,122.98c6.84,3.95,15.28,3.95,22.12,0l213.01-122.98c5.75-3.32,9.3-9.46,9.3-16.11v-247.99c0-6.65-3.55-12.79-9.3-16.11h-.01ZM444.05,151.99l-205.63,356.16c-1.39,2.4-5.06,1.42-5.06-1.36v-233.21c0-4.66-2.49-8.97-6.53-11.31L24.87,145.67c-2.4-1.39-1.42-5.06,1.36-5.06h411.26c5.84,0,9.49,6.33,6.57,11.39h-.01Z'/%3e%3c/svg%3e", Ei = "data:image/svg+xml,%3c!--%20https://grok.com/images/favicon.svg%20--%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='52%2052%20408%20408'%20fill='white'%3e%3cpath%20d='M210.484%20312.759L343.465%20210.383C349.984%20205.364%20359.302%20207.322%20362.408%20215.117C378.758%20256.231%20371.454%20305.64%20338.925%20339.563C306.397%20373.487%20261.137%20380.927%20219.768%20363.983L174.577%20385.803C239.394%20432.008%20318.104%20420.581%20367.289%20369.251C406.303%20328.564%20418.386%20273.104%20407.088%20223.091L407.19%20223.198C390.807%20149.726%20411.218%20120.359%20453.03%2060.3072C454.02%2058.8833%20455.01%2057.4595%20456%2056L400.978%20113.382V113.204L210.45%20312.794'/%3e%3cpath%20d='M183.042%20337.641C136.519%20291.294%20144.54%20219.567%20184.236%20178.203C213.59%20147.59%20261.683%20135.096%20303.666%20153.464L348.755%20131.75C340.632%20125.627%20330.221%20119.042%20318.275%20114.414C264.277%2091.2407%20199.63%20102.774%20155.735%20148.516C113.513%20192.549%20100.236%20260.254%20123.036%20318.027C140.069%20361.206%20112.148%20391.748%2084.0229%20422.575C74.0561%20433.503%2064.0553%20444.431%2056%20456L183.007%20337.677'/%3e%3c/svg%3e", Di = "data:image/svg+xml,%3c!--%20https://antigravity.google/favicon.svg%20--%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='24%2023%2088%2088'%20fill='none'%3e%3cg%20transform='translate(12%2010)'%3e%3cpath%20d='M89.6992%2093.695C94.3659%2097.195%20101.366%2094.8617%2094.9492%2088.445C75.6992%2069.7783%2079.7825%2018.445%2055.8659%2018.445C31.9492%2018.445%2036.0325%2069.7783%2016.7825%2088.445C9.78251%2095.445%2017.3658%2097.195%2022.0325%2093.695C40.1159%2081.445%2038.9492%2059.8617%2055.8659%2059.8617C72.7825%2059.8617%2071.6159%2081.445%2089.6992%2093.695Z'%20fill='%233186FF'/%3e%3cmask%20id='ag_fav_m'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='13'%20y='18'%20width='85'%20height='78'%3e%3cpath%20d='M89.6992%2093.695C94.3659%2097.195%20101.366%2094.8617%2094.9492%2088.445C75.6992%2069.7783%2079.7825%2018.445%2055.8659%2018.445C31.9492%2018.445%2036.0325%2069.7783%2016.7825%2088.445C9.78251%2095.445%2017.3658%2097.195%2022.0325%2093.695C40.1159%2081.445%2038.9492%2059.8617%2055.8659%2059.8617C72.7825%2059.8617%2071.6159%2081.445%2089.6992%2093.695Z'%20fill='black'/%3e%3c/mask%3e%3cg%20mask='url(%23ag_fav_m)'%3e%3cg%20filter='url(%23ag_fav_f0)'%3e%3cellipse%20cx='22.7873'%20cy='26.8098'%20rx='22.7873'%20ry='26.8098'%20transform='matrix(-0.112784%200.99362%20-0.99362%20-0.112781%2066.2473%20-15.5344)'%20fill='%23FFE432'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f1)'%3e%3cellipse%20cx='96.491'%20cy='35.1231'%20rx='29.5007'%20ry='30.1492'%20transform='rotate(76.9243%2096.491%2035.1231)'%20fill='%23FC413D'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f2)'%3e%3cellipse%20cx='9.02988'%20cy='41.6647'%20rx='30.832'%20ry='39.9417'%20transform='rotate(74.1257%209.02988%2041.6647)'%20fill='%2300B95C'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f3)'%3e%3cellipse%20cx='11.2212'%20cy='42.8915'%20rx='30.22'%20ry='33.2695'%20transform='rotate(45.6065%2011.2212%2042.8915)'%20fill='%2300B95C'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f4)'%3e%3cellipse%20cx='75.7546'%20cy='104.822'%20rx='29.0177'%20ry='27.943'%20transform='rotate(76.9243%2075.7546%20104.822)'%20fill='%233186FF'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f5)'%3e%3cellipse%20cx='33.5661'%20cy='35.4043'%20rx='33.5661'%20ry='35.4043'%20transform='matrix(-0.409539%200.912293%20-0.912294%20-0.409537%20101.25%20-15.1674)'%20fill='%23FBBC04'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f6)'%3e%3cpath%20d='M2.56802%20149.695C-15.8116%20142.48%2015.5987%2083.1163%2023.4093%2063.2203C31.22%2043.3244%2052.4514%2033.0447%2070.831%2040.26C89.2107%2047.4753%20110.996%2087.2162%20103.185%20107.112C95.3742%20127.008%2020.9477%20156.91%202.56802%20149.695Z'%20fill='%233186FF'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f7)'%3e%3cpath%20d='M113.934%2075.8079C109.013%2081.5509%2096.1724%2078.6224%2085.253%2069.2667C74.3335%2059.911%2069.4704%2047.6711%2074.391%2041.928C79.3116%2036.185%2092.1525%2039.1136%20103.072%2048.4692C113.991%2057.8249%20118.855%2070.0648%20113.934%2075.8079Z'%20fill='%23749BFF'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f8)'%3e%3cellipse%20cx='92.611'%20cy='23.7962'%20rx='44.2411'%20ry='27.5016'%20transform='rotate(34.0763%2092.611%2023.7962)'%20fill='%23FC413D'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f9)'%3e%3cellipse%20cx='23.4949'%20cy='29.5887'%20rx='23.7071'%20ry='13.7869'%20transform='rotate(112.516%2023.4949%2029.5887)'%20fill='%23FFEE48'/%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='ag_fav_f0'%20x='2.49348'%20y='-26.5423'%20width='69.0899'%20height='61.2525'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='3.89034'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f1'%20x='28.7524'%20y='-32.0333'%20width='135.477'%20height='134.313'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='18.8078'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f2'%20x='-62.2884'%20y='-21.9253'%20width='142.637'%20height='127.18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='15.9884'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f3'%20x='-52.5697'%20y='-20.8346'%20width='127.582'%20height='127.452'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='15.9884'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f4'%20x='17.3619'%20y='45.4646'%20width='116.786'%20height='118.715'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='15.1937'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f5'%20x='-7.44765'%20y='-60.4737'%20width='125.303'%20height='122.858'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='13.7698'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f6'%20x='-27.7086'%20y='13.3597'%20width='157.119'%20height='162.029'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='12.297'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f7'%20x='50.4638'%20y='16.981'%20width='87.3973'%20height='83.7738'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11.0036'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f8'%20x='34.2604'%20y='-28.457'%20width='116.701'%20height='104.506'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='9.29385'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f9'%20x='-15.1522'%20y='-15.9493'%20width='77.2941'%20height='91.076'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11.5027'/%3e%3c/filter%3e%3c/defs%3e%3c/svg%3e", Oi = "data:image/svg+xml,%3c!--%20https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg%20--%3e%3csvg%20width='28'%20height='28'%20viewBox='0%200%2028%2028'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M14%2028C14%2026.0633%2013.6267%2024.2433%2012.88%2022.54C12.1567%2020.8367%2011.165%2019.355%209.905%2018.095C8.645%2016.835%207.16333%2015.8433%205.46%2015.12C3.75667%2014.3733%201.93667%2014%200%2014C1.93667%2014%203.75667%2013.6383%205.46%2012.915C7.16333%2012.1683%208.645%2011.165%209.905%209.905C11.165%208.645%2012.1567%207.16333%2012.88%205.46C13.6267%203.75667%2014%201.93667%2014%200C14%201.93667%2014.3617%203.75667%2015.085%205.46C15.8317%207.16333%2016.835%208.645%2018.095%209.905C19.355%2011.165%2020.8367%2012.1683%2022.54%2012.915C24.2433%2013.6383%2026.0633%2014%2028%2014C26.0633%2014%2024.2433%2014.3733%2022.54%2015.12C20.8367%2015.8433%2019.355%2016.835%2018.095%2018.095C16.835%2019.355%2015.8317%2020.8367%2015.085%2022.54C14.3617%2024.2433%2014%2026.0633%2014%2028Z'%20fill='url(%23paint0_radial_16771_53212)'/%3e%3cdefs%3e%3cradialGradient%20id='paint0_radial_16771_53212'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(2.77876%2011.3795)%20rotate(18.6832)%20scale(29.8025%20238.737)'%3e%3cstop%20offset='0.0671246'%20stop-color='%239168C0'/%3e%3cstop%20offset='0.342551'%20stop-color='%235684D1'/%3e%3cstop%20offset='0.672076'%20stop-color='%231BA1E3'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e", ki = /* @__PURE__ */ U("<svg width=16 height=16 viewBox=\"0 0 24 24\"fill=none stroke=currentColor stroke-width=1.7 stroke-linecap=round stroke-linejoin=round aria-hidden=true><path>"), Ai = /* @__PURE__ */ U("<div class=provider><input type=hidden name=provider><input type=hidden name=model><button id=model-trigger type=button class=trigger aria-haspopup=dialog aria-controls=model-menu><img alt width=17 height=17><span></span></button><div id=model-menu role=dialog aria-label=\"Select model\"><div class=sources role=group aria-label=Providers></div><div class=model-content><div class=search><input id=model-search role=combobox aria-label=\"Search models\"placeholder=\"Search models…\"autocomplete=off aria-controls=model-list></div><ul role=listbox id=model-list aria-label=Models><!><!>"), ji = /* @__PURE__ */ U("<button type=button><img width=21 height=21 alt>"), Mi = /* @__PURE__ */ U("<li role=option><img width=17 height=17 alt><span>"), Ni = /* @__PURE__ */ U("<li class=hint>"), Pi = /* @__PURE__ */ U("<svg class=terrain aria-hidden=true viewBox=\"0 0 600 120\"><defs><linearGradient id=silver><stop stop-color=#777 stop-opacity=0></stop><stop offset=.24 stop-color=#666></stop><stop offset=.53 stop-color=#dedede></stop><stop offset=.76 stop-color=#777></stop><stop offset=1 stop-color=#888 stop-opacity=0>"), Fi = /* @__PURE__ */ U("<svg><polyline fill=none stroke=url(#silver) stroke-width=.85></svg>", 2), Ii = /* @__PURE__ */ U("<svg><animate attributeName=points dur=14s repeatCount=indefinite></svg>", 2), Li = /* @__PURE__ */ U("<form class=setup><h1>What should we optimize?</h1><div class=composer><textarea name=objective aria-label=Objective required rows=3 placeholder=\"Describe what you want to improve…\"></textarea><div class=tools><div class=limit><button type=button aria-label=\"Fewer iterations\"></button><label><input aria-label=Iterations name=experiments type=number min=1 required><span></span></label><button type=button aria-label=\"More iterations\"></button></div><button class=primary title=\"Draft plan (Cmd or Ctrl + Enter)\"><!><!>"), Ri = /* @__PURE__ */ U("<div class=plot>"), zi = /* @__PURE__ */ U("<svg viewBox=\"0 0 900 176\"role=img aria-label=\"Measured score by iteration\"><path d=\"M10 22H890 M10 88H890 M10 154H890\"stroke=currentColor stroke-dasharray=\"3 5\"></path><polyline fill=none stroke=var(--trace) stroke-width=2.5>"), Bi = /* @__PURE__ */ U("<span>Waiting for baseline"), Vi = /* @__PURE__ */ U("<svg><circle r=4 fill=var(--trace)><title> · <!></svg>", 2), Hi = /* @__PURE__ */ U("<section class=heading><div><small><!> <!></small><h1></h1></div><button class=primary>"), Ui = /* @__PURE__ */ U("<section class=card><div class=stats><div><small>Best · </small><strong></strong></div><div><small>Baseline</small><strong></strong></div><div><small>Gain</small><strong></strong></div><div><small>Elapsed</small><strong></strong></div></div><footer><span> · <!></span><span>"), Wi = /* @__PURE__ */ U("<nav><button>Archive"), Gi = /* @__PURE__ */ U("<h2>Iterations <span> / <!>"), Ki = /* @__PURE__ */ U("<p>"), qi = /* @__PURE__ */ U("<button>"), Ji = /* @__PURE__ */ U("<p>No completed iterations yet."), Yi = /* @__PURE__ */ U("<button class=row><span>#</span><b></b><span></span><em>"), Xi = /* @__PURE__ */ U("<section class=review><h3></h3><dl><dt>Model</dt><dd> · <!></dd><dt>Goal</dt><dd> <!><!></dd><dt>Budget</dt><dd> · <!></dd><dt>Sampling</dt><dd> · <!></dd><dt>Metric</dt><dd><code></code></dd><dt>Checks</dt><dd></dd><dt>Protected</dt><dd></dd></dl><details><summary>Full plan</summary><pre>"), Zi = /* @__PURE__ */ U("<dt>Setup"), Qi = /* @__PURE__ */ U("<dd><code>"), $i = /* @__PURE__ */ U("<code>"), ea = /* @__PURE__ */ U("<dialog><header><h2></h2><button>Close</button></header><!><footer><!><!>"), ta = /* @__PURE__ */ U("<pre>"), na = /* @__PURE__ */ U("<p role=alert>"), ra = /* @__PURE__ */ U("<button>Revise"), ia = /* @__PURE__ */ U("<button class=primary>"), aa = /* @__PURE__ */ U("<button class=primary>Apply changes"), oa = /* @__PURE__ */ U("<header class=mast data-tauri-drag-region=deep><b><svg width=29 height=22 viewBox=\"-1 0 34 24\"fill=none stroke=currentColor stroke-width=3.3 aria-hidden=true><path d=\"M16 12C13 8 11 5.5 7.5 5.5a6.5 6.5 0 1 0 0 13C14 18.5 18 5.5 24.5 5.5a6.5 6.5 0 1 1 0 13C21 18.5 19 16 16 12Z\"></path></svg>Looper"), sa = /* @__PURE__ */ U("<div class=context><span></span><div>"), ca = /* @__PURE__ */ U("<button type=button class=\"context project\"data-tauri-drag-region=false title=\"Open repository\"aria-keyshortcuts=\"Meta+O Control+O\"><span></span><!>"), la = /* @__PURE__ */ U("<section class=\"setup welcome\"><h1>Choose a repository</h1><button type=button class=primary>Open repository<kbd>"), ua = /* @__PURE__ */ U("<p>Connecting…"), da = {
	run: "Start run",
	stop: "Stop",
	resume: "Resume",
	diff: "Review changes",
	plan: "Review plan"
}, fa = (e) => e == null ? "—" : e.toLocaleString("en-US", { maximumSignificantDigits: 6 }), [q, pa] = R(), [J, ma] = R(""), [ha, ga] = R(""), [_a, va] = R(""), [Y, ya] = R(), X = () => q().run, Z = () => q().plan, ba = Or(() => q()?.records.toReversed() ?? []), Q = window.__TAURI__?.core.invoke, [xa, Sa] = R(!1);
async function Ca() {
	if (!(!Q || xa() || J() || Y())) {
		Sa(!0), ga("");
		try {
			await Q("choose_repository") && (pa(null), await Ta());
		} catch (e) {
			ga(String(e));
		} finally {
			Sa(!1);
		}
	}
}
async function wa(e) {
	if (Q) try {
		return await Q("dashboard", { args: e ?? null });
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
async function Ta() {
	try {
		pa(await wa()), va("");
	} catch (e) {
		va("Dashboard disconnected · " + e.message);
	}
}
async function Ea(e, ...t) {
	ma(e), ga("");
	try {
		let n = await wa(t), [r] = t;
		[
			"plan",
			"init",
			"revise"
		].includes(r) ? ya({
			title: "Evaluation plan",
			plan: n.plan,
			digest: n.digest
		}) : [
			"run",
			"resume",
			"stop",
			"archive",
			"approve"
		].includes(r) ? ya() : ya({
			title: e,
			text: r === "diff" ? n.patch || "No changes" : typeof n == "string" ? n || "No changes" : JSON.stringify(n, null, 2),
			apply: r === "diff" && n.patch && n.revision
		});
	} catch (e) {
		ga(e.message);
	} finally {
		await Ta(), ma("");
	}
}
var Da = {
	search: "M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6",
	folder: "M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",
	check: "m5 12 4 4 10-10",
	down: "m6 9 6 6 6-6",
	forward: "M4 12h16m-7-7 7 7-7 7",
	tune: "M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
	minus: "M5 12h14",
	plus: "M5 12h14M12 5v14"
};
function $(e) {
	var t = ki(), n = t.firstChild;
	return V(() => Da[e.name], (e) => {
		W(n, "d", e);
	}), t;
}
function Oa(e, t = "#efefef") {
	return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${t}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="${e}"/></svg>`);
}
var ka = Oa("M5 4v16M19 4L5 15M10 11l9 9"), Aa = Oa("M5 5h14L5 19h14M4 12h16"), ja = Oa("M3 6q9 0 9 9q0-9 9-9M3 12l9 8 9-8", "#5596ff"), Ma = Oa("M12 12C3-5-3 26 9 16L15 8C27-2 21 29 12 12Z", "#448aff"), Na = [
	{
		id: "codex",
		name: "Codex",
		image: Ci
	},
	{
		id: "claude",
		name: "Claude",
		image: wi
	},
	{
		id: "grok",
		name: "Grok Build",
		image: Ti
	},
	{
		id: "antigravity",
		name: "Antigravity",
		image: Di
	}
], Pa = {
	gpt: Ci,
	claude: wi,
	gemini: Oi,
	grok: Ei,
	composer: Ti,
	kimi: ka,
	glm: Aa,
	deepseek: ja,
	muse: Ma
}, [Fa, Ia] = R({}), La = /* @__PURE__ */ new Set();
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
			let e = Q ? await Q("models", { provider: t }) : await fetch("/api/models/" + t).then((e) => e.ok ? e.json() : []);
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
	let [e, t] = R({
		provider: "codex",
		model: ""
	}), [n, r] = R("codex"), [i, a] = R(""), [o, s] = R(!1), [c, l] = R(0), u = () => Na.find((t) => t.id === e().provider), d = Or(() => {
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
		let t = p().getBoundingClientRect(), n = window.visualViewport, r = n?.offsetTop ?? 0, i = r + (n?.height ?? document.documentElement.clientHeight), a = document.querySelector(".native.mac .mast")?.getBoundingClientRect().bottom ?? 0, o = t.top - Math.max(r, a) - 18, s = i - t.bottom - 18, c = o > s && s < 340;
		e.style.left = Math.max(10, Math.min(t.left, document.documentElement.clientWidth - e.offsetWidth - 10)) + "px", e.style.top = (c ? t.top - 7 : t.bottom + 7) + "px", e.style.transform = c ? "translateY(-100%)" : "none", e.style.height = Math.max(0, Math.min(340, c ? o : s)) + "px";
	}, _ = (e) => {
		s(!1), e && p().focus({ preventScroll: !0 });
	}, v = () => {
		let e = document.getElementById("model-row-" + f());
		if (!e) return;
		let t = e.parentElement;
		e.offsetTop < t.scrollTop ? t.scrollTop = e.offsetTop : e.offsetTop + e.offsetHeight > t.scrollTop + t.clientHeight && (t.scrollTop = e.offsetTop + e.offsetHeight - t.clientHeight);
	}, y = (t) => {
		r(t.id), a(""), l(0), Ba(t), pr(() => {
			g(), h().focus({ preventScroll: !0 }), document.getElementById("model-list").scrollTop = 0, t.id === e().provider && (l(Math.max(0, d().findIndex((t) => t.id === e().model))), pr(v));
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
		n == null || t < 0 || i() && ["Home", "End"].includes(e.key) || (e.preventDefault(), l(n), pr(v));
	};
	pr(() => {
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
	var S = Ai(), ee = S.firstChild, C = ee.nextSibling, w = C.nextSibling, te = w.firstChild, T = te.nextSibling, ne = w.nextSibling, re = ne.firstChild, ie = re.nextSibling.firstChild, ae = ie.firstChild, oe = ie.nextSibling, se = oe.firstChild, ce = se.nextSibling;
	return w._$$click = () => {
		o() ? _(!0) : (s(!0), y(u()));
	}, K(T, (() => {
		var t = H(() => !!e().model);
		return () => t() ? za(e()) : u().name + " default";
	})()), K(w, z($, { name: "down" }), null), ne._$$keydown = (e) => {
		e.key === "Escape" && _(!0);
	}, K(re, z(Mr, {
		each: Na,
		children: (e) => (() => {
			var t = ji(), r = t.firstChild;
			return t._$$click = () => y(e), V(() => ({
				e: e.name,
				t: e.name,
				a: n() === e.id,
				o: e.image
			}), ({ e, t: n, a: i, o: a }, o) => {
				e !== o?.e && W(t, "title", e), n !== o?.t && W(t, "aria-label", n), i !== o?.a && W(t, "aria-pressed", i), a !== o?.o && W(r, "src", a);
			}), t;
		})()
	})), K(ie, z($, { name: "search" }), ae), ae._$$keydown = x, ae._$$input = (e) => {
		a(e.currentTarget.value), l(0), document.getElementById("model-list").scrollTop = 0;
	}, K(oe, z(Mr, {
		get each() {
			return d();
		},
		children: (t, r) => (() => {
			var i = Mi(), a = i.firstChild, o = a.nextSibling;
			return i._$$click = () => b(t), i._$$mousedown = (e) => e.preventDefault(), i._$$mousemove = () => l(r()), K(o, () => t.name), K(i, (() => {
				var r = H(() => e().provider === n() && t.id === e().model);
				return () => r() ? z($, { name: "check" }) : void 0;
			})(), null), V(() => ({
				e: "model-row-" + r(),
				t: e().provider === n() && t.id === e().model,
				a: ci(f() === r() ? "active" : ""),
				o: t.id || t.name,
				i: t.image
			}), ({ e, t, a: n, o: r, i: o }, s) => {
				e !== s?.e && W(i, "id", e), t !== s?.t && W(i, "aria-selected", t), si(i, n, s?.a), r !== s?.o && W(i, "title", r), o !== s?.i && W(a, "src", o);
			}), i;
		})()
	}), se), K(oe, (() => {
		var e = H(() => !(Fa()[n()] && Fa()[n()].length && d().length));
		return () => e() ? (() => {
			var e = Ni();
			return K(e, (() => {
				var e = H(() => !Fa()[n()]);
				return () => e() ? "Loading models…" : Fa()[n()].length ? "No matching models" : "No catalog available. Enter a model ID above.";
			})()), e;
		})() : void 0;
	})(), ce), V(() => ({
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
		l: Pr()
	}), ({ e, t, a: n, o: r, i, n: a, s: o, h: s, r: c, d: l, l: u }, d) => {
		e === d?.e && u || (ee.value = e ?? ""), t === d?.t && u || (C.value = t ?? ""), n !== d?.a && W(w, "aria-expanded", n), r !== d?.o && W(w, "aria-label", r), i !== d?.i && W(w, "title", i), a !== d?.n && W(te, "src", a), o !== d?.s && W(ne, "hidden", o), s !== d?.h && W(ae, "aria-expanded", s), c !== d?.r && W(ae, "aria-activedescendant", c), l === d?.d && u || (ae.value = l ?? "");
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
	let e = matchMedia("(prefers-reduced-motion: reduce)"), [t, n] = R(!e.matches);
	pr(() => {
		let t = () => n(!e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	});
	let r = Array.from({ length: 28 }, (e, t) => t / 27);
	var i = Pi();
	return K(i, z(Mr, {
		each: r,
		children: (e, n) => (() => {
			var r = Fi();
			return K(r, (() => {
				var n = H(() => !!(t() && e < 1));
				return () => n() ? (() => {
					var t = Ii();
					return V(() => Array.from({ length: 25 }, (t, n) => Ua(e, n * Math.PI / 12)).join(";"), (e) => {
						W(t, "values", e);
					}), t;
				})() : void 0;
			})()), V(() => ({
				e: Ua(e),
				t: .88 - n() * .028
			}), ({ e, t }, n) => {
				e !== n?.e && W(r, "points", e), t !== n?.t && W(r, "opacity", t);
			}), r;
		})()
	}), null), i;
}
function Ga() {
	let [e, t] = R("20"), n = (e) => t((t) => String(Math.max(1, Number(t) + e)));
	var r = Li(), i = r.firstChild, a = i.nextSibling.firstChild, o = a.nextSibling, s = o.firstChild, c = s.firstChild, l = c.nextSibling, u = l.firstChild, d = u.nextSibling, f = l.nextSibling, p = s.nextSibling, m = p.firstChild, h = m.nextSibling;
	return r.addEventListener("submit", (e) => {
		e.preventDefault();
		let t = new FormData(e.currentTarget), n = [
			"--provider",
			t.get("provider"),
			"--experiments",
			t.get("experiments")
		], r = t.get("model").trim();
		r && n.push("--model", r), Ea("Drafting plan", "init", ...n, "--", t.get("objective"));
	}), K(r, z(Wa, {}), i), a._$$keydown = (e) => {
		e.key === "Enter" && (e.metaKey || e.ctrlKey) && !e.isComposing && !J() && (e.preventDefault(), e.currentTarget.form.requestSubmit());
	}, K(o, z(Ha, {}), s), c._$$click = () => n(-1), K(c, z($, { name: "minus" })), u._$$input = (e) => t(e.currentTarget.value), K(d, () => e() === "1" ? "Iteration" : "Iterations"), f._$$click = () => n(1), K(f, z($, { name: "plus" })), K(p, () => J() || "Draft plan", m), K(p, z($, { name: "forward" }), h), V(() => ({
		e: Number(e()) <= 1,
		t: e(),
		a: !!J(),
		o: Pr()
	}), ({ e, t, a: n, o: r }, i) => {
		e !== i?.e && W(c, "disabled", e), t === i?.t && r || (u.value = t ?? ""), n !== i?.a && W(p, "disabled", n);
	}), r;
}
function Ka() {
	let e = Or(() => {
		let e = [X().initial?.mean, ...q().records.map((e) => e.reading?.mean)], t = e.filter(Number.isFinite), n = Math.min(...t), r = Math.max(...t);
		return e.flatMap((t, i) => t == null ? [] : [{
			index: i,
			value: t,
			x: 10 + i * 880 / Math.max(1, e.length - 1),
			y: r === n ? 88 : 154 - 132 * (t - n) / (r - n)
		}]);
	});
	var t = Ri();
	return K(t, (() => {
		var t = H(() => !!e().length);
		return () => t() ? (() => {
			var t = zi(), n = t.firstChild.nextSibling;
			return K(t, z(Mr, {
				get each() {
					return e();
				},
				children: (e) => (() => {
					var t = Vi(), n = t.firstChild, r = n.firstChild, i = r.nextSibling;
					return K(n, (() => {
						var t = H(() => !!e.index);
						return () => t() ? "#" + e.index : "Baseline";
					})(), r), K(n, () => fa(e.value), i), V(() => ({
						e: e.x,
						t: e.y
					}), ({ e, t: n }, r) => {
						e !== r?.e && W(t, "cx", e), n !== r?.t && W(t, "cy", n);
					}), t;
				})()
			}), null), V(() => e().map((e) => e.x + "," + e.y).join(" "), (e) => {
				W(n, "points", e);
			}), t;
		})() : Bi();
	})()), t;
}
function qa() {
	let e = () => q().action;
	return [
		(() => {
			var t = Hi(), n = t.firstChild, r = n.firstChild, i = r.firstChild, a = i.nextSibling, o = a.nextSibling, s = r.nextSibling, c = n.nextSibling;
			return K(r, (() => {
				var e = H(() => !!Z().agents.experiment.model);
				return () => e() ? za(Z().agents.experiment) + " · " : Z().agents.experiment.model;
			})(), i), K(r, () => X().status || "Draft", a), K(r, (() => {
				var e = H(() => !!X().phase);
				return () => e() ? " · " + X().phase : X().phase;
			})(), o), K(s, () => Z().objective), c._$$click = () => Ea(da[e()], e()), K(c, () => J() || da[e()]), V(() => !!J(), (e) => {
				W(c, "disabled", e);
			}), t;
		})(),
		H(() => H(() => !!X().message)() ? (() => {
			var e = Ki();
			return K(e, () => X().message), e;
		})() : void 0),
		(() => {
			var e = Ui(), t = e.firstChild, n = t.firstChild, r = n.firstChild, i = r.nextSibling, a = n.nextSibling, o = a.firstChild.nextSibling, s = a.nextSibling, c = s.firstChild.nextSibling, l = s.nextSibling.firstChild.nextSibling, u = t.nextSibling, d = u.firstChild, f = d.firstChild, p = f.nextSibling, m = d.nextSibling;
			return K(r, () => Z().method.unit, null), K(i, () => fa(X().score?.mean)), K(o, () => fa(X().initial?.mean)), K(c, () => q().gain), K(l, () => q().elapsed), K(e, z(Ka, {}), u), K(d, () => Z().method.direction, f), K(d, () => Z().method.unit, p), K(m, (() => {
				var e = H(() => Z().method.target != null);
				return () => e() && "Target " + fa(Z().method.target);
			})()), e;
		})(),
		(() => {
			var e = Wi(), t = e.firstChild;
			return K(e, z(Mr, {
				each: [
					"Plan",
					"Journal",
					"Scratchpad",
					"Diff"
				],
				children: (e) => (() => {
					var t = qi();
					return t._$$click = () => Ea(e, e.toLowerCase()), K(t, e), V(() => !!J(), (e) => {
						W(t, "disabled", e);
					}), t;
				})()
			}), t), t._$$click = () => {
				confirm("Archive this objective and keep its history?") && Ea("Archive", "archive");
			}, V(() => !!J() || X().status === "running", (e) => {
				W(t, "disabled", e);
			}), e;
		})(),
		(() => {
			var e = Gi(), t = e.firstChild.nextSibling, n = t.firstChild, r = n.nextSibling;
			return K(t, () => X().count, n), K(t, () => Z().budget.experiments, r), e;
		})(),
		H(() => H(() => !!X().pending)() ? (() => {
			var e = Ki();
			return K(e, () => X().pending.idea.hypothesis), e;
		})() : void 0),
		z(Mr, {
			get each() {
				return ba();
			},
			keyed: (e) => e.id,
			get fallback() {
				return Ji();
			},
			children: (e) => (() => {
				var t = Yi(), n = t.firstChild, r = n.nextSibling, i = r.nextSibling, a = i.nextSibling;
				return t._$$click = () => Ea("Iteration " + e().id, "experiment", "show", String(e().id)), K(n, () => e().id, null), K(r, () => e().hypothesis), K(i, () => e().outcome), K(a, () => fa(e().reading?.mean)), V(() => ({
					e: !!J(),
					t: ci(e().outcome)
				}), ({ e, t: n }, r) => {
					e !== r?.e && W(t, "disabled", e), si(i, n, r?.t);
				}), t;
			})()
		})
	];
}
var Ja = (e, t) => fa(e) + " " + t + (e === 1 ? "" : "s");
function Ya(e) {
	let t = () => e.plan.method;
	var n = Xi(), r = n.firstChild, i = r.nextSibling, a = i.firstChild.nextSibling, o = a.firstChild, s = o.nextSibling, c = a.nextSibling.nextSibling, l = c.firstChild, u = l.nextSibling, d = u.nextSibling, f = c.nextSibling.nextSibling, p = f.firstChild, m = p.nextSibling, h = f.nextSibling.nextSibling, g = h.firstChild, _ = g.nextSibling, v = h.nextSibling, y = v.nextSibling, b = y.firstChild, x = y.nextSibling.nextSibling, S = x.nextSibling.nextSibling, ee = i.nextSibling, C = ee.firstChild, w = C.nextSibling;
	return K(r, () => e.plan.objective), K(a, () => Na.find((t) => t.id === e.plan.agents.experiment.provider)?.name, o), K(a, () => za(e.plan.agents.experiment), s), K(c, () => t().direction === "maximize" ? "Maximize" : "Minimize", l), K(c, () => t().unit, u), K(c, (() => {
		var e = H(() => t().target != null);
		return () => e() ? " · target " + fa(t().target) : "";
	})(), d), K(f, () => Ja(e.plan.budget.experiments, "iteration"), p), K(f, () => Ja(e.plan.budget.seconds, "second"), m), K(h, () => Ja(t().samples, "sample"), g), K(h, () => Ja(t().warmups, "warmup"), _), K(i, (() => {
		var e = H(() => !!t().setup);
		return () => e() ? [Zi(), (() => {
			var e = Qi();
			return K(e.firstChild, () => t().setup), e;
		})()] : void 0;
	})(), v), K(b, () => t().metric), K(x, z(Mr, {
		get each() {
			return t().checks;
		},
		fallback: "None",
		children: (e) => (() => {
			var t = $i();
			return K(t, e), t;
		})()
	})), K(S, z(Mr, {
		get each() {
			return t().protect;
		},
		fallback: "None",
		children: (e) => (() => {
			var t = $i();
			return K(t, e), t;
		})()
	})), K(n, (() => {
		var e = H(() => !!(t().rationale && t().rationale !== "User supplied"));
		return () => e() ? (() => {
			var e = Ki();
			return K(e, () => t().rationale), e;
		})() : void 0;
	})(), ee), K(C, z($, { name: "down" }), null), K(w, () => JSON.stringify(e.plan, null, 2)), n;
}
function Xa() {
	var e = ea(), t = e.firstChild, n = t.firstChild, r = n.nextSibling, i = t.nextSibling, a = i.nextSibling, o = a.firstChild, s = o.nextSibling;
	return e.addEventListener("cancel", () => ya()), ui(() => (e) => {
		pr(() => e.showModal());
	}, e), K(n, () => Y()?.title), r._$$click = () => {
		ya(), ga("");
	}, K(e, z(Nr, {
		get when() {
			return Y()?.plan;
		},
		get fallback() {
			var e = ta();
			return K(e, () => Y()?.text), e;
		},
		children: (e) => z(Ya, { get plan() {
			return e();
		} })
	}), i), K(e, (() => {
		var e = H(() => !!ha());
		return () => e() ? (() => {
			var e = na();
			return K(e, ha), e;
		})() : void 0;
	})(), a), K(a, (() => {
		var e = H(() => !!(Y()?.digest && Y()?.digest !== X().approved));
		return () => e() ? [(() => {
			var e = ra();
			return e._$$click = () => {
				let e = prompt("What should the verifier change?");
				e && Ea("Revising", "revise", e);
			}, V(() => !!J(), (t) => {
				W(e, "disabled", t);
			}), e;
		})(), (() => {
			var e = ia();
			return e._$$click = () => Ea("Approve", "approve", Y().digest), K(e, () => J() || "Approve plan"), V(() => !!J(), (t) => {
				W(e, "disabled", t);
			}), e;
		})()] : void 0;
	})(), o), K(a, (() => {
		var e = H(() => !!Y()?.apply);
		return () => e() ? (() => {
			var e = aa();
			return e._$$click = () => Ea("Apply", "apply", "--expected", Y().apply), V(() => !!J(), (t) => {
				W(e, "disabled", t);
			}), e;
		})() : void 0;
	})(), s), V(() => Y()?.title, (t) => {
		W(e, "aria-label", t);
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
	let e = document.querySelector(".mast"), t = new ResizeObserver(() => {
		let t = e.querySelector(".project");
		Q("set_header_inset", { inset: t ? Math.ceil(innerWidth - t.getBoundingClientRect().left) : 0 });
	});
	return t.observe(e.querySelector("b")), t;
}
function $a() {
	return pr(() => {
		let e = new AbortController(), t = {
			capture: !0,
			signal: e.signal
		}, n = document.documentElement;
		Q && (n.classList.add("native"), n.classList.toggle("mac", navigator.platform.startsWith("Mac")), document.addEventListener("keydown", (e) => {
			(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "o" && (e.preventDefault(), Ca());
		}, t)), document.addEventListener("pointerdown", () => n.classList.add("pointer-focus"), t), document.addEventListener("keydown", (e) => {
			(Za.has(e.key) || e.target.matches("[role=\"combobox\"]")) && n.classList.remove("pointer-focus");
		}, t);
		let r = Q && n.classList.contains("mac") ? Qa() : null;
		for (let e of Na) Ba(e);
		Ta();
		let i = setInterval(() => {
			document.hidden || J() || xa() || q() === null || Ta();
		}, 2e3);
		return () => {
			clearInterval(i), r?.disconnect(), e.abort(), n.classList.remove("pointer-focus");
		};
	}), [
		(() => {
			var e = oa();
			return K(e, Q ? H(() => H(() => !!(q() || _a()))() ? (() => {
				var e = ca(), t = e.firstChild, n = t.nextSibling;
				return e._$$click = Ca, K(e, z($, { name: "folder" }), t), K(t, () => q()?.project || "Open repository"), K(e, z($, { name: "down" }), n), V(() => xa() || !!J(), (t) => {
					W(e, "disabled", t);
				}), e;
			})() : void 0) : (() => {
				var e = sa(), t = e.firstChild, n = t.nextSibling;
				return K(e, z($, { name: "folder" }), t), K(t, () => q()?.project), K(n, (() => {
					var e = H(() => !!_a());
					return () => e() ? "Offline" : q() ? "Local" : "Connecting";
				})()), V(() => ci(_a() ? "connection offline" : "connection"), (e, t) => {
					si(n, e, t);
				}), e;
			})(), null), e;
		})(),
		H(() => H(() => !!(_a() || ha()))() ? (() => {
			var e = na();
			return K(e, () => _a() || ha()), e;
		})() : void 0),
		H(() => H(() => !!q())() ? [z(Nr, {
			get when() {
				return Z();
			},
			get fallback() {
				return z(Ga, {});
			},
			get children() {
				return z(qa, {});
			}
		}), z(Nr, {
			get when() {
				return Y();
			},
			get children() {
				return z(Xa, {});
			}
		})] : z(Nr, {
			get when() {
				return Q && q() === null;
			},
			get fallback() {
				return ua();
			},
			get children() {
				var e = la(), t = e.firstChild, n = t.nextSibling, r = n.firstChild, i = r.nextSibling;
				return K(e, z(Wa, {}), t), n._$$click = Ca, K(n, z($, { name: "folder" }), r), K(i, () => navigator.platform.startsWith("Mac") ? "⌘ O" : "Ctrl O"), V(() => xa(), (e) => {
					W(n, "disabled", e);
				}), e;
			}
		}))
	];
}
Kr($a, document.querySelector("main")), Jr([
	"click",
	"keydown",
	"input",
	"mousemove",
	"mousedown"
]);
