import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';

const build = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'build'], {stdio: 'inherit'});
assert.equal(await new Promise(resolve => build.on('exit', resolve)), 0, 'Production build');
const port = 3517;
const base = 'http://127.0.0.1:' + port;
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(port), '-H', '127.0.0.1'], {stdio: 'inherit'});
try {
    let ready = false;
    for (let i = 0; i < 60; i++) {
        try { ready = (await fetch(base)).ok; if (ready) break; } catch {}
        await sleep(500);
    }
    assert(ready, 'Production server started');

    // Pages that ask search engines to skip them, and stay out of the sitemap.
    const hidden = ['/services/', '/example/', '/create/'];
    // These pages must exist. Every other page that was built, and any internal link found on the way, is checked too.
    const projects = ['controller-sidecar', 'lanaudit', 'cxedit', 'cme-tools-api', 'netbox-cli', 'smb-security-auditor', 'policy-gateway', 'railwaylink', 'borderlink', 'colony-caretaker', 'podbahn', 'stream-deck-daemon', 'walnut', 'ilo-control', 'idrac-fan', 'ilo-fan-control', 'proxmox-pci-tools', 'pbs-power-automation', 'project-takeback', 'peerforum', 'agentmail', 'cerebro', 'plex-stack-mcp', 'cinecollab-plex-sync', 'mealsplit', 'resilient-compute'];
    const posts = ['cross-vendor-control', 'human-operability', 'cooperative-recovery'];
    const routes = new Set(['/', '/work/', '/projects/', '/screenshots/', '/lab/', '/blog/', '/about/', '/contact/', '/services/', ...projects.map(p => '/projects/' + p + '/'), ...posts.map(p => '/blog/' + p + '/')]);
    for (const built of Object.keys(JSON.parse(readFileSync('.next/prerender-manifest.json', 'utf8')).routes)) routes.add(built === '/' ? '/' : built + '/');
    const files = new Set();
    const ids = new Map();
    const anchors = [];
    for (const path of routes) {
        const response = await fetch(base + path, { redirect: 'manual' });
        assert.equal(response.status, 200, path);
        const html = await response.text();
        assert.equal(html.match(/<h1[ >]/g)?.length, 1, path + ' has one main heading');
        assert(html.includes(`<link rel="canonical" href="https://alexpitcher.co.uk${path}"`), path + ' canonical URL');
        assert.equal(/name="robots" content="noindex/.test(html), hidden.includes(path), path + ' search indexing');
        assert.doesNotMatch(html, /Lorem ipsum|00000000000|this doesnt work|ColdAisle/i, path + ' placeholder or private content');
        assert.doesNotMatch(html, /href="[^"]*(undefined|\[object)/, path + ' broken link');
        ids.set(path, new Set([...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1])));
        for (const [, url] of html.matchAll(/<a [^>]*?href="([/#][^"]*)"/g)) {
            const { pathname, hash } = new URL(url, base + path);
            routes.add(pathname);
            if (hash) anchors.push([path, pathname, hash.slice(1)]);
        }
        for (const [, url] of html.matchAll(/(?:src|href)="(\/(?:media|images)\/[^"]+)"/g)) files.add(url);
        for (const [, set] of html.matchAll(/srcSet="([^"]+)"/gi)) for (const part of set.split(', ')) files.add(part.split(' ')[0]);
    }
    for (const file of files) assert.equal((await fetch(base + file)).status, 200, file);
    for (const [from, to, id] of anchors) assert(ids.get(to).has(id), `${from} links to a missing section: ${to}#${id}`);

    // The sitemap lists every page that search engines may index, and the feed lists every post.
    const sitemap = await (await fetch(base + '/sitemap.xml')).text();
    const listed = [...sitemap.matchAll(/<loc>https:\/\/alexpitcher\.co\.uk([^<]+)<\/loc>/g)].map(m => m[1]).sort();
    assert.deepEqual(listed, [...routes].filter(p => !hidden.includes(p)).sort(), 'Sitemap');
    const feed = await (await fetch(base + '/feed.xml')).text();
    for (const p of posts) assert(feed.includes(`<link>https://alexpitcher.co.uk/blog/${p}/</link>`), p + ' in the feed');
    assert.match(await (await fetch(base + '/robots.txt')).text(), /Sitemap: https:\/\/alexpitcher\.co\.uk\/sitemap\.xml/);

    const redirects = {
        '/info/': '/about/', '/notes/': '/blog/', '/projects/project-one/': '/projects/', '/projects/project-two/': '/services/', '/projects/project-three/': '/projects/',
        ...Object.fromEntries(posts.map(p => ['/notes/' + p + '/', '/blog/' + p + '/'])),
        '/projects/transport-simulation/': '/projects/railwaylink/', '/projects/hardware-utilities/': '/projects/#hardware', '/projects/takeback/': '/projects/project-takeback/',
        '/dev/': '/', '/dev/takeback/': '/projects/project-takeback/', '/dev/rcf/': '/projects/resilient-compute/', '/dev/hardware-utilities/': '/projects/#hardware',
        ...Object.fromEntries(['railwaylink', 'borderlink', 'podbahn', 'controller-sidecar', 'peerforum', 'lanaudit', 'cxedit'].map(p => ['/dev/' + p + '/', '/projects/' + p + '/'])),
        '/dev-media/rail-desk.webp': '/media/rail-desk.webp'
    };
    for (const [from, to] of Object.entries(redirects)) {
        const res = await fetch(base + from, { redirect: 'manual' });
        assert([301, 308].includes(res.status), from + ' permanent redirect');
        const at = new URL(res.headers.get('location'), base);
        assert.equal(at.pathname + at.hash, to, from);
        assert.equal((await fetch(at)).status, 200, from + ' arrives somewhere');
    }
    assert.equal((await fetch(base + '/nonexistent/')).status, 404);
    console.log(`Verified ${routes.size} pages, ${files.size} images, ${anchors.length} section links, ${Object.keys(redirects).length} redirects and 404 behaviour.`);
} finally {
    server.kill();
}
