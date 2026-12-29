import Image from 'next/image';
import Link from 'next/link';
import type { GameNightEvent } from '../../helpers/gameNights';
import styles from './Agenda.module.css';

export default function EventoDestaque({ evento }: { evento: GameNightEvent }) {
	return (
		<article className={styles.destaque}>
			{evento.arte && (
				<div className={styles.destaqueArte}>
					<Image
						src={evento.arte}
						alt={`Arte do evento ${evento.title}`}
						fill
						sizes='(max-width: 768px) 100vw, 400px'
					/>
				</div>
			)}
			<div className={styles.destaqueTexto}>
				<p className={styles.etiqueta}>Próximo evento</p>
				<h3>{evento.title}</h3>
				<p>
					{evento.quando}
					{evento.local && (
						<>
							<br />
							{evento.local}
						</>
					)}
				</p>
				<Link href={evento.href} className={styles.botaoBranco}>
					Ver o evento
				</Link>
			</div>
		</article>
	);
}
