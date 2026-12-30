import type { GetServerSideProps } from 'next';
import { allProjects } from '../site/projects';
import { SITE, posts } from '../site/content';

/** Every page except the hidden ones, /services/ and /example/, which ask search engines to skip them. */
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
    const paths = ['/', '/projects/', '/screenshots/', '/lab/', '/blog/', '/work/', '/about/', '/contact/', ...allProjects.map(p => '/projects/' + p.slug + '/'), ...posts.map(p => '/blog/' + p.slug + '/')];
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.end('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + paths.map(p => `<url><loc>${SITE}${p}</loc></url>`).join('') + '</urlset>\n');
    return { props: {} };
};
export default function Sitemap() { return null; }
