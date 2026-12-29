import type { Metadata } from 'next';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import { linkWhatsApp } from '../ranking/lib/regras';
import styles from './privacidade.module.css';

export const metadata: Metadata = {
	title: 'Política de Privacidade - Espírito Lúdico',
	description:
		'Quais dados a Espírito Lúdico usa, para quê e como pedir mudanças.',
};

const EMAIL = 'espiritoludico@gmail.com';

const usos = [
	{
		quando: 'Você fala com a gente',
		dados: 'Nome, telefone e o que escrever na conversa',
		para: 'Responder e combinar o aluguel',
	},
	{
		quando: 'Você aluga um jogo',
		dados: 'Nome, telefone, e-mail, CPF, endereço e dados do pedido',
		para: 'Identificar quem aluga e cumprir o aluguel, a entrega e a devolução',
	},
	{
		quando: 'Você vai a um evento',
		dados: 'Nome e dados do ingresso',
		para: 'Organizar a entrada, o crachá e as competições',
	},
	{
		quando: 'Você participa do ranking',
		dados: 'Nome ou apelido, telefone, ações que valem ponto e datas',
		para: 'Somar os pontos e entregar os prêmios',
	},
];

export default function PrivacidadePage() {
	return (
		<div className={styles.pagina}>
			<Header />
			<main className={styles.conteudo}>
				<h1>Política de Privacidade</h1>
				<p className={styles.data}>
					Última atualização: 29 de dezembro de 2026
				</p>
				<p>
					A Espírito Lúdico aluga jogos de tabuleiro na Grande Vitória (ES) e
					organiza eventos para jogar. Aqui contamos quais dados usamos, para
					quê e como você pode pedir mudanças. Seguimos a Lei Geral de Proteção
					de Dados (Lei nº 13.709/2018).
				</p>

				<h2>Quais dados usamos e para quê</h2>
				<dl className={styles.usos}>
					{usos.map((uso) => (
						<div key={uso.quando}>
							<dt>{uso.quando}</dt>
							<dd>
								<strong>Dados:</strong> {uso.dados}
							</dd>
							<dd>
								<strong>Para quê:</strong> {uso.para}
							</dd>
						</div>
					))}
				</dl>
				<p>
					Usamos esses dados para cumprir o que combinamos com você, para
					cumprir obrigações da lei ou com a sua autorização.
				</p>

				<h2>O que aparece no ranking</h2>
				<p>
					O site mostra só o nome ou apelido que você escolheu, os seus pontos e
					de onde eles vieram. Seu nome só aparece se você autorizar. Telefone,
					e-mail, CPF e endereço nunca são publicados. Você pode trocar o
					apelido ou sair do ranking quando quiser.
				</p>

				<h2>Crianças e adolescentes</h2>
				<p>
					Para crianças e adolescentes, pedimos que a mãe, o pai ou o
					responsável fale com a gente e autorize a participação no ranking.
					Prefira um apelido que não identifique a criança.
				</p>

				<h2>Com quem os dados são compartilhados</h2>
				<p>
					Não vendemos os seus dados. Usamos serviços que tratam dados para nós
					ou por conta própria, cada um com a sua política:
				</p>
				<ul>
					<li>Rejoy, no catálogo, nos aluguéis e na venda de ingressos</li>
					<li>WhatsApp e Instagram, nas conversas</li>
					<li>Google, na planilha de pontos</li>
					<li>Vercel, na hospedagem do site</li>
				</ul>
				<p>
					Alguns desses serviços podem guardar dados fora do Brasil. Também
					podemos compartilhar dados quando a lei exigir.
				</p>

				<h2>Navegação no site</h2>
				<p>
					Este site não pede cadastro. Como em qualquer site, a hospedagem pode
					registrar dados técnicos, como o endereço de internet do aparelho e a
					página visitada. Se passarmos a usar ferramentas de medição de visitas
					ou de anúncios, vamos atualizar esta página e pedir a sua autorização
					quando for preciso.
				</p>

				<h2>Por quanto tempo guardamos</h2>
				<p>
					Guardamos os dados do ranking de 2027 até 31 de janeiro de 2028. As
					conversas ficam por até 2 anos após o último contato. Dados de aluguel
					e pagamento ficam pelo prazo que a lei exigir.
				</p>

				<h2>Seus direitos</h2>
				<p>
					Você pode pedir para saber quais dados temos, corrigir, apagar,
					receber uma cópia, saber com quem foram compartilhados ou retirar uma
					autorização. O pedido é gratuito. Se não ficar satisfeito com a
					resposta, você pode procurar a Autoridade Nacional de Proteção de
					Dados (ANPD).
				</p>

				<h2>Fale com a gente</h2>
				<p>
					Para qualquer pedido sobre os seus dados,{' '}
					<a
						href={linkWhatsApp('Olá! Tenho um pedido sobre os meus dados.')}
						target='_blank'
						rel='noopener noreferrer'
					>
						chame no WhatsApp
					</a>{' '}
					ou escreva para <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
				</p>
				<p>
					Responsável pelos dados: 53.401.241 LUARA KERLEN DOS SANTOS RANGEL,
					CNPJ 53.401.241/0001-09.
				</p>

				<h2>Mudanças nesta política</h2>
				<p>
					Se algo mudar, atualizamos esta página e a data da última atualização.
				</p>
			</main>
			<Footer />
		</div>
	);
}
