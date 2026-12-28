import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';

const legacy = ['src/features/desks/**', 'src/features/parking/**', 'src/features/profile/**', 'src/components/**'];

const bannedPackages = [
  { name: 'axios', message: 'Use apiClient from @/shared/api/client via your feature api.ts.' },
  { name: 'dayjs', message: 'Use @/shared/lib/dates (date-fns).' },
  { name: 'moment', message: 'Use @/shared/lib/dates (date-fns).' },
];

export default defineConfig([
  { ignores: ['dist'] },
  tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    ignores: legacy,
    rules: { 'no-alert': 'error' },
  },
  {
    files: ['src/**/*.ts'],
    ignores: legacy,
    rules: { 'no-restricted-imports': ['error', { paths: bannedPackages }] },
  },
  {
    files: ['src/**/*.tsx'],
    ignores: legacy,
    rules: {
      'no-restricted-imports': ['error', {
        paths: [
          ...bannedPackages,
          { name: '@/shared/api/client', message: 'Pages get data from feature hooks, not apiClient.' },
        ],
      }],
      'no-restricted-globals': ['error', {
        name: 'fetch',
        message: 'Pages get data from feature hooks. Only api.ts files call apiClient.',
      }],
    },
  },
]);
