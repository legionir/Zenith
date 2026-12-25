declare module 'prismjs' {
  const Prism: {
    languages: Record<string, unknown>;
    highlight(text: string, grammar: unknown, language: string): string;
  };
  export default Prism;
}

declare module 'prismjs/components/prism-markup';
declare module 'prismjs/components/prism-typescript';
declare module 'prismjs/components/prism-javascript';
declare module 'prismjs/components/prism-css';
