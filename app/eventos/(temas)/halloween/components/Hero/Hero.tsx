import AvisoEvento from '../../../../../components/AvisoEvento/AvisoEvento';
import { linkWhatsApp } from '../../../../../ranking/lib/regras';
import styles from './Hero.module.css';

const Hero = () => {
	return (
		<section className={styles.hero}>
			<div className={styles.backgroundTexture}></div>
			<div className={styles.container}>
				<h1 className={styles.titulo}>Halloween</h1>

				<AvisoEvento
					titulo='Outubro de 2027'
					texto='Uma noite de mistério, jogos de tabuleiro e muita diversão. A data e os ingressos chegam em breve!'
					link={{
						href: linkWhatsApp(
							'Olá! Quero saber quando abrirem os ingressos do Halloween da Espírito Lúdico.',
						),
						texto: 'Quero ser avisado',
					}}
				/>
			</div>
		</section>
	);
};

export default Hero;
