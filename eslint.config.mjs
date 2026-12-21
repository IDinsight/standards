// ESLint's recommended rules for the repository's JavaScript. All of it runs
// on Node.js: the CLI, the installed runtime tools, the tests, and the docs
// build scripts.
import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
  // Generated docs and results, local retired work (graveyard/, gitignored),
  // plus the separately distributed eval archive and its local output (see
  // evals/.gitignore).
  globalIgnores([
    'docs/dist/', 'docs/.astro/', 'graveyard/', 'results/',
    'evals/catalog/', 'evals/cli.mjs', 'evals/fixtures/', 'evals/harness/', 'evals/references/',
    'evals/judge-checks/', 'evals/runs/',
  ]),
  js.configs.recommended,
  {
    languageOptions: { globals: globals.node },
  },
]);
