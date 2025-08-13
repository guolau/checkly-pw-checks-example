import { defineConfig } from 'checkly'
import { Frequency } from 'checkly/constructs'
import dotenv from 'dotenv';

// Building out Playwright check suite monitors
let pwChecksForConfig = [] // this will hold our Playwright check configs; used in the defineConfig below
let envs = [ // this lets us easily iterate through your envs
  { name: 'DEV', filepath: '.env.dev.example' }, // you might need to update these filepaths
  { name: 'TEST', filepath: '.env.test.example' }
]

for(const env of envs) {
  // load the environment's .env file
  require('dotenv').config({ override: true, path: env.filepath });

  pwChecksForConfig.push( // add a config to the array
    {
      logicalId: `playwright-check-${env.name}`,
      name: `Playwright Check Suite for ${env.name}`,
      testCommand: `npx playwright test`, // you can update this testCommand to limit which tests are included in this PWT check suite
      locations: [
        'eu-central-1',
      ],

      // These are env vars that are stored in Checkly.
      // We're basically copying your env vars from your .env files, and creating a new Checkly env var for each of them.
      // I guessed which ones were secrets -- please update as you see fit.
      environmentVariables: [
        { key: 'E2E_CLERK_USER_PASSWORD', value: process.env.E2E_CLERK_USER_PASSWORD, secret: true },
        { key: 'E2E_CLERK_USER_USERNAME', value: process.env.E2E_CLERK_USER_USERNAME },
        { key: 'E2E_ROOT_URL', value: process.env.E2E_ROOT_URL },
        { key: 'CLERK_PUBLISHABLE_KEY', value: process.env.CLERK_PUBLISHABLE_KEY },
        { key: 'CLERK_SECRET_KEY', value: process.env.CLERK_SECRET_KEY, secret: true }
      ],
      
      frequency: Frequency.EVERY_24H,
    },
  )
}

// Checkly Config
const config = defineConfig({
  logicalId: 'checkly-pw-checks',
  projectName: 'checkly-pw-checks',
  checks: {
    playwrightConfigPath: "./playwright.config.ts",
    playwrightChecks: pwChecksForConfig, // use the array we built above in this config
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