'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

const Header = ({ encerrado }: { encerrado: boolean }) => {
	const [isScrolled, setIsScrolled] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 50);
		};

		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	const scrollToSection = (sectionId: string) => {
		const element = document.getElementById(sectionId);
		if (element) {
			element.scrollIntoView({ behavior: 'smooth' });
		}
	};

	return (
		<header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
			<div className={styles.container}>
				<Link href='/' className={styles.logo}>
					<img
						src='/logos/logo_comprida_branca.png'
						alt='Espírito Lúdico, página inicial'
						className={styles.logoImg}
					/>
				</Link>

				<nav className={styles.nav}>
					<button
						onClick={() => scrollToSection('event-info')}
						className={styles.navLink}
					>
						Como Funciona
					</button>
					<button
						onClick={() => scrollToSection('event-details')}
						className={styles.navLink}
					>
						Informações
					</button>
					{!encerrado && (
						<button
							onClick={() => scrollToSection('tickets')}
							className={styles.navLink}
						>
							Ingressos
						</button>
					)}
				</nav>
			</div>
		</header>
	);
};

export default Header;
