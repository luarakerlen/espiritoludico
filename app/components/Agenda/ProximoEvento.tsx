import Link from 'next/link';
import { proximosEventos } from '../../helpers/gameNights';
import EventoDestaque from './EventoDestaque';
import styles from './Agenda.module.css';

/** Chamada do próximo evento na página inicial. Some se não houver nenhum. */
export default function ProximoEvento() {
	const [proximo] = proximosEventos();
	if (!proximo) return null;

	return (
		<section className={styles.chamada} aria-label='Próximo evento'>
			<div className={styles.container}>
				<EventoDestaque evento={proximo} />
				<Link href='/eventos' className={styles.link}>
					Ver todos os eventos
				</Link>
			</div>
		</section>
	);
}
