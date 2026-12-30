import { trackEvent } from '../../../eventos/(temas)/investigacao/lib/analytics';
import { AnalyticsCategory } from '../../../eventos/(temas)/investigacao/lib/analytics/categories';
import { AnalyticsEvent } from '../../../eventos/(temas)/investigacao/lib/analytics/events';
import styles from './Buttons.module.css';

const getButtonClasses = (variant?: string) => {
	const classes = [styles.button];

	if (variant === 'default') {
		classes.push(styles.default);
	}

	if (variant === 'investigation') {
		classes.push(styles.investigation, styles.investigationBg);
	}

	if (variant === 'halloween') {
		classes.push(styles.halloween, styles.halloweenBg);
	}

	return classes.join(' ');
};

interface ButtonProps {
	label?: string;
	variant?: 'default' | 'investigation' | 'halloween';
}

export const SymplaButton = ({
	label,
	variant = 'default',
}: ButtonProps) => {
	const handleSymplaClick = () => {
		trackEvent(AnalyticsEvent.CLICK_SYMPLA, AnalyticsCategory.COMPRA, label);
		window.open(
			'https://www.sympla.com.br/evento/espirito-ludico-gamenight-investigacao/3286120',
			'_blank',
		);
	};

	return (
		<button
			onClick={handleSymplaClick}
			className={getButtonClasses(variant)}
		>
			Comprar via Sympla
		</button>
	);
};

export const RejoyButton = ({
	url,
	variant = 'default',
}: Pick<ButtonProps, 'variant'> & { url: string }) => (
	<button
		onClick={() => window.open(url, '_blank', 'noopener')}
		className={getButtonClasses(variant)}
	>
		Comprar pela plataforma
	</button>
);

interface WhatsappButtonProps extends ButtonProps {
	ticketType?: string;
	eventName: string;
	/** Troca o texto do botão */
	texto?: string;
	/** Troca a mensagem que já vai escrita no WhatsApp */
	mensagem?: string;
}

export const WhatsappButton = ({
	ticketType,
	eventName,
	label,
	variant = 'default',
	texto = 'Comprar via PIX (sem taxa)',
	mensagem,
}: WhatsappButtonProps) => {
	const handleWhatsAppClick = () => {
		trackEvent(AnalyticsEvent.CLICK_WHATSAPP, AnalyticsCategory.COMPRA, label);
		const message = encodeURIComponent(
			mensagem ??
				`Olá! Gostaria de comprar ingressos ${ticketType ? `do tipo ${ticketType} ` : ''}para o Espírito Lúdico Game Night - ${eventName} pelo Pix.`,
		);
		window.open(`https://wa.me/5527995240773?text=${message}`, '_blank');
	};

	return (
		<button
			onClick={handleWhatsAppClick}
			className={`${styles.whatsappButton} ${getButtonClasses(variant)}`}
		>
			{texto}
		</button>
	);
};
