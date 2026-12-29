import { DARK, Project } from './projects';

const div = (cls: string, ...kids: Node[]) => { const e = document.createElement('div'); e.className = cls; e.append(...kids); return e; };
const text = (tag: string, value: string, cls = '') => { const e = document.createElement(tag); e.className = cls; e.textContent = value; return e; };
let busy = false;

/**
 * Lifts a sleeve out of Cover Flow and turns it over. Its back is the top of the project's page, which grows to fill the page
 * area. `go` then changes the page underneath, and the back fades to show it. It lives outside React because the homepage has gone by then.
 */
export async function flipTo(cover: HTMLElement, p: Project, go: () => unknown) {
    if (busy) return;
    const field = p.field;
    if (!field || matchMedia('(prefers-reduced-motion: reduce)').matches || !cover.animate) { go(); return; }
    busy = true;
    const from = cover.getBoundingClientRect(), area = cover.closest('.mn')!.getBoundingClientRect(), W = area.width, H = innerHeight;

    const front = cover.firstElementChild!.cloneNode(true) as HTMLElement;
    front.className = 'side front';
    const page = div('sky' + (field[1] === '#0b1733' ? '' : ' dk'), document.querySelector('header.top')!.cloneNode(true), div('w hh', div('', text('h1', p.name), text('p', p.lead, 'lead'))));
    page.style.cssText = `--f1:${field[0]};--fi1:${field[1]};--f2:${DARK[field[0]]};min-height:${H}px`;
    const sheet = div('mn', page); sheet.style.width = W + 'px';
    const back = div('side back', sheet), card = div('card', front, back), layer = div('flip', card);
    back.style.background = matchMedia('(prefers-color-scheme: dark)').matches ? DARK[field[0]] : field[0];
    card.style.cssText = `--k:${cover.style.getPropertyValue('--k')};--t:${cover.style.getPropertyValue('--t')}`;
    layer.style.perspectiveOrigin = `${from.left + from.width / 2}px 50%`;
    layer.inert = true; layer.ariaHidden = 'true';
    document.body.append(layer); cover.style.visibility = 'hidden';
    const done = () => { layer.remove(); cover.style.visibility = ''; busy = false; removeEventListener('pageshow', done); };
    // coming back from a project with its own website can restore this page as it was left
    addEventListener('pageshow', done);

    // edge-on part of the way out, then open to the full page
    const part = .3, mix = (a: number, b: number) => a + (b - a) * part, w = mix(from.width, W);
    const time = { duration: 820, fill: 'forwards' as const }, lift = 'cubic-bezier(.5,0,.9,.6)', land = 'cubic-bezier(.15,.75,.25,1)';
    const at = (left: number, top: number, width: number, height: number, turn: number) => ({ left: left + 'px', top: top + 'px', width: width + 'px', height: height + 'px', transform: `rotateY(${turn}deg)` });
    const grow = card.animate([
        { ...at(from.left, from.top, from.width, from.height, 0), easing: lift },
        { ...at(mix(from.left, area.left), mix(from.top, 0), w, mix(from.height, H), -90), offset: .4, easing: land },
        at(area.left, 0, W, H, -180)
    ], time);
    sheet.animate([{ transform: `scale(${from.width / W})`, easing: lift }, { transform: `scale(${w / W})`, offset: .4, easing: land }, { transform: 'none' }], time);
    try {
        await grow.finished;
        await go();
        if (p.website) return;
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        await layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: 'ease-out' }).finished;
    } catch { /* the page still changed, or stayed where it was */ }
    done();
}
