import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { projects, Project, notes, labLayers } from '../portfolio/content';
import { Graphic } from '../portfolio/visuals';

const nav = [['Work','/work/'],['Projects','/projects/'],['The Lab','/lab/'],['Notes','/notes/'],['About','/about/']];
const social = [['GitHub','https://github.com/alexpitcher'],['LinkedIn','https://www.linkedin.com/in/alex-pitcher-505376214/'],['Email','mailto:website@alexpitcher.co.uk']];
const Arrow = () => <span aria-hidden="true" className="arrow">↗</span>;
function LinkText({href,children}: {href:string,children:React.ReactNode}) {
    return href.startsWith('/') ? <Link className="text-link" href={href}>{children} <span aria-hidden="true">→</span></Link> : <a className="text-link" href={href}>{children} <Arrow/></a>;
}
function Header({path}: {path:string}) {
    return <header className="header"><div className="container header-inner">
        <Link href="/" className="wordmark">alex pitcher<span>.</span></Link>
        <nav aria-label="Main navigation">{nav.map(([name,href]) => <Link key={href} href={href} aria-current={path.startsWith(href) ? 'page' : undefined}>{name}</Link>)}</nav>
        <a className="header-contact" href="mailto:website@alexpitcher.co.uk">Contact <Arrow/></a>
    </div></header>;
}
function Footer() {
    return <footer className="footer"><div className="container footer-inner"><div><Link href="/" className="wordmark">alex pitcher<span>.</span></Link><p>Systems engineer · United Kingdom</p></div><div className="footer-links">{social.map(([label,href])=><a key={href} href={href}>{label} <Arrow/></a>)}<Link href="/services/">Services</Link></div></div><div className="container footer-bottom"><span>© Alex Pitcher</span><span>Independent projects are not affiliated with my employer.</span></div></footer>;
}
function Intro({label,title,description}: {label:string,title:string,description:string}) {
    return <div className="page-intro"><span className="eyebrow">{label}</span><h1>{title}</h1><p>{description}</p></div>;
}
function SectionHeading({title,href,link}: {title:string,href?:string,link?:string}) {
    return <div className="section-heading"><h2>{title}</h2>{href && <LinkText href={href}>{link || 'View all'}</LinkText>}</div>;
}
function ProjectCard({project:p}: {project:Project}) {
    return <Link className="project-card" href={'/projects/'+p.slug+'/'}>
        <Graphic kind={p.graphic}/>
        <div className="project-content"><div className="project-meta"><span>{p.category}</span><span className="card-arrow" aria-hidden="true">↗</span></div><h3>{p.name}</h3><p>{p.summary}</p><div className="project-status"><span className="status-dot"/>{p.status}</div></div>
    </Link>;
}
function NoteCard({note}: {note:typeof notes[number]}) {
    return <Link className="note-row" href={'/notes/'+note.slug+'/'}><span className="eyebrow">{note.topic}</span><div><h3>{note.title}</h3><p>{note.summary}</p></div><span aria-hidden="true">↗</span></Link>;
}
function Home() {
    return <>
        <section className="home-hero"><div className="container hero-grid">
            <div className="hero-main"><div className="eyebrow"><span className="status-dot"/> Systems engineer · United Kingdom</div><h1>Making technology<br className="desktop-break"/> work <em>together.</em></h1>
            <p>I’m Alex, a networking systems engineer working across enterprise infrastructure, software and automation. Outside of work, I build and experiment with systems of my own.</p>
            <div className="hero-actions"><Link href="/projects/" className="button button-primary">Explore my work <span aria-hidden="true">→</span></Link><a className="button button-outline" href="https://github.com/alexpitcher">GitHub <Arrow/></a></div></div>
            <div className="hero-aside"><div className="hero-diagram" aria-hidden="true"><div className="hero-cell cell-main">Systems<br/>engineering</div><div className="hero-lines"/><div className="hero-nodes"><span>Network</span><span>Compute</span><span>Software</span></div><div className="hero-lines bottom"/><div className="hero-cell cell-end">Human control</div></div><div className="hero-current"><span className="status-dot"/><div><span className="eyebrow">Currently</span><strong>Networking Systems Engineer</strong><span>Hewlett Packard Enterprise</span></div></div></div>
        </div></section>
        <div className="container">
            <section className="section"><SectionHeading title="Selected work" href="/projects/" link="All projects"/><div className="project-grid">{projects.filter(p=>p.featured).map(p=><ProjectCard key={p.slug} project={p}/>)}</div></section>
            <section className="lab-preview section"><div><span className="eyebrow">Personal infrastructure</span><h2>The Lab</h2><p>A practical environment for testing networking, virtualisation, resilience and the systems that make infrastructure repeatable.</p><LinkText href="/lab/">Explore the lab</LinkText></div><div className="lab-preview-grid">{labLayers.slice(0,4).map(l=><div key={l.name}><span className="status-dot"/><strong>{l.name}</strong><small>{l.tools}</small></div>)}</div></section>
            <section className="section"><SectionHeading title="Engineering notes" href="/notes/" link="All notes"/>{notes.map(n=><NoteCard key={n.slug} note={n}/>)}</section>
        </div>
    </>;
}
function Projects() {
    return <div className="container page"><Intro label="Independent engineering" title="Projects" description="Tools, systems and experiments built to solve practical problems, make technologies interoperate and explore what’s possible."/><section><SectionHeading title="Selected projects"/><div className="project-grid">{projects.filter(p=>!p.creative).map(p=><ProjectCard project={p} key={p.slug}/>)}</div></section><section className="section"><SectionHeading title="Creative engineering & utilities"/><div className="project-grid">{projects.filter(p=>p.creative).map(p=><ProjectCard project={p} key={p.slug}/>)}</div><p className="after-grid"><LinkText href="https://github.com/alexpitcher">Browse more repositories on GitHub</LinkText></p></section></div>;
}
function ProjectDetail({p}: {p:Project}) {
    return <article className="container page detail"><LinkText href="/projects/">All projects</LinkText><Intro label={p.category} title={p.name} description={p.summary}/><div className="detail-visual"><Graphic kind={p.graphic}/></div><p className="figure-caption">Concept illustration · not a live product screenshot</p><div className="detail-grid"><div className="prose"><h2>The problem</h2><p>{p.problem}</p><h2>The approach</h2><p>{p.approach}</p><h2>Evidence & limitations</h2><p>{p.evidence}</p></div><aside className="detail-aside"><span className="eyebrow">Project status</span><p className="project-status"><span className="status-dot"/>{p.status}</p><div className="tag-row">{p.tags.map(t=><span key={t}>{t}</span>)}</div>{p.link && <LinkText href={p.link}>Source & documentation</LinkText>}{p.slug==='project-takeback' && <LinkText href="https://takeback.alexpitcher.co.uk">Project website</LinkText>}{p.slug==='transport-simulation' && <LinkText href="https://github.com/alexpitcher/borderlink">BorderLink repository</LinkText>}{p.slug==='hardware-utilities' && <><LinkText href="https://github.com/alexpitcher/idrac-fan">iDRAC fan control</LinkText><LinkText href="https://github.com/alexpitcher/prx-pbs-power-auto">Backup power automation</LinkText></>}</aside></div></article>;
}
function Work() {
    return <div className="container page"><Intro label="Professional experience" title="Enterprise networking, in practice." description="Working across technical pre-sales, customer proofs of concept and the environments that make enterprise networking tangible."/><div className="work-feature"><div className="work-company"><span className="company-mark" aria-hidden="true"/><span className="eyebrow">Hewlett Packard Enterprise</span><h2>Networking Systems Engineer</h2><p>UK & Ireland · July 2026 – present</p></div><div className="prose"><p>Customer-facing networking engineering, combining technical discovery, solution validation, proof-of-concept delivery and lab infrastructure.</p><ul><li>Enterprise switching, wireless and cloud-managed networking across HPE Networking platforms.</li><li>Rebuilding and evolving a modular networking lab for demonstrations, engineering and validation.</li><li>Working with customers and channel organisations to turn requirements into practical technical outcomes.</li></ul></div></div><section className="section"><SectionHeading title="Experience"/><div className="timeline"><div><span className="eyebrow">July 2026 – present</span><h3>Networking Systems Engineer · HPE</h3><p>Technical pre-sales, customer proofs of concept and infrastructure engineering.</p></div><div><span className="eyebrow">Placement year</span><h3>Aruba Networking · HPE</h3><p>Proof-of-concept engineering, technical demonstrations and business development.</p></div><div><span className="eyebrow">Education</span><h3>De Montfort University</h3><p>Computer Networks and Security, BSc.</p></div></div></section><p><LinkText href={social[1][1]}>Professional profile on LinkedIn</LinkText></p></div>;
}
function Lab() {
    const [active,setActive]=useState(0);
    return <div className="container page"><Intro label="Personal infrastructure" title="The Lab" description="A private environment for designing, operating and evolving real systems. It connects networking, compute, automation and service operations."/><div className="lab-interactive"><div className="lab-map"><span className="eyebrow">Logical architecture</span><div className="lab-nodes">{labLayers.map((layer,i)=><button key={layer.name} onClick={()=>setActive(i)} aria-pressed={active===i} className={active===i?'lab-node active':'lab-node'}><span className="status-dot"/>{layer.name}<span aria-hidden="true">→</span></button>)}</div></div><div className="lab-explainer" aria-live="polite"><span className="eyebrow">{labLayers[active].tools}</span><h2>{labLayers[active].name}</h2><p>{labLayers[active].detail}</p></div></div><p className="figure-caption">Conceptual architecture showing functional layers rather than live topology or access details.</p><section className="section"><SectionHeading title="From change to service"/><p className="section-description">Infrastructure changes become repeatable when validation, deployment and verification are part of the same workflow.</p><ol className="pipeline">{[['Propose','Version-controlled change'],['Validate','Checks and review'],['Provision','Controlled execution'],['Verify','Read-back and health checks'],['Operate','Monitor and recover']].map(([title,desc])=><li key={title}><strong>{title}</strong><span>{desc}</span></li>)}</ol></section><section className="section"><SectionHeading title="Related projects"/><div className="project-grid">{projects.filter(p=>['controller-sidecar','resilient-compute','policy-gateway','project-takeback'].includes(p.slug)).map(p=><ProjectCard key={p.slug} project={p}/>)}</div></section></div>;
}
function Notes() {
    return <div className="container page"><Intro label="Technical writing" title="Engineering notes" description="Short pieces on the decisions, trade-offs and questions behind the systems I work on."/><div className="notes-list">{notes.map(n=><NoteCard key={n.slug} note={n}/>)}</div></div>;
}
function NoteDetail({note}: {note:typeof notes[number]}) {
    return <article className="container page note-detail"><LinkText href="/notes/">All notes</LinkText><Intro label={note.topic} title={note.title} description={note.summary}/><div className="prose">{note.sections.map(([h,p])=><section key={h}><h2>{h}</h2><p>{p}</p></section>)}<div className="note-source"><LinkText href={note.source}>Related project & documentation</LinkText></div></div></article>;
}
function About() {
    return <div className="container page about"><Intro label="About" title="I’m Alex Pitcher." description="A networking systems engineer based in the United Kingdom, with interests in infrastructure, software and the places where they meet."/><div className="detail-grid"><div className="prose"><h2>What I do</h2><p>At HPE, I work across enterprise networking, customer proofs of concept and technical pre-sales. Away from work, my projects range from network-management tools and practical infrastructure automation to distributed systems research, legacy hardware and transport simulations.</p><h2>How I approach engineering</h2><p>Understand what the system actually does, make it observable, demonstrate what works and be explicit about what doesn’t. Keep the people who operate it in control.</p><p><LinkText href="/work/">Professional experience</LinkText></p></div><aside className="detail-aside"><span className="eyebrow">Get in touch</span>{social.map(([name,href])=><LinkText key={name} href={href}>{name}</LinkText>)}</aside></div></div>;
}
function Services() {
    return <div className="container page"><Intro label="Utility links" title="Services" description="Links for existing users of my personal services."/><div className="service-list"><LinkText href="https://request.alexpitcher.co.uk">Media requests</LinkText></div></div>;
}
function Contact() { return <div className="container page"><Intro label="Contact" title="Get in touch." description="For professional enquiries, project discussions or just a conversation about engineering."/><div className="service-list">{social.map(([name,href])=><LinkText key={name} href={href}>{name}</LinkText>)}</div></div>; }

const mainPages:Record<string,{title:string,description:string,component:React.FC}> = {
    '/':{title:'Alex Pitcher — Networking Systems Engineer',description:'Networking, infrastructure, software and automation. Personal engineering portfolio of Alex Pitcher.',component:Home},
    '/work/':{title:'Work',description:'Professional experience in enterprise networking and technical pre-sales.',component:Work},
    '/projects/':{title:'Projects',description:'Independent software and engineering projects.',component:Projects},
    '/lab/':{title:'The Lab',description:'Personal infrastructure, platform engineering and resilience.',component:Lab},
    '/notes/':{title:'Engineering notes',description:'Technical notes on infrastructure, software and systems engineering.',component:Notes},
    '/about/':{title:'About',description:'About Alex Pitcher.',component:About},
    '/contact/':{title:'Contact',description:'Contact Alex Pitcher.',component:Contact},
    '/services/':{title:'Services',description:'Utility links for existing users.',component:Services}
};
export default function Page({path}:{path:string}) {
    const page = mainPages[path];
    const project=projects.find(p=>path==='/projects/'+p.slug+'/');
    const note=notes.find(n=>path==='/notes/'+n.slug+'/');
    const title=page?.title || project?.name || note?.title;
    const description=page?.description || project?.summary || note?.summary;
    const Component=page?.component;
    const canonical='https://alexpitcher.co.uk'+path;
    return <><Head><title>{path==='/'?title:title+' — Alex Pitcher'}</title><meta name="description" content={description}/><link rel="canonical" href={canonical}/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:url" content={canonical}/><meta property="og:type" content="website"/><link rel="icon" href="/images/favicon.svg"/>{path==='/services/' && <meta name="robots" content="noindex,follow"/>}</Head><a className="skip-link" href="#main">Skip to content</a><Header path={path}/><main id="main">{Component?<Component/>:project?<ProjectDetail p={project}/>:note?<NoteDetail note={note}/>:null}</main><Footer/></>;
}
export function getStaticPaths() {
    return { paths:[...Object.keys(mainPages),...projects.map(p=>'/projects/'+p.slug+'/'),...notes.map(n=>'/notes/'+n.slug+'/')].map(path=>({params:{slug:path.split('/').filter(Boolean)}})),fallback:false };
}
export function getStaticProps({params}) { const parts=params.slug || []; return {props:{path:parts.length?'/'+parts.join('/')+'/':'/'}}; }
