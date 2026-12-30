import React from 'react';
import Link from 'next/link';
import { DARK, groupOf, groups, primaryLink } from './projects';
import { shotById } from './media';
import { A, Code, Copy, Out, Shot, Steps, Tested } from './ui';
import { PostList, Lately } from './home';
import { Facts, Field, NAVY } from './pages';

/**
 * /example/: every reusable block on the site, for whoever adds the next page. Copy the JSX you need from here.
 * It uses the real components and styles, and each block's own text says when to use it.
 * It isn't linked, isn't in the sitemap, and asks search engines to skip it.
 * When you add a reusable block to the site, add it here too.
 */

const colour = (c: string) => ({ '--c': c }) as React.CSSProperties;
/** Labels for this page only. Don't copy this one: a real page has no labels between its blocks. */
const Label = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => <section className="perm w" id={id} style={{ paddingBottom: 0 }}><h2>{title}</h2><p>{children}</p></section>;
const Figure = ({ id }: { id: string }) => <figure className={shotById(id).w < shotById(id).h ? 'tall' : ''}><Shot id={id} sizes="(max-width: 760px) 100vw, 45vw"/><figcaption>{shotById(id).caption}</figcaption></figure>;

const PAGE = `export function Uses({ path }: { path: string }) {
    return <><Field small path={path} field={['#cfe2fb', NAVY]} title="Uses" lead="One sentence."/>
        <main id="main" className="post w">
            <div className="txt"><section><h2>A heading</h2><p>Text.</p></section></div>
            <aside><h2>Read next</h2><p><Link href="/blog/">All posts</Link></p></aside>
        </main></>;
}`;
const ROUTE = `'/uses/': { title: 'Uses', description: 'One sentence for search results.', render: path => <Uses path={path}/> },`;

const TOKENS: [string, string][] = [
    ['--bg', 'The page'], ['--ink', 'Text and strong rules'], ['--mute', 'Dates and small labels'], ['--soft-ink', 'Summaries under a link'],
    ['--line', 'Thin rules between rows'], ['--soft', 'A pale band across the page'], ['--panel', 'Facts, code and the footer'], ['--bl', 'Focus rings'], ['--strong', 'Text that needs a colour'],
    ['--red', 'Accent rules and ticks'], ['--ye', 'Hover, and focus on dark bands']
];
const SECTIONS: [string, string][] = [['add', 'Add a page'], ['colour', 'Colour'], ['type', 'Type and buttons'], ['text', 'Text layouts'], ['pictures', 'Pictures'], ['data', 'Tables'], ['bands', 'Bands'], ['lists', 'Lists of links']];

export function Example({ path }: { path: string }) {
    return <>
        {/* Every page except the homepage starts with Field. It holds the site header and the page's only h1. */}
        <Field small path={path} field={['#d7deeb', NAVY]} title="Every block on this site" lead="For whoever adds the next page. Find the block you need here, then copy it from src/site/example.tsx."
            below={<nav className="jump w" aria-label="On this page">{SECTIONS.map(([id, name]) => <a key={id} href={'#' + id}>{name}</a>)}</nav>}>
            <a className="btn f" href="#add">Add a page</a>
        </Field>
        {/* Optional. Sits straight under Field and before main. A third value turns the fact into a link. */}
        <Facts facts={[['Page header', 'Field'], ['This strip', 'Facts'], ['Best with', 'Three to six facts'], ['Used on', 'Every project page', '/projects/railwaylink/']]}/>
        <main id="main">

            <section className="inst" id="add"><div className="w g">
                <div><h2>Add a page</h2><Steps steps={[
                    { text: 'Projects and blog posts don’t need a layout. Add an entry to src/site/projects.ts, or to posts in src/site/content.ts, and the page, links and sitemap follow.' },
                    { text: 'For anything else, write the page in src/site/pages.tsx. Start with Field, then one main element with the id “main”.' },
                    { text: 'Give it an address, title and description in routes, in src/pages/[[...slug]].tsx.' },
                    { text: 'Add the address to src/pages/sitemap.xml.ts. If people should find it from the menu, add it to NAV in src/site/shell.tsx too.' },
                    { text: 'Look at it on a wide screen and a phone, in light and dark.', cmd: 'npm run dev' },
                    { text: 'Build and check the whole site.', cmd: 'npm test' }
                ]}/></div>
                <div className="side"><h3>This block</h3><p>“inst” holds numbered steps, with a copy button on any command. The narrow column is for what to know first.</p><h3>Links in it</h3><ul className="ln"><li><A href="/projects/lanaudit/">A project page using it</A></li></ul></div>
            </div></section>

            <Label id="page-code" title="The smallest page">The first part goes in src/site/pages.tsx and the second in routes. “pre” is for code people read. Use Copy when they’ll want to paste it, and Code when it needs a caption.</Label>
            <div className="w" style={{ display: 'grid', gap: 14, paddingTop: 26 }}><pre tabIndex={0}>{PAGE}</pre><pre tabIndex={0}>{ROUTE}</pre><div className="row"><Copy className="btn" text={PAGE + '\n\n' + ROUTE}>Copy both</Copy></div><Code caption="Code: say what it does here. If you had to hide something, say so in “changed”." changed="I’ve changed the address." code={'curl -fsS https://service.example.com/healthz'}/></div>

            <Label id="colour" title="Colour">Use these variables, never a fixed colour, so the page works in light and dark. They’re at the top of src/css/site.css.</Label>
            <section className="also w" style={{ paddingTop: 30, paddingBottom: 0 }}><ul>{TOKENS.map(([t, use]) => <li key={t} style={colour(`var(${t})`)}><b>{t}</b><p>{use}</p></li>)}</ul></section>
            <Label id="headers" title="Header colours">Field takes a background and a text colour. Pick a background from this list, because each one has a dark version in DARK, in src/site/projects.ts. A new one needs adding there.</Label>
            <div className="w" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))', gap: 14, paddingTop: 30 }}>{Object.keys(DARK).map(c => {
                const text = ['#1668e3', '#0b1733', '#17382f'].includes(c) ? '#fff' : NAVY;
                return <div key={c} className="sky" style={{ '--f1': c, '--fi1': text, '--f2': DARK[c], padding: '34px 14px 12px', fontWeight: 600 } as React.CSSProperties}>{c}</div>;
            })}</div>
            <Label id="stripe" title="The stripe">Decoration for the edge of the project list, the homepage and the footer. It’s “rb” with aria-hidden. Its four colours are fixed.</Label>
            <div className="w" style={{ paddingTop: 26 }}><div className="rb" aria-hidden="true"/></div>

            <Label id="type" title="Type and buttons">Headings are Gabarito and text is Instrument Sans. Both are set already, so use plain h2, h3 and p.</Label>
            <div className="w" style={{ display: 'grid', gap: 16, paddingTop: 30 }}>
                <h2>An h2 starts a section</h2><h3>An h3 names something inside it</h3>
                <p>Body text is 17 pixels. <Link href="/projects/">A link to a page here</Link> is a Link, and <A href="https://github.com/alexpitcher">a link that leaves</A> is an A, which adds the arrow.</p>
                <p className="d">“d” is for dates and places</p>
                <div className="row"><a className="btn f" href="#type">The main action</a><a className="btn" href="#type">Any other action</a><a className="btn pk" href="#type">A project’s own website <Out/></a></div>
            </div>

            <Label id="text" title="Text layouts">There are three. This first one, “post”, is for reading: a column of text with a short aside. The blog and About use it.</Label>
            <div className="post w" style={{ paddingBottom: 0 }}>
                <div className="txt"><p className="sum">“sum” is the opening line, and says the point of the page.</p><section><h2>Then sections</h2><p>Each has a heading and a paragraph or two. The column is kept narrow so that long text is comfortable to read.</p></section></div>
                <aside><h2>The aside</h2><p>A related project, the next post or contact links.</p></aside>
            </div>
            <Label id="rows" title="Labelled rows">“cv” puts a label on the left and the detail on the right. Work and Contact use it.</Label>
            <div className="cv w" style={{ paddingBottom: 0 }}>
                <section><p className="d">A date or a kind</p><div><h2>What it is</h2><p>One or two sentences about it.</p><ul className="ticks"><li>“ticks” is the bulleted list</li><li>Use it for things that are short and alike</li></ul></div></section>
                <section><p className="d">Another label</p><div><h2>The next one</h2><p>Rows can be as short as a heading.</p></div></section>
            </div>
            <Label id="project" title="Project text">“body” has sections on the left and evidence on the right. ProjectPage builds it from projects.ts. Add “one” when there’s nothing for the right, and the sections make two columns.</Label>
            <div className="body w" style={{ paddingBottom: 0 }}>
                <div className="secs"><section><h2>Why it exists</h2><p>The problem, in the reader’s terms.</p></section><section><h2>What to know first</h2><p>Limits, risks and anything unfinished.</p></section></div>
                <aside>
                    {/* true fills the dot: it was confirmed. false leaves it empty: it wasn't. */}
                    <Tested caption="Tested: what npm test covers" rows={[['Links and pictures load', 'Checked', true], ['Sitemap and search settings', 'Checked', true], ['How it looks', 'Look yourself', false]]}/>
                    <h2>Read more</h2><ul className="ln"><li><A href="/projects/controller-sidecar/">A page with all of this</A></li></ul>
                </aside>
            </div>

            <Label id="pictures" title="Pictures">Real screenshots only. Add the file to public/media, its caption and size to src/site/media.ts, and where it came from to docs/screenshots.md. A picture over 900 pixels wide also needs an 800 pixel copy named -sm. Shot then handles sizes and opens it full screen.</Label>
            <section className="what w" style={{ paddingTop: 30 }}>
                <div className="wr"><Shot id="rail-map"/><div><h2>Picture and text</h2><p>“wr” puts a picture beside the words that explain it.</p></div></div>
                <div className="wr x"><div><h2>The other way round</h2><p>“wr x” swaps the sides, so a run of them alternates. On a phone the picture always comes first.</p></div><Shot id="side-topology"/></div>
                <div className="plus"><div><h3>Points without pictures</h3><p>“plus” is a row of three. Add “two” for a pair.</p></div><div><h3>Same length</h3><p>They read best when each has a line or two.</p></div><div><h3>No icons</h3><p>Use words or a real picture.</p></div></div>
            </section>
            <section className="shots" style={{ marginTop: 40 }}><div className="w"><h2>A gallery</h2><div className="gal">{['lan-serial', 'cx-vlan', 'lan-diagnostics', 'peer-front'].map(id => <Figure key={id} id={id}/>)}</div></div></section>

            <Label id="data" title="Tables">For comparisons with several columns. The wrapper lets a wide table scroll sideways on a phone. “yes” and “no” set the weight of a cell.</Label>
            <section className="perm w" style={{ paddingTop: 0, paddingBottom: 20 }}><div className="scroll" tabIndex={0} role="group" aria-label="Which file to change"><table>
                <thead><tr><th scope="col">Adding</th><th scope="col">File</th><th scope="col">In the sitemap by itself</th></tr></thead>
                <tbody><tr><th scope="row">A project</th><td>src/site/projects.ts</td><td className="yes">Yes</td></tr><tr><th scope="row">A blog post</th><td>src/site/content.ts</td><td className="yes">Yes</td></tr><tr><th scope="row">Any other page</th><td>src/site/pages.tsx</td><td className="no">No</td></tr></tbody>
            </table></div></section>

            <Label id="bands" title="Bands">These run the full width of the page. Put a plain section between two of them, except before “nx”, which closes a page.</Label>
            <section className="dec"><div className="w"><h2>Decisions</h2><div className="g"><div><h3>The first one is bigger</h3><p>“dec” explains why something was built the way it was. Lead with the decision that shaped the rest.</p></div><div><h3>Then pairs</h3><p>What was chosen, and what it cost.</p></div><div><h3>An even number after the first</h3><p>So the last row is full.</p></div></div></div></section>
            <section className="pipe"><div className="w"><h2>A process</h2><p>“pipe” is for five steps in order. It turns into a vertical line on a phone.</p><ol>{[['First', 'What starts it'], ['Second', 'What gets checked'], ['Third', 'What changes'], ['Fourth', 'How you know it worked'], ['Fifth', 'What happens after']].map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></div></section>
            <section className="topic"><div className="w"><h2>A topic</h2><div className="tx"><p>“topic” is for a long page with many short stories. The heading sits beside the words, or above them on a phone.</p><div className="ents"><article><h3>What happened</h3><p>“ents” sets short titled pieces in two columns.</p></article><article><h3>And another</h3><p>Pictures can go under them in “pair”. The Infrastructure page uses all three. On a project page these are written in deep.ts.</p></article></div></div></div></section>
            <section className="inf lab" style={{ paddingTop: 72 }}><div className="w"><h2>Layers</h2><ul className="lay" style={{ marginTop: 26 }}><li><h3>One part of a whole</h3><p>“inf lab” with “lay” lists parts of a system: a name, what it’s for, and links.</p><p className="k"><A href="/lab/">Infrastructure</A></p></li><li><h3>The next part</h3><p>Leave out private details such as addresses and layouts.</p><p className="k"><A href="/lab/">Infrastructure</A></p></li></ul></div></section>
            <section className="nx"><div className="t"><h2>Where to go next</h2><p>“nx” ends a page by sending people to one related thing.</p><Link className="btn f" href="/projects/borderlink/">See BorderLink</Link></div><img src="/media/border-booth.webp" alt="A BorderLink officer approving a passport" width={1280} height={720} loading="lazy"/></section>

            <Label id="lists" title="Lists of links">“also” is a grid of short links, each with its group’s colour on top. It’s the same block as the colours above.</Label>
            <section className="also w" style={{ paddingTop: 30, paddingBottom: 0 }}><ul>{groups.map(g => g.projects[0]).map(p => <li key={p.slug} style={colour(groupOf(p.slug).colour)}><A href={primaryLink(p)} arrow={false}>{p.name}</A><p>{p.summary}</p></li>)}</ul></section>
            <Label id="directory" title="Rows of projects">“pgrp” is the Projects page: pictures first, then rows. Use “n1”, “n2” or “n3” for the number of pictures.</Label>
            <section className="pgrp w" style={colour(groups[0].colour)}><h2>{groups[0].name}</h2>
                <div className="pics n2">{groups[0].projects.filter(p => p.shots).slice(0, 2).map(p => <div key={p.slug}><Shot id={p.shots![0]} sizes="(max-width: 760px) 100vw, 50vw"/><h3><A href={primaryLink(p)} arrow={false}>{p.name}</A> <small>{p.tech}</small></h3><p>{p.summary}</p></div>)}</div>
                <ul>{groups[0].projects.filter(p => !p.shots).slice(0, 2).map(p => <li key={p.slug}><h3><A href={primaryLink(p)}>{p.name}</A></h3><p>{p.summary}</p><small>{p.tech}</small></li>)}</ul></section>
            <Label id="news" title="Posts and recent changes">PostList and Lately fill themselves from src/site/content.ts.</Label>
            <section className="nw w" style={{ paddingTop: 40 }}><div className="n"><h2>Blog</h2><PostList/></div><Lately/></section>
        </main>
    </>;
}
