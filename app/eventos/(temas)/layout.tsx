import EventoMoldura from '../../components/EventoMoldura/EventoMoldura';
import { proximosEventos } from '../../helpers/gameNights';

// Refaz a página de hora em hora, para o evento virar "já rolou" sozinho
export const revalidate = 3600;

export default function TemasLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<EventoMoldura proximos={proximosEventos()}>{children}</EventoMoldura>
	);
}
