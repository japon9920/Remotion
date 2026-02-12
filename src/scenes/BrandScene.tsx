import {
	AbsoluteFill,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

export const BrandScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const enterOpacity = interpolate(frame, [0, 30], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const titleY = spring({
		fps,
		frame: frame - 10,
		config: {damping: 200},
	});

	const taglineOpacity = interpolate(frame, [35, 55], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const taglineY = interpolate(frame, [35, 55], [20, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const sinceOpacity = interpolate(frame, [60, 80], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const lineScale = interpolate(frame, [25, 55], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const exitOpacity = interpolate(frame, [110, 130], [1, 0], {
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
			{/* Decorative diamond */}
			<div
				style={{
					position: 'absolute',
					top: '28%',
					width: 12,
					height: 12,
					border: '1px solid #C9A96E',
					transform: 'rotate(45deg)',
					opacity: sinceOpacity,
				}}
			/>

			<div style={{textAlign: 'center', maxWidth: 1200}}>
				{/* Expert en rénovation */}
				<div
					style={{
						fontSize: 22,
						letterSpacing: 8,
						color: '#C9A96E',
						fontFamily: 'Georgia, serif',
						textTransform: 'uppercase',
						marginBottom: 30,
						opacity: taglineOpacity,
						transform: `translateY(${taglineY}px)`,
					}}
				>
					Expert en rénovation d&apos;intérieur
				</div>

				{/* Main headline */}
				<div
					style={{
						fontSize: 58,
						fontWeight: 300,
						color: '#FFFFFF',
						fontFamily: 'Georgia, serif',
						lineHeight: 1.3,
						transform: `translateY(${(1 - titleY) * 30}px)`,
						opacity: titleY,
					}}
				>
					Rénovez en toute sérénité
				</div>

				{/* Gold line separator */}
				<div
					style={{
						width: 120 * lineScale,
						height: 1,
						backgroundColor: '#C9A96E',
						margin: '35px auto',
					}}
				/>

				{/* Description */}
				<div
					style={{
						fontSize: 24,
						color: '#9B9083',
						fontFamily: 'Georgia, serif',
						lineHeight: 1.7,
						maxWidth: 800,
						margin: '0 auto',
						opacity: taglineOpacity,
						transform: `translateY(${taglineY}px)`,
					}}
				>
					Des services de qualité pour particuliers et agences immobilières,
					avec un engagement fort pour des solutions personnalisées
				</div>

				{/* Since 2022 */}
				<div
					style={{
						marginTop: 50,
						opacity: sinceOpacity,
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center',
						gap: 20,
					}}
				>
					<div
						style={{
							width: 40,
							height: 1,
							backgroundColor: '#C9A96E',
						}}
					/>
					<div
						style={{
							fontSize: 16,
							letterSpacing: 5,
							color: '#C9A96E',
							fontFamily: 'Georgia, serif',
							textTransform: 'uppercase',
						}}
					>
						Paris & Petite Couronne — Depuis 2022
					</div>
					<div
						style={{
							width: 40,
							height: 1,
							backgroundColor: '#C9A96E',
						}}
					/>
				</div>
			</div>
		</AbsoluteFill>
	);
};
