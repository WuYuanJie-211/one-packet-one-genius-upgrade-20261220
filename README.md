# One Packet, One Genius Upgrade

[![make.fun competition](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)
[![rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/WuYuanJie-211/one-packet-one-genius-upgrade-20261220/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)
[![reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/WuYuanJie-211/one-packet-one-genius-upgrade-20261220/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)

A tiny Node program that writes a one-sentence instant-noodle upgrade to `/output/entry.txt` as UTF-8 text, asserting the sentence stays within the competition's 180-character limit and that the file lands with mode 644.

Run it with `node main.ts`; set `ENTRY_OUT` to redirect the output path for local testing. The program uses only Node built-ins and verifies its own output by reading the file back before exiting.
