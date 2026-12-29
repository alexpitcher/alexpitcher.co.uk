import React, { useState } from 'react';
import Link from 'next/link';
import { GH, TAKEBACK, allProjects, groups, primaryLink, Project } from './projects';
import { EMAIL, layers, posts, recent } from './content';
import { shotById, shots } from './media';
import { A, Copy, Find, Out, Pic, Shot, Tested } from './ui';
import { Arc, Header, matches } from './shell';
import { RackArt, SidecarDrawing } from './art';

const find = (slug: string) => allProjects.find(p => p.slug === slug)!;
const DOCKER = 'docker run -d --name peerforum \\\n  --restart unless-stopped \\\n  -p 18082:18082 -v peerforum-data:/data \\\n  ghcr.io/alexpitcher/peerforum:latest';

export const Rack = () => <div className="rack">{layers.map((l, i) => <div className="u" key={l.name}><RackArt i={i}/><div className="t"><h3>{l.name}</h3><p>{l.detail}</p></div><div className="k">{l.projects.map(([n, h]) => <A key={n} href={h} arrow={false}>{n}</A>)}</div></div>)}</div>;
export const PostList = () => <ul>{posts.map(p => <li key={p.slug}><h3><Link href={'/blog/' + p.slug + '/'}>{p.title}</Link></h3><p>{p.summary}</p></li>)}</ul>;
export function Lately() {
    const [all, setAll] = useState(false);
    return <div className={'r' + (all ? ' all' : '')}><h2>Lately</h2><ul>{recent.map(r => <li key={r.name}><time dateTime={r.iso}>{r.date}</time><div><A href={r.href} arrow={false}>{r.name}</A><br/>{r.what}</div></li>)}</ul><button type="button" className="btn more" onClick={() => setAll(true)}>Show earlier</button></div>;
}

/** One stop per project on the opening line, most relevant to work first. `day` is captioned; `with` puts more of the project's screens beside it on a colour. `night` replaces it in dark mode. */
type Stop = { slug: string; name: string; day: string; with?: string[]; night?: string; crop?: string; at?: string };
const stops: Stop[] = [
    { slug: 'controller-sidecar', name: 'Controller Sidecar', day: 'side-topology', with: ['side-switch', 'side-ap'] },
    { slug: 'cxedit', name: 'CXEdit', day: 'cx-desktop', with: ['cx-vlan', 'cx-interface'] },
    { slug: 'peerforum', name: 'PeerForum', day: 'peer-review', at: '50% 0' },
    { slug: 'podbahn', name: 'PodBahn', day: 'pod-coverflow', at: '50% 60%' },
    { slug: 'railwaylink', name: 'RailwayLink', day: 'rail-studio', crop: 'rail-wide' },
    { slug: 'borderlink', name: 'BorderLink', day: 'border-booth', night: 'border-night', at: '50% 0' }
];
const Caption = ({ day, night }: { day: string; night?: string }) => night ? <><span className="day">{shotById(day).caption}</span><span className="night">{shotById(night).caption}</span></> : <>{shotById(day).caption}</>;

function Line() {
    const [at, setAt] = useState(0);
    // the other pictures load once somebody uses the line
    const [used, setUsed] = useState(false);
    // the RailwayLink train can be seen from inside
    const [inside, setInside] = useState(false);
    const train = stops[at].slug === 'railwaylink';
    const s = train && inside ? { ...stops[at], day: 'rail-inside' } : stops[at];
    const pick = (i: number, el: HTMLElement) => { setAt(i); setUsed(true); el.scrollIntoView({ block: 'nearest', inline: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
    const picture = (x: Stop, first: boolean) => x.with ? <div className={'set ' + x.slug}>{[x.day, ...x.with].map((id, n) => <Shot key={id} id={id} eager={first} sizes={n ? '25vw' : '50vw'}/>)}</div>
        : x.slug === 'railwaylink' && inside ? <Shot id="rail-inside" sizes="100vw"/> : <Shot id={x.day} night={x.night} crop={x.crop} sizes="100vw"/>;
    return <><div className="stage">{stops.map((x, i) => (i === 0 || used) && <div key={x.slug} className={i === at ? 'on' : ''} inert={i !== at} style={{ '--at': x.at } as React.CSSProperties}>{picture(x, i === 0)}</div>)}{train && <button type="button" className="btn" onClick={() => setInside(!inside)}>{inside ? 'Back outside' : 'Step inside'}</button>}</div>
        <div className="line"><span className="turn" aria-hidden="true"><Arc/><i/></span><ul>{stops.map((x, i) => <li key={x.slug}><button type="button" aria-pressed={i === at} onMouseEnter={() => setUsed(true)} onFocus={() => setUsed(true)} onClick={e => pick(i, e.currentTarget)}>{x.name}</button></li>)}</ul></div>
        <div className="w now"><p aria-live="polite"><b>{s.name}</b> <Caption {...s}/></p><Link className="btn f" href={'/projects/' + s.slug + '/'}>See {s.name}</Link><Link className="btn" href="/screenshots/">All {shots.length} pictures</Link></div></>;
}

const Fig = ({ id, sizes = '(max-width: 760px) 80vw, 33vw' }: { id: string; sizes?: string }) => <figure><Shot id={id} sizes={sizes}/><figcaption>{shotById(id).caption}</figcaption></figure>;

const Entry = ({ p }: { p: Project }) => <li><A href={primaryLink(p)} arrow={false}>{p.name}</A> <small>{[p.tech, p.version].filter(Boolean).join(', ')}</small>{p.shots && <small> <Pic/> {p.shots.length}</small>}<p>{p.summary}</p></li>;
function Directory() {
    const [q, setQ] = useState('');
    const [open, setOpen] = useState<Record<string, boolean>>({});
    const found = groups.map(g => ({ ...g, projects: g.projects.filter(p => matches(q, p.name, p.summary, p.tech)) })).filter(g => g.projects.length);
    return <section className="dir w" id="projects"><div className="hd"><h2>Every project</h2><label className="find"><Find/><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Find a project" aria-label="Find a project in the full list"/></label></div>
        <div className="cols">{found.map(g => <section key={g.id} className={'grp' + (open[g.id] || q ? ' open' : '')} style={{ '--c': g.colour } as React.CSSProperties}><h3><span className="dh">{g.name}</span><button type="button" aria-expanded={!!(open[g.id] || q)} onClick={() => setOpen({ ...open, [g.id]: !open[g.id] })}>{g.name} <span>{g.projects.length}</span></button></h3><ul>{g.projects.map(p => <Entry key={p.slug} p={p}/>)}</ul></section>)}</div>
        <p role="status">{!found.length && 'Nothing matches. Try a language or a vendor, such as Python or Aruba.'}</p></section>;
}

export function Home() {
    const sidecar = find('controller-sidecar'), pod = find('podbahn');
    return <><Header path="/"/><main id="main">
        <section className="h-top"><div className="w tx"><h1>I’m Alex. I work on enterprise networks, and build things like this in my own time.</h1><p>I’m a Networking Systems Engineer at HPE, with a first in Computer Networks and Security. Outside work I make network tools and self-hosted software, run a multi-vendor lab, and have fun with custom mods in Minecraft.</p></div><Line/></section>
        <section className="h-take"><div className="w"><h2>If your AI assistant disappeared tomorrow, could you still run what it built?</h2><div><p>Takeback is an open method for finding out. Walk through one routine job without AI, then take over from an automated run that stopped halfway, and fix whatever got in your way.</p><div className="row"><a className="btn pk" href={TAKEBACK}>Go to Takeback <Out/></a><Link className="btn" href="/projects/project-takeback/">About the project</Link></div></div></div></section>
        <section className="w h-work" id="work"><div><h2>Work</h2><p>I work with customers and partners to turn networking requirements into something they can see running.</p><div className="row"><Link className="btn" href="/work/">More about my work</Link><a className="btn" href={'mailto:' + EMAIL}>Email me</a></div></div><div><h3>Networking Systems Engineer, HPE Networking</h3><p className="d">July 2026 to now, UK and Ireland</p><p>Technical pre-sales and customer proofs of concept across switching, wireless and cloud-managed networking. I’m also rebuilding the modular lab we use for demonstrations and validation.</p></div><ul><li><b>HPE Aruba Networking</b> Placement year in proof-of-concept engineering, technical demonstrations and business development</li><li><b>BSc Computer Networks and Security</b> First-class degree from De Montfort University. Won best final project for a network security auditor</li><li><b>Aruba Certified Associate</b> Certification</li></ul></section>
        <section className="h-net"><div className="w"><div className="g"><div><h2>Controller Sidecar</h2><p>Aruba and Juniper hardware, managed next to your UniFi kit. One small container reads each device through its own API and presents it to UniFi as an adopted switch or access point.</p><p>It’s experimental. Nothing is flashed, and no user traffic passes through it.</p><Tested {...sidecar.tested!}/><div className="row"><Link className="btn f" href="/projects/controller-sidecar/">How it works</Link><a className="btn" href={GH + '/controller-sidecar#quick-start'}>Quick start <Out/></a></div></div><div className="stack"><SidecarDrawing/><Fig id="side-doctor" sizes="(max-width: 760px) 100vw, 50vw"/></div></div>
            <div className="sm"><div><Shot id="lan-serial" sizes="(max-width: 760px) 100vw, 45vw"/><h3>LanAudit</h3><p>Plug into an unknown port and find out what it is. A terminal app for link, DNS, VLAN and LLDP checks, with a serial console that recognises what it’s connected to.</p><Link href="/projects/lanaudit/">Build and run LanAudit</Link></div><div><div className="ph"><Shot id="cx-vlan" sizes="240px"/><Shot id="cx-interface" sizes="240px"/></div><h3>CXEdit</h3><p>Check a switch, change a VLAN or edit an interface from your phone. For Aruba AOS-CX switches with the REST API turned on.</p><Link href="/projects/cxedit/">Set up CXEdit</Link></div></div></div></section>
        <section className="inf" id="infrastructure"><div className="w"><div className="h"><h2>The infrastructure I run at home</h2><p>A working environment, not a showroom. It’s where I try things before trusting them, and where many of these projects started. <Link href="/lab/">See how a change gets made</Link>.</p></div><Rack/></div></section>
        <section className="h-peer"><div className="w g"><div><h2>PeerForum</h2><p>A small forum for you, your friends and everyone’s software agents. Runs on a Raspberry Pi, a home server or Unraid, with no database or model key to set up.</p><pre tabIndex={0}>{DOCKER}</pre><div className="row"><Copy className="btn f" text={DOCKER}>Copy command</Copy><Link className="btn" href="/projects/peerforum/">About PeerForum</Link></div></div><Fig id="peer-review" sizes="(max-width: 760px) 100vw, 55vw"/></div></section>
        <section className="h-pod"><div className="g"><div className="im"><Shot id="pod-coverflow"/><div><Shot id="pod-player" sizes="33vw"/><Shot id="pod-library" sizes="33vw"/></div></div><div className="tt"><h2>PodBahn</h2><p>Plug an old iPod into an Android car stereo and use it as an iPod, with its own library, controls and Cover Flow. These are from an emulator.</p><Tested caption={pod.tested!.caption} rows={pod.tested!.rows.filter(r => !r[0].startsWith('Sound'))}/><div className="row"><Link className="btn f" href="/projects/podbahn/">See PodBahn</Link><a className="btn" href={GH + '/PodBahn/blob/main/docs/hardware-test.md'}>Test your iPod <Out/></a></div></div></div></section>
        <section className="h-mine" id="minecraft"><img src="/media/lab-viaduct.webp" srcSet="/media/lab-viaduct-sm.webp 800w, /media/lab-viaduct.webp 1600w" sizes="100vw" width={1600} height={900} loading="lazy" alt="Two trains on a viaduct at night, on my Minecraft server"/><div className="w"><h2>Then there’s Minecraft</h2><p>The same habits, applied to a game: permissions, audit trails, tests on every change, and live operations with real people in them. That’s my own server in the picture.</p></div></section>
        <section className="h-rail"><div className="g"><Shot id="rail-desk" sizes="(max-width: 760px) 100vw, 65vw"/><div className="tt"><h2>RailwayLink</h2><p>Set up railway companies in Minecraft, sit down at a control desk and run real trains. Hold a departure, clear a depot, or choose new rolling stock from a full-screen showroom.</p><p>Companies own their stations, depots and routes. Everyone shares the track.</p><div className="row"><Link className="btn f" href="/projects/railwaylink/">See RailwayLink</Link><a className="btn" href={find('railwaylink').repo}>GitHub <Out/></a></div></div></div><div className="w three"><Fig id="rail-map"/><Fig id="rail-network"/><Fig id="rail-platform"/></div></section>
        <section className="h-bord"><div className="g"><div className="tt"><h2>BorderLink</h2><p>Passport control for Minecraft railways, airports and ports. Make up countries, set their visa rules, and let e-gates or a staffed booth deal with the queue.</p><p>It also brings station boards in British, French and German styles, fed by live departures.</p><div className="row"><Link className="btn f" href="/projects/borderlink/">See BorderLink</Link><a className="btn" href={GH + '/borderlink'}>GitHub <Out/></a></div></div><div className="booth"><Shot id="border-booth" night="border-night" sizes="(max-width: 760px) 100vw, 60vw"/><div className="book"><Shot id="border-stamps" sizes="400px"/></div></div></div><div className="w wall"><Shot id="border-state" crop="st-canc"/><Shot id="border-boards" crop="bd-dep"/><Shot id="border-boards" crop="bd-dot"/><Shot id="border-boards" crop="bd-voie"/></div></section>
        <section className="h-col"><Shot id="colony-town" sizes="100vw"/><div className="w"><h2>Colony Caretaker</h2><p>{find('colony-caretaker').lead}</p><Link className="btn" href="/projects/colony-caretaker/">See Colony Caretaker</Link></div></section>
        <Directory/>
        <section className="nw w" id="blog"><div className="n"><h2>Blog</h2><PostList/></div><Lately/></section>
    </main></>;
}
