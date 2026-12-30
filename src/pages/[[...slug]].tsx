import React from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import { GH, allProjects } from '../site/projects';
import { LINKEDIN, SITE, posts } from '../site/content';
import { Home } from '../site/home';
import { About, Blog, BlogPost, Contact, CreatePlan, Lab, ProjectPage, Projects, RailwayPage, Screenshots, Services, Work } from '../site/pages';

// loaded on its own, so visitors to other pages don't download it
const Example = dynamic(() => import('../site/example').then(m => m.Example));

/** `hidden` pages ask search engines to skip them. Leave them out of the sitemap, and add them to `hidden` in scripts/check-site.mjs. */
type Entry = { title: string; description: string; render: (path: string) => React.ReactNode; type?: string; image?: string; hidden?: boolean };
const routes: Record<string, Entry> = {
    '/': { title: 'Alex Pitcher, Networking Systems Engineer', description: 'Alex Pitcher is a Networking Systems Engineer at HPE Networking, and makes network tools, self-hosted software and infrastructure automation.', render: () => <Home/> },
    '/projects/': { title: 'Projects', description: `All ${allProjects.length} of Alex Pitcher’s own projects: network tools, software for AI agents, homelab utilities and Minecraft mods.`, render: path => <Projects path={path}/> },
    '/screenshots/': { title: 'Screenshots', description: 'Real screenshots of the network tools, apps and Minecraft mods Alex Pitcher has made.', render: path => <Screenshots path={path}/> },
    '/lab/': { title: 'Infrastructure', description: 'The home lab Alex Pitcher builds and runs across three sites: network, servers and automation, and the tools behind them.', render: path => <Lab path={path}/> },
    '/blog/': { title: 'Blog', description: 'Short pieces on networking, infrastructure and engineering practice.', render: path => <Blog path={path}/> },
    '/work/': { title: 'Work', description: 'Networking Systems Engineer at HPE Networking, with a first in Computer Networks and Security. Alex Pitcher’s experience, education and certification.', render: path => <Work path={path}/> },
    '/about/': { title: 'About', description: 'Alex Pitcher is a networking systems engineer in the United Kingdom.', render: path => <About path={path}/> },
    '/contact/': { title: 'Contact', description: 'How to get in touch with Alex Pitcher.', render: path => <Contact path={path}/> },
    '/services/': { title: 'Services', description: 'Links for people who already use my personal services.', hidden: true, render: path => <Services path={path}/> },
    '/create/': { title: 'Create', description: 'A proposal for a new Minecraft survival world with as much Create as we can fit into it.', hidden: true, render: path => <CreatePlan path={path}/> },
    // every reusable block, for whoever adds the next page
    '/example/': { title: 'Every block on this site', description: 'The building blocks of this site, for whoever adds the next page.', hidden: true, render: path => <Example path={path}/> }
};
for (const p of allProjects) routes['/projects/' + p.slug + '/'] = {
    title: p.name, description: p.summary, image: p.shots && '/media/' + p.shots[0] + '.webp',
    render: path => p.slug === 'railwaylink' ? <RailwayPage p={p} path={path}/> : <ProjectPage p={p} path={path}/>
};
for (const p of posts) routes['/blog/' + p.slug + '/'] = { title: p.title, description: p.summary, type: 'article', render: path => <BlogPost p={p} path={path}/> };

/** Tells search engines who the site is about. */
const person = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: 'Alex Pitcher', url: SITE + '/', jobTitle: 'Networking Systems Engineer', worksFor: { '@type': 'Organization', name: 'HPE Networking' }, alumniOf: { '@type': 'CollegeOrUniversity', name: 'De Montfort University' }, sameAs: [GH, LINKEDIN] });

export default function Page({ path }: { path: string }) {
    const r = routes[path];
    return <><Head>
        <title>{path === '/' ? r.title : r.title + ' | Alex Pitcher'}</title>
        <meta name="description" content={r.description}/><link rel="canonical" href={SITE + path}/>
        <link rel="alternate" type="application/rss+xml" title="Alex Pitcher’s blog" href="/feed.xml"/>
        <meta property="og:site_name" content="Alex Pitcher"/><meta property="og:title" content={r.title}/><meta property="og:description" content={r.description}/><meta property="og:url" content={SITE + path}/><meta property="og:type" content={r.type || 'website'}/>
        <meta property="og:image" content={SITE + (r.image || '/images/share.jpg')}/><meta name="twitter:card" content="summary_large_image"/>
        {path === '/' && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: person }}/>}
        {r.hidden && <meta name="robots" content="noindex,follow"/>}
    </Head><React.Fragment key={path}>{r.render(path)}</React.Fragment></>;
}
export function getStaticPaths() {
    return { paths: Object.keys(routes).map(path => ({ params: { slug: path.split('/').filter(Boolean) } })), fallback: false };
}
export function getStaticProps({ params }: { params: { slug?: string[] } }) {
    const parts = params.slug || [];
    return { props: { path: parts.length ? '/' + parts.join('/') + '/' : '/' } };
}
