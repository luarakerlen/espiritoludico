'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/** Rola até a seção do endereço (ex.: /#categorias) ao abrir a página inicial. */
export default function IrParaSecao() {
	const router = useRouter();

	useEffect(() => {
		const hash = window.location.hash.replace('#', '');
		if (!hash) return;

		// A seção de eventos virou uma página própria
		if (hash === 'eventos') {
			router.replace('/eventos');
			return;
		}

		const espera = setTimeout(() => {
			document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
		}, 100);
		return () => clearTimeout(espera);
	}, [router]);

	return null;
}
