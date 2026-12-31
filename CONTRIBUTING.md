# Adding a model

This plugin was written for the OmniDry 20L (PB-D-24-WF). If you have another Tuya-based OmniDry dehumidifier, you can add it. You need the
unit itself: a description that was not tested on a real one is not accepted.

## 1. See what your unit reports

Enter the unit in the plugin's settings, turn on **Debug logging** under Troubleshooting, and look in the log for lines with `<`.
They show the unit's data points: numbers with their values.

**Do not control the unit from HomeKit yet.** A number that is the fan speed on one model can be something else on yours. Use the
unit's own buttons, and note which number changes and what its values are called.

If nothing is reported, the unit probably uses the other version of the Tuya protocol. This plugin supports 3.3 and 3.5, and a
model says which one it uses, so do step 2 first and set `protocol` in your model. [make-all/tuya-local](https://github.com/make-all/tuya-local/tree/main/custom_components/tuya_local/devices)
may already describe your unit.

## 2. Describe it

Copy [`src/models/omnidry-20l.ts`](src/models/omnidry-20l.ts) to a new file and change it to fit your unit. The parts are explained in the
[`Model` type](https://github.com/andybyrne55/tuya-local-dehumidifier/blob/main/src/model.ts). Then add it to
[`src/models/index.ts`](src/models/index.ts), **below** the models that are there: the first one is used for entries that name no
model.

- The first mode is the one the unit is in when no mode switch is on. It has no switch itself.
- `setting` is the name of the setting that shows or hides a switch. Each switch of a model needs its own. HomeKit also knows the
  switch by it, so it must never change later. If two models share a setting, `shownByDefault` must be the same in both.
- `locked` lists what the unit refuses to change in a mode.
- `neverResume` is for modes that must not start from HomeKit, such as a heater.
- `repeatedPowerToggles` is for units that switch themselves off when they get "on" while they are on. The plugin never repeats a
  power command to any unit; this setting covers the case that someone presses the button at the same moment.

## 3. Offer it in the settings

All of this is in `config.schema.json`:

- With the second model, add a `model` setting. Its `default` must be the first model, so that existing users keep theirs:

  ```json
  "model": {
    "title": "Model",
    "type": "string",
    "default": "omnidry-20l",
    "oneOf": [
      { "title": "Pro Breeze OmniDry 20L", "enum": ["omnidry-20l"] },
      { "title": "Your model", "enum": ["your-model"] }
    ]
  }
  ```
- Add the settings of your model. Every setting that not all models have needs a `condition`, so that nobody sees a setting that
  does nothing on their unit. Give the settings that are already there one too, if your model lacks them:

  ```json
  "condition": {
    "functionBody": "try { return model.devices[arrayIndices[0]].model === 'your-model'; } catch (e) { return false; }"
  }
  ```
- Add `model` and every other setting with a `oneOf` to `required`. Otherwise the page offers an extra blank choice.
- Add every new setting to `layout` at the bottom as well, or it does not appear.
- Change the `headerDisplay` text to name your model.

`npm test` checks all of this except the text, and says what is missing or too much.

## 4. Try everything on your unit

```sh
npm install
npm run lint
npm test
npm run build
npx homebridge -D -U test/hbConfig -P .
```

Before the last command, create `test/hbConfig/config.json` (ignored by git) with your unit:

```json
{
  "bridge": { "name": "Test", "username": "0E:12:34:56:78:9A", "port": 51900, "pin": "031-45-154" },
  "platforms": [
    {
      "platform": "ProBreezeOmniDry",
      "devices": [
        { "name": "Test", "model": "your-model", "ip": "192.168.1.50", "deviceId": "...", "localKey": "...", "debug": true }
      ]
    }
  ]
}
```

Some units accept only one connection, so stop any other plugin or app that is connected to yours. Add the test bridge to the Home
app with the code in the log, and try every switch, mode and fan speed, two changes in one scene, and changes made while the unit
is off.

## 5. Open a pull request

Include the exact model name from the unit's label, the first `<` line of the debug log, and what you tested. Add a test with that
line to `test/plugin.test.ts`, your model and yourself to the table in the README, its settings to the README, and a line to the
CHANGELOG.

Changes to how the plugin talks to units or to HomeKit belong in
[tuya-local-dehumidifier](https://github.com/andybyrne55/tuya-local-dehumidifier), which this plugin is built on.
