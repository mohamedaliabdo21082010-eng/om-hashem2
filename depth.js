// طبقة 3D: ميل الكروت مع السكرول واللمس، وعمق للصورة الرئيسية
(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement.style;
    const SEL = '#menu-container .lead, #menu-container .arch, #menu-container .tray, #menu-container .piece, #menu-container .side';
    const live = new Set();
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? live.add(e.target) : live.delete(e.target)), { rootMargin: '120px' });

    function bind() {
        io.disconnect(); live.clear();
        document.querySelectorAll(SEL).forEach(el => { el.classList.add('d3'); io.observe(el); });
    }
    const plainRender = renderMenu;
    renderMenu = function () { plainRender(); bind(); };

    let busy = false;
    function update() {
        busy = false;
        const hero = document.querySelector('.hero');
        if (hero) hero.style.setProperty('--hs', Math.min(scrollY * 0.12, 40).toFixed(1) + 'px');
        live.forEach(el => {
            const r = el.getBoundingClientRect();
            const d = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
            el.style.setProperty('--sx', Math.max(-1, Math.min(1, d)) * 12 + 'deg');
        });
    }
    addEventListener('scroll', () => { if (!busy) { busy = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update);

    // ميل الكارت مع الإصبع أو الماوس
    const menu = document.getElementById('menu-container');
    const tilt = (el, e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--px', (((e.clientY - r.top) / r.height) - .5) * -12 + 'deg');
        el.style.setProperty('--py', (((e.clientX - r.left) / r.width) - .5) * 12 + 'deg');
    };
    const flat = el => { el.style.setProperty('--px', '0deg'); el.style.setProperty('--py', '0deg'); };
    menu.addEventListener('pointermove', e => { const el = e.target.closest('.d3'); if (el) tilt(el, e); });
    ['pointerout', 'pointerup', 'pointercancel'].forEach(ev => menu.addEventListener(ev, e => { const el = e.target.closest('.d3'); if (el) flat(el); }));

    // الصورة الرئيسية: تتحرك مع الماوس أو ميل الموبايل
    const hero = () => document.querySelector('.hero');
    const heroTilt = (x, y) => { const h = hero(); if (h) { h.style.setProperty('--hy', x * 10 + 'deg'); h.style.setProperty('--hx', y * -8 + 'deg'); } };
    addEventListener('pointermove', e => { if (e.pointerType === 'mouse') heroTilt(e.clientX / innerWidth - .5, e.clientY / innerHeight - .5); });
    addEventListener('deviceorientation', e => { if (e.gamma != null) heroTilt(Math.max(-1, Math.min(1, e.gamma / 35)) / 2, Math.max(-1, Math.min(1, (e.beta - 50) / 35)) / 2); });

    bind(); update();
})();
                                                                                
