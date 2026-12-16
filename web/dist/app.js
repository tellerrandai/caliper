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
		ee ||= [e], E();
	}
}
function S(e) {
	let t = ee;
	if (ee = void 0, t && !e) throw t[0];
}
function C(e, t = !1, n) {
	let r = e.R;
	if (r & 64) return;
	t && (n || e.T === null || e.T.me === null && e.T.Le === null || C(e, !1, !0), e.R = r | 64, e.X && ($t(e), (e.m & 1 && e.T?.Re != null || r & 2048 || vt.length) && E()));
	let i = n ? e.T.me : e.pe;
	for (n ? e.T.me = null : e.pe = null; i;) i.l &= -33, Ft(i, w), Wt(i), i.Me = i, C(i, !0), i = i.Ge;
	if (n || (e.be = 0), t && !n && !(r & 32) && e._parent !== null && !(e._parent.R & 64)) {
		let t = e.Me, n = e.Ge;
		t === null ? e._parent.pe = n : t.Ge = n, n !== null && (n.Me = t), e.Me = null;
	}
	if (re(e, n), t && e.ze) {
		let t = e.ze;
		e.ze = void 0, te(t);
	}
}
function ne(e, t) {
	let n = e.pe;
	t.Me = null, t.Ge = n, n !== null && (n.Me = t), e.pe = t;
}
function re(e, t) {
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
function ce() {
	return O;
}
function le(e, t = O) {
	return t && (t.ke ? Array.isArray(t.ke) ? t.ke.push(e) : t.ke = [t.ke, e] : t.ke = e), e;
}
function ue(e = !0) {
	C(this, e), ee && !D.Y && S();
}
function de(e) {
	let t = O, n = e?.transparent ?? !1, r = {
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
		dispose: ue
	};
	return t && ne(t, r), r;
}
function fe(e, t) {
	let n = de(t);
	return cr(n, e, ue.bind(n, !0));
}
// node_modules/@solidjs/signals/dist/prod/core/scheduler.js
var pe = null, me = null, he = null, ge = null, _e = null, ve = null, ye = null, be = null, xe = null, Se = null, Ce = null, we = null, Te = null, Ee = null, De = null, Oe = null, ke = null, Ae = null, je = null, Me = null, Ne = void 0, Pe = [];
function Fe(e, t = null) {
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
	return e || Pe.push(n), n;
}
var Ie = null, Le = null, Re = null;
function ze(e, t) {
	if (D.Y && !t || Le !== null) return Ue(e);
	Re === null ? Re = He(e) : We(He(e), Re), E();
}
function Be(e) {
	return e.T.Re = He(e.T.Re);
}
function Ve(e) {
	return e = He(e), Pe.indexOf(e) === -1 ? null : e;
}
function He(e) {
	for (; e.eo !== null;) e = e.eo;
	return e;
}
function Ue(e) {
	let t = e && Ve(e), n = Le;
	n === null ? (e === null || t) && (Le = t || Fe(!1)) : t && We(t, n), D.Y || E();
}
function We(e, t) {
	e = He(e), t = He(t), e === t || e.P || t.P || (e.eo = t, t.tt += e.tt, t.nt ||= e.nt, _t(t.ln, e.ln), _t(t.rn[0], e.rn[0]), _t(t.rn[1], e.rn[1]), _t(t.fn, e.fn), e.I !== null && _t(t.I ??= [], e.I), Pe.splice(Pe.indexOf(e), 1));
}
function Ge(e) {
	return e.tt !== 0 || qe(e.ln, e) || !!_e?.(e);
}
var Ke = null;
function qe(e, t, n) {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (!(!(i.m & 1) || i.R & 64 || i.l & 8192 || i.T.Re !== null && Be(i) !== t || n && !n(i, t))) {
			if (i.i === 1) {
				if (Je(i, Ke ?? t)) return !0;
			} else for (let e = i.o; e !== null; e = e.t) {
				let n = e.u;
				if ((n.i === 1 && n.m & 1 || n.R & 2048 || n.l & 16384 && n.m === 1) && (e.Ne === n.de || n.T?.U != null) && !(n.R & 64) && Je(n, Ke ?? t)) return !0;
			}
		}
	}
	return !1;
}
function Je(e, t) {
	return !Se?.(e) && !(e.R & 32 && Ye(e, t));
}
function Ye(e, t) {
	for (; e?.R & 32;) e = e._parent;
	return e?.l & 256 && e.T?.Re != null && Be(e) === He(t);
}
var Xe = [];
function Ze(e) {
	Xe.push(e);
}
var Qe = [];
function $e(e) {
	Ft(e, w), e.R &= -4, Qe.push(e);
}
function et(e, t) {
	e.l |= 256, tt(e, t);
}
function tt(e, t) {
	let n = wn(e);
	n.Re !== t && (n.Re = t, t.ln.push(e));
}
function nt(e, t) {
	for (let n = e.pe; n !== null; n = n.Ge) n.T?.Re?.P || (n.X !== void 0 && (n.l & 256 || et(n, t), n.l |= p), nt(n, t));
}
var w = {
	et: Array(2e3).fill(void 0),
	p: !1,
	Fe: 0,
	Et: 0
}, T = 0, rt = !1, it = !1, at = !1, ot = 0, st = 0, ct = 0;
function E() {
	it ? ft() : rt || (rt = !0, !ot && !D.Y && queueMicrotask(kt));
}
var lt = Symbol.for("solid-js/root-error-hook"), ut = "[REACTIVITY_HALTED]";
function dt(e) {
	if (it) return;
	it = !0, S(!0);
	let t = ut, n = e !== void 0 && globalThis.reportError;
	n || e === void 0 ? console.error(t) : console.error(t, e), n && n(e);
}
function ft() {
	at || (at = !0, console.error(ut));
}
var pt = class e {
	rn = [[], []];
	Y = !1;
	flush() {
		if (!this.Y) {
			this.Y = !0, Xn(), Ie = null, Re = null;
			try {
				Yt(), Rt(w, e._e), this.settle(), T++, rt = w.Et >= w.Fe || vt.length !== 0, this.run(1), this.run(2);
			} finally {
				this.Y = !1, Re = null;
			}
		}
	}
	settle() {
		he?.() && Rt(w, e._e);
		let t = Le;
		Le = null, me?.(t);
		let n = t !== null && !t.P ? He(t) : null;
		if (n !== null) {
			let e = vt.length;
			for (let t = 0; t < e; t++) {
				let e = vt[t];
				if (!(e.l & 2304) && (e.T === null || e.T.Re === null || !e.T.Re.P)) {
					if (e.ue === _ && e.m & 4 && e.i !== 1) continue;
					if (e.ue !== _ && !(e.m & 5) && e.T?.me == null && e.T?.Le == null && !e.T?.Te && ar(e, e.le, e.ue)) {
						e.ue = _, e.l &= -129;
						continue;
					}
					et(e, n);
				}
				e.l & 128 && nt(e, n);
			}
			vt.length = 0, Te?.(n), Qe.splice(0);
		} else {
			Ot();
			for (let e = 0; e < Xe.length; e++) {
				let t = Xe[e];
				t.T?.U == null && !t.Ae && Ut(t);
			}
		}
		Xe.length &&= 0;
		let r = this.rn;
		this.rn = [[], []];
		for (let e = Pe.length - 1; e >= 0; e--) {
			let t = Pe[e];
			Ge(t) || (Le && He(Le) === t && (Le = null), Pe.splice(e, 1), ge?.(t), ht(t), e = Pe.length);
		}
		Ee?.();
		let i = n && Ve(n);
		De?.(i);
		let a = i !== null;
		for (let e = 0; e < 2; e++) a && _t(i.rn[e], r[e]), this.rn[e] = a || this.rn[e].length ? [].concat(a ? [] : r[e], this.rn[e]) : r[e];
		if (Qe.length !== 0) {
			let e = Qe.splice(0).sort((e, t) => e.he - t.he);
			for (let t = 0; t < e.length; t++) e[t].R & 64 || xn(e[t]);
		}
		Ce?.();
	}
	run(e) {
		let t = this.rn[e - 1];
		t.length && (this.rn[e - 1] = [], At(t, e));
	}
	enqueue(e, t, n = Ie) {
		e && (n?.P ? n : this).rn[e - 1].push(t), E();
	}
	notify(e, t, n, r) {
		return be?.(e, n & t, r) ? !0 : t & 1 ? (n & 1 && Ie === null && Ue(null), !0) : !1;
	}
};
function mt(e) {
	let t;
	for (let n = 0; n < e.fn.length; n++) {
		let r = e.fn[n], a = r.T?.U?.source;
		if (!(r.R & 64 || r.m & 2 && (r.i || !(r.l & 8388608)) && a !== r && (a?.m ?? 2) & 2) && r.R & 2048) {
			t = 1, e.P || (r.R &= ~i), r.Ae = !1;
			for (let e = r.pe; e !== null; e = e.Ge) e.i && (e.Ae = !1);
			ve?.(r), jt(r);
		}
	}
	return e.fn.length = 0, t;
}
function ht(e) {
	let t = mt(e);
	for (let t = 0; t < e.ln.length; t++) {
		let n = e.ln[t];
		n.T.Re !== null && Be(n) === e && (n.T.Re = null, Dt(n));
	}
	t ? D.rn[1].push(() => gt(e)) : gt(e);
}
function gt(e) {
	for (let t = 0; t < 2; t++) _t(D.rn[t], e.rn[t]), e.rn[t] = [];
}
function _t(e, t) {
	for (let n = 0; n < t.length; n++) e.push(t[n]);
}
var vt = [];
function yt(e, t) {
	t.fn.push(e), e.R |= i;
}
function bt(e) {
	vt.push(e), D.Y || Gn();
}
var xt = 0;
function St() {
	xt++;
}
function Ct(e) {
	e.we = xt;
	let t = !!(e.l & 512) && e.T?.De !== void 0;
	for (let n = e.o; n !== null; n = n.t) {
		let r = n.u;
		r.R & 4 && n.Ne === r.de && (n !== r._ || !e.X) && (r.R |= a), t && r.l & 8 ? r.R |= 256 : (jt(r), r.R & 8388608 && Lt(r._parent, 1));
	}
}
function wt(e) {
	e.Ae = !0, D.enqueue(e.i, e.W ??= pt.q.bind(null, e));
}
function Tt(e) {
	return e.ue !== _ && (e.le = e.ue, e.ue = _);
}
function Et(e) {
	return !(e.m & 4) && !!e.T?.Ee && !e.T.Ve && (e.ue = _, !0);
}
function Dt(e) {
	if (!e.X) {
		e.l &= -385, Tt(e);
		return;
	}
	let t = !!(e.m & 1) && (e.ue === _ || Et(e)), n = e.l & h;
	if (!t && e.T && (e.T.Te = null), e.l = t ? e.l & -1048833 | m : e.l & -3147137, n) {
		let t = e.ue;
		e.ue = _, e.ie = T + 1, _n(e, 2, t);
	} else Tt(e) && (e.m &= -5, e.T != null && (e.T.Ve = !1, e.T.je = _), e.i && e.i !== 3 && wt(e));
	e.Ie = !1, e.R &= ~r, e.T?.U ?? Ut(e), e.m & 1 || (e.m &= -5), t || e.T == null || e.T.me === null && e.T.Le === null || pt.Ce(e, !1, !0);
}
function Ot() {
	for (let e = 0; e < vt.length; e++) {
		let t = vt[e];
		t.l & 2304 || Dt(t);
	}
	vt.length = 0;
}
var D = new pt();
function kt(e) {
	if (st > 0) return e ? e() : void 0;
	if (e) {
		ot++;
		try {
			return e();
		} finally {
			try {
				kt();
			} finally {
				ot--;
			}
		}
	}
	if (!D.Y && !it) {
		for (; rt;) D.flush();
		S();
	}
}
function At(e, t) {
	for (let n = 0; n < e.length; n++) e[n](t);
}
// node_modules/@solidjs/signals/dist/prod/core/heap.js
function jt(e) {
	w.Fe > e.he && (w.Fe = e.he), Nt(e, w);
}
function Mt(e, t) {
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
function Nt(e, t) {
	let n = e.R;
	n & 12 || (n & 1 ? e.R = n & -4 | 10 : (e.R = n | 8, t.p && Lt(e)), n & 16 || Mt(e, t));
}
function Pt(e, t) {
	let n = e.R;
	n & 28 || (e.R = n | 16, Mt(e, t));
}
function Ft(e, t) {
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
function It(e) {
	if (!e.p) {
		e.p = !0;
		for (let t = 0; t <= e.Et; t++) for (let n = e.et[t]; n !== void 0; n = n.ve) n.R & 8 && Lt(n);
	}
}
function Lt(e, t = 2) {
	let n = e.R;
	if (!((n & 3) >= t)) {
		e.R = n & -4 | t;
		for (let t = e.o; t !== null; t = t.t) Lt(t.u, 1);
	}
}
function Rt(e, t) {
	for (e.p = !1, e.Fe = 0; e.Fe <= e.Et; e.Fe++) {
		let n = e.et[e.Fe];
		for (; n !== void 0;) n.R & 8 ? t(n) : zt(n, e), n = e.et[e.Fe];
	}
	e.Et = 0;
}
function zt(e, t) {
	Ft(e, t);
	let n = e.he;
	for (let t = e.C; t; t = t.G) {
		let e = t.S;
		e.X && e.he >= n && (n = e.he + 1);
	}
	if (e.he !== n) {
		e.he = n, Bt(e, n);
		for (let n = e.o; n !== null; n = n.t) n.u !== e._parent && Pt(n.u, t);
	}
}
function Bt(e, t) {
	for (let n = e.pe; n; n = n.Ge) if (n.Qe) Bt(n, t);
	else if (n.he <= t) {
		let e = n.R & 24;
		Ft(n, w), n.he = t + 1, e && (e & 8 ? Nt : Pt)(n, w), Bt(n, t + 1);
	}
}
// node_modules/@solidjs/signals/dist/prod/core/graph.js
var Vt;
function Ht(e) {
	let t = e.S, n = e.G, r = e.t, i = e.en;
	return r === null ? t.Ze = i : r.en = i, i === null ? (t.o = r, r === null && (t.l & 4096 ? Vt(t) : t.T?.Ye && te(t.T.Ye), t.X && t.l & 32 && !(t.R & 32) && !(t.m & 1) && (Gt ? Gt.push(t) : qt(t)))) : i.t = r, n;
}
function Ut(e) {
	let t = e._, n = t === null ? e.C : t.G;
	if (n !== null) {
		do
			n = Ht(n);
		while (n !== null);
		t === null ? e.C = null : t.G = null;
	}
}
function Wt(e) {
	e.C && (e._ = null, Ut(e));
}
var Gt = null, Kt = (e) => Gt = e;
function qt(e) {
	Ft(e, w), Wt(e), C(e, !0);
}
var Jt = new b();
function Yt() {
	if (Jt.size !== 0) {
		for (let e of Jt) !e.o && e.l & 32 && !(e.m & 1) && !(e.R & 96) && qt(e);
		Jt.clear();
	}
}
function Xt(e, t) {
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
	n === null ? t.C = o : n.G = o, a === null ? e.o = o : a.t = o, St();
}
// node_modules/@solidjs/signals/dist/prod/core/async.js
function Zt(e, t) {
	return !e.T?.se?.has(t) && ((wn(e).se ??= new b()).add(t), !0);
}
function Qt(e, t) {
	let n = e.T?.se;
	return n?.delete(t) ? (n.size || (e.T.se = void 0), !0) : !1;
}
function $t(e) {
	e.T !== null && (e.T.Ee = null);
}
function en(e) {
	e.T !== null && (e.T.se = void 0);
}
function tn(e, t) {
	for (let n = e.C; n; n = n.G) {
		let e = n.S;
		if (!(e.R & 64) && (e === t ? e.m & 1 : e.T?.se?.has(t))) return !0;
	}
	return !1;
}
function nn(e, t) {
	wn(e).fe = !0, t.source && Zt(e, t.source), e.m & 2 || rn(e, t.source, t);
}
function rn(t, n, r) {
	if (!n) {
		t.T !== null && (t.T.U = null);
		return;
	}
	let i = r instanceof e && r.source === n ? r : t.T?.U;
	wn(t).U = i instanceof e && i.source === n ? i : new e(n);
}
function an(e, t) {
	for (let n = e.o; n !== null; n = n.t) t(n.u, n);
}
function on(e, t) {
	let n = new b(), r = (e) => {
		let i = n.has(e);
		t(e, i) !== !1 && !i && (n.add(e), an(e, r));
	};
	an(e, r);
}
function sn(e) {
	e.X && e.l & 32 && !e.o && !(e.R & 32) && !(e.m & 1) && (e.R & 8 ? e.R |= d : qt(e));
}
function cn(e) {
	let t;
	if (on(e, (e, n) => {
		!n && !e.o && e.l & 32 && (t ??= []).push(e);
	}), t) for (let e of t) sn(e);
}
function ln(e, n, r) {
	return !(e.l & 256 || r && e.R & 16384 && D.Y && !e.rr) || Ie ? !1 : (en(e), e.T && (e.T.fe = !1), (e.m &= 6) & 2 || rn(e), e.ue = n instanceof t ? n : new t(e, n), e.l |= 128 | h, dn(e), E(), !0);
}
function un(e, t) {
	let n = !1;
	on(e, (e, r) => {
		!r && e.T?.U === t && (jt(e), n = !0);
	}), n && E();
}
function dn(e, t = e) {
	Qt(e, t);
	let n = !1, r;
	if (on(e, (i, a) => {
		if (a || t !== e && tn(i, t) || !Qt(i, t)) return !1;
		i.ie = T;
		let o = i.T?.se?.values().next().value, s = i.m & 2;
		o ? s || rn(i, o) : (i.m &= -2, s || rn(i), i.l & 256 && !(t.m & 1) && Ue(Be(i)), i.T?.fe && (jt(i), n = !0), i.T !== null && (i.T.fe = !1), !i.o && i.l & 32 && (r ??= []).push(i), Ae?.(i, e));
	}), r) for (let e of r) sn(e);
	n && E();
}
function fn(e) {
	return typeof e == "object" && !!e && typeof e.then == "function";
}
function pn(e) {
	let t = e.T?.Se;
	t != null && (e.T.Se = null, t());
}
function mn(t, n, r, i) {
	let a = !1, o = !1;
	if (typeof n == "object" && n && zn(() => {
		a = n[Symbol.asyncIterator], o = !a && fn(n);
	}), !o && !a) return t.T !== null && (t.T.Ee = null), t.Ie = !1, n;
	wn(t).Ee = n, t.T.ce = ct || 0x7fffffff, t.T.se = void 0;
	let s, c = (r) => {
		if (t.T?.Ee !== n) return;
		let a = r instanceof e;
		a && t.Ie ? ($t(t), nn(t, r), t.ie = T) : ((a || !ln(t, r)) && (_n(t, a ? 1 : 2, r), a || C(t, !1, !0)), a && dn(t), t.ie = T, a || cn(t), i?.(r, a));
	}, l = (e, i) => {
		if (t.T?.Ee !== n || t.R & 2) return;
		let a = ke && vt.some((e) => e.ue !== _), o = t.m & 4;
		if (gn(t), r) {
			if (!r(e, o, c)) return;
		} else or(t, () => e);
		t.ue === _ && (t.Ie = !1, Ut(t)), dn(t), E(), (i || !a) && kt(), i?.();
	}, u = () => t.l & 32 && !t.o && !(t.m & 1) ? (qt(t), !0) : !1, d = (e, r) => {
		let i = e[Symbol.asyncIterator](), a = !1, o = !1, d = !r, f = () => {
			if (!o) {
				o = !0;
				try {
					let e = i.return?.();
					fn(e) && e.then(void 0, () => {});
				} catch {}
			}
		};
		le(f, r), wn(t).Se = f;
		let p = () => {
			try {
				u() || m();
			} catch (e) {
				c(e);
			}
		}, m = () => {
			let e, r, f = !1, h = !1, g = !0, _ = i.next();
			if ((fn(_) ? _ : { then: (e) => void e(_) }).then((r) => {
				if (g && d) e = r, f = !0, r.done && (o = !0);
				else if (t.T?.Ee !== n) return;
				else r.done ? (o = !0, a ? (E(), kt()) : l(void 0), u()) : (a = !0, l(r.value, p));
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
		if (typeof e == "object" && e && zn(() => {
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
			throw new e(O);
		}
		t.Ie = !1;
	}
	return s;
}
function hn(e, t = !1) {
	e.T?.se && en(e), e.T?.fe && (e.T.fe = !1), e.m = t ? 0 : e.m & 4, e.T?.U && rn(e);
	let n = Nn(e);
	n && n.call(e);
}
function gn(e, t = !1) {
	let n = e.T?.se;
	n && (n.delete(e), n.size) ? (e.T.fe = !1, t && (e.m = 1), rn(e, n.values().next().value)) : hn(e, t);
}
function _n(n, r, i) {
	r === 2 && !(i instanceof t) && !(i instanceof e) && (i = new t(n, i));
	let a = r === 1 && i instanceof e && i.source;
	a ? (n.m & 2 && (n.T.Te = n.T.U), Zt(n, a)) : en(n), n.m = r | (r === 2 ? n.m & 12 ? 8 : 0 : r === 1 && n.m & 8 ? 4 : n.m & 4), a ? rn(n, a, i) : wn(n).U = i;
	let o = Nn(n);
	o ? o.call(n) : vn(n, r, i);
}
function vn(t, n, r) {
	let i = n === 1 && r instanceof e && r.source;
	an(t, (e, a) => {
		e.ie = T, e.l & 16384 || n === 1 && a.Ne !== e.de ? (n !== 1 && Qt(e, t) && dn(e, t), jt(e), E()) : i && e.T?.se?.has(i) ? Ie === null && (e.l & 2304) == 256 && D.Y && !xe?.(e, i.ie === T) && Ue(Be(e)) : (i || n !== 1 && (e.T?.U !== r || e.T?.se)) && (bt(e), n !== 1 || (e.l & 2304) != 256 || e.i || Ue(Be(e)), _n(e, n, r), e.rr?.st(n, r));
	});
}
pt._e = (e) => {
	e.i === 3 ? (Ft(e, w), e.Ae = !0, D.enqueue(2, e.Z)) : e.R & 32 && !(e.R & 65536) ? $e(e) : xn(e);
}, pt.Ce = C;
var yn = !1, O = null, bn;
function xn(t, n = !1) {
	St();
	let r = t.i, f, p = Ie, m = pe && (bn = n && (p || bn)), g = t.l & h;
	if (!n) {
		if (Ft(t, w), t.T !== null && (t.T.Ee = null, pn(t)), t.l & 256) {
			let e = Be(t);
			e.P || t.l & 524288 || (t.l & 8421376 ? e !== Le && !(t.m & 4 || t.l & 1048576) && (t.ue !== _ && Ct(t), t.ue = _, t.l &= -257) : ze(e, xe?.(t, t.m & 4)));
		}
		if (r === 3 || t.l & 128) {
			let e = Gt;
			Kt(f = []), C(t), Kt(e);
		} else (t.pe !== null || t.ke !== null) && kn(t);
		t.l & 2097152 && (t.ue = _, t.l ^= h);
	}
	let v = t.m & 4, y = t.m & 2 && t.T?.U, b = !!(t.m & 1) && t.T?.se, x = t.T?.se?.has(t), ee = !1, te = !!(t.R & 8192) && !(t.T !== null && !t.T.Ve && (t.m & 1 || t.ue !== _ && !t.T.Ht && !(t.R & 1024))), S = O;
	O = t, t._ = null, t.de++;
	let ne = t.R & d;
	t.R = 4 | t.R & (32 | o), t.ie = T;
	let re = t.ue === _ ? t.le : t.ue, ie = t.he, ae = !1, oe = !1, se = yn;
	yn = !0;
	try {
		if (t.l & 64) re = t.X(re), t.T !== null && (t.T.Ee = null), t.Ie = !1;
		else {
			let e = t.T?.Ee, n = t.X(re), r = typeof n == "object" && !!n, i = t.T?.Ee !== e;
			re = i || !r ? n : mn(t, n), !i && !r && (t.T !== null && (t.T.Ee = null), t.Ie = !1);
		}
		t.m === 0 && t.T === null || hn(t, n);
	} catch (n) {
		let r = n instanceof e;
		if (r && t.Ie) nn(t, n);
		else if ((r || !(ee = ln(t, n, !0))) && (r && (wn(t).fe = !0), _n(t, r ? 1 : 2, n), r && x && !t.T?.Ee && dn(t)), (r || ee) && b) for (let e of b) e !== t && (e.R & 64 || !(t.T?.se?.has(e) && (e.m & 1 || tn(t, e)))) && dn(t, e);
	} finally {
		if (yn = se, ae = (t.R & a) !== 0, oe = !!(t.R & (m ? p || r || !(t.m & 1) ? 128 | s : 0 : 128)), t.R = t.R & (96 | i | s | c | l | u) | (n ? t.R & 256 : 0), O = S, f) for (let e of f) sn(e);
		t.T !== null && (t.T.Ve = te && !!(t.m & 1));
	}
	if (t.R & 64) {
		Wt(t), $t(t);
		return;
	}
	let ce = !!t.T?.U || ee;
	if (!ce) {
		let e = t.ue === _, i = e ? t.le : t.ue, a = Le ?? Re, o = e && v && !r || !!t.T?.Te || !!(y && a) || !!g || !ar(t, i, re);
		if (r && o && !(t.R & 262144 && !t.Ae && Object.is(t.ge, re)) && e && (t.Ae = !t.T?.U, n || D.enqueue(r, t.W ??= pt.q.bind(null, t), null)), !ce) {
			if (o) (n ? !(a !== null && (oe || On(S)?.R & 128)) : r && t.ue === _) ? t.le = re : (t.ue = re, y && (t.T.Te = y), n && (et(t, a), t.m |= 4, xe?.(t, !m && Le))), t.o !== null && Ct(t);
			else if (t.he != ie) for (let e = t.o; e !== null; e = e.t) Pt(e.u, w);
		}
		if (!o && !t.T?.U && (y && un(t, y), b)) for (let e of b) e !== t && dn(t, e);
		x && !(t.m & 5) && dn(t);
	}
	if (n && oe && t.m & 1) {
		let e = Le ?? Re;
		e && !e.P && (r && xe?.(t) === 2 || et(t, e));
	}
	t.T?.U || t.ue !== _ || r && t.Ae || (n || r === 3 ? Ut(t) : Ze(t)), (t.ue !== _ || t.T !== null && (t.T.me !== null || t.T.Le !== null) || t.m & 5 && (!n || t.m & 1)) && (t.l |= 128, bt(t)), ae && (jt(t), E()), ne && sn(t);
}
function Sn(e) {
	if (!(e.R & 68)) {
		if (e.R & 1) for (let t = e.C; t; t = t.G) {
			let n = t.S;
			if (n.X && Sn(n), e.R & 2) break;
		}
		(e.R & 2 || e.m & 1 && e.T?.U && e.ie < T && !e.T?.Ee) && xn(e), e.R &= 376 | r | i | s | c | l | u;
	}
}
function Cn(e, t) {
	let n = t?.transparent ?? !1, r = typeof t == "object" && !!t && "loadingValue" in t, i = {
		id: oe(t, n, O),
		l: (n ? 4 : 0) | !!t?.ownedWrite | (!O || t?.lazy ? 32 : 0) | (t?.sync ? 64 : 0) | (t?.ae ? 2 : 0) | (t?.xe ?? 0),
		ye: t?.equals ?? Ln,
		ke: null,
		A: O?.A ?? v,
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
		_parent: O,
		Ge: null,
		Me: null,
		pe: null,
		R: t?.lazy ? 512 : 0,
		m: r ? 0 : 4,
		ie: T,
		ue: _,
		we: -1,
		Ie: r,
		T: null
	};
	return t?.unobserved && (wn(i).Ye = t.unobserved), Fn(i, t), i;
}
function wn(e) {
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
function Tn(e, t) {
	e.R |= 128, (t.m & 4 || e.i !== 1) && ze(Be(t), !e.i && e.m & 4 || xe?.(e));
}
function En(e, t) {
	let n = Oe && e.l & 32768, r = pe && Ie !== null;
	if (!(n && Me(e, t)) && !((!r || e.m & 4 && t.m & 1) && !n && (!(e.l & 1 << 23) || t.l & 1024))) {
		let i = Be(t);
		if (r && Ie.over && He(Ie.over) === i && !n) return !1;
		if (!(!r && i === Le && !n || Dn(e, i))) return yt(e, i), (r || n) && ye(e, t), !0;
	}
	return Tn(e, t), !1;
}
function Dn(e, t) {
	return (e.m & 4 || e.l & 1048576) && e.l & 256 && Be(e) === t;
}
function On(e) {
	return e !== null && e.Qe ? e.Ke : e;
}
function kn(e) {
	x(e);
	let t = wn(e);
	t.Le = e.ke, t.me = e.pe, e.ke = null, e.pe = null, e.be = 0;
}
function An(e, t, n, r, i) {
	let a = i?.transparent ?? !1, o = {
		id: oe(i, a, O),
		l: r << 23 | (a ? 4 : 0) | !!i?.ownedWrite | (i?.sync ? 64 : 0) | (i?.xe ?? 0),
		ye: !1,
		ke: null,
		A: O?.A ?? v,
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
		_parent: O,
		Ge: null,
		Me: null,
		pe: null,
		R: 512,
		m: 4,
		ie: T,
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
	return i?.unobserved && (wn(o).Ye = i.unobserved), Fn(o, Pn), o;
}
var jn = null;
function Mn(e) {
	jn = e;
}
function Nn(e) {
	return e.i ? jn : null;
}
var Pn = { lazy: !0 };
function Fn(e, t) {
	e.We = e;
	let n = O?.Qe ? O.Ke : O;
	O && ne(O, e), n && (e.he = n.he + 1), Ne?.(e), !t?.lazy && xn(e, !0);
}
function In(e, t) {
	let n = {
		ye: t?.equals ?? Ln,
		l: +!!t?.ownedWrite | (t?.ae ? 2 : 0),
		le: e,
		o: null,
		Ze: null,
		ie: T,
		ue: _,
		we: -1,
		T: null
	};
	return t?.unobserved && (wn(n).Ye = t.unobserved), n;
}
function Ln(e, t) {
	return e === t;
}
var Rn = null;
function zn(e, t) {
	let n = yn;
	yn = !1;
	try {
		return e();
	} finally {
		yn = n;
	}
}
var Bn = 0;
function Vn(e) {
	let t = Bn;
	Bn = O;
	try {
		zn(e);
	} finally {
		Bn = t;
	}
}
function Hn(e, t) {
	if (e.R & 512) e.R &= -513, xn(e, !0);
	else if (e.R & 64 && e.l & 32) {
		let t = e._parent;
		if (t !== null) {
			if (t.R & 64) {
				e.l &= -33;
				return;
			}
			e.R & 32 || ne(t, e);
		}
		xn(e, !0);
	}
}
function Un(e, t) {
	return !t || e.ue === _ || t.l & 16;
}
var Wn = !1;
function Gn() {
	Wn = !0;
}
function Kn(e) {
	return D.Y || e.ue === _ || e.l & 4194304 ? _ : e.l & 256 ? e.T.Be === T ? e.T.je : _ : e.le;
}
function qn(e) {
	let t = e.T;
	t.Be !== T && (t.je = e.ue, t.Be = T, Wn = !0);
}
var Jn = [];
function Yn(e) {
	return e.R |= a, !0;
}
function Xn() {
	if (Wn = !1, Jn.length !== 0) {
		for (let e of Jn) e.l &= ~g;
		Jn.length = 0;
	}
}
function Zn(e, t) {
	e.he >= w.Fe || e.R & 1 ? (Lt(t), It(w), Sn(e)) : t.l & 65536 && Sn(e);
	let n = e.he;
	e._parent === t ? e.R |= f : n >= t.he && Bt(t, t.he = n + 1);
}
function Qn() {
	return O.R & i;
}
function $n(e) {
	let t = O;
	if (t?.Qe && (t = t.Ke), Rn !== null) return Rn(e, t);
	if (typeof e.X == "function" && Hn(e), !e.X && e.T?.De === void 0 && (!Wn || e.ue === _) && !(e.l & 2048)) return t && (yn && Xt(e, t), e.l & 256 && !(t.l & 16) && En(t, e)) || !t || e.ue === _ || t.l & 16 || e.ue === e.le && Object.is(e.ue, e.le) ? e.le : (nr(t), e.ue);
	let n = !1, r;
	if (t && (yn && (r = Xt(e, t), e.X && Zn(e, t)), e.l & 256 && !(e.l & 2048) && !(t.l & 16) && (e.m & 4 ? Tn(t, e) : n = En(t, e))), e.m & 1 && !n) {
		if (t) {
			if (!(t.l & 16 || Bn !== 0 && !yn) || e.m & 4) throw !yn && e !== t && Xt(e, t), e.T?.U;
		} else if (e.m & 4) throw e.T?.U;
	}
	if (e.X && e.m & 2) {
		if (r && e.ie < T && !(e.R & 32)) return xn(e), $n(e);
		throw !n && e.l & 2097152 && tr(e, t), e.T?.U;
	}
	(n || !t) && er(e);
	let i = tr(e, n ? null : t);
	return !t && typeof e.X == "function" && e.l & 32 && !(e.m & 1) && !e.o && (Jt.add(e), E()), i;
}
function er(e) {
	if (e.T?.Te) throw e.T.Te;
}
function tr(t, n) {
	if (t.ue !== _ && t.m & 4 && (!n || n.l & 16)) {
		if (Bn !== 0) {
			let e = On(O);
			if (e && t.l & 256 && Dn(e, Be(t))) return t.ue;
		}
		throw new e(null);
	}
	let r = n && Wn ? Kn(t) : _;
	if (r !== _) return Yn(n), r;
	if (Un(t, n)) return t.le;
	if (nr(n, t), t.l & 2097152) throw t.ue;
	return t.ue;
}
function nr(e, t) {
	t?.m & 4 || (e.R |= s);
}
function rr(e) {
	D.Y || e.l & 4194304 || (e.l |= g, Jn.push(e));
}
var ir = null;
function ar(t, n, r) {
	if (t.ye === Ln) return n === r;
	try {
		return t.ye && t.ye(n, r);
	} catch (n) {
		if (!(n instanceof e)) return _n(t, 2, n), !0;
	}
}
function or(e, t) {
	ir !== null && ir(e);
	let n = e.ue === _ ? e.le : e.ue;
	if (typeof t == "function" && (t = t(n)), e.l & 256 && Ue(Be(e)), !(e.m & 4 || e.T?.Te || !ar(e, n, t))) return t;
	let r = e.ue !== _;
	return r ? e.l & 256 && !D.Y && qn(e) : bt(e), e.ue = t, O !== null && rr(e), e.X !== void 0 && (e.ie = T), r && e.we === xt || (Ct(e), E()), t;
}
function sr(e, t) {
	let n = e.l & 256 && !(e.R & 1024) && Be(e) !== Le;
	if (n && typeof t == "function") {
		let n = t(e.le);
		t = () => n;
	}
	return e.m & 2 && (e.T.Te = e.T.U, _n(e, 0)), t = or(e, t), e.l &= ~h, n ? (e.R = e.R & -2 | 2, Nt(e, w), E()) : e.ue !== _ && (e.R |= r), t;
}
function cr(e, t, n) {
	let r = O, i = yn;
	O = e, yn = !1;
	try {
		return n === void 0 ? t() : t(n);
	} finally {
		O = r, yn = i;
	}
}
function lr(e, t = !0) {
	try {
		return e();
	} finally {}
}
// node_modules/@solidjs/signals/dist/prod/core/identities.js
var ur = null;
// node_modules/@solidjs/signals/dist/prod/core/effect.js
function dr(e, t, n, r) {
	let i = An(e, t, n, r?.user ? 2 : 1, r);
	xn(i, !0), r?.defer ? Tt(i) : i.ue === _ && (i.T?.Re?.P || i.i === 2 || r?.schedule ? D.enqueue(i.i, mr.bind(null, i), i.T?.Re) : mr(i, 0));
}
function fr() {
	let e = this.m, t = this.T?.U;
	if (e & 2) {
		if (D.notify(this, 1, 0), this.i === 2) {
			this.m & 2 && wt(this);
			return;
		}
		pr(this, n(t));
	} else this.i === 2 ? e & 1 && this.Ae && !t?.source?.T?.Ve && (wn(this).fe = !(this.Ae = !1)) : this.i === 1 && D.notify(this, 3, e, t);
}
function pr(e, t, n) {
	if (!D.notify(e, 2, 2)) throw dt(t), t;
}
function mr(e, r) {
	if (!e.Ae || e.R & 64 || r && we?.(e) || r && je?.(e)) return;
	if (e.m & 2 && e.i === 2) {
		let t = n(e.T?.U);
		e.ge = e.le, e.Ae = !1;
		try {
			e.Je ? e.Je(t, () => {
				let t = e.ze;
				e.ze = void 0, t?.();
			}) : console.error(t);
		} catch (t) {
			pr(e, t);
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
		wn(e).U = new t(e, n), e.m |= 2, pr(e, n);
	} finally {
		e.ge = e.le, e.Ae = !1, i && Ut(e);
	}
}
pt.q = mr;
function hr(e, t) {
	let n = !1, r, i = () => {
		if (!a.Ae || a.R & 64 || we?.(a)) return;
		let e = xt;
		n = !1;
		try {
			a.Ae = !1, xn(a);
		} finally {}
		for (let t = a.C; t !== null; t = t.G) {
			let o = t.S;
			if (o.ue !== _ && !(o.l & 2048) && (o.ue !== o.le || !Object.is(o.ue, o.le))) {
				if (o.l & 256) n || (n = !0, Be(o).rn[1].push(r ||= () => {
					n && (a.Ae = !0, i());
				}));
				else if (o.we <= e || o.X) {
					jt(a), E();
					break;
				}
			}
		}
	}, a = Cn(() => {
		let t = a.ze;
		a.ze = void 0, t?.();
		let n = lr(e);
		a.ze = typeof n == "function" ? n : void 0;
	}, {
		...t,
		lazy: !0
	});
	a.ze = void 0, a.l = a.l & -33 | 16, a.Ae = !0, a.i = 3, a.Z = i, jt(a), E();
}
Mn(fr);
// node_modules/@solidjs/signals/dist/prod/store/types.js
var gr = Symbol(0), _r = Symbol(0);
// node_modules/@solidjs/signals/dist/prod/signals.js
function vr(e) {
	let t = $n.bind(null, e);
	return t[y] = e, t;
}
function yr(e, t) {
	if (typeof e == "function") {
		let n = Cn(e, t);
		return n.l &= -33, [vr(n), sr.bind(null, n)];
	}
	let n = In(e, t);
	return ur !== null && ur(n), [vr(n), or.bind(null, n)];
}
function br(e, t) {
	return vr(Cn(e, t));
}
function xr(e, t, n) {
	dr(e, t, void 0, n);
}
function Sr(e) {
	let t = ce();
	t && !(t.l & 16) ? hr(() => zn(e), void 0) : D.enqueue(2, function t() {
		if (w.Et >= w.Fe) return D.enqueue(2, t);
		e();
	});
}
// node_modules/@solidjs/signals/dist/prod/map.js
function Cr(e, t, n) {
	let r = typeof n?.keyed == "function" ? n.keyed : void 0, i = t.length > 1, a = t, o = {
		H: de(),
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
	}, s = Cn(Ar.bind(o), void 0);
	return s.l &= -33, vr(s);
}
var wr = { ownedWrite: !0 };
function Tr(e, t, n, r) {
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
	return Er(e, t, n, r, o, s, c);
}
function Er(e, t, n, r, i, a, o) {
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
function Dr(e, t, n, r, i, a, o, s, c) {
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
function Or(e, t, n, r, i, a, o, s, c) {
	let l = e.ln, u = e.ct, d = e.lt, f = e.it, p = n - f, m, h;
	if (p > 0) for (l.length = n, u && (u.length = n), d && (d.length = n), m = f - 1, h = n - 1; m > i; m--, h--) l[h] = l[m], u && (u[h] = u[m]), d && (d[h] = d[m]);
	else if (p < 0) {
		for (m = i + 1, h = a + 1; m < f; m++, h++) l[h] = l[m], u && (u[h] = u[m]), d && (d[h] = d[m]);
		l.length = n, u && (u.length = n), d && (d.length = n);
	}
	for (h = r; h <= a; h++) l[h] = o[h - r], u && kr(u[h] = s[h - r], t[h]), d && or(d[h] = c[h - r], h);
	for (h = a + 1; h < n; h++) u && kr(u[h], t[h]), d && p !== 0 && or(d[h], h);
}
var kr = (e, t) => e.le === t && e.ue === _ || or(e, t);
function Ar() {
	this.H.Ke = ce();
	let e = this.st() || [];
	e[gr];
	let t = e.length;
	return cr(this.H, jr.bind(this, e, t)), this.ht;
}
function jr(e, t) {
	let n = e.slice(0), r, i, a, o, s, c = this.ct ? this.ut ? () => (o[a] = In(n[i], wr), this.ft(vr(o[a]), i)) : () => (o[a] = In(n[i], wr), s && (s[a] = In(i, wr)), this.ft(vr(o[a]), s ? vr(s[a]) : void 0)) : this.lt ? () => {
		let e = n[i];
		return s[a] = In(i, wr), this.ft(e, vr(s[a]));
	} : () => {
		let e = n[i];
		return this.ft(e);
	};
	if (t === 0) this.it !== 0 && (this.H.dispose(!1), this.ln = [], this.ot = [], this.ht = [], this.it = 0, this.ct &&= [], this.lt &&= []), this.L && !this.ht.length && (this.ln[0]?.dispose(), this.ht[0] = cr(this.ln[0] = de(), this.L));
	else if (this.it === 0) {
		let e = Array(t), l = Array(t);
		o = this.ct && Array(t), s = this.lt && Array(t);
		try {
			for (i = 0; i < t; i++) a = i, e[i] = cr(l[i] = de(), c);
		} catch (e) {
			for (r = 0; r <= i; r++) l[r]?.dispose();
			throw e;
		}
		this.ln[0] && this.ln[0].dispose(), this.ht = e, this.ln = l, o && (this.ct = o), s && (this.lt = s), this.ot = n, this.it = t;
	} else {
		let e, l, u, d, f, p, m, h, g;
		for (e = 0, l = Math.min(this.it, t); e < l && (this.ot[e] === n[e] || this.ct && Mr(this.Xe, this.ot[e], n[e])); e++) this.ct && kr(this.ct[e], n[e]);
		for (l = this.it - 1, u = t - 1; l >= e && u >= e && (this.ot[l] === n[u] || this.ct && Mr(this.Xe, this.ot[l], n[u])); l--, u--);
		if (e === t && this.it === t) {
			this.ot = n;
			return;
		}
		if (t <= this.it && l - e > 64 && this.ct === void 0 && this.lt === void 0) {
			let r = e + (u - e >> 1), i = n[r], a = Math.min(l, r + 32), o = Math.max(e, r - 32);
			for (; o <= a && this.ot[o] !== i;) o++;
			if (o <= a && Tr(this, n, t, e)) return;
		}
		let _ = t - this.it, v = u - e + 1, y = Array(t), b = Array(v);
		o = this.ct ? Array(v) : void 0, s = this.lt ? Array(v) : void 0;
		let x = _ < 0 ? Dr(this, n, e, l, u, y, b, o, s) : null;
		if (x !== null) x.length !== 0 && (h = x);
		else {
			for (p = /* @__PURE__ */ new Map(), m = Array(v), i = u; i >= e; i--) d = n[i], f = this.Xe ? this.Xe(d) : d, r = p.get(f), m[i - e] = r === void 0 ? -1 : r, p.set(f, i);
			for (r = e; r <= l; r++) d = this.ot[r], f = this.Xe ? this.Xe(d) : d, i = p.get(f), i !== void 0 && i !== -1 ? (y[i] = this.ht[r], b[i - e] = this.ln[r], o && (o[i - e] = this.ct[r]), s && (s[i - e] = this.lt[r]), i = m[i - e], p.set(f, i)) : (h ??= []).push(this.ln[r]);
			try {
				for (i = e; i <= u; i++) b[i - e] === void 0 && ((g ??= []).push(b[i - e] = de()), a = i - e, y[i] = cr(b[i - e], c));
			} catch (e) {
				if (g) for (r = 0; r < g.length; r++) g[r].dispose();
				throw e;
			}
		}
		for (r = 0; r < e; r++) y[r] = this.ht[r];
		for (i = u + 1; i < t; i++) y[i] = this.ht[i - _];
		if (Or(this, n, t, e, l, u, b, o, s), this.ht = y, this.it = t, this.ot = n, h) for (r = 0; r < h.length; r++) h[r].dispose();
	}
}
function Mr(e, t, n) {
	return !e || e(t) === e(n);
}
// node_modules/@solidjs/signals/dist/prod/flatten.js
function Nr(e, t) {
	if (typeof e == "function" && !e.length) {
		if (t?.doNotUnwrap) return e;
		do
			e = e();
		while (typeof e == "function" && !e.length);
	}
	if (!t?.skipNonRendered || e != null && e !== !0 && e !== !1 && e !== "") {
		if (Array.isArray(e)) {
			let n = [];
			return Pr(e, n, t) ? () => {
				let e = [];
				return Pr(n, e, {
					...t,
					doNotUnwrap: !1
				}), e;
			} : n;
		}
		return e;
	}
}
function Pr(t, n = [], r) {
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
		Array.isArray(e) ? a = Pr(e, n, r) || a : r?.skipNonRendered && (e == null || e === !0 || e === !1 || e === "") || n.push(e);
	} catch (t) {
		if (!(t instanceof e)) throw t;
		i = t;
	}
	if (i) throw i;
	return a;
}
// node_modules/solid-js/dist/solid.js
var Fr = !1, Ir = {
	hydrating: !1,
	registry: void 0,
	done: !1
}, k = (...e) => br(...e), A = yr, Lr = fe, Rr = xr;
function j(e, t, n, r) {
	return zn(() => e(t || {}));
}
var zr = (e) => {
	throw `Stale read from <${e}>.`;
};
function M(e) {
	let t = "fallback" in e ? {
		keyed: e.keyed,
		fallback: () => e.fallback
	} : { keyed: e.keyed };
	return Cr(() => e.each, e.children, t);
}
function N(e) {
	let t = e.keyed, n = br(() => e.when, void 0), r = t ? n : br(n, {
		equals: (e, t) => !e == !t,
		sync: !0
	});
	return br(() => {
		let i = r();
		if (i) {
			let a = e.children;
			return typeof a == "function" && a.length > 0 ? zn(t ? () => a(i) : () => a(() => (r() || zr("Show"), n())), Fr) : a;
		}
		return e.fallback;
	}, { sync: !0 });
}
// node_modules/solid-js/dist/internal.js
var Br = Qn, Vr = Ir, Hr = /*#__PURE__*/ Symbol("slot"), Ur = /*#__PURE__*/ Symbol("index"), Wr = {
	transparent: !0,
	sync: !0
}, Gr = { sync: !0 };
function P(e, t, n) {
	Rr(e, t, n ? {
		sync: !0,
		...n,
		transparent: !n.scope
	} : Wr);
}
function F(e) {
	return ce() ? k(() => e(), Gr) : e;
}
function Kr(e, t, n, r) {
	let i = n.length, a = t.length, o = i, s = 0, c = 0, l, u, d, f;
	for (; s < a && t[s] === n[c];) s++, c++;
	if (s === a && c === o) return;
	let p = e.moveBefore && e.isConnected, m = r || e, h = (t, n) => {
		p && t.isConnected ? e.moveBefore(t, n) : e.insertBefore(t, n), (r || t[Hr]) && (t[Hr] = m);
	};
	if (!a) {
		for (let e of n) h(e, r);
		return;
	}
	let g = (t) => t && t.parentNode === e && (!(t = t[Hr]) || t === m), _ = (t) => {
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
			if (!l) for (l = 1, d = c; d < o;) n[d][Ur] = d++;
			if ((d = f[Ur]) >= 0 && n[d] === f) {
				if (c < d && d < o) {
					let i = s, l = 1;
					for (; ++i < a && i < o && t[i] === n[d + l];) l++;
					if (l > d - c) for (; c < d;) h(n[c++], f);
					else {
						let t = n[c++];
						s++, p ? h(t, f) : e.replaceChild(t, f), (r || t[Hr]) && (t[Hr] = m);
					}
				} else s++;
			} else f.remove(), s++;
		}
	}
}
var qr = "_$$", Jr = "_$SOLID_EVENT_OWNER", Yr = Object.prototype.hasOwnProperty, Xr = {}, Zr = /* @__PURE__ */ new Set(), Qr = /* @__PURE__ */ new Map();
function $r(e, t, n, r = {}) {
	let i;
	ni(t);
	try {
		Lr((a) => {
			i = a, r.onError && (ce()[lt] = r.onError);
			let o = e();
			t === document ? P(() => Nr(o), () => {}) : B(t, () => o, t.firstChild ? null : void 0, n, {
				...r.insertOptions,
				schedule: !0
			});
		}, { id: r.renderId }), kt();
	} catch (e) {
		throw i && i(), ri(t), e;
	}
	return () => {
		i(), ri(t), t.textContent = "";
	};
}
function ei(e, t, n) {
	let r = document.createElement("template");
	r.innerHTML = e;
	let i = r.content.firstChild;
	return n === 2 ? i.firstChild : i;
}
function I(e, t) {
	let n;
	return (r) => (n ||= ei(e, r, t), t === 1 ? document.importNode(n, !0) : n.cloneNode(!0));
}
function ti(e) {
	for (let t of e) Zr.has(t) || (Zr.add(t), Qr.forEach((e, n) => si(t, n, e)));
}
function ni(e) {
	ii(e, e);
}
function ri(e) {
	ai(e, e);
}
function ii(e, t = e) {
	if (!e || !t) return;
	let n = Qr.get(e);
	n || Qr.set(e, n = {
		owners: /* @__PURE__ */ new Map(),
		handlers: /* @__PURE__ */ new Map()
	}), n.owners.set(t, (n.owners.get(t) || 0) + 1), Zr.forEach((t) => si(t, e, n));
}
function ai(e, t = e) {
	let n = Qr.get(e);
	if (!n) return;
	let r = n.owners.get(t);
	r > 1 ? n.owners.set(t, r - 1) : n.owners.delete(t), n.owners.size || (n.handlers.forEach((t, n) => {
		e.removeEventListener(n, oi, !0), e.removeEventListener(n, t);
	}), Qr.delete(e));
}
function oi(e) {
	delete e[Jr];
}
function si(e, t, n) {
	if (n.handlers.has(e)) return;
	let r = (e) => wi(e, t, n);
	n.handlers.set(e, r), t.addEventListener(e, oi, !0), t.addEventListener(e, r);
}
var ci = (e) => e._$host || e.parentNode || e.host;
function li(e, t) {
	let n = 0;
	for (; e;) {
		if (t.owners.has(e)) return {
			owner: e,
			distance: n
		};
		n++, e = ci(e);
	}
}
var ui = null, di = [];
function fi(e, t) {
	for (let n = 0; n < e.length; n++) e[n](t);
}
function pi(e, t) {
	ui !== null && e._$claimed && di.some((e) => e.includes(t.slice(t.indexOf(":") + 1))) && fi(ui, e);
}
function L(e, t, n) {
	if (bi(e)) return;
	let r = t === "multiple" && e.localName === "select";
	if (n == null || n === !1) e.removeAttribute(t);
	else if (e.setAttribute(t, n === !0 ? "" : n), r && !e._$multiple) {
		let t = e.options;
		for (let e = 0; e < t.length; e++) t[e].defaultSelected && (t[e].selected = !0);
	}
	r && (e._$multiple = !0), pi(e, t);
}
function R(e, t, n) {
	if (typeof t == "number" && (t = "" + t), typeof n == "number" && (n = "" + n), bi(e)) {
		e._$classes = t && typeof t == "object" ? Si(t) : void 0;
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
	typeof n == "string" ? (r = {}, e.removeAttribute("class")) : r = e._$classes || Si(n || {}), t = Si(t);
	let i = Object.keys(t), a = Object.keys(r), o, s;
	for (o = 0, s = a.length; o < s; o++) {
		let n = a[o];
		n && n !== "undefined" && !Yr.call(t, n) && e.classList.remove(n);
	}
	for (o = 0, s = i.length; o < s; o++) {
		let n = i[o], a = !!t[n];
		n && n !== "undefined" && r[n] !== a && a && e.classList.add(n);
	}
	e._$classes = t;
}
function z(e) {
	if (typeof e != "object" || !e) return e;
	if (Array.isArray(e)) return e.map(z);
	if (e[_r] !== e) return e;
	let t = Reflect.ownKeys(e), n = {};
	for (let r = 0; r < t.length; r++) {
		let i = t[r];
		typeof i == "string" && (n[i] = e[i]);
	}
	return n;
}
function mi(e, t, n) {
	bi(e) || (n == null ? e.style.removeProperty(t) : e.style.setProperty(t, n));
}
function hi(e, t) {
	Array.isArray(e) ? e.flat(1e400).forEach((e) => e && e(t)) : e(t);
}
function gi(e, t) {
	let n = zn(e);
	n !== void 0 && Vn(() => hi(n, t));
}
var _i = { scope: !0 }, vi = null, yi = null;
function B(e, t, n, r, i) {
	let a = n !== void 0;
	if (a && !r && (r = []), vi !== null && (r = vi.claimInitial(e, a, r)), typeof t != "function" && (t = Ei(t, r, a, !0), typeof t != "function")) {
		Ti(e, t, r, n), yi !== null && i && i.host && yi(t, i.host);
		return;
	}
	if (a && r.length === 0) {
		let t = document.createTextNode("");
		e.insertBefore(t, n), r = [t];
	}
	let o = !1;
	P(() => {
		vi !== null && (r = vi.reclaimRegion(r, e, n));
		let s = Ei(t(), r, a, !0), c = o;
		return o = !0, typeof s == "function" ? (P(() => (vi !== null && (r = vi.reclaimRegion(r, e, n)), Ei(s, r, a)), (t) => {
			r = Ti(e, t, r, n), yi !== null && i && i.host && yi(r, i.host);
		}, c && !(i && i.schedule) ? {
			...i,
			schedule: !0
		} : i), Xr) : s;
	}, (t) => {
		t !== Xr && (r = Ti(e, t, r, n), yi !== null && i && i.host && yi(r, i.host));
	}, t.$s ? i ? {
		...i,
		scope: !0
	} : _i : i);
}
function bi(e) {
	return !Vr.hydrating || Vr.isClaiming && !Vr.isClaiming() ? !1 : !e || e.isConnected ? !0 : xi !== null && xi.claimed(e);
}
var xi = null;
function Si(e) {
	if (Array.isArray(e)) {
		let t = {};
		Ci(e, t), e = t;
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
function Ci(e, t) {
	for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n];
		Array.isArray(r) ? Ci(r, t) : typeof r == "object" && r ? Object.assign(t, r) : typeof r != "boolean" && (r || r === 0) && (t[r] = !0);
	}
}
function wi(e, t, n) {
	if (vi !== null && vi.dedupEvent(e)) return;
	let r = e[Jr], i;
	if (r) {
		if (r === !0 || r === t || !t.contains(r)) return;
		i = r;
	}
	let a = n.owners.size === 1 && n.owners.has(t) ? t : li(e.target, n)?.owner;
	if (!a || a === i) return;
	e[Jr] = a;
	let o = i || e.target, s = qr + e.type, c = (t, n) => Object.defineProperty(e, t, {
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
		for (; o && l() && !u();) o = ci(o);
	};
	if (i) i === e.target && (o = ci(i)), o && o !== a && d();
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
function Ti(e, t, n, r) {
	if (vi !== null && bi(e)) {
		if (t && t !== n) {
			let e = Array.isArray(t);
			for (let r of e ? t : [t]) if (r && r.nodeType) {
				if (!bi(r)) return n;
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
	if (vi !== null && Vr.hydrating && t && t.length !== 0) {
		let r = [].concat(n ?? []), i = [].concat(t);
		if (i.every((t) => (t === r[0] && r.shift(), t?.parentNode === e))) {
			if (!r.length) return t;
			let e = 0, a;
			if ([].concat(n).every((t) => t === i[e] ? ++e : t.nodeType !== 1 || (a = Vr.registry?.get(t.getAttribute("_hk")) === t)) && a && e === i.length) return n;
		}
	}
	let i = typeof t;
	if (i === "string" || i === "number") {
		let r = typeof n;
		r === "string" || r === "number" ? e.firstChild.data = t : Di(e, n) ? e.textContent = t : (Oi(e, n), e.insertBefore(document.createTextNode(t), e.firstChild));
	} else if (t === void 0) ki(e, n, r);
	else if (t.nodeType) Array.isArray(n) ? ki(e, n, r ?? null, t) : n != null && n.nodeType ? n.parentNode === e ? e.replaceChild(t, n) : e.appendChild(t) : n != null && e.firstChild ? e.replaceChild(t, e.firstChild) : e.appendChild(t), (r || t[Hr]) && (t[Hr] = r || e);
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
		t.length === 0 ? ki(e, n, r) : i ? Kr(e, n, t, r) : (n != null && ki(e, n), Kr(e, [], t));
	}
	return t;
}
function Ei(e, t, n, r) {
	if (e = Nr(e, {
		skipNonRendered: !0,
		doNotUnwrap: r
	}), r && typeof e == "function") return e;
	if (n && !Array.isArray(e) && (e = [e ?? ""]), vi !== null && Vr.hydrating && Array.isArray(e)) for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n], i = t && t[n], a = typeof r;
		(a === "string" || a === "number") && i && i.nodeType === 3 && bi(i) && (e[n] = i);
	}
	return e;
}
function Di(e, t) {
	if (t == null) return !0;
	if (Array.isArray(t)) return t.length ? e.firstChild === t[0] && e.lastChild === t[t.length - 1] : e.firstChild === null;
	if (t === "") return e.firstChild === null;
	if (t.nodeType) return e.firstChild === t && e.lastChild === t;
	let n = e.firstChild;
	return n !== null && n.nodeType === 3 && e.lastChild === n;
}
function Oi(e, t) {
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
function ki(e, t, n, r) {
	if (n === void 0) return Di(e, t) ? e.textContent = "" : Oi(e, t);
	if (t.length) {
		let i = !1;
		for (let a = t.length - 1; a >= 0; a--) {
			let o = t[a];
			if (r !== o) {
				let t = o[Hr], s = o.parentNode === e && (!t || t === (n || e));
				r && !i && !a ? s ? e.replaceChild(r, o) : e.insertBefore(r, n) : s && o.remove();
			} else i = !0;
		}
	} else r && e.insertBefore(r, n);
	r && (n || r[Hr]) && (r[Hr] = n || e);
}
// node_modules/lucide-static/icons/archive.svg?raw
var Ai = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-archive\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\" />\n  <path d=\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8\" />\n  <path d=\"M10 12h4\" />\n</svg>\n", ji = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-arrow-left\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m12 19-7-7 7-7\" />\n  <path d=\"M19 12H5\" />\n</svg>\n", Mi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-arrow-right\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M5 12h14\" />\n  <path d=\"m12 5 7 7-7 7\" />\n</svg>\n", Ni = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-blocks\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2\" />\n  <rect x=\"14\" y=\"2\" width=\"8\" height=\"8\" rx=\"1\" />\n</svg>\n", Pi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-book-open\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12 5v16\" />\n  <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" />\n</svg>\n", Fi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-check\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M20 6 9 17l-5-5\" />\n</svg>\n", Ii = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-chevron-down\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m6 9 6 6 6-6\" />\n</svg>\n", Li = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-file-code\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" />\n  <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" />\n  <path d=\"M10 12.5 8 15l2 2.5\" />\n  <path d=\"m14 12.5 2 2.5-2 2.5\" />\n</svg>\n", Ri = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-folder\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\" />\n</svg>\n", zi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-git-compare\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <circle cx=\"18\" cy=\"18\" r=\"3\" />\n  <circle cx=\"6\" cy=\"6\" r=\"3\" />\n  <path d=\"M13 6h3a2 2 0 0 1 2 2v7\" />\n  <path d=\"M11 18H8a2 2 0 0 1-2-2V9\" />\n</svg>\n", Bi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-list-checks\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M13 5h8\" />\n  <path d=\"M13 12h8\" />\n  <path d=\"M13 19h8\" />\n  <path d=\"m3 17 2 2 4-4\" />\n  <path d=\"m3 7 2 2 4-4\" />\n</svg>\n", Vi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-memory-stick\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12 12v-2\" />\n  <path d=\"M12 18v-2\" />\n  <path d=\"M16 12v-2\" />\n  <path d=\"M16 18v-2\" />\n  <path d=\"M2 11h1.5\" />\n  <path d=\"M20 18v-2\" />\n  <path d=\"M20.5 11H22\" />\n  <path d=\"M4 18v-2\" />\n  <path d=\"M8 12v-2\" />\n  <path d=\"M8 18v-2\" />\n  <rect x=\"2\" y=\"6\" width=\"20\" height=\"10\" rx=\"2\" />\n</svg>\n", Hi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-monitor\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\" />\n  <line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\" />\n  <line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\" />\n</svg>\n", Ui = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-notebook-pen\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\" />\n  <path d=\"M2 6h4\" />\n  <path d=\"M2 10h4\" />\n  <path d=\"M2 14h4\" />\n  <path d=\"M2 18h4\" />\n  <path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\" />\n</svg>\n", Wi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-panel-left\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />\n  <path d=\"M9 3v18\" />\n</svg>\n", Gi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-plug\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12 22v-5\" />\n  <path d=\"M15 8V2\" />\n  <path d=\"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z\" />\n  <path d=\"M9 8V2\" />\n</svg>\n", Ki = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-plus\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M5 12h14\" />\n  <path d=\"M12 5v14\" />\n</svg>\n", qi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-search\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m21 21-4.34-4.34\" />\n  <circle cx=\"11\" cy=\"11\" r=\"8\" />\n</svg>\n", Ji = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-settings\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" />\n  <circle cx=\"12\" cy=\"12\" r=\"3\" />\n</svg>\n", Yi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-sliders-horizontal\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M10 5H3\" />\n  <path d=\"M12 19H3\" />\n  <path d=\"M14 3v4\" />\n  <path d=\"M16 17v4\" />\n  <path d=\"M21 12h-9\" />\n  <path d=\"M21 19h-5\" />\n  <path d=\"M21 5h-7\" />\n  <path d=\"M8 10v4\" />\n  <path d=\"M8 12H3\" />\n</svg>\n", Xi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-timer\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" />\n  <line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" />\n  <circle cx=\"12\" cy=\"14\" r=\"8\" />\n</svg>\n", Zi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-trending-down\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M16 17h6v-6\" />\n  <path d=\"m22 17-8.5-8.5-5 5L2 7\" />\n</svg>\n", Qi = "<!-- @license lucide-static v1.91.0 - ISC -->\n<svg\n  class=\"lucide lucide-trending-up\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M16 7h6v6\" />\n  <path d=\"m22 7-8.5 8.5-5-5L2 17\" />\n</svg>\n";
// evaluation.ts
function $i(e) {
	return e == null ? "—" : e.toLocaleString("en-US", { maximumSignificantDigits: 6 });
}
function ea(e) {
	return e.metric.trim().length > 0;
}
function ta(e) {
	return e.checks.length > 0;
}
function na(e) {
	return !!(e.rubric && e.rubric.criteria.length > 0);
}
function ra(e) {
	let t = ea(e), n = ta(e), r = na(e);
	return t && r ? "hybrid" : t ? "numeric" : n && r ? "checks+qualitative" : n ? "checks" : r ? "qualitative" : "numeric";
}
function ia(e) {
	return ea(e);
}
function aa(e) {
	return e.baseline_evaluation ? e.baseline_evaluation : e.initial ? { reading: e.initial } : null;
}
function oa(e) {
	return e.best_evaluation ? e.best_evaluation : e.score ? { reading: e.score } : null;
}
function sa(e) {
	return e.evaluation ? e.evaluation : e.reading ? { reading: e.reading } : null;
}
function ca(e) {
	return aa(e) !== null;
}
function la(e) {
	return !(!e.best || !ca(e) || !oa(e) || e.baseline && e.best === e.baseline);
}
function ua(e, t) {
	return !t || e.best !== t || e.applied_revision === t ? !1 : la(e);
}
function da(e) {
	let t = ea(e), n = ta(e), r = na(e);
	if (t) {
		let t = e.direction === "maximize" ? "Maximize" : "Minimize", n = e.unit ? `${t} ${e.unit}` : t, i = e.target == null ? "" : ` · target ${$i(e.target)}`;
		return r ? `${n}${i} · satisfy rubric` : `${n}${i}`;
	}
	return n && r ? "Pass all checks · satisfy rubric" : n ? "Pass all checks" : r ? "Satisfy rubric" : "—";
}
function fa(e) {
	let t = e?.criteria;
	return !t || t.length === 0 ? null : {
		met: t.filter((e) => e.met).length,
		total: t.length
	};
}
function pa(e) {
	if (!e) return "—";
	let t = fa(e);
	return e.satisfied ? t ? `Satisfied (${t.met}/${t.total})` : "Satisfied" : t ? `${t.met}/${t.total} criteria` : "Unsatisfied";
}
function ma(e) {
	return e ? `${e.passed}/${e.total} passing` : "—";
}
function ha(e, t) {
	let n = $i(e);
	return t ? `${n} ${t}` : n;
}
function ga(e, t) {
	let n = sa(e), r = e.reading ?? n?.reading ?? null, i = n?.checks ?? null, a = n?.qualitative ?? null;
	if (ea(t)) {
		let e = r ? ha(r.mean, t.unit) : "";
		if (!na(t)) return e || (i && i.passed < i.total ? `${i.passed}/${i.total} checks` : "—");
		let n = [];
		if (e && n.push(e), a) {
			let e = fa(a);
			n.push(a.satisfied ? "satisfied" : e ? `${e.met}/${e.total}` : "unsatisfied");
		} else i && i.passed < i.total && n.push(`${i.passed}/${i.total} checks`);
		return n.join(" · ") || "—";
	}
	if (ta(t) && !na(t)) return i ? `${i.passed}/${i.total} checks` : "—";
	if (!ta(t) && na(t)) {
		if (!a) return "—";
		if (a.satisfied) return "Satisfied";
		let e = fa(a);
		return e ? `${e.met}/${e.total} criteria` : "Unsatisfied";
	}
	if (i && i.passed < i.total && !a) return `${i.passed}/${i.total} checks`;
	let o = [];
	if (i && o.push(`${i.passed}/${i.total}`), a) {
		let e = fa(a);
		o.push(a.satisfied ? "satisfied" : e ? `${e.met}/${e.total}` : "unsatisfied");
	}
	return o.join(" · ") || "—";
}
function _a(e, t, n) {
	let r = t.unit ? ` ${t.unit}` : "", i = n && n !== "—" ? ` · ${n} improvement` : "";
	return `${$i(e.initial?.mean)} → ${$i(e.score?.mean)}${r}${i}`;
}
function va(e, t, n) {
	if (ea(t) && !na(t)) return _a(e, t, n);
	let r = aa(e), i = oa(e), a = [];
	if (ea(t) && a.push(_a(e, t, n)), ta(t)) {
		let e = r?.checks, t = i?.checks;
		e && t ? e.passed !== t.passed || e.total !== t.total ? a.push(`Checks ${e.passed}/${e.total} → ${t.passed}/${t.total} passing`) : a.push(`Checks ${t.passed}/${t.total} passing`) : t && a.push(`Checks ${t.passed}/${t.total} passing`);
	}
	if (na(t)) {
		let e = r?.qualitative, t = i?.qualitative;
		if (t) {
			let n = fa(e), r = fa(t);
			if (n && r) {
				let e = t.satisfied ? "satisfied" : t.verdict ?? "unsatisfied";
				a.push(`Rubric ${n.met}/${n.total} → ${r.met}/${r.total} criteria · ${e}`);
			} else e && e.satisfied !== t.satisfied ? a.push(`Rubric ${e.satisfied ? "satisfied" : "unsatisfied"} → ${t.satisfied ? "satisfied" : "unsatisfied"}`) : t.satisfied ? a.push("Rubric satisfied") : t.verdict ? a.push(`Rubric ${t.verdict}`) : a.push("Rubric unsatisfied");
		}
	}
	return a.join(" · ") || "Verified improvement";
}
function ya(e, t) {
	let n = ra(t), r = aa(e), i = oa(e), a = r?.checks ?? null, o = i?.checks ?? null, s = r?.qualitative ?? null, c = i?.qualitative ?? null, l = fa(c), u = e.status === "running";
	if (n === "checks") {
		let e = a && o && o.passed > a.passed ? `+${o.passed - a.passed} passing` : "";
		return {
			label: "Checks",
			primary: o ? `${o.passed}/${o.total}` : "—",
			primaryUnit: o ? "passing" : "",
			isTextState: !1,
			delta: e,
			baseline: ma(a),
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
		baseline: pa(s),
		target: "All criteria met",
		waitingMessage: u ? "Evaluating baseline…" : "Waiting for baseline",
		checks: [],
		qualitative: c
	};
	let d = !!(o && o.passed < o.total) || !c && !!o, f = d && o ? `${o.passed}/${o.total}` : c ? c.satisfied ? "Satisfied" : "Unsatisfied" : "—", p = d && o ? "checks passing" : l ? `${l.met}/${l.total} criteria` : "", m = c?.verdict === "improved" ? "Verified improvement" : a && o && o.passed > a.passed ? `+${o.passed - a.passed} passing` : "", h = [a ? `${a.passed}/${a.total} checks` : "", s ? pa(s) : ""].filter(Boolean);
	return {
		label: "Evaluation",
		primary: f,
		primaryUnit: p,
		isTextState: !d && !!c,
		delta: m,
		baseline: h.join(" · ") || "—",
		target: "All checks & rubric",
		secondaryLabel: d ? "Rubric" : o ? "Checks" : void 0,
		secondaryValue: d ? c ? pa(c) : "Pending checks" : o ? ma(o) : void 0,
		waitingMessage: u ? "Evaluating baseline…" : "Waiting for baseline",
		checks: o?.results ?? [],
		qualitative: c
	};
}
function ba(e, t) {
	let n = ea(t);
	return {
		title: e.pending?.idea.hypothesis || (e.phase === "orchestrator" ? "Choosing the next change" : ca(e) ? n ? "Preparing the next measurement" : "Preparing the next evaluation" : "Establishing the baseline"),
		state: e.status === "running" ? e.phase === "verification" ? n ? "Measuring" : "Verifying" : e.phase === "orchestrator" ? "Planning" : "Running" : "Pending"
	};
}
function xa(e, t = 140) {
	if (!e) return "";
	let n = e.split(/\r?\n/).map((e) => e.trim()).filter((e) => e.length > 0 && e !== "[truncated]")[0] ?? "";
	return n.length <= t ? n : n.slice(0, t - 1).trimEnd() + "…";
}
function Sa(e) {
	let t = e?.evidence ?? [];
	if (!t.length) return [];
	let n = new Set((e?.criteria ?? []).map((e) => e.evidence.trim()));
	return t.filter((e) => !n.has(e.trim()));
}
// icons/antigravity.svg
var Ca = "data:image/svg+xml,%3c!--%20https://antigravity.google/favicon.svg%20--%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='24%2023%2088%2088'%20fill='none'%3e%3cg%20transform='translate(12%2010)'%3e%3cpath%20d='M89.6992%2093.695C94.3659%2097.195%20101.366%2094.8617%2094.9492%2088.445C75.6992%2069.7783%2079.7825%2018.445%2055.8659%2018.445C31.9492%2018.445%2036.0325%2069.7783%2016.7825%2088.445C9.78251%2095.445%2017.3658%2097.195%2022.0325%2093.695C40.1159%2081.445%2038.9492%2059.8617%2055.8659%2059.8617C72.7825%2059.8617%2071.6159%2081.445%2089.6992%2093.695Z'%20fill='%233186FF'/%3e%3cmask%20id='ag_fav_m'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='13'%20y='18'%20width='85'%20height='78'%3e%3cpath%20d='M89.6992%2093.695C94.3659%2097.195%20101.366%2094.8617%2094.9492%2088.445C75.6992%2069.7783%2079.7825%2018.445%2055.8659%2018.445C31.9492%2018.445%2036.0325%2069.7783%2016.7825%2088.445C9.78251%2095.445%2017.3658%2097.195%2022.0325%2093.695C40.1159%2081.445%2038.9492%2059.8617%2055.8659%2059.8617C72.7825%2059.8617%2071.6159%2081.445%2089.6992%2093.695Z'%20fill='black'/%3e%3c/mask%3e%3cg%20mask='url(%23ag_fav_m)'%3e%3cg%20filter='url(%23ag_fav_f0)'%3e%3cellipse%20cx='22.7873'%20cy='26.8098'%20rx='22.7873'%20ry='26.8098'%20transform='matrix(-0.112784%200.99362%20-0.99362%20-0.112781%2066.2473%20-15.5344)'%20fill='%23FFE432'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f1)'%3e%3cellipse%20cx='96.491'%20cy='35.1231'%20rx='29.5007'%20ry='30.1492'%20transform='rotate(76.9243%2096.491%2035.1231)'%20fill='%23FC413D'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f2)'%3e%3cellipse%20cx='9.02988'%20cy='41.6647'%20rx='30.832'%20ry='39.9417'%20transform='rotate(74.1257%209.02988%2041.6647)'%20fill='%2300B95C'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f3)'%3e%3cellipse%20cx='11.2212'%20cy='42.8915'%20rx='30.22'%20ry='33.2695'%20transform='rotate(45.6065%2011.2212%2042.8915)'%20fill='%2300B95C'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f4)'%3e%3cellipse%20cx='75.7546'%20cy='104.822'%20rx='29.0177'%20ry='27.943'%20transform='rotate(76.9243%2075.7546%20104.822)'%20fill='%233186FF'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f5)'%3e%3cellipse%20cx='33.5661'%20cy='35.4043'%20rx='33.5661'%20ry='35.4043'%20transform='matrix(-0.409539%200.912293%20-0.912294%20-0.409537%20101.25%20-15.1674)'%20fill='%23FBBC04'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f6)'%3e%3cpath%20d='M2.56802%20149.695C-15.8116%20142.48%2015.5987%2083.1163%2023.4093%2063.2203C31.22%2043.3244%2052.4514%2033.0447%2070.831%2040.26C89.2107%2047.4753%20110.996%2087.2162%20103.185%20107.112C95.3742%20127.008%2020.9477%20156.91%202.56802%20149.695Z'%20fill='%233186FF'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f7)'%3e%3cpath%20d='M113.934%2075.8079C109.013%2081.5509%2096.1724%2078.6224%2085.253%2069.2667C74.3335%2059.911%2069.4704%2047.6711%2074.391%2041.928C79.3116%2036.185%2092.1525%2039.1136%20103.072%2048.4692C113.991%2057.8249%20118.855%2070.0648%20113.934%2075.8079Z'%20fill='%23749BFF'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f8)'%3e%3cellipse%20cx='92.611'%20cy='23.7962'%20rx='44.2411'%20ry='27.5016'%20transform='rotate(34.0763%2092.611%2023.7962)'%20fill='%23FC413D'/%3e%3c/g%3e%3cg%20filter='url(%23ag_fav_f9)'%3e%3cellipse%20cx='23.4949'%20cy='29.5887'%20rx='23.7071'%20ry='13.7869'%20transform='rotate(112.516%2023.4949%2029.5887)'%20fill='%23FFEE48'/%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='ag_fav_f0'%20x='2.49348'%20y='-26.5423'%20width='69.0899'%20height='61.2525'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='3.89034'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f1'%20x='28.7524'%20y='-32.0333'%20width='135.477'%20height='134.313'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='18.8078'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f2'%20x='-62.2884'%20y='-21.9253'%20width='142.637'%20height='127.18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='15.9884'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f3'%20x='-52.5697'%20y='-20.8346'%20width='127.582'%20height='127.452'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='15.9884'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f4'%20x='17.3619'%20y='45.4646'%20width='116.786'%20height='118.715'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='15.1937'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f5'%20x='-7.44765'%20y='-60.4737'%20width='125.303'%20height='122.858'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='13.7698'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f6'%20x='-27.7086'%20y='13.3597'%20width='157.119'%20height='162.029'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='12.297'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f7'%20x='50.4638'%20y='16.981'%20width='87.3973'%20height='83.7738'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11.0036'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f8'%20x='34.2604'%20y='-28.457'%20width='116.701'%20height='104.506'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='9.29385'/%3e%3c/filter%3e%3cfilter%20id='ag_fav_f9'%20x='-15.1522'%20y='-15.9493'%20width='77.2941'%20height='91.076'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11.5027'/%3e%3c/filter%3e%3c/defs%3e%3c/svg%3e", wa = "data:image/svg+xml,%3c!--%20https://claude.com/icon.svg%20--%3e%3csvg%20width='248'%20height='248'%20viewBox='0%200%20248%20248'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M52.4285%20162.873L98.7844%20136.879L99.5485%20134.602L98.7844%20133.334H96.4921L88.7237%20132.862L62.2346%20132.153L39.3113%20131.207L17.0249%20130.026L11.4214%20128.844L6.2%20121.873L6.7094%20118.447L11.4214%20115.257L18.171%20115.847L33.0711%20116.911L55.485%20118.447L71.6586%20119.392L95.728%20121.873H99.5485L100.058%20120.337L98.7844%20119.392L97.7656%20118.447L74.5877%20102.732L49.4995%2086.1905L36.3823%2076.62L29.3779%2071.7757L25.8121%2067.2858L24.2839%2057.3608L30.6515%2050.2716L39.3113%2050.8623L41.4763%2051.4531L50.2636%2058.1879L68.9842%2072.7209L93.4357%2090.6804L97.0015%2093.6343L98.4374%2092.6652L98.6571%2091.9801L97.0015%2089.2625L83.757%2065.2772L69.621%2040.8192L63.2534%2030.6579L61.5978%2024.632C60.9565%2022.1032%2060.579%2020.0111%2060.579%2017.4246L67.8381%207.49965L71.9133%206.19995L81.7193%207.49965L85.7946%2011.0443L91.9074%2024.9865L101.714%2046.8451L116.996%2076.62L121.453%2085.4816L123.873%2093.6343L124.764%2096.1155H126.292V94.6976L127.566%2077.9197L129.858%2057.3608L132.15%2030.8942L132.915%2023.4505L136.608%2014.4708L143.994%209.62643L149.725%2012.344L154.437%2019.0788L153.8%2023.4505L150.998%2041.6463L145.522%2070.1215L141.957%2089.2625H143.994L146.414%2086.7813L156.093%2074.0206L172.266%2053.698L179.398%2045.6635L187.803%2036.802L193.152%2032.5484H203.34L210.726%2043.6549L207.415%2055.1159L196.972%2068.3492L188.312%2079.5739L175.896%2096.2095L168.191%20109.585L168.882%20110.689L170.738%20110.53L198.755%20104.504L213.91%20101.787L231.994%2098.7149L240.144%20102.496L241.036%20106.395L237.852%20114.311L218.495%20119.037L195.826%20123.645L162.07%20131.592L161.696%20131.893L162.137%20132.547L177.36%20133.925L183.855%20134.279H199.774L229.447%20136.524L237.215%20141.605L241.8%20147.867L241.036%20152.711L229.065%20158.737L213.019%20154.956L175.45%20145.977L162.587%20142.787H160.805V143.85L171.502%20154.366L191.242%20172.089L215.82%20195.011L217.094%20200.682L213.91%20205.172L210.599%20204.699L188.949%20188.394L180.544%20181.069L161.696%20165.118H160.422V166.772L164.752%20173.152L187.803%20207.771L188.949%20218.405L187.294%20221.832L181.308%20223.959L174.813%20222.777L161.187%20203.754L147.305%20182.486L136.098%20163.345L134.745%20164.2L128.075%20235.42L125.019%20239.082L117.887%20241.8L111.902%20237.31L108.718%20229.984L111.902%20215.452L115.722%20196.547L118.779%20181.541L121.58%20162.873L123.291%20156.636L123.14%20156.219L121.773%20156.449L107.699%20175.752L86.304%20204.699L69.3663%20222.777L65.291%20224.431L58.2867%20220.768L58.9235%20214.27L62.8713%20208.48L86.304%20178.705L100.44%20160.155L109.551%20149.507L109.462%20147.967L108.959%20147.924L46.6977%20188.512L35.6182%20189.93L30.7788%20185.44L31.4156%20178.115L33.7079%20175.752L52.4285%20162.873Z'%20fill='%23D97757'/%3e%3c/svg%3e", Ta = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20id='Ebene_1'%20xmlns='http://www.w3.org/2000/svg'%20version='1.1'%20viewBox='0%200%20466.73%20532.09'%3e%3c!--%20Generator:%20Adobe%20Illustrator%2029.6.1,%20SVG%20Export%20Plug-In%20.%20SVG%20Version:%202.1.1%20Build%209)%20--%3e%3cdefs%3e%3cstyle%3e%20.st0%20{%20fill:%20%23edecec;%20}%20%3c/style%3e%3c/defs%3e%3cpath%20class='st0'%20d='M457.43,125.94L244.42,2.96c-6.84-3.95-15.28-3.95-22.12,0L9.3,125.94c-5.75,3.32-9.3,9.46-9.3,16.11v247.99c0,6.65,3.55,12.79,9.3,16.11l213.01,122.98c6.84,3.95,15.28,3.95,22.12,0l213.01-122.98c5.75-3.32,9.3-9.46,9.3-16.11v-247.99c0-6.65-3.55-12.79-9.3-16.11h-.01ZM444.05,151.99l-205.63,356.16c-1.39,2.4-5.06,1.42-5.06-1.36v-233.21c0-4.66-2.49-8.97-6.53-11.31L24.87,145.67c-2.4-1.39-1.42-5.06,1.36-5.06h411.26c5.84,0,9.49,6.33,6.57,11.39h-.01Z'/%3e%3c/svg%3e", Ea = "data:image/svg+xml,%3c!--%20https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg%20--%3e%3csvg%20width='28'%20height='28'%20viewBox='0%200%2028%2028'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M14%2028C14%2026.0633%2013.6267%2024.2433%2012.88%2022.54C12.1567%2020.8367%2011.165%2019.355%209.905%2018.095C8.645%2016.835%207.16333%2015.8433%205.46%2015.12C3.75667%2014.3733%201.93667%2014%200%2014C1.93667%2014%203.75667%2013.6383%205.46%2012.915C7.16333%2012.1683%208.645%2011.165%209.905%209.905C11.165%208.645%2012.1567%207.16333%2012.88%205.46C13.6267%203.75667%2014%201.93667%2014%200C14%201.93667%2014.3617%203.75667%2015.085%205.46C15.8317%207.16333%2016.835%208.645%2018.095%209.905C19.355%2011.165%2020.8367%2012.1683%2022.54%2012.915C24.2433%2013.6383%2026.0633%2014%2028%2014C26.0633%2014%2024.2433%2014.3733%2022.54%2015.12C20.8367%2015.8433%2019.355%2016.835%2018.095%2018.095C16.835%2019.355%2015.8317%2020.8367%2015.085%2022.54C14.3617%2024.2433%2014%2026.0633%2014%2028Z'%20fill='url(%23paint0_radial_16771_53212)'/%3e%3cdefs%3e%3cradialGradient%20id='paint0_radial_16771_53212'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(2.77876%2011.3795)%20rotate(18.6832)%20scale(29.8025%20238.737)'%3e%3cstop%20offset='0.0671246'%20stop-color='%239168C0'/%3e%3cstop%20offset='0.342551'%20stop-color='%235684D1'/%3e%3cstop%20offset='0.672076'%20stop-color='%231BA1E3'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e", Da = "data:image/svg+xml,%3c!--%20https://grok.com/images/favicon.svg%20--%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='52%2052%20408%20408'%20fill='white'%3e%3cpath%20d='M210.484%20312.759L343.465%20210.383C349.984%20205.364%20359.302%20207.322%20362.408%20215.117C378.758%20256.231%20371.454%20305.64%20338.925%20339.563C306.397%20373.487%20261.137%20380.927%20219.768%20363.983L174.577%20385.803C239.394%20432.008%20318.104%20420.581%20367.289%20369.251C406.303%20328.564%20418.386%20273.104%20407.088%20223.091L407.19%20223.198C390.807%20149.726%20411.218%20120.359%20453.03%2060.3072C454.02%2058.8833%20455.01%2057.4595%20456%2056L400.978%20113.382V113.204L210.45%20312.794'/%3e%3cpath%20d='M183.042%20337.641C136.519%20291.294%20144.54%20219.567%20184.236%20178.203C213.59%20147.59%20261.683%20135.096%20303.666%20153.464L348.755%20131.75C340.632%20125.627%20330.221%20119.042%20318.275%20114.414C264.277%2091.2407%20199.63%20102.774%20155.735%20148.516C113.513%20192.549%20100.236%20260.254%20123.036%20318.027C140.069%20361.206%20112.148%20391.748%2084.0229%20422.575C74.0561%20433.503%2064.0553%20444.431%2056%20456L183.007%20337.677'/%3e%3c/svg%3e", Oa = /* @__PURE__ */ I("<svg viewBox=\"0 0 40 22\"fill=currentColor aria-hidden=true><path fill-rule=evenodd d=\"M20 7.4C23.1 3.8 25.7 1 30 1a10 10 0 0 1 0 20c-4.3 0-6.9-2.8-10-6.4C16.9 18.2 14.3 21 10 21a10 10 0 0 1 0-20c4.3 0 6.9 2.8 10 6.4ZM17 11C14 7.4 12.5 5.5 10 5.5a5.5 5.5 0 0 0 0 11c2.5 0 4-1.9 7-5.5Zm6 0c3 3.6 4.5 5.5 7 5.5a5.5 5.5 0 0 0 0-11c-2.5 0-4 1.9-7 5.5Z\">");
function ka() {
	return Oa();
}
// icons/openai.svg
var Aa = "data:image/svg+xml,%3c!--%20https://openai.com/favicon.svg%20--%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='28%2028%20124%20124'%20fill='white'%3e%3cpath%20d='M75.91%2073.628V62.232c0-.96.36-1.68%201.199-2.16l22.912-13.194c3.119-1.8%206.838-2.639%2010.676-2.639%2014.394%200%2023.511%2011.157%2023.511%2023.032%200%20.839%200%201.799-.12%202.758l-23.752-13.914c-1.439-.84-2.879-.84-4.318%200L75.91%2073.627Zm53.499%2044.383v-27.23c0-1.68-.72-2.88-2.159-3.719L97.142%2069.55l9.836-5.638c.839-.48%201.559-.48%202.399%200l22.912%2013.195c6.598%203.839%2011.035%2011.995%2011.035%2019.912%200%209.116-5.397%2017.513-13.915%2020.992v.001Zm-60.577-23.99-9.836-5.758c-.84-.48-1.2-1.2-1.2-2.16v-26.39c0-12.834%209.837-22.55%2023.152-22.55%205.039%200%209.716%201.679%2013.676%204.678L70.993%2055.516c-1.44.84-2.16%202.039-2.16%203.719v34.787-.002Zm21.173%2012.234L75.91%2098.339V81.546l14.095-7.917%2014.094%207.917v16.793l-14.094%207.916Zm9.056%2036.467c-5.038%200-9.716-1.68-13.675-4.678l23.631-13.676c1.439-.839%202.159-2.038%202.159-3.718V85.863l9.956%205.757c.84.48%201.2%201.2%201.2%202.16v26.389c0%2012.835-9.957%2022.552-23.27%2022.552v.001Zm-28.43-26.75L47.72%20102.778c-6.599-3.84-11.036-11.996-11.036-19.913%200-9.236%205.518-17.513%2014.034-20.992v27.35c0%201.68.72%202.879%202.16%203.718l29.989%2017.393-9.837%205.638c-.84.48-1.56.48-2.399%200Zm-1.318%2019.673c-13.555%200-23.512-10.196-23.512-22.792%200-.959.12-1.919.24-2.879l23.63%2013.675c1.44.84%202.88.84%204.32%200l30.108-17.392v11.395c0%20.96-.361%201.68-1.2%202.16l-22.912%2013.194c-3.119%201.8-6.837%202.639-10.675%202.639Zm29.748%2014.274c14.515%200%2026.63-10.316%2029.39-23.991%2013.434-3.479%2022.071-16.074%2022.071-28.91%200-8.396-3.598-16.553-10.076-22.43.6-2.52.96-5.039.96-7.557%200-17.153-13.915-29.99-29.989-29.99-3.239%200-6.358.48-9.477%201.56-5.398-5.278-12.835-8.637-20.992-8.637-14.515%200-26.63%2010.316-29.39%2023.991-13.434%203.48-22.07%2016.074-22.07%2028.91%200%208.396%203.598%2016.553%2010.075%2022.431-.6%202.519-.96%205.038-.96%207.556%200%2017.154%2013.915%2029.989%2029.99%2029.989%203.238%200%206.357-.479%209.476-1.559%205.397%205.278%2012.835%208.637%2020.992%208.637Z'/%3e%3c/svg%3e", ja = "data:image/svg+xml,%3csvg%20width='240'%20height='300'%20viewBox='0%200%20240%20300'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M180%20240H60V120H180V240Z'%20fill='%23EEEEEE'%20fill-opacity='0.28'/%3e%3cpath%20d='M180%2060H60V240H180V60ZM240%20300H0V0H240V300Z'%20fill='%23EEEEEE'/%3e%3c/svg%3e", Ma = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgEAYAAAAj6qa3AAABY2lDQ1BrQ0dDb2xvclNwYWNlRGlzcGxheVAzAAAokX2QsUvDUBDGv1aloHUQHRwcMolDlJIKuji0FURxCFXB6pS+pqmQxkeSIgU3/4GC/4EKzm4Whzo6OAiik+jm5KTgouV5L4mkInqP435877vjOCA5bnBu9wOoO75bXMorm6UtJfWMBL0gDObxnK6vSv6uP+P9PvTeTstZv///jcGK6TGqn5QZxl0fSKjE+p7PJe8Tj7m0FHFLshXyieRyyOeBZ71YIL4mVljNqBC/EKvlHt3q4brdYNEOcvu06WysyTmUE1jEDjxw2DDQhAId2T/8s4G/gF1yN+FSn4UafOrJkSInmMTLcMAwA5VYQ4ZSk3eO7ncX3U+NtYMnYKEjhLiItZUOcDZHJ2vH2tQ8MDIEXLW54RqB1EeZrFaB11NguASM3lDPtlfNauH26Tww8CjE2ySQOgS6LSE+joToHlPzA3DpfAEDp2ITpJYOWwAAAARjSUNQDA0AAW4D4+8AAAA4ZVhJZk1NACoAAAAIAAGHaQAEAAAAAQAAABoAAAAAAAKgAgAEAAAAAQAAACCgAwAEAAAAAQAAACAAAAAAj05AyQAAFCFJREFUaAW9WXuQZFV5/+6ju2d2ZnfvsCw7ECIHBHchUNugpRujcEBSjgmPZovStQJ6SYJOYgoaE60lsWrPVlDWUKntRcusD+QAIa4VWBoUGSl1z2I0IwFp1MiGh3tWQUb21fuY6b6vc/P77iBJpUzlj8ScW9O/+33n9X2/853HPePR/5Bm/rR3/fEXT+rW3lpfW7vq2t7BC+efzC68YtP8vem/lU+cZdPfLj5Bn15h3ee9Zf5MLXaX0hH/RM+S9W2AtkvlCYrxIkroiArpKDBEzpSmkmMnCmTnOhcs53FuC0WU7U4lSlDWzESO/CQaLur3ZgeL3ylFenB4ZTaW6XR9ckb6iYMi/btkJD/8nMhPSZakpz60Of2z4WP5ifc0d/7ux5eft/BKC038yuT9V+2XB499eH/g3bDi5Yk9S865ef33P/zC7OGbPrZ3b2v//cnm0TgwoQgVUU01bD0mCuM61SyR3w4NOxbI0IYCci8gXwJbPgWaiGJP+AqO9+E6ZN96wotBEDkCNZQbuKkgR6UkCaKi3DjIeS9HHrCTCgd9TkmcaxDTS00GObOJzVjuJzqzQBCVQu+ey87LPzDQ9Dq3Jv/2LacPr5v/aXrqrTsf/ui2x9/8fHk7vZpeI6By/GveDfXnGi/WDn/26a8te+J7vzjlepOQU1yoLhuyoeFw1DB1yY43bA16X4bEDocmtBURHRBgYYAtJI9oCfd4JOE4pAolO8wEEJLrFqYEFhZxYCE3SwGRSonyLEeu0qMVyeVymcjCAG1mc+RnEg7HRKkZUkWETralCvp4qBIupxOVEQbmTeWT2aWfl8GTpSh2fnDtI1s/9bO3bC1v95FXpRPeHJ0/+sDN67+67HufnIPjA5vFZDDSnTrVNRyU9UXHO3XDjgbNmmACQlWnEQWDexhhUxkmHGMvF+xy3suohFx0cmK5ULmFSxip1DDmMhNMSB7lssJeWpUPoCsF6zNZlROZqQhVmFzQj3fGbE0SeSqQdUU01h6L6zFRo9O4kWWPAtsgJOWL0GAK3ZcHwReuN+F47epw883rOYuT9/CFT15/5JGTuk/p5/+x/2V7+Jn1Lz4wOG00rvdH7YghGtVjghscFWO2YWF4h2wNGGCkmRjXLiQbWkb4I8hUaCauVIsj5lpMB+R2GVcOtBdl6rAWKcYUAOQWU8CCcAphPAyTaAty0SpiTxANO4lFC4sRQdyek56AbBbbC9BfJuFodyASIppvH9s9VGjXpFEWw+4W9AYE/UuQ5LcMdP6h9OPFb4oJP3h9cCwcubb3/A9eqhz3Ma4c0mOtRcdJBJodDTqB5REPYqCBAQhpJ6DoIjgBJTtqYXgXZrK+w+YjxU5yPkUFMVFwSVbl5KLjGGnBhNVNELPjSTsRPPdLAQclZJsQO15qRyy/1h5eqx46CGkDR/sl8RpTGo9C4ARFF41oQvLbAWQSvg0BxUfKD/r5aOzdHNwZfvXann9g11GRyis2eTKQgUDxfkC1mGikvzjHG6YhAlSsGrbIjwimAQ2PMTeP9V0wQZjtQK8FQoC+5Tqs94QngKqiBUZ6trTI7y/KhEWPCQqbPhVcrgkagFm06HjQR3kJPQENsOVZzg+6VJULY488yCHsIKSGGjE1CUL7deLQL3tlmweMrAfP2D5fsewOuvt8/4pN4RF//i+Kb5xlfRkQCBBF17M+Cg7amWBGR1o1wRFxvD/QvHqXHScq7IF/iYYkzLLAlhOM1HK2ym/CbA19v6gIchrlJOq3FkfeQx7n1zCVWF80saTFCPV2EnNQY/HT7BLTyY6jHUlIYZNXByx6nazqr+zCDmgQjxWxXhO1NIjo1TBIKIi8QCJ/tozCGPKk30ENcktoKvibs2zoveyv8p9ZYZe+byyvHyQxH+cUaqJVu5YLzyAEH0zs8RgNdn3FhmDs+Adz3xlP4KXH7kImZ3gkSwPHDbANRzWQYDCjYPeQ+s5Wzvc9ySP7i/4hww4vb47FGFtEXo28uCqv2VCEvmYnSoQ6IQXSEwDKVCA5kpzEBAByDa4PooWDdFTPG1IcSakGVeRt8Nqh5Aiglm9R+obyK06ssN5tLz209OA17rR9v7//B8k7PJsoZ5i5bVv/SK1ChVEFGoC/rnT9g5+2L6P929f+iT455sU2UK9S9b/q8l6xi44Konu8mYv3oyWsLbqmQLAJOog1Gr5r4cT0K6Xwi88VR+nbPM8wy5FxrHVUHEeF/6+UtBKRKYysCv5PicY5QbGjg+4g4tgpe67N/lXxGhPRI5R7Bz0bNuK6DSCPbxuVgSB6RR8ijDk9/v4XqlBerkZ1NSLCQymEUPXLI9Wo3t5AK2KyaNiUmhv3pBdzCP/EHrAkiPaLo9VcLxWORvQfaZVZRdxvsnkY89TaZX6oeLVfYhvKE1U/+OWphbmPt5ywlhgoTGkLS3QRnWPYzsDgEdArTDSJtUoNZA75mw8+IY4Ag7sCNa6wxuzIm6khoo2YUpA943W4vfCYnaccL0d788Iho9YeVcsl0WfO76qfChhgcFjVwL7TFYOERZAwZztLVKmI7rzyxvh0yGjQeAIvsqKLdtrvxH0Dx7Y9cVNfgaAmNkxkl8b1ql1gwu8zmb4KxXJLtHX3P0zslVDI8qZq7upcMrHOFE/z7lBuh3Ux0ZWxjFcqokvseSaCTKZ6KLVZ7CBvntDyZah/0vvptqEFAVPYDyTqr3ERE1n1j3zsXjGAwuImMGyQYbEUWXTYLWIfsk81WiaJyFbLEHnKCR8y9n/BhIz1llh2hK7kWtBLPHjDpoQH7VhXOeBH4dpxDbmFQEQ+tX3pQcY7qIVeuCMcovVmo7XUICJkUhnq61CwPo9T29dEb7fnr11pUX3vVSKCHu1rWMz1ifvdQvfSzxXRk/bH247FaI9G1DLo8w2ZdYRyk3mnQhN0Kzt7XtsT8DMzmWFF3swFY2FyA0ooV6hoWE5VZajJ4wJyrnLpBFZXm4n/HNI4BRAbjNGLmdBEJTaNUd8WT7PjhShUhTLrVYZEOajECLVIMaJ0k0e66OedCk1GXG51TxweM0S3lNfZCSAGRJYahhs8EO80D8dzElN637cnjijY1y9oHLKPfajQaG+GNSBg2lUElJQbbtfrl1VEhrmAQ1BgfzfsaNkt4mqkNBZGyzI2Fta3y2ouksLMMWiwnVvW0/KqNFUEWFYgCezT1+HoqVGvWUQNyBjvFn6JutRGbBBCW7NYxr4oBeR+1uL+UC7CLxXtQftQTLThokv2vl6j3FNYYyz0Fo8AcRIP5GvonXQi8JTTJm4ExfQl+U09QP7PdsyZYQwi9pStpZCLDSAEMg5elGvolVf1E2Z9MG1RoJcRN5A3M+ujAGY0+QKGgXF2sdpdGQlrALAQ+G4npL2LI47jSuUIxkdyvrsLp3TBjuFrAYh6FTF4M0yc6y0ekfE53eX2wyjoMLElFTFKkouDmNeYYldeZhL2SM+OArHk6UBzucWI44/xmiV6l32bPRV44fsvsEz8R6771PJ9RPRD84Lltc21M8V+usmgwrLvKyyb5Ke9lHIUSKMU3AJVcjHL2J6edgZyO72YK+I4cX6FlF7FDqb9TFYNSyfZYJzYLIfmLw3L27nk9rJu0uNyuLpoMWGpTHUBuewV2mlsU9GgXxiiheZxyhmjBc3yfPO4ZTvuuGvnNiuJ/nxzJ34W+o79kt0XEz1Mj8UvIX9eLtAAWPVrsYuYUVEXRH+893LLa9hw9nh0iNBvB2dHAzumh7qA3ovRP2Q/1YlgQ7HYyMrBfqLY0Ho3XMuhjDDTJDESUdplR3Fk7VQjK3KqRspiOYL+tQhgUyyY7ufaxcCZos8R4HRumYhyY66qdqZwB0QwyGDuA0Ph6xLlilbWYTmwYX9pTLRv5pXeGPC7cz/YxvbsTMzmFPnq5M9OzFmiB/QuuR96TqVEP4YfrB3qNLkUurHuqPZj6LHm5Jw/V6gMepwsNdvhY+ThPAhoZTcxFs2sMgzf7dflFrLBIsIoiw5XwNEzyg3QZk+zA44fyK8RYBEJgjtAZFjkb88jdggdx0xE0S5aOdDNFsSELMij0WGDc0Ur6B+TMGjoOkchuy0FcaS4GdSPUW9L0a36nwLxFvrposnt/VwfMBnyOQIXp+riVKx2B0J7I2XfIb+YSQ33W4xkxHZTv9QcCWGqBg/mGgR00j47kneSNnd8LHY93q5w4aBCS0Tx4uLkZtllNDRdWG7YbXUxy79MpeIH+jYcjIFREXF7pcGct4xljzi10CLkAgSxYfHqd+4dU0Rnvud1D0QGI7tv99p56J8ye8wxS/TS3Fw7hX5selz7RNTsrt3EkfEe+Q67DDI7zPYjiVIS/at43h4SOIhN7FfzCv02qdeAnG/JOiWQbBF5wBDbT5TgJW+nlkMsX5eqKmQmXbvUCEUK9YiqFiE0jY72QG+BLYQwowYFBvkGj0RHEo+APioEj1QxzHuMNONMCSg3LjpOI14HIp2+42SN5YguuejNcqWGg3IsHgOeY880noU9y/O1PGLzaxfuHAqM6F5YB1yiR9Uo9H6Mx6I/iYGIoXg1PXr6d8VxjSm2JTmSKtin/bYnYM+Uryo7pOuwHGZ3JSekrhS4mpIoZvOpNOaO/ZFC1lAA1w19Di2/GfbqBNliXYdcdApVKHR8I7gXICoOVUgVEZrrl3fBJIX8PZg8LLec4khBJAjOpx04igqiFSLaWtfYTOIX8QVHdJ5ZY8ehZ3fYIT5Yc/lxGiN2GElVv6/+VIRLEKTn1cDwifLu+EVNdF/0iPcy9Nh2o9EY7QncMEAupB9xv/4zdHd4XinCRhmG5UmZ9ruYFapO+6eSfo4KOIkpjgC3vehzhWAmlw6yJ8N+AHmhjVtD4Le2Pl4dRHBAIpZ9gRKWaI727x5oOLwm74xCz8eQivkYv8j3+lj0YnxzrPvRZkKaNU9FLyqit118vuxLogvEalEHnhhHwhNEp9pVgh0ZMQ0TAF8xhwQ7/KyxlFkE2L5/Ov8I5Kcnf7ztiMZ2LyLiRfTQloPNAfLdbC4yAgEbcO6A3v++N9/450x7b191zaPfOvvnewdfT9/tPnOywCVzO0AFX/lRTQO31FQIXErjthFj24qTjm9giBypyi10j3WOShA0GXR4xFJMKSZuxOKjRvG2l7fHkc/HoIqApusTkh95EU+lsfZo24+JjjSPVhFVEu6FIedrkpgdwQh3nQJhM17kA8OYrUO7G5IO691kETmB/HbQXmIgb8RXIOMeJ9MY9xhzdcv2zK871uYBGdnTGJIiOvsPz5ydeN/L1nvLe67+4tcndpfpaH53ccOFNFyT9jyCgcOQakCct1TNAnu1NhNR9onvcGj59mXEhLghVYsSTS6e9HAzpNix0bkRxALRgXUHKAOW21kLFFhDYrRnfM3yyt6JIoTcbx/pseE46jbxS+UQU8YCd5R9rompF7E+6GIJVCDI5qo0GNEuxx7ylVOZ5RHG2VawjMVVgjD4UUA++Kb9cgE4ck0j4oFY9403hpMPPUZ+cUd2YfKdhzbnvaSdajSwI+umKOhmM5ladERZhzGZXBA8h5zIVaIxAq1hNBSIiOHx/gLkwYb5iMulUwnlkHETExcG7UlsWxL1mnmXDXNTRc+xfl0uCuhTk6icgL2BYUMTOehkFrhj2C6gh0yM6fSQcujn9xzvJsCBwJyXOOjoBV3ZEc83h5CTeKGdCOTvGJhhzH7ksATIn0UEnHRbWJ549/Lr6pc/tNl74xVXTHV/fFI3ezT5ZHauPTw/O1xFL2C2GW9PgAoBpkBNIyK248MVMnWwMQqEHCEkDdD6LY4Q0p7yNOQpagcx5DUU8UhR0+t7AovY3HhVD/f8VBoYumbY4dBF3FQRk+/JIoohN3GZZoG6aFb5cnF7K6dKVUCPXWXaaeRvLGzG2HdzXK7Yji9+hf4/Vmp2tPx7N8KE17fXjQcMpnztiOh1l5/8+JK/HejVZ7/hvJVniwmO9iq9cd9lV93/1r80BzcdPjx86eMXeRrfAhYNbvTXhQbY8/eEAkWnMdsUCGn5KpCQUa4ipOv3KgJmqcXElTMkSeOlV2pfYNtSox0uX8SuRxYR0kujRQJe/fjZiJMjipeRU4UGynKKCUHEbGfHcbBqcXn3jWKmki9zgiOjPICjksQL/ooY+TtyXZiqnWmOKHep62XACTWxowb8vY9ecusZl//V7q2f++v3vu2rn5AhvZqKle6H+Tdv3Tm6qnGBf6bYNK/mz8nE9Yau9rawYd4BfyS3QOlpnrOu7U/5XHeDpwMNvaA5lj1JO5g4Up5kx2mWTcPBans6wttZOVPuKWMQ2PT3MGFYE6BFe9h22SF3ppshAf3V5brK4XGcAWPIny4nS+TTNL5DAbg1nnMS+rnCsMM4AE/ziOPaZSPXwwFcMTFLtoxUdr71vjcNf+NHn5dHD8z/QXr81rUoWaXXIuCXiuY73rlhxzbvBu8XdBs9c/P6oUwbxW0f25ufm3+ALsM/FCJ/TWB5kfSmPQOH8QQCtddg32D9Rq/jsYwLB18Dt6OMBUZlB798c4EaXM6v5HLWtVmNA1XMRLsuzhUxHEMklBZI5SQ7VE67EabKrUNESMjSRZzvevg6IeA0CIvxci42bsAZ7xUHlq0e6LVT5947+egtp8/L+Xry9Vt3fiHb+uClq3/FP0dR51em35q6uL/jgpO6tB6d/uTaXvHRwjl7xaZyOZXB2rNs+WG62ztjhaVnaLX3xVpMU+UpnvVs0A8injJBD5+5jFOB4EjB5+wiAXP8wQ0i+p5A1BDHE68NIAuxA5zGlYWFvqIZ8jq+k0L9Ld6zIFOEJ4R3+CszXb+/drt3xkGx7J6lz4a7nhMnyGjpaPDQZvc1d2d5/z3N7fq2qy760H//7/F/Bzk+xxvyr2coAAAAAElFTkSuQmCC", Na = /* @__PURE__ */ I("<svg class=art aria-hidden=true viewBox=\"-302 -151 604 302\"fill=none stroke-width=1.15>"), Pa = /* @__PURE__ */ I("<svg><path stroke=var(--brand)></svg>", 2), Fa = /* @__PURE__ */ I("<svg><animate attributeName=d dur=14s repeatCount=indefinite></svg>", 2), Ia = Array.from({ length: 24 }, (e, t) => t / 23), La = 24, Ra = Array.from({ length: 25 }, (e, t) => t * 2 * Math.PI / La);
function za(e, t) {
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
function Ba(e) {
	let t = matchMedia("(prefers-reduced-motion: reduce)"), [n, r] = A(!t.matches);
	Sr(() => {
		let e = () => r(!t.matches);
		return t.addEventListener("change", e), () => t.removeEventListener("change", e);
	});
	var i = Na();
	return B(i, j(M, {
		each: Ia,
		children: (t) => (() => {
			var r = Pa();
			return L(r, "opacity", 1 - t * .82), B(r, (() => {
				var r = F(() => !(!n() || e.paused));
				return () => r() ? (() => {
					var e = Fa();
					return P(() => Ra.map((e) => za(t, e)).join(";"), (t) => {
						L(e, "values", t);
					}), e;
				})() : void 0;
			})()), P(() => za(t, 0), (e) => {
				L(r, "d", e);
			}), r;
		})()
	})), i;
}
// patch.ts
function Va(e) {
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
var Ha = [
	"orchestrator",
	"experiment",
	"verification"
], Ua = {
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
}, Wa = [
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
], Ga = "__inherit__", Ka = 65536, qa = {
	provider: "codex",
	model: null,
	effort: null
}, Ja = {
	experiments: 20,
	seconds: 3600,
	step_seconds: 900,
	explore: 3,
	reflect_after: 4,
	reflections: 2,
	disk_mb: 2048,
	cost_usd: null
}, V = (e) => ({
	provider: e.provider,
	model: e.model ?? null,
	effort: e.effort ?? null
}), Ya = (e) => {
	let t = e.trim();
	return t.length > 0 ? t : null;
}, Xa = (e) => !e || e.provider == null && e.model == null && e.effort == null, Za = (e, t) => {
	t.provider != null && e.provider !== t.provider && (e.provider = t.provider, e.model = null, e.effort = null), t.model != null && (e.model = Ya(t.model)), t.effort != null && (e.effort = Ya(t.effort));
}, Qa = (e) => ({
	provider: e.provider,
	model: e.model,
	effort: e.effort
}), $a = (e, t, n, r, i) => {
	if (Xa(n)) return;
	let a = e.provider;
	Za(e, n);
	for (let e of Ha) {
		let o = t[e];
		if (n.provider != null) Za(o, n), i && (i[e] = {
			scope: r,
			override: !1
		});
		else if (o.provider === a) {
			let t = !1;
			n.model != null && (o.model = Ya(n.model), t = !0), n.effort != null && (o.effort = Ya(n.effort), t = !0), t && i && (i[e] = {
				scope: r,
				override: !1
			});
		}
	}
}, eo = (e, t, n, r) => {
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
}, to = (e, t) => e ? t === "global" ? e.global : t === "project" ? e.project ?? null : e.loop ?? null : null, H = (e) => {
	switch (e) {
		case "built-in": return "Built-in";
		case "global": return "Global";
		case "project": return "Project";
		case "loop": return "Loop";
	}
}, no = (e) => {
	if (!e) return "Default";
	let t = Wa.find((t) => t.id === e);
	return t ? t.name : e;
}, ro = (e) => {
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
}, io = (e, t) => {
	let n = V(qa), r = "built-in", i = {
		orchestrator: V(qa),
		experiment: V(qa),
		verification: V(qa)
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
	}, o = { ...Ja }, s = {
		experiments: "built-in",
		seconds: "built-in",
		step_seconds: "built-in",
		explore: "built-in",
		disk_mb: "built-in",
		cost_usd: "built-in"
	};
	for (let c of ro(e)) {
		if (c.scope === t) {
			let e = V(n), l = r, u = { ...o }, d = { ...s }, f = Qa(c.config);
			return Xa(f) || $a(n, i, f, c.scope, a), {
				scope: t,
				inheritedDefault: e,
				inheritedDefaultScope: l,
				effectiveDefaultInScope: V(n),
				inheritedRoles: {
					orchestrator: V(i.orchestrator),
					experiment: V(i.experiment),
					verification: V(i.verification)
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
		let e = Qa(c.config);
		Xa(e) || (r = c.scope, $a(n, i, e, c.scope, a));
		for (let e of Ha) {
			let t = c.config.roles?.[e];
			t && !Xa(t) && (Za(i[e], t), a[e] = {
				scope: c.scope,
				override: !0
			});
		}
		eo(o, c.config.budget, c.scope, s);
	}
	return {
		scope: t,
		inheritedDefault: V(n),
		inheritedDefaultScope: r,
		effectiveDefaultInScope: V(n),
		inheritedRoles: {
			orchestrator: V(i.orchestrator),
			experiment: V(i.experiment),
			verification: V(i.verification)
		},
		inheritedRoleSources: {
			orchestrator: a.orchestrator.scope,
			experiment: a.experiment.scope,
			verification: a.verification.scope
		},
		inheritedBudget: o,
		inheritedBudgetSources: s
	};
}, ao = (e) => {
	let t = V(qa), n = {
		orchestrator: V(qa),
		experiment: V(qa),
		verification: V(qa)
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
	for (let i of ro(e)) {
		let e = Qa(i.config);
		Xa(e) || $a(t, n, e, i.scope, r);
		for (let e of Ha) {
			let t = i.config.roles?.[e];
			t && !Xa(t) && (Za(n[e], t), r[e] = {
				scope: i.scope,
				override: !0
			});
		}
	}
	return {
		orchestrator: {
			agent: V(e.effective.agents.orchestrator),
			scope: r.orchestrator.scope,
			fromRoleOverride: r.orchestrator.override
		},
		experiment: {
			agent: V(e.effective.agents.experiment),
			scope: r.experiment.scope,
			fromRoleOverride: r.experiment.override
		},
		verification: {
			agent: V(e.effective.agents.verification),
			scope: r.verification.scope,
			fromRoleOverride: r.verification.override
		}
	};
}, oo = (e, t) => t?.provider ?? e.provider, so = (e, t) => t?.provider && t.provider !== e.provider ? null : e.model ?? null, co = (e, t) => t?.provider && t.provider !== e.provider ? null : e.effort ?? null, lo = (e) => {
	if (!e) return null;
	let t = {};
	return e.provider != null && (t.provider = e.provider), e.model != null && (t.model = e.model.trim()), e.effort != null && (t.effort = e.effort.trim()), Xa(t) ? null : t;
}, uo = (e) => {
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
}, fo = (e) => {
	let t = {};
	if (!e) return t;
	e.provider != null && (t.provider = e.provider), e.model != null && (t.model = e.model.trim()), e.effort != null && (t.effort = e.effort.trim());
	let n = {};
	for (let t of Ha) {
		let r = lo(e.roles?.[t]);
		r && (n[t] = r);
	}
	Object.keys(n).length > 0 && (t.roles = n);
	let r = uo(e.budget);
	return r && (t.budget = r), t;
}, po = (e, t) => !Xa(e?.roles?.[t]), mo = (e) => e?.provider != null || e?.model != null || e?.effort != null, ho = (e, t) => {
	let n = fo(e), r = t.provider !== void 0 && t.provider !== (n.provider ?? null);
	return t.provider !== void 0 && (t.provider === null ? delete n.provider : n.provider = t.provider, r && (t.model === void 0 && delete n.model, t.effort === void 0 && delete n.effort)), t.model !== void 0 && (t.model === null ? delete n.model : n.model = t.model.trim()), t.effort !== void 0 && (t.effort === null ? delete n.effort : n.effort = t.effort.trim()), fo(n);
}, go = (e) => ho(e, {
	provider: null,
	model: null,
	effort: null
}), _o = (e, t, n) => {
	let r = fo(e), i = { ...r.roles?.[t] }, a = n.provider !== void 0 && n.provider !== (i.provider ?? null);
	n.provider !== void 0 && (n.provider === null ? delete i.provider : i.provider = n.provider, a && (n.model === void 0 && delete i.model, n.effort === void 0 && delete i.effort)), n.model !== void 0 && (n.model === null ? delete i.model : i.model = n.model.trim()), n.effort !== void 0 && (n.effort === null ? delete i.effort : i.effort = n.effort.trim());
	let o = { ...r.roles }, s = lo(i);
	return s ? o[t] = s : delete o[t], r.roles = o, fo(r);
}, vo = (e, t) => {
	let n = fo(e);
	return n.roles && delete n.roles[t], fo(n);
}, yo = (e, t, n) => {
	let r = fo(e), i = { ...r.budget };
	return n === null ? delete i[t] : i[t] = n, r.budget = i, fo(r);
}, bo = (e) => {
	let t = fo(e);
	return delete t.budget, fo(t);
}, xo = (e, t) => e.provider === t.provider && (e.model ?? "") === (t.model ?? "") && (e.effort ?? "") === (t.effort ?? ""), So = (e) => ({
	orchestrator: e.agents.orchestrator ?? e.agents.experiment,
	experiment: e.agents.experiment,
	verification: e.agents.verification ?? e.agents.experiment
}), Co = (e) => !xo(e.orchestrator, e.experiment) || !xo(e.verification, e.experiment), wo = (e) => {
	let t = ["init"];
	if (e.mode === "desktop") {
		if (e.overrideAgent?.provider) {
			t.push("--provider", e.overrideAgent.provider);
			let n = e.overrideAgent.model.trim();
			n && t.push("--model", n);
		}
	} else {
		t.push("--provider", e.browserProvider ?? "", "--experiments", String(e.browserExperiments ?? Ja.experiments));
		let n = (e.browserModel ?? "").trim();
		n && t.push("--model", n);
	}
	return t.push("--", e.objective.trim()), t;
}, To = () => {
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
}, Eo = /* @__PURE__ */ I("<aside class=repositories id=repositories aria-label=Repositories><div>Repositories<button title=\"Open repository\"aria-label=\"Add repository\">"), Do = /* @__PURE__ */ I("<button><b><!><!></b><span>"), Oo = /* @__PURE__ */ I("<small><i></i> · <!><!>"), ko = /* @__PURE__ */ I("<em>"), Ao = /* @__PURE__ */ I("<svg width=16 height=16 viewBox=\"0 0 24 24\"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round aria-hidden=true>"), jo = /* @__PURE__ */ I("<ul class=setting-options role=listbox>"), Mo = /* @__PURE__ */ I("<li role=option><span></span><!><!>"), No = /* @__PURE__ */ I("<img alt width=16 height=16>"), Po = /* @__PURE__ */ I("<small>"), Fo = /* @__PURE__ */ I("<button type=button class=setting-dropdown role=combobox><span>"), Io = /* @__PURE__ */ I("<div class=\"setting provider-setting\"><img width=21 height=21 alt><div></div><input type=checkbox role=switch>"), Lo = /* @__PURE__ */ I("<div class=scope-bar><div class=scope-tabs role=tablist aria-label=\"Configuration scope\"><button type=button role=tab>Global</button><button type=button role=tab>Project</button></div><div class=scope-meta><!><!>"), Ro = /* @__PURE__ */ I("<span>"), zo = /* @__PURE__ */ I("<button type=button role=tab>Loop"), Bo = /* @__PURE__ */ I("<code>"), Vo = /* @__PURE__ */ I("<small>Saving…"), Ho = /* @__PURE__ */ I("<small class=scope-saved>"), Uo = /* @__PURE__ */ I("<small>Inheriting"), Wo = /* @__PURE__ */ I("<div class=custom-model-row><input type=text placeholder=\"Model ID (e.g. opus or provider/model)\"><button type=button class=inline-action>Set</button><button type=button class=inline-action>Cancel"), Go = /* @__PURE__ */ I("<div class=\"setting budget-setting\"><div class=setting-label><span></span><small></small></div><div class=budget-controls><input type=number>"), Ko = /* @__PURE__ */ I("<button type=button class=reset-button>Reset"), qo = /* @__PURE__ */ I("<p>External defaults written outside the repository. Project settings override Global settings; new plans inherit these unless overridden."), Jo = /* @__PURE__ */ I("<div class=settings-alert role=alert><span></span><button type=button class=inline-action>Retry"), Yo = /* @__PURE__ */ I("<div class=setting-group-head><h2>Default agent</h2><button type=button class=reset-button>Reset default"), Xo = /* @__PURE__ */ I("<div class=setting><div class=setting-label><span>Default provider</span><small>"), Zo = /* @__PURE__ */ I("<div class=setting><div class=setting-label><span>Default model</span><small>"), Qo = /* @__PURE__ */ I("<div class=setting><div class=setting-label><span>Default effort</span><small>"), $o = /* @__PURE__ */ I("<div class=setting-group-head><h2>Budget</h2><button type=button class=reset-button>Reset budget"), es = /* @__PURE__ */ I("<details class=budget-more><summary>More budget limits</summary><!><!>"), ts = /* @__PURE__ */ I("<p class=settings-loading>"), ns = /* @__PURE__ */ I("<div class=role-card><div class=role-card-head><div><h3></h3><small></small></div><div class=role-card-actions><span></span><button type=button class=reset-button>Reset</button></div></div><div class=role-fields><div class=role-field><label>Provider</label></div><div class=role-field><label>Model</label></div><div class=role-field><label>Effort"), rs = /* @__PURE__ */ I("<p>Route each loop phase to a specific provider, model and reasoning effort. Unset fields inherit from the scope default and parent layers."), is = /* @__PURE__ */ I("<div class=effective-roles-bar aria-label=\"Effective role routing\">"), as = /* @__PURE__ */ I("<div class=role-list>"), os = /* @__PURE__ */ I("<div class=effective-role-cell><div class=effective-role-title><span></span><small><!><!></small></div><div class=effective-role-value><b>"), ss = /* @__PURE__ */ I("<img alt width=14 height=14>"), cs = /* @__PURE__ */ I("<p>External agent instructions stored outside the repository. Layered Global → Project → Loop; cannot override Looper safety, protected paths or benchmark rules."), ls = /* @__PURE__ */ I("<div class=instructions-editor><textarea rows=10></textarea><div class=instructions-footer><small> / <!> bytes</small><div class=instructions-actions><!><button type=button class=primary>"), us = /* @__PURE__ */ I("<details class=instructions-preview><summary>Effective merged instructions</summary><pre>"), ds = /* @__PURE__ */ I("<button type=button>Clear"), fs = /* @__PURE__ */ I("<button type=button>Discard"), ps = /* @__PURE__ */ I("<section class=settings aria-label=Settings><aside><button class=back>Back to Looper</button><div role=navigation aria-label=\"Settings sections\"></div></aside><div class=preferences><h1></h1><!><!><!><!><!><!>"), ms = /* @__PURE__ */ I("<button><!><!>"), hs = /* @__PURE__ */ I("<p>Defaults for new objectives on this device."), gs = /* @__PURE__ */ I("<div class=setting>Default provider"), _s = /* @__PURE__ */ I("<label class=setting>Iterations<input aria-label=\"Default iterations\"type=number min=1 required>"), vs = /* @__PURE__ */ I("<p>"), ys = /* @__PURE__ */ I("<p>Customize the start screen and detail views."), bs = /* @__PURE__ */ I("<label class=setting>Animate logo<input type=checkbox role=switch>"), xs = /* @__PURE__ */ I("<label class=setting>Wrap long lines in previews<input type=checkbox role=switch>"), Ss = /* @__PURE__ */ I("<p role=alert>Storage unavailable. Changes apply only to this session."), Cs = /* @__PURE__ */ I("<div class=provider><input type=hidden name=provider><input type=hidden name=model><button id=model-trigger type=button class=trigger aria-haspopup=dialog aria-controls=model-menu><img alt width=17 height=17><span></span></button><div id=model-menu role=dialog aria-label=\"Select model\"><div class=sources role=group aria-label=Providers></div><div><div class=search><input id=model-search role=combobox aria-label=\"Search models\"placeholder=\"Search models…\"autocomplete=off aria-controls=model-list></div><ul role=listbox id=model-list aria-label=Models><!><!>"), ws = /* @__PURE__ */ I("<button type=button class=override-chip aria-label=\"Reset one-run model override\"title=\"One-run override active. Click to use configured roles.\">1-run ×"), Ts = /* @__PURE__ */ I("<button type=button><img width=21 height=21 alt>"), Es = /* @__PURE__ */ I("<li role=option><img width=17 height=17 alt><span>"), Ds = /* @__PURE__ */ I("<li class=hint>"), Os = /* @__PURE__ */ I("<div class=override-bar><span>"), ks = /* @__PURE__ */ I("<button type=button>Use config"), As = /* @__PURE__ */ I("<article class=\"run-view drafting\"aria-label=\"Plan preparation\"><section class=heading><div><div class=run-state><i class=running></i><b role=status>Drafting plan</b><span role=timer>:<!></span></div><h1></h1></div></section><div class=draft-progress role=progressbar aria-label=\"Drafting evaluation plan\">"), js = /* @__PURE__ */ I("<form class=setup><h1>What are we looping?</h1><div class=composer><textarea name=objective aria-label=Objective required rows=3 placeholder=\"What should change, and what must stay the same?\"></textarea><div class=tools><button class=primary title=\"Draft plan (Cmd or Ctrl + Enter)\"><!><!></button></div></div><div class=starters>"), Ms = /* @__PURE__ */ I("<small> + Enter to draft"), Ns = /* @__PURE__ */ I("<button type=button><!><!>"), Ps = /* @__PURE__ */ I("<div class=plot>"), Fs = /* @__PURE__ */ I("<div class=curve><svg viewBox=\"0 0 100 100\"preserveAspectRatio=none aria-hidden=true><path d=\"M0 10H100 M0 50H100 M0 90H100\"stroke=var(--line) vector-effect=non-scaling-stroke></path><path fill=none stroke=var(--accent) stroke-width=2 vector-effect=non-scaling-stroke stroke-linejoin=round></path></svg><svg role=img aria-label=\"Best verified result with individual measurements\"></svg><div class=axis><small>"), Is = /* @__PURE__ */ I("<div class=ticks><small>Baseline</small><!><!>"), Ls = /* @__PURE__ */ I("<svg><circle stroke-width=1.5><title> · <!></svg>", 2), Rs = /* @__PURE__ */ I("<div class=crosshair><small> · <!> <!><!>"), zs = /* @__PURE__ */ I("<small class=trial-key>Not kept"), Bs = /* @__PURE__ */ I("<small>Iteration "), Vs = /* @__PURE__ */ I("<div><!><!>"), Hs = /* @__PURE__ */ I("<div class=eval-block><ul class=check-list>"), Us = /* @__PURE__ */ I("<div class=eval-subhead>Checks · "), Ws = /* @__PURE__ */ I("<li><div class=check-row><i aria-hidden=true></i><code></code><span class=check-status>"), Gs = /* @__PURE__ */ I("<pre class=check-output>"), Ks = /* @__PURE__ */ I("<small class=check-excerpt>"), qs = /* @__PURE__ */ I("<div class=eval-block><p class=qualitative-summary></p><!><!>"), Js = /* @__PURE__ */ I("<div class=eval-subhead>Rubric · <!><!>"), Ys = /* @__PURE__ */ I("<ul class=criteria-list>"), Xs = /* @__PURE__ */ I("<li><div class=criterion-head><i aria-hidden=true></i><b></b><span></span></div><small class=criterion-evidence>"), Zs = /* @__PURE__ */ I("<ul class=evidence-list>"), Qs = /* @__PURE__ */ I("<li>"), $s = /* @__PURE__ */ I("<article class=run-view><section class=heading><div><div class=run-state><i></i><b></b><!><!><span></span></div><h1></h1></div><button><!><!></button></section><section class=telemetry></section><nav><button title=\"Archive objective\"aria-label=Archive></button></nav><div class=iteration-head><h2>Iterations</h2><small> / <!></small></div><!><!>"), ec = /* @__PURE__ */ I("<img>"), tc = /* @__PURE__ */ I("<i>"), nc = /* @__PURE__ */ I("<div class=stats><div><small class=metric-label>Best result</small><div class=score><strong></strong><span></span></div></div><div class=benchmark><small>Baseline</small><b> <!></b></div><!><!>"), rc = /* @__PURE__ */ I("<div class=stats><div><small class=metric-label></small><div><strong></strong></div></div><div class=benchmark><small>Baseline</small><b></b></div><div class=benchmark><small>Target</small><b>"), ic = /* @__PURE__ */ I("<div class=evaluation-panel>"), ac = /* @__PURE__ */ I("<div class=gain title=\"Improvement over baseline\"><!><!>"), oc = /* @__PURE__ */ I("<div class=benchmark><small>Target</small><b> <!>"), sc = /* @__PURE__ */ I("<div class=benchmark><small>Checks</small><b>"), cc = /* @__PURE__ */ I("<div class=benchmark><small>Rubric</small><b>"), lc = /* @__PURE__ */ I("<div class=gain>"), uc = /* @__PURE__ */ I("<div class=benchmark><small></small><b>"), dc = /* @__PURE__ */ I("<section class=evaluation-strip aria-label=\"Rubric assessment\">"), fc = /* @__PURE__ */ I("<div class=\"row active-work\"><span></span><b></b><span></span><em aria-hidden=true>—"), pc = /* @__PURE__ */ I("<p>No completed iterations yet."), mc = /* @__PURE__ */ I("<button class=row><span>#</span><b></b><span></span><em>"), hc = /* @__PURE__ */ I("<section class=review><h3></h3><dl><dt>Roles</dt><dd><ul class=review-roles aria-label=\"Effective roles\"></ul></dd><dt>Goal</dt><dd></dd><dt>Budget</dt><dd> · <!><!></dd><!><!><dt>Checks</dt><dd></dd><dt>Protected</dt><dd></dd></dl><details><summary>Full plan</summary><pre>"), gc = /* @__PURE__ */ I("<li><span class=review-role-name></span><span class=review-role-agent><!><!>"), _c = /* @__PURE__ */ I("<img alt width=13 height=13>"), vc = /* @__PURE__ */ I("<dt>Sampling"), yc = /* @__PURE__ */ I("<dd> · <!>"), bc = /* @__PURE__ */ I("<dt>Setup"), xc = /* @__PURE__ */ I("<dd><code>"), Sc = /* @__PURE__ */ I("<dt>Metric"), Cc = /* @__PURE__ */ I("<dt>Rubric"), wc = /* @__PURE__ */ I("<dd><ol class=rubric-list>"), Tc = /* @__PURE__ */ I("<dt>Instructions"), Ec = /* @__PURE__ */ I("<dd class=rubric-instructions>"), Dc = /* @__PURE__ */ I("<section class=\"review experiment-detail\"><h3></h3><div class=experiment-meta><span></span><!><!></div><!><!><!><!>"), Oc = /* @__PURE__ */ I("<b>"), kc = /* @__PURE__ */ I("<small>samples "), Ac = /* @__PURE__ */ I("<p class=experiment-reason>"), jc = /* @__PURE__ */ I("<div class=experiment-evaluation>"), Mc = /* @__PURE__ */ I("<dl><!><!>"), Nc = /* @__PURE__ */ I("<dt>Rationale"), Pc = /* @__PURE__ */ I("<dd>"), Fc = /* @__PURE__ */ I("<dt>Expected"), Ic = /* @__PURE__ */ I("<div class=eval-subhead>Report"), Lc = /* @__PURE__ */ I("<pre>"), Rc = /* @__PURE__ */ I("<div class=changes><header><button aria-label=Close title=\"Back to run\"></button><div><h2></h2></div></header><!><!><div class=change-body><section><div class=patch-head><b></b><span class=added>+</span><span class=removed>−</span><button>Raw</button></div><div class=patch-scroll>"), zc = /* @__PURE__ */ I("<small class=evidence>"), Bc = /* @__PURE__ */ I("<small>A newer result is available."), Vc = /* @__PURE__ */ I("<b class=added>Applied to working tree"), Hc = /* @__PURE__ */ I("<button>Reload diff"), Uc = /* @__PURE__ */ I("<button class=primary>Apply changes"), Wc = /* @__PURE__ */ I("<button>Cancel"), Gc = /* @__PURE__ */ I("<div class=confirm-patch role=group aria-label=\"Confirm patch\"><p>Apply <!> to <b></b>?<!></p><button class=primary>"), Kc = /* @__PURE__ */ I("<p role=alert>"), qc = /* @__PURE__ */ I("<details class=change-evidence><summary>Verification evidence</summary><div class=change-evidence-body>"), Jc = /* @__PURE__ */ I("<aside><div><b> changed</b><span class=added>+</span><span class=removed>−</span></div><small> of <!> viewed"), Yc = /* @__PURE__ */ I("<button><span>"), Xc = /* @__PURE__ */ I("<label><input type=checkbox>Viewed"), Zc = /* @__PURE__ */ I("<div class=patch-code>"), Qc = /* @__PURE__ */ I("<div><i></i><i></i><code>"), $c = /* @__PURE__ */ I("<dialog> "), el = /* @__PURE__ */ I("<header><h2></h2><button>Close"), tl = /* @__PURE__ */ I("<footer>"), nl = /* @__PURE__ */ I("<button>Revise"), rl = /* @__PURE__ */ I("<button class=primary>"), il = /* @__PURE__ */ I("<header class=mast><b>Looper</b><div class=mast-actions data-tauri-drag-region=false><button class=settings-button aria-label=Settings title=Settings aria-keyshortcuts=\"Meta+, Control+,\">"), al = /* @__PURE__ */ I("<div><div class=content><!><!>"), ol = /* @__PURE__ */ I("<button class=settings-button title=\"Toggle repositories\"aria-label=\"Toggle repositories\"aria-controls=repositories>"), sl = /* @__PURE__ */ I("<div class=\"context project\"><!><!>"), cl = /* @__PURE__ */ I("<div class=context><span></span><div>"), ll = /* @__PURE__ */ I("<section class=\"setup welcome\"><h1>Choose a repository</h1><button type=button class=primary>Open repository<kbd>"), ul = /* @__PURE__ */ I("<p>Connecting…"), U = (e) => e ? "true" : "false", dl = {
	init: "Draft plan",
	run: "Start run",
	stop: "Stop",
	resume: "Resume",
	diff: "Review changes",
	plan: "Review plan"
}, fl = $i, [W, pl] = A(), [G, ml] = A(""), [hl, gl] = A(""), [_l, vl] = A(""), [K, yl] = A(), q = () => W().run, J = () => W().plan, bl = k(() => W()?.records.toReversed() ?? []), Y = window.__TAURI__?.core.invoke, [xl, Sl] = A(!1), [Cl, wl] = A([]), Tl = () => Q().sidebar ?? Cl().length > 1, El = { version: 0 }, Dl = k(() => Cl().toSorted((e, t) => e.path.localeCompare(t.path))), Ol = (e) => e.split("/").at(-1), kl = () => Cl().find((e) => e.selected)?.path ?? null, Al = To(), [jl, Ml] = A(null), [Nl, Pl] = A(!1), [Fl, Il] = A(!1), [Ll, Rl] = A(""), [zl, Bl] = A(""), [X, Vl] = A("global"), [Hl, Ul] = A(null);
async function Wl(e) {
	if (!Y) return;
	let t = e === void 0 ? kl() : e;
	Al.syncRepo(t) && (Ml(null), Bl(""));
	let n = Al.capture();
	Pl(!0), Rl("");
	try {
		let e = await Y("load_settings", { repo: n.repo });
		if (!Al.isCurrent(n)) return;
		Ml(e), X() === "project" && !e.project ? Vl("global") : X() === "loop" && !e.loop && Vl(e.project ? "project" : "global");
	} catch (e) {
		if (!Al.isCurrent(n)) return;
		Rl(e instanceof Error ? e.message : String(e));
	} finally {
		Al.isCurrent(n) && Pl(!1);
	}
}
async function Gl(e, t) {
	if (!Y || !jl()) return !1;
	let n = Al.capture();
	if (e !== "global" && !n.repo) return Rl("Select a repository before changing project settings."), !1;
	Il(!0), Rl(""), Bl("");
	try {
		if (!Al.canWrite(n)) return !1;
		let r = await Y("update_settings", {
			repo: n.repo,
			update: {
				scope: e,
				...t
			}
		});
		return Al.isCurrent(n) ? (Ml(r), Bl("Saved"), !0) : !1;
	} catch (e) {
		return Al.isCurrent(n) && Rl(e instanceof Error ? e.message : String(e)), !1;
	} finally {
		Al.isCurrent(n) && Il(!1);
	}
}
function Kl() {
	var e = Eo(), t = e.firstChild.firstChild.nextSibling;
	return t._$$click = () => ql(), B(t, j(Z, { name: "plus" })), B(e, j(M, {
		get each() {
			return Dl();
		},
		keyed: (e) => e.path,
		children: (e) => (() => {
			var t = Do(), n = t.firstChild, r = n.firstChild, i = r.nextSibling, a = n.nextSibling;
			return t._$$click = () => {
				e().selected || ql(e().path);
			}, B(n, j(Z, { name: "folder" }), r), B(n, () => Ol(e().path), i), B(a, () => e().objective || "No objective"), B(t, (() => {
				var t = F(() => !!e().objective);
				return () => t() ? (() => {
					var t = Oo(), n = t.firstChild, r = n.nextSibling, i = r.nextSibling, a = i.nextSibling;
					return B(t, () => e().status || "Draft", r), B(t, () => e().elapsed, i), B(t, (() => {
						var t = F(() => !!(e().gain && e().gain !== "—"));
						return () => t() ? (() => {
							var t = ko();
							return B(t, () => e().gain), t;
						})() : void 0;
					})(), a), P(() => z(e().status), (e, t) => {
						R(n, e, t);
					}), t;
				})() : void 0;
			})(), null), P(() => ({
				e: e().path,
				t: U(e().selected),
				a: xl() || !!G()
			}), ({ e, t: n, a: r }, i) => {
				e !== i?.e && L(t, "title", e), n !== i?.t && L(t, "aria-current", n), r !== i?.a && L(t, "disabled", r);
			}), t;
		})()
	}), null), P(() => ({
		e: !Tl(),
		t: xl() || !!G()
	}), ({ e: n, t: r }, i) => {
		n !== i?.e && L(e, "inert", n), r !== i?.t && L(t, "disabled", r);
	}), e;
}
async function ql(e) {
	if (!(!Y || xl() || G() || K() || Fl())) {
		Sl(!0), gl("");
		try {
			if (e ? await Y("select_repository", { path: e }).then(() => !0) : await Y("choose_repository")) {
				El.version += 1, Al.invalidate(), Ml(null), Rl(""), Bl(""), Ul(null), document.querySelector(".content")?.scrollTo(0, 0);
				let e = document.querySelector(".composer textarea"), t = Cl().find((e) => e.selected);
				e && t && rd.set(t.path, e.value), pl(null), await Yl();
			}
		} catch (e) {
			gl(String(e));
		} finally {
			Sl(!1);
		}
	}
}
async function Jl(e) {
	if (Y) try {
		return await Y("dashboard", { args: e ?? null });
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
async function Yl() {
	let e = ++El.version;
	try {
		let t = await Jl();
		if (e !== El.version) return;
		let n = null;
		if (Y && t) {
			let t = await Y("repositories");
			if (e !== El.version) return;
			wl(t), n = t.find((e) => e.selected)?.path ?? null;
		}
		let r = !!W()?.plan;
		if (pl(t), vl(""), Y) {
			let e = Al.syncRepo(n), i = r !== !!t?.plan;
			(e || i || !jl() && !Nl() && !Ll()) && Wl(n);
		}
	} catch (t) {
		if (e !== El.version) return;
		vl("Dashboard disconnected · " + (t instanceof Error ? t.message : String(t)));
	}
}
var Xl = { trigger: null };
function Zl() {
	let { trigger: e } = Xl;
	document.querySelector("dialog")?.close(), gl(""), yl(), requestAnimationFrame(() => {
		e instanceof HTMLElement && e.isConnected && !K() && e.focus({ preventScroll: !0 });
	});
}
async function Ql(e, ...t) {
	if (!(xl() || G())) {
		K() || (Xl.trigger = document.activeElement), ml(e), gl("");
		try {
			let n = await Jl(t), r = typeof n == "string" ? {} : n, [i] = t;
			if (i === "apply") yl((e) => e && {
				...e,
				applied: !0
			});
			else if (i === "experiment" && r.result) {
				let { result: t, idea: n, report: i } = r;
				yl({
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
				"revise"
			].includes(i) ? (i === "init" && Ul(null), yl({
				title: "Evaluation plan",
				plan: r.plan,
				digest: r.digest
			})) : [
				"run",
				"resume",
				"stop",
				"archive",
				"approve"
			].includes(i) ? yl() : yl({
				title: e,
				text: i === "diff" ? r.patch || "No changes" : typeof n == "string" ? n || "No changes" : JSON.stringify(r, null, 2),
				apply: i === "diff" && r.patch && r.revision
			});
		} catch (e) {
			gl(e instanceof Error ? e.message : String(e));
		} finally {
			await Yl(), ml("");
		}
	}
}
var $l = {
	timer: Xi,
	blocks: Ni,
	memory: Vi,
	plan: Bi,
	journal: Pi,
	note: Ui,
	diff: zi,
	archive: Ai,
	fall: Zi,
	rise: Qi,
	file: Li,
	sidebar: Wi,
	plus: Ki,
	settings: Ji,
	back: ji,
	plug: Gi,
	monitor: Hi,
	search: qi,
	folder: Ri,
	check: Fi,
	down: Ii,
	forward: Mi,
	tune: Yi
};
function Z(e) {
	var t = Ao();
	return P(() => $l[e.name].replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, ""), (e) => {
		t.innerHTML = e;
	}), t;
}
function eu(e, t = "#efefef") {
	return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${t}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="${e}"/></svg>`);
}
var tu = eu("M5 4v16M19 4L5 15M10 11l9 9"), nu = eu("M5 5h14L5 19h14M4 12h16"), ru = eu("M3 6q9 0 9 9q0-9 9-9M3 12l9 8 9-8", "#5596ff"), iu = eu("M12 12C3-5-3 26 9 16L15 8C27-2 21 29 12 12Z", "#448aff"), au = [
	{
		id: "codex",
		name: "Codex",
		image: Aa
	},
	{
		id: "claude",
		name: "Claude",
		image: wa
	},
	{
		id: "grok",
		name: "Grok Build",
		image: Ta
	},
	{
		id: "antigravity",
		name: "Antigravity",
		image: Ca
	},
	{
		id: "t3",
		name: "T3 Code",
		image: Ma
	},
	{
		id: "opencode",
		name: "OpenCode",
		image: ja
	}
], ou = "looper.preferences.v1", su = {
	provider: "codex",
	iterations: 20,
	disabled: [],
	models: {},
	animate: !0,
	wrap: !0
};
function cu() {
	try {
		let e = JSON.parse(localStorage.getItem(ou) ?? "null"), t = au.filter(({ id: t }) => Array.isArray(e?.disabled) && e.disabled.includes(t)).map(({ id: e }) => e), n = au.filter(({ id: e }) => !t.includes(e));
		return !e || !n.length ? su : {
			provider: n.find(({ id: t }) => t === e.provider)?.id ?? n.at(0).id,
			disabled: t,
			iterations: Number.isSafeInteger(e.iterations) && e.iterations > 0 ? e.iterations : su.iterations,
			models: Object.fromEntries(au.filter(({ id: t }) => typeof e.models?.[t] == "string").map(({ id: t }) => [t, e.models[t]])),
			animate: e.animate !== !1,
			wrap: e.wrap !== !1,
			sidebar: typeof e.sidebar == "boolean" ? e.sidebar : void 0
		};
	} catch {
		return su;
	}
}
var [Q, lu] = A(cu()), [uu, du] = A(!1), [$, fu] = A(""), pu = k(() => au.filter(({ id: e }) => !Q().disabled.includes(e)));
function mu(e) {
	let t = {
		...Q(),
		...e
	};
	lu(t);
	try {
		localStorage.setItem(ou, JSON.stringify(t)), du(!1);
	} catch {
		du(!0);
	}
}
function hu(e, t) {
	let n = t ? Q().disabled.filter((t) => t !== e.id) : [...Q().disabled, e.id], r = au.find(({ id: e }) => !n.includes(e));
	r && (mu({
		disabled: n,
		provider: n.includes(Q().provider) ? r.id : Q().provider
	}), t && $u(e));
}
var gu = [
	["General", "tune"],
	["Providers", "plug"],
	["Appearance", "monitor"]
], _u = [
	["General", "tune"],
	["Roles", "blocks"],
	["Instructions", "note"],
	["Providers", "plug"],
	["Appearance", "monitor"]
], vu = () => Y ? _u : gu;
function yu(e = "General") {
	e !== "Instructions" && X() === "loop" && Vl("project"), fu(e), Y && (Bl(""), Wl(kl()));
}
var bu = (e) => au.find((t) => t.id === e), xu = (e) => bu(e)?.name ?? e, Su = (e) => {
	let t = [xu(e.provider), Gu(e)];
	return e.effort && t.push(no(e.effort)), t.join(" · ");
}, Cu = (e) => {
	if (!e) return "";
	let t = e.split("/").filter(Boolean);
	return t.length <= 3 ? e : "…/" + t.slice(-3).join("/");
};
function wu(e) {
	Sr(() => {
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
	var t = jo();
	return B(t, j(M, {
		get each() {
			return e.items;
		},
		children: (t, n) => (() => {
			var r = Mo(), i = r.firstChild, a = i.nextSibling, o = a.nextSibling;
			return r._$$click = () => e.pick(t), r._$$mousemove = () => e.highlight(n()), r._$$mousedown = (e) => e.preventDefault(), B(r, (() => {
				var e = F(() => !!t.image);
				return () => e() ? (() => {
					var e = No();
					return P(() => t.image, (t) => {
						L(e, "src", t);
					}), e;
				})() : void 0;
			})(), i), B(i, () => t.name), B(r, (() => {
				var e = F(() => !!t.description);
				return () => e() ? (() => {
					var e = Po();
					return B(e, () => t.description), e;
				})() : void 0;
			})(), a), B(r, (() => {
				var n = F(() => t.id === e.value);
				return () => n() ? j(Z, { name: "check" }) : void 0;
			})(), o), P(() => ({
				e: e.id + "-" + n(),
				t: U(t.id === e.value),
				a: z(n() === e.active ? "active" : ""),
				o: t.id || t.name
			}), ({ e, t, a: n, o: i }, a) => {
				e !== a?.e && L(r, "id", e), t !== a?.t && L(r, "aria-selected", t), R(r, n, a?.a), i !== a?.o && L(r, "title", i);
			}), r;
		})()
	})), P(() => ({
		e: e.id,
		t: e.label
	}), ({ e, t: n }, r) => {
		e !== r?.e && L(t, "id", e), n !== r?.t && L(t, "aria-label", n);
	}), t;
}
function Tu(e) {
	let [t, n] = A(-1), r = () => t() >= 0, i = () => e.items.findIndex((t) => t.id === e.value), a = () => n(-1), o = (t) => {
		a(), t && e.onPick(t.id);
	}, s = (r) => {
		n(Math.max(0, r)), Sr(() => document.getElementById(e.id + "-" + t())?.scrollIntoView({ block: "nearest" }));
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
		var n = Fo(), o = n.firstChild;
		return n._$$keydown = l, n._$$click = (t) => {
			t.currentTarget.focus({ preventScroll: !0 }), r() ? a() : (e.onOpen?.(), s(i()));
		}, B(o, () => e.displayValue ?? e.items.at(i())?.name), B(n, j(Z, { name: "down" }), null), P(() => ({
			e: e.label,
			t: e.disabled,
			a: U(r()),
			o: r() ? e.id : void 0,
			i: r() ? e.id + "-" + t() : void 0
		}), ({ e, t, a: r, o: i, i: a }, o) => {
			e !== o?.e && L(n, "aria-label", e), t !== o?.t && L(n, "disabled", t), r !== o?.a && L(n, "aria-expanded", r), i !== o?.o && L(n, "aria-controls", i), a !== o?.i && L(n, "aria-activedescendant", a);
		}), n;
	})(), F(() => F(() => !!r())() ? j(wu, {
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
function Eu(e) {
	let t = e.provider, n = () => !Q().disabled.includes(t.id), r = () => Q().models[t.id] ?? "", i = k(() => {
		let e = Ru()[t.id] ?? [], n = [{
			id: "",
			name: "Default"
		}];
		return r() && !e.some((e) => e.id === r()) && n.push({
			id: r(),
			name: Hu(t.id, r())
		}), n.concat(e.map(({ id: e, name: n }) => ({
			id: e,
			name: Hu(t.id, e, n)
		})));
	});
	var a = Io(), o = a.firstChild, s = o.nextSibling, c = s.nextSibling;
	return B(s, () => t.name), B(a, j(Tu, {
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
			return Gu({
				provider: t.id,
				model: r()
			});
		},
		onPick: (e) => mu({ models: {
			...Q().models,
			[t.id]: e
		} })
	}), c), c.addEventListener("change", (e) => hu(t, e.currentTarget.checked)), P(() => ({
		e: t.image,
		t: "Enable " + t.name,
		a: n(),
		o: n() && pu().length === 1,
		i: Br()
	}), ({ e, t, a: n, o: r, i }, a) => {
		e !== a?.e && L(o, "src", e), t !== a?.t && L(c, "aria-label", t), n === a?.a && i || (c.checked = n), r !== a?.o && L(c, "disabled", r);
	}), a;
}
function Du(e) {
	let t = () => jl(), n = () => to(t(), X()), r = () => W()?.project ?? (kl() ? Ol(kl()) : null), i = () => {
		let t = n();
		return t ? e.kind === "config" ? t.config_path : t.instructions_path : "";
	}, a = () => {
		let t = n();
		return t ? e.kind === "config" ? t.config_exists : t.instructions_exists : !1;
	};
	var o = Lo(), s = o.firstChild, c = s.firstChild, l = c.nextSibling, u = s.nextSibling, d = u.firstChild, f = d.nextSibling;
	return c._$$click = () => {
		Vl("global"), Bl("");
	}, l._$$click = () => {
		Vl("project"), Bl("");
	}, B(l, (() => {
		var e = F(() => !!r());
		return () => e() ? (() => {
			var e = Ro();
			return B(e, r), e;
		})() : void 0;
	})(), null), B(s, (() => {
		var n = F(() => !!(e.kind === "instructions" && t()?.loop));
		return () => n() ? (() => {
			var e = zo();
			return e._$$click = () => {
				Vl("loop"), Bl("");
			}, P(() => ({
				e: U(X() === "loop"),
				t: Fl()
			}), ({ e: t, t: n }, r) => {
				t !== r?.e && L(e, "aria-selected", t), n !== r?.t && L(e, "disabled", n);
			}), e;
		})() : void 0;
	})(), null), B(u, (() => {
		var e = F(() => !!i());
		return () => e() ? (() => {
			var e = Bo();
			return B(e, () => Cu(i())), P(() => i(), (t) => {
				L(e, "title", t);
			}), e;
		})() : void 0;
	})(), d), B(u, (() => {
		var e = F(() => !!Fl());
		return () => e() ? Vo() : j(N, {
			get when() {
				return zl();
			},
			get fallback() {
				return j(N, {
					get when() {
						return F(() => !!n())() ? !a() : n();
					},
					get children() {
						return Uo();
					}
				});
			},
			get children() {
				var e = Ho();
				return B(e, zl), e;
			}
		});
	})(), f), P(() => ({
		e: U(X() === "global"),
		t: Fl(),
		a: U(X() === "project"),
		o: Fl() || !t()?.project,
		i: t()?.project ? "Overrides for " + (r() ?? "current repository") : "Open a repository to configure project overrides"
	}), ({ e, t, a: n, o: r, i }, a) => {
		e !== a?.e && L(c, "aria-selected", e), t !== a?.t && L(c, "disabled", t), n !== a?.a && L(l, "aria-selected", n), r !== a?.o && L(l, "disabled", r), i !== a?.i && L(l, "title", i);
	}), o;
}
var Ou = "__custom_model__";
function ku(e) {
	let [t, n] = A(!1), [r, i] = A(""), a = () => {
		let t = Wu(e.providerId);
		return t ? "Provider default (" + Hu(e.providerId, t.id, t.name) + ")" : "Provider default";
	}, o = () => e.inheritedModel ? Hu(e.providerId, e.inheritedModel) : Gu({
		provider: e.providerId,
		model: null
	}), s = () => e.configuredModel === void 0 ? Ga : e.configuredModel, c = () => e.configuredModel === void 0 ? e.inheritLabel + " (" + o() + ")" : e.configuredModel === "" ? a() : Gu({
		provider: e.providerId,
		model: e.configuredModel
	}), l = k(() => {
		let t = Ru()[e.providerId] ?? [], n = [{
			id: Ga,
			name: e.inheritLabel + " (" + o() + ")"
		}];
		(e.inheritedModel !== null || e.configuredModel === "") && n.push({
			id: "",
			name: a()
		}), e.configuredModel && !t.some((t) => t.id === e.configuredModel) && n.push({
			id: e.configuredModel,
			name: Hu(e.providerId, e.configuredModel)
		});
		for (let r of t) n.push({
			id: r.id,
			name: Hu(e.providerId, r.id, r.name)
		});
		return n.push({
			id: Ou,
			name: "Custom model ID…"
		}), n;
	}), u = () => {
		let t = r().trim();
		n(!1), t && e.onChange(t);
	};
	return F(() => F(() => !t())() ? j(Tu, {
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
			let t = bu(e.providerId);
			t && $u(t);
		},
		onPick: (t) => {
			let r = bu(e.providerId);
			r && $u(r), t === Ou ? (i(e.configuredModel ?? ""), n(!0)) : t === "__inherit__" ? e.onChange(null) : e.onChange(t);
		}
	}) : (() => {
		var t = Wo(), a = t.firstChild, o = a.nextSibling, s = o.nextSibling;
		return a._$$keydown = (e) => {
			e.key === "Enter" ? (e.preventDefault(), u()) : e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), n(!1));
		}, a._$$input = (e) => i(e.currentTarget.value), o._$$click = u, s._$$click = () => n(!1), P(() => ({
			e: e.label + " custom ID",
			t: r(),
			a: e.disabled,
			o: e.disabled || !r().trim(),
			i: Br()
		}), ({ e, t, a: n, o: r, i }, s) => {
			e !== s?.e && L(a, "aria-label", e), t === s?.t && i || (a.value = t ?? ""), n !== s?.a && L(a, "disabled", n), r !== s?.o && L(o, "disabled", r);
		}), t;
	})());
}
function Au(e) {
	let t = () => e.configuredEffort === void 0 ? Ga : e.configuredEffort, n = () => e.configuredEffort === void 0 ? e.inheritLabel + " (" + no(e.inheritedEffort) + ")" : e.configuredEffort === "" ? "Provider default" : no(e.configuredEffort), r = k(() => {
		let t = [{
			id: Ga,
			name: e.inheritLabel + " (" + no(e.inheritedEffort) + ")"
		}];
		(e.inheritedEffort !== null || e.configuredEffort === "") && t.push({
			id: "",
			name: "Provider default"
		});
		for (let e of Wa) t.push(e);
		return e.configuredEffort && !Wa.some((t) => t.id === e.configuredEffort) && t.push({
			id: e.configuredEffort,
			name: e.configuredEffort
		}), t;
	});
	return j(Tu, {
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
function ju(e) {
	let t = () => e.inheritedValue == null ? "Unset" : String(e.inheritedValue), n = (t) => {
		let n = t.value.trim();
		if (!n) {
			e.value !== void 0 && e.onCommit(null);
			return;
		}
		let r = Number(n);
		(e.allowFloat ? Number.isFinite(r) && r > 0 : Number.isSafeInteger(r) && (e.allowZero ? r >= 0 : r > 0)) ? r !== e.value && e.onCommit(r) : t.value = e.value == null ? "" : String(e.value);
	};
	var r = Go(), i = r.firstChild, a = i.firstChild, o = a.nextSibling, s = i.nextSibling, c = s.firstChild;
	return B(a, () => e.label), B(o, (() => {
		var t = F(() => e.value != null);
		return () => t() ? "Overridden" : F(() => e.inheritedValue != null)() ? "Inherits " + e.inheritedValue + " (" + e.inheritedFrom + ")" : "No limit (" + e.inheritedFrom + ")";
	})()), c.addEventListener("blur", (e) => n(e.currentTarget)), c.addEventListener("change", (e) => n(e.currentTarget)), B(s, (() => {
		var t = F(() => e.value !== void 0);
		return () => t() ? (() => {
			var t = Ko();
			return t._$$click = () => e.onCommit(null), P(() => ({
				e: e.disabled,
				t: "Reset " + e.label
			}), ({ e, t: n }, r) => {
				e !== r?.e && L(t, "disabled", e), n !== r?.t && L(t, "aria-label", n);
			}), t;
		})() : void 0;
	})(), null), P(() => ({
		e: e.ariaLabel,
		t: e.min ?? +!e.allowZero,
		a: e.step ?? (e.allowFloat ? "any" : "1"),
		o: t(),
		i: e.disabled,
		n: e.value == null ? "" : String(e.value),
		s: Br()
	}), ({ e, t, a: n, o: r, i, n: a, s: o }, s) => {
		e !== s?.e && L(c, "aria-label", e), t !== s?.t && L(c, "min", t), n !== s?.a && L(c, "step", n), r !== s?.o && L(c, "placeholder", r), i !== s?.i && L(c, "disabled", i), a === s?.n && o || (c.value = a ?? "");
	}), r;
}
function Mu() {
	let e = () => jl(), t = () => to(e(), X()), n = k(() => {
		let t = e();
		return t ? io(t, X()) : null;
	}), r = () => t()?.config ?? {}, i = () => Fl() || Nl() || !t(), a = (e) => {
		Gl(X(), { config: e });
	}, o = k(() => {
		let e = n()?.inheritedDefault.provider ?? qa.provider;
		return [{
			id: Ga,
			name: X() === "global" ? "Built-in (" + xu(e) + ")" : "Inherit (" + xu(e) + ")"
		}, ...au];
	}), s = () => r().provider ?? n()?.inheritedDefault.provider ?? qa.provider, c = () => {
		let e = n()?.inheritedDefault;
		return e ? r().provider && r().provider !== e.provider ? null : e.model ?? null : null;
	}, l = () => {
		let e = n()?.inheritedDefault;
		return e ? r().provider && r().provider !== e.provider ? null : e.effort ?? null : null;
	}, u = () => X() === "global" ? "Built-in" : "Inherit";
	return [
		qo(),
		j(Du, { kind: "config" }),
		F(() => F(() => !!Ll())() ? (() => {
			var e = Jo(), t = e.firstChild, n = t.nextSibling;
			return B(t, Ll), n._$$click = () => void Wl(), e;
		})() : void 0),
		F(() => F(() => !!(t() && n()))() ? [
			(() => {
				var e = Yo(), t = e.firstChild.nextSibling;
				return t._$$click = () => a(go(r())), P(() => i() || !mo(r()), (e) => {
					L(t, "disabled", e);
				}), e;
			})(),
			(() => {
				var e = Xo();
				return B(e.firstChild.firstChild.nextSibling, (() => {
					var e = F(() => !!r().provider);
					return () => e() ? "Set in " + H(X()) : "Inherits from " + H(n().inheritedDefaultScope);
				})()), B(e, j(Tu, {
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
						return F(() => !!r().provider)() ? xu(r().provider) : u() + " (" + xu(n().inheritedDefault.provider) + ")";
					},
					onPick: (e) => {
						if (e === "__inherit__") {
							a(ho(r(), { provider: null }));
							return;
						}
						let t = bu(e);
						t && $u(t), a(ho(r(), { provider: e }));
					}
				}), null), e;
			})(),
			(() => {
				var e = Zo();
				return B(e.firstChild.firstChild.nextSibling, (() => {
					var e = F(() => r().model !== void 0);
					return () => e() ? F(() => r().model === "")() ? "Cleared to provider default" : "Set in " + H(X()) : "Inherits from " + (r().provider ? xu(r().provider) + " default" : H(n().inheritedDefaultScope));
				})()), B(e, j(ku, {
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
					onChange: (e) => a(ho(r(), { model: e }))
				}), null), e;
			})(),
			(() => {
				var e = Qo();
				return B(e.firstChild.firstChild.nextSibling, (() => {
					var e = F(() => r().effort !== void 0);
					return () => e() ? F(() => r().effort === "")() ? "Cleared to provider default" : "Set in " + H(X()) : "Inherits from " + H(n().inheritedDefaultScope);
				})()), B(e, j(Au, {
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
					onChange: (e) => a(ho(r(), { effort: e }))
				}), null), e;
			})(),
			(() => {
				var e = $o(), t = e.firstChild.nextSibling;
				return t._$$click = () => a(bo(r())), P(() => i() || !r().budget, (e) => {
					L(t, "disabled", e);
				}), e;
			})(),
			j(ju, {
				label: "Iterations",
				ariaLabel: "Default iterations",
				get value() {
					return r().budget?.experiments;
				},
				get inheritedValue() {
					return n().inheritedBudget.experiments;
				},
				get inheritedFrom() {
					return H(n().inheritedBudgetSources.experiments);
				},
				get disabled() {
					return i();
				},
				onCommit: (e) => a(yo(r(), "experiments", e))
			}),
			j(ju, {
				label: "Time limit (seconds)",
				ariaLabel: "Time limit seconds",
				get value() {
					return r().budget?.seconds;
				},
				get inheritedValue() {
					return n().inheritedBudget.seconds;
				},
				get inheritedFrom() {
					return H(n().inheritedBudgetSources.seconds);
				},
				get disabled() {
					return i();
				},
				onCommit: (e) => a(yo(r(), "seconds", e))
			}),
			j(ju, {
				label: "Step timeout (seconds)",
				ariaLabel: "Step timeout seconds",
				get value() {
					return r().budget?.step_seconds;
				},
				get inheritedValue() {
					return n().inheritedBudget.step_seconds;
				},
				get inheritedFrom() {
					return H(n().inheritedBudgetSources.step_seconds);
				},
				get disabled() {
					return i();
				},
				onCommit: (e) => a(yo(r(), "step_seconds", e))
			}),
			j(ju, {
				label: "Cost cap (USD)",
				ariaLabel: "Cost cap USD",
				get value() {
					return r().budget?.cost_usd;
				},
				get inheritedValue() {
					return n().inheritedBudget.cost_usd;
				},
				get inheritedFrom() {
					return H(n().inheritedBudgetSources.cost_usd);
				},
				min: .01,
				step: "any",
				allowFloat: !0,
				get disabled() {
					return i();
				},
				onCommit: (e) => a(yo(r(), "cost_usd", e))
			}),
			(() => {
				var e = es(), t = e.firstChild, o = t.nextSibling, s = o.nextSibling;
				return B(t, j(Z, { name: "down" }), null), B(e, j(ju, {
					label: "Explore follow-ups",
					ariaLabel: "Explore follow-ups",
					get value() {
						return r().budget?.explore;
					},
					get inheritedValue() {
						return n().inheritedBudget.explore;
					},
					get inheritedFrom() {
						return H(n().inheritedBudgetSources.explore);
					},
					allowZero: !0,
					get disabled() {
						return i();
					},
					onCommit: (e) => a(yo(r(), "explore", e))
				}), o), B(e, j(ju, {
					label: "Disk limit (MiB)",
					ariaLabel: "Disk limit MiB",
					get value() {
						return r().budget?.disk_mb;
					},
					get inheritedValue() {
						return n().inheritedBudget.disk_mb;
					},
					get inheritedFrom() {
						return H(n().inheritedBudgetSources.disk_mb);
					},
					get disabled() {
						return i();
					},
					onCommit: (e) => a(yo(r(), "disk_mb", e))
				}), s), e;
			})()
		] : (() => {
			var e = ts();
			return B(e, () => Nl() ? "Loading external settings…" : "External settings unavailable."), e;
		})())
	];
}
function Nu(e) {
	let t = () => Ua[e.role], n = () => e.config.roles?.[e.role], r = () => po(e.config, e.role), i = () => oo(e.inheritedAgent, n()), a = () => so(e.inheritedAgent, n()), o = () => co(e.inheritedAgent, n()), s = k(() => [{
		id: Ga,
		name: "Inherit (" + xu(e.inheritedAgent.provider) + ")"
	}, ...au]);
	var c = ns(), l = c.firstChild, u = l.firstChild, d = u.firstChild, f = d.nextSibling, p = u.nextSibling.firstChild, m = p.nextSibling, h = l.nextSibling.firstChild, g = h.nextSibling, _ = g.nextSibling;
	return B(d, () => t().label), B(f, () => t().summary), B(p, (() => {
		var t = F(() => !!r());
		return () => t() ? H(e.scope) + " override" : "Inherits " + e.inheritedSource;
	})()), m._$$click = () => e.onUpdate(vo(e.config, e.role)), B(h, j(Tu, {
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
			return F(() => !!n()?.provider)() ? xu(n().provider) : "Inherit (" + xu(e.inheritedAgent.provider) + ")";
		},
		get items() {
			return s();
		},
		onPick: (t) => {
			if (t === "__inherit__") {
				e.onUpdate(_o(e.config, e.role, { provider: null }));
				return;
			}
			let n = bu(t);
			n && $u(n), e.onUpdate(_o(e.config, e.role, { provider: t }));
		}
	}), null), B(g, j(ku, {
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
		onChange: (t) => e.onUpdate(_o(e.config, e.role, { model: t }))
	}), null), B(_, j(Au, {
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
		onChange: (t) => e.onUpdate(_o(e.config, e.role, { effort: t }))
	}), null), P(() => ({
		e: e.role,
		t: z(r() ? "source-tag active" : "source-tag"),
		a: e.disabled || !r(),
		o: "Reset " + t().label + " override"
	}), ({ e, t, a: n, o: r }, i) => {
		e !== i?.e && L(c, "data-role", e), R(p, t, i?.t), n !== i?.a && L(m, "disabled", n), r !== i?.o && L(m, "aria-label", r);
	}), c;
}
function Pu() {
	let e = () => jl(), t = () => to(e(), X()), n = k(() => {
		let t = e();
		return t ? io(t, X()) : null;
	}), r = k(() => {
		let t = e();
		return t ? ao(t) : null;
	}), i = () => Fl() || Nl() || !t(), a = (e) => {
		Gl(X(), { config: e });
	};
	return [
		rs(),
		j(Du, { kind: "config" }),
		F(() => F(() => !!Ll())() ? (() => {
			var e = Jo(), t = e.firstChild, n = t.nextSibling;
			return B(t, Ll), n._$$click = () => void Wl(), e;
		})() : void 0),
		F(() => F(() => !!(t() && n() && r()))() ? [(() => {
			var e = is();
			return B(e, j(M, {
				each: Ha,
				children: (e) => {
					let t = () => r()[e], n = () => bu(t().agent.provider);
					var i = os(), a = i.firstChild, o = a.firstChild, s = o.nextSibling, c = s.firstChild, l = c.nextSibling, u = a.nextSibling, d = u.firstChild;
					return L(i, "data-effective-role", e), B(o, () => Ua[e].label), B(s, () => H(t().scope), c), B(s, () => t().fromRoleOverride ? " role" : "", l), B(u, j(N, {
						get when() {
							return n();
						},
						children: (e) => (() => {
							var t = ss();
							return P(() => e().image, (e) => {
								L(t, "src", e);
							}), t;
						})()
					}), d), B(d, () => Su(t().agent)), i;
				}
			})), e;
		})(), (() => {
			var e = as();
			return B(e, j(M, {
				each: Ha,
				children: (e) => j(Nu, {
					role: e,
					get scope() {
						return X();
					},
					get config() {
						return t().config;
					},
					get inheritedAgent() {
						return n().inheritedRoles[e];
					},
					get inheritedSource() {
						return H(n().inheritedRoleSources[e]);
					},
					get disabled() {
						return i();
					},
					onUpdate: a
				})
			})), e;
		})()] : (() => {
			var e = ts();
			return B(e, () => Nl() ? "Loading role routing…" : "Role routing unavailable."), e;
		})())
	];
}
function Fu() {
	let e = () => jl(), t = () => to(e(), X()), n = () => t()?.instructions ?? "", [r, i] = A(null), a = () => [
		kl() ?? "",
		X(),
		t()?.instructions_path ?? "",
		n()
	].join("\0"), o = () => {
		let e = r();
		return e && e.key === a() ? e.text : n();
	}, s = () => o() !== n(), c = () => new TextEncoder().encode(o()).length, l = () => c() > Ka, u = () => Fl() || Nl() || !t();
	return [
		cs(),
		j(Du, { kind: "instructions" }),
		F(() => F(() => !!Ll())() ? (() => {
			var e = Jo(), t = e.firstChild, n = t.nextSibling;
			return B(t, Ll), n._$$click = () => void Wl(), e;
		})() : void 0),
		F(() => F(() => !!t())() ? [(() => {
			var e = ls(), t = e.firstChild, r = t.nextSibling.firstChild, d = r.firstChild, f = d.nextSibling, p = r.nextSibling, m = p.firstChild, h = m.nextSibling;
			return t._$$input = (e) => {
				i({
					key: a(),
					text: e.currentTarget.value
				}), Bl("");
			}, B(r, () => c().toLocaleString(), d), B(r, () => Ka.toLocaleString(), f), B(p, (() => {
				var e = F(() => n().trim().length > 0);
				return () => e() ? (() => {
					var e = ds();
					return e._$$click = () => {
						i(null), Gl(X(), { instructions: "" });
					}, P(() => u(), (t) => {
						L(e, "disabled", t);
					}), e;
				})() : void 0;
			})(), m), B(p, (() => {
				var e = F(() => !!s());
				return () => e() ? (() => {
					var e = fs();
					return e._$$click = () => i(null), P(() => u(), (t) => {
						L(e, "disabled", t);
					}), e;
				})() : void 0;
			})(), h), h._$$click = () => {
				Gl(X(), { instructions: o() });
			}, B(h, () => Fl() ? "Saving…" : "Save instructions"), P(() => ({
				e: H(X()) + " instructions",
				t: "Optional guidance for " + H(X()).toLowerCase() + " runs (coding conventions, forbidden patterns, benchmark notes)…",
				a: u(),
				o: o(),
				i: z(l() ? "over-limit" : ""),
				n: u() || !s() || l(),
				s: Br()
			}), ({ e, t: n, a: i, o: a, i: o, n: s, s: c }, l) => {
				e !== l?.e && L(t, "aria-label", e), n !== l?.t && L(t, "placeholder", n), i !== l?.a && L(t, "disabled", i), a === l?.o && c || (t.value = a ?? ""), R(r, o, l?.i), s !== l?.n && L(h, "disabled", s);
			}), e;
		})(), j(N, {
			get when() {
				return e()?.effective.instructions.trim();
			},
			get children() {
				var t = us(), n = t.firstChild, r = n.nextSibling;
				return B(n, j(Z, { name: "down" }), null), B(r, () => e().effective.instructions), t;
			}
		})] : (() => {
			var e = ts();
			return B(e, () => Nl() ? "Loading instructions…" : "External instructions unavailable."), e;
		})())
	];
}
function Iu() {
	var e = ps(), t = e.firstChild, n = t.firstChild, r = n.firstChild, i = n.nextSibling, a = t.nextSibling, o = a.firstChild, s = o.nextSibling, c = s.nextSibling, l = c.nextSibling, u = l.nextSibling, d = u.nextSibling, f = d.nextSibling;
	return n._$$click = () => fu(""), B(n, j(Z, { name: "back" }), r), B(i, j(M, {
		get each() {
			return vu();
		},
		children: ([e, t]) => (() => {
			var n = ms(), r = n.firstChild, i = r.nextSibling;
			return n._$$click = () => {
				e !== "Instructions" && X() === "loop" && Vl("project"), fu(e), Bl("");
			}, B(n, j(Z, { name: t }), r), B(n, e, i), P(() => $() === e ? "page" : void 0, (e) => {
				L(n, "aria-current", e);
			}), n;
		})()
	})), B(o, $), B(a, (() => {
		var e = F(() => $() === "General");
		return () => e() ? Y ? j(Mu, {}) : [
			hs(),
			(() => {
				var e = gs();
				return B(e, j(Tu, {
					id: "default-provider",
					label: "Default provider",
					get value() {
						return Q().provider;
					},
					get items() {
						return pu();
					},
					onPick: (e) => mu({ provider: e })
				}), null), e;
			})(),
			(() => {
				var e = _s(), t = e.firstChild.nextSibling;
				return t.addEventListener("blur", (e) => {
					e.currentTarget.value = String(Q().iterations);
				}), t._$$input = (e) => {
					let t = e.currentTarget;
					t.validity.valid && Number.isSafeInteger(t.valueAsNumber) && mu({ iterations: t.valueAsNumber });
				}, P(() => Q().iterations, (e) => {
					t.value = e ?? "";
				}), e;
			})()
		] : void 0;
	})(), s), B(a, (() => {
		var e = F(() => !!(Y && $() === "Roles"));
		return () => e() ? j(Pu, {}) : void 0;
	})(), c), B(a, (() => {
		var e = F(() => !!(Y && $() === "Instructions"));
		return () => e() ? j(Fu, {}) : void 0;
	})(), l), B(a, (() => {
		var e = F(() => $() === "Providers");
		return () => e() ? [(() => {
			var e = vs();
			return B(e, Y ? "Choose which providers appear in the quick picker. Configure default and per-role routing in General and Roles." : "Choose which providers appear in the model picker and set their preferred models. Sign in through each provider’s CLI."), e;
		})(), j(M, {
			each: au,
			children: (e) => j(Eu, { provider: e })
		})] : void 0;
	})(), u), B(a, (() => {
		var e = F(() => $() === "Appearance");
		return () => e() ? [
			ys(),
			(() => {
				var e = bs(), t = e.firstChild.nextSibling;
				return t.addEventListener("change", (e) => mu({ animate: e.currentTarget.checked })), P(() => Q().animate, (e) => {
					t.checked = e;
				}), e;
			})(),
			(() => {
				var e = xs(), t = e.firstChild.nextSibling;
				return t.addEventListener("change", (e) => mu({ wrap: e.currentTarget.checked })), P(() => Q().wrap, (e) => {
					t.checked = e;
				}), e;
			})()
		] : void 0;
	})(), d), B(a, (() => {
		var e = F(() => !!uu());
		return () => e() ? Ss() : void 0;
	})(), f), e;
}
var Lu = {
	gpt: Aa,
	claude: wa,
	gemini: Ea,
	grok: Da,
	composer: Ta,
	kimi: tu,
	glm: nu,
	deepseek: ru,
	muse: iu
}, [Ru, zu] = A({}), Bu = /* @__PURE__ */ new Set();
function Vu(e, t) {
	return e === "opencode" ? t.slice(t.lastIndexOf("/") + 1) : t.replace(/^(codex|claudeAgent|cursor|antigravity)\//, "");
}
function Hu(e, t, n) {
	if (!t) return "Default";
	let r = Uu(Vu(e, t), n);
	return e === "opencode" && t.includes("/") ? r + " · " + t.slice(0, t.lastIndexOf("/")) : r;
}
function Uu(e, t) {
	return t ? t.replace(/^(opus|sonnet|haiku|fable)\b/i, "Claude $1") : /^(opus|sonnet|haiku|fable)$/.test(e) ? "Claude " + e.charAt(0).toUpperCase() + e.slice(1) : e.replace(/-\d{8}$/, "").replace(/^(claude-[a-z]+-\d+)-(\d+)/i, "$1.$2").replace(/^glm-(\d+)p(\d+)/, "glm-$1.$2").replace(/^deepseek-v(\d)(\d)/, "deepseek-V$1.$2").replace(/[-_]+/g, " ").replace(/\b[a-z]/g, (e) => e.toUpperCase()).replace(/^Gpt /, "GPT-").replace(/^Glm /, "GLM-").replace(/^Deepseek /, "DeepSeek ");
}
function Wu(e) {
	return Ru()[e]?.find((e) => e.isDefault);
}
function Gu(e) {
	let t = e.model ? Ru()[e.provider]?.find((t) => t.id === e.model) : Wu(e.provider);
	return Hu(e.provider, e.model || t?.id, t?.name);
}
var Ku = 150, qu = 9e5, Ju = 12e4, Yu = (e) => "looper.catalog.v1." + e, Xu = /* @__PURE__ */ new Set(["codex", "t3"]);
function Zu(e) {
	try {
		let t = JSON.parse(localStorage.getItem(Yu(e)) ?? "null"), n = Date.now() - t?.timestamp;
		if (Array.isArray(t?.entries) && t.entries.every((e) => typeof e?.id == "string" && (e.name == null || typeof e.name == "string") && (e.isDefault == null || typeof e.isDefault == "boolean")) && n >= 0 && n < (t.entries.length ? qu : Ju)) return t.entries;
	} catch {
		return null;
	}
	return null;
}
async function Qu(e) {
	let t = [];
	for (let e of pu()) {
		if (!Y || Xu.has(e.id)) {
			$u(e);
			continue;
		}
		let n = Zu(e.id);
		n === null ? e.id === Q().provider ? t.unshift(e) : t.push(e) : zu((t) => ({
			...t,
			[e.id]: n
		}));
	}
	for (let n of t) {
		if (await new Promise((e) => setTimeout(e, Ku)), e.aborted) return;
		Q().disabled.includes(n.id) || await $u(n);
	}
}
async function $u(e) {
	let t = e.id;
	if (!(Ru()[t]?.length || Bu.has(t))) {
		Bu.add(t);
		try {
			let e = (Y ? await Y("models", { provider: t }) : await fetch("/api/models/" + t).then((e) => e.ok ? e.json() : [])).map((e) => typeof e == "string" ? { id: e } : e);
			if (zu((n) => ({
				...n,
				[t]: e
			})), Y && !Xu.has(t)) try {
				localStorage.setItem(Yu(t), JSON.stringify({
					timestamp: Date.now(),
					entries: e
				}));
			} catch {}
		} catch {
			zu((e) => ({
				...e,
				[t]: []
			}));
		} finally {
			Bu.delete(t);
		}
	}
}
var ed = (e) => e.toLowerCase().replace(/[^a-z0-9]/g, "");
function td() {
	let [e, t] = A(null), n = () => jl()?.effective.agents ?? {
		orchestrator: qa,
		experiment: qa,
		verification: qa
	}, r = () => Y ? Hl() : null, i = () => !!(Y && !r() && Co(n())), a = () => {
		if (Y) {
			let e = r();
			if (e) return e;
			let t = n().experiment;
			return {
				provider: t.provider,
				model: t.model ?? ""
			};
		}
		let t = Q().provider, i = e();
		return i && !Q().disabled.includes(i.provider) ? i : {
			provider: t,
			model: Q().models[t] ?? ""
		};
	}, [o, s] = A("codex"), [c, l] = A(""), [u, d] = A(!1), [f, p] = A(0), m = () => au.find((e) => e.id === a().provider) ?? au[0], h = () => i() ? "Configured roles" : Gu(a()), g = () => {
		if (Y) {
			if (r()) return "One-run override · " + m().name + " · " + Gu(a());
			if (i()) {
				let e = n();
				return [
					"Configured roles",
					"Orchestrator: " + Su(e.orchestrator),
					"Experiment: " + Su(e.experiment),
					"Verification: " + Su(e.verification)
				].join(" · ");
			}
			return "Configured · " + Su(n().experiment);
		}
		return m().name + " · " + Gu(a());
	}, _ = () => Y && r() ? "One-run model override, " + m().name + ", " + Gu(a()) : i() ? "Model, Configured roles" : "Model, " + m().name + ", " + Gu(a()), v = k(() => {
		if (!u()) return [];
		let e = ed(c()), t = au.filter((e) => e.id === o()).flatMap((t) => [{ id: "" }, ...Ru()[t.id] ?? []].map(({ id: e, name: n }) => ({
			id: e,
			name: Hu(t.id, e, n),
			image: Lu[Vu(t.id, e).split("-").at(0) ?? ""] ?? t.image
		})).filter((t) => ed(t.name).includes(e) || ed(t.id).includes(e))), n = c().trim();
		return n && (o() !== "t3" || /^(codex|claudeAgent|cursor|antigravity)\/[^-]/.test(n)) && (o() !== "opencode" || /^[\w.-]+\/[^/-][^/]*(?:\/[^/]+)*$/.test(n)) && /^[\w][\w.:/@+[\]-]*$/.test(n) && !t.some((t) => t.id === n || ed(t.name) === e) && t.push({
			id: n,
			name: "Use “" + n + "”",
			image: au.find((e) => e.id === o()).image
		}), t;
	}), y = () => Math.min(f(), v().length - 1), b = () => document.querySelector("#model-trigger"), x = () => document.getElementById("model-menu"), ee = () => document.querySelector("#model-search"), te = () => {
		let e = x();
		if (!e || e.hidden) return;
		let t = b().getBoundingClientRect(), n = window.visualViewport, r = n?.offsetTop ?? 0, i = r + (n?.height ?? document.documentElement.clientHeight), a = document.querySelector(".native.mac .mast")?.getBoundingClientRect().bottom ?? 0, o = t.top - Math.max(r, a) - 18, s = i - t.bottom - 18, c = o > s && s < 340;
		e.style.left = Math.max(10, Math.min(t.left, document.documentElement.clientWidth - e.offsetWidth - 10)) + "px", e.style.top = (c ? t.top - 7 : t.bottom + 7) + "px", e.style.transform = c ? "translateY(-100%)" : "none", e.style.height = Math.max(0, Math.min(340, c ? o : s)) + "px";
	}, S = (e) => {
		d(!1), e && b().focus({ preventScroll: !0 });
	}, C = () => {
		let e = document.getElementById("model-row-" + y());
		if (!e) return;
		let t = e.parentElement;
		e.offsetTop < t.scrollTop ? t.scrollTop = e.offsetTop : e.offsetTop + e.offsetHeight > t.scrollTop + t.clientHeight && (t.scrollTop = e.offsetTop + e.offsetHeight - t.clientHeight);
	}, ne = (e) => {
		s(e.id), l(""), p(0), $u(e), Sr(() => {
			te(), ee().focus({ preventScroll: !0 }), document.getElementById("model-list").scrollTop = 0, (e.id === a().provider || Q().models[e.id]) && (p(Math.max(0, v().findIndex((t) => t.id === (e.id === a().provider ? a().model : Q().models[e.id])))), Sr(C));
		});
	}, re = (e) => {
		Y ? Ul({
			provider: o(),
			model: e.id
		}) : t({
			provider: o(),
			model: e.id
		}), S(!0);
	}, ie = (e) => {
		if (e.key === "Escape") {
			e.preventDefault(), S(!0);
			return;
		}
		if (e.key === "Enter") {
			e.preventDefault();
			let t = v().at(y());
			!e.isComposing && t && re(t);
			return;
		}
		let t = v().length - 1, n = {
			ArrowDown: y() === t ? 0 : y() + 1,
			ArrowUp: y() <= 0 ? t : y() - 1,
			Home: 0,
			End: t
		}[e.key];
		n == null || t < 0 || c() && ["Home", "End"].includes(e.key) || (e.preventDefault(), p(n), Sr(C));
	};
	Sr(() => {
		let e = new AbortController();
		for (let t of [window, window.visualViewport]) for (let n of ["scroll", "resize"]) t?.addEventListener(n, te, {
			passive: !0,
			signal: e.signal
		});
		for (let t of ["pointerdown", "focusin"]) document.addEventListener(t, (e) => {
			u() && e.target instanceof Node && !x()?.contains(e.target) && !b().contains(e.target) && S(!1);
		}, { signal: e.signal });
		return () => e.abort();
	});
	var ae = Cs(), oe = ae.firstChild, se = oe.nextSibling, ce = se.nextSibling, le = ce.firstChild, ue = le.nextSibling, de = ce.nextSibling, fe = de.firstChild, pe = fe.nextSibling, me = pe.firstChild, he = me.firstChild, ge = me.nextSibling, _e = ge.firstChild, ve = _e.nextSibling;
	return ce._$$click = () => {
		u() ? S(!0) : (d(!0), ne(m()));
	}, B(ue, h), B(ce, j(Z, { name: "down" }), null), B(ae, (() => {
		var e = F(() => !!r());
		return () => e() ? (() => {
			var e = ws();
			return e._$$click = () => Ul(null), e;
		})() : void 0;
	})(), de), de._$$keydown = (e) => {
		e.key === "Escape" && S(!0), e.key === "Tab" && !e.shiftKey && e.target === ee() && (e.preventDefault(), x()?.querySelector(".sources button")?.focus());
	}, B(fe, j(M, {
		get each() {
			return pu();
		},
		children: (e) => (() => {
			var t = Ts(), n = t.firstChild;
			return t._$$click = () => ne(e), P(() => ({
				e: e.name,
				t: e.name,
				a: U(o() === e.id),
				o: e.image
			}), ({ e, t: r, a: i, o: a }, o) => {
				e !== o?.e && L(t, "title", e), r !== o?.t && L(t, "aria-label", r), i !== o?.a && L(t, "aria-pressed", i), a !== o?.o && L(n, "src", a);
			}), t;
		})()
	})), B(me, j(Z, { name: "search" }), he), he._$$keydown = ie, he._$$input = (e) => {
		l(e.currentTarget.value), p(0), document.getElementById("model-list").scrollTop = 0;
	}, B(ge, j(M, {
		get each() {
			return v();
		},
		children: (e, t) => (() => {
			var n = Es(), i = n.firstChild, s = i.nextSibling;
			return n._$$click = () => re(e), n._$$mousedown = (e) => e.preventDefault(), n._$$mousemove = () => p(t()), B(s, () => e.name), B(n, (() => {
				var t = F(() => !(Y && !r() || a().provider !== o() || e.id !== a().model));
				return () => t() ? j(Z, { name: "check" }) : void 0;
			})(), null), P(() => ({
				e: "model-row-" + t(),
				t: U((!Y || !!r()) && a().provider === o() && e.id === a().model),
				a: z(y() === t() ? "active" : ""),
				o: e.id || e.name,
				i: e.image
			}), ({ e, t, a: r, o: a, i: o }, s) => {
				e !== s?.e && L(n, "id", e), t !== s?.t && L(n, "aria-selected", t), R(n, r, s?.a), a !== s?.o && L(n, "title", a), o !== s?.i && L(i, "src", o);
			}), n;
		})()
	}), _e), B(ge, (() => {
		var e = F(() => !(Ru()[o()] && Ru()[o()].length && v().length));
		return () => e() ? (() => {
			var e = Ds();
			return B(e, (() => {
				var e = F(() => !Ru()[o()]);
				return () => e() ? "Loading models…" : F(() => !Ru()[o()].length)() ? o() === "t3" || o() === "opencode" ? "Enter a provider/model ID above." : "No catalog available. Enter a model ID above." : "No matching models";
			})()), e;
		})() : void 0;
	})(), ve), B(pe, Y ? (() => {
		var e = Os();
		return B(e.firstChild, () => r() ? "One-run override active" : "Overrides all roles for this run only"), B(e, (() => {
			var e = F(() => !!r());
			return () => e() ? (() => {
				var e = ks();
				return e._$$click = () => {
					Ul(null), S(!0);
				}, e;
			})() : void 0;
		})(), null), e;
	})() : void 0, null), P(() => ({
		e: Y ? r()?.provider ?? "" : a().provider,
		t: Y ? r() && (r().model || (r().provider === "t3" ? Wu("t3")?.id : "")) || "" : a().model || (a().provider === "t3" ? Wu("t3")?.id : "") || "",
		a: U(u()),
		o: _(),
		i: g(),
		n: m().image,
		s: !u(),
		h: z(Y ? "model-content with-override-bar" : "model-content"),
		r: U(u()),
		d: y() >= 0 ? "model-row-" + y() : void 0,
		l: c(),
		u: Br()
	}), ({ e, t, a: n, o: r, i, n: a, s: o, h: s, r: c, d: l, l: u, u: d }, f) => {
		e === f?.e && d || (oe.value = e ?? ""), t === f?.t && d || (se.value = t ?? ""), n !== f?.a && L(ce, "aria-expanded", n), r !== f?.o && L(ce, "aria-label", r), i !== f?.i && L(ce, "title", i), a !== f?.n && L(le, "src", a), o !== f?.s && L(de, "hidden", o), R(pe, s, f?.h), c !== f?.r && L(he, "aria-expanded", c), l !== f?.d && L(he, "aria-activedescendant", l), u === f?.l && d || (he.value = u ?? "");
	}), ae;
}
var nd = [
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
], rd = /* @__PURE__ */ new Map();
function id(e) {
	let t = performance.now(), [n, r] = A(0);
	Sr(() => {
		let e = setInterval(() => {
			r(Math.floor((performance.now() - t) / 1e3));
		}, 1e3);
		return () => clearInterval(e);
	});
	var i = As(), a = i.firstChild.firstChild.firstChild, o = a.firstChild.nextSibling.nextSibling, s = o.firstChild, c = s.nextSibling, l = a.nextSibling;
	return B(o, () => Math.floor(n() / 60), s), B(o, () => String(n() % 60).padStart(2, "0"), c), B(l, () => e.objective), i;
}
function ad() {
	let e = () => Cl().find((e) => e.selected)?.path ?? W()?.project ?? "", [t, n] = A(rd.get(e()) ?? ""), [r, i] = A(), [a, o] = A(!1);
	return [F(() => F(() => !!a())() ? j(id, { get objective() {
		return t().trim();
	} }) : void 0), (() => {
		var s = js(), c = s.firstChild, l = c.nextSibling, u = l.firstChild, d = u.nextSibling, f = d.firstChild, p = f.firstChild, m = p.nextSibling, h = l.nextSibling;
		return s.addEventListener("submit", (n) => {
			if (n.preventDefault(), !t().trim() || G() || xl()) return;
			rd.delete(e());
			let r = new FormData(n.currentTarget), i = wo(Y ? {
				mode: "desktop",
				objective: t().trim(),
				overrideAgent: Hl() ? {
					provider: String(r.get("provider") ?? ""),
					model: String(r.get("model") ?? "")
				} : null
			} : {
				mode: "browser",
				objective: t().trim(),
				browserProvider: String(r.get("provider") ?? ""),
				browserModel: String(r.get("model") ?? ""),
				browserExperiments: Q().iterations
			});
			o(!0), Ql("Drafting plan", ...i).finally(() => {
				o(!1);
			});
		}), B(s, j(Ba, { get paused() {
			return a() || !Q().animate || !!$();
		} }), c), u._$$keydown = (e) => {
			e.key === "Enter" && (e.metaKey || e.ctrlKey) && !e.isComposing && !G() && (e.preventDefault(), e.currentTarget.form?.requestSubmit());
		}, u._$$input = (e) => n(e.currentTarget.value), gi(() => (e) => {
			i(e);
		}, u), B(d, j(td, {}), f), B(f, () => G() || "Draft plan", p), B(f, j(Z, { name: "forward" }), m), B(h, (() => {
			var e = F(() => !t().trim());
			return () => e() ? j(M, {
				each: nd,
				children: (e) => (() => {
					var t = Ns(), i = t.firstChild, a = i.nextSibling;
					return t._$$click = () => {
						n(e.text), r()?.focus();
					}, B(t, j(Z, { get name() {
						return e.icon;
					} }), i), B(t, () => e.label, a), t;
				})()
			}) : (() => {
				var e = Ms();
				return B(e, () => navigator.platform.startsWith("Mac") ? "⌘" : "Ctrl", e.firstChild), e;
			})();
		})()), P(() => ({
			e: a(),
			t: t(),
			a: !!G(),
			o: !!G() || !t().trim() || xl(),
			i: Br()
		}), ({ e, t, a: n, o: r, i }, a) => {
			e !== a?.e && L(s, "hidden", e), t === a?.t && i || (u.value = t ?? ""), n !== a?.a && L(u, "readonly", n), r !== a?.o && L(f, "disabled", r);
		}), s;
	})()];
}
var od = new Intl.NumberFormat("en-US", {
	notation: "compact",
	maximumSignificantDigits: 4
});
function sd(e) {
	let [t, n] = A(), r = k(() => {
		let e = [q().initial?.mean, ...W().records.map((e) => e.reading?.mean)], t = e.filter((e) => e != null && Number.isFinite(e)), n = Math.min(...t), r = Math.max(...t), i = e.flatMap((t, i) => t == null ? [] : [{
			index: i,
			outcome: i === 0 ? "Baseline" : W()?.records.at(i - 1)?.outcome,
			accepted: i === 0 || W()?.records.at(i - 1)?.outcome === "improved",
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
	return B(a, (() => {
		var a = F(() => !!r().points.length);
		return () => a() ? [(() => {
			var a = Fs(), o = a.firstChild, s = o.firstChild.nextSibling, c = o.nextSibling, l = c.nextSibling, u = l.firstChild;
			return a._$$pointermove = (e) => {
				let t = e.currentTarget.getBoundingClientRect(), i = 100 * (e.clientX - t.left) / t.width;
				n(r().points.reduce((e, t) => Math.abs(t.x - i) < Math.abs(e.x - i) ? t : e).index);
			}, a.addEventListener("pointerleave", () => n(void 0)), B(c, j(M, {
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
					}, B(i, (() => {
						var e = F(() => !!n.index);
						return () => e() ? "#" + n.index : "Baseline";
					})(), a), B(i, () => fl(n.value), o), P(() => ({
						e: n.index ? "pointer" : "crosshair",
						t: n.x + "%",
						a: n.y + "%",
						o: n.index === (t() ?? e.focused) ? 5 : 3.5,
						i: n.accepted ? "var(--accent)" : "var(--faint)",
						n: n.accepted ? "var(--accent)" : "var(--bg)"
					}), ({ e, t, a: n, o: i, i: a, n: o }, s) => {
						e !== s?.e && mi(r, "cursor", e), t !== s?.t && L(r, "cx", t), n !== s?.a && L(r, "cy", n), i !== s?.o && L(r, "r", i), a !== s?.i && L(r, "stroke", a), o !== s?.n && L(r, "fill", o);
					}), r;
				})()
			})), B(a, j(N, {
				get when() {
					return i();
				},
				children: (e) => (() => {
					var t = Rs(), n = t.firstChild, r = n.firstChild, i = r.nextSibling, a = i.nextSibling.nextSibling, o = a.nextSibling;
					return B(n, (() => {
						var t = F(() => !!e().index);
						return () => t() ? "#" + e().index : "Baseline";
					})(), r), B(n, () => fl(e().value), i), B(n, () => J().method.unit, a), B(n, (() => {
						var t = F(() => e().index > 0);
						return () => t() && " · " + e().outcome;
					})(), o), P(() => ({
						e: e().x + "%",
						t: z(e().x > 50 ? "flip" : "")
					}), ({ e, t: r }, i) => {
						e !== i?.e && mi(t, "left", e), R(n, r, i?.t);
					}), t;
				})()
			}), l), B(u, () => od.format(r().high)), B(l, (() => {
				var e = F(() => r().low !== r().high);
				return () => e() ? (() => {
					var e = Po();
					return B(e, () => od.format(r().low)), e;
				})() : void 0;
			})(), null), P(() => r().path, (e) => {
				L(s, "d", e);
			}), a;
		})(), (() => {
			var e = Is(), t = e.firstChild.nextSibling, n = t.nextSibling;
			return B(e, (() => {
				var e = F(() => !!r().points.some((e) => !e.accepted));
				return () => e() ? zs() : void 0;
			})(), t), B(e, (() => {
				var e = F(() => !!q().count);
				return () => e() ? (() => {
					var e = Bs();
					return B(e, () => q().count, null), e;
				})() : void 0;
			})(), n), e;
		})()] : (() => {
			var e = Po();
			return B(e, () => q().status === "running" ? "Measuring baseline…" : "Waiting for baseline"), e;
		})();
	})()), a;
}
var cd = [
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
function ld(e) {
	let t = () => e.evaluation?.checks ?? null, n = () => e.evaluation?.qualitative ?? null, r = k(() => Sa(n()));
	var i = Vs(), a = i.firstChild, o = a.nextSibling;
	return B(i, (() => {
		var n = F(() => !!t()?.results.length);
		return () => n() ? (() => {
			var n = Hs(), r = n.firstChild;
			return B(n, (() => {
				var n = F(() => !e.compact);
				return () => n() ? (() => {
					var e = Us();
					return B(e, () => ma(t()), null), e;
				})() : void 0;
			})(), r), B(r, j(M, {
				get each() {
					return t().results;
				},
				children: (t) => (() => {
					var n = Ws(), r = n.firstChild.firstChild, i = r.nextSibling, a = i.nextSibling;
					return B(i, () => t.command), B(a, (() => {
						var e = F(() => !!t.passed);
						return () => e() ? "pass" : F(() => t.exit_code != null)() ? "exit " + t.exit_code : "fail";
					})()), B(n, (() => {
						var n = F(() => !!e.compact);
						return () => n() ? F(() => F(() => !(t.passed || !xa(t.output)))() ? (() => {
							var e = Ks();
							return B(e, () => xa(t.output)), e;
						})() : void 0) : j(N, {
							get when() {
								return t.output?.trim();
							},
							get children() {
								var e = Gs();
								return B(e, () => t.output), e;
							}
						});
					})(), null), P(() => ({
						e: z(t.passed ? "check-item passed" : "check-item failed"),
						t: z(t.passed ? "pass" : "fail")
					}), ({ e, t }, i) => {
						R(n, e, i?.e), R(r, t, i?.t);
					}), n;
				})()
			})), n;
		})() : void 0;
	})(), a), B(i, j(N, {
		get when() {
			return n();
		},
		children: (t) => (() => {
			var n = qs(), i = n.firstChild, a = i.nextSibling, o = a.nextSibling;
			return B(n, (() => {
				var n = F(() => !e.compact);
				return () => n() ? (() => {
					var e = Js(), n = e.firstChild.nextSibling, r = n.nextSibling;
					return B(e, () => t().satisfied ? "Satisfied" : "Unsatisfied", n), B(e, (() => {
						var e = F(() => !!t().verdict);
						return () => e() ? " · " + t().verdict : "";
					})(), r), e;
				})() : void 0;
			})(), i), B(i, () => t().summary), B(n, (() => {
				var e = F(() => !!t().criteria?.length);
				return () => e() ? (() => {
					var e = Ys();
					return B(e, j(M, {
						get each() {
							return t().criteria;
						},
						children: (e) => (() => {
							var t = Xs(), n = t.firstChild, r = n.firstChild, i = r.nextSibling, a = i.nextSibling, o = n.nextSibling;
							return B(i, () => e.criterion), B(a, () => e.met ? "met" : "unmet"), B(o, () => e.evidence), P(() => ({
								e: z(e.met ? "criterion met" : "criterion unmet"),
								t: z(e.met ? "pass" : "fail")
							}), ({ e, t: n }, i) => {
								R(t, e, i?.e), R(r, n, i?.t);
							}), t;
						})()
					})), e;
				})() : void 0;
			})(), a), B(n, (() => {
				var e = F(() => !!r().length);
				return () => e() ? (() => {
					var e = Zs();
					return B(e, j(M, {
						get each() {
							return r();
						},
						children: (e) => (() => {
							var t = Qs();
							return B(t, e), t;
						})()
					})), e;
				})() : void 0;
			})(), o), n;
		})()
	}), o), P(() => z(e.compact ? "eval-details compact" : "eval-details"), (e, t) => {
		R(i, e, t);
	}), i;
}
function ud() {
	let [e, t] = A(), n = () => W().action, r = () => q().status === "running", i = () => ra(J().method), a = () => ia(J().method), o = k(() => oa(q())), s = k(() => ya(q(), J().method)), c = k(() => ba(q(), J().method)), l = () => q().phase === "orchestrator" ? J().agents.orchestrator ?? J().agents.experiment : q().phase === "verification" && J().agents.verification ? J().agents.verification : J().agents.experiment, u = () => au.find((e) => e.id === l().provider);
	var d = $s(), f = d.firstChild, p = f.firstChild, m = p.firstChild, h = m.firstChild, g = h.nextSibling, _ = g.nextSibling, v = _.nextSibling, y = v.nextSibling, b = m.nextSibling, x = p.nextSibling, ee = x.firstChild, te = ee.nextSibling, S = f.nextSibling, C = S.nextSibling, ne = C.firstChild, re = C.nextSibling, ie = re.firstChild.nextSibling, ae = ie.firstChild, oe = ae.nextSibling, se = re.nextSibling, ce = se.nextSibling;
	return B(g, () => q().status || "Draft"), B(m, j(N, {
		get when() {
			return u();
		},
		children: (e) => (() => {
			var t = ec();
			return P(() => ({
				e: e().image,
				t: e().name
			}), ({ e, t: n }, r) => {
				e !== r?.e && L(t, "src", e), n !== r?.t && L(t, "alt", n);
			}), t;
		})()
	}), _), B(m, () => Gu(l()), v), B(m, (() => {
		var e = F(() => !!l().effort);
		return () => e() ? F(() => " · " + no(l().effort)) : void 0;
	})(), y), B(y, () => W().elapsed), B(b, () => J().objective), x._$$click = () => Ql(dl[n()], n()), B(x, (() => {
		var e = F(() => !!r());
		return () => e() ? tc() : void 0;
	})(), ee), B(x, () => G() || dl[n()], te), B(d, (() => {
		var e = F(() => !!q().message);
		return () => e() ? (() => {
			var e = vs();
			return B(e, () => q().message), e;
		})() : void 0;
	})(), S), B(S, (() => {
		var t = F(() => !!a());
		return () => t() ? [(() => {
			var e = nc(), t = e.firstChild, n = t.firstChild.nextSibling.firstChild, r = n.nextSibling, i = t.nextSibling, a = i.firstChild.nextSibling, s = a.firstChild, c = s.nextSibling, l = i.nextSibling, u = l.nextSibling;
			return B(n, () => fl(q().score?.mean)), B(r, () => J().method.unit), B(e, (() => {
				var e = F(() => W().gain !== "—");
				return () => e() ? (() => {
					var e = ac(), t = e.firstChild, n = t.nextSibling;
					return B(e, j(Z, { get name() {
						return J().method.direction === "minimize" ? "fall" : "rise";
					} }), t), B(e, () => W().gain, n), e;
				})() : void 0;
			})(), i), B(a, () => fl(q().initial?.mean), s), B(a, () => J().method.unit, c), B(e, (() => {
				var e = F(() => J().method.target != null);
				return () => e() ? (() => {
					var e = oc(), t = e.firstChild.nextSibling, n = t.firstChild, r = n.nextSibling;
					return B(t, () => fl(J().method.target), n), B(t, () => J().method.unit, r), e;
				})() : void 0;
			})(), l), B(e, (() => {
				var e = F(() => !!na(J().method));
				return () => e() ? [j(N, {
					get when() {
						return ta(J().method);
					},
					get children() {
						var e = sc();
						return B(e.firstChild.nextSibling, () => ma(o()?.checks)), e;
					}
				}), (() => {
					var e = cc();
					return B(e.firstChild.nextSibling, () => pa(o()?.qualitative)), e;
				})()] : void 0;
			})(), u), e;
		})(), j(sd, { get focused() {
			return e();
		} })] : [(() => {
			var e = rc(), t = e.firstChild, n = t.firstChild, r = n.nextSibling, i = r.firstChild, a = t.nextSibling, o = a.firstChild.nextSibling, c = a.nextSibling, l = c.firstChild.nextSibling;
			return B(n, () => s().label), B(i, () => s().primary), B(r, (() => {
				var e = F(() => !!s().primaryUnit);
				return () => e() ? (() => {
					var e = Ro();
					return B(e, () => s().primaryUnit), e;
				})() : void 0;
			})(), null), B(e, (() => {
				var e = F(() => !!s().delta);
				return () => e() ? (() => {
					var e = lc();
					return B(e, () => s().delta), e;
				})() : void 0;
			})(), a), B(o, () => s().baseline), B(e, (() => {
				var e = F(() => !!(s().secondaryLabel && s().secondaryValue));
				return () => e() ? (() => {
					var e = uc(), t = e.firstChild, n = t.nextSibling;
					return B(t, () => s().secondaryLabel), B(n, () => s().secondaryValue), e;
				})() : void 0;
			})(), c), B(l, () => s().target), P(() => z(s().isTextState ? "score score-state" : "score"), (e, t) => {
				R(r, e, t);
			}), e;
		})(), (() => {
			var e = ic();
			return B(e, (() => {
				var e = F(() => !!ca(q()));
				return () => e() ? j(ld, {
					get evaluation() {
						return o();
					},
					compact: !0
				}) : (() => {
					var e = Po();
					return B(e, () => s().waitingMessage), e;
				})();
			})()), e;
		})()];
	})()), B(d, (() => {
		var e = F(() => !!(i() === "hybrid" && o()?.qualitative));
		return () => e() ? (() => {
			var e = dc();
			return B(e, j(ld, {
				get evaluation() {
					return { qualitative: o()?.qualitative };
				},
				compact: !0
			})), e;
		})() : void 0;
	})(), C), B(C, j(M, {
		each: cd,
		children: (e) => (() => {
			var t = ms(), n = t.firstChild, r = n.nextSibling;
			return t._$$click = () => Ql(e.name, e.name.toLowerCase()), B(t, j(Z, { get name() {
				return e.icon;
			} }), n), B(t, () => e.name, r), P(() => !!G(), (e) => {
				L(t, "disabled", e);
			}), t;
		})()
	}), ne), ne._$$click = () => {
		confirm("Archive this objective and keep its history?") && Ql("Archive", "archive");
	}, B(ne, j(Z, { name: "archive" })), B(ie, () => q().count, ae), B(ie, () => J().budget.experiments, oe), B(d, (() => {
		var e = F(() => !!(r() || q().pending));
		return () => e() ? (() => {
			var e = fc(), t = e.firstChild, n = t.nextSibling, r = n.nextSibling;
			return B(t, (() => {
				var e = F(() => !!q().pending);
				return () => e() ? "#" + (q().count + 1) : "—";
			})()), B(n, () => c().title), B(r, () => c().state), e;
		})() : void 0;
	})(), se), B(d, j(M, {
		get each() {
			return bl();
		},
		keyed: (e) => e.id,
		get fallback() {
			return F(() => !!r())() ? null : pc();
		},
		children: (e) => (() => {
			var n = mc(), r = n.firstChild, i = r.nextSibling, o = i.nextSibling, s = o.nextSibling;
			return n._$$click = () => Ql("Iteration " + e().id, "experiment", "show", String(e().id)), n.addEventListener("blur", () => t(void 0)), n.addEventListener("focus", () => {
				a() && t(e().id);
			}), B(r, () => e().id, null), B(i, () => e().hypothesis), B(o, () => e().outcome), B(s, () => ga(e(), J().method)), P(() => ({
				e: "iteration-" + e().id,
				t: !!G(),
				a: z(e().outcome)
			}), ({ e, t, a: r }, i) => {
				e !== i?.e && L(n, "id", e), t !== i?.t && L(n, "disabled", t), R(o, r, i?.a);
			}), n;
		})()
	}), ce), P(() => ({
		e: U(r()),
		t: i(),
		a: z(q().status),
		o: z(r() ? "stop" : "primary"),
		i: !!G(),
		n: !!G() || r()
	}), ({ e, t, a: n, o: r, i, n: a }, o) => {
		e !== o?.e && L(d, "data-running", e), t !== o?.t && L(d, "data-mode", t), R(h, n, o?.a), R(x, r, o?.o), i !== o?.i && L(x, "disabled", i), a !== o?.n && L(ne, "disabled", a);
	}), d;
}
var dd = (e, t) => fl(e) + " " + t + (e === 1 ? "" : "s");
function fd(e) {
	let t = () => e.plan.method, n = () => So(e.plan);
	var r = hc(), i = r.firstChild, a = i.nextSibling, o = a.firstChild.nextSibling, s = o.firstChild, c = o.nextSibling.nextSibling, l = c.nextSibling.nextSibling, u = l.firstChild, d = u.nextSibling, f = d.nextSibling, p = l.nextSibling, m = p.nextSibling, h = m.nextSibling, g = h.nextSibling, _ = g.nextSibling, v = _.nextSibling, y = a.nextSibling, b = y.firstChild, x = b.nextSibling;
	return B(i, () => e.plan.objective), B(s, j(M, {
		each: Ha,
		children: (e) => {
			let t = () => n()[e], r = () => bu(t().provider);
			var i = gc(), a = i.firstChild, o = a.nextSibling, s = o.firstChild, c = s.nextSibling;
			return L(i, "data-review-role", e), B(a, () => Ua[e].label), B(o, j(N, {
				get when() {
					return r();
				},
				children: (e) => (() => {
					var t = _c();
					return P(() => e().image, (e) => {
						L(t, "src", e);
					}), t;
				})()
			}), s), B(o, () => Su(t()), c), i;
		}
	})), B(c, () => da(t())), B(l, () => dd(e.plan.budget.experiments, "iteration"), u), B(l, () => dd(e.plan.budget.seconds, "second"), d), B(l, (() => {
		var t = F(() => e.plan.budget.cost_usd != null);
		return () => t() ? F(() => " · $" + fl(e.plan.budget.cost_usd)) : void 0;
	})(), f), B(a, (() => {
		var e = F(() => !!ea(t()));
		return () => e() ? [vc(), (() => {
			var e = yc(), n = e.firstChild, r = n.nextSibling;
			return B(e, () => dd(t().samples, "sample"), n), B(e, () => dd(t().warmups, "warmup"), r), e;
		})()] : void 0;
	})(), p), B(a, (() => {
		var e = F(() => !!t().setup);
		return () => e() ? [bc(), (() => {
			var e = xc();
			return B(e.firstChild, () => t().setup), e;
		})()] : void 0;
	})(), m), B(a, (() => {
		var e = F(() => !!ea(t()));
		return () => e() ? [Sc(), (() => {
			var e = xc();
			return B(e.firstChild, () => t().metric), e;
		})()] : void 0;
	})(), h), B(g, j(M, {
		get each() {
			return t().checks;
		},
		fallback: "None",
		children: (e) => (() => {
			var t = Bo();
			return B(t, e), t;
		})()
	})), B(a, (() => {
		var e = F(() => !!na(t()));
		return () => e() ? [
			Cc(),
			(() => {
				var e = wc();
				return B(e.firstChild, j(M, {
					get each() {
						return t().rubric.criteria;
					},
					children: (e) => (() => {
						var t = Qs();
						return B(t, e), t;
					})()
				})), e;
			})(),
			j(N, {
				get when() {
					return t().rubric?.instructions?.trim();
				},
				get children() {
					return [Tc(), (() => {
						var e = Ec();
						return B(e, () => t().rubric.instructions), e;
					})()];
				}
			})
		] : void 0;
	})(), _), B(v, j(M, {
		get each() {
			return t().protect;
		},
		fallback: "None",
		children: (e) => (() => {
			var t = Bo();
			return B(t, e), t;
		})()
	})), B(r, (() => {
		var e = F(() => !!(t().rationale && t().rationale !== "User supplied"));
		return () => e() ? (() => {
			var e = vs();
			return B(e, () => t().rationale), e;
		})() : void 0;
	})(), y), B(b, j(Z, { name: "down" }), null), B(x, () => JSON.stringify(e.plan, null, 2)), r;
}
function pd(e) {
	let t = () => e.detail.record, n = () => sa(t()), r = () => ga(t(), e.method), i = () => {
		let e = t().reason?.trim() ?? "", r = n()?.qualitative?.summary?.trim() ?? "";
		return e && e !== r ? e : "";
	};
	var a = Dc(), o = a.firstChild, s = o.nextSibling, c = s.firstChild, l = c.nextSibling, u = l.nextSibling, d = s.nextSibling, f = d.nextSibling, p = f.nextSibling, m = p.nextSibling;
	return B(o, () => t().hypothesis), B(c, () => t().outcome), B(s, (() => {
		var e = F(() => r() !== "—");
		return () => e() ? (() => {
			var e = Oc();
			return B(e, r), e;
		})() : void 0;
	})(), l), B(s, (() => {
		var e = F(() => !!(t().reading?.samples && t().reading.samples.length > 1));
		return () => e() ? (() => {
			var e = kc();
			return B(e, () => t().reading.samples.map((e) => fl(e)).join(", "), null), e;
		})() : void 0;
	})(), u), B(a, (() => {
		var e = F(() => !!i());
		return () => e() ? (() => {
			var e = Ac();
			return B(e, i), e;
		})() : void 0;
	})(), d), B(a, (() => {
		var e = F(() => !!(n()?.checks?.results.length || n()?.qualitative));
		return () => e() ? (() => {
			var e = jc();
			return B(e, j(ld, {
				get evaluation() {
					return n();
				},
				compact: !1
			})), e;
		})() : void 0;
	})(), f), B(a, (() => {
		var t = F(() => !!(e.detail.rationale || e.detail.expected));
		return () => t() ? (() => {
			var t = Mc(), n = t.firstChild, r = n.nextSibling;
			return B(t, (() => {
				var t = F(() => !!e.detail.rationale);
				return () => t() ? [Nc(), (() => {
					var t = Pc();
					return B(t, () => e.detail.rationale), t;
				})()] : void 0;
			})(), n), B(t, (() => {
				var t = F(() => !!e.detail.expected);
				return () => t() ? [Fc(), (() => {
					var t = Pc();
					return B(t, () => e.detail.expected), t;
				})()] : void 0;
			})(), r), t;
		})() : void 0;
	})(), p), B(a, (() => {
		var t = F(() => !!e.detail.report?.trim());
		return () => t() ? [Ic(), (() => {
			var t = Lc();
			return B(t, () => e.detail.report), t;
		})()] : void 0;
	})(), m), P(() => z(t().outcome), (e, t) => {
		R(c, e, t);
	}), a;
}
function md() {
	let e = k(() => Va(K()?.text ?? "")), [t, n] = A(0), [r, i] = A(/* @__PURE__ */ new Set()), [a, o] = A(!1), [s, c] = A(!1), l = () => e().at(t()), u = k(() => e().reduce((e, t) => ({
		added: e.added + t.added,
		removed: e.removed + t.removed
	}), {
		added: 0,
		removed: 0
	})), d = () => q().best === K()?.apply, f = () => ua(q(), K()?.apply), p = k(() => oa(q())), m = () => (!ea(J().method) || na(J().method)) && !!(p()?.checks?.results.length || p()?.qualitative);
	var h = Rc(), g = h.firstChild, _ = g.firstChild, v = _.nextSibling, y = v.firstChild, b = g.nextSibling, x = b.nextSibling, ee = x.nextSibling, te = ee.firstChild, S = te.firstChild, C = S.firstChild, ne = C.nextSibling, re = ne.nextSibling, ie = re.nextSibling, ae = S.nextSibling;
	return _._$$click = Zl, B(_, j(Z, { name: "back" })), B(y, () => J().objective), B(v, (() => {
		var e = F(() => !!d());
		return () => e() ? (() => {
			var e = zc();
			return B(e, () => va(q(), J().method, W()?.gain)), e;
		})() : Bc();
	})(), null), B(g, (() => {
		var e = F(() => !(K()?.applied || q().applied_revision === K()?.apply));
		return () => e() ? F(() => F(() => !!d())() ? F(() => F(() => !!f())() ? F(() => F(() => !s())() ? (() => {
			var e = Uc();
			return e._$$click = () => c(!0), P(() => !!G(), (t) => {
				L(e, "disabled", t);
			}), e;
		})() : (() => {
			var e = Wc();
			return e._$$click = () => c(!1), P(() => !!G(), (t) => {
				L(e, "disabled", t);
			}), e;
		})()) : void 0) : (() => {
			var e = Hc();
			return e._$$click = () => {
				o(!1), n(0), i(/* @__PURE__ */ new Set()), c(!1), Ql("Review changes", "diff");
			}, P(() => !!G(), (t) => {
				L(e, "disabled", t);
			}), e;
		})()) : Vc();
	})(), null), B(h, (() => {
		var t = F(() => !!(s() && !K()?.applied && f()));
		return () => t() ? (() => {
			var t = Gc(), n = t.firstChild, i = n.firstChild.nextSibling, a = i.nextSibling.nextSibling, o = a.nextSibling.nextSibling, s = n.nextSibling;
			return B(n, () => dd(e().length, "file"), i), B(a, () => W()?.project), B(n, (() => {
				var t = F(() => e().length > 1 && r().size < e().length);
				return () => t() ? [
					" ",
					"· ",
					F(() => e().length - r().size),
					" unviewed"
				] : void 0;
			})(), o), s._$$click = () => {
				let e = K()?.apply;
				e && Ql("Apply", "apply", "--expected", e);
			}, B(s, () => G() || "Confirm apply"), P(() => !!G(), (e) => {
				L(s, "disabled", e);
			}), t;
		})() : void 0;
	})(), b), B(h, (() => {
		var e = F(() => !!hl());
		return () => e() ? (() => {
			var e = Kc();
			return B(e, hl), e;
		})() : void 0;
	})(), x), B(h, (() => {
		var e = F(() => !!(d() && m()));
		return () => e() ? (() => {
			var e = qc(), t = e.firstChild, n = t.nextSibling;
			return B(t, j(Z, { name: "down" }), null), B(n, j(ld, {
				get evaluation() {
					return p();
				},
				compact: !1
			})), e;
		})() : void 0;
	})(), ee), B(ee, (() => {
		var i = F(() => e().length > 1);
		return () => i() ? (() => {
			var i = Jc(), a = i.firstChild, o = a.firstChild, s = o.firstChild, c = o.nextSibling, l = c.nextSibling, d = a.nextSibling, f = d.firstChild, p = f.nextSibling;
			return B(o, () => dd(e().length, "file"), s), B(c, () => u().added, null), B(l, () => u().removed, null), B(d, () => r().size, f), B(d, () => e().length, p), B(i, j(M, {
				get each() {
					return e();
				},
				children: (e, i) => (() => {
					var a = Yc(), o = a.firstChild;
					return a._$$click = () => {
						n(i()), document.querySelector(".patch-scroll")?.scrollTo(0, 0);
					}, B(a, j(Z, { get name() {
						return r().has(i()) ? "check" : "file";
					} }), o), B(o, () => e.path), P(() => ({
						e: U(i() === t()),
						t: e.path
					}), ({ e, t }, n) => {
						e !== n?.e && L(a, "aria-current", e), t !== n?.t && L(a, "title", t);
					}), a;
				})()
			}), null), i;
		})() : void 0;
	})(), te), B(C, () => l().path), B(ne, () => l().added, null), B(re, () => l().removed, null), ie._$$click = () => o(!a()), B(S, (() => {
		var n = F(() => e().length > 1);
		return () => n() ? (() => {
			var e = Xc(), n = e.firstChild;
			return n.addEventListener("change", (e) => {
				let n = new Set(r());
				e.currentTarget.checked ? n.add(t()) : n.delete(t()), i(n);
			}), P(() => r().has(t()), (e) => {
				n.checked = e;
			}), e;
		})() : void 0;
	})(), null), B(ae, (() => {
		var e = F(() => !a() && l().rows.length < 5e3);
		return () => e() ? (() => {
			var e = Zc();
			return B(e, j(M, {
				get each() {
					return l().rows;
				},
				children: (e) => (() => {
					var t = Qc(), n = t.firstChild, r = n.nextSibling, i = r.nextSibling;
					return B(n, () => e.before), B(r, () => e.after), B(i, () => e.line), P(() => z(e.kind), (e, n) => {
						R(t, e, n);
					}), t;
				})()
			})), e;
		})() : (() => {
			var e = Lc();
			return B(e, () => l().section), e;
		})();
	})()), P(() => ({
		e: K()?.apply?.toString(),
		t: l().path,
		a: U(a())
	}), ({ e, t, a: n }, r) => {
		e !== r?.e && L(y, "title", e), t !== r?.t && L(C, "title", t), n !== r?.a && L(ie, "aria-pressed", n);
	}), h;
}
function hd() {
	var e = $c(), t = e.firstChild;
	return e.addEventListener("cancel", Zl), gi(() => (e) => {
		Sr(() => e.showModal());
	}, e), B(e, (() => {
		var e = F(() => !K()?.apply);
		return () => e() ? [
			" ",
			(() => {
				var e = el(), t = e.firstChild, n = t.nextSibling;
				return B(t, () => K()?.title), n._$$click = Zl, e;
			})(),
			j(N, {
				get when() {
					return K()?.plan;
				},
				get fallback() {
					return j(N, {
						get when() {
							return K()?.experiment;
						},
						get fallback() {
							var e = Lc();
							return B(e, () => K()?.text), e;
						},
						children: (e) => j(pd, {
							get detail() {
								return e();
							},
							get method() {
								return J().method;
							}
						})
					});
				},
				children: (e) => j(fd, { get plan() {
					return e();
				} })
			}),
			j(N, {
				get when() {
					return hl();
				},
				get children() {
					var e = Kc();
					return B(e, hl), e;
				}
			}),
			(() => {
				var e = tl();
				return B(e, (() => {
					var e = F(() => !!(K()?.digest && K()?.digest !== q().approved));
					return () => e() ? [(() => {
						var e = nl();
						return e._$$click = () => {
							let e = prompt("What should the verifier change?");
							e && Ql("Revising", "revise", e);
						}, P(() => !!G(), (t) => {
							L(e, "disabled", t);
						}), e;
					})(), (() => {
						var e = rl();
						return e._$$click = () => {
							let e = K()?.digest;
							if (e) return Ql("Approve", "approve", e);
						}, B(e, () => G() || "Approve plan"), P(() => !!G(), (t) => {
							L(e, "disabled", t);
						}), e;
					})()] : void 0;
				})()), e;
			})()
		] : j(md, {});
	})(), t), P(() => ({
		e: z(K()?.apply ? "review-window" : ""),
		t: K()?.title
	}), ({ e: t, t: n }, r) => {
		R(e, t, r?.e), n !== r?.t && L(e, "aria-label", n);
	}), e;
}
var gd = /* @__PURE__ */ new Set([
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
function _d() {
	let e = document.querySelector(".mast"), t = { inset: -1 }, n = new ResizeObserver(() => {
		let n = e.querySelector(".mast-actions"), r = n ? Math.ceil(innerWidth - n.getBoundingClientRect().left) : 0;
		r !== t.inset && (t.inset = r, Y?.("set_header_inset", { inset: r }));
	});
	return n.observe(e.querySelector("b")), n;
}
function vd() {
	return Sr(() => {
		let e = new AbortController(), t = {
			capture: !0,
			signal: e.signal
		}, n = document.documentElement;
		Y && (n.classList.add("native"), n.classList.toggle("mac", navigator.platform.startsWith("Mac")), document.addEventListener("keydown", (e) => {
			(e.metaKey || e.ctrlKey) && !$() && e.key.toLowerCase() === "o" && (e.preventDefault(), ql());
		}, t)), document.addEventListener("pointerdown", () => n.classList.add("pointer-focus"), t), document.addEventListener("keydown", (e) => {
			e.key === "," && (e.metaKey || e.ctrlKey) && !K() && !xl() ? (e.preventDefault(), document.querySelector(".settings-button")?.focus(), yu("General")) : e.key === "Escape" && $() && !document.querySelector(".setting-options") && fu(""), (gd.has(e.key) || e.target instanceof Element && e.target.matches("[role=\"combobox\"]")) && n.classList.remove("pointer-focus");
		}, t);
		let r = Y && n.classList.contains("mac") ? _d() : null;
		Yl().finally(() => {
			e.signal.aborted || Qu(e.signal);
		});
		let i = setInterval(() => {
			document.hidden || G() || xl() || W() === null || Yl();
		}, 2e3);
		return () => {
			clearInterval(i), r?.disconnect(), e.abort(), n.classList.remove("pointer-focus");
		};
	}), [
		(() => {
			var e = il(), t = e.firstChild, n = t.firstChild, r = t.nextSibling, i = r.firstChild;
			return B(t, j(ka, {}), n), B(r, (() => {
				var e = F(() => !$());
				return () => e() ? Y ? F(() => F(() => !!(W() || _l()))() ? [(() => {
					var e = ol();
					return e._$$click = () => {
						mu({ sidebar: !Tl() });
					}, B(e, j(Z, { name: "sidebar" })), P(() => U(Tl()), (t) => {
						L(e, "aria-expanded", t);
					}), e;
				})(), (() => {
					var e = sl(), t = e.firstChild, n = t.nextSibling;
					return B(e, j(Z, { name: "folder" }), t), B(e, j(Tu, {
						id: "repo-menu",
						label: "Switch repository",
						get value() {
							return Cl().find((e) => e.selected)?.path ?? "";
						},
						get displayValue() {
							return W()?.project || "Open repository";
						},
						get disabled() {
							return xl() || !!G();
						},
						get items() {
							return [...Dl().map((e) => ({
								id: e.path,
								name: Ol(e.path) ?? e.path,
								description: e.objective ? [e.status, e.gain && e.gain !== "—" ? e.gain : ""].filter(Boolean).join(" · ") : void 0
							})), {
								id: "",
								name: "Open repository…"
							}];
						},
						onPick: (e) => {
							e && Cl().some((t) => t.selected && t.path === e) || ql(e);
						}
					}), n), e;
				})()] : void 0) : (() => {
					var e = cl(), t = e.firstChild, n = t.nextSibling;
					return B(e, j(Z, { name: "folder" }), t), B(t, () => W()?.project), B(n, (() => {
						var e = F(() => !!_l());
						return () => e() ? "Offline" : W() ? "Local" : "Connecting";
					})()), P(() => z(_l() ? "connection offline" : "connection"), (e, t) => {
						R(n, e, t);
					}), e;
				})() : void 0;
			})(), i), i._$$click = () => {
				$() ? fu("") : yu("General");
			}, B(i, j(Z, { name: "settings" })), P(() => ({
				e: Y && navigator.platform.startsWith("Mac") ? "false" : "deep",
				t: U(!!$()),
				a: xl()
			}), ({ e: t, t: n, a: r }, a) => {
				t !== a?.e && L(e, "data-tauri-drag-region", t), n !== a?.t && L(i, "aria-pressed", n), r !== a?.a && L(i, "disabled", r);
			}), e;
		})(),
		F(() => F(() => !!$())() ? j(Iu, {}) : void 0),
		(() => {
			var e = al(), t = e.firstChild, n = t.firstChild, r = n.nextSibling;
			return B(e, (() => {
				var e = F(() => !!(Y && Cl().length > 0));
				return () => e() ? j(Kl, {}) : void 0;
			})(), t), B(t, (() => {
				var e = F(() => !!(_l() || hl()));
				return () => e() ? (() => {
					var e = Kc();
					return B(e, () => _l() || hl()), e;
				})() : void 0;
			})(), n), B(t, (() => {
				var e = F(() => !!W());
				return () => e() ? [j(N, {
					get when() {
						return J();
					},
					get fallback() {
						return j(ad, {});
					},
					get children() {
						return j(ud, {});
					}
				}), j(N, {
					get when() {
						return K();
					},
					get children() {
						return j(hd, {});
					}
				})] : j(N, {
					get when() {
						return Y && W() === null;
					},
					get fallback() {
						return ul();
					},
					get children() {
						var e = ll(), t = e.firstChild, n = t.nextSibling, r = n.firstChild, i = r.nextSibling;
						return B(e, j(Ba, { get paused() {
							return !Q().animate || !!$();
						} }), t), n._$$click = () => ql(), B(n, j(Z, { name: "folder" }), r), B(i, () => navigator.platform.startsWith("Mac") ? "⌘ O" : "Ctrl O"), P(() => xl(), (e) => {
							L(n, "disabled", e);
						}), e;
					}
				});
			})(), r), P(() => ({
				e: !!$(),
				t: z(Q().wrap ? "workspace" : "workspace nowrap")
			}), ({ e: t, t: n }, r) => {
				t !== r?.e && L(e, "hidden", t), R(e, n, r?.t);
			}), e;
		})()
	];
}
$r(vd, document.querySelector("main")), ti([
	"click",
	"mousedown",
	"mousemove",
	"keydown",
	"input",
	"pointermove"
]);
