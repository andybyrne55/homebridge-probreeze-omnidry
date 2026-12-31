/** Everything measured on a real unit. See the Model type in tuya-local-dehumidifier for what each part means. */

import type { Model } from 'tuya-local-dehumidifier';

export const omniDry20L: Model = {
  manufacturer: 'Pro Breeze',
  name: 'OmniDry 20L (PB-D-24-WF)',
  protocol: '3.5',
  power: '1',
  target: { dp: '2', min: 30, max: 80, step: 5 },
  humidity: '6',
  temperature: '7',
  fan: { dp: '4', speeds: ['low', 'high'] },
  mode: {
    dp: '5',
    modes: [
      { value: 'Auto', name: 'Auto', behaviour: 'to-target' },
      { value: 'Continuities', name: 'Laundry', behaviour: 'always', switch: { setting: 'laundrySwitch', shownByDefault: true }, locked: ['target'] },
      { value: 'Sleep', name: 'Night', behaviour: 'to-target', switch: { setting: 'nightSwitch', shownByDefault: true } },
    ],
  },
  lock: '16',
  fault: {
    dp: '19',
    tankFull: 1,
    cleanFilter: 2,
    others: {
      4: 'temperature sensor error (E1)',
      8: 'room too cold (CL)',
      16: 'room too hot (CH)',
      32: 'humidity too low (LO)',
      64: 'coil defrosting',
      128: 'motor fault',
    },
  },
};
