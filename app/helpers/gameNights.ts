/*
 * Lista única dos eventos: alimenta a página /eventos, o destaque da página
 * inicial e a saída das páginas temáticas. O evento passa sozinho de
 * "próximos" para "já rolou" depois do horário em `fim`.
 */
export type GameNightEvent = {
	slug: string;
	title: string;
	href: string;
	/** Data como deve ser lida. Ex.: "Sábado, 30 de janeiro de 2027, 18h30" */
	quando: string;
	/** Só o mês ou a data curta, usado em frases. Ex.: "em outubro" */
	quandoCurto: string;
	/** Fim do evento. Sem data marcada, deixe de fora: ele fica como "em breve". */
	fim?: string;
	local?: string;
	arte?: string;
	/** Página de venda dos ingressos */
	ingressos?: string;
};

const LOCAL_BERGZ = "Pizzaria e Galetos Berg'z, Itapemirim, Cariacica";

// Em ordem de data
export const gameNights: GameNightEvent[] = [
	{
		slug: 'investigacao',
		title: 'Investigação',
		href: '/eventos/investigacao',
		quando: '7 de fevereiro de 2026',
		quandoCurto: 'em 7 de fevereiro',
		fim: '2026-02-07T22:00:00-03:00',
		local: LOCAL_BERGZ,
		arte: '/paginas-eventos/investicacao/arte-principal.png',
	},
	{
		slug: 'achadinhos',
		title: 'Achadinhos da Espírito Lúdico',
		href: '/eventos/achadinhos',
		quando: 'Sábado, 30 de janeiro de 2027, 18h30',
		quandoCurto: 'em 30 de janeiro',
		fim: '2027-01-30T21:30:00-03:00',
		local: LOCAL_BERGZ,
		// Recorte quadrado para os cartões; a arte completa fica na página do evento
		arte: '/paginas-eventos/achadinhos/arte-titulo.jpg',
		ingressos:
			'https://espiritoludico.rejoy.com.br/events/achadinhos-da-espirito-ludico',
	},
	{
		slug: 'halloween',
		title: 'Halloween',
		href: '/eventos/halloween',
		quando: 'Outubro de 2027',
		quandoCurto: 'em outubro',
	},
];

export function jaAconteceu(evento: GameNightEvent, agora = new Date()) {
	return evento.fim ? new Date(evento.fim) < agora : false;
}

export const buscarEvento = (slug: string) =>
	gameNights.find((evento) => evento.slug === slug)!;

export const proximosEventos = () =>
	gameNights.filter((evento) => !jaAconteceu(evento));

export const eventosAnteriores = () =>
	gameNights.filter((evento) => jaAconteceu(evento)).reverse();
