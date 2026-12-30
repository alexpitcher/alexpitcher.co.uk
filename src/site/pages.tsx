import React from 'react';
import Link from 'next/link';
import { DARK, GH, TAKEBACK, allProjects, groupOf, groups, primaryLink, Project } from './projects';
import { EMAIL, LINKEDIN, Post, posts, rail } from './content';
import { shots, shotById } from './media';
import { A, Code, Out, Shot, Steps, Tested } from './ui';
import { Header } from './shell';
import { SidecarDrawing } from './art';
import { Lately, PostList } from './home';
import { lead } from './lab';
import { Entries, Fig, LabMain } from './labpage';
import { snippets } from './projectcode';
import { Block, deep } from './deep';

export const NAVY = '#0b1733';
/** Coloured page header. Every page except the homepage starts with one. */
export function Field({ path, field, title, lead, children, below, small }: { path: string; field: [string, string]; title: string; lead?: React.ReactNode; children?: React.ReactNode; below?: React.ReactNode; small?: boolean }) {
    return <div className={'sky' + (small ? ' sml' : '') + (field[1] !== NAVY ? ' dk' : '')} style={{ '--f1': field[0], '--fi1': field[1], '--f2': DARK[field[0]] } as React.CSSProperties}><Header path={path}/><div className="w hh"><div><h1>{title}</h1>{lead && <p className="lead">{lead}</p>}</div>{children && <div className="row">{children}</div>}</div>{below}</div>;
}
/** The dark strip of facts under a page header. */
export const Facts = ({ facts }: { facts: Project['facts'] }) => <div className="facts"><dl className="w">{facts.map(([k, v, href]) => <div key={k}><dt>{k}</dt><dd>{href ? <A href={href} arrow={false}>{v}</A> : v}</dd></div>)}</dl></div>;

function Around({ p }: { p: Project }) {
    const g = groupOf(p.slug), rest = g.projects.filter(x => x !== p);
    const others = rest.length ? rest : allProjects.filter(x => ['controller-sidecar', 'policy-gateway', 'project-takeback'].includes(x.slug));
    return <section className="also w"><h2>{rest.length ? 'More in ' + g.name.toLowerCase().replace('ai', 'AI').replace('minecraft', 'Minecraft') : 'Related projects'}</h2><ul>{others.map(x => <li key={x.slug} style={{ '--c': (rest.length ? g : groupOf(x.slug)).colour } as React.CSSProperties}><A href={primaryLink(x)} arrow={false}>{x.name}</A><p>{x.summary}</p></li>)}</ul></section>;
}

const WIDE = '(max-width: 760px) 100vw, 60vw';
function DeepBlock({ b }: { b: Block }) {
    if (typeof b === 'string') return <p>{b}</p>;
    if ('code' in b) return <Code {...snippets[b.code]}/>;
    if ('shot' in b) return <div className="one"><Fig id={b.shot} sizes={WIDE}/></div>;
    if ('ents' in b) return <Entries list={b.ents} from={snippets}/>;
    if ('table' in b) return <div className="scroll" tabIndex={0} role="group" aria-label={b.table.head.join(', ')}><table><thead><tr>{b.table.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{b.table.rows.map(([a, ...rest]) => <tr key={a}><th scope="row">{a}</th>{rest.map((t, i) => <td key={i}>{t}</td>)}</tr>)}</tbody></table></div>;
    return <div className="pair">{b.pair.map(x => x.startsWith('code:') ? <Code key={x} {...snippets[x.slice(5) as keyof typeof snippets]}/> : <Fig key={x} id={x}/>)}</div>;
}
/** The longer part of a project page: the topics written for it in deep.ts. */
export const Deep = ({ slug }: { slug: string }) => <>{deep[slug]?.map(t => <section className="topic" key={t.h}><div className="w"><h2>{t.h}</h2><div className="tx">{t.body.map((b, i) => <DeepBlock key={i} b={b}/>)}</div></div></section>)}</>;
/** Screenshots already shown in the topics, so the gallery doesn’t repeat them. */
const shown = (slug: string) => (deep[slug] || []).flatMap(t => t.body).flatMap(b => typeof b === 'string' ? [] : 'shot' in b ? [b.shot] : 'pair' in b ? b.pair : []);

export function ProjectPage({ p, path }: { p: Project; path: string }) {
    const [first, ...others] = p.shots || [], more = others.filter(id => !shown(p.slug).includes(id));
    // blog posts about this project, then its own links, then where to report a problem
    const links: [string, string][] = [
        ...posts.filter(x => x.related[1] === primaryLink(p)).map((x): [string, string] => ['Blog: ' + x.title, '/blog/' + x.slug + '/']),
        ...(p.links || [])
    ];
    if (p.repo && !links.some(([, h]) => h.endsWith('/issues'))) links.push(['Report a problem', p.repo + '/issues']);
    return <><Field path={path} field={p.field!} title={p.name} lead={p.lead} below={first ? <div className="big inset w"><Shot id={first} eager sizes="(max-width: 1080px) 100vw, 1100px"/><p className="cap">{shotById(first).caption}</p></div> : <div className="flat"/>}>
            {p.website && <a className="btn pk" href={p.website}>Go to {p.name} <Out/></a>}
            {p.install && <a className="btn f" href="#install">{p.install.title}</a>}
            {p.repo && <a className="btn" href={p.repo}>GitHub <Out/></a>}
        </Field><Facts facts={p.facts}/>
        <main id="main">
            <div className={'body w' + (p.tested || links.length ? '' : ' one')}><div className="secs">{p.sections.map(s => <section key={s.h}><h2>{s.h}</h2>{s.p?.map(t => <p key={t}>{t}</p>)}{s.list && <ul className="ticks">{s.list.map(t => <li key={t}>{t}</li>)}</ul>}</section>)}</div>
                {(p.tested || links.length > 0) && <aside aria-label={'More about ' + p.name}>{p.slug === 'controller-sidecar' && <div className="draw"><SidecarDrawing/></div>}{p.tested && <Tested {...p.tested}/>}{links.length > 0 && <><h2>Read more</h2><ul className="ln">{links.map(([t, h]) => <li key={h}><A href={h}>{t}</A></li>)}</ul></>}</aside>}</div>
            <Deep slug={p.slug}/>
            {more.length > 0 && <section className="shots"><div className="w"><h2>Screenshots</h2><div className="gal">{more.map(id => { const s = shotById(id); return <figure key={id} className={s.w < s.h ? 'tall' : ''}><Shot id={id} sizes="(max-width: 760px) 100vw, 45vw"/><figcaption>{s.caption}</figcaption></figure>; })}</div></div></section>}
            {p.install && <section className="inst" id="install"><div className="w g"><div><h2>{p.install.title}</h2><Steps steps={p.install.steps}/></div><div className="side"><h3>Need the detail?</h3><p>The repository has every setting, the known limits and somewhere to report a problem.</p><div className="row"><a className="btn" href={p.install.more}>{p.install.moreLabel} <Out/></a></div></div></div></section>}
            <Around p={p}/>
        </main></>;
}

export function RailwayPage({ p, path }: { p: Project; path: string }) {
    const [companies, live, desk, boards, studio, interchanges] = rail.features;
    return <><Field path={path} field={p.field!} title="RailwayLink" lead={p.lead} below={<div className="big"><Shot id="rail-desk" eager sizes="100vw"/></div>}><a className="btn f" href="#install">Install it</a><a className="btn" href={p.repo}>GitHub <Out/></a></Field><Facts facts={p.facts}/>
        <main id="main">
            <section className="what w"><div className="wr"><Shot id="rail-map"/><div>{[desk, live].map(([t, d]) => <React.Fragment key={t}><h2>{t}</h2><p>{d}</p></React.Fragment>)}</div></div>
                <div className="wr x"><div><h2>{companies[0]}</h2><p>{companies[1]}</p><p className="gap">The administration screen draws every company’s stations, depots and routes over the terrain.</p></div><Shot id="rail-network"/></div>
                <div className="wr"><Shot id="rail-studio"/><div><h2>{studio[0]}</h2><p>{studio[1]}</p></div></div>
                <div className="plus two">{[boards, interchanges].map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></section>
            <section className="dec"><div className="w"><h2>Decisions that shaped it</h2><div className="g">{rail.decisions.map(d => <div key={d.title}><h3>{d.title}</h3><p>{d.text}</p><a href={d.href}>{d.label} notes&nbsp;<Out/></a></div>)}</div></div></section>
            <Deep slug={p.slug}/>
            <section className="perm w"><h2>Who can do what</h2><p>Every action is checked on the server and written to an audit trail, including the ones that get refused. An agreement is a permission one company grants another, and can take back.</p><div className="scroll" tabIndex={0} role="group" aria-label="Permissions table"><table><thead><tr><th scope="col">Action</th>{rail.roles.map(r => <th scope="col" key={r}>{r}</th>)}</tr></thead><tbody>{rail.permissions.map(([a, v]) => <tr key={a}><th scope="row">{a}</th>{v.map((x, i) => <td key={i} className={x === 'No' ? 'no' : x === 'Yes' ? 'yes' : ''}>{x}</td>)}</tr>)}</tbody></table></div></section>
            <section className="shots"><div className="w"><h2>More screenshots</h2><div className="gal">{['rail-room', 'rail-platform', 'rail-train', 'rail-inside'].map(id => <figure key={id}><Shot id={id} sizes="(max-width: 760px) 100vw, 45vw"/><figcaption>{shotById(id).caption}</figcaption></figure>)}</div></div></section>
            <section className="inst" id="install"><div className="w g"><div><h2>Install it</h2><Steps steps={rail.steps}/></div><div className="side"><h3>Before you start</h3><p>Back up your world. This is early software, and there’s no web portal or ticketing yet. For now its licence is All Rights Reserved.</p><h3>Read more</h3><ul className="ln">{rail.docs.map(([t, h]) => <li key={h}><A href={h}>{t}</A></li>)}</ul><h3>What gets tested</h3><p>Unit tests and in-world tests on real railway data run on every change. The screens are also photographed in a real Minecraft client.</p><h3>Found a problem?</h3><p>Each build logs the exact commit it came from. Include that line and your latest.log. <a href={GH + '/railwaylink/blob/main/docs/reporting-a-problem.md'}>What to send&nbsp;<Out/></a></p><div className="row"><a className="btn" href={GH + '/railwaylink/issues'}>Report or pick up an issue <Out/></a></div><p className="gap">Built for <a href="https://github.com/Minecraft-Transit-Railway/Minecraft-Transit-Railway">Minecraft Transit Railway</a>, and adapts parts of <a href="https://github.com/DistrictOfJoban/TransitManager">TransitManager</a>.</p></div></div></section>
            <section className="nx"><div className="t"><h2>Next stop, passport control</h2><p>BorderLink adds countries, visas, e-gates and staffed booths to the same world.</p><Link className="btn f" href="/projects/borderlink/">See BorderLink</Link></div><img src="/media/border-booth.webp" alt="A BorderLink officer approving a passport" width={1280} height={720} loading="lazy"/></section>
        </main></>;
}

export function Projects({ path }: { path: string }) {
    return <><Field path={path} field={['#82aeff', NAVY]} title="Projects" lead={`${allProjects.length} things I’ve made in my own time, from network tools to Minecraft railways. Each one says how finished it is.`} below={<nav className="jump w" aria-label="Kinds of project">{groups.map(g => <a key={g.id} href={'#' + g.id}>{g.name} <span>{g.projects.length}</span></a>)}</nav>}/>
        <main id="main">{groups.map(g => { const pics = g.projects.filter(p => p.shots), rest = g.projects.filter(p => !p.shots); return <section className="pgrp w" id={g.id} key={g.id} style={{ '--c': g.colour } as React.CSSProperties}><h2>{g.name}</h2>
            {pics.length > 0 && <div className={'pics n' + pics.length}>{pics.map(p => <div key={p.slug}><Shot id={p.shots![0]} sizes="(max-width: 760px) 100vw, 50vw"/><h3><A href={primaryLink(p)} arrow={false}>{p.name}</A> <small>{[p.tech, p.version].filter(Boolean).join(', ')}</small></h3><p>{p.summary}</p></div>)}</div>}
            <ul>{rest.map(p => <li key={p.slug}><h3><A href={primaryLink(p)}>{p.name}</A></h3><p>{p.summary}</p><small>{[p.tech, p.version].filter(Boolean).join(', ')}</small></li>)}</ul></section>; })}
        </main></>;
}

export function Screenshots({ path }: { path: string }) {
    const names = [...new Set(shots.map(s => s.project))];
    return <><Field small path={path} field={[NAVY, '#fff']} title="Screenshots" lead="Real captures, not mock-ups. Where the data is an example, the caption says so. The rest link to where they came from, or are from my own setup."/>
        <main id="main" className="wallp">{names.map(n => { const list = shots.filter(s => s.project === n); return <section className="w" key={n}><div className="hd"><h2>{n}</h2><Link className="btn" href={list[0].slug === 'lab' ? '/lab/' : '/projects/' + list[0].slug + '/'}>About {n}</Link></div><div className="gal">{list.map(s => <figure key={s.id} id={s.id} className={s.w < s.h ? 'tall' : ''}><Shot id={s.id} sizes="(max-width: 760px) 100vw, 45vw"/><figcaption>{s.caption}.{s.source && <> <a href={s.source}>Source&nbsp;<Out/></a></>}</figcaption></figure>)}</div></section>; })}
            <p className="w note">The other projects don’t have pictures yet.</p></main></>;
}

export function Lab({ path }: { path: string }) {
    return <><Field small path={path} field={['#cfe2fb', NAVY]} title="Infrastructure" lead={lead}/><LabMain/></>;
}

export function Blog({ path }: { path: string }) {
    return <><Field small path={path} field={['#ff6a3d', NAVY]} title="Blog" lead="Short pieces on the decisions, trade-offs and questions behind what I work on."/>
        <main id="main" className="nw w blog"><div className="n">{posts.map(p => <article key={p.slug}><p className="d">{p.topic}, <time dateTime={p.date}>{p.dateText}</time></p><h2><Link href={'/blog/' + p.slug + '/'}>{p.title}</Link></h2><p>{p.summary}</p></article>)}</div><Lately/></main></>;
}
export function BlogPost({ p, path }: { p: Post; path: string }) {
    const i = posts.indexOf(p), next = posts[(i + 1) % posts.length];
    return <article><Field small path={path} field={p.field} title={p.title} lead={<>{p.topic}, <time dateTime={p.date}>{p.dateText}</time></>}/>
        <main id="main" className="post w"><div className="txt"><p className="sum">{p.summary}</p>{p.sections.map(([h, body]) => <section key={h}><h2>{h}</h2>{body.map((b, i) => <DeepBlock key={i} b={b}/>)}</section>)}</div>
            <aside aria-label="Related pages"><h2>The project behind this</h2><p><A href={p.related[1]}>{p.related[0]}</A></p><h2>Read next</h2><p><Link href={'/blog/' + next.slug + '/'}>{next.title}</Link></p><p><Link href="/blog/">All posts</Link></p></aside></main></article>;
}

export function Work({ path }: { path: string }) {
    return <><Field small path={path} field={['#1668e3', '#fff']} title="Work" lead="I work with customers and partners to turn networking requirements into something they can see running."><a className="btn" href={LINKEDIN}>LinkedIn <Out/></a><a className="btn" href={'mailto:' + EMAIL}>Email me</a></Field>
        <main id="main" className="cv w">
            <section><p className="d">July 2026 to now, UK and Ireland</p><div><h2>Networking Systems Engineer, HPE Networking</h2><p>Customer-facing networking engineering at Hewlett Packard Enterprise: technical discovery, validating designs, delivering proofs of concept, and the lab that makes them possible.</p><ul className="ticks"><li>Enterprise switching, wireless and cloud-managed networking across HPE Networking platforms</li><li>Rebuilding the modular networking lab we use for demonstrations, engineering and validation</li><li>Working with customers and channel partners to turn requirements into something practical</li></ul></div></section>
            <section><p className="d">Placement year</p><div><h2>HPE Aruba Networking</h2><p>Proof-of-concept engineering, technical demonstrations and business development.</p></div></section>
            <section><p className="d">What I work with</p><div><h2>Equipment and skills</h2><ul className="ticks"><li><b>Switching and routing:</b> Aruba AOS-CX and AOS-S, HPE Comware, Cisco IOS and OSPF</li><li><b>Wireless:</b> Aruba gateways, ArubaOS 8 and 10, and Juniper Mist</li><li><b>Management and monitoring:</b> vendor REST APIs, NetBox, Prometheus and LibreNMS</li><li><b>Servers and automation:</b> Linux, Proxmox, Docker, Git and Python</li></ul></div></section>
            <section><p className="d">Education</p><div><h2>BSc Computer Networks and Security</h2><p>First-class degree from De Montfort University.</p><p style={{ marginTop: 10 }}>I won the prize for best final project with <Link href="/projects/smb-security-auditor/">SMB Network Security Auditor</Link>. It reads the output of Cisco and Aruba switches and checks it against a fixed set of security rules, for small businesses. Everything runs locally, with no connection to the live device.</p></div></section>
            <section><p className="d">Certification</p><div><h2>Aruba Certified Associate</h2></div></section>
            <section><p className="d">In my own time</p><div><h2>A network I run every day</h2><p>I build and run the network and servers behind three sites. People depend on it, so I have to plan changes, test them and be able to undo them.</p><ul className="ticks"><li>Aruba CX switching with a 10G uplink and 25G to the main server, separate networks with firewall rules between them, and SD-WAN joining the sites</li><li>6 GHz Wi-Fi tuned from about 400 Mbps to 1.6 Gbps, measured with a real phone</li><li>One sign-in system running at two sites, tested failing over in both directions</li><li>Encrypted off-site backups for two of the sites, checked by restoring from them</li></ul><div className="row gap"><Link className="btn" href="/lab/">See the infrastructure</Link></div></div></section>
            <section><p className="d">In my own time</p><div><h2>Network tools I’ve built</h2><p>These are personal projects, separate from my employer.</p><ul className="ln">{groups[0].projects.filter(p => !['netbox-cli', 'smb-security-auditor'].includes(p.slug)).map(p => <li key={p.slug}><Link href={primaryLink(p)}>{p.name}</Link>: {p.summary.charAt(0).toLowerCase() + p.summary.slice(1)}</li>)}</ul></div></section>
        </main></>;
}

export function About({ path }: { path: string }) {
    return <><Field small path={path} field={['#8fc1ff', NAVY]} title="I’m Alex Pitcher" lead="A networking systems engineer in the United Kingdom, interested in infrastructure, software and the places where they meet."/>
        <main id="main" className="post w"><div className="txt"><section><h2>What I do</h2><p>At HPE I work across enterprise networking, customer proofs of concept and technical pre-sales. I have a first in Computer Networks and Security from De Montfort University, and won the prize for best final project. </p><p>In my own time I build network management tools and infrastructure automation, research distributed systems, try to get old hardware working again, and make railways and borders for Minecraft.</p></section><section><h2>What I run</h2><p>I look after the network and servers behind three sites: switching, Wi-Fi, sign-in, backups, monitoring and a few old Cisco desk phones. It’s where I try things before trusting them. Many of my projects started there too, and <Link href="/lab/">the Infrastructure page</Link> shows how it all works.</p></section><section><h2>How I work</h2><p>I start with what a system is really doing. When home broadband drops, I test my own network, the provider’s hub and the line at the same moment, so the answer comes from measurements.</p><p>I prefer changes that can be read before they happen and undone afterwards. <Link href="/projects/cme-tools-api/">CME Tools API</Link> has to show its plan before it touches a phone router, and <Link href="/projects/controller-sidecar/">Controller Sidecar</Link> is read-only until you decide otherwise.</p><p>I use AI agents, and I don’t want to depend on them. <Link href="/blog/human-operability/">Somebody else should be able to run what they build</Link>. And every project here says what works and what doesn’t yet.</p></section><section><h2>Good places to start</h2><ul className="ln"><li><Link href="/work/">Work</Link>, if you’re thinking of working with me</li><li><Link href="/lab/">Infrastructure</Link>, if you want to see how I run a network</li><li><Link href="/projects/controller-sidecar/">Controller Sidecar</Link>, if you run a mixed network</li><li><A href={TAKEBACK}>Takeback</A>, if you’re building with AI</li><li><Link href="/projects/railwaylink/">RailwayLink</Link>, if you play Minecraft with friends</li></ul></section></div>
            <aside aria-label="Contact"><h2>Get in touch</h2><ContactLinks/></aside></main></>;
}
const ContactLinks = () => <ul className="ln"><li><a href={'mailto:' + EMAIL}>{EMAIL}</a></li><li><a href={LINKEDIN}>LinkedIn&nbsp;<Out/></a></li><li><a href={GH}>GitHub&nbsp;<Out/></a></li></ul>;
export function Contact({ path }: { path: string }) {
    return <><Field small path={path} field={['#e4f4ef', NAVY]} title="Get in touch" lead="About work, one of the projects, or anything else to do with engineering."/>
        <main id="main" className="cv w"><section><p className="d">Email</p><div><h2><a href={'mailto:' + EMAIL}>{EMAIL}</a></h2></div></section><section><p className="d">Work</p><div><h2><a href={LINKEDIN}>LinkedIn&nbsp;<Out/></a></h2></div></section><section><p className="d">Code</p><div><h2><a href={GH}>GitHub&nbsp;<Out/></a></h2><p>If something’s broken in a project, open an issue in its repository. It’s the quickest way to get it looked at.</p></div></section></main></>;
}
export function Services({ path }: { path: string }) {
    return <><Field small path={path} field={['#d7deeb', NAVY]} title="Services" lead="Links for people who already use my personal services."/><main id="main" className="cv w"><section><p className="d">Media</p><div><h2><a href="https://request.alexpitcher.co.uk">Media requests&nbsp;<Out/></a></h2></div></section></main></>;
}
export function NotFound() {
    return <><Field small path="" field={['#ff6a3d', NAVY]} title="There’s nothing at this address" lead="The page may have moved, or the link may be wrong."><Link className="btn f" href="/projects/">All projects</Link><Link className="btn" href="/">Homepage</Link></Field><main id="main" className="nw w blog"><div className="n"><h2>Blog</h2><PostList/></div><Lately/></main></>;
}


/** Unlisted proposal for a separate Create survival server. */
const createIdeas: { title: string; intro: string; mods: [string, string, string][] }[] = [
    {
        title: 'A world already in motion', intro: 'Explore a world with infrastructure, trade and things happening around us. We should not have to build everything before there is somewhere interesting to go.',
        mods: [
            ['Create: Infinite Railways', 'https://modrinth.com/mod/create-infinite-railways/', 'Priority addition: generated railway main lines and branches connecting villages, with stations, signals, overhead wires, bridges and tunnels. Use a fresh world.'],
            ['Railways Untold', 'https://modrinth.com/mod/railways-untold/', 'Required dependency for Infinite Railways. Pin mutually compatible versions.'],
            ['Rota Roads: Shaper', 'https://www.curseforge.com/minecraft/mc-mods/rota-roads-shaper', 'Generated roads connecting settlements, with bridges, tunnels and mountain passes. Test alongside the railway generator.'],
            ['Create Aeronautics Discovery', 'https://modrinth.com/mod/create-aeronautics-discovery', 'Naturally generated airships and balloons, passing trader aircraft and pilot NPCs. Flying structures become working physics contraptions nearby.'],
            ['Currents of Trade', 'https://modrinth.com/mod/currents-of-trade', 'Village docks, visiting sailors, harbormasters, sailing boats and automated cargo shipping.'],
            ['Better Caravans', 'https://modrinth.com/mod/better-caravans', 'Travelling merchant groups to trade with, or defend from raiders.'],
            ['Trade Colonies', 'https://www.curseforge.com/minecraft/mc-mods/tradecolonies', 'Merchant ships, pirates and navies roaming the seas; hire crews and trade between ports. Candidate to test alongside the other maritime mods.'],
            ['Create Aeronautics: AMBUSH', 'https://modrinth.com/mod/9sJ2Gcnx', 'Optional encounters with rival factions, airships, ground vehicles and naval battles. Keep this optional so exploration can still be peaceful.']
        ]
    },
    {
        title: 'Places worth discovering', intro: 'Find a village with a working mill or an interesting machine in the wilderness, rather than starting every expedition from an empty landscape.',
        mods: [
            ['Create: Structures', 'https://modrinth.com/mod/create-structures-nikrecs', 'Villages can generate with working windmills, watermills, granaries, sawmills and press houses.'],
            ['Create: Structures Arise', 'https://modrinth.com/project/create-structures-arise', 'Generated Create-themed structures, machinery and mechanical puzzles to explore.'],
            ['Towns and Towers', 'https://modrinth.com/mod/towns-and-towers', 'More varied villages, outposts and ships. Check compatibility with railway-linked village generation.']
        ]
    },
    {
        title: 'Settlements with lives of their own', intro: 'Imagine returning from an expedition to find that a nearby town has grown. These are alternative approaches to living NPC communities, not a list to install all at once.',
        mods: [
            ['Autonomous Colonies', 'https://www.curseforge.com/minecraft/mc-mods/autonomous-colonies', 'Independent MineColonies settlements with citizens, jobs, construction and development even when players are elsewhere. First candidate to trial; still in beta.'],
            ['MineColonies', 'https://www.curseforge.com/minecraft/mc-mods/minecolonies', 'Found and grow our own settlement if we fancy it; also required by Autonomous Colonies and Colony Caretaker.'],
            ['Colony Caretaker', 'https://github.com/alexpitcher/colony-caretaker', 'Our server-side MineColonies add-on. Include from day one but leave it unconfigured: no colonies kept active, no extra player permissions or stock hook. Later, opt in to keeping selected colonies working when nobody is online. Check MineColonies version compatibility and server performance before enabling.'],
            ['Better Than Village', 'https://www.curseforge.com/minecraft/mc-mods/better-than-village', 'Villagers gather resources, build, trade, collect taxes and establish new settlements.'],
            ['Settlements', 'https://modrinth.com/project/settlements-breezesdev', 'Villagers with names, personalities, relationships, schedules and a shared economy. Early beta.'],
            ['Millénaire (NeoForge port)', 'https://github.com/Leviaria/Millenaire', 'Seven cultures with distinct villages, economies, trading, quests and settlements that develop over time.'],
            ['Better Villagers and Villages', 'https://www.curseforge.com/minecraft/mc-mods/better-villagers-and-villages', 'Villagers build and expand settlements, farm, mine, defend themselves and trade via rail. Check server support and interaction with Create railways.']
        ]
    },
    {
        title: 'Power and utilities', intro: 'Start with waterwheels and windmills. Eventually build a shared power grid, rather than a generator in every building.',
        mods: [
            ['Geothermal', 'https://www.curseforge.com/minecraft/mc-mods/create-geothermal', 'Underground wells and steam turbines powered by hot rock.'],
            ['Solarpunk', 'https://modrinth.com/mod/create-solar-punk', 'Solar panels, heat storage, biofuel, hydrogen and renewable generation.'],
            ['Turbines', 'https://modrinth.com/mod/create-turbines', 'Steam and hydro turbines, pressure and fluid handling.'],
            ['Power Grid', 'https://www.curseforge.com/minecraft/mc-mods/power-grid', 'A proper electrical distribution network.'],
            ['Going Nuclear', 'https://www.curseforge.com/minecraft/mc-mods/going-nuclear', 'Nuclear power, control rooms, radiation and waste management.'],
            ['New Age', 'https://modrinth.com/mod/create-new-age', 'Electric motors, generators, heat and electrical machinery.']
        ]
    },
    {
        title: 'Computing and communications', intro: 'A data centre is a whole project in its own right: servers, power, cooling, connectivity and something useful for the computers to do.',
        mods: [
            ['DataForge', 'https://modrinth.com/mod/create-dataforge', 'Server racks, cooling, compute contracts and in-game digital currencies.'],
            ['Data Centers', 'https://modrinth.com/mod/create-data-centers', 'Turn electricity and cooling water into tradeable compute credits using AE2 cells.'],
            ['Data with Centers', 'https://www.curseforge.com/minecraft/mc-mods/create-data-with-centers', 'Experimental water-cooled server rooms and factory robotics.'],
            ['Frogport Networks', 'https://modrinth.com/mod/frogport-networks/', 'Addressing, subnets and physical networking for item logistics.'],
            ['Radiologistics', 'https://modrinth.com/mod/create-radiologistics', 'Radio towers and programmable remote control of machinery.'],
            ['Frequency', 'https://modrinth.com/mod/create-frequency', 'Wireless redstone control by frequency.'],
            ['Networking', 'https://modrinth.com/mod/create-networking', 'Banks, businesses, shops, employees and protected power networks.']
        ]
    },
    {
        title: 'Industry and resources', intro: 'Create should be the reason to build a factory, not a stepping stone to a single magic block that replaces it.',
        mods: [
            ['The Factory Must Grow', 'https://www.curseforge.com/minecraft/mc-mods/create-industry', 'Heavy industry, engines, steel and oil.'],
            ['Petrochem', 'https://modrinth.com/mod/create-petrochem', 'Oil extraction, refinery towers and fuels.'],
            ['Metallurgy', 'https://modrinth.com/mod/create-metallurgy/', 'Foundries, alloys and casting.'],
            ['Resourceful Refinement', 'https://modrinth.com/mod/lh8pcCJh', 'Renewable mineral extraction and industrial processing.'],
            ['Diesel Generators', 'https://modrinth.com/mod/create-diesel-generators', 'Generators, engines and fuel processing.'],
            ['Big Pharma', 'https://modrinth.com/project/create-big-pharma', 'Research laboratories and pharmaceutical production lines.'],
            ['Smog', 'https://www.curseforge.com/minecraft/mc-mods/create-smog', 'Pollution and air filtration; destructive settings would be reviewed.']
        ]
    },
    {
        title: 'Vehicles we can build', intro: 'Use the infrastructure we discover, or build our own trains, ships, aircraft and eventually spacecraft.',
        mods: [
            ['Aeronautics', 'https://www.curseforge.com/minecraft/mc-mods/create-aeronautics', 'Build working aircraft, airships and other physics-based vehicles.'],
            ['Deep Seas', 'https://www.curseforge.com/minecraft/mc-mods/create-deep-seas', 'Ships and submarines.'],
            ['Loconautics', 'https://modrinth.com/project/loconautics', 'Experimental physics-based trains.'],
            ['Northstar Redux', 'https://modrinth.com/mod/northstar-redux', 'Build rockets and explore the Moon, Mars and Venus.'],
            ['Cosmonautics', 'https://modrinth.com/mod/micg1iTH', 'Physics-based rockets, orbital mechanics, asteroids and probes.']
        ]
    },
    {
        title: 'The stuff we live with', intro: 'A nice house, bakery, farm or workshop matters just as much as a massive industrial complex.',
        mods: [
            ['Create: Factory', 'https://modrinth.com/project/create-factory', 'More foods to make and automate.'],
            ['Create: All Included', 'https://modrinth.com/modpack/create-all-included/', 'A useful reference for Central Kitchen, Slice & Dice, Copycats+, Deco, Interiors and other everyday additions.']
        ]
    }
];

export function CreatePlan({ path }: { path: string }) {
    return <>
        <Field small path={path} field={['#d7deeb', NAVY]} title="Create" lead="A second Minecraft server. Survival, exploration and as much Create as we can reasonably fit into one world."
            below={<nav className="jump w" aria-label="On this page"><a href="#world">The world</a><a href="#mods">The mods</a><a href="#pack">The pack</a><a href="#launch">Getting started</a></nav>}>
            <a className="btn f" href="#mods">Explore the mod ideas</a>
        </Field>
        <Facts facts={[[ 'Game mode', 'Survival' ], [ 'Players', 'The three of us' ], [ 'Proposed version', '1.21.1 / NeoForge' ], [ 'Train 3.0', 'Unchanged' ], [ 'Status', 'Proposal' ]]}/>
        <main id="main">
            <section className="what w" id="world">
                <div className="body one" style={{ padding: 0 }}><div className="secs">
                    <section><h2>Find a village. Make it home.</h2><p>We start in a new survival world, find somewhere we like and settle down together. We build houses, farms and workshops, explore the surrounding world and bring things back. Over time the village becomes whatever we make of it.</p></section>
                    <section><h2>A world that does things without us</h2><p>Railways and roads connect villages from the outset. Traders, ships and aircraft pass through, while nearby settlements can grow on their own. We can explore, trade, find machinery and bring interesting discoveries home, without needing to build it all first.</p></section>
                    <section><h2>Nothing we have to finish</h2><p>There is no assigned city, mandatory railway, economy to manage or quest line we have to complete. If someone wants to spend an evening making a bakery and someone else wants to build a geothermal power station, both are valid.</p></section>
                </div></div>
                <div className="plus">
                    <div><h3>Survival first</h3><p>Gather materials, automate what becomes tedious, and earn the machinery we build.</p></div>
                    <div><h3>Exploration matters</h3><p>Follow a railway to another town, find working machinery, meet travelling merchants or explore the ocean. Go out, discover things, come back.</p></div>
                    <div><h3>Separate from Train</h3><p>Train 3.0 continues as our creative railway and city project. Its world and mods are not affected.</p></div>
                </div>
            </section>
            <section className="inf lab" id="mods"><div className="w">
                <h2>What we could discover and build</h2><p style={{ marginTop: 12, maxWidth: '55em' }}>These are real mod projects, not a confirmed installation list. First, the mods that make the world interesting on its own; then the specialist Create expansions for things we can build. Some are very new and need compatibility testing. The links go to the authors’ pages.</p>
                <ul className="lay" style={{ marginTop: 30 }}>
                    {createIdeas.map(group => <li key={group.title}><h3>{group.title}</h3><div><p>{group.intro}</p><div style={{ display: 'grid', gap: 12, marginTop: 16 }}>{group.mods.map(([name, url, detail]) => <div key={name}><strong><A href={url}>{name}</A></strong><p>{detail}</p></div>)}</div></div><p className="d">{group.mods.length} references</p></li>)}
                </ul>
            </div></section>
            <section className="perm w" id="pack">
                <h2>How much Create?</h2>
                <p>As much as we can get working together. Not just a popular pack with a few dozen additions. We should compare the big packs, search the wider ecosystem and keep the interesting small mods that the bigger packs miss.</p>
                <div className="scroll" tabIndex={0} role="group" aria-label="Modpack candidates"><table><thead><tr><th scope="col">Existing pack</th><th scope="col">Advertised scope</th><th scope="col">Why look at it</th></tr></thead><tbody>
                    <tr><th scope="row"><A href="https://www.curseforge.com/minecraft/modpacks/all-of-create-aeronautics">All of Create Aeronautics</A></th><td>50+ add-ons</td><td>Established pack with a dedicated server download.</td></tr>
                    <tr><th scope="row"><A href="https://www.curseforge.com/minecraft/modpacks/create-mega-aeronautics-edition">Create MEGA</A></th><td>Approximately 90 add-ons</td><td>Wider collection of Create and vehicle expansions.</td></tr>
                    <tr><th scope="row"><A href="https://modrinth.com/modpack/allofcreate-neoforge">All of Create – NeoForge</A></th><td>Approximately 400 add-ons claimed for v2</td><td>A much bigger collection to audit; multiplayer stability and actual contents need checking.</td></tr>
                    <tr><th scope="row"><A href="https://create.orangc.net/">Create add-on directory</A></th><td>Cross-version catalogue</td><td>Find specialist projects not already in any of these packs.</td></tr>
                </tbody></table></div>
                <p style={{ marginTop: 20 }}>The counts are the pack authors’ figures, not verified compatible mod counts. Minecraft 1.21.1 with NeoForge and Create 6 is the proposed base. The final pack may contain hundreds of add-ons, but only after dependency, recipe and multiplayer checks.</p>
            </section>
            <section className="dec"><div className="w"><h2>What we want from the pack</h2><div className="g">
                <div><h3>Everything interesting, nothing mandatory.</h3><p>We want the freedom to try renewable power, computing, aviation, food production or whatever else takes our fancy. We do not need every player to progress through the same things.</p></div>
                <div><h3>Keep the mechanical gameplay</h3><p>Other mods should support exploration, building and Create, not make entire production lines redundant.</p></div>
                <div><h3>Make the world nice to live in</h3><p>Improved world generation and villages, furniture, decoration, maps, recipe lookup and quality-of-life features.</p></div>
                <div><h3>One install</h3><p>A versioned pack for clients and a matching dedicated server build. No hunting for individual JARs.</p></div>
                <div><h3>Keep it playable</h3><p>Test duplicate resources, power compatibility, recipes and experimental mods. Test railway and road generation together, and trial settlement overhauls individually. Leave Colony Caretaker inactive at launch; test it with the selected MineColonies version before opting in. Measure performance, back up the world and only update once the next version works.</p></div>
            </div></div></section>
            <section className="inst" id="launch"><div className="w g">
                <div><h2>Getting started</h2><Steps steps={[
                    {text: 'Compare the existing packs and compile a list of Create add-ons, including the specialist ones above.'},
                    {text: 'Build one client and server pack with pinned versions. Remove or fix actual conflicts, not interesting mods just because there are lots of them.'},
                    {text: 'Load a disposable test world and try multiplayer, generated infrastructure, moving traders and aircraft, autonomous villages, machinery, electricity, saving and restarting.'},
                    {text: 'Pick a fresh seed together, check that Infinite Railways connects villages, roads and structures coexist, and the chosen settlement system behaves sensibly, then start in survival. The real world stays separate from the test world and Train 3.0.'},
                    {text: 'Keep the world backed up and expand the pack as new compatible add-ons arrive.'}
                ]}/></div>
                <div className="side"><h3>Before we start</h3><p>Nothing has been installed or deployed yet. The mod list is a proposal for us to agree on, not a promise that every combination works.</p><h3>The only real question</h3><p>Find a village with a station, take a trip along the railway and see what we discover. A little workshop and a mechanical farm sound like a perfectly good start.</p></div>
            </div></section>
        </main>
    </>;
}
