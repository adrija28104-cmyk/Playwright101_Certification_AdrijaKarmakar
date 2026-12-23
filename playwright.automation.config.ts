import { defineConfig } from '@playwright/test';
import config from './playwright.config';

process.env.TESTMU_REMOTE = '1';

export default defineConfig(config, { timeout: 90_000 });
