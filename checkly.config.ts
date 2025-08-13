import { defineConfig } from 'checkly'
import { Frequency } from 'checkly/constructs'
import dotenv from 'dotenv';

// Load in environment variables for DEV, based on a .env file
require('dotenv').config({ override: true, path: '.env.dev.example' });

// We're basically copying your env vars from your .env files and creating a new Checkly env var for each of them.
// You can set environment variables at the Account, Group, or Check levels.
// Since you want a single check per environment, there's no need to use a Group. We'll set it at the check level for now.
// Here, we're creating an array of env variables that'll be used in a Playwright check suite, defined in the config below.
const devEnvVars = [
  { key: 'E2E_CLERK_USER_PASSWORD', value: process.env.E2E_CLERK_USER_PASSWORD, secret: true },
  { key: 'E2E_CLERK_USER_USERNAME', value: process.env.E2E_CLERK_USER_USERNAME },
  { key: 'E2E_ROOT_URL', value: process.env.E2E_ROOT_URL },
  { key: 'CLERK_PUBLISHABLE_KEY', value: process.env.CLERK_PUBLISHABLE_KEY },
  { key: 'CLERK_SECRET_KEY', value: process.env.CLERK_SECRET_KEY, secret: true }
]

// Do the same for for TEST
require('dotenv').config({ override: true, path: '.env.test.example' });

const testEnvVars = [
  { key: 'E2E_CLERK_USER_PASSWORD', value: process.env.E2E_CLERK_USER_PASSWORD, secret: true },
  { key: 'E2E_CLERK_USER_USERNAME', value: process.env.E2E_CLERK_USER_USERNAME },
  { key: 'E2E_ROOT_URL', value: process.env.E2E_ROOT_URL },
  { key: 'CLERK_PUBLISHABLE_KEY', value: process.env.CLERK_PUBLISHABLE_KEY },
  { key: 'CLERK_SECRET_KEY', value: process.env.CLERK_SECRET_KEY, secret: true }
]

// Checkly Config
const config = defineConfig({
  logicalId: 'checkly-pw-checks',
  projectName: 'checkly-pw-checks',
  checks: {
    playwrightConfigPath: "./playwright.config.ts",
    playwrightChecks: [
      // Check suite for DEV
      {
        logicalId: `playwright-check-dev`,
        name: `Playwright Check Suite for DEV`,
        testCommand: `npx playwright test tests/for-dev-env.spec.ts`, // Tweak the test command depending on what tests you want to include
        locations: [
          'eu-central-1',
        ],
        environmentVariables: devEnvVars, // Use the env var array from earlier
        frequency: Frequency.EVERY_24H,
      },

      // Check suite for TEST
      {
        logicalId: `playwright-check-test`,
        name: `Playwright Check Suite for TEST`,
        testCommand: `npx playwright test tests/for-test-env.spec.ts`, // Tweak the test command depending on what tests you want to include
        locations: [
          'eu-central-1',
        ],
        environmentVariables: testEnvVars, // Use the env var array from earlier
        frequency: Frequency.EVERY_24H,
      },
    ],
    frequency: Frequency.EVERY_24H,
    locations: [
      'us-east-1',
    ],
  },
  cli: {
    runLocation: 'us-east-1',
  },
})

export default config