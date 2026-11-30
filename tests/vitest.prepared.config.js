import { configDefaults, defineConfig, mergeConfig } from 'vitest/config';
import base from './vitest.config.js';

// The whole suite, every resolution it makes written as prepared data and read back before it is used: `npx vitest run --config vitest.prepared.config.js`. The tests that resolve no script in the suite's own process,
// the documents' links and codes, the type declarations' compilation and the package's, which runs in a process of its own, are left out, since the run would check nothing more of them.
export default mergeConfig(base, defineConfig({
    test: {
        setupFiles: ['./support/verifyResolutions.mjs'],
        exclude: [...configDefaults.exclude, 'DocumentLinks.test.js', 'DiagnosticCodes.test.js', 'Declarations.test.js', 'Package.test.js'],
    },
}));
