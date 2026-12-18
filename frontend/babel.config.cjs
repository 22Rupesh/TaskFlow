const { types: t } = require('@babel/core');

// Vite exposes environment variables through `import.meta.env`, which Jest
// cannot parse when Babel compiles modules to CommonJS. Translate that member
// access to `process.env` in tests so the application source stays unchanged
// and works in both the Vite build and the Jest runtime.
const viteImportMetaEnv = () => ({
  name: 'vite-import-meta-env',
  visitor: {
    MemberExpression(path) {
      const object = path.node.object;
      if (
        t.isMetaProperty(object) &&
        object.meta.name === 'import' &&
        object.property.name === 'meta' &&
        t.isIdentifier(path.node.property, { name: 'env' })
      ) {
        path.replaceWith(
          t.memberExpression(t.identifier('process'), t.identifier('env'))
        );
      }
    },
  },
});

module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'automatic' }]
  ],
  plugins: [viteImportMetaEnv],
};
