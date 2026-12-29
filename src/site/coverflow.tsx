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
const FIRST = sleeves.findIndex(s => s.slug === 'controller-sidecar'), LAST = sleeves.length - 1;
const project = (slug: string) => allProjects.find(p => p.slug === slug)!;
const clamp = (n: number) => Math.max(0, Math.min(LAST, n));

const Face = ({ s, eager }: { s: Sleeve; eager: boolean }) => <><b>{project(s.slug).name}</b>{s.text && <em>{s.text}</em>}{s.pics?.map(p => { const { w, h } = shotById(p.id); return <img key={p.id} src={src(w > 900 ? p.id + '-sm' : p.id)} width={w} height={h} alt="" draggable={false} loading={eager ? undefined : 'lazy'} style={{ width: p.w + '%', left: p.x + '%', top: p.y + '%', rotate: p.r ? p.r + 'deg' : undefined }}/>; })}</>;
/** Where a sleeve stands, as a transform in shares of its own width, given its distance from the front. */
const place = (d: number): React.CSSProperties => { const a = Math.max(-1, Math.min(1, d)); return { transform: `translateX(${(a * 66 + (d - a) * 30).toFixed(2)}%) translateZ(${(-Math.abs(a) * 150).toFixed(1)}px) rotateY(${(-a * 62).toFixed(2)}deg)`, zIndex: 100 - Math.round(Math.abs(d) * 10) }; };
const Skip = ({ back }: { back?: boolean }) => <svg width="22" height="16" viewBox="0 0 22 16" fill="currentColor" aria-hidden="true"><path d={back ? 'M11 0v16L1 8zM21 0v16L11 8zM0 0h2v16H0z' : 'M11 0v16l10-8zM1 0v16l10-8zM20 0h2v16h-2z'}/></svg>;

// where it was left, for coming back to the homepage
let last = FIRST;

/** The homepage opening. A click on the front sleeve turns it over into the project's page. Swipe, drag, scroll sideways, use the arrow keys, or turn the wheel. */
export function CoverFlow() {
    const [pos, setPos] = useState(last);
    const [held, setHeld] = useState(false);
    const router = useRouter(), box = useRef<HTMLDivElement>(null), wheel = useRef<HTMLDivElement>(null);
    // the drag in progress: where it began, whether it has moved, and its latest speed in sleeves per millisecond
    const drag = useRef<{ x: number; from: number; at: number; t: number; v: number } | null>(null), moved = useRef(false);
    const turn = useRef<number | null>(null);
    const front = Math.round(pos), p = project(sleeves[front].slug), href = primaryLink(p);
    const open = () => { last = front; flipTo(box.current!.querySelector<HTMLElement>('.cv.on')!, p, () => href.startsWith('/') ? router.push(href) : location.assign(href)); };
    useEffect(() => { if (href.startsWith('/')) router.prefetch(href); }, [href, router]);
    const step = (by: number) => setPos(n => clamp(Math.round(n) + by));
    const settle = (extra = 0) => { setHeld(false); setPos(n => clamp(Math.round(n + extra))); };

    // sideways scrolling, which would otherwise send the browser back a page
    useEffect(() => {
        const el = box.current!; let timer: ReturnType<typeof setTimeout>;
        const onWheel = (e: WheelEvent) => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); setHeld(true); setPos(n => clamp(n + e.deltaX / 180)); clearTimeout(timer); timer = setTimeout(() => settle(), 120); };
        el.addEventListener('wheel', onWheel, { passive: false });
        return () => { el.removeEventListener('wheel', onWheel); clearTimeout(timer); };
    }, []);

    const angle = (e: React.PointerEvent) => { const b = wheel.current!.getBoundingClientRect(); return Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2); };
    const endDrag = () => { const d = drag.current; drag.current = null; if (d && moved.current) settle(Math.max(-3, Math.min(3, d.v * 160))); };
    const endTurn = () => { if (turn.current !== null) { turn.current = null; settle(); } };

    return <><div ref={box} className={'flow' + (held ? ' held' : '')} role="group" aria-label="Projects, as record sleeves"
        onKeyDown={e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); step(e.key === 'ArrowLeft' ? -1 : 1); } }}
        onPointerDown={e => { if (e.button || wheel.current!.contains(e.target as Node)) return; moved.current = false; drag.current = { x: e.clientX, from: pos, at: e.clientX, t: e.timeStamp, v: 0 }; }}
        onPointerMove={e => { const d = drag.current; if (!d) return; if (!moved.current) { if (Math.abs(e.clientX - d.x) < 6) return; moved.current = true; setHeld(true); box.current!.setPointerCapture(e.pointerId); } d.v = (d.at - e.clientX) / 130 / Math.max(1, e.timeStamp - d.t); d.at = e.clientX; d.t = e.timeStamp; setPos(clamp(d.from - (e.clientX - d.x) / 130)); }}
        onPointerUp={endDrag} onPointerCancel={endDrag}>
        <div className="cvs">{sleeves.map((s, i) => { const x = project(s.slug), to = primaryLink(x), near = Math.abs(i - FIRST) < 2; return <a key={s.slug} className={i === front ? 'cv on' : 'cv'} href={to} draggable={false} tabIndex={-1} aria-hidden={i !== front} aria-label={x.name} style={{ ...place(i - pos), '--k': s.bg, '--t': s.fg } as React.CSSProperties}
            onClick={e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); if (moved.current) return; if (i === front) open(); else setPos(i); }}><span><Face s={s} eager={near}/></span><span className="mir" aria-hidden="true"><Face s={s} eager={near}/></span></a>; })}</div>
        <p className="cap" aria-live="polite"><b>{p.name}</b><span>{p.summary}</span></p>
        <div ref={wheel} className="wheel" onPointerDown={e => { if (!(e.target as Element).closest('.go')) turn.current = angle(e); }}
            onPointerMove={e => { if (turn.current === null) return; let d = angle(e) - turn.current; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; if (Math.abs(d) < .04) return; turn.current += d; setHeld(true); setPos(n => clamp(n + d * 1.3)); }} onPointerUp={endTurn} onPointerLeave={endTurn} onPointerCancel={endTurn}>
            <button type="button" aria-label="Previous project" disabled={front === 0} onClick={() => step(-1)}><Skip back/></button>
            <button type="button" className="go" aria-label={'Open ' + p.name} onClick={open}/>
            <button type="button" aria-label="Next project" disabled={front === LAST} onClick={() => step(1)}><Skip/></button>
        </div>
    </div><div className="line"><span className="turn" aria-hidden="true"><Arc/><i/></span></div></>;
}
