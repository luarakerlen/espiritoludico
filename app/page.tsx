import Header from './components/Header/Header';
import IrParaSecao from './components/IrParaSecao/IrParaSecao';
import ProximoEvento from './components/Agenda/ProximoEvento';
import Hero from './components/Hero/Hero';
import ComoFunciona from './components/ComoFunciona/ComoFunciona';
import PorQueAlugar from './components/PorQueAlugar/PorQueAlugar';
import Categorias from './components/Categorias/Categorias';
import QuemSomos from './components/QuemSomos/QuemSomos';
import Footer from './components/Footer/Footer';
import styles from './page.module.css';
import Instagram from './components/Instagram/Instagram';
import Comunidade from './components/Comunidade/Comunidade';

// Refaz a página de hora em hora, para trocar o próximo evento sozinho
export const revalidate = 3600;

export default function Home() {
	return (
		<div className={styles.home}>
			<IrParaSecao />
			<Header />
			<main className={styles.main}>
				<Hero />
				<ProximoEvento />
				<ComoFunciona />
				<PorQueAlugar />
				<Categorias />
				<Comunidade />
				<QuemSomos />
				{/* <Instagram /> */}
			</main>
			<Footer />
		</div>
	);
}
