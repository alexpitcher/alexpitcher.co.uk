import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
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
    const routes = new Set(['/', '/work/', '/projects/', '/lab/', '/notes/', '/about/', '/contact/', '/services/', '/dev/', '/dev/railwaylink/', '/dev/borderlink/', '/dev/podbahn/', '/dev/takeback/', '/dev/controller-sidecar/', '/dev/peerforum/', '/dev/lanaudit/', '/dev/cxedit/', '/dev/rcf/', '/dev/hardware-utilities/']);
    for (const path of routes) {
        const response = await fetch(base + path);
        assert.equal(response.status, 200, path);
        const html = await response.text();
        assert.match(html, /<h1[ >]/, path + ' heading');
        if (path.startsWith('/dev/')) {
            assert.match(html, /noindex,follow/, path + ' preview is excluded from indexing');
            for (const [, image] of html.matchAll(/src="(\/dev-media\/[^"]+)"/g)) assert.equal((await fetch(base + image)).status, 200, image);
        } else assert.match(html, /rel="canonical"/, path + ' canonical URL');
        assert.doesNotMatch(html, /Lorem ipsum|00000000000|this doesnt work/i, path + ' placeholder content');
        for (const [, url] of html.matchAll(/href="(\/(?:projects|notes)\/[a-z0-9-]+\/)"/g)) routes.add(url);
    }
    for (const [from,to] of [['/info/','/about/'],['/blog/','/notes/'],['/projects/project-two/','/services/']]) {
        const res = await fetch(base + from, { redirect: 'manual' });
        assert([301, 308].includes(res.status), from + ' permanent redirect');
        assert.equal(new URL(res.headers.get('location'), base).pathname, to);
    }
    assert.equal((await fetch(base+'/nonexistent/')).status, 404);
    console.log('Verified ' + routes.size + ' pages, three legacy redirects and 404 behaviour.');
} finally {
    server.kill();
}
