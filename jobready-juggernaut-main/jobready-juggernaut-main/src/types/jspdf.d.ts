declare module 'jspdf' {
  // Minimal typing to satisfy TS when the library isn't installed in the environment
  export class jsPDF {
    constructor(opts?: any);
    text(text: string | string[], x: number, y: number, options?: any): void;
    splitTextToSize(text: string, maxCharWidth: number): string[];
    addPage(): void;
    save(filename?: string): void;
  }
  const _default: any;
  export default _default;
}
