const moved = [
    ['/info/', '/about/'],
    // Notes became the blog
    ['/notes/', '/blog/'],
    ['/notes/:slug/', '/blog/:slug/'],
    // The first version of this site
    ['/projects/project-one/', '/projects/'],
    ['/projects/project-two/', '/services/'],
    ['/projects/project-three/', '/projects/'],
    // Combined pages that are now one page per project
    ['/projects/transport-simulation/', '/projects/railwaylink/'],
    ['/projects/hardware-utilities/', '/projects/#hardware'],
    ['/projects/takeback/', '/projects/project-takeback/'],
    // The /dev preview
    ['/dev/', '/'],
    ['/dev/takeback/', '/projects/project-takeback/'],
    ['/dev/rcf/', '/projects/resilient-compute/'],
    ['/dev/hardware-utilities/', '/projects/#hardware'],
    ['/dev/:slug(railwaylink|borderlink|podbahn|controller-sidecar|peerforum|lanaudit|cxedit)/', '/projects/:slug/'],
    ['/dev-media/:file', '/media/:file']
];
/** @type {import('next').NextConfig} */
const nextConfig = {
    trailingSlash: true,
    reactStrictMode: true,
    async redirects() {
        return moved.map(([source, destination]) => ({ source, destination, permanent: true }));
    }
};
module.exports = nextConfig;
