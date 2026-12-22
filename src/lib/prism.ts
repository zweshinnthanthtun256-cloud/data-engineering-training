import Prism from 'prismjs';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-hcl';
import 'prismjs/components/prism-docker';
import 'prismjs/components/prism-yaml';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-markdown';
import 'prismjs/components/prism-typescript';

/**
 * Single Prism instance with the languages used by the roadmap content.
 * Adding a grammar here is enough for CodeBlock to highlight it.
 */
export { Prism };
