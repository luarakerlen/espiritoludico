import { phoneNumber } from '../../helpers/consts';

/** Primeiro e único ano desta temporada de pontos. */
export const TEMPORADA = 2027;

export const LINK_ACERVO = 'https://espiritoludico.rejoy.com.br/search';

export const linkWhatsApp = (mensagem: string) =>
	`https://wa.me/${phoneNumber}?text=${encodeURIComponent(mensagem)}`;

/** Abre o WhatsApp para a pessoa escolher com quem compartilhar. */
const linkConvite = (mensagem: string) =>
	`https://wa.me/?text=${encodeURIComponent(mensagem)}`;

/** 0.5 vira "0,5". */
export const formatarPontos = (pontos: number) =>
	pontos.toLocaleString('pt-BR');

export type Regra = {
	/** Código usado na coluna "acao" da planilha. */
	acao: string;
	icone: string;
	titulo: string;
	/** Como a origem dos pontos aparece no ranking. */
	origem: string;
	pontos: number;
	unidade: string;
	descricao: string;
	botao: { texto: string; href: string };
};

/**
 * Para mudar quanto vale cada ação, altere apenas o número em "pontos".
 * Definidos pela Espírito Lúdico: aluguel, lancamento e indicacao (igual ao
 * aluguel). As ações do grupo devem valer menos que um aluguel.
 * Os demais valores são sugestões e ainda precisam ser aprovados.
 */
export const regras: Regra[] = [
	{
		acao: 'aluguel',
		icone: '🎲',
		titulo: 'Alugue um jogo',
		origem: 'Jogos alugados',
		pontos: 1,
		unidade: 'por jogo',
		descricao: 'Levou, jogou, pontuou! Cada jogo do pedido conta.',
		botao: { texto: 'Alugar agora', href: LINK_ACERVO },
	},
	{
		acao: 'lancamento',
		icone: '🚀',
		titulo: 'Alugue um lançamento',
		origem: 'Bônus de lançamento',
		pontos: 1,
		unidade: 'extra por jogo',
		descricao:
			'O jogo acabou de chegar ao catálogo? Ele vale o ponto do aluguel e mais este bônus.',
		botao: { texto: 'Procurar novidades', href: LINK_ACERVO },
	},
	{
		acao: 'indicacao',
		icone: '🤝',
		titulo: 'Indique um cliente',
		origem: 'Clientes indicados',
		pontos: 1,
		unidade: 'por pessoa',
		descricao:
			'Os pontos entram quando a pessoa indicada fizer o primeiro aluguel.',
		botao: {
			texto: 'Indicar para alguém',
			href: linkConvite(
				`Oi! Conhece a Espírito Lúdico? Eles alugam jogos de tabuleiro na Grande Vitória. Escolha o seu: ${LINK_ACERVO} (e conta que fui eu que indiquei! 🎲)`,
			),
		},
	},
	{
		acao: 'evento',
		icone: '🎉',
		titulo: 'Venha a um evento',
		origem: 'Eventos',
		pontos: 2,
		unidade: 'por evento',
		descricao: 'Apareceu na noite de jogos, já saiu na frente.',
		botao: {
			texto: 'Quero ir ao próximo',
			href: linkWhatsApp(
				'Olá! Quero saber quando é o próximo evento da Espírito Lúdico.',
			),
		},
	},
	{
		acao: 'convidado_evento',
		icone: '👯',
		titulo: 'Leve gente nova ao evento',
		origem: 'Convidados em eventos',
		pontos: 2,
		unidade: 'por pessoa',
		descricao:
			'Vale para quem nunca foi a um evento nosso e comprou ingresso.',
		botao: {
			texto: 'Chamar alguém',
			href: linkConvite(
				'Bora para a próxima noite de jogos da Espírito Lúdico comigo? 🎲 https://www.instagram.com/espiritoludico/',
			),
		},
	},
	{
		acao: 'campeonato',
		icone: '🏆',
		titulo: 'Ganhe um campeonato',
		origem: 'Campeonatos vencidos',
		pontos: 1,
		unidade: 'por vitória',
		descricao: 'Foi campeão ou campeã no evento? A glória também vira ponto.',
		botao: { texto: 'Alugar para treinar', href: LINK_ACERVO },
	},
	{
		acao: 'grupo',
		icone: '💬',
		titulo: 'Entre no grupo',
		origem: 'Entrada no grupo',
		pontos: 0.5,
		unidade: 'uma única vez',
		descricao: 'Novidades, dicas e votações no nosso grupo de WhatsApp.',
		botao: {
			texto: 'Entrar no grupo',
			href: linkWhatsApp(
				'Olá! Quero entrar no grupo da Espírito Lúdico e começar a pontuar.',
			),
		},
	},
	{
		acao: 'convidado_grupo',
		icone: '📣',
		titulo: 'Convide para o grupo',
		origem: 'Convidados no grupo',
		pontos: 0.5,
		unidade: 'por pessoa',
		descricao: 'Vale quando a pessoa entra e conta quem convidou.',
		botao: {
			texto: 'Convidar alguém',
			href: linkConvite(
				`Entra no grupo da Espírito Lúdico, de aluguel de jogos de tabuleiro! É só pedir por aqui: https://wa.me/${phoneNumber} (e conta que fui eu que convidei! 🎲)`,
			),
		},
	},
];
