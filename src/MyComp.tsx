import {AbsoluteFill, Sequence} from 'remotion';
import {TitleScene} from './TitleScene';
import {FeaturesScene} from './FeaturesScene';
import {OutroScene} from './OutroScene';

export const MyComp: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: '#0f0f23'}}>
			<Sequence from={0} durationInFrames={80}>
				<TitleScene />
			</Sequence>
			<Sequence from={70} durationInFrames={80}>
				<FeaturesScene />
			</Sequence>
			<Sequence from={140} durationInFrames={70}>
				<OutroScene />
			</Sequence>
		</AbsoluteFill>
	);
};
