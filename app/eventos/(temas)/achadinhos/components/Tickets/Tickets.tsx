'use client';

import { RejoyButton, WhatsappButton } from '../../../../../components/ui';
import { buscarEvento } from '../../../../../helpers/gameNights';
import styles from './Tickets.module.css';

const Tickets = ({ encerrado }: { encerrado: boolean }) => {
	const ticketTypes = [
		{
			type: 'Dupla',
			dupla: true,
			price: 'R$ 40,00',
			description: <span>
				Por dupla (R$ 20,00 para cada um)
				<br/>
				<span style={{ fontSize: '0.875rem' }}>Um ingresso para um veterano e um para um amigo que nunca esteve em nossos eventos.</span>
			</span>,
			salesUntil: 'de 6 a 30 de janeiro',
			features: [
				{
					text: 'Exclusivo para quem já veio a um evento nosso e vai trazer alguém que nunca veio',
					hasAccess: true,
				},
				{
					text: 'Acesso a todos os achadinhos selecionados',
					hasAccess: true,
				},
				{
					text: 'Ganhe estrelinhas por cada jogo jogado',
					hasAccess: true,
				},
				{
					text: 'Troque estrelinhas por brindes',
					hasAccess: true,
				},
				{
					text: 'Acesso a todo o acervo de jogos',
					hasAccess: true,
				},
			],
			popular: true,
		},
		{
			type: '1º Lote',
			dupla: false,
			price: 'R$ 25,00',
			description: 'Por pessoa',
			salesUntil: 'de 9 a 16 de janeiro',
			features: [
				{
					text: 'Acesso a todos os achadinhos selecionados',
					hasAccess: true,
				},
				{
					text: 'Ganhe estrelinhas por cada jogo jogado',
					hasAccess: true,
				},
				{
					text: 'Troque estrelinhas por brindes',
					hasAccess: true,
				},
				{
					text: 'Acesso a todo o acervo de jogos',
					hasAccess: true,
				},
			],
			popular: false,
		},
		{
			type: '2º Lote',
			dupla: false,
			price: 'R$ 30,00',
			description: 'Por pessoa',
			salesUntil: 'de 17 a 30 de janeiro',
			features: [
				{
					text: 'Acesso a todos os achadinhos selecionados',
					hasAccess: true,
				},
				{
					text: 'Ganhe estrelinhas por cada jogo jogado',
					hasAccess: true,
				},
				{
					text: 'Troque estrelinhas por brindes',
					hasAccess: true,
				},
				{
					text: 'Acesso a todo o acervo de jogos',
					hasAccess: true,
				},
			],
			popular: false,
		},
	];

	const eventInfo = {
		date: '30 de janeiro de 2027',
		time: '18h30 às 21h30',
		location: "Pizzaria e Galetos Berg'z",
		address: 'Av. Amazonas, 250 - Itapemirim, Cariacica - ES',
		mapsUrl: 'https://maps.app.goo.gl/eaGMiVaRuVk47CzX8',
	};

	return (
		<section id='event-details' className={styles.tickets}>
			<div className={styles.backgroundTexture}></div>
			<div className={styles.container}>
				<div className={styles.header}>
					<h2 className={styles.title}>Informações do Evento</h2>
					<div className={styles.decorationLine}></div>
				</div>

				<div className={styles.eventDetails}>
					<div className={styles.detailCard}>
						<div className={styles.icon}>📅</div>
						<h3>Quando?</h3>
						<p>{eventInfo.date}</p>
						<p className={styles.infoDetail}>{eventInfo.time}</p>
					</div>

					<div className={styles.detailCard}>
						<div className={styles.icon}>📍</div>
						<h3>Onde?</h3>
						<p>{eventInfo.location}</p>
						<p>{eventInfo.address}</p>
						<a
							href={eventInfo.mapsUrl}
							target='_blank'
							rel='noopener noreferrer'
							className={styles.mapsLink}
						>
							Ver no Google Maps
						</a>
					</div>
				</div>

				{!encerrado && (
					<>
						<div id='tickets' className={styles.ticketsHeader}>
							<h2 className={styles.title}>Ingressos</h2>
							<div className={styles.decorationLine}></div>
						</div>

						<div className={styles.ticketsGrid}>
							{ticketTypes.map((ticket, index) => (
								<div key={index} className={styles.ticketCard}>
									{ticket.popular && (
										<div className={styles.popularBadge}>Melhor Escolha</div>
									)}

									<div
										className={`${styles.ticketCardInner} ${ticket.popular ? styles.popular : ''}`}
									>
										<div className={styles.ticketHeader}>
											<h3 className={styles.ticketType}>{ticket.type}</h3>
											<div className={styles.price}>
												<span className={styles.currency}>{ticket.price}</span>
												<p className={styles.comTaxa}>
													No Pix, sem taxa. Pela plataforma, há taxa.
												</p>
											</div>
											<p className={styles.ticketDescription}>
												{ticket.description}
											</p>
											<div className={styles.salesUntil}>
												Vendas: {ticket.salesUntil}
											</div>
										</div>

										<ul className={styles.featuresList}>
											{ticket.features.map((feature, featureIndex) => (
												<li key={featureIndex} className={styles.feature}>
													<span className={styles.checkmark}>
														{feature.hasAccess ? '✓' : '✗'}
													</span>
													{feature.text}
												</li>
											))}
										</ul>

										<div className={styles.ticketButtons}>
											{ticket.dupla ? (
												<WhatsappButton
													eventName='Achadinhos'
													texto='Pedir o link no WhatsApp'
													mensagem='Olá! Já fui a um evento da Espírito Lúdico e quero levar alguém que nunca foi. Pode me mandar o link do ingresso Dupla do Achadinhos?'
												/>
											) : (
												<>
													<RejoyButton
														url={buscarEvento('achadinhos').ingressos!}
													/>
													<WhatsappButton
														ticketType={ticket.type}
														eventName='Achadinhos'
													/>
												</>
											)}
										</div>
									</div>
								</div>
							))}
						</div>
					</>
				)}
			</div>
		</section>
	);
};

export default Tickets;
