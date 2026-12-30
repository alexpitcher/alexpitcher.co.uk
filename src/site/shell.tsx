import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { GH, groups, primaryLink } from './projects';
import { EMAIL, LINKEDIN } from './content';
import { A, Find, LightboxProvider, Out, Panel } from './ui';

const NAV: [string, string][] = [['Projects', '/projects/'], ['Screenshots', '/screenshots/'], ['Infrastructure', '/lab/'], ['Blog', '/blog/'], ['Work', '/work/'], ['About', '/about/']];
const Brand = () => <Link className="brand" href="/"><img src="/images/mark.webp" alt="" width={64} height={64}/>Alex Pitcher</Link>;

/** The sidebar choice lives on <html data-index="off">, set before first paint in _document. */
export const INDEX_KEY = 'project-index';
function setIndex(show: boolean) {
    if (show) delete document.documentElement.dataset.index; else document.documentElement.dataset.index = 'off';
    try { localStorage.setItem(INDEX_KEY, show ? 'on' : 'off'); } catch {}
    // keep the keyboard where the person was: on whichever button is now visible
    document.getElementById(show ? 'index-hide' : 'index-show')?.focus({ preventScroll: true });
}

export const matches = (q: string, ...text: (string | undefined)[]) => text.join(' ').toLowerCase().includes(q.trim().toLowerCase());

function ProjectIndex({ path }: { path: string }) {
    const [q, setQ] = useState('');
    const found = groups.map(g => ({ ...g, projects: g.projects.filter(p => matches(q, p.name, p.summary, p.tech)) })).filter(g => g.projects.length);
    return <aside className="ix" id="project-index" aria-label="Project list"><nav className="in" aria-label="All projects">
        <Brand/>
        <div className="fi"><label><Find/><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search" aria-label="Find a project"/></label>
            <button type="button" className="tg" id="index-hide" onClick={() => setIndex(false)} aria-label="Hide the project list" title="Hide the project list"><Panel/></button></div>
        {found.map(g => <section key={g.id} style={{ '--c': g.colour } as React.CSSProperties}><h3>{g.name}</h3><ul>{g.projects.map(p => <li key={p.slug}>
            <A href={primaryLink(p)} arrow={false} aria-current={path === '/projects/' + p.slug + '/' ? 'page' : undefined}><span>{p.name}</span>{p.version && <small>{p.version}</small>}</A></li>)}</ul></section>)}
        {!found.length && <p className="none">No match.</p>}
    </nav></aside>;
}

// the homepage line turns down the edge of the index
export const Arc = () => <svg className="arc" aria-hidden="true" width="78" height="78" viewBox="0 0 78 78">{([['s1', 0, 6], ['s2', 6, 26], ['s3', 26, 34], ['s4', 34, 48]] as [string, number, number][]).map(([c, a, b]) => {
    const o = 78 - a, i = 78 - b;
    return <path key={c} style={{ fill: `var(--${c})` }} d={`M${a} 78A${o} ${o} 0 0 1 78 ${a}V${b}A${i} ${i} 0 0 0 ${b} 78Z`}/>;
})}</svg>;

export function Header({ path }: { path: string }) {
    const items = (extra: [string, string][]) => [...NAV, ...extra].map(([t, h]) => <li key={h}><A href={h} arrow={false} aria-current={path.startsWith(h) ? 'page' : undefined}>{t}</A></li>);
    return <header className="top"><div className="w">
        <button type="button" className="tg" id="index-show" onClick={() => setIndex(true)} aria-label="Show the project list" title="Show the project list"><Panel/></button>
        <Brand/>
        <nav className="nav" aria-label="Main">{NAV.map(([t, h]) => <Link key={h} href={h} aria-current={path.startsWith(h) ? 'page' : undefined}>{t}</Link>)}<a href={GH}>GitHub <Out/></a></nav>
        <details className="menu" key={path}><summary className="btn">Menu</summary><ul>{items([['GitHub', GH], ['Contact', '/contact/']])}</ul></details>
    </div></header>;
}
const Footer = () => <footer className="ft"><div className="rb" aria-hidden="true"/><div className="w"><p>Alex Pitcher, United Kingdom. These are my own projects and aren’t affiliated with my employer.</p><a href={GH}>GitHub</a><a href={LINKEDIN}>LinkedIn</a><a href={'mailto:' + EMAIL}>{EMAIL}</a><Link href="/contact/">Contact</Link><Link href="/services/">Services</Link></div></footer>;

export function Shell({ path, children }: { path: string; children: React.ReactNode }) {
    // other tabs follow the choice too
    useEffect(() => {
        const f = (e: StorageEvent) => { if (e.key === INDEX_KEY) { if (e.newValue === 'off') document.documentElement.dataset.index = 'off'; else delete document.documentElement.dataset.index; } };
        addEventListener('storage', f);
        return () => removeEventListener('storage', f);
    }, []);
    return <LightboxProvider><a className="skip" href="#main">Skip to content</a><div className="pg"><div className={'fr' + (path === '/' ? ' hm' : '')}>
        <ProjectIndex path={path}/><div className="rb2" aria-hidden="true"><i/></div>
        <div className="mn">{children}<Footer/></div>
    </div></div></LightboxProvider>;
}
