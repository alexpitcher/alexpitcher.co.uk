import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { shots, shotById, crops, src } from './media';
import type { Step } from './projects';

const icon = (d: React.ReactNode, size = 18) => <svg className="ic" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>;
export const Out = () => icon(<><path d="M7 17 17 7"/><path d="M9 7h8v8"/></>, 16);
export const Pic = () => icon(<><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="m3 16 5-5 5 5 3-3 5 5"/></>, 16);
export const Next = () => icon(<><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>);
export const Prev = () => icon(<><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></>);
export const Close = () => icon(<><path d="M6 6l12 12"/><path d="M18 6 6 18"/></>);
export const Find = () => icon(<><circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5"/></>);
export const Panel = () => icon(<><rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="M9.5 4.5v15"/></>);

/** One link component for pages here and sites elsewhere. Only links that leave get the arrow. */
export function A({ href, className, arrow, children, ...rest }: { href: string; className?: string; arrow?: boolean; children: React.ReactNode } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
    if (href.startsWith('/')) return <Link href={href} className={className} {...rest}>{children}</Link>;
    return <a href={href} className={className} {...rest}>{children}{arrow !== false && href.startsWith('http') && <>{'\u00a0'}<Out/></>}</a>;
}

export function Copy({ text, className, children = 'Copy' }: { text: string | (() => string); className?: string; children?: string }) {
    const [label, setLabel] = useState('');
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
    useEffect(() => () => clearTimeout(timer.current), []);
    const say = (m: string) => { setLabel(m); clearTimeout(timer.current); timer.current = setTimeout(() => setLabel(''), 1800); };
    return <button type="button" className={className} onClick={async () => {
        try { await navigator.clipboard.writeText(typeof text === 'string' ? text : text()); say('Copied'); } catch { say('Copy failed'); }
    }}><span aria-live="polite">{label || children}</span></button>;
}

const LightboxContext = createContext<(id: string) => void>(() => {});
export function LightboxProvider({ children }: { children: React.ReactNode }) {
    const [index, setIndex] = useState<number | null>(null);
    const dialog = useRef<HTMLDialogElement>(null);
    const shot = index === null ? null : shots[index];
    const move = (by: number) => setIndex(i => i === null ? i : (i + by + shots.length) % shots.length);
    return <LightboxContext.Provider value={id => { setIndex(shots.findIndex(s => s.id === id)); dialog.current?.showModal(); }}>
        {children}
        <dialog ref={dialog} className="lb" aria-label="Screenshot" onClose={() => setIndex(null)} onKeyDown={e => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1); }}>
            {shot && <>
                <div className="lb-bar"><span className="lb-n" aria-live="polite">{index! + 1} of {shots.length}</span><Copy text={() => location.origin + '/screenshots/#' + shot.id}>Copy link</Copy><button type="button" onClick={() => dialog.current?.close()} aria-label="Close"><Close/></button></div>
                <figure className="lb-i"><img key={shot.id} src={src(shot.id)} width={shot.w} height={shot.h} alt={shot.caption}/><figcaption><b>{shot.project}</b> {shot.caption}.{shot.source && <> <a href={shot.source}>Where this came from <Out/></a></>}</figcaption></figure>
                <div className="lb-nav"><button type="button" onClick={() => move(-1)}><Prev/> Previous</button><button type="button" onClick={() => move(1)}>Next <Next/></button></div>
            </>}
        </dialog>
    </LightboxContext.Provider>;
}

/** Code or output to read, with a line saying what it is. `changed` says what was altered to keep something private. */
export function Code({ caption, changed, code }: { caption: string; changed?: string; code: string }) {
    return <figure className="code"><pre tabIndex={0} aria-label={caption}>{code}</pre><figcaption>{caption}{changed && ' ' + changed}</figcaption></figure>;
}

export const DARK = '(prefers-color-scheme: dark)';
const set = (id: string) => { const s = shotById(id); return s.w > 900 ? `${src(id + '-sm')} 800w, ${src(id)} ${s.w}w` : `${src(id)} ${s.w}w`; };
/** A screenshot that opens full size. `night` is shown instead when the device is in dark mode. Without JavaScript it links to the screenshots page. */
export function Shot({ id, night, crop, eager, sizes = '(max-width: 760px) 100vw, 60vw' }: { id: string; night?: string; crop?: string; eager?: boolean; sizes?: string }) {
    const open = useContext(LightboxContext);
    const s = shotById(id);
    const [w, h] = crop ? crops[crop] : [s.w, s.h];
    const small = !crop && s.w > 900;
    return <a className="shot" href={'/screenshots/#' + id} aria-label={'Enlarge: ' + (night ? s.project + ' picture' : s.caption)} onClick={e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); open(night && matchMedia(DARK).matches ? night : id); }}>
        <picture>{night && <source media={DARK} srcSet={set(night)} sizes={sizes}/>}<img src={src(crop || id)} srcSet={small ? set(id) : w > 900 ? `${src(crop + '-sm')} 800w, ${src(crop!)} ${w}w` : undefined} sizes={small || w > 900 ? sizes : undefined} width={w} height={h} alt={night ? s.project : s.project + ': ' + s.caption} loading={eager ? undefined : 'lazy'} fetchPriority={eager ? 'high' : undefined}/></picture>
    </a>;
}

export const Tested = ({ caption, rows }: { caption: string; rows: [string, string, boolean][] }) => <table className="tst"><caption>{caption}</caption><tbody>{rows.map(([a, b, ok]) => <tr key={a}><th scope="row">{a}</th><td className={ok ? 'ok' : 'un'}>{b}</td></tr>)}</tbody></table>;

export const Steps = ({ steps }: { steps: Step[] }) => <ol>{steps.map(s => <li key={s.text}><p>{s.text}</p>{s.cmd && <div className="cmd"><code>{s.cmd}</code><Copy text={s.cmd}/></div>}{s.link && <p className="get"><A href={s.link[1]}>{s.link[0]}</A></p>}</li>)}</ol>;
