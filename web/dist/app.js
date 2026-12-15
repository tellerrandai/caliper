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
function te(e) {
	try {
		e();
	} catch (e) {
		ee ||= [e], A();
	}
}
function ne(e) {
	let t = ee;
	if (ee = void 0, t && !e) throw t[0];
}
function re(e, t = !1, n) {
	let r = e.R;
	if (r & 64) return;
	t && (n || e.T === null || e.T.me === null && e.T.Le === null || re(e, !1, !0), e.R = r | 64, e.X && (Jt(e), (e.m & 1 && e.T?.Re != null || r & 2048 || j.length) && A()));
	let i = n ? e.T.me : e.pe;
	for (n ? e.T.me = null : e.pe = null; i;) i.l &= -33, At(i, O), zt(i), i.Me = i, re(i, !0), i = i.Ge;
	if (n || (e.be = 0), t && !n && !(r & 32) && e._parent !== null && !(e._parent.R & 64)) {
		let t = e.Me, n = e.Ge;
		t === null ? e._parent.pe = n : t.Ge = n, n !== null && (n.Me = t), e.Me = null;
	}
	if (C(e, n), t && e.ze) {
		let t = e.ze;
		e.ze = void 0, te(t);
	}
}
function S(e, t) {
	let n = e.pe;
	t.Me = null, t.Ge = n, n !== null && (n.Me = t), e.pe = t;
}
function C(e, t) {
	let n = t ? e.T.Le : e.ke;
	if (n) {
		if (t ? e.T.Le = null : e.ke = null, Array.isArray(n)) for (let e = n.length - 1; e >= 0; e--) te(n[e]);
		else te(n);
	}
}
function ie(e, t) {
	for (; e.l & 4 && e._parent;) e = e._parent;
	if (e.id != null) return se(e.id, t ? e.be++ : e.be);
	throw Error();
}
function ae(e) {
	return ie(e, !0);
}
function oe(e, t, n) {
	return e?.id ?? (t ? n?.id : n?.id == null ? void 0 : ae(n));
}
function se(e, t) {
	let n = t.toString(36), r = n.length - 1;
	return e + (r ? String.fromCharCode(64 + r) : "") + n;
}
function w() {
	return P;
}
function ce(e, t = P) {
	return t && (t.ke ? Array.isArray(t.ke) ? t.ke.push(e) : t.ke = [t.ke, e] : t.ke = e), e;
}
function le(e = !0) {
	re(this, e), ee && !M.Y && ne();
}
function ue(e) {
	let t = P, n = e?.transparent ?? !1, r = {
		id: oe(e, n, t),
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
	return t && S(t, r), r;
}
function de(e, t) {
	let n = ue(t);
	return tr(n, e, le.bind(n, !0));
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
	let n = F(e);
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
	et = !0, ne(!0);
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
			this.Y = !0, Un(), Fe = null, Ie = null;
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
					if (e.ue !== _ && !(e.m & 5) && e.T?.me == null && e.T?.Le == null && !e.T?.Te && Qn(e, e.le, e.ue)) {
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
			for (let t = 0; t < e.length; t++) e[t].R & 64 || hn(e[t]);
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
	j.push(e), M.Y || Rn();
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
		ne();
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
	return r === null ? t.Ze = i : r.en = i, i === null ? (t.o = r, r === null && (t.l & 4096 ? It(t) : t.T?.Ye && te(t.T.Ye), t.X && t.l & 32 && !(t.R & 32) && !(t.m & 1) && (Bt ? Bt.push(t) : Ht(t)))) : i.t = r, n;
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
	At(e, O), zt(e), re(e, !0);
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
	return !e.T?.se?.has(t) && ((F(e).se ??= new b()).add(t), !0);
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
	F(e).fe = !0, t.source && Kt(e, t.source), e.m & 2 || Qt(e, t.source, t);
}
function Qt(t, n, r) {
	if (!n) {
		t.T !== null && (t.T.U = null);
		return;
	}
	let i = r instanceof e && r.source === n ? r : t.T?.U;
	F(t).U = i instanceof e && i.source === n ? i : new e(n);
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
	if (typeof n == "object" && n && Mn(() => {
		a = n[Symbol.asyncIterator], o = !a && sn(n);
	}), !o && !a) return t.T !== null && (t.T.Ee = null), t.Ie = !1, n;
	F(t).Ee = n, t.T.ce = it || 0x7fffffff, t.T.se = void 0;
	let s, c = (r) => {
		if (t.T?.Ee !== n) return;
		let a = r instanceof e;
		a && t.Ie ? (Jt(t), Zt(t, r), t.ie = k) : ((a || !rn(t, r)) && (fn(t, a ? 1 : 2, r), a || re(t, !1, !0)), a && on(t), t.ie = k, a || nn(t), i?.(r, a));
	}, l = (e, i) => {
		if (t.T?.Ee !== n || t.R & 2) return;
		let a = Oe && j.some((e) => e.ue !== _), o = t.m & 4;
		if (dn(t), r) {
			if (!r(e, o, c)) return;
		} else $n(t, () => e);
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
		ce(f, r), F(t).Se = f;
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
		if (typeof e == "object" && e && Mn(() => {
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
	let n = En(e);
	n && n.call(e);
}
function dn(e, t = !1) {
	let n = e.T?.se;
	n && (n.delete(e), n.size) ? (e.T.fe = !1, t && (e.m = 1), Qt(e, n.values().next().value)) : un(e, t);
}
function fn(n, r, i) {
	r === 2 && !(i instanceof t) && !(i instanceof e) && (i = new t(n, i));
	let a = r === 1 && i instanceof e && i.source;
	a ? (n.m & 2 && (n.T.Te = n.T.U), Kt(n, a)) : Yt(n), n.m = r | (r === 2 ? n.m & 12 ? 8 : 0 : r === 1 && n.m & 8 ? 4 : n.m & 4), a ? Qt(n, a, i) : F(n).U = i;
	let o = En(n);
	o ? o.call(n) : pn(n, r, i);
}
function pn(t, n, r) {
	let i = n === 1 && r instanceof e && r.source;
	$t(t, (e, a) => {
		e.ie = k, e.l & 16384 || n === 1 && a.Ne !== e.de ? (n !== 1 && qt(e, t) && on(e, t), Et(e), A()) : i && e.T?.se?.has(i) ? Fe === null && (e.l & 2304) == 256 && M.Y && !be?.(e, i.ie === k) && ze(E(e)) : (i || n !== 1 && (e.T?.U !== r || e.T?.se)) && (ht(e), n !== 1 || (e.l & 2304) != 256 || e.i || ze(E(e)), fn(e, n, r), e.rr?.st(n, r));
	});
}
lt._e = (e) => {
	e.i === 3 ? (At(e, O), e.Ae = !0, M.enqueue(2, e.Z)) : e.R & 32 && !(e.R & 65536) ? Ye(e) : hn(e);
}, lt.Ce = re;
var N = !1, P = null, mn;
function hn(t, n = !1) {
	_t();
	let r = t.i, f, p = Fe, m = fe && (mn = n && (p || mn)), g = t.l & h;
	if (!n) {
		if (At(t, O), t.T !== null && (t.T.Ee = null, cn(t)), t.l & 256) {
			let e = E(t);
			e.P || t.l & 524288 || (t.l & 8421376 ? e !== T && !(t.m & 4 || t.l & 1048576) && (t.ue !== _ && vt(t), t.ue = _, t.l &= -257) : Le(e, be?.(t, t.m & 4)));
		}
		if (r === 3 || t.l & 128) {
			let e = Bt;
			Vt(f = []), re(t), Vt(e);
		} else (t.pe !== null || t.ke !== null) && Sn(t);
		t.l & 2097152 && (t.ue = _, t.l ^= h);
	}
	let v = t.m & 4, y = t.m & 2 && t.T?.U, b = !!(t.m & 1) && t.T?.se, x = t.T?.se?.has(t), ee = !1, te = !!(t.R & 8192) && !(t.T !== null && !t.T.Ve && (t.m & 1 || t.ue !== _ && !t.T.Ht && !(t.R & 1024))), ne = P;
	P = t, t._ = null, t.de++;
	let S = t.R & d;
	t.R = 4 | t.R & (32 | o), t.ie = k;
	let C = t.ue === _ ? t.le : t.ue, ie = t.he, ae = !1, oe = !1, se = N;
	N = !0;
	try {
		if (t.l & 64) C = t.X(C), t.T !== null && (t.T.Ee = null), t.Ie = !1;
		else {
			let e = t.T?.Ee, n = t.X(C), r = typeof n == "object" && !!n, i = t.T?.Ee !== e;
			C = i || !r ? n : ln(t, n), !i && !r && (t.T !== null && (t.T.Ee = null), t.Ie = !1);
		}
		t.m === 0 && t.T === null || un(t, n);
	} catch (n) {
		let r = n instanceof e;
		if (r && t.Ie) Zt(t, n);
		else if ((r || !(ee = rn(t, n, !0))) && (r && (F(t).fe = !0), fn(t, r ? 1 : 2, n), r && x && !t.T?.Ee && on(t)), (r || ee) && b) for (let e of b) e !== t && (e.R & 64 || !(t.T?.se?.has(e) && (e.m & 1 || Xt(t, e)))) && on(t, e);
	} finally {
		if (N = se, ae = (t.R & a) !== 0, oe = !!(t.R & (m ? p || r || !(t.m & 1) ? 128 | s : 0 : 128)), t.R = t.R & (96 | i | s | c | l | u) | (n ? t.R & 256 : 0), P = ne, f) for (let e of f) tn(e);
		t.T !== null && (t.T.Ve = te && !!(t.m & 1));
	}
	if (t.R & 64) {
		zt(t), Jt(t);
		return;
	}
	let w = !!t.T?.U || ee;
	if (!w) {
		let e = t.ue === _, i = e ? t.le : t.ue, a = T ?? Ie, o = e && v && !r || !!t.T?.Te || !!(y && a) || !!g || !Qn(t, i, C);
		if (r && o && !(t.R & 262144 && !t.Ae && Object.is(t.ge, C)) && e && (t.Ae = !t.T?.U, n || M.enqueue(r, t.W ??= lt.q.bind(null, t), null)), !w) {
			if (o) (n ? !(a !== null && (oe || xn(ne)?.R & 128)) : r && t.ue === _) ? t.le = C : (t.ue = C, y && (t.T.Te = y), n && (Xe(t, a), t.m |= 4, be?.(t, !m && T))), t.o !== null && vt(t);
			else if (t.he != ie) for (let e = t.o; e !== null; e = e.t) kt(e.u, O);
		}
		if (!o && !t.T?.U && (y && an(t, y), b)) for (let e of b) e !== t && on(t, e);
		x && !(t.m & 5) && on(t);
	}
	if (n && oe && t.m & 1) {
		let e = T ?? Ie;
		e && !e.P && (r && be?.(t) === 2 || Xe(t, e));
	}
	t.T?.U || t.ue !== _ || r && t.Ae || (n || r === 3 ? Rt(t) : qe(t)), (t.ue !== _ || t.T !== null && (t.T.me !== null || t.T.Le !== null) || t.m & 5 && (!n || t.m & 1)) && (t.l |= 128, ht(t)), ae && (Et(t), A()), S && tn(t);
}
function gn(e) {
	if (!(e.R & 68)) {
		if (e.R & 1) for (let t = e.C; t; t = t.G) {
			let n = t.S;
			if (n.X && gn(n), e.R & 2) break;
		}
		(e.R & 2 || e.m & 1 && e.T?.U && e.ie < k && !e.T?.Ee) && hn(e), e.R &= 376 | r | i | s | c | l | u;
	}
}
function _n(e, t) {
	let n = t?.transparent ?? !1, r = typeof t == "object" && !!t && "loadingValue" in t, i = {
		id: oe(t, n, P),
		l: (n ? 4 : 0) | !!t?.ownedWrite | (!P || t?.lazy ? 32 : 0) | (t?.sync ? 64 : 0) | (t?.ae ? 2 : 0) | (t?.xe ?? 0),
		ye: t?.equals ?? An,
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
	return t?.unobserved && (F(i).Ye = t.unobserved), On(i, t), i;
}
function F(e) {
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
function vn(e, t) {
	e.R |= 128, (t.m & 4 || e.i !== 1) && Le(E(t), !e.i && e.m & 4 || be?.(e));
}
function yn(e, t) {
	let n = De && e.l & 32768, r = fe && Fe !== null;
	if (!(n && je(e, t)) && !((!r || e.m & 4 && t.m & 1) && !n && (!(e.l & 1 << 23) || t.l & 1024))) {
		let i = E(t);
		if (r && Fe.over && D(Fe.over) === i && !n) return !1;
		if (!(!r && i === T && !n || bn(e, i))) return mt(e, i), (r || n) && ve(e, t), !0;
	}
	return vn(e, t), !1;
}
function bn(e, t) {
	return (e.m & 4 || e.l & 1048576) && e.l & 256 && E(e) === t;
}
function xn(e) {
	return e !== null && e.Qe ? e.Ke : e;
}
function Sn(e) {
	x(e);
	let t = F(e);
	t.Le = e.ke, t.me = e.pe, e.ke = null, e.pe = null, e.be = 0;
}
function Cn(e, t, n, r, i) {
	let a = i?.transparent ?? !1, o = {
		id: oe(i, a, P),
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
	return i?.unobserved && (F(o).Ye = i.unobserved), On(o, Dn), o;
}
var wn = null;
function Tn(e) {
	wn = e;
}
function En(e) {
	return e.i ? wn : null;
}
var Dn = { lazy: !0 };
function On(e, t) {
	e.We = e;
	let n = P?.Qe ? P.Ke : P;
	P && S(P, e), n && (e.he = n.he + 1), Me?.(e), !t?.lazy && hn(e, !0);
}
function kn(e, t) {
	let n = {
		ye: t?.equals ?? An,
		l: +!!t?.ownedWrite | (t?.ae ? 2 : 0),
		le: e,
		o: null,
		Ze: null,
		ie: k,
		ue: _,
		we: -1,
		T: null
	};
	return t?.unobserved && (F(n).Ye = t.unobserved), n;
}
function An(e, t) {
	return e === t;
}
var jn = null;
function Mn(e, t) {
	let n = N;
	N = !1;
	try {
		return e();
	} finally {
		N = n;
	}
}
var Nn = 0;
function Pn(e) {
	let t = Nn;
	Nn = P;
	try {
		Mn(e);
	} finally {
		Nn = t;
	}
}
function Fn(e, t) {
	if (e.R & 512) e.R &= -513, hn(e, !0);
	else if (e.R & 64 && e.l & 32) {
		let t = e._parent;
		if (t !== null) {
			if (t.R & 64) {
				e.l &= -33;
				return;
			}
			e.R & 32 || S(t, e);
		}
		hn(e, !0);
	}
}
function In(e, t) {
	return !t || e.ue === _ || t.l & 16;
}
var Ln = !1;
function Rn() {
	Ln = !0;
}
function zn(e) {
	return M.Y || e.ue === _ || e.l & 4194304 ? _ : e.l & 256 ? e.T.Be === k ? e.T.je : _ : e.le;
}
function Bn(e) {
	let t = e.T;
	t.Be !== k && (t.je = e.ue, t.Be = k, Ln = !0);
}
var Vn = [];
function Hn(e) {
	return e.R |= a, !0;
}
function Un() {
	if (Ln = !1, Vn.length !== 0) {
		for (let e of Vn) e.l &= ~g;
		Vn.length = 0;
	}
}
function Wn(e, t) {
	e.he >= O.Fe || e.R & 1 ? (Mt(t), jt(O), gn(e)) : t.l & 65536 && gn(e);
	let n = e.he;
	e._parent === t ? e.R |= f : n >= t.he && Ft(t, t.he = n + 1);
}
function Gn() {
	return P.R & i;
}
function Kn(e) {
	let t = P;
	if (t?.Qe && (t = t.Ke), jn !== null) return jn(e, t);
	if (typeof e.X == "function" && Fn(e), !e.X && e.T?.De === void 0 && (!Ln || e.ue === _) && !(e.l & 2048)) return t && (N && Gt(e, t), e.l & 256 && !(t.l & 16) && yn(t, e)) || !t || e.ue === _ || t.l & 16 || e.ue === e.le && Object.is(e.ue, e.le) ? e.le : (Yn(t), e.ue);
	let n = !1, r;
	if (t && (N && (r = Gt(e, t), e.X && Wn(e, t)), e.l & 256 && !(e.l & 2048) && !(t.l & 16) && (e.m & 4 ? vn(t, e) : n = yn(t, e))), e.m & 1 && !n) {
		if (t) {
			if (!(t.l & 16 || Nn !== 0 && !N) || e.m & 4) throw !N && e !== t && Gt(e, t), e.T?.U;
		} else if (e.m & 4) throw e.T?.U;
	}
	if (e.X && e.m & 2) {
		if (r && e.ie < k && !(e.R & 32)) return hn(e), Kn(e);
		throw !n && e.l & 2097152 && Jn(e, t), e.T?.U;
	}
	(n || !t) && qn(e);
	let i = Jn(e, n ? null : t);
	return !t && typeof e.X == "function" && e.l & 32 && !(e.m & 1) && !e.o && (Ut.add(e), A()), i;
}
function qn(e) {
	if (e.T?.Te) throw e.T.Te;
}
function Jn(t, n) {
	if (t.ue !== _ && t.m & 4 && (!n || n.l & 16)) {
		if (Nn !== 0) {
			let e = xn(P);
			if (e && t.l & 256 && bn(e, E(t))) return t.ue;
		}
		throw new e(null);
	}
	let r = n && Ln ? zn(t) : _;
	if (r !== _) return Hn(n), r;
	if (In(t, n)) return t.le;
	if (Yn(n, t), t.l & 2097152) throw t.ue;
	return t.ue;
}
function Yn(e, t) {
	t?.m & 4 || (e.R |= s);
}
function Xn(e) {
	M.Y || e.l & 4194304 || (e.l |= g, Vn.push(e));
}
var Zn = null;
function Qn(t, n, r) {
	if (t.ye === An) return n === r;
	try {
		return t.ye && t.ye(n, r);
	} catch (n) {
		if (!(n instanceof e)) return fn(t, 2, n), !0;
	}
}
function $n(e, t) {
	Zn !== null && Zn(e);
	let n = e.ue === _ ? e.le : e.ue;
	if (typeof t == "function" && (t = t(n)), e.l & 256 && ze(E(e)), !(e.m & 4 || e.T?.Te || !Qn(e, n, t))) return t;
	let r = e.ue !== _;
	return r ? e.l & 256 && !M.Y && Bn(e) : ht(e), e.ue = t, P !== null && Xn(e), e.X !== void 0 && (e.ie = k), r && e.we === gt || (vt(e), A()), t;
}
function er(e, t) {
	let n = e.l & 256 && !(e.R & 1024) && E(e) !== T;
	if (n && typeof t == "function") {
		let n = t(e.le);
		t = () => n;
	}
	return e.m & 2 && (e.T.Te = e.T.U, fn(e, 0)), t = $n(e, t), e.l &= ~h, n ? (e.R = e.R & -2 | 2, Ot(e, O), A()) : e.ue !== _ && (e.R |= r), t;
}
function tr(e, t, n) {
	let r = P, i = N;
	P = e, N = !1;
	try {
		return n === void 0 ? t() : t(n);
	} finally {
		P = r, N = i;
	}
}
function nr(e, t = !0) {
	try {
		return e();
	} finally {}
}
// node_modules/@solidjs/signals/dist/prod/core/identities.js
var rr = null;
// node_modules/@solidjs/signals/dist/prod/core/effect.js
function ir(e, t, n, r) {
	let i = Cn(e, t, n, r?.user ? 2 : 1, r);
	hn(i, !0), r?.defer ? bt(i) : i.ue === _ && (i.T?.Re?.P || i.i === 2 || r?.schedule ? M.enqueue(i.i, sr.bind(null, i), i.T?.Re) : sr(i, 0));
}
function ar() {
	let e = this.m, t = this.T?.U;
	if (e & 2) {
		if (M.notify(this, 1, 0), this.i === 2) {
			this.m & 2 && yt(this);
			return;
		}
		or(this, n(t));
	} else this.i === 2 ? e & 1 && this.Ae && !t?.source?.T?.Ve && (F(this).fe = !(this.Ae = !1)) : this.i === 1 && M.notify(this, 3, e, t);
}
function or(e, t, n) {
	if (!M.notify(e, 2, 2)) throw st(t), t;
}
function sr(e, r) {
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
			or(e, t);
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
		F(e).U = new t(e, n), e.m |= 2, or(e, n);
	} finally {
		e.ge = e.le, e.Ae = !1, i && Rt(e);
	}
}
lt.q = sr;
function cr(e, t) {
	let n = !1, r, i = () => {
		if (!a.Ae || a.R & 64 || Ce?.(a)) return;
		let e = gt;
		n = !1;
		try {
			a.Ae = !1, hn(a);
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
	}, a = _n(() => {
		let t = a.ze;
		a.ze = void 0, t?.();
		let n = nr(e);
		a.ze = typeof n == "function" ? n : void 0;
	}, {
		...t,
		lazy: !0
	});
	a.ze = void 0, a.l = a.l & -33 | 16, a.Ae = !0, a.i = 3, a.Z = i, Et(a), A();
}
Tn(ar);
// node_modules/@solidjs/signals/dist/prod/store/types.js
var lr = Symbol(0), ur = Symbol(0);
// node_modules/@solidjs/signals/dist/prod/signals.js
function dr(e) {
	let t = Kn.bind(null, e);
	return t[y] = e, t;
}
function fr(e, t) {
	if (typeof e == "function") {
		let n = _n(e, t);
		return n.l &= -33, [dr(n), er.bind(null, n)];
	}
	let n = kn(e, t);
	return rr !== null && rr(n), [dr(n), $n.bind(null, n)];
}
function pr(e, t) {
	return dr(_n(e, t));
}
function mr(e, t, n) {
	ir(e, t, void 0, n);
}
function hr(e) {
	let t = w();
	t && !(t.l & 16) ? cr(() => Mn(e), void 0) : M.enqueue(2, function t() {
		if (O.Et >= O.Fe) return M.enqueue(2, t);
		e();
	});
}
// node_modules/@solidjs/signals/dist/prod/map.js
function gr(e, t, n) {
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
	}, s = _n(Cr.bind(o), void 0);
	return s.l &= -33, dr(s);
}
var _r = { ownedWrite: !0 };
function vr(e, t, n, r) {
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
	return yr(e, t, n, r, o, s, c);
}
function yr(e, t, n, r, i, a, o) {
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
function br(e, t, n, r, i, a, o, s, c) {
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
function xr(e, t, n, r, i, a, o, s, c) {
	let l = e.ln, u = e.ct, d = e.lt, f = e.it, p = n - f, m, h;
	if (p > 0) for (l.length = n, u && (u.length = n), d && (d.length = n), m = f - 1, h = n - 1; m > i; m--, h--) l[h] = l[m], u && (u[h] = u[m]), d && (d[h] = d[m]);
	else if (p < 0) {
		for (m = i + 1, h = a + 1; m < f; m++, h++) l[h] = l[m], u && (u[h] = u[m]), d && (d[h] = d[m]);
		l.length = n, u && (u.length = n), d && (d.length = n);
	}
	for (h = r; h <= a; h++) l[h] = o[h - r], u && Sr(u[h] = s[h - r], t[h]), d && $n(d[h] = c[h - r], h);
	for (h = a + 1; h < n; h++) u && Sr(u[h], t[h]), d && p !== 0 && $n(d[h], h);
}
var Sr = (e, t) => e.le === t && e.ue === _ || $n(e, t);
function Cr() {
	this.H.Ke = w();
	let e = this.st() || [];
	e[lr];
	let t = e.length;
	return tr(this.H, wr.bind(this, e, t)), this.ht;
}
function wr(e, t) {
	let n = e.slice(0), r, i, a, o, s, c = this.ct ? this.ut ? () => (o[a] = kn(n[i], _r), this.ft(dr(o[a]), i)) : () => (o[a] = kn(n[i], _r), s && (s[a] = kn(i, _r)), this.ft(dr(o[a]), s ? dr(s[a]) : void 0)) : this.lt ? () => {
		let e = n[i];
		return s[a] = kn(i, _r), this.ft(e, dr(s[a]));
	} : () => {
		let e = n[i];
		return this.ft(e);
	};
	if (t === 0) this.it !== 0 && (this.H.dispose(!1), this.ln = [], this.ot = [], this.ht = [], this.it = 0, this.ct &&= [], this.lt &&= []), this.L && !this.ht.length && (this.ln[0]?.dispose(), this.ht[0] = tr(this.ln[0] = ue(), this.L));
	else if (this.it === 0) {
		let e = Array(t), l = Array(t);
		o = this.ct && Array(t), s = this.lt && Array(t);
		try {
			for (i = 0; i < t; i++) a = i, e[i] = tr(l[i] = ue(), c);
		} catch (e) {
			for (r = 0; r <= i; r++) l[r]?.dispose();
			throw e;
		}
		this.ln[0] && this.ln[0].dispose(), this.ht = e, this.ln = l, o && (this.ct = o), s && (this.lt = s), this.ot = n, this.it = t;
	} else {
		let e, l, u, d, f, p, m, h, g;
		for (e = 0, l = Math.min(this.it, t); e < l && (this.ot[e] === n[e] || this.ct && Tr(this.Xe, this.ot[e], n[e])); e++) this.ct && Sr(this.ct[e], n[e]);
		for (l = this.it - 1, u = t - 1; l >= e && u >= e && (this.ot[l] === n[u] || this.ct && Tr(this.Xe, this.ot[l], n[u])); l--, u--);
		if (e === t && this.it === t) {
			this.ot = n;
			return;
		}
		if (t <= this.it && l - e > 64 && this.ct === void 0 && this.lt === void 0) {
			let r = e + (u - e >> 1), i = n[r], a = Math.min(l, r + 32), o = Math.max(e, r - 32);
			for (; o <= a && this.ot[o] !== i;) o++;
			if (o <= a && vr(this, n, t, e)) return;
		}
		let _ = t - this.it, v = u - e + 1, y = Array(t), b = Array(v);
		o = this.ct ? Array(v) : void 0, s = this.lt ? Array(v) : void 0;
		let x = _ < 0 ? br(this, n, e, l, u, y, b, o, s) : null;
		if (x !== null) x.length !== 0 && (h = x);
		else {
			for (p = /* @__PURE__ */ new Map(), m = Array(v), i = u; i >= e; i--) d = n[i], f = this.Xe ? this.Xe(d) : d, r = p.get(f), m[i - e] = r === void 0 ? -1 : r, p.set(f, i);
			for (r = e; r <= l; r++) d = this.ot[r], f = this.Xe ? this.Xe(d) : d, i = p.get(f), i !== void 0 && i !== -1 ? (y[i] = this.ht[r], b[i - e] = this.ln[r], o && (o[i - e] = this.ct[r]), s && (s[i - e] = this.lt[r]), i = m[i - e], p.set(f, i)) : (h ??= []).push(this.ln[r]);
			try {
				for (i = e; i <= u; i++) b[i - e] === void 0 && ((g ??= []).push(b[i - e] = ue()), a = i - e, y[i] = tr(b[i - e], c));
			} catch (e) {
				if (g) for (r = 0; r < g.length; r++) g[r].dispose();
				throw e;
			}
		}
		for (r = 0; r < e; r++) y[r] = this.ht[r];
		for (i = u + 1; i < t; i++) y[i] = this.ht[i - _];
		if (xr(this, n, t, e, l, u, b, o, s), this.ht = y, this.it = t, this.ot = n, h) for (r = 0; r < h.length; r++) h[r].dispose();
	}
}
function Tr(e, t, n) {
	return !e || e(t) === e(n);
}
// node_modules/@solidjs/signals/dist/prod/flatten.js
function Er(e, t) {
	if (typeof e == "function" && !e.length) {
		if (t?.doNotUnwrap) return e;
		do
			e = e();
		while (typeof e == "function" && !e.length);
	}
	if (!t?.skipNonRendered || e != null && e !== !0 && e !== !1 && e !== "") {
		if (Array.isArray(e)) {
			let n = [];
			return Dr(e, n, t) ? () => {
				let e = [];
				return Dr(n, e, {
					...t,
					doNotUnwrap: !1
				}), e;
			} : n;
		}
		return e;
	}
}
function Dr(t, n = [], r) {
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
		Array.isArray(e) ? a = Dr(e, n, r) || a : r?.skipNonRendered && (e == null || e === !0 || e === !1 || e === "") || n.push(e);
	} catch (t) {
		if (!(t instanceof e)) throw t;
		i = t;
	}
	if (i) throw i;
	return a;
}
// node_modules/solid-js/dist/solid.js
var Or = !1, kr = {
	hydrating: !1,
	registry: void 0,
	done: !1
}, Ar = (...e) => pr(...e), I = fr, jr = de, Mr = mr;
function L(e, t, n, r) {
	return Mn(() => e(t || {}));
}
var Nr = (e) => {
	throw `Stale read from <${e}>.`;
};
function R(e) {
	let t = "fallback" in e ? {
		keyed: e.keyed,
		fallback: () => e.fallback
	} : { keyed: e.keyed };
	return gr(() => e.each, e.children, t);
}
function Pr(e) {
	let t = e.keyed, n = pr(() => e.when, void 0), r = t ? n : pr(n, {
		equals: (e, t) => !e == !t,
		sync: !0
	});
	return pr(() => {
		let i = r();
		if (i) {
			let a = e.children;
			return typeof a == "function" && a.length > 0 ? Mn(t ? () => a(i) : () => a(() => (r() || Nr("Show"), n())), Or) : a;
		}
		return e.fallback;
	}, { sync: !0 });
}
// node_modules/solid-js/dist/internal.js
var Fr = Gn, Ir = kr, Lr = /*#__PURE__*/ Symbol("slot"), Rr = /*#__PURE__*/ Symbol("index"), zr = {
	transparent: !0,
	sync: !0
}, Br = { sync: !0 };
function z(e, t, n) {
	Mr(e, t, n ? {
		sync: !0,
		...n,
		transparent: !n.scope
	} : zr);
}
function B(e) {
	return w() ? Ar(() => e(), Br) : e;
}
function Vr(e, t, n, r) {
	let i = n.length, a = t.length, o = i, s = 0, c = 0, l, u, d, f;
	for (; s < a && t[s] === n[c];) s++, c++;
	if (s === a && c === o) return;
	let p = e.moveBefore && e.isConnected, m = r || e, h = (t, n) => {
		p && t.isConnected ? e.moveBefore(t, n) : e.insertBefore(t, n), (r || t[Lr]) && (t[Lr] = m);
	};
	if (!a) {
		for (let e of n) h(e, r);
		return;
	}
	let g = (t) => t && t.parentNode === e && (!(t = t[Lr]) || t === m), _ = (t) => {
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
			if (!l) for (l = 1, d = c; d < o;) n[d][Rr] = d++;
			if ((d = f[Rr]) >= 0 && n[d] === f) {
				if (c < d && d < o) {
					let i = s, l = 1;
					for (; ++i < a && i < o && t[i] === n[d + l];) l++;
					if (l > d - c) for (; c < d;) h(n[c++], f);
					else {
						let t = n[c++];
						s++, p ? h(t, f) : e.replaceChild(t, f), (r || t[Lr]) && (t[Lr] = m);
					}
				} else s++;
			} else f.remove(), s++;
		}
	}
}
var Hr = "_$$", Ur = "_$SOLID_EVENT_OWNER", Wr = Object.prototype.hasOwnProperty, Gr = {}, Kr = /* @__PURE__ */ new Set(), qr = /* @__PURE__ */ new Map();
function Jr(e, t, n, r = {}) {
	let i;
	Zr(t);
	try {
		jr((a) => {
			i = a, r.onError && (w()[at] = r.onError);
			let o = e();
			t === document ? z(() => Er(o), () => {}) : W(t, () => o, t.firstChild ? null : void 0, n, {
				...r.insertOptions,
				schedule: !0
			});
		}, { id: r.renderId }), wt();
	} catch (e) {
		throw i && i(), Qr(t), e;
	}
	return () => {
		i(), Qr(t), t.textContent = "";
	};
}
function Yr(e, t, n) {
	let r = document.createElement("template");
	r.innerHTML = e;
	let i = r.content.firstChild;
	return n === 2 ? i.firstChild : i;
}
function V(e, t) {
	let n;
	return (r) => (n ||= Yr(e, r, t), t === 1 ? document.importNode(n, !0) : n.cloneNode(!0));
}
function Xr(e) {
	for (let t of e) Kr.has(t) || (Kr.add(t), qr.forEach((e, n) => ni(t, n, e)));
}
function Zr(e) {
	$r(e, e);
}
function Qr(e) {
	ei(e, e);
}
function $r(e, t = e) {
	if (!e || !t) return;
	let n = qr.get(e);
	n || qr.set(e, n = {
		owners: /* @__PURE__ */ new Map(),
		handlers: /* @__PURE__ */ new Map()
	}), n.owners.set(t, (n.owners.get(t) || 0) + 1), Kr.forEach((t) => ni(t, e, n));
}
function ei(e, t = e) {
	let n = qr.get(e);
	if (!n) return;
	let r = n.owners.get(t);
	r > 1 ? n.owners.set(t, r - 1) : n.owners.delete(t), n.owners.size || (n.handlers.forEach((t, n) => {
		e.removeEventListener(n, ti, !0), e.removeEventListener(n, t);
	}), qr.delete(e));
}
function ti(e) {
	delete e[Ur];
}
function ni(e, t, n) {
	if (n.handlers.has(e)) return;
	let r = (e) => yi(e, t, n);
	n.handlers.set(e, r), t.addEventListener(e, ti, !0), t.addEventListener(e, r);
}
var ri = (e) => e._$host || e.parentNode || e.host;
function ii(e, t) {
	let n = 0;
	for (; e;) {
		if (t.owners.has(e)) return {
			owner: e,
			distance: n
		};
		n++, e = ri(e);
	}
}
var ai = null, oi = [];
function si(e, t) {
	for (let n = 0; n < e.length; n++) e[n](t);
}
function ci(e, t) {
	ai !== null && e._$claimed && oi.some((e) => e.includes(t.slice(t.indexOf(":") + 1))) && si(ai, e);
}
function H(e, t, n) {
	if (hi(e)) return;
	let r = t === "multiple" && e.localName === "select";
	if (n == null || n === !1) e.removeAttribute(t);
	else if (e.setAttribute(t, n === !0 ? "" : n), r && !e._$multiple) {
		let t = e.options;
		for (let e = 0; e < t.length; e++) t[e].defaultSelected && (t[e].selected = !0);
	}
	r && (e._$multiple = !0), ci(e, t);
}
function li(e, t, n) {
	if (typeof t == "number" && (t = "" + t), typeof n == "number" && (n = "" + n), hi(e)) {
		e._$classes = t && typeof t == "object" ? _i(t) : void 0;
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
	typeof n == "string" ? (r = {}, e.removeAttribute("class")) : r = e._$classes || _i(n || {}), t = _i(t);
	let i = Object.keys(t), a = Object.keys(r), o, s;
	for (o = 0, s = a.length; o < s; o++) {
		let n = a[o];
		n && n !== "undefined" && !Wr.call(t, n) && e.classList.remove(n);
	}
	for (o = 0, s = i.length; o < s; o++) {
		let n = i[o], a = !!t[n];
		n && n !== "undefined" && r[n] !== a && a && e.classList.add(n);
	}
	e._$classes = t;
}
function ui(e) {
	if (typeof e != "object" || !e) return e;
	if (Array.isArray(e)) return e.map(ui);
	if (e[ur] !== e) return e;
	let t = Reflect.ownKeys(e), n = {};
	for (let r = 0; r < t.length; r++) {
		let i = t[r];
		typeof i == "string" && (n[i] = e[i]);
	}
	return n;
}
function di(e, t) {
	Array.isArray(e) ? e.flat(1e400).forEach((e) => e && e(t)) : e(t);
}
function fi(e, t) {
	let n = Mn(e);
	n !== void 0 && Pn(() => di(n, t));
}
var pi = { scope: !0 }, U = null, mi = null;
function W(e, t, n, r, i) {
	let a = n !== void 0;
	if (a && !r && (r = []), U !== null && (r = U.claimInitial(e, a, r)), typeof t != "function" && (t = xi(t, r, a, !0), typeof t != "function")) {
		bi(e, t, r, n), mi !== null && i && i.host && mi(t, i.host);
		return;
	}
	if (a && r.length === 0) {
		let t = document.createTextNode("");
		e.insertBefore(t, n), r = [t];
	}
	let o = !1;
	z(() => {
		U !== null && (r = U.reclaimRegion(r, e, n));
		let s = xi(t(), r, a, !0), c = o;
		return o = !0, typeof s == "function" ? (z(() => (U !== null && (r = U.reclaimRegion(r, e, n)), xi(s, r, a)), (t) => {
			r = bi(e, t, r, n), mi !== null && i && i.host && mi(r, i.host);
		}, c && !(i && i.schedule) ? {
			...i,
			schedule: !0
		} : i), Gr) : s;
	}, (t) => {
		t !== Gr && (r = bi(e, t, r, n), mi !== null && i && i.host && mi(r, i.host));
	}, t.$s ? i ? {
		...i,
		scope: !0
	} : pi : i);
}
function hi(e) {
	return !Ir.hydrating || Ir.isClaiming && !Ir.isClaiming() ? !1 : !e || e.isConnected ? !0 : gi !== null && gi.claimed(e);
}
var gi = null;
function _i(e) {
	if (Array.isArray(e)) {
		let t = {};
		vi(e, t), e = t;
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
function vi(e, t) {
	for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n];
		Array.isArray(r) ? vi(r, t) : typeof r == "object" && r ? Object.assign(t, r) : typeof r != "boolean" && (r || r === 0) && (t[r] = !0);
	}
}
function yi(e, t, n) {
	if (U !== null && U.dedupEvent(e)) return;
	let r = e[Ur], i;
	if (r) {
		if (r === !0 || r === t || !t.contains(r)) return;
		i = r;
	}
	let a = n.owners.size === 1 && n.owners.has(t) ? t : ii(e.target, n)?.owner;
	if (!a || a === i) return;
	e[Ur] = a;
	let o = i || e.target, s = Hr + e.type, c = (t, n) => Object.defineProperty(e, t, {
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
		for (; o && l() && !u();) o = ri(o);
	};
	if (i) i === e.target && (o = ri(i)), o && o !== a && d();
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
function bi(e, t, n, r) {
	if (U !== null && hi(e)) {
		if (t && t !== n) {
			let e = Array.isArray(t);
			for (let r of e ? t : [t]) if (r && r.nodeType) {
				if (!hi(r)) return n;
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
	if (U !== null && Ir.hydrating && t && t.length !== 0) {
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
		r === "string" || r === "number" ? e.firstChild.data = t : Si(e, n) ? e.textContent = t : (Ci(e, n), e.insertBefore(document.createTextNode(t), e.firstChild));
	} else if (t === void 0) wi(e, n, r);
	else if (t.nodeType) Array.isArray(n) ? wi(e, n, r ?? null, t) : n != null && n.nodeType ? n.parentNode === e ? e.replaceChild(t, n) : e.appendChild(t) : n != null && e.firstChild ? e.replaceChild(t, e.firstChild) : e.appendChild(t), (r || t[Lr]) && (t[Lr] = r || e);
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
		t.length === 0 ? wi(e, n, r) : i ? Vr(e, n, t, r) : (n != null && wi(e, n), Vr(e, [], t));
	}
	return t;
}
function xi(e, t, n, r) {
	if (e = Er(e, {
		skipNonRendered: !0,
		doNotUnwrap: r
	}), r && typeof e == "function") return e;
	if (n && !Array.isArray(e) && (e = [e ?? ""]), U !== null && Ir.hydrating && Array.isArray(e)) for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n], i = t && t[n], a = typeof r;
		(a === "string" || a === "number") && i && i.nodeType === 3 && hi(i) && (e[n] = i);
	}
	return e;
}
function Si(e, t) {
	if (t == null) return !0;
	if (Array.isArray(t)) return t.length ? e.firstChild === t[0] && e.lastChild === t[t.length - 1] : e.firstChild === null;
	if (t === "") return e.firstChild === null;
	if (t.nodeType) return e.firstChild === t && e.lastChild === t;
	let n = e.firstChild;
	return n !== null && n.nodeType === 3 && e.lastChild === n;
}
function Ci(e, t) {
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
function wi(e, t, n, r) {
	if (n === void 0) return Si(e, t) ? e.textContent = "" : Ci(e, t);
	if (t.length) {
		let i = !1;
		for (let a = t.length - 1; a >= 0; a--) {
			let o = t[a];
			if (r !== o) {
				let t = o[Lr], s = o.parentNode === e && (!t || t === (n || e));
				r && !i && !a ? s ? e.replaceChild(r, o) : e.insertBefore(r, n) : s && o.remove();
			} else i = !0;
		}
	} else r && e.insertBefore(r, n);
	r && (n || r[Lr]) && (r[Lr] = n || e);
}
// node_modules/lucide-static/icons/panel-left.svg?raw
var Ti = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-panel-left\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />\n  <path d=\"M9 3v18\" />\n</svg>\n", Ei = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-plus\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M5 12h14\" />\n  <path d=\"M12 5v14\" />\n</svg>\n", Di = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-settings\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" />\n  <circle cx=\"12\" cy=\"12\" r=\"3\" />\n</svg>\n", Oi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-arrow-left\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m12 19-7-7 7-7\" />\n  <path d=\"M19 12H5\" />\n</svg>\n", ki = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-plug\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12 22v-5\" />\n  <path d=\"M15 8V2\" />\n  <path d=\"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z\" />\n  <path d=\"M9 8V2\" />\n</svg>\n", Ai = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-monitor\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\" />\n  <line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\" />\n  <line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\" />\n</svg>\n", ji = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-search\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m21 21-4.34-4.34\" />\n  <circle cx=\"11\" cy=\"11\" r=\"8\" />\n</svg>\n", Mi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-folder\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\" />\n</svg>\n", Ni = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-check\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M20 6 9 17l-5-5\" />\n</svg>\n", Pi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-chevron-down\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m6 9 6 6 6-6\" />\n</svg>\n", Fi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-arrow-right\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M5 12h14\" />\n  <path d=\"m12 5 7 7-7 7\" />\n</svg>\n", Ii = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-sliders-horizontal\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M10 5H3\" />\n  <path d=\"M12 19H3\" />\n  <path d=\"M14 3v4\" />\n  <path d=\"M16 17v4\" />\n  <path d=\"M21 12h-9\" />\n  <path d=\"M21 19h-5\" />\n  <path d=\"M21 5h-7\" />\n  <path d=\"M8 10v4\" />\n  <path d=\"M8 12H3\" />\n</svg>\n", Li = /* @__PURE__ */ V("<svg viewBox=\"0 0 40 22\"fill=currentColor aria-hidden=true><path fill-rule=evenodd d=\"M20 7.4C23.1 3.8 25.7 1 30 1a10 10 0 0 1 0 20c-4.3 0-6.9-2.8-10-6.4C16.9 18.2 14.3 21 10 21a10 10 0 0 1 0-20c4.3 0 6.9 2.8 10 6.4ZM17 11C14 7.4 12.5 5.5 10 5.5a5.5 5.5 0 0 0 0 11c2.5 0 4-1.9 7-5.5Zm6 0c3 3.6 4.5 5.5 7 5.5a5.5 5.5 0 0 0 0-11c-2.5 0-4 1.9-7 5.5Z\">");
function Ri() {
	return Li();
}
// loop.tsx
var zi = /* @__PURE__ */ V("<svg class=art aria-hidden=true viewBox=\"-302 -151 604 302\"fill=none stroke-width=1.15><defs><linearGradient id=ember x1=0 y1=0 x2=.15 y2=1><stop stop-color=#ff6340></stop><stop offset=.38 stop-color=var(--brand)></stop><stop offset=.7 stop-color=#f52612></stop><stop offset=1 stop-color=#d61c0c>"), Bi = /* @__PURE__ */ V("<svg><path stroke=url(#ember)></svg>", 2), Vi = /* @__PURE__ */ V("<svg><animate attributeName=d dur=14s repeatCount=indefinite></svg>", 2), Hi = Array.from({ length: 24 }, (e, t) => t / 23), Ui = 24, Wi = Array.from({ length: 25 }, (e, t) => t * 2 * Math.PI / Ui);
function Gi(e, t) {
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
function Ki(e) {
	let t = matchMedia("(prefers-reduced-motion: reduce)"), [n, r] = I(!t.matches);
	hr(() => {
		let e = () => r(!t.matches);
		return t.addEventListener("change", e), () => t.removeEventListener("change", e);
	});
	var i = zi();
	return W(i, L(R, {
		each: Hi,
		children: (t) => (() => {
			var r = Bi();
			return H(r, "opacity", 1 - t * .82), W(r, (() => {
				var r = B(() => !(!n() || e.paused));
				return () => r() ? (() => {
					var e = Vi();
					return z(() => Wi.map((e) => Gi(t, e)).join(";"), (t) => {
						H(e, "values", t);
					}), e;
				})() : void 0;
			})()), z(() => Gi(t, 0), (e) => {
				H(r, "d", e);
			}), r;
		})()
	}), null), i;
}
// icons/t3.png
var qi = "data:image/png;base64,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", Ji = "data:image/svg+xml,%3csvg%20width='240'%20height='300'%20viewBox='0%200%20240%20300'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M180%20240H60V120H180V240Z'%20fill='%23EEEEEE'%20fill-opacity='0.28'/%3e%3cpath%20d='M180%2060H60V240H180V60ZM240%20300H0V0H240V300Z'%20fill='%23EEEEEE'/%3e%3c/svg%3e", Yi = "data:image/svg+xml,%3c!--%20https://openai.com/favicon.svg%20--%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='28%2028%20124%20124'%20fill='white'%3e%3cpath%20d='M75.91%2073.628V62.232c0-.96.36-1.68%201.199-2.16l22.912-13.194c3.119-1.8%206.838-2.639%2010.676-2.639%2014.394%200%2023.511%2011.157%2023.511%2023.032%200%20.839%200%201.799-.12%202.758l-23.752-13.914c-1.439-.84-2.879-.84-4.318%200L75.91%2073.627Zm53.499%2044.383v-27.23c0-1.68-.72-2.88-2.159-3.719L97.142%2069.55l9.836-5.638c.839-.48%201.559-.48%202.399%200l22.912%2013.195c6.598%203.839%2011.035%2011.995%2011.035%2019.912%200%209.116-5.397%2017.513-13.915%2020.992v.001Zm-60.577-23.99-9.836-5.758c-.84-.48-1.2-1.2-1.2-2.16v-26.39c0-12.834%209.837-22.55%2023.152-22.55%205.039%200%209.716%201.679%2013.676%204.678L70.993%2055.516c-1.44.84-2.16%202.039-2.16%203.719v34.787-.002Zm21.173%2012.234L75.91%2098.339V81.546l14.095-7.917%2014.094%207.917v16.793l-14.094%207.916Zm9.056%2036.467c-5.038%200-9.716-1.68-13.675-4.678l23.631-13.676c1.439-.839%202.159-2.038%202.159-3.718V85.863l9.956%205.757c.84.48%201.2%201.2%201.2%202.16v26.389c0%2012.835-9.957%2022.552-23.27%2022.552v.001Zm-28.43-26.75L47.72%20102.778c-6.599-3.84-11.036-11.996-11.036-19.913%200-9.236%205.518-17.513%2014.034-20.992v27.35c0%201.68.72%202.879%202.16%203.718l29.989%2017.393-9.837%205.638c-.84.48-1.56.48-2.399%200Zm-1.318%2019.673c-13.555%200-23.512-10.196-23.512-22.792%200-.959.12-1.919.24-2.879l23.63%2013.675c1.44.84%202.88.84%204.32%200l30.108-17.392v11.395c0%20.96-.361%201.68-1.2%202.16l-22.912%2013.194c-3.119%201.8-6.837%202.639-10.675%202.639Zm29.748%2014.274c14.515%200%2026.63-10.316%2029.39-23.991%2013.434-3.479%2022.071-16.074%2022.071-28.91%200-8.396-3.598-16.553-10.076-22.43.6-2.52.96-5.039.96-7.557%200-17.153-13.915-29.99-29.989-29.99-3.239%200-6.358.48-9.477%201.56-5.398-5.278-12.835-8.637-20.992-8.637-14.515%200-26.63%2010.316-29.39%2023.991-13.434%203.48-22.07%2016.074-22.07%2028.91%200%208.396%203.598%2016.553%2010.075%2022.431-.6%202.519-.96%205.038-.96%207.556%200%2017.154%2013.915%2029.989%2029.99%2029.989%203.238%200%206.357-.479%209.476-1.559%205.397%205.278%2012.835%208.637%2020.992%208.637Z'/%3e%3c/svg%3e", Xi = "data:image/svg+xml,%3c!--%20https://claude.com/icon.svg%20--%3e%3csvg%20width='248'%20height='248'%20viewBox='0%200%20248%20248'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M52.4285%20162.873L98.7844%20136.879L99.5485%20134.602L98.7844%20133.334H96.4921L88.7237%20132.862L62.2346%20132.153L39.3113%20131.207L17.0249%20130.026L11.4214%20128.844L6.2%20121.873L6.7094%20118.447L11.4214%20115.257L18.171%20115.847L33.0711%20116.911L55.485%20118.447L71.6586%20119.392L95.728%20121.873H99.5485L100.058%20120.337L98.7844%20119.392L97.7656%20118.447L74.5877%20102.732L49.4995%2086.1905L36.3823%2076.62L29.3779%2071.7757L25.8121%2067.2858L24.2839%2057.3608L30.6515%2050.2716L39.3113%2050.8623L41.4763%2051.4531L50.2636%2058.1879L68.9842%2072.7209L93.4357%2090.6804L97.0015%2093.6343L98.4374%2092.6652L98.6571%2091.9801L97.0015%2089.2625L83.757%2065.2772L69.621%2040.8192L63.2534%2030.6579L61.5978%2024.632C60.9565%2022.1032%2060.579%2020.0111%2060.579%2017.4246L67.8381%207.49965L71.9133%206.19995L81.7193%207.49965L85.7946%2011.0443L91.9074%2024.9865L101.714%2046.8451L116.996%2076.62L121.453%2085.4816L123.873%2093.6343L124.764%2096.1155H126.292V94.6976L127.566%2077.9197L129.858%2057.3608L132.15%2030.8942L132.915%2023.4505L136.608%2014.4708L143.994%209.62643L149.725%2012.344L154.437%2019.0788L153.8%2023.4505L150.998%2041.6463L145.522%2070.1215L141.957%2089.2625H143.994L146.414%2086.7813L156.093%2074.0206L172.266%2053.698L179.398%2045.6635L187.803%2036.802L193.152%2032.5484H203.34L210.726%2043.6549L207.415%2055.1159L196.972%2068.3492L188.312%2079.5739L175.896%2096.2095L168.191%20109.585L168.882%20110.689L170.738%20110.53L198.755%20104.504L213.91%20101.787L231.994%2098.7149L240.144%20102.496L241.036%20106.395L237.852%20114.311L218.495%20119.037L195.826%20123.645L162.07%20131.592L161.696%20131.893L162.137%20132.547L177.36%20133.925L183.855%20134.279H199.774L229.447%20136.524L237.215%20141.605L241.8%20147.867L241.036%20152.711L229.065%20158.737L213.019%20154.956L175.45%20145.977L162.587%20142.787H160.805V143.85L171.502%20154.366L191.242%20172.089L215.82%20195.011L217.094%20200.682L213.91%20205.172L210.599%20204.699L188.949%20188.394L180.544%20181.069L161.696%20165.118H160.422V166.772L164.752%20173.152L187.803%20207.771L188.949%20218.405L187.294%20221.832L181.308%20223.959L174.813%20222.777L161.187%20203.754L147.305%20182.486L136.098%20163.345L134.745%20164.2L128.075%20235.42L125.019%20239.082L117.887%20241.8L111.902%20237.31L108.718%20229.984L111.902%20215.452L115.722%20196.547L118.779%20181.541L121.58%20162.873L123.291%20156.636L123.14%20156.219L121.773%20156.449L107.699%20175.752L86.304%20204.699L69.3663%20222.777L65.291%20224.431L58.2867%20220.768L58.9235%20214.27L62.8713%20208.48L86.304%20178.705L100.44%20160.155L109.551%20149.507L109.462%20147.967L108.959%20147.924L46.6977%20188.512L35.6182%20189.93L30.7788%20185.44L31.4156%20178.115L33.7079%20175.752L52.4285%20162.873Z'%20fill='%23D97757'/%3e%3c/svg%3e", Zi = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20id='Ebene_1'%20xmlns='http://www.w3.org/2000/svg'%20version='1.1'%20viewBox='0%200%20466.73%20532.09'%3e%3c!--%20Generator:%20Adobe%20Illustrator%2029.6.1,%20SVG%20Export%20Plug-In%20.%20SVG%20Version:%202.1.1%20Build%209)%20--%3e%3cdefs%3e%3cstyle%3e%20.st0%20{%20fill:%20%23edecec;%20}%20%3c/style%3e%3c/defs%3e%3cpath%20class='st0'%20d='M457.43,125.94L244.42,2.96c-6.84-3.95-15.28-3.95-22.12,0L9.3,125.94c-5.75,3.32-9.3,9.46-9.3,16.11v247.99c0,6.65,3.55,12.79,9.3,16.11l213.01,122.98c6.84,3.95,15.28,3.95,22.12,0l213.01-122.98c5.75-3.32,9.3-9.46,9.3-16.11v-247.99c0-6.65-3.55-12.79-9.3-16.11h-.01ZM444.05,151.99l-205.63,356.16c-1.39,2.4-5.06,1.42-5.06-1.36v-233.21c0-4.66-2.49-8.97-6.53-11.31L24.87,145.67c-2.4-1.39-1.42-5.06,1.36-5.06h411.26c5.84,0,9.49,6.33,6.57,11.39h-.01Z'/%3e%3c/svg%3e", Qi = "data:image/svg+xml,%3c!--%20https://grok.com/images/favicon.svg%20--%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='52%2052%20408%20408'%20fill='white'%3e%3cpath%20d='M210.484%20312.759L343.465%20210.383C349.984%20205.364%20359.302%20207.322%20362.408%20215.117C378.758%20256.231%20371.454%20305.64%20338.925%20339.563C306.397%20373.487%20261.137%20380.927%20219.768%20363.983L174.577%20385.803C239.394%20432.008%20318.104%20420.581%20367.289%20369.251C406.303%20328.564%20418.386%20273.104%20407.088%20223.091L407.19%20223.198C390.807%20149.726%20411.218%20120.359%20453.03%2060.3072C454.02%2058.8833%20455.01%2057.4595%20456%2056L400.978%20113.382V113.204L210.45%20312.794'/%3e%3cpath%20d='M183.042%20337.641C136.519%20291.294%20144.54%20219.567%20184.236%20178.203C213.59%20147.59%20261.683%20135.096%20303.666%20153.464L348.755%20131.75C340.632%20125.627%20330.221%20119.042%20318.275%20114.414C264.277%2091.2407%20199.63%20102.774%20155.735%20148.516C113.513%20192.549%20100.236%20260.254%20123.036%20318.027C140.069%20361.206%20112.148%20391.748%2084.0229%20422.575C74.0561%20433.503%2064.0553%20444.431%2056%20456L183.007%20337.677'/%3e%3c/svg%3e", $i = "data:image/svg+xml,%3c!--%20https://antigravity.google/favicon.svg%20--%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='24%2023%2088%2088'%20fill='none'%3e%3cg%20transform='translate(12%2010)'%3e%3cpath%20d='M89.6992%2093.695C94.3659%2097.195%20101.366%2094.8617%2094.9492%2088.445C75.6992%2069.7783%2079.7825%2018.445%2055.8659%2018.445C31.9492%2018.445%2036.0325%2069.7783%2016.7825%2088.445C9.78251%2095.445%2017.3658%2097.195%2022.0325%2093.695C40.1159%2081.445%2038.9492%2059.8617%2055.8659%2059.8617C72.7825%2059.8617%2071.6159%2081.445%2089.6992%2093.695Z'%20fill='%233186FF'/%3e%3cmask%20id='ag_fav_m'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='13'%20y='18'%20width='85'%20height='78'%3e%3cpath%20d='M89.6992%2093.695C94.3659%2097.195%20101.366%2094.8617%2094.9492%2088.445C75.6992%2069.7783%2079.7825%2018.445%2055.8659%2018.445C31.9492%2018.445%2036.0325%2069.7783%2016.7825%2088.445C9.78251%2095.445%2017.3658%2097.195%2022.0325%2093.695C40.1159%2081.445%2038.9492%2059.8617%2055.8659%2059.8617C72.7825%2059.8617%2071.6159%2081.445%2089.6992%2093.695Z'%20fill='black'/%3e%3c/mask%3e%3cg%20mask='url(%23ag_fav_m)'%3e%3cg%20filter='url(%23ag_fav_f0)'%3e%3cellipse%20cx='22.7873'%20cy='26.8098'%20rx='22.7873'%20ry='26.8098'%20transform='matrix(-0.112784%200.99362%20-0.99362%20-0.112781%2066.2473%20-15.5344)'%20fill='%23FFE432'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f1)'%3e%3cellipse%20cx='96.491'%20cy='35.1231'%20rx='29.5007'%20ry='30.1492'%20transform='rotate(76.9243%2096.491%2035.1231)'%20fill='%23FC413D'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f2)'%3e%3cellipse%20cx='9.02988'%20cy='41.6647'%20rx='30.832'%20ry='39.9417'%20transform='rotate(74.1257%209.02988%2041.6647)'%20fill='%2300B95C'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f3)'%3e%3cellipse%20cx='11.2212'%20cy='42.8915'%20rx='30.22'%20ry='33.2695'%20transform='rotate(45.6065%2011.2212%2042.8915)'%20fill='%2300B95C'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f4)'%3e%3cellipse%20cx='75.7546'%20cy='104.822'%20rx='29.0177'%20ry='27.943'%20transform='rotate(76.9243%2075.7546%20104.822)'%20fill='%233186FF'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f5)'%3e%3cellipse%20cx='33.5661'%20cy='35.4043'%20rx='33.5661'%20ry='35.4043'%20transform='matrix(-0.409539%200.912293%20-0.912294%20-0.409537%20101.25%20-15.1674)'%20fill='%23FBBC04'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f6)'%3e%3cpath%20d='M2.56802%20149.695C-15.8116%20142.48%2015.5987%2083.1163%2023.4093%2063.2203C31.22%2043.3244%2052.4514%2033.0447%2070.831%2040.26C89.2107%2047.4753%20110.996%2087.2162%20103.185%20107.112C95.3742%20127.008%2020.9477%20156.91%202.56802%20149.695Z'%20fill='%233186FF'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f7)'%3e%3cpath%20d='M113.934%2075.8079C109.013%2081.5509%2096.1724%2078.6224%2085.253%2069.2667C74.3335%2059.911%2069.4704%2047.6711%2074.391%2041.928C79.3116%2036.185%2092.1525%2039.1136%20103.072%2048.4692C113.991%2057.8249%20118.855%2070.0648%20113.934%2075.8079Z'%20fill='%23749BFF'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f8)'%3e%3cellipse%20cx='92.611'%20cy='23.7962'%20rx='44.2411'%20ry='27.5016'%20transform='rotate(34.0763%2092.611%2023.7962)'%20fill='%23FC413D'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f9)'%3e%3cellipse%20cx='23.4949'%20cy='29.5887'%20rx='23.7071'%20ry='13.7869'%20transform='rotate(112.516%2023.4949%2029.5887)'%20fill='%23FFEE48'/%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='ag_fav_f0'%20x='2.49348'%20y='-26.5423'%20width='69.0899'%20height='61.2525'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='3.89034'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f1'%20x='28.7524'%20y='-32.0333'%20width='135.477'%20height='134.313'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='18.8078'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f2'%20x='-62.2884'%20y='-21.9253'%20width='142.637'%20height='127.18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='15.9884'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f3'%20x='-52.5697'%20y='-20.8346'%20width='127.582'%20height='127.452'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='15.9884'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f4'%20x='17.3619'%20y='45.4646'%20width='116.786'%20height='118.715'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='15.1937'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f5'%20x='-7.44765'%20y='-60.4737'%20width='125.303'%20height='122.858'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='13.7698'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f6'%20x='-27.7086'%20y='13.3597'%20width='157.119'%20height='162.029'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='12.297'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f7'%20x='50.4638'%20y='16.981'%20width='87.3973'%20height='83.7738'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11.0036'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f8'%20x='34.2604'%20y='-28.457'%20width='116.701'%20height='104.506'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='9.29385'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f9'%20x='-15.1522'%20y='-15.9493'%20width='77.2941'%20height='91.076'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11.5027'/%3e%3c/filter%3e%3c/defs%3e%3c/svg%3e", ea = "data:image/svg+xml,%3c!--%20https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg%20--%3e%3csvg%20width='28'%20height='28'%20viewBox='0%200%2028%2028'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M14%2028C14%2026.0633%2013.6267%2024.2433%2012.88%2022.54C12.1567%2020.8367%2011.165%2019.355%209.905%2018.095C8.645%2016.835%207.16333%2015.8433%205.46%2015.12C3.75667%2014.3733%201.93667%2014%200%2014C1.93667%2014%203.75667%2013.6383%205.46%2012.915C7.16333%2012.1683%208.645%2011.165%209.905%209.905C11.165%208.645%2012.1567%207.16333%2012.88%205.46C13.6267%203.75667%2014%201.93667%2014%200C14%201.93667%2014.3617%203.75667%2015.085%205.46C15.8317%207.16333%2016.835%208.645%2018.095%209.905C19.355%2011.165%2020.8367%2012.1683%2022.54%2012.915C24.2433%2013.6383%2026.0633%2014%2028%2014C26.0633%2014%2024.2433%2014.3733%2022.54%2015.12C20.8367%2015.8433%2019.355%2016.835%2018.095%2018.095C16.835%2019.355%2015.8317%2020.8367%2015.085%2022.54C14.3617%2024.2433%2014%2026.0633%2014%2028Z'%20fill='url(%23paint0_radial_16771_53212)'/%3e%3cdefs%3e%3cradialGradient%20id='paint0_radial_16771_53212'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(2.77876%2011.3795)%20rotate(18.6832)%20scale(29.8025%20238.737)'%3e%3cstop%20offset='0.0671246'%20stop-color='%239168C0'/%3e%3cstop%20offset='0.342551'%20stop-color='%235684D1'/%3e%3cstop%20offset='0.672076'%20stop-color='%231BA1E3'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e", ta = /* @__PURE__ */ V("<aside class=repositories aria-label=Repositories><div>Repositories<button title=\"Open repository\"aria-label=\"Add repository\">"), na = /* @__PURE__ */ V("<button><b><!><!></b><span>"), ra = /* @__PURE__ */ V("<small><i></i> · <em>"), ia = /* @__PURE__ */ V("<svg width=16 height=16 viewBox=\"0 0 24 24\"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round aria-hidden=true>"), aa = /* @__PURE__ */ V("<ul class=setting-options role=listbox>"), oa = /* @__PURE__ */ V("<li role=option><span></span><!>"), sa = /* @__PURE__ */ V("<img alt width=16 height=16>"), ca = /* @__PURE__ */ V("<button type=button class=setting-dropdown role=combobox><span>"), la = /* @__PURE__ */ V("<div class=\"setting provider-setting\"><img width=21 height=21 alt><div></div><input type=checkbox role=switch>"), ua = /* @__PURE__ */ V("<section class=settings aria-label=Settings><aside><button class=back>Back to Looper</button><div role=navigation aria-label=\"Settings sections\"></div></aside><div class=preferences><h1></h1><!><!><!><!>"), da = /* @__PURE__ */ V("<button><!><!>"), fa = /* @__PURE__ */ V("<p>Defaults for new objectives on this device."), pa = /* @__PURE__ */ V("<div class=setting>Default provider"), ma = /* @__PURE__ */ V("<label class=setting>Iterations<input aria-label=\"Default iterations\"type=number min=1 required>"), ha = /* @__PURE__ */ V("<p>Choose which providers appear in the model picker and set their preferred models. Sign in through each provider’s CLI."), ga = /* @__PURE__ */ V("<p>Customize the start screen and detail views."), _a = /* @__PURE__ */ V("<label class=setting>Animate logo<input type=checkbox role=switch>"), va = /* @__PURE__ */ V("<label class=setting>Wrap long lines in previews<input type=checkbox role=switch>"), ya = /* @__PURE__ */ V("<p role=alert>Storage unavailable. Changes apply only to this session."), ba = /* @__PURE__ */ V("<div class=provider><input type=hidden name=provider><input type=hidden name=model><button id=model-trigger type=button class=trigger aria-haspopup=dialog aria-controls=model-menu><img alt width=17 height=17><span></span></button><div id=model-menu role=dialog aria-label=\"Select model\"><div class=sources role=group aria-label=Providers></div><div class=model-content><div class=search><input id=model-search role=combobox aria-label=\"Search models\"placeholder=\"Search models…\"autocomplete=off aria-controls=model-list></div><ul role=listbox id=model-list aria-label=Models><!><!>"), xa = /* @__PURE__ */ V("<button type=button><img width=21 height=21 alt>"), Sa = /* @__PURE__ */ V("<li role=option><img width=17 height=17 alt><span>"), Ca = /* @__PURE__ */ V("<li class=hint>"), wa = /* @__PURE__ */ V("<form class=setup><h1>What are we looping?</h1><div class=composer><textarea name=objective aria-label=Objective required rows=3 placeholder=\"Describe what you want to improve…\"></textarea><div class=tools><button class=primary title=\"Draft plan (Cmd or Ctrl + Enter)\"><!><!>"), Ta = /* @__PURE__ */ V("<div class=plot>"), Ea = /* @__PURE__ */ V("<svg viewBox=\"0 0 900 176\"role=img aria-label=\"Measured score by iteration\"><path d=\"M10 22H890 M10 88H890 M10 154H890\"stroke=currentColor stroke-dasharray=\"3 5\"></path><polyline fill=none stroke=var(--trace) stroke-width=2.5>"), Da = /* @__PURE__ */ V("<span>Waiting for baseline"), Oa = /* @__PURE__ */ V("<svg><circle r=4 fill=var(--trace)><title> · <!></svg>", 2), ka = /* @__PURE__ */ V("<section class=heading><div><small><!> <!></small><h1></h1></div><button class=primary>"), Aa = /* @__PURE__ */ V("<section class=card><div class=stats><div><small>Best · </small><strong></strong></div><div><small>Baseline</small><strong></strong></div><div><small>Gain</small><strong></strong></div><div><small>Elapsed</small><strong></strong></div></div><footer><span> · <!></span><span>"), ja = /* @__PURE__ */ V("<nav><button>Archive"), Ma = /* @__PURE__ */ V("<h2>Iterations <span> / <!>"), Na = /* @__PURE__ */ V("<p>"), Pa = /* @__PURE__ */ V("<button>"), Fa = /* @__PURE__ */ V("<p>No completed iterations yet."), Ia = /* @__PURE__ */ V("<button class=row><span>#</span><b></b><span></span><em>"), La = /* @__PURE__ */ V("<section class=review><h3></h3><dl><dt>Model</dt><dd> · <!></dd><dt>Goal</dt><dd> <!><!></dd><dt>Budget</dt><dd> · <!></dd><dt>Sampling</dt><dd> · <!></dd><dt>Metric</dt><dd><code></code></dd><dt>Checks</dt><dd></dd><dt>Protected</dt><dd></dd></dl><details><summary>Full plan</summary><pre>"), Ra = /* @__PURE__ */ V("<dt>Setup"), za = /* @__PURE__ */ V("<dd><code>"), Ba = /* @__PURE__ */ V("<code>"), Va = /* @__PURE__ */ V("<dialog><header><h2></h2><button>Close</button></header><!><footer><!><!>"), Ha = /* @__PURE__ */ V("<pre>"), Ua = /* @__PURE__ */ V("<p role=alert>"), Wa = /* @__PURE__ */ V("<button>Revise"), Ga = /* @__PURE__ */ V("<button class=primary>"), Ka = /* @__PURE__ */ V("<button class=primary>Apply changes"), qa = /* @__PURE__ */ V("<header class=mast><b>Looper</b><div class=mast-actions data-tauri-drag-region=false><button class=settings-button aria-label=Settings title=Settings aria-keyshortcuts=\"Meta+, Control+,\">"), Ja = /* @__PURE__ */ V("<div><div class=content><!><!>"), Ya = /* @__PURE__ */ V("<button class=settings-button title=\"Toggle repositories\"aria-label=\"Toggle repositories\">"), Xa = /* @__PURE__ */ V("<button type=button class=\"context project\"data-tauri-drag-region=false title=\"Open repository\"aria-keyshortcuts=\"Meta+O Control+O\"><span></span><!>"), Za = /* @__PURE__ */ V("<div class=context><span></span><div>"), Qa = /* @__PURE__ */ V("<section class=\"setup welcome\"><h1>Choose a repository</h1><button type=button class=primary>Open repository<kbd>"), $a = /* @__PURE__ */ V("<p>Connecting…"), eo = (e) => e ? "true" : "false", to = {
	init: "Draft plan",
	run: "Start run",
	stop: "Stop",
	resume: "Resume",
	diff: "Review changes",
	plan: "Review plan"
}, no = (e) => e == null ? "—" : e.toLocaleString("en-US", { maximumSignificantDigits: 6 }), [G, ro] = I(), [K, io] = I(""), [ao, oo] = I(""), [so, co] = I(""), [q, lo] = I(), J = () => G().run, Y = () => G().plan, uo = Ar(() => G()?.records.toReversed() ?? []), X = window.__TAURI__?.core.invoke, [fo, po] = I(!1), [mo, ho] = I([]), [go, _o] = I(localStorage.getItem("looper.sidebar") !== "hidden"), [vo, yo] = I(0), bo = Ar(() => mo().toSorted((e, t) => e.path.localeCompare(t.path))), xo = (e) => e.split("/").at(-1);
function So() {
	var e = ta(), t = e.firstChild.firstChild.nextSibling;
	return t._$$click = () => Co(), W(t, L(Z, { name: "plus" })), W(e, L(R, {
		get each() {
			return bo();
		},
		keyed: (e) => e.path,
		children: (e) => (() => {
			var t = na(), n = t.firstChild, r = n.firstChild, i = r.nextSibling, a = n.nextSibling;
			return t._$$click = () => {
				e().selected || Co(e().path);
			}, W(n, L(Z, { name: "folder" }), r), W(n, () => xo(e().path), i), W(a, () => e().objective || "No objective"), W(t, (() => {
				var t = B(() => !!e().objective);
				return () => t() ? (() => {
					var t = ra(), n = t.firstChild, r = n.nextSibling, i = r.nextSibling;
					return W(t, () => e().status || "Draft", r), W(t, () => e().elapsed, i), W(i, () => e().gain), z(() => ui(e().status), (e, t) => {
						li(n, e, t);
					}), t;
				})() : void 0;
			})(), null), z(() => ({
				e: e().path,
				t: eo(e().selected),
				a: fo() || !!K()
			}), ({ e, t: n, a: r }, i) => {
				e !== i?.e && H(t, "title", e), n !== i?.t && H(t, "aria-current", n), r !== i?.a && H(t, "disabled", r);
			}), t;
		})()
	}), null), z(() => fo() || !!K(), (e) => {
		H(t, "disabled", e);
	}), e;
}
async function Co(e) {
	if (!(!X || fo() || K() || q())) {
		po(!0), oo("");
		try {
			(e ? await X("select_repository", { path: e }).then(() => !0) : await X("choose_repository")) && (yo((e) => e + 1), document.querySelector(".content")?.scrollTo(0, 0), ro(null), await To());
		} catch (e) {
			oo(String(e));
		} finally {
			po(!1);
		}
	}
}
async function wo(e) {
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
async function To() {
	let e = vo() + 1;
	yo(e);
	try {
		let t = await wo();
		if (e !== vo()) return;
		if (ro(t), X && t) {
			let t = await X("repositories");
			if (e !== vo()) return;
			ho(t);
		}
		co("");
	} catch (t) {
		if (e !== vo()) return;
		co("Dashboard disconnected · " + (t instanceof Error ? t.message : String(t)));
	}
}
async function Eo(e, ...t) {
	if (!(fo() || K())) {
		io(e), oo("");
		try {
			let n = await wo(t), r = typeof n == "string" ? {} : n, [i] = t;
			[
				"plan",
				"init",
				"revise"
			].includes(i) ? lo({
				title: "Evaluation plan",
				plan: r.plan,
				digest: r.digest
			}) : [
				"run",
				"resume",
				"stop",
				"archive",
				"approve"
			].includes(i) ? lo() : lo({
				title: e,
				text: i === "diff" ? r.patch || "No changes" : typeof n == "string" ? n || "No changes" : JSON.stringify(r, null, 2),
				apply: i === "diff" && r.patch && r.revision
			});
		} catch (e) {
			oo(e instanceof Error ? e.message : String(e));
		} finally {
			await To(), io("");
		}
	}
}
var Do = {
	sidebar: Ti,
	plus: Ei,
	settings: Di,
	back: Oi,
	plug: ki,
	monitor: Ai,
	search: ji,
	folder: Mi,
	check: Ni,
	down: Pi,
	forward: Fi,
	tune: Ii
};
function Z(e) {
	var t = ia();
	return z(() => Do[e.name].replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, ""), (e) => {
		t.innerHTML = e;
	}), t;
}
function Oo(e, t = "#efefef") {
	return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${t}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="${e}"/></svg>`);
}
var ko = Oo("M5 4v16M19 4L5 15M10 11l9 9"), Ao = Oo("M5 5h14L5 19h14M4 12h16"), jo = Oo("M3 6q9 0 9 9q0-9 9-9M3 12l9 8 9-8", "#5596ff"), Mo = Oo("M12 12C3-5-3 26 9 16L15 8C27-2 21 29 12 12Z", "#448aff"), No = [
	{
		id: "codex",
		name: "Codex",
		image: Yi
	},
	{
		id: "claude",
		name: "Claude",
		image: Xi
	},
	{
		id: "grok",
		name: "Grok Build",
		image: Zi
	},
	{
		id: "antigravity",
		name: "Antigravity",
		image: $i
	},
	{
		id: "t3",
		name: "T3 Code",
		image: qi
	},
	{
		id: "opencode",
		name: "OpenCode",
		image: Ji
	}
], Po = "looper.preferences.v1", Fo = {
	provider: "codex",
	iterations: 20,
	disabled: [],
	models: {},
	animate: !0,
	wrap: !0
};
function Io() {
	try {
		let e = JSON.parse(localStorage.getItem(Po) ?? "null"), t = No.filter(({ id: t }) => Array.isArray(e?.disabled) && e.disabled.includes(t)).map(({ id: e }) => e), n = No.filter(({ id: e }) => !t.includes(e));
		return !e || !n.length ? Fo : {
			provider: n.find(({ id: t }) => t === e.provider)?.id ?? n.at(0).id,
			disabled: t,
			iterations: Number.isSafeInteger(e.iterations) && e.iterations > 0 ? e.iterations : Fo.iterations,
			models: Object.fromEntries(No.filter(({ id: t }) => typeof e.models?.[t] == "string").map(({ id: t }) => [t, e.models[t]])),
			animate: e.animate !== !1,
			wrap: e.wrap !== !1
		};
	} catch {
		return Fo;
	}
}
var [Q, Lo] = I(Io()), [Ro, zo] = I(!1), [$, Bo] = I(""), Vo = Ar(() => No.filter(({ id: e }) => !Q().disabled.includes(e)));
function Ho(e) {
	let t = {
		...Q(),
		...e
	};
	Lo(t);
	try {
		localStorage.setItem(Po, JSON.stringify(t)), zo(!1);
	} catch {
		zo(!0);
	}
}
function Uo(e, t) {
	let n = t ? Q().disabled.filter((t) => t !== e.id) : [...Q().disabled, e.id], r = No.find(({ id: e }) => !n.includes(e));
	r && (Ho({
		disabled: n,
		provider: n.includes(Q().provider) ? r.id : Q().provider
	}), t && is(e));
}
var Wo = [
	["General", "tune"],
	["Providers", "plug"],
	["Appearance", "monitor"]
];
function Go(e) {
	hr(() => {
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
	var t = aa();
	return W(t, L(R, {
		get each() {
			return e.items;
		},
		children: (t, n) => (() => {
			var r = oa(), i = r.firstChild, a = i.nextSibling;
			return r._$$click = () => e.pick(t), r._$$mousemove = () => e.highlight(n()), r._$$mousedown = (e) => e.preventDefault(), W(r, (() => {
				var e = B(() => !!t.image);
				return () => e() ? (() => {
					var e = sa();
					return z(() => t.image, (t) => {
						H(e, "src", t);
					}), e;
				})() : void 0;
			})(), i), W(i, () => t.name), W(r, (() => {
				var n = B(() => t.id === e.value);
				return () => n() ? L(Z, { name: "check" }) : void 0;
			})(), a), z(() => ({
				e: e.id + "-" + n(),
				t: eo(t.id === e.value),
				a: ui(n() === e.active ? "active" : ""),
				o: t.id || t.name
			}), ({ e, t, a: n, o: i }, a) => {
				e !== a?.e && H(r, "id", e), t !== a?.t && H(r, "aria-selected", t), li(r, n, a?.a), i !== a?.o && H(r, "title", i);
			}), r;
		})()
	})), z(() => ({
		e: e.id,
		t: e.label
	}), ({ e, t: n }, r) => {
		e !== r?.e && H(t, "id", e), n !== r?.t && H(t, "aria-label", n);
	}), t;
}
function Ko(e) {
	let [t, n] = I(-1), r = () => t() >= 0, i = () => e.items.findIndex((t) => t.id === e.value), a = () => n(-1), o = (t) => {
		a(), t && e.onPick(t.id);
	}, s = (r) => {
		n(Math.max(0, r)), hr(() => document.getElementById(e.id + "-" + t())?.scrollIntoView({ block: "nearest" }));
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
		var n = ca(), o = n.firstChild;
		return n._$$keydown = l, n._$$click = (e) => {
			e.currentTarget.focus({ preventScroll: !0 }), r() ? a() : s(i());
		}, W(o, () => e.displayValue ?? e.items.at(i())?.name), W(n, L(Z, { name: "down" }), null), z(() => ({
			e: e.label,
			t: e.disabled,
			a: eo(r()),
			o: r() ? e.id : void 0,
			i: r() ? e.id + "-" + t() : void 0
		}), ({ e, t, a: r, o: i, i: a }, o) => {
			e !== o?.e && H(n, "aria-label", e), t !== o?.t && H(n, "disabled", t), r !== o?.a && H(n, "aria-expanded", r), i !== o?.o && H(n, "aria-controls", i), a !== o?.i && H(n, "aria-activedescendant", a);
		}), n;
	})(), B(() => B(() => !!r())() ? L(Go, {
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
function qo(e) {
	let t = e.provider, n = () => !Q().disabled.includes(t.id), r = () => Q().models[t.id] ?? "", i = Ar(() => {
		let e = Xo()[t.id] ?? [], n = [{
			id: "",
			name: "Default"
		}];
		return r() && !e.some((e) => e.id === r()) && n.push({
			id: r(),
			name: es(t.id, r())
		}), n.concat(e.map(({ id: e, name: n }) => ({
			id: e,
			name: es(t.id, e, n)
		})));
	});
	var a = la(), o = a.firstChild, s = o.nextSibling, c = s.nextSibling;
	return W(s, () => t.name), W(a, L(Ko, {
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
			return rs({
				provider: t.id,
				model: r()
			});
		},
		onPick: (e) => Ho({ models: {
			...Q().models,
			[t.id]: e
		} })
	}), c), c.addEventListener("change", (e) => Uo(t, e.currentTarget.checked)), z(() => ({
		e: t.image,
		t: "Enable " + t.name,
		a: n(),
		o: n() && Vo().length === 1,
		i: Fr()
	}), ({ e, t, a: n, o: r, i }, a) => {
		e !== a?.e && H(o, "src", e), t !== a?.t && H(c, "aria-label", t), n === a?.a && i || (c.checked = n), r !== a?.o && H(c, "disabled", r);
	}), a;
}
function Jo() {
	var e = ua(), t = e.firstChild, n = t.firstChild, r = n.firstChild, i = n.nextSibling, a = t.nextSibling, o = a.firstChild, s = o.nextSibling, c = s.nextSibling, l = c.nextSibling, u = l.nextSibling;
	return n._$$click = () => Bo(""), W(n, L(Z, { name: "back" }), r), W(i, L(R, {
		each: Wo,
		children: ([e, t]) => (() => {
			var n = da(), r = n.firstChild, i = r.nextSibling;
			return n._$$click = () => Bo(e), W(n, L(Z, { name: t }), r), W(n, e, i), z(() => $() === e ? "page" : void 0, (e) => {
				H(n, "aria-current", e);
			}), n;
		})()
	})), W(o, $), W(a, (() => {
		var e = B(() => $() === "General");
		return () => e() ? [
			fa(),
			(() => {
				var e = pa();
				return W(e, L(Ko, {
					id: "default-provider",
					label: "Default provider",
					get value() {
						return Q().provider;
					},
					get items() {
						return Vo();
					},
					onPick: (e) => Ho({ provider: e })
				}), null), e;
			})(),
			(() => {
				var e = ma(), t = e.firstChild.nextSibling;
				return t.addEventListener("blur", (e) => {
					e.currentTarget.value = String(Q().iterations);
				}), t._$$input = (e) => {
					let t = e.currentTarget;
					t.validity.valid && Number.isSafeInteger(t.valueAsNumber) && Ho({ iterations: t.valueAsNumber });
				}, z(() => Q().iterations, (e) => {
					t.value = e ?? "";
				}), e;
			})()
		] : void 0;
	})(), s), W(a, (() => {
		var e = B(() => $() === "Providers");
		return () => e() ? [ha(), L(R, {
			each: No,
			children: (e) => L(qo, { provider: e })
		})] : void 0;
	})(), c), W(a, (() => {
		var e = B(() => $() === "Appearance");
		return () => e() ? [
			ga(),
			(() => {
				var e = _a(), t = e.firstChild.nextSibling;
				return t.addEventListener("change", (e) => Ho({ animate: e.currentTarget.checked })), z(() => Q().animate, (e) => {
					t.checked = e;
				}), e;
			})(),
			(() => {
				var e = va(), t = e.firstChild.nextSibling;
				return t.addEventListener("change", (e) => Ho({ wrap: e.currentTarget.checked })), z(() => Q().wrap, (e) => {
					t.checked = e;
				}), e;
			})()
		] : void 0;
	})(), l), W(a, (() => {
		var e = B(() => !!Ro());
		return () => e() ? ya() : void 0;
	})(), u), e;
}
var Yo = {
	gpt: Yi,
	claude: Xi,
	gemini: ea,
	grok: Qi,
	composer: Zi,
	kimi: ko,
	glm: Ao,
	deepseek: jo,
	muse: Mo
}, [Xo, Zo] = I({}), Qo = /* @__PURE__ */ new Set();
function $o(e, t) {
	return e === "opencode" ? t.slice(t.lastIndexOf("/") + 1) : t.replace(/^(codex|claudeAgent|cursor|antigravity)\//, "");
}
function es(e, t, n) {
	if (!t) return "Default";
	let r = ts($o(e, t), n);
	return e === "opencode" && t.includes("/") ? r + " · " + t.slice(0, t.lastIndexOf("/")) : r;
}
function ts(e, t) {
	return t ? t.replace(/^(opus|sonnet|haiku|fable)\b/i, "Claude $1") : /^(opus|sonnet|haiku|fable)$/.test(e) ? "Claude " + e.charAt(0).toUpperCase() + e.slice(1) : e.replace(/-\d{8}$/, "").replace(/^(claude-[a-z]+-\d+)-(\d+)/i, "$1.$2").replace(/^glm-(\d+)p(\d+)/, "glm-$1.$2").replace(/^deepseek-v(\d)(\d)/, "deepseek-V$1.$2").replace(/[-_]+/g, " ").replace(/\b[a-z]/g, (e) => e.toUpperCase()).replace(/^Gpt /, "GPT-").replace(/^Glm /, "GLM-").replace(/^Deepseek /, "DeepSeek ");
}
function ns(e) {
	return Xo()[e]?.find((e) => e.isDefault);
}
function rs(e) {
	let t = e.model ? Xo()[e.provider]?.find((t) => t.id === e.model) : ns(e.provider);
	return es(e.provider, e.model || t?.id, t?.name);
}
async function is(e) {
	let t = e.id;
	if (!(Xo()[t]?.length || Qo.has(t))) {
		Qo.add(t);
		try {
			let e = X ? await X("models", { provider: t }) : await fetch("/api/models/" + t).then((e) => e.ok ? e.json() : []);
			Zo((n) => ({
				...n,
				[t]: e.map((e) => typeof e == "string" ? { id: e } : e)
			}));
		} catch {
			Zo((e) => ({
				...e,
				[t]: []
			}));
		} finally {
			Qo.delete(t);
		}
	}
}
var as = (e) => e.toLowerCase().replace(/[^a-z0-9]/g, "");
function os() {
	let [e, t] = I(null), n = () => {
		let t = Q().provider, n = e();
		return n && !Q().disabled.includes(n.provider) ? n : {
			provider: t,
			model: Q().models[t] ?? ""
		};
	}, [r, i] = I("codex"), [a, o] = I(""), [s, c] = I(!1), [l, u] = I(0), d = () => No.find((e) => e.id === n().provider), f = Ar(() => {
		let e = as(a()), t = No.filter((e) => e.id === r()).flatMap((t) => [{ id: "" }, ...Xo()[t.id] ?? []].map(({ id: e, name: n }) => ({
			id: e,
			name: es(t.id, e, n),
			image: Yo[$o(t.id, e).split("-").at(0) ?? ""] ?? t.image
		})).filter((t) => as(t.name).includes(e) || as(t.id).includes(e))), n = a().trim();
		return n && (r() !== "t3" || /^(codex|claudeAgent|cursor|antigravity)\/[^-]/.test(n)) && (r() !== "opencode" || /^[\w.-]+\/[^/-][^/]*(?:\/[^/]+)*$/.test(n)) && /^[\w][\w.:/@+[\]-]*$/.test(n) && !t.some((t) => t.id === n || as(t.name) === e) && t.push({
			id: n,
			name: "Use “" + n + "”",
			image: No.find((e) => e.id === r()).image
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
		i(e.id), o(""), u(0), is(e), hr(() => {
			_(), g().focus({ preventScroll: !0 }), document.getElementById("model-list").scrollTop = 0, (e.id === n().provider || Q().models[e.id]) && (u(Math.max(0, f().findIndex((t) => t.id === (e.id === n().provider ? n().model : Q().models[e.id])))), hr(y));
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
		n == null || t < 0 || a() && ["Home", "End"].includes(e.key) || (e.preventDefault(), u(n), hr(y));
	};
	hr(() => {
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
	var te = ba(), ne = te.firstChild, re = ne.nextSibling, S = re.nextSibling, C = S.firstChild, ie = C.nextSibling, ae = S.nextSibling, oe = ae.firstChild, se = oe.nextSibling.firstChild, w = se.firstChild, ce = se.nextSibling, le = ce.firstChild, ue = le.nextSibling;
	return S._$$click = () => {
		s() ? v(!0) : (c(!0), b(d()));
	}, W(ie, () => rs(n())), W(S, L(Z, { name: "down" }), null), ae._$$keydown = (e) => {
		e.key === "Escape" && v(!0);
	}, W(oe, L(R, {
		get each() {
			return Vo();
		},
		children: (e) => (() => {
			var t = xa(), n = t.firstChild;
			return t._$$click = () => b(e), z(() => ({
				e: e.name,
				t: e.name,
				a: eo(r() === e.id),
				o: e.image
			}), ({ e, t: r, a: i, o: a }, o) => {
				e !== o?.e && H(t, "title", e), r !== o?.t && H(t, "aria-label", r), i !== o?.a && H(t, "aria-pressed", i), a !== o?.o && H(n, "src", a);
			}), t;
		})()
	})), W(se, L(Z, { name: "search" }), w), w._$$keydown = ee, w._$$input = (e) => {
		o(e.currentTarget.value), u(0), document.getElementById("model-list").scrollTop = 0;
	}, W(ce, L(R, {
		get each() {
			return f();
		},
		children: (e, t) => (() => {
			var i = Sa(), a = i.firstChild, o = a.nextSibling;
			return i._$$click = () => x(e), i._$$mousedown = (e) => e.preventDefault(), i._$$mousemove = () => u(t()), W(o, () => e.name), W(i, (() => {
				var t = B(() => n().provider === r() && e.id === n().model);
				return () => t() ? L(Z, { name: "check" }) : void 0;
			})(), null), z(() => ({
				e: "model-row-" + t(),
				t: eo(n().provider === r() && e.id === n().model),
				a: ui(p() === t() ? "active" : ""),
				o: e.id || e.name,
				i: e.image
			}), ({ e, t, a: n, o: r, i: o }, s) => {
				e !== s?.e && H(i, "id", e), t !== s?.t && H(i, "aria-selected", t), li(i, n, s?.a), r !== s?.o && H(i, "title", r), o !== s?.i && H(a, "src", o);
			}), i;
		})()
	}), le), W(ce, (() => {
		var e = B(() => !(Xo()[r()] && Xo()[r()].length && f().length));
		return () => e() ? (() => {
			var e = Ca();
			return W(e, (() => {
				var e = B(() => !Xo()[r()]);
				return () => e() ? "Loading models…" : B(() => !Xo()[r()].length)() ? r() === "t3" || r() === "opencode" ? "Enter a provider/model ID above." : "No catalog available. Enter a model ID above." : "No matching models";
			})()), e;
		})() : void 0;
	})(), ue), z(() => ({
		e: n().provider,
		t: n().model || (n().provider === "t3" ? ns("t3")?.id : "") || "",
		a: eo(s()),
		o: "Model, " + d().name + ", " + rs(n()),
		i: d().name + " · " + rs(n()),
		n: d().image,
		s: !s(),
		h: eo(s()),
		r: p() >= 0 ? "model-row-" + p() : void 0,
		d: a(),
		l: Fr()
	}), ({ e, t, a: n, o: r, i, n: a, s: o, h: s, r: c, d: l, l: u }, d) => {
		e === d?.e && u || (ne.value = e ?? ""), t === d?.t && u || (re.value = t ?? ""), n !== d?.a && H(S, "aria-expanded", n), r !== d?.o && H(S, "aria-label", r), i !== d?.i && H(S, "title", i), a !== d?.n && H(C, "src", a), o !== d?.s && H(ae, "hidden", o), s !== d?.h && H(w, "aria-expanded", s), c !== d?.r && H(w, "aria-activedescendant", c), l === d?.d && u || (w.value = l ?? "");
	}), te;
}
function ss() {
	var e = wa(), t = e.firstChild, n = t.nextSibling.firstChild, r = n.nextSibling, i = r.firstChild, a = i.firstChild, o = a.nextSibling;
	return e.addEventListener("submit", (e) => {
		e.preventDefault();
		let t = new FormData(e.currentTarget), n = [
			"--provider",
			String(t.get("provider") ?? ""),
			"--experiments",
			String(Q().iterations)
		], r = String(t.get("model") ?? "").trim();
		r && n.push("--model", r), Eo("Drafting plan", "init", ...n, "--", String(t.get("objective") ?? ""));
	}), W(e, L(Ki, { get paused() {
		return !Q().animate || !!$();
	} }), t), n._$$keydown = (e) => {
		e.key === "Enter" && (e.metaKey || e.ctrlKey) && !e.isComposing && !K() && (e.preventDefault(), e.currentTarget.form?.requestSubmit());
	}, W(r, L(os, {}), i), W(i, () => K() || "Draft plan", a), W(i, L(Z, { name: "forward" }), o), z(() => !!K(), (e) => {
		H(i, "disabled", e);
	}), e;
}
function cs() {
	let e = Ar(() => {
		let e = [J().initial?.mean, ...G().records.map((e) => e.reading?.mean)], t = e.filter((e) => Number.isFinite(e)), n = Math.min(...t), r = Math.max(...t);
		return e.flatMap((t, i) => t == null ? [] : [{
			index: i,
			value: t,
			x: 10 + i * 880 / Math.max(1, e.length - 1),
			y: r === n ? 88 : 154 - 132 * (t - n) / (r - n)
		}]);
	});
	var t = Ta();
	return W(t, (() => {
		var t = B(() => !!e().length);
		return () => t() ? (() => {
			var t = Ea(), n = t.firstChild.nextSibling;
			return W(t, L(R, {
				get each() {
					return e();
				},
				children: (e) => (() => {
					var t = Oa(), n = t.firstChild, r = n.firstChild, i = r.nextSibling;
					return W(n, (() => {
						var t = B(() => !!e.index);
						return () => t() ? "#" + e.index : "Baseline";
					})(), r), W(n, () => no(e.value), i), z(() => ({
						e: e.x,
						t: e.y
					}), ({ e, t: n }, r) => {
						e !== r?.e && H(t, "cx", e), n !== r?.t && H(t, "cy", n);
					}), t;
				})()
			}), null), z(() => e().map((e) => e.x + "," + e.y).join(" "), (e) => {
				H(n, "points", e);
			}), t;
		})() : Da();
	})()), t;
}
function ls() {
	let e = () => G().action;
	return [
		(() => {
			var t = ka(), n = t.firstChild, r = n.firstChild, i = r.firstChild, a = i.nextSibling, o = a.nextSibling, s = r.nextSibling, c = n.nextSibling;
			return W(r, (() => {
				var e = B(() => !!Y().agents.experiment.model);
				return () => e() ? rs(Y().agents.experiment) + " · " : Y().agents.experiment.model;
			})(), i), W(r, () => J().status || "Draft", a), W(r, (() => {
				var e = B(() => !!J().phase);
				return () => e() ? " · " + J().phase : J().phase;
			})(), o), W(s, () => Y().objective), c._$$click = () => Eo(to[e()], e()), W(c, () => K() || to[e()]), z(() => !!K(), (e) => {
				H(c, "disabled", e);
			}), t;
		})(),
		B(() => B(() => !!J().message)() ? (() => {
			var e = Na();
			return W(e, () => J().message), e;
		})() : void 0),
		(() => {
			var e = Aa(), t = e.firstChild, n = t.firstChild, r = n.firstChild, i = r.nextSibling, a = n.nextSibling, o = a.firstChild.nextSibling, s = a.nextSibling, c = s.firstChild.nextSibling, l = s.nextSibling.firstChild.nextSibling, u = t.nextSibling, d = u.firstChild, f = d.firstChild, p = f.nextSibling, m = d.nextSibling;
			return W(r, () => Y().method.unit, null), W(i, () => no(J().score?.mean)), W(o, () => no(J().initial?.mean)), W(c, () => G().gain), W(l, () => G().elapsed), W(e, L(cs, {}), u), W(d, () => Y().method.direction, f), W(d, () => Y().method.unit, p), W(m, (() => {
				var e = B(() => Y().method.target != null);
				return () => e() && "Target " + no(Y().method.target);
			})()), e;
		})(),
		(() => {
			var e = ja(), t = e.firstChild;
			return W(e, L(R, {
				each: [
					"Plan",
					"Journal",
					"Scratchpad",
					"Diff"
				],
				children: (e) => (() => {
					var t = Pa();
					return t._$$click = () => Eo(e, e.toLowerCase()), W(t, e), z(() => !!K(), (e) => {
						H(t, "disabled", e);
					}), t;
				})()
			}), t), t._$$click = () => {
				confirm("Archive this objective and keep its history?") && Eo("Archive", "archive");
			}, z(() => !!K() || J().status === "running", (e) => {
				H(t, "disabled", e);
			}), e;
		})(),
		(() => {
			var e = Ma(), t = e.firstChild.nextSibling, n = t.firstChild, r = n.nextSibling;
			return W(t, () => J().count, n), W(t, () => Y().budget.experiments, r), e;
		})(),
		B(() => B(() => !!J().pending)() ? (() => {
			var e = Na();
			return W(e, () => J().pending?.idea.hypothesis), e;
		})() : void 0),
		L(R, {
			get each() {
				return uo();
			},
			keyed: (e) => e.id,
			get fallback() {
				return Fa();
			},
			children: (e) => (() => {
				var t = Ia(), n = t.firstChild, r = n.nextSibling, i = r.nextSibling, a = i.nextSibling;
				return t._$$click = () => Eo("Iteration " + e().id, "experiment", "show", String(e().id)), W(n, () => e().id, null), W(r, () => e().hypothesis), W(i, () => e().outcome), W(a, () => no(e().reading?.mean)), z(() => ({
					e: !!K(),
					t: ui(e().outcome)
				}), ({ e, t: n }, r) => {
					e !== r?.e && H(t, "disabled", e), li(i, n, r?.t);
				}), t;
			})()
		})
	];
}
var us = (e, t) => no(e) + " " + t + (e === 1 ? "" : "s");
function ds(e) {
	let t = () => e.plan.method;
	var n = La(), r = n.firstChild, i = r.nextSibling, a = i.firstChild.nextSibling, o = a.firstChild, s = o.nextSibling, c = a.nextSibling.nextSibling, l = c.firstChild, u = l.nextSibling, d = u.nextSibling, f = c.nextSibling.nextSibling, p = f.firstChild, m = p.nextSibling, h = f.nextSibling.nextSibling, g = h.firstChild, _ = g.nextSibling, v = h.nextSibling, y = v.nextSibling, b = y.firstChild, x = y.nextSibling.nextSibling, ee = x.nextSibling.nextSibling, te = i.nextSibling, ne = te.firstChild, re = ne.nextSibling;
	return W(r, () => e.plan.objective), W(a, () => No.find((t) => t.id === e.plan.agents.experiment.provider)?.name, o), W(a, () => rs(e.plan.agents.experiment), s), W(c, () => t().direction === "maximize" ? "Maximize" : "Minimize", l), W(c, () => t().unit, u), W(c, (() => {
		var e = B(() => t().target != null);
		return () => e() ? " · target " + no(t().target) : "";
	})(), d), W(f, () => us(e.plan.budget.experiments, "iteration"), p), W(f, () => us(e.plan.budget.seconds, "second"), m), W(h, () => us(t().samples, "sample"), g), W(h, () => us(t().warmups, "warmup"), _), W(i, (() => {
		var e = B(() => !!t().setup);
		return () => e() ? [Ra(), (() => {
			var e = za();
			return W(e.firstChild, () => t().setup), e;
		})()] : void 0;
	})(), v), W(b, () => t().metric), W(x, L(R, {
		get each() {
			return t().checks;
		},
		fallback: "None",
		children: (e) => (() => {
			var t = Ba();
			return W(t, e), t;
		})()
	})), W(ee, L(R, {
		get each() {
			return t().protect;
		},
		fallback: "None",
		children: (e) => (() => {
			var t = Ba();
			return W(t, e), t;
		})()
	})), W(n, (() => {
		var e = B(() => !!(t().rationale && t().rationale !== "User supplied"));
		return () => e() ? (() => {
			var e = Na();
			return W(e, () => t().rationale), e;
		})() : void 0;
	})(), te), W(ne, L(Z, { name: "down" }), null), W(re, () => JSON.stringify(e.plan, null, 2)), n;
}
function fs() {
	var e = Va(), t = e.firstChild, n = t.firstChild, r = n.nextSibling, i = t.nextSibling, a = i.nextSibling, o = a.firstChild, s = o.nextSibling;
	return e.addEventListener("cancel", () => lo()), fi(() => (e) => {
		hr(() => e.showModal());
	}, e), W(n, () => q()?.title), r._$$click = () => {
		lo(), oo("");
	}, W(e, L(Pr, {
		get when() {
			return q()?.plan;
		},
		get fallback() {
			var e = Ha();
			return W(e, () => q()?.text), e;
		},
		children: (e) => L(ds, { get plan() {
			return e();
		} })
	}), i), W(e, (() => {
		var e = B(() => !!ao());
		return () => e() ? (() => {
			var e = Ua();
			return W(e, ao), e;
		})() : void 0;
	})(), a), W(a, (() => {
		var e = B(() => !!(q()?.digest && q()?.digest !== J().approved));
		return () => e() ? [(() => {
			var e = Wa();
			return e._$$click = () => {
				let e = prompt("What should the verifier change?");
				e && Eo("Revising", "revise", e);
			}, z(() => !!K(), (t) => {
				H(e, "disabled", t);
			}), e;
		})(), (() => {
			var e = Ga();
			return e._$$click = () => {
				let e = q()?.digest;
				if (e) return Eo("Approve", "approve", e);
			}, W(e, () => K() || "Approve plan"), z(() => !!K(), (t) => {
				H(e, "disabled", t);
			}), e;
		})()] : void 0;
	})(), o), W(a, (() => {
		var e = B(() => !!q()?.apply);
		return () => e() ? (() => {
			var e = Ka();
			return e._$$click = () => {
				let e = q()?.apply;
				if (e) return Eo("Apply", "apply", "--expected", e);
			}, z(() => !!K(), (t) => {
				H(e, "disabled", t);
			}), e;
		})() : void 0;
	})(), s), z(() => q()?.title, (t) => {
		H(e, "aria-label", t);
	}), e;
}
var ps = /* @__PURE__ */ new Set([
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
function ms() {
	let e = document.querySelector(".mast"), t = new ResizeObserver(() => {
		let t = e.querySelector(".mast-actions"), n = t ? Math.ceil(innerWidth - t.getBoundingClientRect().left) : 0;
		X?.("set_header_inset", { inset: n });
	});
	return t.observe(e.querySelector("b")), t;
}
function hs() {
	return hr(() => {
		let e = new AbortController(), t = {
			capture: !0,
			signal: e.signal
		}, n = document.documentElement;
		X && (n.classList.add("native"), n.classList.toggle("mac", navigator.platform.startsWith("Mac")), document.addEventListener("keydown", (e) => {
			(e.metaKey || e.ctrlKey) && !$() && e.key.toLowerCase() === "o" && (e.preventDefault(), Co());
		}, t)), document.addEventListener("pointerdown", () => n.classList.add("pointer-focus"), t), document.addEventListener("keydown", (e) => {
			e.key === "," && (e.metaKey || e.ctrlKey) && !q() && !fo() ? (e.preventDefault(), document.querySelector(".settings-button")?.focus(), Bo("General")) : e.key === "Escape" && $() && !document.querySelector(".setting-options") && Bo(""), (ps.has(e.key) || e.target instanceof Element && e.target.matches("[role=\"combobox\"]")) && n.classList.remove("pointer-focus");
		}, t);
		let r = X && n.classList.contains("mac") ? ms() : null;
		for (let e of Vo()) is(e);
		To();
		let i = setInterval(() => {
			document.hidden || K() || fo() || G() === null || To();
		}, 2e3);
		return () => {
			clearInterval(i), r?.disconnect(), e.abort(), n.classList.remove("pointer-focus");
		};
	}), [
		(() => {
			var e = qa(), t = e.firstChild, n = t.firstChild, r = t.nextSibling, i = r.firstChild;
			return W(t, L(Ri, {}), n), W(r, (() => {
				var e = B(() => !$());
				return () => e() ? X ? B(() => B(() => !!(G() || so()))() ? [(() => {
					var e = Ya();
					return e._$$click = () => {
						localStorage.setItem("looper.sidebar", go() ? "hidden" : "visible"), _o(!go());
					}, W(e, L(Z, { name: "sidebar" })), z(() => eo(go()), (t) => {
						H(e, "aria-expanded", t);
					}), e;
				})(), (() => {
					var e = Xa(), t = e.firstChild, n = t.nextSibling;
					return e._$$click = () => Co(), W(e, L(Z, { name: "folder" }), t), W(t, () => G()?.project || "Open repository"), W(e, L(Z, { name: "down" }), n), z(() => fo() || !!K(), (t) => {
						H(e, "disabled", t);
					}), e;
				})()] : void 0) : (() => {
					var e = Za(), t = e.firstChild, n = t.nextSibling;
					return W(e, L(Z, { name: "folder" }), t), W(t, () => G()?.project), W(n, (() => {
						var e = B(() => !!so());
						return () => e() ? "Offline" : G() ? "Local" : "Connecting";
					})()), z(() => ui(so() ? "connection offline" : "connection"), (e, t) => {
						li(n, e, t);
					}), e;
				})() : void 0;
			})(), i), i._$$click = () => Bo($() ? "" : "General"), W(i, L(Z, { name: "settings" })), z(() => ({
				e: X && navigator.platform.startsWith("Mac") ? "false" : "deep",
				t: eo(!!$()),
				a: fo()
			}), ({ e: t, t: n, a: r }, a) => {
				t !== a?.e && H(e, "data-tauri-drag-region", t), n !== a?.t && H(i, "aria-pressed", n), r !== a?.a && H(i, "disabled", r);
			}), e;
		})(),
		B(() => B(() => !!$())() ? L(Jo, {}) : void 0),
		(() => {
			var e = Ja(), t = e.firstChild, n = t.firstChild, r = n.nextSibling;
			return W(e, (() => {
				var e = B(() => !!(X && go() && mo().length > 0));
				return () => e() ? L(So, {}) : void 0;
			})(), t), W(t, (() => {
				var e = B(() => !!(so() || ao()));
				return () => e() ? (() => {
					var e = Ua();
					return W(e, () => so() || ao()), e;
				})() : void 0;
			})(), n), W(t, (() => {
				var e = B(() => !!G());
				return () => e() ? [L(Pr, {
					get when() {
						return Y();
					},
					get fallback() {
						return L(ss, {});
					},
					get children() {
						return L(ls, {});
					}
				}), L(Pr, {
					get when() {
						return q();
					},
					get children() {
						return L(fs, {});
					}
				})] : L(Pr, {
					get when() {
						return X && G() === null;
					},
					get fallback() {
						return $a();
					},
					get children() {
						var e = Qa(), t = e.firstChild, n = t.nextSibling, r = n.firstChild, i = r.nextSibling;
						return W(e, L(Ki, { get paused() {
							return !Q().animate || !!$();
						} }), t), n._$$click = () => Co(), W(n, L(Z, { name: "folder" }), r), W(i, () => navigator.platform.startsWith("Mac") ? "⌘ O" : "Ctrl O"), z(() => fo(), (e) => {
							H(n, "disabled", e);
						}), e;
					}
				});
			})(), r), z(() => ({
				e: !!$(),
				t: ui(Q().wrap ? "workspace" : "workspace nowrap")
			}), ({ e: t, t: n }, r) => {
				t !== r?.e && H(e, "hidden", t), li(e, n, r?.t);
			}), e;
		})()
	];
}
Jr(hs, document.querySelector("main")), Xr([
	"click",
	"mousedown",
	"mousemove",
	"keydown",
	"input"
]);
