import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'azure-electoral-possum-913.mypinata.cloud',
                pathname: '/**',
            },
        ],
    },
};

export default nextConfig;
