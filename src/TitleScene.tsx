import {
	AbsoluteFill,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

export const TitleScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const titleScale = spring({
		fps,
		frame,
		config: {damping: 200},
	});

	const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const subtitleOpacity = interpolate(frame, [25, 45], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const subtitleY = interpolate(frame, [25, 45], [30, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const exitOpacity = interpolate(frame, [60, 75], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill
			style={{
				justifyContent: 'center',
				alignItems: 'center',
				opacity: exitOpacity,
			}}
		>
			<div
				style={{
					transform: `scale(${titleScale})`,
					opacity: titleOpacity,
					fontSize: 90,
					fontWeight: 'bold',
					color: '#ffffff',
					fontFamily: 'system-ui, sans-serif',
					textAlign: 'center',
				}}
			>
				Remotion Skills Demo
			</div>
			<div
				style={{
					opacity: subtitleOpacity,
					transform: `translateY(${subtitleY}px)`,
					fontSize: 36,
					color: '#a78bfa',
					fontFamily: 'system-ui, sans-serif',
					marginTop: 24,
				}}
			>
				CLAUDE.md successfully installed
			</div>
		</AbsoluteFill>
	);
};
