import Home from '@/pagess/Home';
import GlobalError, {
	ErrorBoundary
} from 'next/dist/client/components/error-boundary';
import { Suspense } from 'react';

export default function Main() {
	return (
		<ErrorBoundary errorComponent={GlobalError}>
			<Suspense fallback={<div>Loading...</div>}>
				<Home />
			</Suspense>
		</ErrorBoundary>
	);
}
