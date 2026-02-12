import {
	AbsoluteFill,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

const reviews = [
	{
		name: 'Mélissa M.',
		text: "J'ai fait appel à Philippe pour refaire entièrement ma salle de bain et rafraîchir la peinture dans ma chambre. Je suis très contente du résultat, finitions au top et de bons conseils.",
		stars: 5,
	},
	{
		name: 'Emmanuelle J.',
		text: "Très bonne prestation pour le rafraîchissement peinture de notre grande pièce à vivre. Le résultat est convaincant. Je recommande l'Atelier Bernard.",
		stars: 5,
	},
];

const Star: React.FC<{filled: boolean; delay: number}> = ({
	filled,
	delay,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const starSpring = spring({
		fps,
		frame: frame - delay,
		config: {damping: 120, mass: 0.5},
	});

	return (
		<span
			style={{
				fontSize: 24,
				color: filled ? '#C9A96E' : '#3a3630',
				transform: `scale(${starSpring})`,
				display: 'inline-block',
				marginRight: 4,
			}}
		>
			&#9733;
		</span>
	);
};

export const ReviewsScene: React.FC = () => {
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

	// Google badge animation
	const badgeOpacity = interpolate(frame, [10, 30], [0, 1], {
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
			{/* Title area */}
			<div
				style={{
					position: 'absolute',
					top: 100,
					textAlign: 'center',
					width: '100%',
				}}
			>
				{/* Google badge */}
				<div
					style={{
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center',
						gap: 12,
						marginBottom: 20,
						opacity: badgeOpacity,
					}}
				>
					<div
						style={{
							fontSize: 28,
							fontWeight: 'bold',
							fontFamily: 'system-ui, sans-serif',
						}}
					>
						<span style={{color: '#4285F4'}}>G</span>
						<span style={{color: '#EA4335'}}>o</span>
						<span style={{color: '#FBBC05'}}>o</span>
						<span style={{color: '#4285F4'}}>g</span>
						<span style={{color: '#34A853'}}>l</span>
						<span style={{color: '#EA4335'}}>e</span>
					</div>
					<div
						style={{
							fontSize: 16,
							color: '#8A7D6B',
							fontFamily: 'Georgia, serif',
							letterSpacing: 2,
						}}
					>
						AVIS CLIENTS
					</div>
				</div>

				<div
					style={{
						fontSize: 46,
						fontWeight: 300,
						color: '#FFFFFF',
						fontFamily: 'Georgia, serif',
						transform: `scale(${titleSpring})`,
					}}
				>
					Ce que nos clients disent
				</div>
				<div
					style={{
						width: 80 * titleSpring,
						height: 1,
						backgroundColor: '#C9A96E',
						margin: '20px auto',
					}}
				/>
			</div>

			{/* Reviews */}
			<div
				style={{
					display: 'flex',
					gap: 50,
					marginTop: 100,
					padding: '0 120px',
				}}
			>
				{reviews.map((review, i) => {
					const delay = 25 + i * 20;
					const cardSpring = spring({
						fps,
						frame: frame - delay,
						config: {damping: 200},
					});

					const cardOpacity = interpolate(
						frame,
						[delay, delay + 25],
						[0, 1],
						{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
					);

					return (
						<div
							key={review.name}
							style={{
								flex: 1,
								opacity: cardOpacity,
								transform: `translateY(${(1 - cardSpring) * 35}px)`,
								backgroundColor: 'rgba(201, 169, 110, 0.05)',
								border: '1px solid rgba(201, 169, 110, 0.12)',
								borderRadius: 12,
								padding: '50px 45px',
							}}
						>
							{/* Stars */}
							<div style={{marginBottom: 25}}>
								{Array.from({length: 5}).map((_, j) => (
									<Star
										key={j}
										filled={j < review.stars}
										delay={delay + 5 + j * 3}
									/>
								))}
							</div>

							{/* Quote */}
							<div
								style={{
									fontSize: 36,
									color: '#C9A96E',
									fontFamily: 'Georgia, serif',
									lineHeight: 1,
									marginBottom: 15,
									opacity: 0.4,
								}}
							>
								&#8220;
							</div>

							{/* Review text */}
							<div
								style={{
									fontSize: 19,
									color: '#D4C5B0',
									fontFamily: 'Georgia, serif',
									lineHeight: 1.8,
									marginBottom: 30,
									fontStyle: 'italic',
								}}
							>
								{review.text}
							</div>

							{/* Author */}
							<div
								style={{
									display: 'flex',
									alignItems: 'center',
									gap: 15,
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
										color: '#C9A96E',
										fontFamily: 'Georgia, serif',
										letterSpacing: 2,
									}}
								>
									{review.name}
								</div>
							</div>
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
