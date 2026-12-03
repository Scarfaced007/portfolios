/**
 * Boss encounter — the "LV.99 DEMON" from the flagship cabinet, made real.
 *
 * Why: three.js was previously only a decorative starfield. This gives the
 * 3D scene a job: it is a small, clickable boss fight that you can actually
 * win. Keyboard-operable (button + Space/Enter), pauses when offscreen, and
 * degrades to a static frame under reduced motion.
 */
import * as THREE from 'three';

const host = document.querySelector('[data-boss]');
if (host) {
  const canvas = host.querySelector('canvas');
  const hpBar = host.querySelector('[data-boss-hp]');
  const hpText = host.querySelector('[data-boss-hptext]');
  const hitsEl = host.querySelector('[data-boss-hits]');
  const msg = host.querySelector('[data-boss-msg]');
  const attackBtn = host.querySelector('[data-boss-attack]');
  const resetBtn = host.querySelector('[data-boss-reset]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch (e) {
    host.classList.add('boss--no-gl');
    msg.textContent = 'WebGL unavailable — the boss is taking a break.';
    attackBtn.disabled = true;
  }

  if (renderer) {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(0, 0, 7);

    // Outer wireframe shell + hot inner core + orbiting shards.
    const boss = new THREE.Group();
    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.75, 1),
      new THREE.MeshBasicMaterial({ color: 0x7c3aed, wireframe: true, transparent: true, opacity: 0.85 }),
    );
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.85, 0),
      new THREE.MeshStandardMaterial({
        color: 0xf472b6, emissive: 0x7c3aed, emissiveIntensity: 0.75,
        metalness: 0.3, roughness: 0.35, flatShading: true,
      }),
    );
    boss.add(shell, core);
    scene.add(boss);
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const key = new THREE.PointLight(0x22d3ee, 28, 20);
    key.position.set(3, 2, 4);
    scene.add(key);

    const shardGeo = new THREE.TetrahedronGeometry(0.16, 0);
    const shardMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true });
    const shards = [];
    for (let i = 0; i < 6; i += 1) {
      const s = new THREE.Mesh(shardGeo, shardMat);
      s.userData.phase = (i / 6) * Math.PI * 2;
      scene.add(s);
      shards.push(s);
    }

    // Burst particles spawned on each hit.
    const burstGeo = new THREE.BufferGeometry();
    const MAX = 90;
    const bpos = new Float32Array(MAX * 3);
    burstGeo.setAttribute('position', new THREE.BufferAttribute(bpos, 3));
    const burst = new THREE.Points(
      burstGeo,
      new THREE.PointsMaterial({ color: 0xfbbf24, size: 0.13, transparent: true, opacity: 0.95 }),
    );
    burst.visible = false;
    scene.add(burst);
    let burstLife = 0;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hp = 100;
    let hits = 0;
    let defeated = false;
    let shake = 0;
    let visible = true;
    let running = !reduced;
    let raf = null;
    const clock = new THREE.Clock();

    function fit() {
      const w = canvas.clientWidth || 600;
      const h = canvas.clientHeight || 340;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (!running) render(0);
    }

    function render(t) {
      boss.rotation.y = t * 0.4 + shake * 0.25;
      boss.rotation.x = 0.25 + Math.sin(t * 0.6) * 0.12;
      const pulse = 1 + Math.sin(t * 2.2) * 0.04 + shake * 0.18;
      boss.scale.setScalar(defeated ? 0.001 : pulse);
      core.material.emissiveIntensity = 0.75 + shake * 2;

      shards.forEach((s, i) => {
        const a = t * (0.5 + i * 0.06) + s.userData.phase;
        s.position.set(Math.cos(a) * 2.7, Math.sin(a) * 1.7, Math.sin(a * 0.7) * 1.2);
        s.rotation.set(a, a * 1.3, 0);
        s.visible = !defeated;
      });

      if (burst.visible) {
        burstLife -= 0.02;
        const p = burstGeo.attributes.position;
        for (let i = 0; i < MAX; i += 1) {
          p.array[i * 3] += (p.array[i * 3] * 0.02) + 0.004;
          p.array[i * 3 + 1] += (p.array[i * 3 + 1] * 0.02) + 0.004;
          p.array[i * 3 + 2] += (p.array[i * 3 + 2] * 0.02) + 0.004;
        }
        p.needsUpdate = true;
        burst.material.opacity = Math.max(0, burstLife);
        if (burstLife <= 0) burst.visible = false;
      }
      if (shake > 0) shake = Math.max(0, shake - 0.06);
      renderer.render(scene, camera);
    }

    function loop() {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden || !running) return;
      render(clock.getElapsedTime());
    }

    function spawnBurst() {
      const p = burstGeo.attributes.position;
      for (let i = 0; i < MAX; i += 1) {
        p.array[i * 3] = (Math.random() - 0.5) * 0.5;
        p.array[i * 3 + 1] = (Math.random() - 0.5) * 0.5;
        p.array[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
      }
      p.needsUpdate = true;
      burstLife = 1;
      burst.visible = true;
      burst.material.opacity = 1;
    }

    function paintHud() {
      hpBar.style.width = hp + '%';
      hpText.textContent = Math.max(0, Math.ceil(hp)) + ' / 100';
      hitsEl.textContent = hits;
      const bar = host.querySelector('[role="progressbar"]');
      if (bar) bar.setAttribute('aria-valuenow', String(Math.max(0, Math.ceil(hp))));
      hpBar.style.background = hp > 55
        ? 'linear-gradient(90deg,#7c3aed,#22d3ee)'
        : hp > 25
          ? 'linear-gradient(90deg,#fbbf24,#f472b6)'
          : 'linear-gradient(90deg,#ff453a,#f472b6)';
    }

    function attack() {
      if (defeated) return;
      hits += 1;
      hp = Math.max(0, hp - 14 - Math.floor(Math.random() * 8));
      shake = 1;
      spawnBurst();
      paintHud();
      if (hp === 0) {
        defeated = true;
        msg.textContent = 'BOSS DEFEATED — +1 ACHIEVEMENT. LV.99 cleared in ' + hits + ' hits.';
        attackBtn.disabled = true;
        attackBtn.textContent = '✓ DEFEATED';
        resetBtn.hidden = false;
        core.material.color.setHex(0x22d3ee);
        shell.material.color.setHex(0x22d3ee);
      } else {
        msg.textContent = hp > 50
          ? 'Direct hit! The demon staggers.'
          : hp > 20
            ? 'Critical! It is nearly down.'
            : 'One more hit should do it.';
      }
      if (!running) render(clock.getElapsedTime());
    }

    function reset() {
      hp = 100; hits = 0; defeated = false; shake = 1;
      core.material.color.setHex(0xf472b6);
      shell.material.color.setHex(0x7c3aed);
      attackBtn.disabled = false;
      attackBtn.textContent = '⚔ ATTACK';
      resetBtn.hidden = true;
      msg.textContent = 'Click the demon, or press ATTACK / Space.';
      paintHud();
      if (!running) render(clock.getElapsedTime());
    }

    // Pointer: only a hit on the mesh counts (raycast), so the 3D is real.
    canvas.addEventListener('pointerdown', (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      if (raycaster.intersectObjects([shell, core], false).length) attack();
      else msg.textContent = 'Missed — aim for the demon.';
    });

    attackBtn.addEventListener('click', attack);
    resetBtn.addEventListener('click', reset);
    host.addEventListener('keydown', (e) => {
      if ((e.key === ' ' || e.key === 'Enter') && e.target === attackBtn) return; // native button
      if (e.key === ' ' && !defeated) { e.preventDefault(); attack(); }
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((es) => { visible = es[0].isIntersecting; },
        { threshold: 0.05 }).observe(host);
    }
    addEventListener('resize', fit, { passive: true });
    fit();
    paintHud();
    if (reduced) {
      // Static frame, but still fully interactive: each attack redraws.
      render(0);
      msg.textContent = 'Reduced motion on — the boss holds still. Press ATTACK to fight.';
    } else {
      loop();
    }
  }
}

export {};
