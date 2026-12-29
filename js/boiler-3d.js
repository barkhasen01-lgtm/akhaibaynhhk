/* ---------- 3D upgrade: interactive Karakan boiler, hero embers, card tilt ---------- */
{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $id = (x) => document.getElementById(x);
const stage = $id('k3d-stage'), canvas = $id('k3d-canvas'), labelsEl = $id('k3d-labels'), hint = $id('k3d-hint');
const models = (typeof PRODUCTS !== 'undefined') ? PRODUCTS : [];
let current = models.find(p => p.id === 'karakan-120') || models[0];
const money = (n) => (typeof formatMNT === 'function') ? formatMNT(n) : n.toLocaleString('en-US') + '₮';

/* model picker + spec row (works even without WebGL) */
const mBox = $id('k3d-models'), sBox = $id('k3d-spec');
let onModel = () => {};
function drawPicker() {
    mBox.innerHTML = models.map(p => `<button type="button" data-id="${p.id}" aria-pressed="${p === current}">${p.area}<small>м²</small></button>`).join('');
    sBox.innerHTML = current ? [
        ['Чадал', current.powerKw], ['Жин', current.weightKg], ['Усны багтаамж', current.waterVolume],
        ['Үнэ', current.price != null ? money(current.price) : 'Лавлана уу']
    ].map(([k, v], i) => `<div${i === 3 ? ' class="pr"' : ''}><b>${String(v).replace(/[&<>"']/g, '')}</b><span>${k}</span></div>`).join('') : '';
}
mBox.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-id]'); if (!b) return;
    current = models.find(p => p.id === b.dataset.id) || current; drawPicker(); onModel();
});
$id('k3d-buy').addEventListener('click', () => { if (current && typeof addToCart === 'function') addToCart(current.id); });
$id('k3d-more').addEventListener('click', () => { if (current && typeof openSpecsModal === 'function') openSpecsModal(current.id); });
drawPicker();

/* view mode */
let cut = true;
const bCut = $id('k3d-cut'), bFull = $id('k3d-full');
function setMode(c) { cut = c; bCut.setAttribute('aria-pressed', c); bFull.setAttribute('aria-pressed', !c); }
bCut.addEventListener('click', () => setMode(true));
bFull.addEventListener('click', () => setMode(false));

function fallback() {
    $id('k3d-fallback').hidden = false; canvas.style.display = 'none';
    if ($id('k3d-title-text')) $id('k3d-title-text').textContent = 'Зуухны бүтэц'; // no WebGL: the drawing cannot be turned, so do not say it can
    labelsEl.style.display = 'none'; hint.style.display = 'none';
    $id('k3d-cut').parentElement.style.display = 'none';
}

let R = null;
if (window.THREE) { try { R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' }); } catch (e) { R = null; } }

if (!R) { fallback(); } else {
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    R.outputEncoding = THREE.sRGBEncoding;
    R.toneMapping = THREE.ACESFilmicToneMapping;
    R.toneMappingExposure = 1.15;
    const S = new THREE.Scene();
    const C = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    const look = new THREE.Vector3(0.2, 1.3, 0);

    /* lights: cool key from the left, warm fire from inside */
    S.add(new THREE.HemisphereLight(0x9fb4d8, 0x1a0606, 0.55));
    const key = new THREE.DirectionalLight(0xdfe8ff, 1.5); key.position.set(-4, 6, 5); S.add(key);
    const rim = new THREE.DirectionalLight(0xff6a3d, 0.9); rim.position.set(5, 3, -4); S.add(rim);

    const rig = new THREE.Group(); S.add(rig);
    const boiler = new THREE.Group(); boiler.position.x = -0.9; rig.add(boiler);

    const W = 1.7, H = 2.2, D = 1.35, T = 0.05, LEG = 0.16;
    const steel = new THREE.MeshStandardMaterial({ color: 0x313b4b, metalness: 0.75, roughness: 0.38 });
    const steelDark = new THREE.MeshStandardMaterial({ color: 0x1b222d, metalness: 0.6, roughness: 0.5 });
    const shell = new THREE.MeshStandardMaterial({ color: 0x3a4557, metalness: 0.75, roughness: 0.35, transparent: true, opacity: 1 });
    const castIron = new THREE.MeshStandardMaterial({ color: 0x23272e, metalness: 0.4, roughness: 0.8 });
    const box = (w, h, d, m, x, y, z, parent) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); (parent || boiler).add(o); return o; };
    const cyl = (r, h, m, seg) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg || 24), m);
    const anchor = (parent, x, y, z) => { const a = new THREE.Object3D(); a.position.set(x, y, z); parent.add(a); return a; };

    /* legs, back, left, bottom stay solid; front, right, top fade in cutaway */
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => box(0.14, LEG, 0.14, castIron, a * (W / 2 - 0.12), LEG / 2, b * (D / 2 - 0.12)));
    const y0 = LEG, yc = LEG + H / 2;
    box(W, H, T, steel, 0, yc, -D / 2 + T / 2);
    box(T, H, D, steel, -W / 2 + T / 2, yc, 0);
    box(W, T, D, steelDark, 0, y0 + T / 2, 0);
    const fading = [
        box(W, T, D, shell, 0, y0 + H - T / 2, 0),
        box(T, H, D, shell, W / 2 - T / 2, yc, 0),
        box(W, H * 0.34, T, shell, 0, y0 + H - H * 0.17, D / 2 - T / 2),
        box(W, H * 0.14, T, shell, 0, y0 + H * 0.07, D / 2 - T / 2),
        box(W * 0.16, H * 0.52, T, shell, -W / 2 + W * 0.08, y0 + H * 0.4, D / 2 - T / 2),
        box(W * 0.16, H * 0.52, T, shell, W / 2 - W * 0.08, y0 + H * 0.4, D / 2 - T / 2)
    ];
    /* steel edge trim keeps the outline readable when panels fade */
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(W, H, D)), new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.35 }));
    edges.position.set(0, yc, 0); boiler.add(edges);

    /* water jacket: glowing gradient from cold blue (bottom) to hot red (top), animated flow bands */
    const jW = W - 0.16, jH = H - 0.3, jD = D - 0.16;
    const jacketMat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, side: THREE.DoubleSide,
        uniforms: { t: { value: 0 }, h: { value: jH }, op: { value: 1 } },
        vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: 'uniform float t;uniform float h;uniform float op;varying vec3 p;void main(){float y=p.y/h+.5;vec3 c=mix(vec3(.05,.45,.95),vec3(1.,.22,.12),smoothstep(.15,1.,y));float s=.5+.5*sin(p.y*16.-t*3.2+p.x*2.);gl_FragColor=vec4(c*(.75+.45*s),(.16+.14*s)*op);}'
    });
    const jacket = new THREE.Mesh(new THREE.BoxGeometry(jW, jH, jD), jacketMat); jacket.position.set(0, y0 + 0.08 + jH / 2, 0); boiler.add(jacket);

    /* firebox cavity */
    const fbW = 1.05, fbH = 0.85, fbD = 0.95, fbY = y0 + 0.62 + fbH / 2;
    const cavity = new THREE.Mesh(new THREE.BoxGeometry(fbW, fbH, fbD), new THREE.MeshStandardMaterial({ color: 0x120604, emissive: 0x4a0f02, emissiveIntensity: 0.9, side: THREE.BackSide, roughness: 1 }));
    cavity.position.set(0, fbY, 0.12); boiler.add(cavity);

    /* heat exchanger tubes above the fire */
    const tubeMat = new THREE.MeshStandardMaterial({ color: 0x3b82c4, metalness: 0.6, roughness: 0.3, emissive: 0x08223d });
    for (let i = 0; i < 3; i++) { const tb = cyl(0.07, fbW + 0.2, tubeMat, 16); tb.rotation.z = Math.PI / 2; tb.position.set(0, fbY + fbH / 2 + 0.16 + i * 0.17, -0.18 + i * 0.16); boiler.add(tb); }

    /* cast-iron grate */
    for (let i = 0; i < 7; i++) { const g = cyl(0.025, fbD - 0.05, castIron, 8); g.rotation.x = Math.PI / 2; g.position.set(-fbW / 2 + 0.12 + i * ((fbW - 0.24) / 6), fbY - fbH / 2 + 0.02, 0.12); boiler.add(g); }

    /* fire door (hinged on the left) and ash pan (slides out) */
    const doorPivot = new THREE.Group(); doorPivot.position.set(-W / 2 + W * 0.16, fbY + 0.02, D / 2 + 0.01); boiler.add(doorPivot);
    const doorW = W * 0.68;
    box(doorW, fbH * 0.95, 0.06, castIron, doorW / 2, 0, 0.02, doorPivot);
    const handle = cyl(0.025, 0.28, new THREE.MeshStandardMaterial({ color: 0xc0c7d1, metalness: 0.9, roughness: 0.2 }), 10); handle.position.set(doorW - 0.12, 0, 0.1); doorPivot.add(handle);
    const vent = box(0.4, 0.06, 0.02, new THREE.MeshStandardMaterial({ color: 0xff5a1f, emissive: 0xff3b0a, emissiveIntensity: 1.6 }), doorW / 2, -0.22, 0.06, doorPivot);
    const ash = new THREE.Group(); ash.position.set(0, y0 + 0.33, 0); boiler.add(ash);
    box(fbW * 0.95, 0.26, fbD, new THREE.MeshStandardMaterial({ color: 0x2a3140, metalness: 0.5, roughness: 0.6 }), 0, 0, 0.12, ash);
    box(fbW * 0.95, 0.3, 0.05, castIron, 0, 0, fbD / 2 + 0.14, ash);
    const ashKnob = cyl(0.04, 0.06, new THREE.MeshStandardMaterial({ color: 0xc0c7d1, metalness: 0.9, roughness: 0.2 }), 12); ashKnob.rotation.x = Math.PI / 2; ashKnob.position.set(0, 0, fbD / 2 + 0.2); ash.add(ashKnob);

    /* ТЭН element: copper U-loop entering through the right side */
    const copper = new THREE.MeshStandardMaterial({ color: 0xc26a3a, metalness: 0.85, roughness: 0.3, emissive: 0x2a0a00 });
    const ten = new THREE.Group(); ten.position.set(W / 2 - 0.05, y0 + 0.36, -0.32); boiler.add(ten);
    [-0.08, 0.08].forEach(z => { const r = cyl(0.025, 0.55, copper, 10); r.rotation.z = Math.PI / 2; r.position.set(-0.27, 0, z); ten.add(r); });
    const bend = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.025, 8, 16, Math.PI), copper); bend.rotation.set(Math.PI / 2, 0, Math.PI / 2); bend.position.set(-0.55, 0, 0); ten.add(bend);
    const tenCap = cyl(0.07, 0.08, new THREE.MeshStandardMaterial({ color: 0x14532d, metalness: 0.3, roughness: 0.6 }), 16); tenCap.rotation.z = Math.PI / 2; tenCap.position.set(0.04, 0, 0); ten.add(tenCap);

    /* flue */
    const flue = cyl(0.2, 0.95, steel, 32); flue.position.set(-0.25, y0 + H + 0.47, -0.3); boiler.add(flue);
    const collar = cyl(0.26, 0.08, steelDark, 32); collar.position.set(-0.25, y0 + H + 0.04, -0.3); boiler.add(collar);

    /* radiator and the two pipes that join it */
    const radiator = new THREE.Group(); radiator.position.set(2.05, 0, -0.15); rig.add(radiator);
    const radMat = new THREE.MeshStandardMaterial({ color: 0xd9dee6, metalness: 0.35, roughness: 0.45, emissive: 0x000000 });
    for (let i = 0; i < 7; i++) box(0.1, 1.2, 0.3, radMat, -0.36 + i * 0.12, 1.15, 0, radiator);
    box(0.92, 0.07, 0.12, radMat, 0, 1.78, 0, radiator); box(0.92, 0.07, 0.12, radMat, 0, 0.52, 0, radiator);
    [[-0.4, 0.38], [0.4, 0.38]].forEach(([x, y]) => box(0.06, y, 0.06, radMat, x, y / 2 + 0.12, 0, radiator));

    const pX = boiler.position.x + W / 2;
    const hotCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(pX, y0 + H - 0.35, 0.25), new THREE.Vector3(pX + 0.5, y0 + H - 0.35, 0.2), new THREE.Vector3(1.2, 1.95, 0.0), new THREE.Vector3(1.5, 1.78, -0.15)]);
    const coldCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(1.5, 0.52, -0.15), new THREE.Vector3(1.15, 0.42, 0.0), new THREE.Vector3(pX + 0.45, 0.5, 0.25), new THREE.Vector3(pX, 0.55, 0.25)]);
    const hotMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0x7f1010, metalness: 0.4, roughness: 0.35 });
    const coldMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x052a4a, metalness: 0.4, roughness: 0.35 });
    rig.add(new THREE.Mesh(new THREE.TubeGeometry(hotCurve, 48, 0.055, 12, false), hotMat));
    rig.add(new THREE.Mesh(new THREE.TubeGeometry(coldCurve, 48, 0.055, 12, false), coldMat));

    /* soft round sprite used by fire, flow and smoke */
    const sprite = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();

    /* water moving through the pipes */
    const flow = (curve, color, n) => {
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
        const pts = new THREE.Points(g, new THREE.PointsMaterial({ color, size: 0.13, map: sprite, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
        rig.add(pts); return { curve, g, n };
    };
    const flows = [flow(hotCurve, 0xffb199, 14), flow(coldCurve, 0x9fdcff, 14)];
    const v = new THREE.Vector3();
    const runFlow = (t) => flows.forEach(f => { const a = f.g.attributes.position; for (let i = 0; i < f.n; i++) { f.curve.getPointAt(((t * 0.22) + i / f.n) % 1, v); a.setXYZ(i, v.x, v.y, v.z); } a.needsUpdate = true; });

    /* fire particles */
    const FN = 140, fg = new THREE.BufferGeometry(), fpos = new Float32Array(FN * 3), fcol = new Float32Array(FN * 3), life = new Float32Array(FN), speed = new Float32Array(FN);
    const fireBaseY = fbY - fbH / 2 + 0.05;
    const resetP = (i, rand) => { fpos[i * 3] = (Math.random() - 0.5) * fbW * 0.75; fpos[i * 3 + 1] = fireBaseY; fpos[i * 3 + 2] = 0.12 + (Math.random() - 0.5) * fbD * 0.6; life[i] = rand ? Math.random() : 0; speed[i] = 0.5 + Math.random() * 0.7; };
    for (let i = 0; i < FN; i++) resetP(i, true);
    fg.setAttribute('position', new THREE.BufferAttribute(fpos, 3)); fg.setAttribute('color', new THREE.BufferAttribute(fcol, 3));
    const fire = new THREE.Points(fg, new THREE.PointsMaterial({ size: 0.32, map: sprite, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    boiler.add(fire);
    const fireLight = new THREE.PointLight(0xff6a1a, 2.4, 6, 2); fireLight.position.set(0, fbY, 0.3); boiler.add(fireLight);
    const fireCol = new THREE.Color(), hotC = new THREE.Color(0xfff1a8), midC = new THREE.Color(0xff7a1a), endC = new THREE.Color(0x7a0c05);
    let fireScale = 1;
    function runFire(dt) {
        for (let i = 0; i < FN; i++) {
            life[i] += dt * speed[i] * 0.9; if (life[i] >= 1) resetP(i, false);
            const L = life[i];
            fpos[i * 3 + 1] = fireBaseY + L * fbH * 0.85 * fireScale;
            fpos[i * 3] *= 0.985;
            fpos[i * 3] += Math.sin((L * 9) + i) * 0.003;
            if (L < 0.4) fireCol.copy(hotC).lerp(midC, L / 0.4); else fireCol.copy(midC).lerp(endC, (L - 0.4) / 0.6);
            const fade = Math.sin(Math.PI * Math.min(1, L * 1.1));
            fcol[i * 3] = fireCol.r * fade; fcol[i * 3 + 1] = fireCol.g * fade; fcol[i * 3 + 2] = fireCol.b * fade;
        }
        fg.attributes.position.needsUpdate = true; fg.attributes.color.needsUpdate = true;
    }

    /* smoke from the flue */
    const SN = 18, sg = new THREE.BufferGeometry(), spos = new Float32Array(SN * 3), slife = new Float32Array(SN);
    for (let i = 0; i < SN; i++) slife[i] = i / SN;
    sg.setAttribute('position', new THREE.BufferAttribute(spos, 3));
    const smoke = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0x8a94a6, size: 0.55, map: sprite, transparent: true, opacity: 0.18, depthWrite: false }));
    boiler.add(smoke);
    function runSmoke(dt) { for (let i = 0; i < SN; i++) { slife[i] = (slife[i] + dt * 0.18) % 1; const L = slife[i]; spos[i * 3] = -0.25 + Math.sin(L * 5 + i) * 0.12 * L + L * 0.35; spos[i * 3 + 1] = y0 + H + 1.0 + L * 1.4; spos[i * 3 + 2] = -0.3; } sg.attributes.position.needsUpdate = true; }

    /* floor glow + contact shadow */
    const floorTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); let r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, 'rgba(255,90,40,.32)'); r.addColorStop(0.45, 'rgba(120,20,10,.14)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); r = g.createRadialGradient(128, 128, 0, 128, 128, 52); r.addColorStop(0, 'rgba(0,0,0,.7)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c); })();
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), new THREE.MeshBasicMaterial({ map: floorTex, transparent: true, depthWrite: false }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(-0.6, 0.001, 0); rig.add(floor);
    const grid = new THREE.GridHelper(7, 28, 0x334155, 0x1e293b); grid.material.transparent = true; grid.material.opacity = 0.35; grid.position.x = 0.2; rig.add(grid);

    /* labels that follow the parts */
    const L = [
        { a: anchor(boiler, -W / 2 - 0.02, y0 + H - 0.45, D / 2 - 0.2), t: 'Усан цамц (3–4 мм ган)', c: '#38bdf8', s: 'l' },
        { a: anchor(boiler, -0.25, fbY + 0.05, 0.35), t: 'Галлагааны хөндий', c: '#fb923c', s: 'l' },
        { a: anchor(ash, -fbW * 0.4, 0, fbD / 2 + 0.18), t: 'Үнсний сав', c: '#cbd5e1', s: 'l' },
        { a: anchor(boiler, -0.45, y0 + H + 0.7, -0.3), t: 'Яндан', c: '#cbd5e1', s: 'l', flue: true },
        { a: anchor(ten, 0.05, 0, 0), t: 'ТЭН оролт', c: '#34d399', s: 'r' },
        { a: anchor(rig, 1.15, 1.98, 0.0), t: 'Халуун тосол', c: '#f43f5e', s: 'r', pipe: true },
        { a: anchor(rig, 1.15, 0.42, 0.0), t: 'Хүйтэн тосол', c: '#38bdf8', s: 'r', pipe: true }
    ];
    labelsEl.innerHTML = L.map((l, i) => `<div class="k3d-label ${l.s}" data-i="${i}"><i style="background:${l.c}"></i><span>${l.t}</span></div>`).join('');
    const labelNodes = [...labelsEl.children];

    /* model size: scale the boiler and its fire to the chosen model */
    let targetScale = 1, curScale = 1;
    onModel = () => {
        if (!current) return;
        targetScale = 0.86 + (current.area - 80) / 120 * 0.26;
        const fl = labelNodes[3].querySelector('span'); L[3].w = 0; fl.textContent = 'Яндан Ø' + String(current.flueDiameter || '').replace(/[^0-9]/g, '') + 'мм';
    };
    onModel();

    /* drag to turn */
    let rotY = -0.45, vel = 0, drag = false, lastX = 0, lastMove = -10, tilt = 0.0;
    stage.addEventListener('pointerdown', (e) => { drag = true; lastX = e.clientX; vel = 0; hint.classList.add('off'); try { stage.setPointerCapture(e.pointerId); } catch (_) {} });
    stage.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - lastX; lastX = e.clientX; rotY += dx * 0.009; vel = dx * 0.009; lastMove = clock.elapsedTime; });
    const end = () => { drag = false; lastMove = clock.elapsedTime; };
    stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
    stage.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { e.preventDefault(); rotY -= 0.2; lastMove = clock.elapsedTime; } if (e.key === 'ArrowRight') { e.preventDefault(); rotY += 0.2; lastMove = clock.elapsedTime; } });
    stage.tabIndex = 0;
    stage.setAttribute('role', 'group');
    stage.setAttribute('aria-label', '3D зуух: зүүн, баруун сумаар эргүүлнэ');

    function size() {
        const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
        R.setSize(w, h, false); C.aspect = w / h;
        const dist = C.aspect < 1 ? 7.4 / Math.max(C.aspect, 0.62) : 8.6 / Math.min(C.aspect, 1.5) + (C.aspect > 1.2 ? 0.6 : 0);
        C.position.set(0.2, 2.75, dist * 1.08); C.lookAt(look); C.updateProjectionMatrix();
    }
    const ro = new ResizeObserver(size); ro.observe(stage); size();

    const clock = new THREE.Clock(); let visible = true, running = false, open = 1;
    const p = new THREE.Vector3();
    function frame() {
        const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
        /* idle sway after the user lets go */
        if (!drag) { rotY += vel; vel *= 0.92; if (!reduce && t - lastMove > 3) rotY += (Math.sin(t * 0.35) * 0.45 - 0.35 - rotY) * 0.01; }
        rig.rotation.y = rotY; rig.rotation.x = tilt;
        curScale += (targetScale - curScale) * 0.1; boiler.scale.setScalar(curScale); fireScale = curScale;
        /* cutaway / closed */
        open += ((cut ? 1 : 0) - open) * 0.08;
        fading.forEach(m => { m.material.opacity = 1 - open * 0.86; });
        shell.depthWrite = open < 0.5;
        jacketMat.uniforms.op.value = 0.35 + open * 0.65;
        doorPivot.rotation.y = -open * 1.75;
        ash.position.z = open * 0.38;
        jacketMat.uniforms.t.value = t;
        /* flicker */
        const fl = reduce ? 1 : 0.85 + Math.sin(t * 13) * 0.08 + Math.sin(t * 7.3) * 0.07 + Math.random() * 0.06;
        fireLight.intensity = 2.4 * fl * curScale; vent.material.emissiveIntensity = 1.2 + fl * 0.6;
        radMat.emissive.setRGB(0.09 + Math.sin(t * 0.8) * 0.03, 0.02, 0.0);
        if (!reduce) { runFire(dt); runSmoke(dt); runFlow(t); } else if (!running) { runFire(0.5); runSmoke(0); runFlow(0.3); }
        R.render(S, C);
        /* place labels */
        const w = stage.clientWidth, h = stage.clientHeight;
        rig.updateMatrixWorld();
        L.forEach((l, i) => {
            l.a.getWorldPosition(p); const depth = p.clone().applyMatrix4(C.matrixWorldInverse).z; p.project(C);
            const n = labelNodes[i];
            const show = (cut || l.flue || l.pipe) && p.z < 1 && Math.abs(p.x) < 1.05 && Math.abs(p.y) < 1.05;
            n.classList.toggle('off', !show);
            const px = (p.x * 0.5 + 0.5) * w, py = (-p.y * 0.5 + 0.5) * h, lw = n.offsetWidth;
            const lx = Math.max(6, Math.min(w - lw - 6, l.s === 'l' ? px - lw + 11 : px - 11));
            n.style.transform = `translate(${lx}px,${py}px) translate(0,-50%)`;
            n.style.zIndex = String(Math.max(1, Math.round(300 + depth * 10)));
        });
    }
    function loop() { if (!visible || document.hidden) { running = false; return; } running = true; frame(); requestAnimationFrame(loop); }
    if (reduce) {
        frame();
        stage.addEventListener('pointermove', () => { if (drag) frame(); });
        [bCut, bFull, mBox].forEach(b => b.addEventListener('click', () => { open = cut ? 1 : 0; curScale = targetScale; frame(); }));
        new ResizeObserver(() => frame()).observe(stage);
    } else {
        const vis = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible && !running) { clock.getDelta(); loop(); } });
        vis.observe(stage);
        document.addEventListener('visibilitychange', () => { if (!document.hidden && visible && !running) { clock.getDelta(); loop(); } });
        loop();
    }
}

/* ---------- embers rising behind the hero text ---------- */
const hero = $id('home');
if (hero && !reduce) {
    const ec = document.createElement('canvas'); ec.setAttribute('aria-hidden', 'true');
    ec.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0';
    hero.insertBefore(ec, hero.firstChild);
    const g = ec.getContext('2d'); let ew = 0, eh = 0; const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const E = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), s: 0.6 + Math.random() * 1.8, v: 0.02 + Math.random() * 0.05, p: Math.random() * 6.28 }));
    const fit = () => { ew = hero.clientWidth; eh = hero.clientHeight; ec.width = ew * dpr; ec.height = eh * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const ero = new ResizeObserver(fit); ero.observe(hero); fit();
    let on = true, last = performance.now(), ticking = false;
    const start = () => { if (ticking) return; ticking = true; last = performance.now(); requestAnimationFrame(tick); };
    const eio = new IntersectionObserver((es) => { on = es[0].isIntersecting; if (on) start(); }); eio.observe(hero);
    function tick(now) {
        if (!on || document.hidden) { ticking = false; return; }
        const dt = Math.min((now - last) / 1000, 0.05); last = now;
        g.clearRect(0, 0, ew, eh);
        E.forEach(e => {
            e.y -= e.v * dt; e.p += dt * 1.5; if (e.y < -0.02) { e.y = 1.02; e.x = Math.random(); }
            const x = (e.x + Math.sin(e.p) * 0.01) * ew, y = e.y * eh, a = Math.min(1, e.y * 1.4) * 0.75;
            g.beginPath(); g.fillStyle = `rgba(255,${120 + Math.round(e.s * 40)},60,${a})`; g.shadowColor = 'rgba(255,90,30,.9)'; g.shadowBlur = 8; g.arc(x, y, e.s, 0, 6.283); g.fill();
        });
        requestAnimationFrame(tick);
    }
    document.addEventListener('visibilitychange', () => { if (!document.hidden && on) start(); });
}

/* ---------- 3D tilt on catalogue cards (cards are re-rendered by filters, so this is delegated) ---------- */
if (!reduce && matchMedia('(hover: hover)').matches) {
    ['product-grid', 'electric-grid', 'heater-grid', 'bearing-grid'].forEach(id => {
        const grid = $id(id); if (!grid) return;
        grid.style.perspective = '1100px';
        grid.addEventListener('pointermove', (e) => {
            const card = e.target.closest('#' + id + ' > div'); if (!card) return;
            if (!card.classList.contains('tilt-on')) { card.classList.add('tilt-on'); card.style.position = 'relative'; const gl = document.createElement('div'); gl.className = 'tilt-glare'; card.appendChild(gl); }
            const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
            card.style.setProperty('--gx', x * 100 + '%'); card.style.setProperty('--gy', y * 100 + '%');
            card.style.transform = `rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 10}deg) translateY(-4px)`;
        });
        grid.addEventListener('pointerout', (e) => {
            const card = e.target.closest('#' + id + ' > div'); if (card && !card.contains(e.relatedTarget)) card.style.transform = '';
        });
    });
}
}
