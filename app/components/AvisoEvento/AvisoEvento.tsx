import styles from './AvisoEvento.module.css';

type AvisoEventoProps = {
	titulo: string;
	texto: string;
	link: { href: string; texto: string };
};

/** Aparece no lugar da compra quando o evento já passou ou ainda não abriu. */
export default function AvisoEvento({ titulo, texto, link }: AvisoEventoProps) {
	const externo = link.href.startsWith('http');

	return (
		<div className={styles.aviso}>
			<p className={styles.titulo}>{titulo}</p>
			<p>{texto}</p>
			<a
				href={link.href}
				className={styles.botao}
				{...(externo && { target: '_blank', rel: 'noopener noreferrer' })}
			>
				{link.texto}
			</a>
		</div>
	);
}
