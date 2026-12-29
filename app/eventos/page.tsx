import type { Metadata } from 'next';
import Agenda from '../components/Agenda/Agenda';
import Header from '../components/Header/Header';
import Eventos from '../components/Eventos/Eventos';
import Footer from '../components/Footer/Footer';

// Refaz a página de hora em hora, para o evento virar "já rolou" sozinho
export const revalidate = 3600;

export const metadata: Metadata = {
	title: 'Eventos - Espírito Lúdico',
	description:
		'Noites de jogos de tabuleiro na Grande Vitória, com competições, sorteios e gente nova na mesa. Veja os próximos eventos da Espírito Lúdico.',
};

export default function EventosPage() {
	return (
		<div>
			<Header />
			<main>
				<Agenda />
				<Eventos />
			</main>
			<Footer />
		</div>
	);
}
