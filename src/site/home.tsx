import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { GH, TAKEBACK, allProjects, groups, primaryLink, Project } from './projects';
import { EMAIL, layers, posts, recent } from './content';
import { shotById, shots, strip } from './media';
import { A, Copy, Find, Next, Out, Pic, Prev, Shot, Tested } from './ui';
import { Header, matches } from './shell';
import { RackArt, SidecarDrawing } from './art';

const find = (slug: string) => allProjects.find(p => p.slug === slug)!;
const DOCKER = 'docker run -d --name peerforum \\\n  --restart unless-stopped \\\n  -p 18082:18082 -v peerforum-data:/data \\\n  ghcr.io/alexpitcher/peerforum:latest';

export const Rack = () => <div className="rack">{layers.map((l, i) => <div className="u" key={l.name}><RackArt i={i}/><div className="t"><h3>{l.name}</h3><p>{l.detail}</p></div><div className="k">{l.projects.map(([n, h]) => <A key={n} href={h} arrow={false}>{n}</A>)}</div></div>)}</div>;
export const PostList = () => <ul>{posts.map(p => <li key={p.slug}><h3><Link href={'/blog/' + p.slug + '/'}>{p.title}</Link></h3><p>{p.summary}</p></li>)}</ul>;
export function Lately() {
    const [all, setAll] = useState(false);
    return <div className={'r' + (all ? ' all' : '')}><h2>Lately</h2><ul>{recent.map(r => <li key={r.name}><time dateTime={r.iso}>{r.date}</time><div><A href={r.href} arrow={false}>{r.name}</A><br/>{r.what}</div></li>)}</ul><button type="button" className="btn more" onClick={() => setAll(true)}>Show earlier</button></div>;
}

function Strip() {
    const ref = useRef<HTMLDivElement>(null);
    const go = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    return <section className="sc" id="screenshots"><div className="w hd"><h2>Screenshots</h2><Link className="btn" href="/screenshots/">See all {shots.length}</Link><button type="button" className="btn rd" onClick={() => go(-1)} aria-label="Scroll back"><Prev/></button><button type="button" className="btn rd" onClick={() => go(1)} aria-label="Scroll forward"><Next/></button></div>
        <div className="strip" ref={ref} tabIndex={0} role="group" aria-label="Screenshots">{strip.map(shotById).map(s => <figure key={s.id} className={s.w < s.h ? 'nar' : ''}><Shot id={s.id} sizes="560px"/><figcaption><b>{s.project}</b> {s.caption}</figcaption></figure>)}</div></section>;
}

const Entry = ({ p }: { p: Project }) => <li><A href={primaryLink(p)} arrow={false}>{p.name}</A> <small>{[p.tech, p.version].filter(Boolean).join(', ')}</small>{p.shots && <small> <Pic/> {p.shots.length}</small>}<p>{p.summary}</p></li>;
function Directory() {
    const [q, setQ] = useState('');
    const [open, setOpen] = useState<Record<string, boolean>>({});
    const order = ['minecraft', 'networking', 'software', 'hardware', 'research'];
    const found = order.map(id => groups.find(g => g.id === id)!).map(g => ({ ...g, projects: g.projects.filter(p => matches(q, p.name, p.summary, p.tech)) })).filter(g => g.projects.length);
    return <section className="dir w" id="projects"><div className="hd"><h2>Every project</h2><label className="find"><Find/><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Find a project" aria-label="Find a project in the full list"/></label></div>
        <div className="cols">{found.map(g => <section key={g.id} className={'grp' + (open[g.id] || q ? ' open' : '')} style={{ '--c': g.colour } as React.CSSProperties}><h3><span className="dh">{g.name}</span><button type="button" aria-expanded={!!(open[g.id] || q)} onClick={() => setOpen({ ...open, [g.id]: !open[g.id] })}>{g.name} <span>{g.projects.length}</span></button></h3><ul>{g.projects.map(p => <Entry key={p.slug} p={p}/>)}</ul></section>)}</div>
        <p role="status">{!found.length && 'Nothing matches. Try a language or a vendor, such as Python or Aruba.'}</p></section>;
}

function Checkpoint() {
    const [on, setOn] = useState(false);
    return <div className="alarm"><Shot id={on ? 'border-alarm' : 'border-checkpoint'}/><button type="button" className="btn" aria-pressed={on} onClick={() => setOn(!on)}>{on ? 'Reset the alarm' : 'Set off the alarm'}</button></div>;
}

export function Home() {
    const sidecar = find('controller-sidecar'), pod = find('podbahn');
    return <><Header path="/"/><main id="main">
        <section className="hero"><div className="band"/><div className="w"><div className="tx"><h1>I’m Alex. I work on enterprise networks, and build things like this in my own time.</h1><p>That’s a railway control desk inside Minecraft, running real trains. I also make network tools, run a multi-vendor lab at home, and am building an iPod player for car screens.</p><div className="row"><Link className="btn f" href="/projects/railwaylink/">See RailwayLink</Link><Link className="btn wh" href="/projects/">All {allProjects.length} projects</Link></div></div><div className="pic"><Shot id="rail-desk" eager/><p className="cap"><b>RailwayLink</b> A company’s control desk: departures, live map, and holds.</p></div></div></section>
        <section className="w work" id="work"><div><h2>Work</h2><p className="gap">I work with customers and partners to turn networking requirements into something they can see running.</p><div className="row"><Link className="btn" href="/work/">More about my work</Link><a className="btn" href={'mailto:' + EMAIL}>Email me</a></div></div><div className="jobs"><div><h3>Networking Systems Engineer, HPE Networking</h3><p className="d">July 2026 to now, UK and Ireland</p><p>Technical pre-sales and customer proofs of concept across switching, wireless and cloud-managed networking. I’m also rebuilding the modular lab we use for demonstrations and validation.</p></div><div><h3>HPE Aruba Networking</h3><p className="d">Placement year</p><p>Proof-of-concept engineering, technical demonstrations and business development.</p></div><div><h3>BSc Computer Networks and Security</h3><p className="d">De Montfort University</p></div><div><h3>Aruba Certified Associate</h3><p className="d">Certification</p></div></div></section>
        <section className="bord"><div className="w"><div className="g"><Checkpoint/><div><h2>BorderLink</h2><p>Passport control for Minecraft railways, airports and ports. Make up countries, set their visa rules, and let e-gates or a staffed booth deal with the queue.</p><p>It also brings station boards in British, French and German styles, fed by live departures.</p><div className="row"><Link className="btn f" href="/projects/borderlink/">See BorderLink</Link><a className="btn" href={GH + '/borderlink'}>GitHub <Out/></a></div></div></div><div className="wall"><Shot id="border-state" crop="st-canc"/><Shot id="border-boards" crop="bd-dep"/><Shot id="border-boards" crop="bd-dot"/><Shot id="border-boards" crop="bd-voie"/></div></div></section>
        <section className="net"><div className="w"><div className="g"><div><h2>Controller Sidecar</h2><p>Aruba and Juniper hardware, managed next to your UniFi kit. One small container reads each device through its own API and presents it to UniFi as an adopted switch or access point.</p><p>It’s experimental. Nothing is flashed, and no user traffic passes through it.</p><Tested {...sidecar.tested!}/><div className="row"><Link className="btn" href="/projects/controller-sidecar/">How it works</Link><a className="btn" href={GH + '/controller-sidecar#quick-start'}>Quick start <Out/></a></div></div><div><SidecarDrawing/></div></div>
            <div className="sm"><div><h3>LanAudit</h3><p>Plug into an unknown port and find out what it is. A terminal app for link, DNS, VLAN and LLDP checks, with a serial console that recognises what it’s connected to.</p><Link href="/projects/lanaudit/">Build and run LanAudit</Link></div><div><h3>CXEdit</h3><p>Check a switch, change a VLAN or edit an interface from your phone. For Aruba AOS-CX switches with the REST API turned on.</p><Link href="/projects/cxedit/">Set up CXEdit</Link></div></div></div></section>
        <section className="pod"><div className="w g"><div className="im"><Shot id="pod-player"/></div><div className="tt"><h2>PodBahn</h2><p>Plug an old iPod into an Android car stereo and use it as an iPod, with its own library, controls and Cover Flow.</p><Tested caption={pod.tested!.caption} rows={pod.tested!.rows.filter(r => !r[0].startsWith('Sound'))}/><div className="row"><Link className="btn f" href="/projects/podbahn/">See PodBahn</Link><a className="btn" href={GH + '/PodBahn/blob/main/docs/hardware-test.md'}>Test your iPod <Out/></a></div></div></div></section>
        <section className="two"><div className="l"><h2>If your AI assistant disappeared tomorrow, could you still run what it built?</h2><p>Takeback is an open method for finding out. Walk through one routine job without AI, then take over from an automated run that stopped halfway, and fix whatever got in your way.</p><div className="row"><a className="btn pk" href={TAKEBACK}>Go to Takeback <Out/></a><Link className="btn" href="/projects/project-takeback/">About the project</Link></div></div><div className="r"><h2>PeerForum</h2><p>A small forum for you, your friends and everyone’s software agents. Runs on a Raspberry Pi, a home server or Unraid, with no database or model key to set up.</p><pre tabIndex={0}>{DOCKER}</pre><div className="row"><Copy className="btn f" text={DOCKER}>Copy command</Copy><Link className="btn" href="/projects/peerforum/">About PeerForum</Link></div></div></section>
        <Strip/>
        <section className="inf" id="infrastructure"><div className="w"><div className="h"><h2>The infrastructure I run at home</h2><p>A working environment, not a showroom. It’s where I try things before trusting them, and where many of these projects started. <Link href="/lab/">See how a change gets made</Link>.</p></div><Rack/></div></section>
        <Directory/>
        <section className="nw w" id="blog"><div className="n"><h2>Blog</h2><PostList/></div><Lately/></section>
    </main></>;
}
