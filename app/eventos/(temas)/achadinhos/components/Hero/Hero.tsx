'use client';

import { RejoyButton, WhatsappButton } from '../../../../../components/ui';
import { buscarEvento } from '../../../../../helpers/gameNights';
import Image from 'next/image';
import AvisoEvento from '../../../../../components/AvisoEvento/AvisoEvento';
import Countdown from '../Countdown/Countdown';
import styles from './Hero.module.css';

const Hero = ({ encerrado }: { encerrado: boolean }) => {
	return (
		<section className={styles.hero}>
			<div className={styles.backgroundTexture}></div>
			<div className={styles.container}>
				<div className={styles.leftColumn}>
					<div className={styles.artContainer}>
						<Image
							src='/paginas-eventos/achadinhos/arte-30-janeiro.jpg'
							alt='Espírito Lúdico Game Night - Achadinhos, 30 de janeiro'
							width={1600}
							height={838}
							className={styles.mainArt}
							priority
						/>
					</div>

					<div className={styles.tagline}>
						<p className={styles.taglineText}>
							Descubra jogos incríveis que você ainda não conhece!
						</p>
					</div>
				</div>

				<div className={styles.rightColumn}>
					{encerrado ? (
						<AvisoEvento
							titulo='Esse já rolou!'
							texto='Obrigada a todo mundo que veio descobrir jogos novos com a gente.'
							link={{ href: '/eventos', texto: 'Ver próximos eventos' }}
						/>
					) : (
						<>
							<div className={styles.buttonsContainer}>
								<RejoyButton url={buscarEvento('achadinhos').ingressos!} />
								<WhatsappButton eventName='Achadinhos' />
							</div>

							<Countdown targetDate='2027-01-30T18:30:00-03:00' />
						</>
					)}
				</div>
			</div>
		</section>
	);
};

export default Hero;
