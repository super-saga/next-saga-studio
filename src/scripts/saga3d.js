// @ts-nocheck
/* Hero Split Station in 3D and the reach-band globe. three r128 is pinned so
   lighting and colour match the approved design exactly. */
import * as THREE from 'three'

(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mk = () => { try { const r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.outputEncoding = THREE.sRGBEncoding; return r; } catch (e) { return null; } };
  const lin = hex => new THREE.Color(hex).convertSRGBToLinear();

  /* ---------- hero: Split Station in 3D ---------- */
  (() => {
    const stage = document.getElementById('stage'), renderer = mk(); if (!renderer) return;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    stage.prepend(renderer.domElement); renderer.domElement.setAttribute('aria-hidden', 'true');
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, .1, 100); cam.position.set(0, 0, 7);
    scene.add(new THREE.HemisphereLight(0xe6eeff, 0x0b0e14, .6));
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 4, 5); scene.add(key);
    const rim = new THREE.PointLight(0x4d86ff, 16, 12); rim.position.set(-3, -1.5, -2); scene.add(rim);
    const R = .84, r = .44, S0 = .24, depth = .42;
    const half = side => {
      const s = new THREE.Shape();
      if (side < 0) { s.moveTo(0, R); s.absarc(0, 0, R, Math.PI / 2, Math.PI * 1.5, false); s.lineTo(0, -r); s.absarc(0, 0, r, Math.PI * 1.5, Math.PI / 2, true); }
      else { s.moveTo(0, -R); s.absarc(0, 0, R, -Math.PI / 2, Math.PI / 2, false); s.lineTo(0, r); s.absarc(0, 0, r, Math.PI / 2, -Math.PI / 2, true); }
      const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: .05, bevelSize: .035, bevelSegments: 6, curveSegments: 64 });
      g.translate(0, 0, -depth / 2); return g;
    };
    const mint = new THREE.MeshPhysicalMaterial({ color: lin('#2f6bff'), metalness: .15, roughness: .22, clearcoat: 1, clearcoatRoughness: .1 });
    const pearl = new THREE.MeshPhysicalMaterial({ color: lin('#8fe3a9'), metalness: .05, roughness: .28, clearcoat: 1, clearcoatRoughness: .1 });
    const L = new THREE.Mesh(half(-1), mint), Rm = new THREE.Mesh(half(1), pearl);
    const mark = new THREE.Group(); mark.add(L, Rm); mark.scale.setScalar(1.3); scene.add(mark);
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(-4.5, -1.6, -1.8), new THREE.Vector3(-1.6, -.6, -1.2), new THREE.Vector3(0, 0, -1), new THREE.Vector3(1.6, .6, -1.2), new THREE.Vector3(4.5, 1.6, -1.8)]);
    const rail = new THREE.Mesh(new THREE.TubeGeometry(curve, 120, .03, 10, false), new THREE.MeshBasicMaterial({ color: lin('#4d86ff'), transparent: true, opacity: .55 }));
    scene.add(rail);
    const tok = new THREE.Mesh(new THREE.SphereGeometry(.06, 20, 20), new THREE.MeshBasicMaterial({ color: 0xffffff })); scene.add(tok);
    const size = () => { const w = stage.clientWidth, h = stage.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.position.z = cam.aspect < .8 ? 9 : 7.8; cam.updateProjectionMatrix(); if (still) frame(performance.now()); };
    let px = 0, py = 0, tx = 0, ty = 0;
    addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });
    const capR = document.getElementById('capR');
    const scrollT = () => { const b = stage.getBoundingClientRect(); return Math.min(1, Math.max(0, -b.top / (b.height * .7))); };
    const ease = x => 1 - Math.pow(1 - x, 4), t0 = performance.now();
    let shown = '';
    function frame(now) {
      const tt = (now - t0) / 1000, intro = still ? 1 : ease(Math.min(1, tt / 1.8)), close = still ? 0 : scrollT();
      const s = S0 * (1 - close), sp = (1 - intro) * 2.4;
      L.position.set(-sp * .6, s + sp * .5, 0); Rm.position.set(sp * .6, -s - sp * .5, 0);
      L.rotation.y = (1 - intro) * -1.2; Rm.rotation.y = (1 - intro) * 1.2;
      px += (tx - px) * .06; py += (ty - py) * .06;
      mark.rotation.y = -.35 + px * .9 + (still ? 0 : Math.sin(tt * .6) * .12) + close * .35;
      mark.rotation.x = .12 + py * .5; mark.position.y = still ? 0 : Math.sin(tt * .9) * .05;
      tok.position.copy(curve.getPoint(still ? .5 : (tt * .09) % 1));
      const key2 = close > .92 ? 'b' : 'a';
      if (key2 !== shown) { capR.textContent = capR.dataset[key2]; shown = key2; }
      renderer.render(scene, cam);
    }
    let vis = true;
    const loop = now => { if (!vis) return; frame(now); if (!still) requestAnimationFrame(loop); };
    new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !still) requestAnimationFrame(loop); }).observe(stage);
    new ResizeObserver(size).observe(stage); size();
    frame(performance.now()); stage.classList.add('live');
  })();

  /* ---------- reach: dotted network globe ---------- */
  (() => {
    const box = document.getElementById('globe'), renderer = mk(); if (!renderer) return;
    box.prepend(renderer.domElement); renderer.domElement.setAttribute('aria-hidden', 'true');
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 100); cam.position.set(0, 0, 4.3);
    const globe = new THREE.Group(); scene.add(globe);
    const N = 2600, pos = new Float32Array(N * 3), gold = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) { const y = 1 - (i / (N - 1)) * 2, rad = Math.sqrt(1 - y * y), th = gold * i; pos.set([Math.cos(th) * rad, y, Math.sin(th) * rad], i * 3); }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    globe.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: lin('#5d6a85'), size: .03, sizeAttenuation: true })));
    globe.add(new THREE.Mesh(new THREE.SphereGeometry(.985, 48, 48), new THREE.MeshBasicMaterial({ color: lin('#0f141e') })));
    const ll = (lat, lon, h = 1) => { const p = (90 - lat) * Math.PI / 180, q = (lon + 180) * Math.PI / 180; return new THREE.Vector3(-h * Math.sin(p) * Math.cos(q), h * Math.cos(p), h * Math.sin(p) * Math.sin(q)); };
    const cities = [[-6.2, 106.8], [1.35, 103.8], [3.14, 101.7], [-33.9, 151.2]];
    const mintC = lin('#4d86ff'), doneC = lin('#8fe3a9');
    const pins = cities.map(([a, o]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.03, 16, 16), new THREE.MeshBasicMaterial({ color: mintC })); m.position.copy(ll(a, o, 1.01)); globe.add(m);
      const ring = new THREE.Mesh(new THREE.RingGeometry(.04, .055, 32), new THREE.MeshBasicMaterial({ color: mintC, transparent: true, side: THREE.DoubleSide })); ring.position.copy(ll(a, o, 1.012)); ring.lookAt(ll(a, o, 2)); globe.add(ring); return ring; });
    const hub = ll(...cities[0]);
    const arcs = cities.slice(1).map(([a, o]) => {
      const end = ll(a, o), mid = hub.clone().add(end).multiplyScalar(.5), lift = 1 + hub.distanceTo(end) * .45;
      const c = new THREE.QuadraticBezierCurve3(hub.clone().multiplyScalar(1.01), mid.normalize().multiplyScalar(lift), end.clone().multiplyScalar(1.01));
      const g = new THREE.BufferGeometry().setFromPoints(c.getPoints(64));
      const line = new THREE.Line(g, new THREE.LineBasicMaterial({ color: doneC, transparent: true, opacity: .85 })); globe.add(line);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(.018, 12, 12), new THREE.MeshBasicMaterial({ color: 0xffffff })); globe.add(dot);
      return { c, dot };
    });
    // face Southeast Asia toward the camera
    const face = ll(-8, 115); globe.rotation.y = Math.atan2(face.x, face.z) * -1; globe.rotation.x = .1;
    const baseY = globe.rotation.y;
    const size = () => { const w = box.clientWidth, h = box.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (still) frame(0); };
    const t0 = performance.now();
    function frame(now) {
      const tt = (now - t0) / 1000;
      globe.rotation.y = baseY + (still ? 0 : Math.sin(tt * .25) * .35);
      pins.forEach((p, i) => { const k = still ? .5 : ((tt * .6 + i * .25) % 1); p.scale.setScalar(1 + k * 1.6); p.material.opacity = 1 - k; });
      arcs.forEach((a, i) => a.dot.position.copy(a.c.getPoint(still ? .5 : ((tt * .35 + i * .33) % 1))));
      renderer.render(scene, cam);
    }
    let vis = false;
    const loop = now => { if (!vis) return; frame(now); if (!still) requestAnimationFrame(loop); };
    new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) requestAnimationFrame(loop); }).observe(box);
    new ResizeObserver(size).observe(box); size(); frame(performance.now()); box.classList.add('live');
  })();
})();
