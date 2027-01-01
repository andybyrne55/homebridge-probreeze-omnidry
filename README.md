# homebridge-probreeze-omnidry

HomeKit control for the **Pro Breeze OmniDry 20L** (PB-D-24-WF), entirely over your own network.

**Written for and tested on the OmniDry 20L (PB-D-24-WF).** Other models are not supported: Tuya units differ in what their settings
mean. If you have another OmniDry model and can test it, [contributions are welcome](CONTRIBUTING.md).

| Model | Tested by |
|---|---|
| OmniDry 20L (PB-D-24-WF, sold in the UK and Ireland as PB-D-24-WF-UK) | [@andybyrne55](https://github.com/andybyrne55) |

- **Local.** The plugin talks to the unit directly and makes no internet connections.
- **True state.** Changes made on the unit show up in the Home app straight away. A command counts as done only when the unit
  reports the new value; otherwise it is retried. If that fails, the Home app is told so and shows the real value again.
- **Keeps its names.** The Home app likes to replace the names of controls with "Switch" and "Switch 2", which confuses Siri.
  The plugin puts them back. Names you choose yourself in the Home app are kept, and win over the name in the settings.

## In the Home app

| Control | |
|---|---|
| Dehumidifier | On/off, target humidity (30–80 % in steps of 5), fan speed (low, high), child lock |
| Laundry, Night | Switch the mode. Both off = auto |
| Humidity, Temperature | The unit's own sensors |
| Tank Full | Trips when the tank is full or missing |
| Filter | Shows when the unit asks for its filter to be cleaned |

Good to know:

- The unit does not accept a new target humidity in Laundry mode. The slider then goes back, with a line in the log.
- The unit does not report whether it is drying at this moment. "Dehumidifying" is worked out from the mode, the humidity and
  the target.
- The Home app may not show the fan speed of a dehumidifier. Other HomeKit apps and automations can use it.
- The Home app gives every dehumidifier a humidifier icon. To change it, open the accessory's settings and tap the icon.

## Setup

1. Pair the unit with the **Tuya Smart** or **Smart Life** app, and give it a fixed IP address on your router.
2. Find its device ID and local key, for example with the
   [setup wizard of tinytuya](https://github.com/jasonacox/tinytuya#setup-wizard---getting-local-keys). You need them only once,
   but the key changes whenever the unit is paired again.
3. Install the plugin in the Homebridge UI, and enter the unit in its settings.

```json
{
  "platform": "ProBreezeOmniDry",
  "devices": [
    {
      "name": "Bedroom Dehumidifier",
      "ip": "192.168.1.50",
      "deviceId": "0123456789abcdefghij",
      "localKey": "0123456789abcdef"
    }
  ]
}
```

`name`, `ip`, `deviceId` and `localKey` are required. The other settings:

| Setting | Default | |
|---|---|---|
| `laundrySwitch` | `true` | Show the Laundry switch |
| `nightSwitch` | `true` | Show the Night switch |
| `humiditySensor` | `true` | Show a separate humidity sensor |
| `temperatureSensor` | `true` | Show a temperature sensor |
| `tankAlert` | `leak` | Tank full alert as a `leak` sensor, a `contact` sensor or `none` |
| `debug` | `false` | Log every message. Keys are never logged |

## Troubleshooting

- **"The local key was not accepted":** the unit was paired again since you looked up the key, or it is not the model above.
- **"The unit does not talk to the plugin":** another app or plugin may be connected to it, and some units accept only one at a time. Otherwise the local key is wrong.
- **"Not reachable":** check the IP address, and that Homebridge and the unit are on networks that can reach each other
  (TCP port 6668).

## Credits

The meaning of the data points was checked against [make-all/tuya-local](https://github.com/make-all/tuya-local).
Not affiliated with Pro Breeze or Tuya.
