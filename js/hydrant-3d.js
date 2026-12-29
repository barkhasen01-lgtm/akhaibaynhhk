/* ---------- 3D guide: how to use the underground fire hydrant ---------- */
(() => {
if (!window.THREE) return; // the written steps stay visible, all at once
const $h = (x) => document.getElementById(x);
const stage = $h('h3d-stage'), canvas = $h('h3d-canvas'), list = $h('h3d-steps'), nums = $h('h3d-nums'), hint = $h('h3d-hint');
const items = [...list.children], N = items.length;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* What the scene looks like. cover, cap: 0 on, 1 taken off. col: 0 away, 1 screwed on. key: turns of the top key
   (+ is counter-clockwise from above = opening). hose: 0 away, 1 connected. valve: 0 closed, 1 open. */
const START = { cover: 0, cap: 0, col: 0, key: 0, hose: 0, valve: 0 };
/* Every step is a list of [seconds, changes]. Order checked against published instructions for the КПА hydrant column. */
const STEPS = [
    [[1.6, { cover: 1 }], [1.2, { cap: 1 }]],
    [[4, { col: 1 }]],
    [[3, { key: 1.5 }]],
    [[6, { key: 13.5 }]],
    [[1.6, { hose: 1 }], [2, { valve: 1 }], [2.5, {}]],
    [[1.8, { valve: 0 }], [4, { key: 0 }], [1.2, { hose: 0 }], [3, { col: 0 }], [1, { cap: 0 }], [1.4, { cover: 0 }]]
];
const after = (n) => STEPS.slice(0, n).flat().reduce((st, ph) => Object.assign(st, ph[1]), { ...START }); // state once n steps are done

let step = 0, phase = 0, time = 0, from = after(0), st = after(0), playing = false, pause = 0, wake = () => {};
function show(n, auto) {
    step = Math.max(0, Math.min(N - 1, n)); phase = 0; time = 0; pause = 0; playing = !!auto;
    from = after(step); st = { ...from };
    if (reduce) { st = after(step === N - 1 ? 0 : step + 1); phase = STEPS[step].length; }
    items.forEach((li, i) => li.classList.toggle('on', i === step));
    [...nums.children].forEach((b, i) => i === step ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
    $h('h3d-prev').disabled = step === 0;
    $h('h3d-next').textContent = step === N - 1 ? '↺ Эхнээс нь' : 'Дараах →';
    $h('h3d-play').textContent = playing ? '❚❚ Зогсоох' : '▶ Бүгдийг дарааллаар үзэх';
    wake();
}
function advance(dt) {
    const phases = STEPS[step];
    if (phase >= phases.length) {
        if (playing && (pause += dt) > 2.5) { if (step < N - 1) show(step + 1, true); else show(step, false), phase = STEPS[step].length, st = after(N); }
        return;
    }
    const [dur, to] = phases[phase];
    time += dt; const k = Math.min(1, time / dur), e = k * k * (3 - 2 * k);
    for (const q in to) st[q] = from[q] + (to[q] - from[q]) * e;
    if (k === 1) { from = { ...st }; phase++; time = 0; }
}

function init() {
    let R;
    try { R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { return; }
    stage.hidden = nums.hidden = $h('h3d-ctrl').hidden = false;
    list.classList.add('one'); list.closest('.h3d-body').classList.add('on');
    nums.innerHTML = items.map((_, i) => `<button type="button" aria-label="${i + 1}-р алхам">${i + 1}</button>`).join('');
    [...nums.children].forEach((b, i) => b.addEventListener('click', () => show(i)));
    $h('h3d-prev').addEventListener('click', () => show(step - 1));
    $h('h3d-next').addEventListener('click', () => show(step === N - 1 ? 0 : step + 1));
    if (reduce) $h('h3d-play').hidden = true;
    $h('h3d-play').addEventListener('click', () => { if (playing) { playing = false; $h('h3d-play').textContent = '▶ Бүгдийг дарааллаар үзэх'; } else show(0, true); });

    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    R.outputEncoding = THREE.sRGBEncoding; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.25;
    const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(34, 1, 0.1, 100), look = new THREE.Vector3(0, 0.15, 0);
    S.add(new THREE.HemisphereLight(0xe2ebfb, 0x6b4a38, 1.5));
    const sun = new THREE.DirectionalLight(0xffffff, 2.6); sun.position.set(-3, 6, 5); S.add(sun);
    const back = new THREE.DirectionalLight(0xff8a4d, 0.7); back.position.set(4, 3, -4); S.add(back);
    const rig = new THREE.Group(); S.add(rig);

    const lin = (c) => new THREE.Color(c).convertSRGBToLinear(); // r128 expects linear colours; without this they look washed out
    const mat = (color, metalness, roughness, more) => new THREE.MeshStandardMaterial({ color: lin(color), metalness, roughness, ...more });
    const iron = mat(0xc81e1e, 0.3, 0.45), steel = mat(0x94a3b8, 0.7, 0.35), dark = mat(0x334155, 0.5, 0.6), brass = mat(0xd9a441, 0.7, 0.35);
    const colM = mat(0xea6a12, 0.3, 0.45), hoseM = mat(0xe2d6b8, 0, 0.9), ground = mat(0x4b4038, 0, 1), stone = mat(0x64748b, 0, 0.95, { side: THREE.DoubleSide });
    const add = (parent, geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); parent.add(o); return o; };
    const cyl = (parent, r, h, m, x, y, z, r2) => add(parent, new THREE.CylinderGeometry(r, r2 === undefined ? r : r2, h, 32), m, x, y, z);
    const group = (parent, x, y, z) => { const g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0); parent.add(g); return g; };
    const TAU = Math.PI * 2;

    /* the well, cut open towards the viewer; y = 0 is street level */
    const slab = add(rig, new THREE.ExtrudeGeometry((() => {
        const q = new THREE.Shape(); q.moveTo(-2.1, 0); q.lineTo(-0.8, 0); q.absarc(0, 0, 0.8, Math.PI, 0, true); q.lineTo(2.1, 0); q.lineTo(2.1, 1.5); q.lineTo(-2.1, 1.5); q.closePath(); return q;
    })(), { depth: 0.16, bevelEnabled: false, curveSegments: 32 }), ground); slab.rotation.x = -Math.PI / 2; slab.position.y = -0.16;
    add(rig, new THREE.CylinderGeometry(0.8, 0.8, 1.75, 40, 1, true, Math.PI / 2, Math.PI), stone, 0, -1.03, 0);
    add(rig, new THREE.CylinderGeometry(0.8, 0.8, 0.08, 40, 1, false, Math.PI / 2, Math.PI), dark, 0, -1.94, 0);

    /* water main and the hydrant standing on it */
    const main = cyl(rig, 0.2, 4.2, dark, 0, -1.72, 0); main.rotation.z = Math.PI / 2;
    cyl(rig, 0.27, 0.07, steel, 0, -1.47, 0); cyl(rig, 0.27, 0.07, iron, 0, -1.4, 0);
    cyl(rig, 0.15, 0.22, iron, 0, -1.26, 0, 0.23); cyl(rig, 0.14, 0.78, iron, 0, -0.77, 0); cyl(rig, 0.19, 0.05, iron, 0, -0.8, 0);
    cyl(rig, 0.22, 0.06, iron, 0, -0.38, 0); cyl(rig, 0.13, 0.14, brass, 0, -0.29, 0);
    for (let i = 0; i < 4; i++) { const th = add(rig, new THREE.TorusGeometry(0.131, 0.008, 6, 32), steel, 0, -0.34 + i * 0.035, 0); th.rotation.x = Math.PI / 2; }
    const stem = add(rig, new THREE.BoxGeometry(0.07, 0.12, 0.07), steel, 0, -0.17, 0);
    const cap = group(rig); cyl(cap, 0.16, 0.14, dark, 0, 0, 0); cyl(cap, 0.05, 0.06, dark, 0, 0.1, 0);
    const cover = group(rig); cyl(cover, 0.84, 0.07, dark, 0, 0, 0); [0.3, 0.52, 0.72].forEach(r => { const o = add(cover, new THREE.TorusGeometry(r, 0.018, 6, 48), steel, 0, 0.037, 0); o.rotation.x = Math.PI / 2; });

    /* the column (колонка): body with two outlets, a handwheel on each, and the T key through the top */
    const col = group(rig), body = group(col);
    cyl(body, 0.17, 0.17, brass, 0, 0.0, 0); cyl(body, 0.115, 0.95, colM, 0, 0.5, 0); cyl(body, 0.2, 0.26, colM, 0, 1.02, 0); cyl(body, 0.1, 0.12, steel, 0, 1.2, 0);
    const wheels = [];
    [-1, 1].forEach(d => {
        const o = cyl(body, 0.085, 0.36, colM, d * 0.32, 1.0, 0); o.rotation.z = Math.PI / 2;
        const n = cyl(body, 0.115, 0.09, steel, d * 0.52, 1.0, 0); n.rotation.z = Math.PI / 2;
        cyl(body, 0.025, 0.2, steel, d * 0.32, 1.16, 0);
        const w = group(body, d * 0.32, 1.27, 0); const t = add(w, new THREE.TorusGeometry(0.095, 0.018, 8, 28), brass); t.rotation.x = Math.PI / 2;
        [0, 1].forEach(i => { const b = add(w, new THREE.BoxGeometry(0.18, 0.018, 0.022), brass); b.rotation.y = i * Math.PI / 2; }); wheels.push(w);
    });
    const tKey = group(col); cyl(tKey, 0.032, 0.5, steel, 0, 1.4, 0); const bar = cyl(tKey, 0.032, 0.62, steel, 0, 1.64, 0); bar.rotation.z = Math.PI / 2;
    [-1, 1].forEach(d => { const g = cyl(tKey, 0.045, 0.13, d < 0 ? brass : dark, d * 0.27, 1.64, 0); g.rotation.z = Math.PI / 2; });

    /* hoses, from the outlets down to the ground and out to a nozzle */
    const hoses = group(rig), ends = [];
    [-1, 1].forEach(d => {
        const V = (x, y, z) => new THREE.Vector3(d * x, y, z);
        const c = new THREE.CatmullRomCurve3([V(0.54, 0.78, 0), V(0.82, 0.74, 0.02), V(1.08, 0.36, 0.0), V(1.3, 0.1, -0.05), V(1.62, 0.09, -0.1), V(1.85, 0.2, -0.1)]);
        add(hoses, new THREE.TubeGeometry(c, 48, 0.07, 12), hoseM);
        const nz = cyl(hoses, 0.05, 0.24, steel, d * 1.92, 0.28, -0.1, 0.075); nz.rotation.z = -d * 0.7; ends.push([d * 1.99, 0.37, -0.1, d]);
    });

    /* turning arrows */
    const arrow = (dir, r) => { // dir +1 counter-clockwise from above, -1 clockwise
        const g = group(rig), m = new THREE.MeshBasicMaterial({ color: lin(0xfde047), toneMapped: false });
        const pts = []; for (let i = 0; i <= 30; i++) { const a = dir * i / 30 * 4.4; pts.push(new THREE.Vector3(Math.cos(a) * r, 0, -Math.sin(a) * r)); }
        add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.022, 8), m);
        const a = dir * 4.4, h = add(g, new THREE.ConeGeometry(0.075, 0.17, 16), m, Math.cos(a) * r, 0, -Math.sin(a) * r);
        h.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-Math.sin(a) * dir, 0, -Math.cos(a) * dir)); return g;
    };
    const ccw = arrow(1, 0.45), cw = arrow(-1, 0.45);

    /* water: in the hydrant and column (glow), and two jets */
    const JN = 130, jg = new THREE.BufferGeometry(), jp = new Float32Array(JN * 2 * 3), jt = Array.from({ length: JN * 2 }, () => [Math.random(), Math.random() - 0.5, Math.random() - 0.5]);
    jg.setAttribute('position', new THREE.BufferAttribute(jp, 3));
    const dot = document.createElement('canvas'); dot.width = dot.height = 32;
    const dg = dot.getContext('2d'); dg.fillStyle = '#fff'; dg.beginPath(); dg.arc(16, 16, 15, 0, TAU); dg.fill();
    const jet = new THREE.Points(jg, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(dot), color: lin(0x7dd3fc), size: 0.11, transparent: true, opacity: 0.8, toneMapped: false, depthWrite: false })); jet.frustumCulled = false; rig.add(jet);
    const waterM = new THREE.MeshBasicMaterial({ color: lin(0x38bdf8), transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false });
    const wGeo = new THREE.CylinderGeometry(1, 1, 1, 32, 1, true); wGeo.translate(0, 0.5, 0);
    const water = [[0.15, -1.36, 1.0], [0.128, -0.12, 0.98]].map(([r, y, h]) => { const o = add(rig, wGeo, waterM, 0, y, 0); o.scale.set(r, h, r); o.userData.h = h; return o; });

    /* labels */
    const at = (parent, x, y, z) => { const a = new THREE.Object3D(); a.position.set(x, y, z); parent.add(a); return a; };
    const L = [
        { a: at(rig, 0.14, -0.85, 0.05), t: 'Гидрант', c: '#ef4444', s: 'r', on: () => st.cover > 0.4 },
        { a: at(rig, -1.3, -1.6, 0.15), t: 'Усны шугам', c: '#38bdf8', s: 'r', on: () => true },
        { a: at(col, -0.13, 0.45, 0), t: 'Багана', c: '#f97316', s: 'l', on: () => st.col > 0.2 },
        { a: at(col, 0.03, 1.45, 0), t: 'Түлхүүр', c: '#cbd5e1', s: 'r', on: () => st.col > 0.9 && (step === 2 || step === 3 || step === 5) },
        { a: at(col, -0.32, 1.3, 0), t: 'Хаалт', c: '#d9a441', s: 'l', on: () => st.col > 0.9 && (step === 1 || step >= 4) },
        { a: at(cover, 0.3, 0.05, 0.5), t: 'Худгийн таг', c: '#94a3b8', s: 'r', on: () => step === 0 }
    ];
    $h('h3d-labels').innerHTML = L.map(l => `<div class="k3d-label ${l.s}"><i style="background:${l.c}"></i><span>${l.t}</span></div>`).join('');
    const nodes = [...$h('h3d-labels').children];

    /* drag or arrow keys to turn */
    let rotY = -0.35, drag = false, lastX = 0;
    stage.tabIndex = 0;
    stage.addEventListener('pointerdown', (e) => { drag = true; lastX = e.clientX; hint.classList.add('off'); try { stage.setPointerCapture(e.pointerId); } catch (_) {} });
    stage.addEventListener('pointermove', (e) => { if (!drag) return; rotY = Math.max(-1.1, Math.min(1.1, rotY + (e.clientX - lastX) * 0.008)); lastX = e.clientX; wake(); });
    ['pointerup', 'pointercancel'].forEach(n => stage.addEventListener(n, () => { drag = false; }));
    stage.addEventListener('keydown', (e) => { const d = { ArrowLeft: -0.2, ArrowRight: 0.2 }[e.key]; if (d) { rotY = Math.max(-1.1, Math.min(1.1, rotY + d)); wake(); } });

    function size() {
        const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
        R.setSize(w, h, false); C.aspect = w / h;
        const d = Math.max(7.2, 7.6 / C.aspect);
        C.position.set(0, 0.15 + d * 0.3, d); C.lookAt(look); C.updateProjectionMatrix();
        draw(0); // resizing clears the canvas: redraw at once so it never flashes empty
    }

    const v = new THREE.Vector3(); let T = 0;
    function draw(dt) {
        T += dt; rig.rotation.y = rotY;
        const up = (k) => Math.sin(Math.min(1, k) * Math.PI); // lift in the middle of a move
        cover.position.set(-1.25 * st.cover, 0.04 + up(st.cover) * 0.45, -0.75 * st.cover); cover.scale.setScalar(1 - st.cover * 0.25);
        cap.position.set(0.95 * st.cap, -0.24 + up(st.cap) * 0.75 + st.cap * 0.32, -0.35 * st.cap);
        /* column: first swings above the hydrant, then screws down clockwise */
        const fly = Math.min(1, st.col / 0.4), scr = Math.max(0, (st.col - 0.4) / 0.6);
        col.visible = st.col > 0.001;
        col.position.set(1.5 * (1 - fly), 0.9 - 0.7 * fly - 0.42 * scr, 0); body.rotation.y = scr >= 1 ? 0 : (1 - scr) * TAU * 2;
        tKey.rotation.y = 0.5 + st.key * TAU;
        stem.rotation.y = st.key * TAU;
        wheels.forEach(w => { w.rotation.y = st.valve * TAU * 1.5; });
        hoses.visible = st.hose > 0.02; hoses.position.set(0, 0, (1 - st.hose) * -0.9); hoses.scale.setScalar(0.6 + 0.4 * st.hose);
        /* arrows */
        const ph = STEPS[step][phase], c = ph ? ph[1] : {};
        ccw.visible = c.key > 0; cw.visible = c.key === 0 || (c.col === 1 && scr > 0);
        if (c.col === 1) cw.position.y = 0.6; else cw.position.y = 1.72; ccw.position.y = 1.72;
        const spin = reduce ? 0 : T * 1.6; ccw.rotation.y = spin; cw.rotation.y = -spin;
        /* water level: fills the column in the first 1.5 turns */
        const fill = st.col >= 1 ? Math.min(1, st.key / 1.5) : 0;
        water[0].visible = fill > 0.01; water[0].scale.y = water[0].userData.h * Math.min(1, fill * 2);
        water[1].visible = fill > 0.5; water[1].scale.y = Math.max(0.01, water[1].userData.h * (fill * 2 - 1));
        waterM.opacity = 0.42 + (reduce ? 0 : Math.sin(T * 5) * 0.1);
        const flow = st.hose > 0.95 ? st.valve : 0; jet.visible = flow > 0.05;
        if (jet.visible) {
            for (let i = 0; i < JN * 2; i++) {
                const q = jt[i], [x, y, z, d] = ends[i % 2]; if (!reduce) q[0] = (q[0] + dt * 0.9) % 1;
                const k = q[0] * flow; jp[i * 3] = x + d * k * 1.0 + q[1] * k * 0.16; jp[i * 3 + 1] = y + k * 1.15 - k * k * 1.45 + q[2] * k * 0.14; jp[i * 3 + 2] = z + q[2] * k * 0.2;
            }
            jg.attributes.position.needsUpdate = true;
        }
        R.render(S, C);
        const w = stage.clientWidth, h = stage.clientHeight;
        L.forEach((l, i) => {
            const n = nodes[i], on = l.on(); n.classList.toggle('off', !on); if (!on) return;
            l.a.getWorldPosition(v).project(C);
            const px = (v.x * 0.5 + 0.5) * w, py = (-v.y * 0.5 + 0.5) * h, lw = n.offsetWidth;
            n.style.transform = `translate(${Math.max(6, Math.min(w - lw - 6, l.s === 'l' ? px - lw + 11 : px - 11))}px,${py}px) translate(0,-50%)`;
        });
    }

    let visible = true, running = false, last = 0;
    function loop(now) {
        if (!visible || document.hidden) { running = false; return; }
        const dt = Math.min((now - last) / 1000, 0.05); last = now;
        advance(dt); draw(dt); requestAnimationFrame(loop);
    }
    wake = () => {
        if (reduce) { draw(0); return; }
        if (!running && visible && !document.hidden) { running = true; last = performance.now(); requestAnimationFrame(loop); }
    };
    new ResizeObserver(size).observe(stage); size();
    new IntersectionObserver((es) => { visible = es[es.length - 1].isIntersecting; wake(); }).observe(stage);
    document.addEventListener('visibilitychange', () => wake());
    show(0);
}

/* Build the scene only when the visitor comes near it, so the page start stays light on old phones */
const near = new IntersectionObserver((es) => { if (es.some(e => e.isIntersecting)) { near.disconnect(); init(); } }, { rootMargin: '600px' });
near.observe($h('h3d'));
})();
