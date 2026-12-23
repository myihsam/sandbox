/* ============================================================
   myIH Visual Upgrade (3D Kit v2) — Shared Engines & Asset Hooks
   Plain JS, 60fps-capped, DPR-capped, lazy WebGL2 (400px margin)
   ============================================================ */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => r.querySelectorAll(s);
  const prefRM = matchMedia('(prefers-reduced-motion: reduce)');
  const finePtr = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
  const IMG = 'assets/kit/';
  const FRAME_MIN = 1000 / 62;

  /* Shared pointer XY tracker */
  const trackPtr = (el, onMove, onLeave) => {
    el.addEventListener('pointermove', ev => {
      if (prefRM.matches || !finePtr() || ev.pointerType === 'touch') return;
      const b = el.getBoundingClientRect();
      onMove((ev.clientX - b.left) / b.width, (ev.clientY - b.top) / b.height, ev.clientX - b.left, ev.clientY - b.top);
    }, { passive: true });
    if (onLeave) el.addEventListener('pointerleave', onLeave);
  };

  /* Shared 60fps rAF / IntersectionObserver / visibility / reduced-motion runner */
  const createRunner = (observeEl, { rootMargin = '80px 0px', active: initActive = true, onEnter, onFrame, onStill }) => {
    let inView = false, active = initActive, raf = 0, last = 0, t = 3;
    const step = now => {
      if (!inView || !active || document.hidden || prefRM.matches) { raf = 0; return; }
      if (now - last < FRAME_MIN) { raf = requestAnimationFrame(step); return; }
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      t += dt;
      onFrame(t, dt);
      raf = requestAnimationFrame(step);
    };
    const sync = () => {
      if (inView && active && !document.hidden && !prefRM.matches) {
        if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    new IntersectionObserver(entries => {
      inView = entries[0].isIntersecting;
      if (inView && onEnter) onEnter();
      sync();
    }, { rootMargin }).observe(observeEl);
    document.addEventListener('visibilitychange', sync);
    prefRM.addEventListener('change', () => { sync(); if (onStill) onStill(t); });
    return {
      time: () => t,
      setActive(v) {
        const next = !!v;
        if (next === active) return;
        active = next;
        if (active && onStill) onStill(t);
        sync();
      }
    };
  };

  /* Engine 1: R3 — 3D picture tilt & sheen */
  $$('.r3').forEach(el => {
    const img = el.querySelector('img:last-of-type');
    if (img && !el.querySelector('.gl') && !el.matches('.nd')) {
      const gl = img.cloneNode();
      gl.className = 'gl';
      gl.alt = '';
      gl.setAttribute('aria-hidden', 'true');
      img.after(gl);
    }
    trackPtr(
      el,
      (x, y) => {
        el.style.setProperty('--ry', ((x - 0.5) * 14).toFixed(2) + 'deg');
        el.style.setProperty('--rx', ((0.5 - y) * 10).toFixed(2) + 'deg');
      },
      () => { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); }
    );
    if (matchMedia('(hover: none)').matches) el.addEventListener('click', () => el.classList.toggle('on'));
  });

  /* Engine 2: LOOP — 60fps-capped 2D canvas loop */
  const LOOP = (c, draw, opts = {}) => {
    const g = c && c.getContext('2d');
    if (!g) return { setActive() {} };
    const maxDpr = opts.maxDpr || 1.5;
    let cw = 1, ch = 1;
    const paint = (t, dt) => { g.clearRect(0, 0, cw, ch); draw(g, cw, ch, t, dt); };
    const runner = createRunner(c, {
      rootMargin: opts.rootMargin || '80px 0px',
      active: opts.active !== undefined ? !!opts.active : true,
      onFrame: (t, dt) => paint(t, dt),
      onStill: t => paint(t, 0)
    });
    const size = () => {
      const d = Math.min(maxDpr, devicePixelRatio || 1);
      cw = c.clientWidth || 1;
      ch = c.clientHeight || 1;
      c.width = Math.max(1, Math.round(cw * d));
      c.height = Math.max(1, Math.round(ch * d));
      g.setTransform(d, 0, 0, d, 0, 0);
      if (opts.active !== false || prefRM.matches) paint(runner.time(), 0);
    };
    new ResizeObserver(size).observe(c);
    size();
    return runner;
  };

  /* Engine 3: Shared 3D dust grains + pre-baked sharp/soft/heavy offscreen sprites */
  const GRAINS = Array.from({ length: 6 }, (_, i) => Object.assign(new Image(), { src: `${IMG}gr_${i}.webp` }));

  const bakeTrio = img => {
    const make = (down, spread) => {
      const out = document.createElement('canvas');
      out.width = out.height = 64;
      const ctx = out.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      if (!down) { ctx.drawImage(img, 10, 10, 44, 44); return out; }
      const tmp = document.createElement('canvas');
      tmp.width = tmp.height = down;
      const tc = tmp.getContext('2d');
      tc.imageSmoothingQuality = 'high';
      tc.drawImage(img, 2, 2, down - 4, down - 4);
      for (const [ox, oy, a] of [[0, 0, 0.36], [-spread, 0, 0.16], [spread, 0, 0.16], [0, -spread, 0.16], [0, spread, 0.16]]) {
        ctx.globalAlpha = a;
        ctx.drawImage(tmp, 6 + ox, 6 + oy, 52, 52);
      }
      ctx.globalAlpha = 1;
      return out;
    };
    return [make(0, 0), make(18, 2.2), make(10, 4.5)];
  };

  const GRAIN_SPRITES = GRAINS.map(img => {
    const entry = { ready: false, trio: null };
    const bake = () => { if (!entry.ready && img.complete && img.naturalWidth) { entry.trio = bakeTrio(img); entry.ready = true; } };
    if (img.complete && img.naturalWidth) bake();
    else img.addEventListener('load', bake, { once: true });
    return entry;
  });

  const FLOW = (c, lines, opts = {}) => {
    if (!c) return { setActive() {} };
    const P = lines.flatMap(l => {
      const set = l.set || [0, 1, 2, 3, 4, 5];
      return Array.from({ length: l.n }, (_, i) => ({
        l, o: i / l.n + (Math.random() * 0.4) / l.n, j: Math.random() * 2 - 1, k: Math.random() * 2 - 1,
        s: GRAINS[set[i % set.length]], z: l.size[0] + Math.random() * (l.size[1] - l.size[0]), r: Math.random() * 6.3
      }));
    });
    return LOOP(c, (g, W, H, t) => {
      for (const p of P) {
        const l = p.l, q = l.pts, u = (p.o + t / l.secs) % 1;
        const f = u * (q.length - 1), i = Math.min(q.length - 2, Math.floor(f)), m = f - i;
        const a = q[i], b = q[i + 1], L = k => a[k] + (b[k] - a[k]) * m;
        const sp = (l.spread || 0) * (l.pinch ? Math.max(0.08, 1 - u * l.pinch) : 1);
        const d = a.length > 2 ? L(2) : 1;
        const z = ((p.z * W) / 100) * (0.7 + 0.3 * d);
        const al = Math.min(1, u / (l.fade?.[0] ?? 0.1), (1 - u) / (l.fade?.[1] ?? 0.1)) * (0.45 + 0.55 * d);
        if (al <= 0 || !p.s.complete || !p.s.naturalWidth) continue;
        g.save();
        g.globalAlpha = al;
        g.translate(((L(0) + p.j * sp) * W) / 100, ((L(1) + p.k * sp * (l.sy || 1)) * H) / 100);
        g.rotate(p.r + t * (0.6 + p.j));
        g.drawImage(p.s, -z / 2, -z / 2, z, z);
        g.restore();
      }
    }, opts);
  };

  /* Engine 4: GL — Lazy WebGL2 (starts within 400px, capped at 60fps & DPR 1.5) */
  const GL = (c, make) => {
    if (!c) return;
    const box = c.parentElement;
    const m = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, k: 0, on: 0, vx: 0, vy: 0 };
    let g = null, draw = null, inited = false, cw = 1, ch = 1;

    const prog = (v, f) => {
      const p = g.createProgram();
      [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]].forEach(([k, s]) => {
        const h = g.createShader(k);
        g.shaderSource(h, '#version 300 es\nprecision highp float;\n' + s);
        g.compileShader(h);
        g.attachShader(p, h);
      });
      g.linkProgram(p);
      const u = {};
      p.u = n => (n in u ? u[n] : (u[n] = g.getUniformLocation(p, n)));
      p._p = p;
      progs.push(p);
      return p;
    };

    let progs = [], ready = false, extPar = null;
    const isReady = () => {
      if (ready) return true;
      if (extPar && progs.some(p => !g.getProgramParameter(p, extPar.COMPLETION_STATUS_KHR))) return false;
      ready = true;
      return true;
    };

    const paint = (t, d) => {
      if (!inited || !cw || !ch || !draw || !isReady()) return;
      const q = 1 - Math.exp(-d * 9), ox = m.x, oy = m.y;
      m.x += (m.tx - m.x) * q;
      m.y += (m.ty - m.y) * q;
      m.k += (m.on - m.k) * (1 - Math.exp(-d * 5));
      m.vx = d ? (m.x - ox) / d : 0;
      m.vy = d ? (m.y - oy) / d : 0;
      g.viewport(0, 0, c.width, c.height);
      g.clearColor(0, 0, 0, 0);
      g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
      draw(cw, ch, t, d, c.width / cw);
    };

    const size = t => {
      if (!inited) return;
      const d = Math.min(1.5, devicePixelRatio || 1);
      cw = c.clientWidth || 1;
      ch = c.clientHeight || 1;
      c.width = Math.max(1, Math.round(cw * d));
      c.height = Math.max(1, Math.round(ch * d));
      paint(t, 0);
    };

    const runner = createRunner(box, {
      rootMargin: '400px 0px',
      onEnter() {
        if (inited) return;
        g = c.getContext('webgl2', { antialias: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
        if (!g) return;
        extPar = g.getExtension('KHR_parallel_shader_compile');
        inited = true;
        progs = [];
        ready = false;
        draw = make(g, prog, m, prefRM.matches);
        c.addEventListener('webglcontextlost', e => e.preventDefault());
        c.addEventListener('webglcontextrestored', () => {
          progs = [];
          ready = false;
          draw = make(g, prog, m, prefRM.matches);
          size(runner.time());
        });
        new ResizeObserver(() => size(runner.time())).observe(c);
        size(runner.time());
        if (prefRM.matches && extPar) {
          const waitStill = () => (isReady() ? paint(runner.time(), 0) : requestAnimationFrame(waitStill));
          requestAnimationFrame(waitStill);
        }
      },
      onFrame: paint,
      onStill: t => paint(t, 0)
    });

    box.addEventListener('pointermove', e => {
      if (prefRM.matches || !inited) return;
      const b = c.getBoundingClientRect();
      m.tx = (e.clientX - b.left) / b.width;
      m.ty = (e.clientY - b.top) / b.height;
      if (!m.on && m.k < 0.05) { m.x = m.tx; m.y = m.ty; }
      m.on = 1;
    }, { passive: true });
    box.addEventListener('pointerleave', () => { m.on = 0; });
  };

  /* Pause off-screen CSS animations */
  if ('IntersectionObserver' in window) {
    const offIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('off', !e.isIntersecting)), { rootMargin: '100px' });
    $$('.brandHero, .pageBreak, .sciScene, .recordStory, .tilesImageSection, .ctaParticles').forEach(el => offIO.observe(el));
  }

  /* Pointer-tracking hooks: [02] hero tilt, [01] gloss card, [03] tablet photo, Magic Card spotlight */
  $$('.k02').forEach(w => {
    const f = $('.f', w);
    if (!f) return;
    trackPtr(w, (x, y) => {
      x = Math.min(1, Math.max(0, x)); y = Math.min(1, Math.max(0, y));
      f.style.setProperty('--ry', ((x - 0.5) * 18 - 3).toFixed(2) + 'deg');
      f.style.setProperty('--rx', ((0.5 - y) * 12 + 2).toFixed(2) + 'deg');
      f.style.setProperty('--x', (x * 100).toFixed(1) + '%');
      f.style.setProperty('--y', (y * 100).toFixed(1) + '%');
    }, () => ['--rx', '--ry', '--x', '--y'].forEach(p => f.style.removeProperty(p)));
  });

  $$('.k01').forEach(el => trackPtr(el, (_x, _y, px, py) => { el.style.setProperty('--x', px.toFixed(1) + 'px'); el.style.setProperty('--y', py.toFixed(1) + 'px'); }));
  $$('.k03').forEach(el => trackPtr(el, (x, y) => { el.style.setProperty('--bx', ((0.5 - x) * -12).toFixed(1) + 'px'); el.style.setProperty('--by', ((0.5 - y) * -10).toFixed(1) + 'px'); }, () => { el.style.removeProperty('--bx'); el.style.removeProperty('--by'); }));
  $$('.recordDestinations details, .productQAGroup').forEach(el => {
    el.classList.add('magicSpot');
    trackPtr(el, (_x, _y, px, py) => { el.style.setProperty('--mx', px.toFixed(1) + 'px'); el.style.setProperty('--my', py.toFixed(1) + 'px'); });
  });

  /* [09] Hero air sampling pump dust intake (confined over dark background) */
  $$('.k09').forEach(el => FLOW($('canvas', el), [{ n: 14, secs: 4.5, size: [1.1, 2.2], spread: 4.5, pinch: 1.05, fade: [0.22, 0.14], pts: [[2, 42], [8, 37], [14, 32.5], [20, 28.6]] }]));

  /* [27] Live WebGL2 Airflow break */
  $$('.k27').forEach(box => GL($('canvas', box), (g, prog, m) => {
    const S = getComputedStyle(box);
    const rgb = n => { const h = S.getPropertyValue(n).trim().slice(1); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16) / 255); };
    const NU = 150, NV = 6, N = 17, L = 6;
    const wave = `uniform float T;uniform vec2 V;uniform vec3 M;float base(float x){return .74*sin(x*.31-T*.4)+.24*sin(x*.74-T*.63+1.);}`;
    const A = prog(
      `${wave}uniform float LINE,PX;out vec3 n;out vec3 col;out float sh,vs;
      float h(float i){return fract(sin(i*127.1+3.7)*43758.5453);}
      vec3 P(float x,float s,float i){float a=h(i),b=h(i+31.),c=h(i+57.),gx=mod(T*2.7,V.x+13.)-V.x*.5-6.5,q=(x-gx)/2.3,gust=exp(-q*q),open=.30+.70*pow(.5+.5*sin(x*.21+i*.21-T*.23),2.)+.35*gust,o=(mod(i*7.,17.)-8.)/8.;
       float z=base(x)+o*1.02*open+(.12+.20*a)*sin(x*(.40+.34*b)+i*1.7-T*(.75+.5*c)),fl=(.35+gust)*sin(x*(1.5+.5*a)-T*(3.1+b)+i*2.1),tw=.35+1.25*sin(x*(.26+.14*a)+i*.77-T*.55)+fl*.34,w=mix(.09,.4,b*b)*(.60+.55*open);
       if(LINE>.5){z=base(x)+(a-.5)*1.5*open+.12*sin(x*.6+i*2.-T*1.1)+fl*.05;tw=0.;w=PX*.75;}
       float y=(i/16.-.5)*5.+s*w*sin(tw)*1.7+.35*sin(x*.4+i);z+=s*w*cos(tw)+fl*.07*s;float d=(x-M.x)*.75,k=M.z*exp(-d*d)*.62;z+=k*tanh((z-M.y)*2.4);return vec3(x,y,z);}
      const vec2 C[6]=vec2[6](vec2(0,0),vec2(1,0),vec2(0,1),vec2(0,1),vec2(1,0),vec2(1,1));
      void main(){int q=gl_VertexID/6,k=gl_VertexID%6;vec2 c=C[k];float u=(float(q/${NV})+c.x)/${NU}.,v=(float(q%${NV})+c.y)/${NV}.,i=float(gl_InstanceID),x=(u-.5)*(V.x+1.),s=v*2.-1.;
       vec3 p=P(x,s,i),du=P(x+.03,s,i)-p,dv=P(x,s+.04,i)-p;n=normalize(cross(du,dv))+normalize(dv+vec3(0,1e-5,0))*s*.42;vs=s;
       vec3 K[7]=vec3[7](vec3(.36,.55,.55),vec3(.48,.44,.69),vec3(.68,.81,.88),vec3(.46,.64,.64),vec3(.61,.57,.79),vec3(.3,.44,.51),vec3(.84,.89,.94));
       col=LINE>.5?vec3(.9,.95,.97):K[int(mod(i*3.+1.,7.))];sh=1.-smoothstep(-2.5,2.6,p.y)*.42;gl_Position=vec4(p.x/V.x*2.,p.z/V.y*2.,p.y/12.,1.);}`,
      `in vec3 n;in vec3 col;in float sh,vs;uniform float LINE;out vec4 o;
      float soft(vec3 r,vec3 d,vec2 s,float e){vec3 x=normalize(cross(vec3(0,0,1),d)),y=cross(d,x);float k=dot(r,d);vec2 q=abs(vec2(dot(r,x),dot(r,y)))/max(k,.01)-s;return step(0.,k)*smoothstep(e,-e,q.x)*smoothstep(e,-e,q.y);}
      void main(){if(LINE>.5){o=vec4(col*.8,.8);return;}vec3 N=normalize(n);if(N.y>0.)N=-N;vec3 R=reflect(vec3(0,1,0),N),b=pow(col,vec3(2.2));float f=.05+.95*pow(1.-clamp(-N.y,0.,1.),5.);
       vec3 e=mix(vec3(.06,.055,.1),vec3(.42,.5,.58),smoothstep(-.7,.9,R.z))+vec3(1.,.96,.91)*2.3*soft(R,normalize(vec3(-.35,-.62,.66)),vec2(1.1,.16),.3)+vec3(.86,.83,1.)*1.5*soft(R,normalize(vec3(.72,-.35,.45)),vec2(.22,.7),.28)+vec3(.8,.95,.96)*1.0*soft(R,normalize(vec3(.1,-.8,-.55)),vec2(1.3,.1),.16);
       float d=.42+.62*max(0.,dot(N,normalize(vec3(-.45,-.6,.66))))+.16*max(0.,dot(N,normalize(vec3(.6,-.3,-.5))));
       vec3 c=b*d*1.25+e*(f+.13)*mix(vec3(1.),b*1.6,.25);c*=sh*(1.-.16*vs*vs);c=c*(1.+c*.12)/(1.+c*.55)*1.28;o=vec4(pow(c,vec3(1./2.2)),1.);}`
    );
    const B = prog(
      `${wave}out vec2 p;void main(){p=vec2(gl_VertexID%2*4-1,gl_VertexID/2*4-1);gl_Position=vec4(p,.999,1.);p*=V*.5;}`,
      `${wave}in vec2 p;uniform vec3 a,b;uniform float PX;out vec4 o;void main(){float d=p.y-base(p.x);vec3 c=mix(b*mix(vec3(1.),vec3(.7,.74,.82),.55*exp(d*2.4)*smoothstep(-2.4,-.7,d)),a+.05*exp(-d*1.1),smoothstep(-PX,PX,d));o=vec4(c,1.);}`
    );
    g.bindVertexArray(g.createVertexArray());
    const a = rgb('--top'), b = rgb('--bot');
    return (W, H, t) => {
      const h = 5.1, w = (h * W) / H, px = h / H;
      g.disable(g.BLEND);
      for (const p of [B, A]) { g.useProgram(p); g.uniform1f(p.u('T'), t); g.uniform2f(p.u('V'), w, h); g.uniform3f(p.u('M'), (m.x - 0.5) * w, (0.5 - m.y) * h, m.k); g.uniform1f(p.u('PX'), px); }
      g.useProgram(B); g.disable(g.DEPTH_TEST); g.uniform3fv(B.u('a'), a); g.uniform3fv(B.u('b'), b); g.drawArrays(g.TRIANGLES, 0, 3);
      g.useProgram(A); g.enable(g.DEPTH_TEST); g.uniform1f(A.u('LINE'), 0); g.drawArraysInstanced(g.TRIANGLES, 0, NU * NV * 6, N);
      g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.uniform1f(A.u('LINE'), 1); g.drawArraysInstanced(g.TRIANGLES, 0, NU * NV * 6, L);
    };
  }));

  /* Pre-decode sciScene 3D instrument renders 400px before reaching #sciScene */
  const sciSection = $('#sciScene');
  if (sciSection && 'IntersectionObserver' in window) {
    new IntersectionObserver((es, obs) => {
      if (!es[0].isIntersecting) return;
      obs.disconnect();
      $$('.sciVisual img', sciSection).forEach(im => { im.loading = 'eager'; im.decode?.().catch(() => {}); });
    }, { rootMargin: '400px 0px' }).observe(sciSection);
  }

  /* Science-scene step-gated canvases: [10] Sorbent tube, [12] Dust cyclone, [40] Dust */
  const sci = { tube: [], cyclone: [], dust: [] };
  window.__myihKit = {
    sci: {
      setPhase(ph) {
        sci.cyclone.forEach(c => c.setActive(ph === 3));
        sci.tube.forEach(c => c.setActive(ph === 4));
        sci.dust.forEach(c => c.setActive(ph >= 3));
      }
    }
  };

  $$('.k10').forEach(el => sci.tube.push(FLOW($('canvas', el), [{ n: 22, secs: 5, size: [0.45, 0.95], spread: 7, sy: 3.2, pinch: 1.4, fade: [0.16, 0.1], pts: [[-1, 57], [4, 56.4], [8.6, 55.6], [14, 54.7], [20, 53.8], [27, 52.7], [31, 52.1]] }], { active: false, maxDpr: 1.5 })));

  $$('.k12').forEach(el => {
    const hx = (y0, y1, r0, r1, n, ph = 0) => Array.from({ length: 91 }, (_, i) => {
      const u = i / 90, a = ph + u * n * 6.283, q = r0 + (r1 - r0) * u;
      return [49.3 + q * Math.cos(a), y0 + (y1 - y0) * u + q * 0.2 * Math.sin(a), (Math.sin(a) + 1) / 2];
    });
    sci.cyclone.push(FLOW($('canvas', el), [
      { n: 9, secs: 5.2, size: [3, 4.4], set: [1, 4], fade: [0.06, 0.05], pts: [[20, 53.4, 1], [34, 52.8, 1], ...hx(52, 77, 9.5, 3, 5, 1.6), [49.3, 84, 0.6]] },
      { n: 20, secs: 6.4, size: [1.1, 1.9], set: [2, 3, 5], fade: [0.06, 0.06], pts: [[20, 53, 1], [34, 52.6, 1], ...hx(52, 66, 9, 4.5, 3.5, 1.6), [49.3, 62, 0.8], [49.3, 52, 0.8], [49.3, 42, 0.8], [49.3, 33.5, 0.8]] }
    ], { active: false, maxDpr: 1.5 }));
  });

  $$('.k40').forEach(c => {
    const host = c.closest('.sciSticky') || c.parentElement, m = { x: -999, y: -999 };
    const P = Array.from({ length: 45 }, (_, i) => {
      const d = Math.random() ** 1.7;
      return { x: Math.random(), y: Math.random(), d, tier: d > 0.78 ? 2 : d < 0.24 ? 1 : 0, sp: GRAIN_SPRITES[i % 6], r: Math.random() * 6.3, a: Math.random() * 6.3, ox: 0, oy: 0 };
    }).sort((a, b) => a.d - b.d);
    host.addEventListener('pointermove', v => { const b = c.getBoundingClientRect(); m.x = v.clientX - b.left; m.y = v.clientY - b.top; }, { passive: true });
    host.addEventListener('pointerleave', () => { m.x = m.y = -999; });
    sci.dust.push(LOOP(c, (g, W, H, t, dt) => {
      for (const p of P) {
        p.a += dt * 0.5;
        p.x = (p.x + dt * (0.004 + 0.016 * p.d) * (1 + Math.cos(p.a) * 0.5) + 1.1) % 1.1;
        p.y = (p.y + Math.sin(p.a) * dt * 0.012 * (0.4 + p.d) + 1.1) % 1.1;
        const x = p.x * W - W * 0.05, y = p.y * H - H * 0.05, dx = x - m.x, dy = y - m.y, q = Math.hypot(dx, dy) || 1;
        const f = Math.max(0, 1 - q / 130) * 80 * (0.4 + p.d);
        p.ox += ((dx / q) * f - p.ox) * 0.1; p.oy += ((dy / q) * f - p.oy) * 0.1;
        if (!p.sp.ready) continue;
        const z = (6 + 48 * p.d * p.d) * 1.45;
        g.save(); g.globalAlpha = 0.35 + 0.6 * Math.min(1, p.d * 1.6);
        g.translate(x + p.ox, y + p.oy); g.rotate(p.r + t * 0.18 * (p.d - 0.4));
        g.drawImage(p.sp.trio[p.tier], -z / 2, -z / 2, z, z); g.restore();
      }
    }, { maxDpr: 1, active: false }));
  });

  /* [29] Live WebGL2 Dust filter break */
  $$('.k29').forEach(b => {
    const [c1, c2] = $$('canvas', b), im = $('img', b), S = { p: -1, wait: 2.5 };
    let mx = -1, mk = 0;
    GL(c1, (g, prog, m) => {
      const A = prog(
        `out vec2 u;void main(){vec2 p=vec2(gl_VertexID%2*4-1,gl_VertexID/2*4-1);u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0,1);}`,
        `in vec2 u;uniform sampler2D I;uniform vec2 R;uniform float T,PU,MX,MK;out vec4 o;
        void main(){float s=min(1.,R.x/R.y/4.762),x=(u.x-.5)*s+.5,w=u.x*R.x,q=(u.x-PU)*R.x/120.,p=step(-.5,PU)*exp(-q*q),k=(u.x-MX)*R.x/110.,c=MK*exp(-k*k),keep=smoothstep(.93,.62,u.y);
         vec2 a=vec2(x+keep*(.0012*sin(u.y*9.+w*.02-T*1.6)+.004*p*sin(q*3.)),u.y+keep*(.006*sin(w*.012-T*1.25)+.004*sin(w*.031+T*.9)-.045*p*sin(q*2.6+1.2)-.030*c));
         vec4 t=texture(I,clamp(a,vec2(0),vec2(1)));float sw=exp(-pow((fract(T*.055)*1.6-.3-u.x)*3.2,2.));
         t.rgb*=1.+.16*sw*keep+.30*p*keep+.10*c*keep;t.rgb+=t.a*vec3(.1,.22,.22)*smoothstep(.45,.8,u.y)*keep*(.30+.35*sin(w*.006-T*.8)*.5);o=min(t,vec4(t.a))*smoothstep(.0,.2,u.y);}`
      );
      const tx = g.createTexture();
      let ok = false, D;
      g.bindVertexArray(g.createVertexArray());
      const up = () => {
        if (ok) return;
        g.bindTexture(g.TEXTURE_2D, tx); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
        [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T].forEach(w => g.texParameteri(g.TEXTURE_2D, w, g.CLAMP_TO_EDGE));
        ok = true; im.style.opacity = '0'; D && D();
      };
      im.loading = 'eager';
      if (im.complete && im.naturalWidth) up();
      else { im.addEventListener('load', up, { once: true }); im.decode().then(up).catch(() => {}); }
      return (W, H, t, d) => {
        D = () => { g.useProgram(A); g.bindTexture(g.TEXTURE_2D, tx); g.uniform2f(A.u('R'), W, H); g.uniform1f(A.u('T'), t); g.uniform1f(A.u('PU'), S.p); g.uniform1f(A.u('MX'), m.x); g.uniform1f(A.u('MK'), m.k); g.drawArrays(g.TRIANGLES, 0, 3); };
        mx = m.x; mk = m.k;
        if ((S.wait -= d) < 0) { S.p += d * 0.52; if (S.p > 1.25) { S.p = -1; S.wait = 5 + Math.random() * 4; } else if (S.p < -0.5) S.p = -0.2; }
        if (ok) D();
      };
    });
    const P = Array.from({ length: 72 }, (_, i) => ({ x: Math.random(), z: Math.random() ** 0.8, y: Math.random() * 1.2 - 0.6, s: GRAINS[i % 6], r: Math.random() * 6.3, w: Math.random() * 6.3, st: 0, a: 1, v: 0, h: 0, q: 0.6 + Math.random() * 0.8 })).sort((a, b) => a.z - b.z);
    LOOP(c2, (g, W, H, t, d) => {
      const n = Math.min(P.length, Math.round(W / 14));
      for (let i = 0; i < n; i++) {
        const p = P[i], land = 0.3 + 0.3 * p.z + 0.012 * Math.sin(p.w * 9);
        if (!p.st) {
          p.y += d * (0.075 + 0.1 * p.z) * p.q; p.x += d * 0.012 * Math.sin(t * 0.8 + p.w); p.r += d * (0.5 + p.q * 0.4);
          const e = ((p.x - mx) * W) / 90; p.x += d * mk * 0.1 * Math.sign(e) * Math.exp(-e * e);
          if (p.y >= land) { p.st = 1; p.h = 3 + Math.random() * 6; p.y = land; p.v = 0; }
        } else if (p.st === 1) {
          p.h -= d; p.y = Math.min(land + 0.02, p.y + d * 0.004);
          if (S.p > -0.5 && Math.abs(((p.x - S.p) * W) / 80) < 1 && Math.random() < 0.35) { p.st = 2; p.v = -0.3 - Math.random() * 0.28; p.a = 1; }
          else if (p.h < 0) p.st = 3;
        } else if (p.st === 2) {
          p.v += d * 0.42; p.y += p.v * d; p.x += d * 0.03 * Math.sin(p.w * 5); p.r += d * 4; p.a -= d * 0.75;
          if (p.a <= 0) p.st = 4;
        } else p.a -= d * 1.1;
        if (p.a <= 0) { p.st = 0; p.a = 1; p.y = -0.05 - Math.random() * 0.12; p.x = Math.random(); p.q = 0.6 + Math.random() * 0.8; }
        const z = (3.2 + 9.5 * p.z * p.z) * Math.min(1.25, Math.max(0.95, W / 1100));
        const al = Math.max(0, p.a) * Math.min(1, (p.y + 0.06) * 9) * (0.55 + 0.45 * p.z);
        if (al <= 0 || !p.s.complete || !p.s.naturalWidth) continue;
        if (p.st === 1 || p.st === 3) { g.globalAlpha = al * 0.35; g.fillStyle = '#2b2836'; g.beginPath(); g.ellipse(p.x * W + 1, p.y * H + z * 0.42, z * 0.55, z * 0.2, 0, 0, 7); g.fill(); }
        g.save(); g.globalAlpha = al; g.translate(p.x * W, p.y * H); g.rotate(p.r); g.drawImage(p.s, -z / 2, -z / 2, z, z); g.restore();
      }
      g.globalAlpha = 1;
    }, { maxDpr: 1.5, rootMargin: '200px 0px' });
  });

  /* [28] Live WebGL2 Sound break (noise spectrum bars, cursor & click reactive) */
  $$('.k28').forEach(box => GL($('canvas', box), (g, prog, m) => {
    const MAX = 260, D = new Float32Array(MAX * 2), lv = new Float32Array(MAX), pk = new Float32Array(MAX), pv = new Float32Array(MAX);
    const hs = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
    const nz = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return (hs(i, j) * (1 - u) + hs(i + 1, j) * u) * (1 - v) + (hs(i, j + 1) * (1 - u) + hs(i + 1, j + 1) * u) * v; };
    let W0 = 0, next = 0, B = [];
    const A = prog(
      `layout(location=0)in vec2 d;uniform vec2 R;uniform float S,MODE;out vec2 p;out float hh,x01;flat out float rr;
      void main(){vec2 q=vec2(gl_VertexID%2,gl_VertexID/2)*2.-1.;rr=S*.34;hh=max(rr+.5,d.x*R.y*.46);float pad=MODE==0.?16.:2.;vec2 c=vec2((float(gl_InstanceID)+.5)*S,R.y*.5);
       if(MODE==0.)c+=vec2(5.,7.);if(MODE==2.){c.y-=max(hh,d.y*R.y*.46)+rr*2.1;hh=rr*.62;}x01=c.x/R.x;p=q*vec2(rr+pad,hh+pad);vec2 s=(c+p)/R;gl_Position=vec4(s.x*2.-1.,1.-s.y*2.,0,1);}`,
      `in vec2 p;in float hh,x01;flat in float rr;uniform float MODE,DPR;uniform vec2 R;out vec4 o;
      vec3 ramp(float x){vec3 a=vec3(.23,.44,.44),b=vec3(.42,.63,.63),c=vec3(.55,.68,.76),d=vec3(.49,.44,.7),e=vec3(.36,.31,.56);x=clamp(x,0.,1.)*4.;return x<1.?mix(a,b,x):x<2.?mix(b,c,x-1.):x<3.?mix(c,d,x-2.):mix(d,e,x-3.);}
      void main(){float r=min(rr,hh),y=max(abs(p.y)-(hh-r),0.),d=length(vec2(p.x,y))-r;
       if(MODE==0.){float a=exp(-max(d,0.)*max(d,0.)/46.)*.2;o=vec4(vec3(.13,.12,.18)*a,a);return;}
       float a=smoothstep(.6/DPR,-.6/DPR,d);vec2 q=vec2(p.x,y*sign(p.y))/rr;float z=sqrt(max(0.,1.-dot(q,q)));vec3 N=vec3(q.x,-q.y,z),c=ramp(x01);
       float lit=.52+.55*max(0.,dot(N,normalize(vec3(-.55,.55,.62)))),h1=smoothstep(.3,.0,abs(q.x+.42))*z,h2=smoothstep(.22,.0,abs(q.x-.7)),up=.5+.5*clamp(-p.y/(R.y*.42),-1.,1.);
       c=c*lit*(.86+.30*up)+vec3(1.,.99,.96)*h1*(.26+.40*up)+vec3(.72,.78,.95)*h2*.2;if(MODE==2.)c=mix(c,vec3(.8,.86,.9),.25);o=vec4(c*a,a);}`
    );
    g.bindVertexArray(g.createVertexArray());
    const buf = g.createBuffer();
    g.bindBuffer(g.ARRAY_BUFFER, buf); g.bufferData(g.ARRAY_BUFFER, D.byteLength, g.DYNAMIC_DRAW);
    g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); g.vertexAttribDivisor(0, 1);
    const add = (x, v, w, a, l) => B.push({ x, v, w, a, l, b: 0 });
    const sim = (W, n, s, t, d) => {
      if ((next -= d) < 0) { next = 0.55 + Math.random() * 1.1; const big = Math.random() < 0.22; add(-0.06 + Math.random() * 0.75, 0.05 + Math.random() * 0.1, big ? 0.05 : 0.07 + Math.random() * 0.1, big ? 0.95 : 0.35 + Math.random() * 0.42, big ? 1.5 : 2.2 + Math.random() * 2); }
      B = B.filter(b => { b.b += d; b.x += b.v * d; return b.b < b.l; });
      for (let i = 0; i < n; i++) {
        const x = (i + 0.5) / n; let e = 0.13 + 0.1 * nz(i * 0.16 - t * 1.1, 2);
        for (const b of B) { const q = (x - b.x) / b.w; if (q > -3 && q < 3) e += b.a * Math.exp(-q * q) * Math.min(1, b.b * 7) * Math.pow(1 - b.b / b.l, 0.8); }
        const q = ((x - m.x) * W) / 70;
        e = Math.min(1, Math.min(1.1, e + m.k * 0.55 * Math.exp(-q * q)) * (0.3 + 0.85 * nz(i * 0.83 + 7, t * 5.2)) + 0.03);
        lv[i] += (e - lv[i]) * (1 - Math.exp(-d * (e > lv[i] ? 20 : 5)));
        if (lv[i] > pk[i]) { pk[i] = lv[i]; pv[i] = -0.05; } else { pv[i] += d * 0.55; if (pv[i] > 0) pk[i] = Math.max(lv[i], pk[i] - pv[i] * d * 1.6); }
        D[i * 2] = lv[i]; D[i * 2 + 1] = pk[i];
      }
    };
    box.addEventListener('pointerdown', e => { const x = (e.clientX - box.getBoundingClientRect().left) / box.clientWidth; [-1, 1].forEach(s => add(x, s * 0.32, 0.035, 0.85, 1.5)); add(x, 0, 0.05, 1, 0.7); });
    add(0.16, 0.03, 0.1, 0.7, 4); add(0.5, 0.04, 0.12, 0.6, 5); add(0.82, 0.03, 0.09, 0.85, 4.5);
    return (W, H, t, d, dpr) => {
      const s = Math.max(7.5, Math.min(11, W / 130)), n = Math.min(MAX, Math.ceil(W / s));
      if (W !== W0 || !d) { if (!W0) for (let i = 0; i < 70; i++) sim(W, n, s, t - 1.4 + i * 0.02, 0.02); W0 = W; }
      if (d) sim(W, n, s, t, d);
      g.bindBuffer(g.ARRAY_BUFFER, buf); g.bufferSubData(g.ARRAY_BUFFER, 0, D);
      g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      g.useProgram(A); g.uniform2f(A.u('R'), W, H); g.uniform1f(A.u('S'), s); g.uniform1f(A.u('DPR'), dpr);
      for (const k of [0, 1, 2]) { g.uniform1f(A.u('MODE'), k); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, n); }
    };
  }));

  /* [08] Noise sample drawer, [35] 20% count-up, [25] Export file accordions */
  $$('.k08').forEach(card => {
    const btn = $('.k08-drawer-toggle', card);
    const toggle = () => { const open = card.classList.toggle('on'); if (btn) btn.setAttribute('aria-expanded', String(open)); };
    if (btn) btn.addEventListener('click', ev => { ev.stopPropagation(); toggle(); });
    card.addEventListener('click', ev => { if (!ev.target.closest('button, a')) toggle(); });
  });

  $$('.k35 strong, .k35 b').forEach(el => {
    const target = parseFloat(el.textContent);
    if (!Number.isFinite(target) || prefRM.matches || !('IntersectionObserver' in window)) return;
    const suffix = el.textContent.replace(/[\d.\s]+/, '') || '%';
    new IntersectionObserver((es, obs) => {
      if (!es[0].isIntersecting) return;
      obs.disconnect();
      const start = performance.now();
      const tick = now => {
        const q = Math.min(1, (now - start) / 1400);
        el.textContent = (q >= 1 ? target : Math.round(target * (1 - (1 - q) ** 3))) + suffix;
        if (q < 1 && !prefRM.matches) requestAnimationFrame(tick); else el.textContent = target + suffix;
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.55 }).observe(el);
  });

  $$('.k25-btn[data-dest]').forEach(btn => btn.addEventListener('click', () => {
    const idx = Number(btn.dataset.dest);
    $$('.recordDestinations details').forEach((d, i) => { d.open = i === idx; });
    $$('.k25-btn').forEach(b => b.classList.toggle('on', b === btn));
  }));

  /* Top hairline progress (rAF-throttled, zero read/write interleaving) */
  const topBarFill = $('#bar i');
  if (topBarFill) {
    let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight), scrollRaf = 0;
    const measure = () => { maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight); };
    const paint = () => { scrollRaf = 0; topBarFill.style.transform = `scaleX(${Math.max(0, Math.min(1, window.scrollY / maxScroll)).toFixed(4)})`; };
    const onScroll = () => { if (!scrollRaf) scrollRaf = requestAnimationFrame(paint); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => { measure(); onScroll(); }, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.body);
    paint();
  }

  /* [34] Perspective rise-into-view reveals */
  const k34 = $$('.k34-group');
  if (k34.length) {
    if (prefRM.matches || !('IntersectionObserver' in window)) k34.forEach(g => g.classList.add('go', 'settled'));
    else {
      document.documentElement.classList.add('has-k34');
      const reveal = g => { if (!g.classList.contains('go')) { g.classList.add('go'); setTimeout(() => g.classList.add('settled'), 1400); } };
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } }), { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
      k34.forEach(g => (g.getBoundingClientRect().top < window.innerHeight * 0.96 ? reveal(g) : io.observe(g)));
    }
  }

  if (typeof window.__myihSciPhase === 'number') window.__myihKit.sci.setPhase(window.__myihSciPhase);

  /* Tap + keyboard toggle parity */
  $$('.k02 .f, .heroPumpWrap, .k36 .wf-step, .k01, .k03, .k06').forEach(el => {
    el.addEventListener('click', ev => { if (!ev.target.closest('a, button') && (matchMedia('(hover: none)').matches || ev.pointerType === 'touch')) el.classList.toggle('on'); });
    el.addEventListener('keydown', ev => { if ((ev.key === 'Enter' || ev.key === ' ') && !ev.target.closest('a, button, summary')) { ev.preventDefault(); el.classList.toggle('on'); } });
  });
})();
