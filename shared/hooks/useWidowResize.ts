import { useEffect, useState } from 'react';
import { getDeviceType } from '../utils/getDeviceType';
import useMounted from './useMounted';

function useWindowSize() {
	const mounted = useMounted();
	const [windowSize, setWindowSize] = useState({
		width: 700,
		deviceRatio: 0,
		deviceType: ''
	});

	const onResize = (event: Event) => {
		const { innerWidth, devicePixelRatio } = event.target as Window;
		setWindowSize({
			width: innerWidth,
			deviceRatio: devicePixelRatio,
			deviceType: getDeviceType()
		});
	};
	useEffect(() => {
		window.addEventListener('resize', onResize);
		setWindowSize({
			width: mounted ? window.innerWidth : 0,
			deviceRatio: mounted ? window.devicePixelRatio : 0,
			deviceType: ''
		});

		return () => window.removeEventListener('resize', onResize);
	}, [mounted]);

	return windowSize;
}

export default useWindowSize;
