import assert from 'node:assert/strict';
import { test } from 'node:test';
import { setTimeout as sleep } from 'node:timers/promises';

import { checkSchema, FakeDevice, launch, SAMPLE_CONFIG } from 'tuya-local-dehumidifier/testing';

import plugin, { PLATFORM_NAME } from '../src/index.js';
import { models } from '../src/models/index.js';

/** The first report of a real unit. */
const OMNIDRY_20L = {
  '1': true, '2': 60, '4': 'low', '5': 'Sleep', '6': 57, '7': 14, '10': false, '16': false, '17': 'cancel', '19': 0,
  '20': false, '23': 0, '24': 'c', '102': 0, '104': 4,
};

test('the settings page offers what each model supports, and nothing else', () => {
  checkSchema(new URL('../../config.schema.json', import.meta.url), PLATFORM_NAME, models);
});

test('OmniDry 20L: shown and controlled in HomeKit', async () => {
  const unit = new FakeDevice(models['omnidry-20l'], OMNIDRY_20L, SAMPLE_CONFIG.localKey);
  await unit.listen(6668);
  const { accessories: [accessory], api, names, stop } = await launch(plugin, [SAMPLE_CONFIG]);
  try {
    assert.deepEqual(names(), ['Bedroom', 'Laundry', 'Night', 'Humidity', 'Temperature', 'Tank Full', 'Filter']);
    const { Service: S, Characteristic: C } = api.hap;
    await sleep(200);
    const main = accessory.getService(S.HumidifierDehumidifier)!;
    assert.equal(main.getCharacteristic(C.Active).value, 1);
    assert.equal(main.getCharacteristic(C.CurrentRelativeHumidity).value, 57);
    assert.equal(main.getCharacteristic(C.RelativeHumidityDehumidifierThreshold).value, 60);
    assert.equal(accessory.getServiceById(S.Switch, 'nightSwitch')!.getCharacteristic(C.On).value, true);

    await accessory.getServiceById(S.Switch, 'laundrySwitch')!.getCharacteristic(C.On).handleSetRequest(true);
    await main.getCharacteristic(C.LockPhysicalControls).handleSetRequest(1);
    await sleep(3_500);
    assert.equal(unit.dps['5'], 'Continuities');
    assert.equal(unit.dps['16'], true);
    unit.change({ '19': 1 });
    await sleep(100);
    assert.equal(accessory.getServiceById(S.LeakSensor, 'tank')!.getCharacteristic(C.LeakDetected).value, 1);
  } finally {
    stop();
    await unit.close();
  }
});
