import { describe, it, expect } from 'vitest';
import { buildGraph } from '../graph.js';

describe('buildGraph', () => {
	// The pre-pass output still carries <baseline-head>. With no <main> or
	// <article>, the extractor falls back to the body, which linkedom left empty.
	it('reads a page with <baseline-head> and no main or article', () => {
		const content = `<!DOCTYPE html>
<html lang="en">
<baseline-head></baseline-head>
<body>
	<h1>Hello</h1>
	<p>The lead.</p>
</body>
</html>`;
		const { nodes } = buildGraph([{ url: '/', outputPath: 'dist/index.html', content }]);

		expect(nodes['/'].headings).toEqual([{ level: 1, text: 'Hello', id: 'hello' }]);
		expect(nodes['/'].excerpt).toBe('The lead.');
	});
});
