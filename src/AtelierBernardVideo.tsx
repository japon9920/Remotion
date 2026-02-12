import {AbsoluteFill, Sequence, staticFile, Audio} from 'remotion';
import {IntroScene} from './scenes/IntroScene';
import {BrandScene} from './scenes/BrandScene';
import {ServicesScene} from './scenes/ServicesScene';
import {ServiceDetailScene} from './scenes/ServiceDetailScene';
import {ReviewsScene} from './scenes/ReviewsScene';
import {ContactScene} from './scenes/ContactScene';
import {OutroScene} from './scenes/OutroScene';

export const AtelierBernardVideo: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: '#0C0C0C'}}>
			{/* Background music - lofi royalty free
			    Place a lofi mp3 file as public/music.mp3 to enable background music */}
			{/* <Audio src={staticFile('music.mp3')} volume={0.3} /> */}

			{/* Scene 1: Elegant intro with logo reveal (0-120 frames = 4s) */}
			<Sequence from={0} durationInFrames={120}>
				<IntroScene />
			</Sequence>

			{/* Scene 2: Brand identity & tagline (90-220 frames) */}
			<Sequence from={90} durationInFrames={130}>
				<BrandScene />
			</Sequence>

			{/* Scene 3: Services overview grid (200-360 frames) */}
			<Sequence from={200} durationInFrames={160}>
				<ServicesScene />
			</Sequence>

			{/* Scene 4: Service detail highlights (340-480 frames) */}
			<Sequence from={340} durationInFrames={140}>
				<ServiceDetailScene />
			</Sequence>

			{/* Scene 5: Google Reviews (460-600 frames) */}
			<Sequence from={460} durationInFrames={140}>
				<ReviewsScene />
			</Sequence>

			{/* Scene 6: Contact & CTA (580-670 frames) */}
			<Sequence from={580} durationInFrames={90}>
				<ContactScene />
			</Sequence>

			{/* Scene 7: Outro (650-720 frames) */}
			<Sequence from={650} durationInFrames={70}>
				<OutroScene />
			</Sequence>
		</AbsoluteFill>
	);
};
