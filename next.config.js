/** @type {import('next').NextConfig} */
const nextConfig = {
    trailingSlash: true,
    reactStrictMode: true,
    async redirects() {
        return [
            { source: '/info/', destination: '/about/', permanent: true },
            { source: '/blog/', destination: '/notes/', permanent: true },
            { source: '/projects/project-two/', destination: '/services/', permanent: true },
            { source: '/blog/:slug/', destination: '/notes/', permanent: true },
            { source: '/projects/project-one/', destination: '/projects/', permanent: true },
            { source: '/projects/project-three/', destination: '/projects/', permanent: true }
        ];
    }
};
module.exports = nextConfig;
