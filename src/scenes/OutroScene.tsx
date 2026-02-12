import {
	AbsoluteFill,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

export const OutroScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const enterOpacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const logoScale = spring({
		fps,
		frame: frame - 5,
		config: {damping: 100, mass: 0.8},
	});

	const lineWidth = interpolate(frame, [15, 40], [0, 400], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	// Ambient particles
	const particles = Array.from({length: 8}, (_, i) => {
		const x = (i * 237 + 200) % 1920;
		const baseY = (i * 311 + 200) % 1080;
		const speed = 0.2 + (i % 4) * 0.1;
		const y = baseY - frame * speed;
		const particleOpacity = interpolate(
			frame,
			[i * 2, i * 2 + 20],
			[0, 0.3],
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
				opacity: enterOpacity,
			}}
		>
			{/* Floating particles */}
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

			{/* Top line */}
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

			{/* Logo */}
			<div
				style={{
					transform: `scale(${logoScale})`,
					textAlign: 'center',
				}}
			>
				<div
					style={{
						fontSize: 24,
						letterSpacing: 10,
						color: '#C9A96E',
						fontFamily: 'Georgia, serif',
						textTransform: 'uppercase',
						marginBottom: 10,
					}}
				>
					L&apos;Atelier
				</div>
				<div
					style={{
						fontSize: 80,
						fontWeight: 300,
						color: '#FFFFFF',
						fontFamily: 'Georgia, serif',
						letterSpacing: 6,
					}}
				>
					BERNARD
				</div>
			</div>

			{/* Bottom line */}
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
		</AbsoluteFill>
	);
};
