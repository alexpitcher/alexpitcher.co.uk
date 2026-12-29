import type { GetServerSideProps } from 'next';
import { SITE, posts } from '../site/content';

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** RSS for the blog. */
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
    const items = posts.map(p => { const url = `${SITE}/blog/${p.slug}/`; return `<item><title>${esc(p.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${esc(p.summary)}</description></item>`; });
    res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.end(`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Alex Pitcher</title><link>${SITE}/blog/</link><description>Short pieces on networking, infrastructure and engineering practice.</description><language>en-GB</language><atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>${items.join('')}</channel></rss>\n`);
    return { props: {} };
};
export default function Feed() { return null; }
