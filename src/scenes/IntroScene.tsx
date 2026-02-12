import {
	AbsoluteFill,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

export const IntroScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	// Elegant gold line expanding from center
	const lineWidth = interpolate(frame, [10, 50], [0, 600], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	// Logo text reveal
	const logoScale = spring({
		fps,
		frame: frame - 20,
		config: {damping: 100, mass: 0.8},
	});

	const logoOpacity = interpolate(frame, [20, 45], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	// Subtitle slide up
	const subtitleOpacity = interpolate(frame, [55, 75], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const subtitleY = interpolate(frame, [55, 75], [25, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	// Exit fade
	const exitOpacity = interpolate(frame, [100, 120], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	// Ambient particles using deterministic positions
	const particles = Array.from({length: 12}, (_, i) => {
		const x = (i * 173 + 50) % 1920;
		const baseY = (i * 271 + 100) % 1080;
		const speed = 0.3 + (i % 5) * 0.15;
		const y = baseY - frame * speed;
		const particleOpacity = interpolate(
			frame,
			[i * 3, i * 3 + 30, 100, 120],
			[0, 0.4, 0.4, 0],
			{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
		);
		return {x, y, opacity: particleOpacity, size: 2 + (i % 3)};
	});

	return (
		<AbsoluteFill
			style={{
				justifyContent: 'center',
				alignItems: 'center',
				background:
					'radial-gradient(ellipse at center, #1a1610 0%, #0C0C0C 70%)',
				opacity: exitOpacity,
			}}
		>
			{/* Floating gold particles */}
			{particles.map((p, i) => (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: p.x,
						top: p.y,
						width: p.size,
						height: p.size,
						borderRadius: '50%',
						backgroundColor: '#C9A96E',
						opacity: p.opacity,
					}}
				/>
			))}

			{/* Top decorative line */}
			<div
				style={{
					position: 'absolute',
					top: '38%',
					width: lineWidth,
					height: 1,
					background:
						'linear-gradient(90deg, transparent, #C9A96E, transparent)',
				}}
			/>

			{/* Main Logo */}
			<div
				style={{
					transform: `scale(${logoScale})`,
					opacity: logoOpacity,
					textAlign: 'center',
				}}
			>
				<div
					style={{
						fontSize: 28,
						letterSpacing: 12,
						color: '#C9A96E',
						fontFamily: 'Georgia, serif',
						textTransform: 'uppercase',
						marginBottom: 12,
					}}
				>
					L&apos;Atelier
				</div>
				<div
					style={{
						fontSize: 96,
						fontWeight: 300,
						color: '#FFFFFF',
						fontFamily: 'Georgia, serif',
						letterSpacing: 8,
					}}
				>
					BERNARD
				</div>
			</div>

			{/* Bottom decorative line */}
			<div
				style={{
					position: 'absolute',
					top: '62%',
					width: lineWidth,
					height: 1,
					background:
						'linear-gradient(90deg, transparent, #C9A96E, transparent)',
				}}
			/>

			{/* Subtitle */}
			<div
				style={{
					position: 'absolute',
					top: '68%',
					opacity: subtitleOpacity,
					transform: `translateY(${subtitleY}px)`,
					fontSize: 20,
					letterSpacing: 6,
					color: '#8A7D6B',
					fontFamily: 'Georgia, serif',
					textTransform: 'uppercase',
				}}
			>
				Rénovation d&apos;intérieur
			</div>
		</AbsoluteFill>
	);
};
