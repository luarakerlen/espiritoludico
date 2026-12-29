'use client';

import { useState } from "react";
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';
import { phoneNumber } from '../../helpers/consts';

export default function Header() {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const pathname = usePathname();

	const scrollToSection = (sectionId: string) => {
		if (pathname !== '/') {
			window.location.href = `/#${sectionId}`;
			return;
		}

		const element = document.getElementById(sectionId);
		element?.scrollIntoView({ behavior: 'smooth' });
		setMobileMenuOpen(false);
	};

	const openWhatsApp = (
		message: string = 'Olá! Gostaria de saber mais sobre os jogos de tabuleiro.',
	) => {
		const encodedMessage = encodeURIComponent(message);
		window.open(
			`https://wa.me/${phoneNumber}?text=${encodedMessage}`,
			'_blank',
		);
	};

	const botoes = (
		<>
			<button
				onClick={() => openWhatsApp()}
				className={`${styles.button} ${styles.whatsappButton}`}
			>
				WhatsApp
			</button>
			<button
				onClick={() =>
					window.open('https://espiritoludico.rejoy.com.br/', '_blank')
				}
				className={`${styles.button} ${styles.rentButton}`}
			>
				<img src='/logos/Pino_branco.png' alt='' width={20} height={20} />
				Alugar Jogos
			</button>
		</>
	);

	return (
		<header className={styles.header}>
			<div className={styles.container}>
				<Link href='/' className={styles.logo}>
					<Image
						src='/logos/logo_comprida_rosa.png'
						alt='Espírito Lúdico, página inicial'
						width={180}
						height={40}
						className={styles.logoImage}
					/>
				</Link>

				<nav className={`${mobileMenuOpen ? styles.navOpen : styles.nav}`}>
					<button
						onClick={() => scrollToSection('como-funciona')}
						className={styles.navLink}
					>
						Como funciona
					</button>
					<button
						onClick={() => scrollToSection('categorias')}
						className={styles.navLink}
					>
						Jogos e preços
					</button>
					<Link
						href='/eventos'
						className={`${styles.navLink} ${styles.navPageLink} ${pathname === '/eventos' ? styles.navAtual : ''}`}
						aria-current={pathname === '/eventos' ? 'page' : undefined}
						onClick={() => setMobileMenuOpen(false)}
					>
						Eventos
					</Link>
					<Link
						href='/ranking'
						className={`${styles.navLink} ${styles.navPageLink} ${pathname === '/ranking' ? styles.navAtual : ''}`}
						aria-current={pathname === '/ranking' ? 'page' : undefined}
						onClick={() => setMobileMenuOpen(false)}
					>
						Ranking
					</Link>
					<button
						onClick={() => scrollToSection('quem-somos')}
						className={styles.navLink}
					>
						Quem somos
					</button>
					<div className={styles.menuActions}>{botoes}</div>
				</nav>

				<div className={styles.actions}>{botoes}</div>

				<button
					className={styles.mobileMenuButton}
					aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
					aria-expanded={mobileMenuOpen}
					onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
				>
					<span></span>
					<span></span>
					<span></span>
				</button>
			</div>
		</header>
	);
}
