import type { Metadata } from 'next';
import AnalyticsTracker from './components/AnalyticsTracker/AnalyticsTracker';
import Header from './components/Header/Header';
import { buscarEvento, jaAconteceu } from '../../../helpers/gameNights';
import Hero from './components/Hero/Hero';
import EventInfo from './components/EventInfo/EventInfo';
import Games from './components/Games/Games';
import Tickets from './components/Tickets/Tickets';
import FAQ from './components/FAQ/FAQ';

import styles from './page.module.css';

export const metadata: Metadata = {
	title: 'Achadinhos da Espírito Lúdico - Espírito Lúdico',
	description:
		'Descubra jogos de tabuleiro incríveis que quase ninguém conhece! Ganhe estrelinhas e brindes em cada jogo experimentado.',
	openGraph: {
		title: 'Achadinhos da Espírito Lúdico, 30 de janeiro',
		description:
			'Descubra jogos de tabuleiro incríveis que quase ninguém conhece!',
		images: [
			{
				url: '/paginas-eventos/achadinhos/arte-30-janeiro.jpg',
				width: 1600,
				height: 838,
			},
		],
		locale: 'pt_BR',
		type: 'website',
	},
};

export default function AchadinhosPage() {
	const encerrado = jaAconteceu(buscarEvento('achadinhos'));

	return (
		<div className='achadinhosTheme'>
			<main className={styles.main}>
				<AnalyticsTracker />
				<Header encerrado={encerrado} />
				<Hero encerrado={encerrado} />
				<EventInfo />
				<Games />
				<Tickets encerrado={encerrado} />
				<FAQ />
			</main>
		</div>
	);
}
