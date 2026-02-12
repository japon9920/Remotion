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

	const scale = spring({
		fps,
		frame,
		config: {damping: 200},
	});

	const opacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const checkOpacity = interpolate(frame, [15, 30], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const checkScale = spring({
		fps,
		frame: frame - 15,
		config: {damping: 100},
	});

	return (
		<AbsoluteFill
			style={{
				justifyContent: 'center',
				alignItems: 'center',
				opacity,
			}}
		>
			<div
				style={{
					transform: `scale(${scale})`,
					textAlign: 'center',
				}}
			>
				<div
					style={{
						fontSize: 100,
						opacity: checkOpacity,
						transform: `scale(${checkScale})`,
						marginBottom: 30,
					}}
				>
					&#x2705;
				</div>
				<div
					style={{
						fontSize: 60,
						fontWeight: 'bold',
						color: '#34d399',
						fontFamily: 'system-ui, sans-serif',
					}}
				>
					Skill Installed!
				</div>
				<div
					style={{
						fontSize: 30,
						color: '#94a3b8',
						fontFamily: 'system-ui, sans-serif',
						marginTop: 20,
					}}
				>
					CLAUDE.md is ready to use
				</div>
			</div>
		</AbsoluteFill>
	);
};
