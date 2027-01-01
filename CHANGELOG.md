# Changelog

## 1.0.1

- A command that fails is now reported to the Home app and Siri: the unit cannot be reached, does not do it, or does not accept it in
  its current mode. Before, it looked accepted and then went back. A command that could not be sent is not sent later.
- After a WiFi dropout a command that had already failed could still reach the unit, up to a minute later. It is now thrown away.
- A setting that the unit does not report is shown as not responding, instead of as off.
- A unit that is configured twice by mistake no longer removes the accessory of another one.
- A reading that the unit does not report is shown as not responding, instead of as 0 °C or an empty tank.

## 1.0.0

First release.
