'use client';

import { useState } from 'react';
import type { DadosRanking } from '../lib/dados';
import { formatarPontos, LINK_ACERVO, regras } from '../lib/regras';
import styles from '../ranking.module.css';

const nomeDoMes = (mes: string) => {
	const [ano, numero] = mes.split('-').map(Number);
	return new Intl.DateTimeFormat('pt-BR', {
		month: 'long',
		timeZone: 'UTC',
	}).format(new Date(Date.UTC(ano, numero - 1, 15)));
};

const plural = (pontos: number) => (pontos < 2 ? 'ponto' : 'pontos');

const comInicialMaiuscula = (texto: string) =>
	texto.charAt(0).toUpperCase() + texto.slice(1);

export default function Tabela({ dados }: { dados: DadosRanking }) {
	const [visao, setVisao] = useState<'mes' | 'geral'>('mes');
	const [mes, setMes] = useState(dados.mesAtual);

	const lista = visao === 'mes' ? (dados.mensal[mes] ?? []) : dados.geral;

	return (
		<div className={styles.quadro}>
			<div className={styles.controles}>
				<div className={styles.abas} role='group' aria-label='Tipo de ranking'>
					<button
						type='button'
						aria-pressed={visao === 'mes'}
						onClick={() => setVisao('mes')}
					>
						Do mês
					</button>
					<button
						type='button'
						aria-pressed={visao === 'geral'}
						onClick={() => setVisao('geral')}
					>
						Geral do ano
					</button>
				</div>

				{visao === 'mes' && (
					<label className={styles.mes}>
						Mês
						<select value={mes} onChange={(e) => setMes(e.target.value)}>
							{dados.meses.map((m) => (
								<option key={m} value={m}>
									{comInicialMaiuscula(nomeDoMes(m))}
								</option>
							))}
						</select>
					</label>
				)}
			</div>

			{lista.length === 0 ? (
				<div className={styles.vazio}>
					{dados.situacao === 'erro' ? (
						<>
							<h3>O placar foi buscar os dados e já volta</h3>
							<p>Tente de novo daqui a pouco. Seus pontos estão guardados!</p>
						</>
					) : (
						<>
							<h3>O primeiro lugar está vago!</h3>
							<p>Alugue um jogo e seja a primeira pessoa a pontuar.</p>
						</>
					)}
					<a
						className={styles.botaoRosa}
						href={LINK_ACERVO}
						target='_blank'
						rel='noopener noreferrer'
					>
						Alugar e pontuar
					</a>
				</div>
			) : (
				<>
					<p className={styles.dica}>
						Toque em um nome para ver de onde vieram os pontos.
					</p>
					<ol className={styles.lista}>
						{lista.map((p) => (
							<li key={`${visao}-${mes}-${p.participante}`}>
								<details className={p.posicao === 1 ? styles.lider : undefined}>
									<summary>
										<span className={styles.posicao}>{p.posicao}º</span>
										<span className={styles.nome}>{p.participante}</span>
										<span className={styles.pontos}>
											<strong>{formatarPontos(p.pontos)}</strong> {plural(p.pontos)}
										</span>
									</summary>
									<ul className={styles.origens}>
										{p.origens.map((o) => {
											const regra = regras.find((r) => r.acao === o.acao)!;
											return (
												<li key={o.acao}>
													<span>
														{regra.icone} {regra.origem}: {o.quantidade}
													</span>
													<span>
														+{formatarPontos(o.pontos)} {plural(o.pontos)}
													</span>
												</li>
											);
										})}
									</ul>
								</details>
							</li>
						))}
					</ol>
					<div className={styles.subir}>
						<p>Quer subir no placar? Cada jogo alugado vale ponto.</p>
						<a
							className={styles.botaoRosa}
							href={LINK_ACERVO}
							target='_blank'
							rel='noopener noreferrer'
						>
							Alugar e pontuar
						</a>
					</div>
				</>
			)}
		</div>
	);
}
