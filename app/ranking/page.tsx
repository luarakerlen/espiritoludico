import type { Metadata } from 'next';
import Image from 'next/image';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import Tabela from './components/Tabela';
import { buscarRanking } from './lib/dados';
import {
	formatarPontos,
	LINK_ACERVO,
	linkWhatsApp,
	regras,
	TEMPORADA,
} from './lib/regras';
import styles from './ranking.module.css';

export const revalidate = 600;

export const metadata: Metadata = {
	title: `Circuito Espírito Lúdico ${TEMPORADA} - Ranking de pontos`,
	description:
		'Alugue jogos de tabuleiro, participe dos eventos, some pontos e dispute o topo do ranking da Espírito Lúdico.',
};

const perguntas = [
	{
		pergunta: 'Preciso me inscrever?',
		resposta:
			'Sim, é rapidinho! Mande uma mensagem no WhatsApp dizendo que quer participar e qual apelido devemos mostrar no ranking.',
	},
	{
		pergunta: 'Meu nome vai aparecer no site?',
		resposta:
			'Só aparece o apelido que você escolher, e só com a sua autorização. Você pode pedir para trocar ou sair quando quiser.',
	},
	{
		pergunta: 'Os pontos zeram?',
		resposta: `Cada mês é uma etapa: o ranking do mês recomeça todo dia 1º, com chance nova para todo mundo. O ranking geral soma tudo o que você fez em ${TEMPORADA}.`,
	},
	{
		pergunta: 'E se der empate?',
		resposta: 'Fica na frente quem alugou mais jogos no período.',
	},
];

export default async function RankingPage() {
	const dados = await buscarRanking();

	return (
		<div className={styles.pagina}>
			<Header />
			<main>
				{dados.exemplo && (
					<p className={styles.aviso}>
						Prévia com apelidos e pontos inventados. Eles não aparecem no site
						publicado.
					</p>
				)}

				<section className={styles.abertura}>
					<div className={styles.aberturaConteudo}>
						<div>
							<h1>Quem joga mais, sobe mais!</h1>
							<p>
								No Circuito Espírito Lúdico, você aluga jogos, vem aos eventos,
								traz a turma e soma pontos. Cada mês é uma etapa, com voucher
								para quem ficar no topo.
							</p>
							<div className={styles.botoes}>
								<a
									className={styles.botaoBranco}
									href={LINK_ACERVO}
									target='_blank'
									rel='noopener noreferrer'
								>
									Alugar e pontuar
								</a>
								<a className={styles.botaoContorno} href='#como-pontuar'>
									Como pontuar
								</a>
							</div>
						</div>
						<Image
							src='/logos/Pino_branco.png'
							alt=''
							width={260}
							height={260}
							className={styles.pino}
							priority
						/>
					</div>
				</section>

				<section id='ranking' className={styles.secao}>
					<h2>Ranking do Circuito {TEMPORADA}</h2>
					<Tabela dados={dados} />
				</section>

				<section id='como-pontuar' className={styles.secaoClara}>
					<div className={styles.secao}>
						<h2>Como pontuar</h2>
						<ul className={styles.regras}>
							{regras.map((r) => (
								<li key={r.acao}>
									<div className={styles.regraTopo}>
										<span className={styles.icone} aria-hidden='true'>
											{r.icone}
										</span>
										<p className={styles.valor}>
											<strong>+{formatarPontos(r.pontos)}</strong> {r.unidade}
										</p>
									</div>
									<h3>{r.titulo}</h3>
									<p>{r.descricao}</p>
									<a
										href={r.botao.href}
										target='_blank'
										rel='noopener noreferrer'
									>
										{r.botao.texto}
									</a>
								</li>
							))}
						</ul>
					</div>
				</section>

				<section className={styles.secao}>
					<h2>O que você ganha</h2>
					<div className={styles.premios}>
						<div className={styles.premioMes}>
							<h3>Todo mês: voucher</h3>
							<p>
								Quem fechar o mês em primeiro lugar vence a etapa e ganha um
								voucher para usar na Espírito Lúdico.
							</p>
							<a
								className={styles.botaoBranco}
								href={LINK_ACERVO}
								target='_blank'
								rel='noopener noreferrer'
							>
								Escolher meu próximo jogo
							</a>
						</div>
						<div className={styles.premioAno}>
							<h3>No fim do ano: surpresa</h3>
							<p>
								Estamos preparando um prêmio especial para fechar {TEMPORADA}.
								Fique de olho no grupo para saber primeiro.
							</p>
							<a
								className={styles.botaoBranco}
								href={linkWhatsApp(
									'Olá! Quero entrar no grupo da Espírito Lúdico e começar a pontuar.',
								)}
								target='_blank'
								rel='noopener noreferrer'
							>
								Entrar no grupo
							</a>
						</div>
					</div>
				</section>

				<section className={styles.secao}>
					<h2>Dúvidas rápidas</h2>
					<div className={styles.perguntas}>
						{perguntas.map((p) => (
							<details key={p.pergunta}>
								<summary>{p.pergunta}</summary>
								<p>{p.resposta}</p>
							</details>
						))}
					</div>
					<a
						className={styles.botaoRosa}
						href={linkWhatsApp(
							'Olá! Quero participar do Circuito Espírito Lúdico. Meu apelido no placar pode ser: ',
						)}
						target='_blank'
						rel='noopener noreferrer'
					>
						Quero participar
					</a>
				</section>
			</main>
			<Footer />

			<div className={styles.barraFixa}>
				<a
					className={styles.botaoRosa}
					href={LINK_ACERVO}
					target='_blank'
					rel='noopener noreferrer'
				>
					Alugar e pontuar
				</a>
			</div>
		</div>
	);
}
