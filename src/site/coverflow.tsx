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
const mod = (n: number) => ((n % N) + N) % N;
const project = (slug: string) => allProjects.find(p => p.slug === slug)!;

const Face = ({ s, eager }: { s: Sleeve; eager: boolean }) => <><b>{project(s.slug).name}</b>{s.text && <em>{s.text}</em>}{s.pics?.map(p => { const { w, h } = shotById(p.id); return <img key={p.id} src={src(w > 900 ? p.id + '-sm' : p.id)} width={w} height={h} alt="" draggable={false} loading={eager ? undefined : 'lazy'} style={{ width: p.w + '%', left: p.x + '%', top: p.y + '%', rotate: p.r ? p.r + 'deg' : undefined }}/>; })}</>;
/** Where a sleeve stands, as a transform in shares of its own width, given its distance from the front. */
const place = (d: number): React.CSSProperties => { const a = Math.max(-1, Math.min(1, d)); return { transform: `translateX(${(a * 66 + (d - a) * 30).toFixed(2)}%) translateZ(${(-Math.abs(a) * 150).toFixed(1)}px) rotateY(${(-a * 62).toFixed(2)}deg)`, zIndex: 100 - Math.round(Math.abs(d) * 10) }; };

// where it was left, for coming back to the homepage
let last = FIRST;

/** The homepage opening. A click on the front sleeve turns it over into the project's page. Swipe, drag, scroll sideways or use the arrow keys. It goes round for ever: `pos` keeps counting, and a sleeve's place is worked out from it. */
export function CoverFlow() {
    const [pos, setPos] = useState(last);
    const [held, setHeld] = useState(false);
    const router = useRouter(), box = useRef<HTMLDivElement>(null);
    // the drag in progress: where it began, whether it has moved, and its latest speed in sleeves per millisecond
    const drag = useRef<{ x: number; from: number; at: number; t: number; v: number } | null>(null), moved = useRef(false);
    const front = mod(Math.round(pos)), p = project(sleeves[front].slug), href = primaryLink(p);
    const open = () => { last = front; flipTo(box.current!.querySelector<HTMLElement>('.cv.on')!, p, () => href.startsWith('/') ? router.push(href) : location.assign(href)); };
    useEffect(() => { if (href.startsWith('/')) router.prefetch(href); }, [href, router]);
    // with the keyboard, focus moves to whichever sleeve comes to the front
    const follow = useRef(false);
    useEffect(() => { if (follow.current) box.current!.querySelector<HTMLElement>('.cv.on')!.focus({ preventScroll: true }); follow.current = false; }, [pos]);
    const step = (by: number) => setPos(n => Math.round(n) + by);
    const settle = (extra = 0) => { setHeld(false); setPos(n => Math.round(n + extra)); };

    // sideways scrolling, which would otherwise send the browser back a page
    useEffect(() => {
        const el = box.current!; let timer: ReturnType<typeof setTimeout>;
        const onWheel = (e: WheelEvent) => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); setHeld(true); setPos(n => n + e.deltaX / 180); clearTimeout(timer); timer = setTimeout(() => settle(), 120); };
        el.addEventListener('wheel', onWheel, { passive: false });
        return () => { el.removeEventListener('wheel', onWheel); clearTimeout(timer); };
    }, []);

    const endDrag = () => { const d = drag.current; drag.current = null; if (d && moved.current) settle(Math.max(-3, Math.min(3, d.v * 160))); };

    return <><div ref={box} className={'flow' + (held ? ' held' : '')} role="group" aria-label="Projects, as record sleeves"
        onKeyDown={e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); step(e.key === 'ArrowLeft' ? -1 : 1); follow.current = true; } }}
        onPointerDown={e => { if (e.button) return; moved.current = false; drag.current = { x: e.clientX, from: pos, at: e.clientX, t: e.timeStamp, v: 0 }; }}
        onPointerMove={e => { const d = drag.current; if (!d) return; if (!moved.current) { if (Math.abs(e.clientX - d.x) < 6) return; moved.current = true; setHeld(true); box.current!.setPointerCapture(e.pointerId); } d.v = (d.at - e.clientX) / 130 / Math.max(1, e.timeStamp - d.t); d.at = e.clientX; d.t = e.timeStamp; setPos(d.from - (e.clientX - d.x) / 130); }}
        onPointerUp={endDrag} onPointerCancel={endDrag}>
        <div className="cvs">{ring.map((s, i) => { const x = project(s.slug), lap = Math.round((i - pos) / RING), d = i - pos - lap * RING, on = Math.round(d) === 0 && Math.abs(i - Math.round(pos) - lap * RING) === 0, near = Math.abs(i - FIRST) < 2;
            // the lap is in the key so that a sleeve crossing the join starts afresh instead of flying across the row
            return <a key={i + ':' + lap} className={on ? 'cv on' : 'cv'} href={primaryLink(x)} draggable={false} tabIndex={on ? 0 : -1} aria-hidden={!on} aria-label={x.name} style={{ ...place(d), '--k': s.bg, '--t': s.fg } as React.CSSProperties}
                onClick={e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); if (moved.current && e.detail) return; if (on) open(); else setPos(n => Math.round(n + d)); }}><span><Face s={s} eager={near}/></span><span className="mir" aria-hidden="true"><Face s={s} eager={near}/></span></a>; })}</div>
        <p className="cap" aria-live="polite"><b>{p.name}</b><span>{p.summary}</span></p>
    </div><div className="line"><span className="turn" aria-hidden="true"><Arc/><i/></span></div></>;
}
