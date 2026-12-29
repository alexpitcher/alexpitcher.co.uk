import Head from 'next/head';
import Link from 'next/link';
import {useState} from 'react';
import {devProjects, imagePath, DevProject} from '../../portfolio/dev-content';
import styles from '../../css/dev.module.css';

export const devRoot='/dev/';
const profile='https://www.linkedin.com/in/alex-pitcher-505376214/';
export function DevFrame({children,title='Alex Pitcher',description='Networking systems engineer and independent software projects.'}: {children:React.ReactNode;title?:string;description?:string}) {
    return <div className={styles.site}>
        <Head><title>{title==='Alex Pitcher'?'Alex Pitcher — Preview':title+' · Alex Pitcher'}</title><meta name="description" content={description}/><meta name="robots" content="noindex,follow"/><link rel="icon" href="/images/favicon.svg"/></Head>
        <a className="skip-link" href="#dev-main">Skip to content</a>
        <header className={styles.header}>
            <Link href={devRoot} className={styles.wordmark}>Alex Pitcher<span> / </span></Link>
            <nav aria-label="Navigation"><Link href="/dev/#projects">Projects</Link><Link href="/dev/#gallery">Screenshots</Link><Link href="/dev/#work">Work</Link></nav>
        </header>
        <main id="dev-main" className={styles.main}>{children}</main>
        <footer className={styles.footer}><span>Alex Pitcher · UK</span><div><a href="https://github.com/alexpitcher">GitHub ↗</a><a href={profile}>LinkedIn ↗</a><Link href="/">Current website</Link></div><small>Independent projects are not affiliated with HPE.</small></footer>
    </div>;
}
export function ProjectLinks({p}: {p:DevProject}) {
    return <div className={styles.projectLinks}>{p.website && <a className={styles.primaryLink} href={p.website}>Visit website ↗</a>}{p.run && <a className={styles.primaryLink} href={p.run.href}>{p.run.label} ↗</a>}{p.repo && <a href={p.repo}>GitHub ↗</a>}{p.repo && <a href={p.repo+'/issues'}>Contribute ↗</a>}</div>;
}
export default function Dev() {
    const [query,setQuery]=useState('');
    const [kind,setKind]=useState('All');
    const match=devProjects.filter(p=>(kind==='All'||(kind==='With screenshots'?p.shots?.length:p.type===kind))&&[p.name,p.type,p.description].join(' ').toLowerCase().includes(query.toLowerCase().trim()));
    const gallery=devProjects.filter(p=>p.shots?.length);
    return <DevFrame>
        <section className={styles.intro} id="work">
            <div><h1>Alex Pitcher</h1><p className={styles.lede}>Networking Systems Engineer at HPE.</p><p className={styles.bio}>I work in enterprise networking, technical pre-sales and customer proofs of concept across the UK and Ireland. Outside work, I build software, run a homelab and work on projects with friends.</p>
            <div className={styles.social}><a href={profile}>LinkedIn ↗</a><a href="https://github.com/alexpitcher">GitHub ↗</a><a href="mailto:website@alexpitcher.co.uk">Email ↗</a></div></div>
            <aside className={styles.professional}><h2>Professional background</h2><dl><div><dt>2026 – present</dt><dd>HPE Networking<br/><strong>Systems Engineer</strong></dd></div><div><dt>Placement year</dt><dd>HPE Aruba Networking<br/><strong>Proof of concept engineering</strong></dd></div><div><dt>Education</dt><dd>De Montfort University<br/><strong>BSc Computer Networks and Security</strong></dd></div><div><dt>Certification</dt><dd><strong>Aruba Certified Associate (ACA)</strong></dd></div></dl></aside>
        </section>
        <section className={styles.gallerySection} id="gallery">
            <div className={styles.sectionHead}><h2>From my projects</h2><a href="#projects">All projects ↓</a></div>
            <div className={styles.galleryGrid}>{gallery.map(p=><article key={p.slug} className={styles.feature}>
                <Link href={'/dev/'+p.slug+'/'} className={styles.featureImage}><img src={imagePath(p.shots![0])} alt={p.shots![0].caption} loading={p.slug==='railwaylink'?'eager':'lazy'}/></Link>
                <div className={styles.featureText}><div className={styles.featureTitle}><h3><Link href={'/dev/'+p.slug+'/'}>{p.name}</Link></h3><Link className={styles.count} href={'/dev/'+p.slug+'/#screenshots'}>{p.shots!.length} screenshots ↗</Link></div><p>{p.description}</p><div className={styles.inlineLinks}><Link href={'/dev/'+p.slug+'/'}>View project →</Link><a href={p.repo}>Source ↗</a></div></div>
            </article>)}</div>
        </section>
        <section id="projects" className={styles.directory}>
            <div className={styles.sectionHead}><h2>Project directory</h2><a href="https://github.com/alexpitcher?tab=repositories">More on GitHub ↗</a></div>
            <div className={styles.controls}><label className={styles.search}>Find a project<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search projects…" /></label><label className={styles.filter}>Filter<select value={kind} onChange={e=>setKind(e.target.value)}>{['All','With screenshots',...Array.from(new Set(devProjects.map(p=>p.type)))].map(k=><option key={k}>{k}</option>)}</select></label></div>
            <div className={styles.projectList} aria-live="polite">{match.length?match.map(p=><article key={p.slug} className={styles.projectRow}><div><span className={styles.type}>{p.type}</span><h3><Link href={'/dev/'+p.slug+'/'}>{p.name}</Link></h3><p>{p.description}</p><small>{p.status}</small></div><div className={styles.rowActions}>{p.website?<a className={styles.primaryLink} href={p.website}>Visit website ↗</a>:p.shots?.length?<Link className={styles.primaryLink} href={'/dev/'+p.slug+'/#screenshots'}>Screenshots →</Link>:<Link className={styles.primaryLink} href={'/dev/'+p.slug+'/'}>Details →</Link>}{p.run&&<a href={p.run.href}>{p.run.label} ↗</a>}{p.repo&&<a href={p.repo}>GitHub ↗</a>}</div></article>):<p>No matching projects. <button onClick={()=>{setQuery('');setKind('All')}}>Clear filters</button></p>}</div>
        </section>
        <section className={styles.bottom}><h2>Personal infrastructure</h2><p>My own networking, virtualisation and automation environment is where a lot of these projects are tested. Some of the work is public; operational and private details stay private.</p><Link href="/lab/">About the lab →</Link></section>
    </DevFrame>;
}
