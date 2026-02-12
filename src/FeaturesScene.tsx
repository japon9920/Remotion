import {
	AbsoluteFill,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

const features = [
	{icon: '🎬', label: 'useCurrentFrame()'},
	{icon: '📐', label: 'interpolate()'},
	{icon: '🌀', label: 'spring()'},
	{icon: '🎭', label: 'TransitionSeries'},
];

export const FeaturesScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const enterOpacity = interpolate(frame, [0, 15], [0, 1], {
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
				opacity: enterOpacity * exitOpacity,
			}}
		>
			<div
				style={{
					fontSize: 48,
					color: '#e2e8f0',
					fontFamily: 'system-ui, sans-serif',
					fontWeight: 'bold',
					marginBottom: 60,
				}}
			>
				Remotion APIs Used
			</div>
			<div
				style={{
					display: 'flex',
					gap: 40,
					flexWrap: 'wrap',
					justifyContent: 'center',
					maxWidth: 1200,
				}}
			>
				{features.map((feature, i) => {
					const delay = i * 8;
					const scale = spring({
						fps,
						frame: frame - delay,
						config: {damping: 200},
					});

					const itemOpacity = interpolate(
						frame,
						[delay, delay + 15],
						[0, 1],
						{
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
						},
					);

					return (
						<div
							key={feature.label}
							style={{
								transform: `scale(${scale})`,
								opacity: itemOpacity,
								backgroundColor: 'rgba(139, 92, 246, 0.15)',
								border: '2px solid rgba(139, 92, 246, 0.4)',
								borderRadius: 20,
								padding: '30px 40px',
								textAlign: 'center',
								minWidth: 240,
							}}
						>
							<div style={{fontSize: 50, marginBottom: 12}}>
								{feature.icon}
							</div>
							<div
								style={{
									fontSize: 26,
									color: '#c4b5fd',
									fontFamily: 'monospace',
								}}
							>
								{feature.label}
							</div>
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
