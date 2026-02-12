import {
	AbsoluteFill,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

const services = [
	{
		icon: '🏠',
		title: 'Rénovation Complète',
		description:
			"De la conception à la finition, un espace moderne et fonctionnel",
	},
	{
		icon: '🔑',
		title: 'Remise en État',
		description: 'Intervention rapide après location, prêt à louer ou vendre',
	},
	{
		icon: '🍳',
		title: 'Cuisine & Salle de Bain',
		description: 'Des espaces essentiels pratiques et esthétiques',
	},
	{
		icon: '🎨',
		title: 'Peinture & Rafraîchissement',
		description: 'Peinture, papier peint et revêtements de qualité',
	},
];

export const ServicesScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const enterOpacity = interpolate(frame, [0, 25], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const titleScale = spring({
		fps,
		frame,
		config: {damping: 200},
	});

	const exitOpacity = interpolate(frame, [135, 160], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill
			style={{
				justifyContent: 'center',
				alignItems: 'center',
				background:
					'radial-gradient(ellipse at center, #1a1610 0%, #0C0C0C 70%)',
				opacity: enterOpacity * exitOpacity,
			}}
		>
			{/* Section title */}
			<div
				style={{
					position: 'absolute',
					top: 120,
					textAlign: 'center',
					width: '100%',
				}}
			>
				<div
					style={{
						fontSize: 18,
						letterSpacing: 6,
						color: '#C9A96E',
						fontFamily: 'Georgia, serif',
						textTransform: 'uppercase',
						marginBottom: 15,
						opacity: titleScale,
					}}
				>
					Nos Expertises
				</div>
				<div
					style={{
						fontSize: 48,
						fontWeight: 300,
						color: '#FFFFFF',
						fontFamily: 'Georgia, serif',
						transform: `scale(${titleScale})`,
					}}
				>
					Des services sur mesure
				</div>
				<div
					style={{
						width: 80 * titleScale,
						height: 1,
						backgroundColor: '#C9A96E',
						margin: '20px auto',
					}}
				/>
			</div>

			{/* Services grid */}
			<div
				style={{
					display: 'flex',
					gap: 30,
					marginTop: 120,
					padding: '0 100px',
				}}
			>
				{services.map((service, i) => {
					const delay = 20 + i * 12;
					const cardSpring = spring({
						fps,
						frame: frame - delay,
						config: {damping: 200},
					});

					const cardOpacity = interpolate(
						frame,
						[delay, delay + 20],
						[0, 1],
						{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
					);

					return (
						<div
							key={service.title}
							style={{
								flex: 1,
								opacity: cardOpacity,
								transform: `translateY(${(1 - cardSpring) * 40}px)`,
								backgroundColor: 'rgba(201, 169, 110, 0.06)',
								border: '1px solid rgba(201, 169, 110, 0.15)',
								borderRadius: 8,
								padding: '45px 30px',
								textAlign: 'center',
							}}
						>
							<div style={{fontSize: 48, marginBottom: 20}}>
								{service.icon}
							</div>
							<div
								style={{
									fontSize: 22,
									color: '#FFFFFF',
									fontFamily: 'Georgia, serif',
									marginBottom: 15,
									fontWeight: 400,
								}}
							>
								{service.title}
							</div>
							<div
								style={{
									fontSize: 16,
									color: '#8A7D6B',
									fontFamily: 'Georgia, serif',
									lineHeight: 1.6,
								}}
							>
								{service.description}
							</div>
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
