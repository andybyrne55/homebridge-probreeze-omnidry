import type { Models } from 'tuya-local-dehumidifier';

import { omniDry20L } from './omnidry-20l.js';

/** The supported models. See CONTRIBUTING.md for how to add one. Keep the first one first: it is used when a config names no model. */
export const models: Models = {
  'omnidry-20l': omniDry20L,
};
