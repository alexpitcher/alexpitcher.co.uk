import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { allProjects, primaryLink } from './projects';
import { shotById, src } from './media';
import { Arc } from './shell';
import { flipTo } from './flip';

/** A record sleeve: its colours, and real screenshots placed on it. `w`, `x` and `y` are percentages of the sleeve, `r` is a tilt in degrees. */
type Sleeve = { slug: string; bg: string; fg: string; text?: string; pics?: { id: string; w: number; x: number; y: number; r?: number }[] };
const sleeves: Sleeve[] = [
    { slug: 'mealsplit', bg: '#8fc1ff', fg: '#0b1733', pics: [{ id: 'meal-receipts', w: 150, x: 7, y: 34 }] },
    { slug: 'lanaudit', bg: '#cfe2fb', fg: '#0b1733', pics: [{ id: 'lan-serial', w: 150, x: 7, y: 30 }] },
    { slug: 'cxedit', bg: '#0c5c4a', fg: '#fff', pics: [{ id: 'cx-interface', w: 50, x: 54, y: 36, r: 8 }, { id: 'cx-vlan', w: 56, x: 8, y: 27, r: -6 }] },
    { slug: 'controller-sidecar', bg: '#1668e3', fg: '#fff', pics: [{ id: 'side-ap', w: 50, x: 53, y: 38, r: 8 }, { id: 'side-switch', w: 56, x: 8, y: 28, r: -6 }] },
    { slug: 'project-takeback', bg: '#17382f', fg: '#fbf6ea', text: 'Could you still run what it built?' },
    { slug: 'peerforum', bg: '#e4f4ef', fg: '#0b1733', pics: [{ id: 'peer-review', w: 150, x: 7, y: 30 }] },
    { slug: 'podbahn', bg: '#eda55e', fg: '#0b1733', pics: [{ id: 'pod-player', w: 120, x: 7, y: 30 }] },
    { slug: 'railwaylink', bg: '#82aeff', fg: '#0b1733', pics: [{ id: 'rail-studio', w: 145, x: -22, y: 24 }] },
    { slug: 'borderlink', bg: '#bcc5c2', fg: '#0b1733', pics: [{ id: 'border-booth', w: 138, x: -19, y: 24 }] },
    { slug: 'colony-caretaker', bg: '#ff6a3d', fg: '#0b1733', pics: [{ id: 'colony-town', w: 140, x: -30, y: 34 }] }
];
const N = sleeves.length, FIRST = sleeves.findIndex(s => s.slug === 'controller-sidecar');
// the row is a loop of two sets, so a wide screen is full on both sides and the join is out of sight
const RING = N * 2, ring = [...sleeves, ...sleeves];
const mod = (n: number, by: number) => ((n % by) + by) % by;
/** How far ring sleeve `i` is from the front, the short way round. */
const away = (i: number, pos: number) => mod(i - pos + N, RING) - N;
const project = (slug: string) => allProjects.find(p => p.slug === slug)!;

const Face = ({ s, eager }: { s: Sleeve; eager: boolean }) => <><b>{project(s.slug).name}</b>{s.text && <em>{s.text}</em>}{s.pics?.map(p => { const { w, h } = shotById(p.id); return <img key={p.id} src={src(w > 900 ? p.id + '-sm' : p.id)} width={w} height={h} alt="" draggable={false} decoding="sync" loading={eager ? undefined : 'lazy'} style={{ width: p.w + '%', left: p.x + '%', top: p.y + '%', rotate: p.r ? p.r + 'deg' : undefined }}/>; })}</>;
/** Where a sleeve stands, given its distance from the front. It has turned fully by half a step, so neighbours never cross. */
const place = (d: number) => { const a = Math.max(-1, Math.min(1, d)), turn = Math.max(-1, Math.min(1, d * 2)); return { transform: `translateX(${(a * 66 + (d - a) * 30).toFixed(3)}%) translateZ(${(-Math.abs(a) * 150).toFixed(2)}px) rotateY(${(-turn * 62).toFixed(2)}deg)`, zIndex: 100 - Math.round(Math.abs(d) * 8) }; };

// where it was left, for coming back to the homepage
let last = FIRST;

/**
 * The homepage opening. A click on the front sleeve turns it over into the project's page. Swipe, drag, scroll sideways or use the
 * arrow keys. It goes round for ever: `pos` keeps counting. Sleeves are moved directly on each frame, and React only hears which is in front.
 */
export function CoverFlow() {
    const [start] = useState(last), [on, setOn] = useState(start), [ready, setReady] = useState(false);
    const router = useRouter(), box = useRef<HTMLDivElement>(null), row = useRef<HTMLDivElement>(null);
    const move = useRef({ pos: start, to: start, v: 0, raf: 0, reach: 99 });
    // the drag in progress: where it began and its latest speed in sleeves per second
    const drag = useRef<{ x: number; from: number; at: number; t: number; v: number } | null>(null), moved = useRef(false);
    // with the keyboard, focus moves to whichever sleeve comes to the front
    const follow = useRef(false);
    const front = on % N, p = project(sleeves[front].slug), href = primaryLink(p);

    const paint = () => {
        if (!row.current) return;
        const { pos, reach } = move.current;
        [...row.current.children].forEach((e, i) => { const d = away(i, pos), s = (e as HTMLElement).style, to = place(d); s.transform = to.transform; s.zIndex = String(to.zIndex); s.visibility = Math.abs(d) > reach ? 'hidden' : ''; });
        setOn(mod(Math.round(pos), RING));
    };
    const stop = () => { cancelAnimationFrame(move.current.raf); move.current.raf = 0; };
    /** Springs to a sleeve, keeping whatever speed it already had. */
    const go = (to: number) => {
        const m = move.current; m.to = to;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) { stop(); m.pos = to; m.v = 0; paint(); return; }
        if (m.raf) return;
        let then = performance.now();
        const frame = (now: number) => {
            for (let left = Math.min(50, now - then) / 1000; left > 0; left -= .004) { const dt = Math.min(.004, left); m.v += (210 * (m.to - m.pos) - 29 * m.v) * dt; m.pos += m.v * dt; }
            then = now;
            const rest = Math.abs(m.to - m.pos) < .0015 && Math.abs(m.v) < .02;
            if (rest) { m.pos = m.to; m.v = 0; }
            paint(); m.raf = rest ? 0 : requestAnimationFrame(frame);
        };
        m.raf = requestAnimationFrame(frame);
    };
    const hold = (pos: number) => { stop(); move.current.v = 0; move.current.pos = move.current.to = pos; paint(); };
    const open = () => { last = front; flipTo(row.current!.children[on] as HTMLElement, p, () => href.startsWith('/') ? router.push(href).catch(() => location.assign(href)) : location.assign(href)); };

    useEffect(() => { if (href.startsWith('/')) router.prefetch(href).catch(() => {}); }, [href, router]);
    useEffect(() => { if (follow.current) (row.current!.children[on] as HTMLElement).focus({ preventScroll: true }); }, [on]);
    useEffect(() => {
        const el = box.current!, m = move.current; let timer: ReturnType<typeof setTimeout>;
        // sleeves past the edges are not drawn, which keeps phones quick
        const size = new ResizeObserver(() => { if (!row.current) return; m.reach = Math.max(2, (el.clientWidth / 2 / row.current!.clientWidth / .85 - .1) / .3); paint(); });
        size.observe(el);
        // sideways scrolling, which would otherwise send the browser back a page
        const onWheel = (e: WheelEvent) => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); hold(m.pos + e.deltaX / 180); clearTimeout(timer); timer = setTimeout(() => go(Math.round(m.pos)), 120); };
        el.addEventListener('wheel', onWheel, { passive: false });
        // the pictures further round load once the page has settled
        const later = setTimeout(() => setReady(true), 600);
        return () => { size.disconnect(); el.removeEventListener('wheel', onWheel); clearTimeout(timer); clearTimeout(later); stop(); };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const endDrag = () => { const d = drag.current, m = move.current; drag.current = null; box.current!.classList.remove('held'); if (!d || !moved.current) return; m.v = Math.max(-14, Math.min(14, d.v)); go(Math.round(m.pos + m.v * .16)); };

    return <><div ref={box} className="flow" role="group" aria-label="Projects, as record sleeves"
        onKeyDown={e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); follow.current = true; go(Math.round(move.current.to) + (e.key === 'ArrowLeft' ? -1 : 1)); } }}
        onBlur={e => { if (e.relatedTarget && !box.current!.contains(e.relatedTarget as Node)) follow.current = false; }}
        onPointerDown={e => { if (e.button) return; moved.current = follow.current = false; drag.current = { x: e.clientX, from: move.current.pos, at: e.clientX, t: e.timeStamp, v: 0 }; }}
        onPointerMove={e => { const d = drag.current; if (!d) return; if (!moved.current) { if (Math.abs(e.clientX - d.x) < 6) return; moved.current = true; d.from = move.current.pos; d.x = e.clientX; box.current!.classList.add('held'); box.current!.setPointerCapture(e.pointerId); } const dt = e.timeStamp - d.t; if (dt > 0) d.v = (d.at - e.clientX) / 130 / Math.max(8, dt) * 1000; d.at = e.clientX; d.t = e.timeStamp; hold(d.from - (e.clientX - d.x) / 130); }}
        onPointerUp={endDrag} onPointerCancel={endDrag}>
        <div className="slvs" ref={row}>{ring.map((s, i) => { const x = project(s.slug), eager = ready || Math.abs(away(i, start)) < 3; return <a key={i} className={i === on ? 'slv on' : 'slv'} href={primaryLink(x)} draggable={false} tabIndex={i === on ? 0 : -1} aria-hidden={i !== on} aria-label={x.name} style={{ ...place(away(i, start)), '--k': s.bg, '--t': s.fg } as React.CSSProperties}
            onClick={e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); if (moved.current && e.detail) return; if (i === on) open(); else go(Math.round(move.current.pos + away(i, move.current.pos))); }}><span><Face s={s} eager={eager}/></span><span className="mir" aria-hidden="true"><Face s={s} eager={eager}/></span></a>; })}</div>
        <p className="cap" aria-live="polite"><b>{p.name}</b><span>{p.summary}</span></p>
    </div><div className="line"><span className="turn" aria-hidden="true"><Arc/><i/></span></div></>;
}
