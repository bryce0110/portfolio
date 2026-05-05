import type { MDXComponents } from 'mdx/types';

const components: MDXComponents = {
	h1: ({ children }) => (
		<h1 className="text-xl font-bold mb-2 pb-1 border-b border-gray-300 text-center">{children}</h1>
	)
};

export function useMDXComponents(): MDXComponents {
	return components;
}