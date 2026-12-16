declare module "scrollreveal" {
  interface ScrollRevealObject {
    reveal(selector: string, options?: object): ScrollRevealObject;
    clean(selector: string): void;
    destroy(): void;
    sync(): void;
  }
  const ScrollReveal: () => ScrollRevealObject;
  export default ScrollReveal;
}
