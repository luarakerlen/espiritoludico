'use client';

import Image from 'next/image';
import styles from './Games.module.css';

interface Game {
	name: string;
	description: string;
	players: string;
	duration: string;
	image: string;
	ludopediaUrl: string;
}

const games: Game[] = [
	{
		name: `Os Desejos do Sultão`,
		description:
			'Os Desejos do Sultão é um jogo fácil, divertido e estratégico, onde os jogadores são encarregados de realizar os Desejos do Sultão, baixando cartas no tabuleiro ou aplicando os seus efeitos.',
		players: '1-4 jogadores',
		duration: '60 minutos',
		image: '/jogos/os-desejos-do-sultao2.png',
		ludopediaUrl: 'https://ludopedia.com.br/jogo/os-desejos-do-sultao',
	},
	{
		name: 'Lhama',
		description:
			'Você consegue derrotar a LHAMA? Tente se livrar de todas as suas cartas para não receber nenhuma ficha. Um jogo para toda família e todas as idades. Não importa se você é iniciante ou veterano nos jogos, LHAMA é rápido, divertido e viciante!',
		players: '2-6 jogadores',
		duration: '20 minutos',
		image: '/jogos/lhama2.png',
		ludopediaUrl: 'https://ludopedia.com.br/jogo/-l-l-a-m-a',
	},
	{
		name: 'Alieninjas',
		description: 'Alieninjas traz 5 jogos únicos em uma única caixa, nos quais serão testados sua agilidade, memória e raciocínio, promovendo o vencedor ao cargo de comandante da instituição. Com a expansão que vem na nossa caixa, dá para jogar em até 7 pessoas!',
		players: '2-7 jogadores',
		duration: '30 minutos',
		image: '/jogos/alieninjas2.jpg',
		ludopediaUrl: 'https://ludopedia.com.br/jogo/alieninjas',
	},
	{
		name: 'ColorFox',
		description:
			'Conecte cartas pelas cores e ganhe palitos de fósforo coloridos. Quanto mais cores diferentes você juntar, mais pontos faz, mas fique de olho: os adversários podem trocar palitos com você! Rápido e fácil de aprender.',
		players: '2-4 jogadores',
		duration: '15 minutos',
		image: '/jogos/colorfox.jpg',
		ludopediaUrl: 'https://ludopedia.com.br/jogo/colorfox',
	},
	{
		name: 'Dingo!',
		description:
			'Um bingo turbinado! Vire o dado pelo tabuleiro para riscar números e cores da sua cartela e feche 5 casas em linha ou da mesma cor. Quem completar três Dingos primeiro leva a melhor.',
		players: '2-4 jogadores',
		duration: '30 minutos',
		image: '/jogos/dingo.jpg',
		ludopediaUrl: 'https://ludopedia.com.br/jogo/drebo',
	},
	{
		name: 'Quorum',
		description:
			'Você é um senador romano em busca de poder. A cada rodada, escolha e jogue uma carta para espalhar sua influência pelas províncias de Roma. No final, vence quem somar mais pontos. Para quem gosta de pensar um pouco mais.',
		players: '2-4 jogadores',
		duration: '45 minutos',
		image: '/jogos/quorum.jpg',
		ludopediaUrl: 'https://ludopedia.com.br/jogo/quorum',
	},
	{
		name: 'Village Green',
		description:
			'É primavera e a sua vila quer ganhar o concurso de jardim mais bonito! Combine flores, árvores, estátuas e lagos nas suas cartas para cumprir os objetivos dos prêmios e deixar as vilas vizinhas verdes de inveja.',
		players: '1-5 jogadores',
		duration: '30 minutos',
		image: '/jogos/village-green.jpg',
		ludopediaUrl: 'https://ludopedia.com.br/jogo/village-green',
	},
];

const Games = () => {
	return (
		<section id='games' className={styles.games}>
			<div className={styles.container}>
				<div className={styles.header}>
					<h2 className={styles.title}>Achadinhos do Evento</h2>
					<div className={styles.decorationLine}></div>
					<p className={styles.subtitle}>
						Estes jogos rendem estrelinhas. E você também pode jogar todo o
						nosso acervo!
					</p>
				</div>

				<div className={styles.gamesGrid}>
					{games.map((game, index) => (
						<div key={index} className={styles.gameCard}>
							<div className={styles.gameImage}>
								<Image
									src={game.image}
									alt={game.name}
									width={400}
									height={300}
									className={styles.gameArt}
								/>
							</div>
							<div className={styles.gameContent}>
								<h3 className={styles.gameName}>{game.name}</h3>
								<p className={styles.gameDescription}>{game.description}</p>

								<div className={styles.gameInfo}>
									<div className={styles.infoItem}>
										<span className={styles.infoIcon}>👥</span>
										<span className={styles.infoText}>{game.players}</span>
									</div>
									<div className={styles.infoItem}>
										<span className={styles.infoIcon}>⏱️</span>
										<span className={styles.infoText}>{game.duration}</span>
									</div>
								</div>

								<a
									href={game.ludopediaUrl}
									target='_blank'
									rel='noopener noreferrer'
									className={styles.ludopediaLink}
								>
									Saiba mais na Ludopédia →
								</a>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default Games;
