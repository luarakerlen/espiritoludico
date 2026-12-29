import { csvExemplo, MES_EXEMPLO } from './exemplo';
import { regras, TEMPORADA } from './regras';

export type Origem = { acao: string; quantidade: number; pontos: number };

export type Posicao = {
	posicao: number;
	participante: string;
	pontos: number;
	origens: Origem[];
};

export type Lancamento = {
	/** AAAA-MM */
	mes: string;
	participante: string;
	acao: string;
	quantidade: number;
};

export type DadosRanking = {
	situacao: 'ok' | 'erro';
	exemplo: boolean;
	mesAtual: string;
	/** Meses da temporada, do mais novo para o mais antigo. */
	meses: string[];
	mensal: Record<string, Posicao[]>;
	geral: Posicao[];
};

function lerLinha(linha: string): string[] {
	const campos: string[] = [];
	let campo = '';
	let entreAspas = false;

	for (let i = 0; i < linha.length; i++) {
		const c = linha[i];
		if (c === '"') {
			if (entreAspas && linha[i + 1] === '"') {
				campo += '"';
				i++;
			} else {
				entreAspas = !entreAspas;
			}
		} else if (c === ',' && !entreAspas) {
			campos.push(campo.trim());
			campo = '';
		} else {
			campo += c;
		}
	}
	campos.push(campo.trim());
	return campos;
}

/** Lê as colunas data, participante, acao e quantidade. Pula linhas inválidas. */
export function lerPlanilha(csv: string): Lancamento[] {
	const [cabecalho, ...linhas] = csv.replace(/^\uFEFF/, '').split(/\r?\n/);
	const colunas = lerLinha(cabecalho).map((c) => c.toLowerCase());
	const indice = (nome: string) => {
		const i = colunas.indexOf(nome);
		if (i === -1) throw new Error(`Falta a coluna "${nome}" na planilha`);
		return i;
	};
	const [iData, iPessoa, iAcao, iQtd] = [
		'data',
		'participante',
		'acao',
		'quantidade',
	].map(indice);

	const lancamentos: Lancamento[] = [];
	linhas.forEach((linha, n) => {
		if (!linha.replace(/[,\s]/g, '')) return;

		const campos = lerLinha(linha);
		const data = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(campos[iData] ?? '');
		const participante = campos[iPessoa] ?? '';
		const acao = (campos[iAcao] ?? '').toLowerCase();
		const quantidade = Number(campos[iQtd]);
		const mes = Number(data?.[2]);

		if (
			!data ||
			mes < 1 ||
			mes > 12 ||
			!participante ||
			!regras.some((r) => r.acao === acao) ||
			!Number.isInteger(quantidade) ||
			quantidade < 1
		) {
			console.warn(`Ranking: linha ${n + 2} da planilha foi ignorada`);
			return;
		}

		lancamentos.push({
			mes: `${data[3]}-${String(mes).padStart(2, '0')}`,
			participante,
			acao,
			quantidade,
		});
	});
	return lancamentos;
}

/** Soma os pontos. Empate: fica à frente quem alugou mais jogos. */
export function classificar(lancamentos: Lancamento[]): Posicao[] {
	const pessoas = new Map<string, Map<string, number>>();
	for (const { participante, acao, quantidade } of lancamentos) {
		const acoes = pessoas.get(participante) ?? new Map<string, number>();
		acoes.set(acao, (acoes.get(acao) ?? 0) + quantidade);
		pessoas.set(participante, acoes);
	}

	const lista = [...pessoas].map(([participante, acoes]) => {
		const origens = regras
			.filter((r) => acoes.has(r.acao))
			.map((r) => {
				const quantidade = acoes.get(r.acao)!;
				return { acao: r.acao, quantidade, pontos: quantidade * r.pontos };
			});
		return {
			participante,
			origens,
			pontos: origens.reduce((soma, o) => soma + o.pontos, 0),
			alugueis: acoes.get('aluguel') ?? 0,
		};
	});

	lista.sort(
		(a, b) =>
			b.pontos - a.pontos ||
			b.alugueis - a.alugueis ||
			a.participante.localeCompare(b.participante, 'pt-BR'),
	);

	let posicao = 0;
	return lista.map(({ alugueis, ...pessoa }, i) => {
		const anterior = lista[i - 1];
		const empatou =
			anterior?.pontos === pessoa.pontos && anterior.alugueis === alugueis;
		if (!empatou) posicao = i + 1;
		return { posicao, ...pessoa };
	});
}

function mesDeHoje(): string {
	const partes = new Intl.DateTimeFormat('en-US', {
		timeZone: 'America/Sao_Paulo',
		year: 'numeric',
		month: '2-digit',
	}).formatToParts(new Date());
	const parte = (tipo: string) => partes.find((p) => p.type === tipo)!.value;
	return `${parte('year')}-${parte('month')}`;
}

function montar(
	csv: string,
	mesHoje: string,
	situacao: DadosRanking['situacao'],
	exemplo = false,
): DadosRanking {
	const primeiro = `${TEMPORADA}-01`;
	const ultimo = `${TEMPORADA}-12`;
	const mesAtual =
		mesHoje < primeiro ? primeiro : mesHoje > ultimo ? ultimo : mesHoje;

	const lancamentos = csv
		? lerPlanilha(csv).filter((l) => l.mes >= primeiro && l.mes <= mesAtual)
		: [];

	const meses = Array.from(
		{ length: Number(mesAtual.slice(5)) },
		(_, i) => `${TEMPORADA}-${String(i + 1).padStart(2, '0')}`,
	).reverse();

	return {
		situacao,
		exemplo,
		mesAtual,
		meses,
		mensal: Object.fromEntries(
			meses.map((m) => [
				m,
				classificar(lancamentos.filter((l) => l.mes === m)),
			]),
		),
		geral: classificar(lancamentos),
	};
}

/**
 * Aba "Site" da planilha de pontos, publicada como CSV. Este endereço é
 * público: a aba só pode ter apelidos, nunca telefone, e-mail ou nome completo.
 */
const PLANILHA_CSV =
	'https://docs.google.com/spreadsheets/d/e/2PACX-1vRNwsb16yRWznvFFmwiz3WyE9i83A8fKDkTyTuPh7J8j2OUfBKwomyPz5sobM0LNQLll8YE61A7SU9B/pub?gid=687927716&single=true&output=csv';

/** Para ver a página com dados inventados: RANKING_EXEMPLO=1 npm run dev */
export async function buscarRanking(): Promise<DadosRanking> {
	if (
		process.env.NODE_ENV === 'development' &&
		process.env.RANKING_EXEMPLO === '1'
	) {
		return montar(csvExemplo, MES_EXEMPLO, 'ok', true);
	}

	try {
		const resposta = await fetch(process.env.RANKING_CSV_URL ?? PLANILHA_CSV, {
			next: { revalidate: 600 },
		});
		if (!resposta.ok) throw new Error(`Planilha respondeu ${resposta.status}`);
		return montar(await resposta.text(), mesDeHoje(), 'ok');
	} catch (erro) {
		console.error('Ranking: não foi possível ler a planilha', erro);
		return montar('', mesDeHoje(), 'erro');
	}
}
