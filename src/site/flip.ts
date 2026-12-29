import { DARK, Project } from './projects';

const div = (cls: string, ...kids: Node[]) => { const e = document.createElement('div'); e.className = cls; e.append(...kids); return e; };
const text = (tag: string, value: string, cls = '') => { const e = document.createElement(tag); e.className = cls; e.textContent = value; return e; };
let busy = false;

/**
 * Lifts a sleeve out of Cover Flow and turns it over. Its back is the top of the project's page, which grows to fill the page
 * area. `go` then changes the page underneath, and the back fades to show it. It lives outside React because the homepage has gone by then.
 *
 * The two sides are separate flat panels that change over while edge-on, and only their transforms move. One card with two faces
 * flickered in WebKit (every browser on an iPhone): the front showed through the back, and its pictures vanished as it was resized.
 */
export async function flipTo(cover: HTMLElement, p: Project, go: () => unknown) {
    if (busy) return;
    const field = p.field;
    if (!field || matchMedia('(prefers-reduced-motion: reduce)').matches || !cover.animate) { go(); return; }
    busy = true;
    const from = cover.getBoundingClientRect(), area = cover.closest('.mn')!.getBoundingClientRect(), W = area.width, H = innerHeight;

    const front = cover.firstElementChild!.cloneNode(true) as HTMLElement;
    front.className = 'side front';
    front.style.cssText = `left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;--k:${cover.style.getPropertyValue('--k')};--t:${cover.style.getPropertyValue('--t')}`;
    const page = div('sky' + (field[1] === '#0b1733' ? '' : ' dk'), document.querySelector('header.top')!.cloneNode(true), div('w hh', div('', text('h1', p.name), text('p', p.lead, 'lead'))));
    page.style.cssText = `--f1:${field[0]};--fi1:${field[1]};--f2:${DARK[field[0]]}`;
    const back = div('side back mn', page), layer = div('flip', back, front);
    back.style.cssText = `left:${area.left}px;width:${W}px;transform-origin:50% ${H / 2}px;transform:rotateY(90deg)`;
    layer.style.opacity = '.01'; layer.inert = true; layer.ariaHidden = 'true';
    document.body.append(layer);
    const done = () => { layer.remove(); cover.style.opacity = ''; busy = false; removeEventListener('pageshow', done); };
    // coming back from a project with its own website can restore this page as it was left
    addEventListener('pageshow', done);
    const drawn = (root: ParentNode, ms: number) => Promise.race([Promise.allSettled([...root.querySelectorAll('img')].map(i => i.decode())), new Promise(r => setTimeout(r, ms))]);
    const frames = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    // WebKit paints a copied picture a frame or two late, so let that happen out of sight before the swap
    await drawn(layer, 200);
    await frames(); await frames();
    layer.style.opacity = ''; cover.style.opacity = '0';

    // up to edge-on, part of the way out, then open to the full page
    const EDGE = .38, STEPS = 40, mix = (a: number, b: number, t: number) => a + (b - a) * t;
    const cx = from.left + from.width / 2, cy = from.top + from.height / 2, fx = area.left + W / 2, fy = H / 2;
    const pose = (t: number) => {
        const up = t < EDGE, u = up ? t / EDGE : (t - EDGE) / (1 - EDGE);
        const out = up ? .3 * u ** 2 : .3 + .7 * (1 - (1 - u) ** 3), turn = up ? 90 * u ** 1.7 : 90 * (1 - Math.min(1, u / .8)) ** 2.4;
        return { up, turn, x: mix(cx, fx, out), y: mix(cy, fy, out), h: mix(from.height, H, out) };
    };
    const track = (side: 'front' | 'back') => Array.from({ length: STEPS + 1 }, (_, i) => {
        const q = pose(i / STEPS), mine = side === 'front' ? q.up : !q.up, [ox, oy, h] = side === 'front' ? [cx, cy, from.height] : [fx, fy, H];
        const turn = !mine ? 90 : side === 'front' ? -q.turn : q.turn;
        return { transform: `translate(${(q.x - ox).toFixed(2)}px,${(q.y - oy).toFixed(2)}px) perspective(1800px) rotateY(${(mine ? turn : side === 'front' ? -90 : 90).toFixed(2)}deg) scale(${(q.h / h).toFixed(4)})` };
    });
    const time = { duration: 720, fill: 'forwards' as const };
    try {
        front.animate(track('front'), time);
        await back.animate(track('back'), time).finished;
        await go();
        if (p.website) return;
        await drawn(document.querySelector('.mn .sky') || document, 400);
        await frames();
        await layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: 'ease-out', fill: 'forwards' }).finished;
    } catch { /* the page still changed, or stayed where it was */ }
    done();
}
