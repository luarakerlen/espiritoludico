'use client';

import { SymplaButton, WhatsappButton } from '../../../../../components/ui';
import Image from 'next/image';
import AvisoEvento from '../../../../../components/AvisoEvento/AvisoEvento';
import Countdown from '../Countdown/Countdown';
import styles from './Hero.module.css';
import { AnalyticsLabel } from '../../lib/analytics/labels';

const Hero = ({ encerrado }: { encerrado: boolean }) => {
	return (
		<section className={styles.hero}>
			<div className={styles.backgroundTexture}></div>
			<div className={styles.container}>
				<div className={styles.artContainer}>
					<Image
						src='/paginas-eventos/investicacao/arte-principal.png'
						alt='Espírito Lúdico Game Night - Investigação'
						width={800}
						height={600}
						className={styles.mainArt}
						priority
					/>
				</div>

				{encerrado ? (
					<AvisoEvento
						titulo='Caso encerrado!'
						texto='Esse evento já rolou, em 7 de fevereiro de 2026. O próximo pode ter você na mesa.'
						link={{ href: '/eventos', texto: 'Ver próximos eventos' }}
					/>
				) : (
					<>
						<div className={styles.buttonsContainer}>
							<SymplaButton
								label={AnalyticsLabel.BOTAO_SYMPLA_HERO}
								variant='investigation'
							/>
							<WhatsappButton
								label={AnalyticsLabel.BOTAO_WHATSAPP_HERO}
								eventName='Investigação'
								variant='investigation'
							/>
						</div>

						<Countdown />
					</>
				)}
			</div>
		</section>
	);
};

export default Hero;
