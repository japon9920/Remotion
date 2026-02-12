import {
	AbsoluteFill,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

export const ContactScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const enterOpacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const exitOpacity = interpolate(frame, [70, 90], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const titleSpring = spring({
		fps,
		frame,
		config: {damping: 200},
	});

	const ctaSpring = spring({
		fps,
		frame: frame - 25,
		config: {damping: 120, mass: 0.8},
	});

	const ctaGlow = interpolate(frame, [40, 55, 65, 80], [0, 0.4, 0.4, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const websiteOpacity = interpolate(frame, [35, 50], [0, 1], {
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
			<div style={{textAlign: 'center'}}>
				{/* CTA title */}
				<div
					style={{
						fontSize: 18,
						letterSpacing: 6,
						color: '#C9A96E',
						fontFamily: 'Georgia, serif',
						textTransform: 'uppercase',
						marginBottom: 25,
						opacity: titleSpring,
					}}
				>
					Votre projet commence ici
				</div>

				<div
					style={{
						fontSize: 54,
						fontWeight: 300,
						color: '#FFFFFF',
						fontFamily: 'Georgia, serif',
						transform: `translateY(${(1 - titleSpring) * 25}px)`,
						marginBottom: 50,
					}}
				>
					Demandez votre devis gratuit
				</div>

				{/* CTA Button */}
				<div
					style={{
						display: 'inline-block',
						transform: `scale(${ctaSpring})`,
						padding: '22px 70px',
						border: '1px solid #C9A96E',
						borderRadius: 4,
						fontSize: 18,
						letterSpacing: 4,
						color: '#C9A96E',
						fontFamily: 'Georgia, serif',
						textTransform: 'uppercase',
						boxShadow: `0 0 ${30 * ctaGlow}px rgba(201, 169, 110, ${ctaGlow})`,
					}}
				>
					Contactez-nous
				</div>

				{/* Website */}
				<div
					style={{
						marginTop: 50,
						opacity: websiteOpacity,
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center',
						gap: 20,
					}}
				>
					<div
						style={{width: 40, height: 1, backgroundColor: '#C9A96E'}}
					/>
					<div
						style={{
							fontSize: 20,
							color: '#D4C5B0',
							fontFamily: 'Georgia, serif',
							letterSpacing: 3,
						}}
					>
						latelierbernard.fr
					</div>
					<div
						style={{width: 40, height: 1, backgroundColor: '#C9A96E'}}
					/>
				</div>

				{/* Address */}
				<div
					style={{
						marginTop: 20,
						opacity: websiteOpacity,
						fontSize: 16,
						color: '#6B6155',
						fontFamily: 'Georgia, serif',
						letterSpacing: 2,
					}}
				>
					229 Rue Saint-Honoré — 75001 Paris
				</div>
			</div>
		</AbsoluteFill>
	);
};
