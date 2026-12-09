// Maskot paftası çizici: tek WebGL tuval, her [data-gorus] kutusuna bir görünüş (scissor).
// Maskot modülü yap(ctx) -> {kok, poz(ifade, t)}; poz saf: durum yalnız (ifade, t) ile kurulur.
(function(){
const T = window.THREE;
const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const renk = n => { const v = css(n); if (!v) throw new Error("Belirteç yok: " + n); return new T.Color(v); };

const IFADE_ADLARI = [["merak", "Merak / soru"], ["saskin", "Şaşkınlık"], ["sevinc", "Sevinç"], ["dusunme", "Düşünme"]];
// Pafta iskeleti: başlık, ön görünüş, 4 ifade, 160 px Reels köşesi, siluet.
function iskelet(b){
  const ifadeler = IFADE_ADLARI.map(([k, ad], i) =>
    `<div class="panel ifade" style="left:${60 + i*245}px" data-gorus data-ifade="${k}" data-pay="1.45"><div class="yazi">${ad}</div></div>`).join("");
  document.body.innerHTML = `<canvas id="gl" width="1080" height="1920"></canvas>
  <div class="ust"><div class="etiket">${b.etiket}</div><div class="ad">${b.ad}</div><div class="kisilik">${b.kisilik}</div>
    <div class="renkler">${b.renkler.map(n => `<i style="background:var(${n})" title="${n}"></i>`).join("")}</div></div>
  <div class="panel" id="on" data-gorus data-pay="1.22" data-don="-.32"><div class="yazi">Ön görünüş · nötr</div></div>
  ${ifadeler}
  <div class="panel alt" id="reels"><div class="yazi">Reels köşesi, gerçek ölçek</div>
    <div class="sahte-baslik">Bu istemi<br><b>kopyala</b></div><div class="sahte-kart"><s></s><s></s><s style="width:60%"></s></div>
    <div id="kucuk" data-gorus data-ifade="merak" data-pay="1.15"><div class="yazi">160 px</div></div></div>
  <div class="panel alt" id="silhuet" data-gorus data-silhuet data-pay="1.3"><div class="yazi">Siluet testi</div></div>`;
}

function kur(bilgi, yap){
  iskelet(bilgi);
  const tuval = document.getElementById("gl");
  const renderer = new T.WebGLRenderer({canvas: tuval, antialias: true, alpha: true, preserveDrawingBuffer: true});
  renderer.setPixelRatio(1); renderer.setSize(1080, 1920, false); renderer.setClearColor(0x000000, 0);
  const scene = new T.Scene();
  // Üç basamaklı çizgi-film gölgesi (toon): küçük boyda düz renk alanları okunur.
  const ton = new T.DataTexture(new Uint8Array([110, 190, 255]), 3, 1, T.RedFormat);
  ton.minFilter = ton.magFilter = T.NearestFilter; ton.needsUpdate = true;
  const konturlar = [];
  const ctx = {
    THREE: T, css, renk,
    mat(n, o){ o = o||{};
      if (o.parlak) return new T.MeshBasicMaterial({color: renk(n)});
      return new T.MeshToonMaterial({color: renk(n), gradientMap: ton}); },
    // Ters kabuk kontur: siluet kenarını koyu çizgiyle ayırır.
    kontur(mesh, k){
      const m = new T.Mesh(mesh.geometry, new T.MeshBasicMaterial({color: renk("--maskot-kontur"), side: T.BackSide}));
      m.scale.setScalar(1 + (k||.04)); mesh.add(m); konturlar.push(m); return mesh; },
    // Aynı konumdaki köşelerin normallerini ortalar (esik: kosinüs; altı keskin kenar kalır).
    yumusat(geo, esik){
      geo.computeVertexNormals();
      const p = geo.attributes.position, n = geo.attributes.normal, gruplar = new Map(), yeni = new Float32Array(n.count*3);
      const anahtar = i => [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v*1e4)).join(",");
      for (let i = 0; i < p.count; i++) { const a = anahtar(i); (gruplar.get(a) || gruplar.set(a, []).get(a)).push(i); }
      const v = new T.Vector3(), w = new T.Vector3(), top = new T.Vector3();
      for (const liste of gruplar.values()) for (const i of liste) {
        v.fromBufferAttribute(n, i); top.set(0, 0, 0);
        for (const j of liste) { w.fromBufferAttribute(n, j); if (v.dot(w) >= (esik ?? .3)) top.add(w); }
        top.normalize(); yeni.set([top.x, top.y, top.z], i*3);
      }
      geo.setAttribute("normal", new T.BufferAttribute(yeni, 3)); return geo; }
  };
  ctx.yuz = window.MaskotYuz.parca(ctx);
  const m = yap(ctx);
  scene.add(m.kok);
  scene.add(new T.HemisphereLight(renk("--metin"), renk("--zemin"), 1.2));
  const ana = new T.DirectionalLight(renk("--metin"), 2.0); ana.position.set(2.5, 4, 6); scene.add(ana);
  const kenar = new T.DirectionalLight(renk("--maskot-isik-kenar"), 2.4); kenar.position.set(-5, 3, -4); scene.add(kenar);
  const kam = new T.PerspectiveCamera(24, 1, .1, 100);

  // Çerçeve nötr pozdan bir kez ölçülür; ifadeler aynı ölçekte görünür.
  m.poz("notr", 0); m.kok.updateMatrixWorld(true);
  konturlar.forEach(k => k.visible = false);
  const kutu = new T.Box3().setFromObject(m.kok); konturlar.forEach(k => k.visible = true);
  const boy = kutu.getSize(new T.Vector3()), mer = kutu.getCenter(new T.Vector3());
  const siyah = new T.MeshBasicMaterial({color: renk("--silhuet")});

  renderer.setScissorTest(true);
  for (const el of document.querySelectorAll("[data-gorus]")) {
    const r = el.getBoundingClientRect();
    const x = Math.round(r.left), y = Math.round(1920 - r.bottom), w = Math.round(r.width), h = Math.round(r.height);
    renderer.setViewport(x, y, w, h); renderer.setScissor(x, y, w, h);
    const ifade = el.dataset.ifade || "notr", pay = +(el.dataset.pay || 1.3), sil = "silhuet" in el.dataset;
    m.poz(ifade, +(el.dataset.t || 0));
    m.kok.rotation.y += +(el.dataset.don || 0);
    kam.aspect = w / h;
    const yar = Math.tan(T.MathUtils.degToRad(kam.fov / 2));
    const d = Math.max(boy.y*pay/2/yar, boy.x*pay/2/(yar*kam.aspect)) + boy.z/2;
    kam.position.set(0, mer.y + boy.y*.12, d); kam.lookAt(0, mer.y - boy.y*.02, 0); kam.updateProjectionMatrix();
    scene.overrideMaterial = sil ? siyah : null; konturlar.forEach(k => k.visible = !sil);
    renderer.render(scene, kam);
  }
  window.__hazir = true;
}
window.Pafta = {kur, css};
})();
