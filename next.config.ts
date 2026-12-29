import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	// Endereços antigos dos eventos, já divulgados: não remover
	async redirects() {
		return [
			{
				source: '/game-nights/past/investigation',
				destination: '/eventos/investigacao',
				permanent: true,
			},
			{
				source: '/game-nights/upcoming/:slug(achadinhos|halloween)',
				destination: '/eventos/:slug',
				permanent: true,
			},
			{
				source: '/game-nights/:resto*',
				destination: '/eventos',
				permanent: false,
			},
		];
	},
};

export default nextConfig;
