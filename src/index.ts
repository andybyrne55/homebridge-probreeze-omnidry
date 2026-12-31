import { createPlugin } from 'tuya-local-dehumidifier';

import { models } from './models/index.js';

export const PLATFORM_NAME = 'ProBreezeOmniDry';

export default createPlugin({ module: import.meta.url, platformName: PLATFORM_NAME, models });
