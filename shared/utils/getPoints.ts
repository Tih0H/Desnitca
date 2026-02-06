import { PointResponseInterfaces } from '@/shared/interfaces/index';

export default function handlerPoints(points: PointResponseInterfaces[]) {
	return points.map((item: PointResponseInterfaces) => ({
		x: item.longitude.toString(),
		y: item.latitude.toString(),
		title: item.title
	}));
}
