import astro from 'eslint-plugin-astro';

export default [
  ...astro.configs.recommended,
  {
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-unused-vars': 'error',
    },
  },
  { ignores: ['dist/**', '.astro/**', 'node_modules/**'] },
];
