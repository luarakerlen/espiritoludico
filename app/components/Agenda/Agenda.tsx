import Image from 'next/image';
import Link from 'next/link';
import { eventosAnteriores, proximosEventos } from '../../helpers/gameNights';
import EventoDestaque from './EventoDestaque';
import styles from './Agenda.module.css';

export default function Agenda() {
	const [proximo, ...depois] = proximosEventos();
	const anteriores = eventosAnteriores();

	return (
		<section className={styles.agenda}>
			<div className={styles.container}>
				<h1>Eventos</h1>
				<p className={styles.intro}>
					Noites de jogos de tabuleiro com competições, sorteios e gente nova na
					mesa. Venha com a turma ou venha fazer uma!
				</p>

				<h2 id='proximos'>Próximos eventos</h2>
				{proximo ? (
					<div className={styles.proximos}>
						<EventoDestaque evento={proximo} />
						{depois.length > 0 && (
							<div className={styles.depois}>
								{depois.map((evento) => (
									<Link
										key={evento.slug}
										href={evento.href}
										className={styles.cartaoFuturo}
									>
										<span className={styles.etiqueta}>{evento.quando}</span>
										<h3>{evento.title}</h3>
										<span>
											{evento.fim
												? evento.local
												: 'Data e ingressos em breve. Espie o tema!'}
										</span>
									</Link>
								))}
							</div>
						)}
					</div>
				) : (
					<p>
						Estamos preparando o próximo!{' '}
						<a
							href='https://www.instagram.com/espiritoludico'
							target='_blank'
							rel='noopener noreferrer'
							className={styles.link}
						>
							Acompanhe no Instagram
						</a>
					</p>
				)}

				{anteriores.length > 0 && (
					<>
						<h2 id='anteriores'>Já rolou</h2>
						<div className={styles.anteriores}>
							{anteriores.map((evento) => (
								<Link
									key={evento.slug}
									href={evento.href}
									className={styles.cartaoAnterior}
								>
									{evento.arte && (
										<Image
											src={evento.arte}
											alt=''
											width={400}
											height={210}
										/>
									)}
									<div>
										<h3>{evento.title}</h3>
										<p>{evento.quando}</p>
										<span className={styles.link}>Ver o tema</span>
									</div>
								</Link>
							))}
						</div>
					</>
				)}

				<p className={styles.contratar}>
					Quer um evento só seu?{' '}
					<a href='#contratar' className={styles.link}>
						Veja como contratar para aniversário, empresa ou escola
					</a>
				</p>
			</div>
		</section>
	);
}
