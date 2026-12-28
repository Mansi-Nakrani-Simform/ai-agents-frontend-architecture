// Sample config for a fictional React + TypeScript app. Adapt names and paths to your project.
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

const bannedPackages = [
  { name: 'axios', message: 'Use @/shared/api/client via your feature api.ts.' },
  { name: 'dayjs', message: 'Use @/shared/lib/dates (date-fns).' },
  { name: 'moment', message: 'Use @/shared/lib/dates (date-fns).' },
];

export default defineConfig([
  tseslint.configs.recommended, // includes @typescript-eslint/no-explicit-any
  // Add your React, react-hooks and jsx-a11y presets here.
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: { 'no-alert': 'error' },
  },
  {
    files: ['src/**/*.ts'],
    rules: { 'no-restricted-imports': ['error', { paths: bannedPackages }] },
  },
  {
    // Flat config replaces rule options per file rather than merging them,
    // so this block repeats bannedPackages.
    files: ['src/**/*.tsx'],
    rules: {
      'no-restricted-imports': ['error', {
        paths: [
          ...bannedPackages,
          { name: '@/shared/api/client', message: 'Components get data from feature hooks.' },
        ],
      }],
      'no-restricted-globals': ['error', {
        name: 'fetch',
        message: 'Components get data from hooks. Only api.ts files call the client.',
      }],
    },
  },
]);
