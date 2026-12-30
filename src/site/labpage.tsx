import React from 'react';
import Link from 'next/link';
import { allProjects, groupOf, primaryLink } from './projects';
import { shotById } from './media';
import { A, Shot } from './ui';
import { changesLinks, changesNote, Entry, faults, games, Links, network, networkLinks, phones, reliability, reliabilityLinks, runs, steps, tools } from './lab';

const Fig = ({ id, sizes = '(max-width: 760px) 100vw, 45vw', eager }: { id: string; sizes?: string; eager?: boolean }) => <figure><Shot id={id} sizes={sizes} eager={eager}/><figcaption>{shotById(id).caption}.</figcaption></figure>;
const Entries = ({ list }: { list: Entry[] }) => <div className="ents">{list.map(([h, t]) => <article key={h}><h3>{h}</h3><p>{t}</p></article>)}</div>;
const Related = ({ list }: { list: Links }) => <p className="rel">{list.map(([n, h]) => <A key={n} href={h} arrow={false}>{n}</A>)}</p>;
const contents: [string, string][] = [['network', 'The network'], ['faults', 'Finding faults'], ['changes', 'How changes get made'], ['tools', 'Tools I’ve built'], ['reliability', 'Keeping it running'], ['phones', 'Old Cisco phones'], ['hardware', 'More hardware I’ve worked on'], ['university', 'Cisco labs at university'], ['games', 'And the games']];
/** One topic: its heading beside the words, or above them on a phone. */
const Topic = ({ id, soft, children }: { id: string; soft?: boolean; children: React.ReactNode }) => <section className={'topic' + (soft ? ' soft' : '')} id={id}><div className="w"><h2>{contents.find(c => c[0] === id)![1]}</h2><div className="tx">{children}</div></div></section>;

export function LabMain() {
    return <main id="main" className="labp">
        <section className="labtop"><div className="w"><Fig id="lab-rack" eager sizes="(max-width: 760px) 100vw, 45vw"/><div><h2>What I run</h2><dl>{runs.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl><nav aria-label="On this page"><h3>On this page</h3><ul>{contents.map(([id, t]) => <li key={id}><a href={'#' + id}>{t}</a></li>)}</ul></nav></div></div></section>
        <Topic id="network"><Entries list={network}/><Related list={networkLinks}/></Topic>
        <Topic id="faults"><Entries list={faults}/></Topic>
        <section className="pipe" id="changes"><div className="w"><h2>How changes get made</h2><p>AI agents do some of the work. Changes normally follow these five steps, whoever makes them.</p><ol>{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol><p>{changesNote}</p><Related list={changesLinks}/></div></section>
        <section className="toolset" id="tools"><div className="w"><h2>Tools I’ve built</h2><p>Small programs that do the repetitive checks, built with AI agents.</p><ul>{tools.map(([t, d, slug]) => <li key={t}><h3>{t}</h3><p>{slug && <><Link href={'/projects/' + slug + '/'}>{allProjects.find(p => p.slug === slug)!.name}</Link> </>}{d}</p></li>)}</ul></div></section>
        <Topic id="reliability"><Entries list={reliability}/><Related list={reliabilityLinks}/></Topic>
        <Topic id="phones"><div className="side"><div>{phones.map(t => <p key={t}>{t}</p>)}</div><Fig id="lab-phone" sizes="(max-width: 760px) 100vw, 30vw"/></div></Topic>
        <Topic id="hardware"><div className="pair"><Fig id="lab-aruba"/><Fig id="lab-server"/></div></Topic>
        <Topic id="university" soft><p>These aren’t part of my home setup. They’re Cisco racks I worked on for projects at De Montfort University.</p><div className="pair"><Fig id="lab-uni-rack"/><Fig id="lab-uni-cabling"/></div></Topic>
        <Topic id="games"><Entries list={games}/><div className="pair"><Fig id="lab-viaduct"/><Fig id="lab-htop"/></div></Topic>
        <section className="also w"><h2>Projects that came out of it</h2><ul>{['controller-sidecar', 'policy-gateway', 'resilient-compute', 'project-takeback'].map(s => { const p = allProjects.find(x => x.slug === s)!; return <li key={s} style={{ '--c': groupOf(s).colour } as React.CSSProperties}><A href={primaryLink(p)} arrow={false}>{p.name}</A><p>{p.summary}</p></li>; })}</ul></section></main>;
}
