import '@testing-library/jest-dom';

// Polyfill/Mock IntersectionObserver for JSDOM (used by framer-motion whileInView)
declare const global: typeof globalThis & { IntersectionObserver?: typeof IntersectionObserver };

if (typeof global.IntersectionObserver === 'undefined') {
	class MockIntersectionObserver {
		readonly root: Element | null = null;
		readonly rootMargin: string = '';
		readonly thresholds: ReadonlyArray<number> = [];
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	constructor(_callback: (entries: IntersectionObserverEntry[]) => void, _options?: IntersectionObserverInit) {}
		observe(): void {}
		unobserve(): void {}
		disconnect(): void {}
		takeRecords(): IntersectionObserverEntry[] { return []; }
	}
	// Define on both window and global for safety
	Object.defineProperty(global, 'IntersectionObserver', {
		writable: true,
		configurable: true,
		value: MockIntersectionObserver,
	});
	if (typeof window !== 'undefined') {
		Object.defineProperty(window, 'IntersectionObserver', {
			writable: true,
			configurable: true,
			value: MockIntersectionObserver,
		});
	}
}
