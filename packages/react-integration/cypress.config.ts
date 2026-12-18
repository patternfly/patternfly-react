import { defineConfig } from 'cypress';

export default defineConfig({
  defaultBrowser: 'chrome',
  e2e: {
    specPattern: 'cypress/integration/**/*.spec.ts',
    video: false,
    screenshotOnRunFailure: false,
    viewportWidth: 1200,
    viewportHeight: 792,
    supportFile: 'cypress/support/index.js',
    testIsolation: false
  },
  reporter: 'junit',
  reporterOptions: {
    mochaFile: 'results/my-test-output-[hash].xml',
    toConsole: true
  },
  waitForAnimations: false
});
