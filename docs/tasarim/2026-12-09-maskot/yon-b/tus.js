// Tuş v2 (yön B): model + 4 hareket kalıbı + kare(t) sahnesi. Tek modül; pafta ve HF sahnesi aynı dosyayı kullanır.
// Gerekir: window.THREE, window.MaskotYuz (ortak/yuz.js). Renk yalnız --maskot-* belirtecinden. Saf: durum yalnız t'den.
(function(){
const T = window.THREE;
const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const renk = n => { const v = css(n); if (!v) throw new Error("Belirteç yok: " + n); return new T.Color(v); };
const sinir = (v, a, b) => Math.min(b, Math.max(a, v));
const yavas = u => 1 - Math.pow(1 - sinir(u, 0, 1), 3);
const geriTasan = u => { u = sinir(u, 0, 1); const c = 1.7; return 1 + (c + 1)*Math.pow(u - 1, 3) + c*Math.pow(u - 1, 2); };

// Ön profil ISO Enter tuşu: üst omuz sola taşar (siluet imzası), üste doğru hafif daralır.
function enterGeo(){
  const xL = -.6, xR = .6, xO = -.95, yB = -.72, yS = .14, yT = .74, r = .2, ri = .16, derin = 1.05;
  const s = new T.Shape();
  s.moveTo(xL + r, yB); s.lineTo(xR - r, yB); s.quadraticCurveTo(xR, yB, xR, yB + r);
  s.lineTo(xR, yT - r); s.quadraticCurveTo(xR, yT, xR - r, yT);
  s.lineTo(xO + r, yT); s.quadraticCurveTo(xO, yT, xO, yT - r);
  s.lineTo(xO, yS + r); s.quadraticCurveTo(xO, yS, xO + r, yS);
  s.lineTo(xL - ri, yS); s.quadraticCurveTo(xL, yS, xL, yS - ri);
  s.lineTo(xL, yB + r); s.quadraticCurveTo(xL, yB, xL + r, yB);
  const g = new T.ExtrudeGeometry(s, {depth: derin, bevelEnabled: true, bevelThickness: .14, bevelSize: .1, bevelSegments: 5, curveSegments: 8});
  g.translate(0, 0, -derin/2); g.computeBoundingBox();
  const p = g.attributes.position, y0 = g.boundingBox.min.y, y1 = g.boundingBox.max.y;
  for (let i = 0; i < p.count; i++) { const k = 1 - .16*(p.getY(i) - y0)/(y1 - y0); p.setX(i, p.getX(i)*k); p.setZ(i, p.getZ(i)*k); }
  return g;
}
function plakaGeo(w, h, r){
  const s = new T.Shape();
  s.moveTo(-w/2 + r, -h/2); s.lineTo(w/2 - r, -h/2); s.quadraticCurveTo(w/2, -h/2, w/2, -h/2 + r); s.lineTo(w/2, h/2 - r);
  s.quadraticCurveTo(w/2, h/2, w/2 - r, h/2); s.lineTo(-w/2 + r, h/2); s.quadraticCurveTo(-w/2, h/2, -w/2, h/2 - r);
  s.lineTo(-w/2, -h/2 + r); s.quadraticCurveTo(-w/2, -h/2, -w/2 + r, -h/2);
  return new T.ExtrudeGeometry(s, {depth: .03, bevelEnabled: true, bevelThickness: .02, bevelSize: .02, bevelSegments: 3, curveSegments: 10});
}
// Arka kabuk: koyu kontur + dışta açık "çıkartma" halesi; gövde koyu zeminden ve mavi arayüzden ayrılır.
function kabuk(mesh, n, k){
  const m = new T.Mesh(mesh.geometry, new T.MeshBasicMaterial({color: renk(n), side: T.BackSide}));
  m.scale.setScalar(1 + k); mesh.add(m); return m;
}
function hale(mesh, k){ return kabuk(mesh, "--maskot-hale", k); }

// Model: pafta.js ctx'i (mat, kontur, yumusat, yuz) ile kurulur. poz(ad, t) paftada, pozUygula(p, t) harekette.
function yap(ctx){
  const Y = ctx.yuz;
  const kok = new T.Group(), tas = new T.Group(), ic = new T.Group();
  kok.add(tas); tas.add(ic); ic.position.y = .98;
  const govde = ctx.kontur(new T.Mesh(ctx.yumusat(enterGeo(), .5), ctx.mat("--maskot-govde")), .035); hale(govde, .085); ic.add(govde);
  for (const x of [-.3, .3]) { const a = ctx.kontur(new T.Mesh(new T.CapsuleGeometry(.12, .1, 6, 12), ctx.mat("--maskot-govde-golge")), .09);
    a.position.set(x, -.9, .05); a.rotation.z = Math.PI/2; a.scale.set(1, 1.2, 1.3); ic.add(a); }
  // Yüz plakası: ön yüzün eğimine yaslanır.
  const yuz = new T.Group(); yuz.position.set(.02, -.17, .71); yuz.rotation.x = -.08; ic.add(yuz);
  const plaka = new T.Mesh(plakaGeo(.98, .78, .2), ctx.mat("--maskot-plaka")); plaka.position.z = -.04; yuz.add(plaka);
  const gozler = [-1, 1].map(s => { const g = Y.goz({r: .115, sx: .78, sy: 1.75, tekParilti: true}); g.grup.position.set(s*.23, .06, .04); yuz.add(g.grup); return g; });
  const kaslar = [-1, 1].map(s => { const k = Y.kas({g: .19, y: .3, taraf: s}); k.grup.position.set(s*.24, .3, .05); yuz.add(k.grup); return k; });
  const agiz = Y.agiz({g: .19}); agiz.grup.position.set(0, -.2, .05); yuz.add(agiz.grup);
  // Tuş yazısı "⏎": omuzdaki sol üst köşede, gerçek tuşlardaki gibi.
  const yazi = new T.Group(); yazi.position.set(-.6, .5, .66); yazi.rotation.x = -.08; ic.add(yazi);
  const yMat = ctx.mat("--maskot-plaka");
  const dik = new T.Mesh(new T.CapsuleGeometry(.035, .16, 4, 8), yMat); dik.position.set(.13, .07, 0); yazi.add(dik);
  const yat = new T.Mesh(new T.CapsuleGeometry(.035, .22, 4, 8), yMat); yat.rotation.z = Math.PI/2; yat.position.set(.02, -.04, 0); yazi.add(yat);
  const uc = new T.Mesh(new T.ConeGeometry(.08, .13, 3), yMat); uc.rotation.z = Math.PI/2; uc.position.set(-.13, -.04, 0); uc.scale.z = .5; yazi.add(uc);
  // Kablo kuyruk: arka sağdan çıkıp yanda kıvrılır, ucunda fiş. Kontur/hale ayrı kalın tüple (ölçek kabuğu tüpte kayar).
  const egri = new T.CatmullRomCurve3([[.35, -.6, -.5], [.8, -.78, -.62], [1.18, -.66, -.45], [1.32, -.38, -.28], [1.2, -.14, -.22]].map(a => new T.Vector3(...a)));
  const tup = r => new T.TubeGeometry(egri, 40, r, 10, false);
  const kablo = new T.Mesh(tup(.055), ctx.mat("--maskot-govde-golge")); ic.add(kablo);
  kablo.add(new T.Mesh(tup(.085), new T.MeshBasicMaterial({color: renk("--maskot-kontur"), side: T.BackSide})));
  kablo.add(new T.Mesh(tup(.125), new T.MeshBasicMaterial({color: renk("--maskot-hale"), side: T.BackSide})));
  const fis = ctx.kontur(new T.Mesh(new T.CapsuleGeometry(.09, .12, 6, 12), ctx.mat("--maskot-govde-golge")), .2); hale(fis, .42);
  fis.position.copy(egri.getPoint(1)); fis.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), egri.getTangent(1)); ic.add(fis);
  const fisUc = new T.Mesh(new T.BoxGeometry(.11, .1, .05), ctx.mat("--maskot-plaka")); fisUc.position.y = .17; fis.add(fisUc);
  // Yüzen eller ve ikinci kenar ışığı (gövdeyle döner).
  const kollar = [-1, 1].map(s => { const pv = new T.Group(); pv.position.set(s*.92 + (s < 0 ? -.04 : 0), -.18, .3); ic.add(pv);
    const el = ctx.kontur(new T.Mesh(new T.SphereGeometry(.15, 20, 14), ctx.mat("--maskot-govde-golge")), .09); hale(el, .2); el.position.y = -.26; pv.add(el); return pv; });
  const kenar2 = new T.DirectionalLight(renk("--maskot-isik-kenar"), 1.6); kenar2.position.set(5, 3, -4); kok.add(kenar2);

  function pozUygula(p, t){
    Y.govde(kok, tas, p, t);
    gozler.forEach(g => g.uygula(p)); kaslar.forEach(k => k.uygula(p)); agiz.uygula(p);
    kollar.forEach((pv, i) => Y.kolAci(pv, i ? 1 : -1, p.kol[i], i === 1 && p.cene));
  }
  return {kok, pozUygula, poz: (ad, t) => pozUygula(window.MaskotYuz.IFADELER[ad], t)};
}

// Poz karışımı: sayılar doğrusal, ayrık alanlar (mutlu, agiz, cene) yarıda geçer.
function karis(a, b, k){
  const o = {};
  for (const n in a) { const x = a[n], y = b[n];
    o[n] = Array.isArray(x) ? x.map((v, i) => v + (y[i] - v)*k) : typeof x === "number" ? x + (y - x)*k : (k < .5 ? x : y); }
  return o;
}
const ayna = p => Object.assign({}, p, {egim: -p.egim, don: -p.don, bak: [-p.bak[0], p.bak[1]], kas: [p.kas[1], p.kas[0]], kasAci: [p.kasAci[1], p.kasAci[0]], kol: [p.kol[1], p.kol[0]]});

// 4 kalıp (MASKOT.md 10-12 + şaşkınlık). Girdi: önceki poz, yerel zaman u, ek (dy: düşüş payı 0..1, olcek, ayna). Çıktı: yeni poz.
const KALIP = {
  // Düş-ezil 0,4 sn: 0,28 sn serbest düşüş (uzayarak), değince ezilir, sönümlü geri esner.
  giris(p, u, ek){ const d = .28;
    ek.dy = u < d ? 1 - Math.pow(u/d, 2) : 0;
    const e = u < d ? .08*(u/d) : -.22*Math.exp(-(u - d)*12)*Math.cos((u - d)*24);
    return Object.assign({}, p, {ezil: p.ezil + e}); },
  // Eğ-sor 0,6 sn: yana yatış, tek kaş, küçük "o".
  merak(p, u, ek){ return karis(p, ek.ayna ? ayna(IF().merak) : IF().merak, geriTasan(u/.6)); },
  // Şaşkınlık 0,5 sn: kısa sıçrama, göz büyür, eller kalkar.
  saskin(p, u){ const q = karis(p, IF().saskin, geriTasan(u/.25));
    q.zipla += u < .3 ? .18*Math.sin(Math.PI*u/.3) : 0; return q; },
  // Zıpla-sevin 0,8 sn: iki zıplama, eller yukarı, kapalı gülen göz; sonra hafif sallanma.
  sevinc(p, u){ const q = karis(p, IF().sevinc, yavas(u/.15));
    if (u < .8) { const s = Math.abs(Math.sin(Math.PI*u/.4)); q.zipla += .34*s; q.ezil -= .14*Math.pow(1 - s, 6); }
    else q.egim += .06*Math.sin((u - .8)*Math.PI*2.2);
    return q; }
};
const IF = () => window.MaskotYuz.IFADELER;

// Sahne: tek WebGL tuvali yalnız görünme aralığında, maskot kutusu boyunda çizilir; aralık dışında gizli, çizim yok.
// plan: [{bas, son, x, y, w, h, ayna, cikis, kaliplar: [{ad, bas}]}] (x, y, w, h: CSS px, kutu = tuval).
function ctxYap(){
  // Not: ortak/pafta.js içindeki ctx ile aynı (toon, ters kabuk kontur, normal yumuşatma); hatta ortak modüle taşınır.
  const ton = new T.DataTexture(new Uint8Array([110, 190, 255]), 3, 1, T.RedFormat);
  ton.minFilter = ton.magFilter = T.NearestFilter; ton.needsUpdate = true;
  const ctx = {THREE: T, css, renk,
    mat: (n, o) => (o && o.parlak) ? new T.MeshBasicMaterial({color: renk(n)}) : new T.MeshToonMaterial({color: renk(n), gradientMap: ton}),
    kontur: (mesh, k) => { kabuk(mesh, "--maskot-kontur", k || .04); return mesh; },
    yumusat(geo, esik){
      geo.computeVertexNormals();
      const p = geo.attributes.position, n = geo.attributes.normal, gruplar = new Map(), yeni = new Float32Array(n.count*3);
      const anahtar = i => [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v*1e4)).join(",");
      for (let i = 0; i < p.count; i++) { const a = anahtar(i); (gruplar.get(a) || gruplar.set(a, []).get(a)).push(i); }
      const v = new T.Vector3(), w = new T.Vector3(), top = new T.Vector3();
      for (const liste of gruplar.values()) for (const i of liste) {
        v.fromBufferAttribute(n, i); top.set(0, 0, 0);
        for (const j of liste) { w.fromBufferAttribute(n, j); if (v.dot(w) >= esik) top.add(w); }
        top.normalize(); yeni.set([top.x, top.y, top.z], i*3);
      }
      geo.setAttribute("normal", new T.BufferAttribute(yeni, 3)); return geo; }};
  ctx.yuz = window.MaskotYuz.parca(ctx);
  return ctx;
}

function sahne(o){
  const tuval = o.tuval, plan = o.plan;
  const renderer = new T.WebGLRenderer({canvas: tuval, antialias: true, alpha: true, preserveDrawingBuffer: true});
  renderer.setPixelRatio(1); renderer.setClearColor(0x000000, 0);
  const scene = new T.Scene(), m = yap(ctxYap()), yer = new T.Group();
  yer.add(m.kok); scene.add(yer);
  scene.add(new T.HemisphereLight(renk("--maskot-isik"), renk("--maskot-zemin-isik"), 1.2));
  const ana = new T.DirectionalLight(renk("--maskot-isik"), 2.0); ana.position.set(2.5, 4, 6); scene.add(ana);
  const kenar = new T.DirectionalLight(renk("--maskot-isik-kenar"), 2.4); kenar.position.set(-5, 3, -4); scene.add(kenar);
  const kam = new T.PerspectiveCamera(22, 1, .1, 100);
  // Çerçeve: nötr kutu + zıplama/el payı; ayak tuvalin altına oturur.
  m.pozUygula(IF().notr, 0); m.kok.updateMatrixWorld(true);
  const kutu = new T.Box3().setFromObject(m.kok), boy = kutu.getSize(new T.Vector3()), mer = kutu.getCenter(new T.Vector3());
  const ust = kutu.max.y + .62, alt = kutu.min.y - .04, gen = boy.x + .2;

  function kare(t){
    const a = plan.find(p => t >= p.bas && t < p.son);
    if (!a) { tuval.style.visibility = "hidden"; return; }
    let p = IF().notr; const ek = {dy: 0, olcek: 1, ayna: !!a.ayna};
    const girisli = a.kaliplar.some(k => k.ad === "giris");
    for (const k of a.kaliplar) if (t >= k.bas) p = KALIP[k.ad](p, t - k.bas, ek);
    if (!girisli) ek.olcek *= geriTasan((t - a.bas)/.18);
    if (a.cikis) ek.olcek *= 1 - yavas((t - (a.son - .2))/.2);
    // Tuval kutusu: düşüşte yukarıdan iner (a.dusus px), ekran içinde kalır.
    const top = Math.round(a.y - (a.dusus || 0)*ek.dy);
    Object.assign(tuval.style, {visibility: "visible", left: a.x + "px", top: top + "px", width: a.w + "px", height: a.h + "px"});
    if (tuval.width !== a.w || tuval.height !== a.h) renderer.setSize(a.w, a.h, false);
    m.pozUygula(p, t);
    yer.scale.setScalar(Math.max(ek.olcek, .001));
    kam.aspect = a.w/a.h;
    const yar = Math.tan(T.MathUtils.degToRad(kam.fov/2));
    const d = Math.max((ust - alt)/2/yar, gen/2/(yar*kam.aspect)) + boy.z/2;
    const orta = (ust + alt)/2;
    kam.position.set(mer.x, orta, d); kam.lookAt(mer.x, orta, 0); kam.updateProjectionMatrix();
    renderer.render(scene, kam);
  }
  return {kare};
}
window.Tus = {yap, sahne, KALIP};
})();
