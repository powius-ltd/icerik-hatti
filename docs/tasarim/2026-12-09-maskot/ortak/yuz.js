// Maskot ortak parçaları: ifade tablosu + göz, ağız, kaş. Renk yalnız CSS belirtecinden (ctx.mat).
(function(){
// Ortak ifade dili: her yön bu değerleri kendi gövdesine uygular.
// egim: gövde yan yatışı, don: sağa-sola dönüş, ezil: + uzar / - basılır, zipla: yerden yükseklik,
// gozAc: göz dikey ölçeği, mutlu: kapalı gülen göz, bak: bebek/göz kayması [x,y], bebek: bebek ölçeği,
// kas: [sol,sag] kaş yüksekliği (-1..1), kasAci: [sol,sag] kaş eğimi, agiz: ağız biçimi,
// kol: [sol,sag] kol kalkışı (0 aşağı, pi yukarı), cene: sağ el çenede.
const NOTR = {egim:0, don:0, ezil:0, zipla:0, gozAc:1, mutlu:false, bak:[0,0], bebek:1, kas:[0,0], kasAci:[0,0], agiz:"gulus", kol:[.35,.35], cene:false};
const IFADELER = {
  notr: NOTR,
  merak: Object.assign({}, NOTR, {egim:.2, don:-.12, gozAc:1.08, bak:[.5,.45], kas:[.9,-.1], kasAci:[.25,-.15], agiz:"o-kucuk", kol:[.3,.9]}),
  saskin: Object.assign({}, NOTR, {ezil:.12, zipla:.1, gozAc:1.32, bebek:.62, kas:[1,1], agiz:"o", kol:[2.2,2.2]}),
  sevinc: Object.assign({}, NOTR, {egim:-.06, ezil:-.07, zipla:.28, mutlu:true, kas:[.5,.5], agiz:"buyuk", kol:[2.6,2.6]}),
  dusunme: Object.assign({}, NOTR, {egim:-.14, don:.28, gozAc:.82, bak:[-.55,.7], kas:[-.3,.6], kasAci:[-.25,.2], agiz:"yamuk", kol:[.3,0], cene:true})
};

function parca(ctx){
  const T = ctx.THREE;
  // Göz: akli=false dolu koyu göz + parıltı (sevimli), akli=true beyaz göz + bebek (karakterli).
  function goz(o){
    const r = o.r, g = new T.Group(), acik = new T.Group(); g.add(acik);
    let bebek;
    if (o.akli) {
      const ak = new T.Mesh(new T.SphereGeometry(r, 32, 20), ctx.mat("--maskot-goz-aki"));
      ak.scale.set(o.sx||1, o.sy||1.1, .55); acik.add(ak);
      bebek = new T.Group(); bebek.position.z = r*.5; acik.add(bebek);
      const b = new T.Mesh(new T.SphereGeometry(r*.46, 24, 16), ctx.mat("--maskot-goz")); b.scale.set(1, 1.08, .4); bebek.add(b);
      const p = new T.Mesh(new T.SphereGeometry(r*.13, 12, 8), ctx.mat("--maskot-parlak", {parlak:true})); p.position.set(r*.16, r*.18, r*.2); bebek.add(p);
    } else {
      bebek = new T.Group(); acik.add(bebek);
      const b = new T.Mesh(new T.SphereGeometry(r, 32, 20), ctx.mat("--maskot-goz")); b.scale.set(o.sx||1, o.sy||1.25, .45); bebek.add(b);
      const p = new T.Mesh(new T.SphereGeometry(r*.3, 16, 10), ctx.mat("--maskot-parlak", {parlak:true})); p.position.set(r*.32, r*.5, r*.42); bebek.add(p);
      if (!o.tekParilti) { const p2 = new T.Mesh(new T.SphereGeometry(r*.13, 12, 8), ctx.mat("--maskot-parlak", {parlak:true})); p2.position.set(-r*.3, -r*.42, r*.42); bebek.add(p2); }
    }
    const kapali = new T.Mesh(new T.TorusGeometry(r*.72, r*.17, 10, 28, Math.PI), ctx.mat("--maskot-goz"));
    kapali.position.y = -r*.25; kapali.scale.z = .6; g.add(kapali);
    return {grup: g, uygula(p){
      acik.visible = !p.mutlu; kapali.visible = p.mutlu;
      acik.scale.y = p.gozAc;
      const k = o.akli ? r*.42 : r*.22;
      bebek.position.x = p.bak[0]*k; bebek.position.y = p.bak[1]*k;
      if (o.akli) bebek.scale.setScalar(p.bebek); else bebek.scale.set(1, 1, 1);
    }};
  }
  // Ağız: tek grup, biçime göre bir parça görünür.
  function agiz(o){
    const w = o.g, g = new T.Group(), m = ctx.mat(o.renk||"--maskot-goz"), parcalar = {};
    const ekle = (ad, mesh) => { parcalar[ad] = mesh; g.add(mesh); return mesh; };
    ekle("gulus", new T.Mesh(new T.TorusGeometry(w*.5, w*.085, 10, 28, Math.PI), m)).rotation.z = Math.PI;
    const buyuk = ekle("buyuk", new T.Group());
    const ic = new T.Mesh(new T.SphereGeometry(w*.55, 28, 14, 0, Math.PI*2, Math.PI/2, Math.PI/2), m); ic.scale.z = .35; buyuk.add(ic);
    const dil = new T.Mesh(new T.SphereGeometry(w*.24, 16, 10), ctx.mat(o.dil||"--maskot-agiz-ic")); dil.position.set(0, -w*.36, w*.06); dil.scale.set(1.2, .6, .4); buyuk.add(dil);
    ekle("o", new T.Mesh(new T.SphereGeometry(w*.24, 20, 14), m)).scale.set(1, 1.3, .35);
    ekle("o-kucuk", new T.Mesh(new T.SphereGeometry(w*.14, 16, 10), m)).scale.set(1, 1.15, .35);
    const sirit = ekle("sirit", new T.Mesh(new T.TorusGeometry(w*.42, w*.08, 10, 24, Math.PI*.62), m)); sirit.rotation.z = Math.PI*1.32; sirit.position.set(w*.05, w*.3, 0);
    const duz = ekle("yamuk", new T.Mesh(new T.CapsuleGeometry(w*.07, w*.42, 6, 12), m)); duz.rotation.z = Math.PI/2 - .3; duz.position.x = w*.12;
    return {grup: g, uygula(p){ for (const ad in parcalar) parcalar[ad].visible = ad === p.agiz; }};
  }
  // Kaş: yatay kapsül; taraf -1 sol, +1 sağ.
  function kas(o){
    const k = new T.Mesh(new T.CapsuleGeometry(o.g*.075, o.g*.5, 6, 12), ctx.mat(o.renk||"--maskot-goz"));
    k.scale.z = .6;
    const y0 = o.y;
    return {grup: k, uygula(p){
      const i = o.taraf < 0 ? 0 : 1;
      k.position.y = y0 + p.kas[i]*o.g*.42;
      k.rotation.z = Math.PI/2 + o.taraf*(p.kasAci[i] - .1); // + dış uç yukarı
    }};
  }
  // Gövde pozu: kok = konum/dönüş, tas = ayak hizasında ezilme pivotu. Saf: her çağrı sıfırdan kurar.
  function govde(kok, tas, p, t){
    const nefes = .015*Math.sin(t*Math.PI*1.2);
    kok.position.set(0, p.zipla, 0); kok.rotation.set(0, p.don, p.egim);
    const e = p.ezil + nefes; tas.scale.set(1 - e*.5, 1 + e, 1 - e*.5);
  }
  // Kol: omuzdaki pivot grubuna açı; taraf -1 sol, +1 sağ (izleyiciye göre).
  function kolAci(pivot, taraf, aci, cene){
    const p0 = pivot.userData.p0 || (pivot.userData.p0 = pivot.position.clone());
    pivot.position.copy(p0); pivot.rotation.set(0, 0, 0);
    if (cene) { pivot.position.z += .45; pivot.position.x -= taraf*.12; pivot.rotation.z = -taraf*2.6; pivot.rotation.x = .7; return; } // el çeneye
    pivot.rotation.z = taraf*aci;
  }
  return {goz, agiz, kas, govde, kolAci};
}
window.MaskotYuz = {IFADELER, parca};
})();
