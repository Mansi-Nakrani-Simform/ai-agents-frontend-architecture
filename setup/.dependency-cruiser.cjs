/** Sample config for a fictional React + TypeScript app. */
module.exports = {
  forbidden: [
    {
      name: 'shared-must-not-import-features',
      comment: 'shared/ must stay reusable, so it cannot know about features.',
      severity: 'error',
      from: { path: '^src/shared' },
      to: { path: '^src/features' },
    },
    {
      name: 'no-cross-feature-imports',
      comment: 'Features share code through shared/, not by importing each other.',
      severity: 'error',
      from: { path: '^src/features/([^/]+)/' },
      to: { path: '^src/features/', pathNot: '^src/features/$1/' },
    },
  ],
  options: {
    tsConfig: { fileName: 'tsconfig.json' },
  },
};
