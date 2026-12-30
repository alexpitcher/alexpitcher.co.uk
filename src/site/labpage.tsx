import React from 'react';
import Link from 'next/link';
import { allProjects, groupOf, primaryLink } from './projects';
import { shotById } from './media';
import { A, Shot } from './ui';
import { Rack } from './home';
import { backups, changes, Entry, faults, games, hub, incidents, monitoring, phones, runs, signIn, steps, tools } from './lab';

const Fig = ({ id, sizes = '(max-width: 760px) 100vw, 45vw', eager }: { id: string; sizes?: string; eager?: boolean }) => <figure><Shot id={id} sizes={sizes} eager={eager}/><figcaption>{shotById(id).caption}.</figcaption></figure>;
const Entries = ({ list }: { list: Entry[] }) => <div className="ents">{list.map(([h, t]) => <article key={h}><h3>{h}</h3><p>{t}</p></article>)}</div>;
const Text = ({ list }: { list: string[] }) => <>{list.map(t => <p key={t}>{t}</p>)}</>;
const contents: [string, string][] = [['hub', 'Line, hub or my own network?'], ['faults', 'More network faults'], ['changes', 'How a change gets made'], ['tools', 'Tools I’ve built to run it'], ['sign-in', 'Sign-in that fails over'], ['monitoring', 'Monitoring that can be wrong'], ['backups', 'Backups that have been restored'], ['incidents', 'When things go wrong'], ['phones', 'Old Cisco phones'], ['hardware', 'More hardware I’ve worked on'], ['university', 'Cisco labs at university'], ['games', 'And the games']];
/** One topic: its heading beside the words, or above them on a phone. */
const Topic = ({ id, soft, children }: { id: string; soft?: boolean; children: React.ReactNode }) => <section className={'topic' + (soft ? ' soft' : '')} id={id}><div className="w"><h2>{contents.find(c => c[0] === id)![1]}</h2><div className="tx">{children}</div></div></section>;

export function LabMain() {
    return <main id="main" className="labp">
        <section className="labtop"><div className="w"><Fig id="lab-rack" eager sizes="(max-width: 760px) 100vw, 45vw"/><div><h2>The infrastructure I run</h2><dl>{runs.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl><nav aria-label="On this page"><h3>On this page</h3><ul>{contents.map(([id, t]) => <li key={id}><a href={'#' + id}>{t}</a></li>)}</ul></nav></div></div></section>
        <section className="inf lab"><div className="w"><Rack/><p className="gap">This is what each part is for. The private details stay private.</p></div></section>
        <Topic id="hub"><Text list={hub.before}/>
            <table><thead><tr>{hub.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{hub.rows.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody></table>
            <Text list={hub.after}/><h3>{hub.wrong[0]}</h3><p>{hub.wrong[1]}</p></Topic>
        <Topic id="faults"><Entries list={faults}/></Topic>
        <section className="pipe" id="changes"><div className="w"><h2>How a change gets made</h2><p>AI agents work on my infrastructure, so the process is built to catch their mistakes as well as mine.</p><ol>{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol><p>Changes are normally reviewed before they go live. After an outage or a regression, the fix goes in first and gets written up afterwards.</p><Entries list={changes}/></div></section>
        <section className="toolset" id="tools"><div className="w"><h2>Tools I’ve built to run it</h2><p>These were built with AI agents, and most exist because something went wrong more than once.</p><ul>{tools.map(([t, d, slug]) => <li key={t}><h3>{t}</h3><p>{slug && <><Link href={'/projects/' + slug + '/'}>{allProjects.find(p => p.slug === slug)!.name}</Link> </>}{d}</p></li>)}</ul></div></section>
        <Topic id="sign-in"><Text list={signIn}/></Topic>
        <Topic id="monitoring"><p>Monitoring inside the network can’t report that the network is gone, so a hosted server outside it watches too. Regular check-ins raise an alert when they stop arriving.</p><Entries list={monitoring}/></Topic>
        <Topic id="backups"><Text list={backups.text}/><Entries list={backups.entries}/></Topic>
        <Topic id="incidents"><Entries list={incidents}/></Topic>
        <Topic id="phones"><div className="side"><div><Text list={phones}/></div><Fig id="lab-phone" sizes="(max-width: 760px) 100vw, 30vw"/></div></Topic>
        <Topic id="hardware"><div className="pair"><Fig id="lab-aruba"/><Fig id="lab-server"/></div></Topic>
        <Topic id="university" soft><p>These aren’t part of my home setup. They’re Cisco racks I worked on for projects at De Montfort University.</p><div className="pair"><Fig id="lab-uni-rack"/><Fig id="lab-uni-cabling"/></div></Topic>
        <Topic id="games"><Entries list={games}/><div className="pair"><Fig id="lab-viaduct"/><Fig id="lab-htop"/></div></Topic>
        <section className="also w"><h2>Projects that came out of it</h2><ul>{['controller-sidecar', 'policy-gateway', 'resilient-compute', 'project-takeback'].map(s => { const p = allProjects.find(x => x.slug === s)!; return <li key={s} style={{ '--c': groupOf(s).colour } as React.CSSProperties}><A href={primaryLink(p)} arrow={false}>{p.name}</A><p>{p.summary}</p></li>; })}</ul></section></main>;
}
