
            (() => {
                const MUSIC = ''; // isi dengan nama file lagu, mis. 'lagu.mp3' (satu folder dengan HTML ini)
                const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
                const root = document.documentElement, env = $('#env'), main = $('main'), nav = $('nav'), secs = all('main>section'), box = $('#box');
                const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
                if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
                main.inert = nav.inert = true;

                function love(el, n = 7, chars = '♥♡✦') {
                    if (calm) return;
                    const r = el.getBoundingClientRect();
                    for (let i = 0; i < n; i++) {
                        const h = document.createElement('span'); h.className = 'fly'; h.textContent = chars[i % chars.length]; h.setAttribute('aria-hidden', 'true');
                        h.style.cssText = `left:${r.left + r.width * (.15 + .7 * Math.random())}px;top:${r.top + r.height * .3}px;--x:${Math.random() * 90 - 45}px;animation-delay:${i * .08}s`;
                        (el.closest('dialog') || document.body).append(h); setTimeout(() => h.remove(), 2000 + i * 80);
                    }
                }
                let tm;
                function say(t) { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(tm); tm = setTimeout(() => e.hidden = true, 4500) }

                $('#open').addEventListener('click', e => {
                    e.currentTarget.disabled = true; $('.amp').classList.add('open'); love($('.amp'), 9);
                    setTimeout(() => { env.classList.add('gone'); root.classList.remove('lock'); main.inert = nav.inert = false; scrollTo({ top: 0, behavior: 'instant' }); $('main h1').focus({ preventScroll: true }); upd() }, calm ? 0 : 2000);
                });

                // reveal on scroll
                const reveals = all('.rv,.tl li');
                if ('IntersectionObserver' in window) {
                    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px', threshold: .01 });
                    reveals.forEach(el => io.observe(el));
                } else reveals.forEach(el => el.classList.add('in'));

                // navigation + progress
                let cur = 0, tick = false, idle, held = 0;
                function tuck() { if (Date.now() < held) return; nav.classList.add('away'); clearTimeout(idle); idle = setTimeout(() => nav.classList.remove('away'), 550) }
                function upd() {
                    tick = false;
                    const max = root.scrollHeight - innerHeight;
                    $('#bar').style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
                    cur = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .45) cur = i });
                    if (max > 0 && scrollY >= max - 4) cur = secs.length - 1;
                    $('#count').textContent = `Page ${cur + 1} of ${secs.length}`;
                    $('#prev').disabled = scrollY < 10;
                    $('#next').textContent = cur === secs.length - 1 ? 'Ke awal ↑' : 'Bab berikutnya ›';
                }
                addEventListener('scroll', () => { tuck(); if (!tick) { tick = true; requestAnimationFrame(upd) } }, { passive: true });
                addEventListener('resize', upd);
                const go = i => (held = Date.now() + 1200, secs[Math.max(0, Math.min(secs.length - 1, i))].scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }));
                $('#next').addEventListener('click', () => go(cur === secs.length - 1 ? 0 : cur + 1));
                $('#prev').addEventListener('click', () => go(secs[cur].getBoundingClientRect().top < -40 ? cur : cur - 1));
                upd();

                // lightbox
                const photos = all('.ph'), big = box.querySelector('img'); let at = 0, x0 = null;
                function show(i) {
                    at = (i + photos.length) % photos.length;
                    const b = photos[at], im = b.firstElementChild, c = b.parentElement.querySelector('figcaption');
                    big.src = im.src; big.alt = im.alt; box.querySelector('p').textContent = c ? c.textContent : '';
                }
                photos.forEach((b, i) => b.addEventListener('click', () => { show(i); box.showModal() }));
                $('#lx').addEventListener('click', () => box.close());
                $('#lp').addEventListener('click', () => show(at - 1));
                $('#ln').addEventListener('click', () => show(at + 1));
                box.addEventListener('click', e => { if (e.target === box) box.close() });
                box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1) });
                box.addEventListener('touchstart', e => x0 = e.touches.length === 1 ? e.touches[0].clientX : null, { passive: true });
                box.addEventListener('touchend', e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1)); x0 = null }, { passive: true });

                // bakso
                let bites = 0;
                $('#bowl').addEventListener('click', e => {
                    const b = e.currentTarget; b.classList.remove('wig'); void b.offsetWidth; b.classList.add('wig', 'happy');
                    $('#bm').textContent = 'Bakso sederhana, kenangan luar biasa.';
                    love(b, 6);
                    if (++bites % 3 === 0) { love(b, 14, '♥🍲✨'); say('Kalau waktu itu nggak ada bakso, kira-kira kita bakal kenal juga nggak ya? Hahaha.') }
                });

                all('[data-m]').forEach(b => b.addEventListener('click', () => say(b.dataset.m)));

                const M = ['Jangan lupa senyum hari ini, Fitaa.', 'Ada seseorang yang lagi bersyukur punya kamu.', 'Kalau capek, jangan lupa istirahat ya, cantik.', 'Bakso pertama kita tetap punya tempat spesial.', 'Sending a little hug from Winata. ♡'];
                let last = -1;
                function miss(e) {
                    let i; do i = Math.floor(Math.random() * M.length); while (i === last); last = i;
                    const m = $('#msg'); m.textContent = M[i]; m.classList.remove('pop'); void m.offsetWidth; m.classList.add('pop');
                    love(e.currentTarget, 9);
                }
                $('#miss').addEventListener('click', miss);
                $('#heart2').addEventListener('click', miss);
                $('#heart').addEventListener('click', e => love(e.currentTarget, 14));

                // apology letter
                $('#sorryB').addEventListener('click', e => {
                    const l = $('#sorryL');
                    [...l.children].forEach((c, i) => c.style.setProperty('--i', i));
                    l.classList.remove('shut'); l.classList.add('unfold', 'seq');
                    e.currentTarget.setAttribute('aria-expanded', 'true'); e.currentTarget.hidden = true; l.focus({ preventScroll: true }); upd();
                });

                // notes
                all('[data-n]').forEach(b => b.addEventListener('click', () => {
                    const n = document.getElementById(b.dataset.n); n.hidden = !n.hidden; b.setAttribute('aria-expanded', String(!n.hidden));
                    if (!n.hidden) {
                        [...n.children].forEach((c, i) => c.style.setProperty('--i', i));
                        if (n.id === 'n2') { love(b, 16);[1200, 2600, 4000].forEach(t => setTimeout(() => { if (!n.hidden && n.getBoundingClientRect().bottom > 0 && n.getBoundingClientRect().top < innerHeight) love(b, 10) }, t)) }
                    }
                    upd();
                }));

                all('.sky').forEach(sky => { for (let i = 0; i < 34; i++) { const s = document.createElement('i'); s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${-Math.random() * 3}s`; sky.append(s) } });

                // video: ubah ke blob supaya lancar di HP, dan hanya satu yang main
                all('video').forEach(v => {
                    if (v.src.startsWith('data:')) {
const d = atob(v.src.split(',')[1]), u = new Uint8Array(d.length);
                    for (let i = 0; i < d.length; i++)u[i] = d.charCodeAt(i);
                    v.src = URL.createObjectURL(new Blob([u], { type: 'video/mp4' }));
}
                    v.addEventListener('play', () => all('video').forEach(o => o !== v && o.pause()));
                });

                if (MUSIC) {
                    const a = new Audio(MUSIC), m = $('#mus'); all('video').forEach(v => v.addEventListener('play', () => a.pause())); a.loop = true; a.preload = 'none'; m.hidden = false;
                    const state = () => { const on = !a.paused; m.classList.toggle('on', on); m.textContent = on ? '❚❚' : '▶'; m.setAttribute('aria-pressed', String(on)); m.setAttribute('aria-label', on ? 'Jeda musik' : 'Putar musik') };
                    a.addEventListener('play', state); a.addEventListener('pause', state);
                    m.addEventListener('click', () => a.paused ? a.play().catch(() => say('Lagunya belum bisa diputar.')) : a.pause());
                }
            })();
    