import type { TextMatchTransformer } from '@lexical/markdown';
import { DecoratorNode, type DOMConversionMap, type DOMExportOutput, type EditorConfig, type LexicalNode, type NodeKey, type SerializedLexicalNode, type Spread } from 'lexical';
import { type ReactElement } from 'react';
export interface MathDelimiters {
    inline: readonly [string, string];
    display: readonly [string, string];
}
export declare const DEFAULT_MATH_DELIMITERS: MathDelimiters;
export type MathOpenOptions = {
    caret?: 'start' | 'end' | 'select';
    closeTrigger?: string;
    isNew?: boolean;
};
export interface MathEditorContextValue {
    activeKey: NodeKey | null;
    openOpts: MathOpenOptions;
    openMath: (key: NodeKey, opts?: MathOpenOptions) => void;
    closeMath: (key: NodeKey) => void;
    delimiters: MathDelimiters;
}
export declare const MathEditorContext: import("react").Context<MathEditorContextValue>;
export type SerializedMathNode = Spread<{
    tex: string;
    display: boolean;
}, SerializedLexicalNode>;
export interface TexRenderResult {
    html: string;
    error: string;
}
export declare function renderTex(tex: string, display: boolean): TexRenderResult;
export declare function renderTexToMathML(tex: string, display: boolean): string;
export declare class MathNode extends DecoratorNode<ReactElement> {
    __tex: string;
    __display: boolean;
    static getType(): string;
    static clone(node: MathNode): MathNode;
    static importJSON(s: SerializedMathNode): MathNode;
    static importDOM(): DOMConversionMap | null;
    constructor(tex: string, display?: boolean, key?: NodeKey);
    exportJSON(): SerializedMathNode;
    exportDOM(): DOMExportOutput;
    getTex(): string;
    isDisplay(): boolean;
    setTex(tex: string): void;
    setDisplay(display: boolean): void;
    createDOM(_config: EditorConfig): HTMLElement;
    updateDOM(prev: MathNode): boolean;
    getTextContent(): string;
    isInline(): boolean;
    decorate(): ReactElement;
}
export declare const $createMathNode: (tex: string, display?: boolean) => MathNode;
export declare const $isMathNode: (node: LexicalNode | null | undefined) => node is MathNode;
export declare function MathPlugin({ enabled }: {
    enabled: boolean;
}): null;
export declare function createMathTransformers(delimiters?: MathDelimiters): TextMatchTransformer[];
