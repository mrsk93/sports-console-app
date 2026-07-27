const angular = require('angular-eslint');
const eslintConfigPrettier = require('eslint-config-prettier');
const prettierPlugin = require('eslint-plugin-prettier');
const tseslint = require('typescript-eslint');

const prettierRules = {
  ...eslintConfigPrettier.rules,
  'prettier/prettier': [
    'error',
    {
      printWidth: 120,
      singleQuote: true,
      trailingComma: 'es5',
    },
  ],
};

module.exports = tseslint.config(
  {
    ignores: ['.angular/**', 'dist/**', 'node_modules/**'],
  },
  ...tseslint.configs.recommended.map((config) => ({
    ...config,
    files: ['**/*.ts'],
  })),
  ...angular.configs.tsRecommended.map((config) => ({
    ...config,
    files: ['**/*.ts'],
  })),
  {
    files: ['**/*.ts'],
    processor: angular.processInlineTemplates,
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      ...prettierRules,
      'no-console': 'error',
    },
  },
  ...angular.configs.templateRecommended.map((config) => ({
    ...config,
    files: ['**/*.html'],
  })),
  {
    files: ['**/*.html'],
    plugins: {
      prettier: prettierPlugin,
    },
    rules: prettierRules,
  }
);
