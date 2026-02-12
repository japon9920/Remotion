import {
	AbsoluteFill,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

const highlights = [
	{number: '229', label: 'Rue Saint-Honoré, Paris 1er'},
	{number: '100%', label: 'Sur mesure'},
	{number: 'Devis', label: 'Gratuit & sans engagement'},
];

export const ServiceDetailScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const enterOpacity = interpolate(frame, [0, 25], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const exitOpacity = interpolate(frame, [115, 140], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const titleSpring = spring({
		fps,
		frame,
		config: {damping: 200},
	});

	return (
		<AbsoluteFill
			style={{
				justifyContent: 'center',
				alignItems: 'center',
				background:
					'radial-gradient(ellipse at 30% 50%, #1a1610 0%, #0C0C0C 70%)',
				opacity: enterOpacity * exitOpacity,
			}}
		>
			{/* Left section */}
			<div
				style={{
					position: 'absolute',
					left: 120,
					top: 0,
					bottom: 0,
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'center',
					width: 800,
				}}
			>
				<div
					style={{
						fontSize: 16,
						letterSpacing: 6,
						color: '#C9A96E',
						fontFamily: 'Georgia, serif',
						textTransform: 'uppercase',
						marginBottom: 20,
						opacity: titleSpring,
					}}
				>
					Pourquoi nous choisir
				</div>

				<div
					style={{
						fontSize: 44,
						fontWeight: 300,
						color: '#FFFFFF',
						fontFamily: 'Georgia, serif',
						lineHeight: 1.4,
						transform: `translateY(${(1 - titleSpring) * 25}px)`,
					}}
				>
					Un accompagnement
					<br />
					<span style={{color: '#C9A96E'}}>personnalisé</span> à chaque
					étape
				</div>

				<div
					style={{
						width: 80,
						height: 1,
						backgroundColor: '#C9A96E',
						margin: '30px 0',
						opacity: titleSpring,
					}}
				/>

				<div
					style={{
						fontSize: 20,
						color: '#8A7D6B',
						fontFamily: 'Georgia, serif',
						lineHeight: 1.8,
						opacity: interpolate(frame, [20, 45], [0, 1], {
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
						}),
					}}
				>
					Particuliers et agences immobilières nous font confiance pour
					transformer leurs espaces avec soin et expertise.
				</div>
			</div>

			{/* Right section - Key numbers */}
			<div
				style={{
					position: 'absolute',
					right: 120,
					display: 'flex',
					flexDirection: 'column',
					gap: 40,
				}}
			>
				{highlights.map((item, i) => {
					const delay = 25 + i * 15;
					const itemSpring = spring({
						fps,
						frame: frame - delay,
						config: {damping: 200},
					});

					return (
						<div
							key={item.label}
							style={{
								opacity: itemSpring,
								transform: `translateX(${(1 - itemSpring) * 40}px)`,
								backgroundColor: 'rgba(201, 169, 110, 0.06)',
								border: '1px solid rgba(201, 169, 110, 0.15)',
								borderRadius: 8,
								padding: '30px 50px',
								textAlign: 'center',
								minWidth: 350,
							}}
						>
							<div
								style={{
									fontSize: 40,
									color: '#C9A96E',
									fontFamily: 'Georgia, serif',
									fontWeight: 300,
									marginBottom: 8,
								}}
							>
								{item.number}
							</div>
							<div
								style={{
									fontSize: 16,
									color: '#9B9083',
									fontFamily: 'Georgia, serif',
									letterSpacing: 2,
								}}
							>
								{item.label}
							</div>
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
