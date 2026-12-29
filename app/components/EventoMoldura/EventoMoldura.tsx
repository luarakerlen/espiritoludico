'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { GameNightEvent } from '../../helpers/gameNights';
import styles from './EventoMoldura.module.css';

type EventoMolduraProps = {
	proximos: GameNightEvent[];
	children: React.ReactNode;
};

/** Faixa de volta e saída, iguais em todas as páginas temáticas. */
export default function EventoMoldura({
	proximos,
	children,
}: EventoMolduraProps) {
	const pathname = usePathname();
	const outro = proximos.find((evento) => evento.href !== pathname);

	return (
		<div className={styles.moldura}>
			<nav className={styles.faixa} aria-label='Espírito Lúdico'>
				<div className={styles.faixaConteudo}>
					<Link href='/eventos' className={styles.voltar}>
						<span aria-hidden='true'>‹</span> Todos os eventos
					</Link>
					<Link href='/' className={styles.conheca}>
						Conheça a Espírito Lúdico
					</Link>
				</div>
			</nav>

			{children}

			<aside className={styles.saida}>
				<div className={styles.saidaConteudo}>
					<div>
						<h2>Quer jogar mais?</h2>
						<p>
							{outro && (
								<>
									Vem aí:{' '}
									<Link href={outro.href} className={styles.outro}>
										{outro.title}
									</Link>
									, {outro.quandoCurto}.{' '}
								</>
							)}
							E dá para se divertir em casa também!
						</p>
					</div>
					<div className={styles.saidaBotoes}>
						<Link href='/eventos' className={styles.botaoCheio}>
							Todos os eventos
						</Link>
						<a
							href='https://espiritoludico.rejoy.com.br/search'
							target='_blank'
							rel='noopener noreferrer'
							className={styles.botaoContorno}
						>
							Alugar jogos
						</a>
					</div>
				</div>
			</aside>
		</div>
	);
}
