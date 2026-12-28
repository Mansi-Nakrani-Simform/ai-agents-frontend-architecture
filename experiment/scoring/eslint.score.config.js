// Architecture rules used to SCORE every run (A, B and C alike). Only architecture rules, no style rules.
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

const bannedPackages = [
  { name: 'axios', message: 'banned-http-library' },
  { name: 'ky', message: 'banned-http-library' },
  { name: 'dayjs', message: 'duplicate-date-library' },
  { name: 'moment', message: 'duplicate-date-library' },
];

export default defineConfig([
  tseslint.configs.base,
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      'no-alert': 'error',
      'no-restricted-imports': ['error', { paths: bannedPackages }],
    },
  },
  {
    files: ['**/*.tsx'],
    rules: {
      'no-restricted-imports': ['error', {
        paths: [...bannedPackages, { name: '@/shared/api/client', message: 'apiClient-in-component' }],
        patterns: [{ regex: 'shared/api/client$', message: 'apiClient-in-component' }],
      }],
      'no-restricted-globals': ['error', { name: 'fetch', message: 'fetch-in-component' }],
    },
  },
]);
