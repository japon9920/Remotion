import {Composition} from 'remotion';
import {AtelierBernardVideo} from './AtelierBernardVideo';

export const Root: React.FC = () => {
	return (
		<>
			<Composition
				id="MyComp"
				component={AtelierBernardVideo}
				durationInFrames={720}
				width={1920}
				height={1080}
				fps={30}
				defaultProps={{}}
			/>
		</>
	);
};
