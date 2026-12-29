// Lets plain `tsc` type .astro imports from .ts files (tests, CLIs). `astro check` types the components themselves.
declare module '*.astro' {
  const Component: import('astro/runtime/server/index.js').AstroComponentFactory;
  export default Component;
}
