import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false, // Run tests sequentially
  retries: 1, // Retry failed tests once
  timeout: 60000, // 60 second timeout
  expect: {
    timeout: 10000, // 10 second timeout for assertions
  },
  reporter: [['html'], ['json', { outputFile: 'test-results.json' }]],
  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    // More robust settings for different environments
    actionTimeout: 10000,
    navigationTimeout: 30000,
    viewport: { width: 1280, height: 720 },
  },
  projects: [
    { 
      name: 'chromium', 
      use: { 
        ...devices['Desktop Chrome'],
        // Additional settings for reliability
        launchOptions: {
          args: ['--no-sandbox', '--disable-dev-shm-usage']
        }
      } 
    },
  ],
});
