import globals from 'globals';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import ava from 'eslint-plugin-ava';

export default [
  {
    ignores: ['dist/*'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,

  {
    languageOptions: {
      globals: {
        ...globals.node,
      },
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      'no-console': 'error',
      'no-unused-vars': ['off', { destructuredArrayIgnorePattern: '^_' }],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { destructuredArrayIgnorePattern: '^_' },
      ],
      '@typescript-eslint/require-await': 'warn',
      '@typescript-eslint/no-floating-promises': 'warn',
      '@typescript-eslint/no-unsafe-argument': 'warn',
      '@typescript-eslint/no-unsafe-assignment': 'warn',
      '@typescript-eslint/no-unsafe-return': 'warn',
      '@typescript-eslint/no-unsafe-call': 'warn',
    },
  },
  {
    files: ['**/*.d.ts'],
    rules: {
      'no-unused-vars': 'off',
    },
  },
  {
    files: ['**/*.{js}'],
    ...tseslint.configs.disableTypeChecked,
  },
  {
    files: ['**/*.test.{js,ts}'],
    plugins: { ava },
    rules: ava.configs['flat/recommended'].rules,
  },
];
