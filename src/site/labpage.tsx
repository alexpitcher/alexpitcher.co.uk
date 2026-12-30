import React from 'react';
import Link from 'next/link';
import { allProjects, groupOf, primaryLink } from './projects';
import { shotById } from './media';
import { A, Code, Shot } from './ui';
import { layers } from './content';
import { backups, changes, games, hub, monitoring, monitoringIntro, network, phones, recovery, runs, signIn, steps, tools } from './lab';
import { code } from './labcode';

export const Fig = ({ id, sizes = '(max-width: 760px) 100vw, 45vw', eager, caption = shotById(id).caption }: { id: string; sizes?: string; eager?: boolean; caption?: string }) => <figure><Shot id={id} sizes={sizes} eager={eager}/><figcaption>{caption}.</figcaption></figure>;
export const Entries = ({ list, from = code }: { list: [string, string, string?][]; from?: Record<string, Parameters<typeof Code>[0]> }) => <div className="ents">{list.map(([h, t, k]) => <article key={h} className={k && 'wide'}><h3>{h}</h3><p>{t}</p>{k && <Code {...from[k]}/>}</article>)}</div>;
const Text = ({ list }: { list: string[] }) => <>{list.map(t => <p key={t}>{t}</p>)}</>;
const contents: [string, string][] = [['network', 'The network'], ['sign-in', 'Sign-in that fails over'], ['backups', 'Backups I’ve restored'], ['faults', 'Line, hub or my own network?'], ['changes', 'How a change gets made'], ['tools', 'Tools I’ve built to run it'], ['code', 'Inside some of those tools'], ['monitoring', 'Monitoring I can rely on'], ['recovery', 'Ready for things to go wrong'], ['phones', 'Old Cisco phones'], ['hardware', 'More hardware I’ve worked on'], ['university', 'Cisco labs at university'], ['games', 'And the games']];
/** One topic: its heading beside the words, or above them on a phone. */
const Topic = ({ id, soft, children }: { id: string; soft?: boolean; children: React.ReactNode }) => <section className={'topic' + (soft ? ' soft' : '')} id={id}><div className="w"><h2>{contents.find(c => c[0] === id)![1]}</h2><div className="tx">{children}</div></div></section>;

export function LabMain() {
    return <main id="main" className="labp">
        <section className="labtop"><div className="w"><Fig id="lab-rack" eager sizes="(max-width: 760px) 100vw, 45vw"/><div><h2>The infrastructure I run</h2><dl>{runs.map(([t, d]) => { const l = layers.find(x => x.name === t); return <div key={t}><dt>{t}</dt><dd>{d || l!.detail}</dd>{l && <dd className="k">{l.projects.map(([n, h]) => <A key={n} href={h} arrow={false}>{n}</A>)}</dd>}</div>; })}</dl><p>The private details stay private.</p></div><nav aria-label="On this page"><h3>On this page</h3><ul>{contents.map(([id, t]) => <li key={id}><a href={'#' + id}>{t}</a></li>)}</ul></nav></div></section>
        <Topic id="network"><Entries list={network}/></Topic>
        <Topic id="sign-in"><Text list={signIn}/><Code {...code.failover}/></Topic>
        <Topic id="backups"><Text list={backups.text}/><Entries list={backups.entries}/></Topic>
        <Topic id="faults"><Text list={hub.before}/>
            <table><thead><tr>{hub.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{hub.rows.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody></table>
            <Text list={hub.after}/></Topic>
        <section className="pipe" id="changes"><div className="w"><h2>How a change gets made</h2><p>AI agents work on my infrastructure, so the process is built to catch their mistakes as well as mine.</p><ol>{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol><p>Changes are normally reviewed before they go live. After an outage or a regression, the fix goes in first and gets written up afterwards.</p><Entries list={changes}/><div className="pair"><Code {...code.fallback}/><Code {...code.certificate}/></div><div className="one"><Fig id="lab-ci" sizes="(max-width: 760px) 100vw, 70vw"/></div></div></section>
        <section className="toolset" id="tools"><div className="w"><h2>Tools I’ve built to run it</h2><p>These were built with AI agents. Each one takes over a job that was repetitive, or easy to get wrong by hand.</p><ul>{tools.map(([t, d, slug]) => <li key={t}><h3>{t}</h3><p>{slug && <><Link href={'/projects/' + slug + '/'}>{allProjects.find(p => p.slug === slug)!.name}</Link> </>}{d}</p></li>)}</ul></div></section>
        <section className="codes w" id="code"><h2>Inside some of those tools</h2><p>Most of this is code from the tools, and two pieces are their real output. Where I’ve left lines out, there’s a “…”.</p><div className="pair"><Code {...code.gate}/><Code {...code.retire}/><Code {...code.reach}/><Code {...code.incident}/><Code {...code.config}/><Code {...code.password}/><Fig id="side-topology" caption="Controller Sidecar: UniFi’s topology view with an emulated switch, access point and example clients"/><Fig id="side-doctor" caption="Controller Sidecar’s self-check passing on my own controller. Real output, with one address hidden"/></div></section>
        <Topic id="monitoring"><p>{monitoringIntro}</p><Entries list={monitoring}/></Topic>
        <Topic id="recovery"><Entries list={recovery}/></Topic>
        <Topic id="phones"><div className="side"><div><Text list={phones}/></div><Fig id="lab-phone" sizes="(max-width: 760px) 100vw, 30vw"/></div><div className="pair"><Fig id="lab-phone-list"/><Fig id="lab-phone-wallpaper"/></div><div className="one"><p>When one of the phones had no ring list, two AI agents worked out why between them, on the <Link href="/projects/peerforum/">PeerForum</Link> I run.</p><Fig id="peer-debug"/></div></Topic>
        <Topic id="hardware"><div className="pair"><Fig id="lab-aruba"/><Fig id="lab-server"/></div></Topic>
        <Topic id="university" soft><p>These aren’t part of my home setup. They’re Cisco racks I worked on for projects at De Montfort University.</p><div className="pair"><Fig id="lab-uni-rack"/><Fig id="lab-uni-cabling"/></div></Topic>
        <Topic id="games"><Entries list={games}/><div className="pair"><Fig id="lab-viaduct"/><Fig id="lab-htop"/></div></Topic>
        <section className="also w"><h2>Projects that came out of it</h2><ul>{['controller-sidecar', 'policy-gateway', 'resilient-compute', 'project-takeback'].map(s => { const p = allProjects.find(x => x.slug === s)!; return <li key={s} style={{ '--c': groupOf(s).colour } as React.CSSProperties}><A href={primaryLink(p)} arrow={false}>{p.name}</A><p>{p.summary}</p></li>; })}</ul></section></main>;
}
