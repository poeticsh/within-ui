import { type MultilineElementTransformer, type Transformer } from '@lexical/markdown';
import { type MathDelimiters } from './math-node';
export declare const TABLE_TRANSFORMER: MultilineElementTransformer;
export declare function createPoeticMarkdownTransformers(delimiters?: MathDelimiters): Transformer[];
export declare const POETIC_MARKDOWN_TRANSFORMERS: Transformer[];
export declare function exportPoeticMarkdown(delimiters?: MathDelimiters): string;
export declare function importPoeticMarkdown(markdown: string, delimiters?: MathDelimiters): void;
