# One Emoji for the Market Today

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
[![rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/rahmad-yusdian/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
[![reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/rahmad-yusdian/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)

An entry for the [make.fun bounty](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7) **"One Emoji for the Market Today"** ($2), by [@rahmad-yusdian](https://make.fun).

## The pick

🩸

One drop of blood. On 6 December 2026 the market is bleeding — ETH down about five percent on the day, hundreds of millions in liquidations, red candles everywhere — and a single glyph says it at a glance, no caption needed.

## How it works

`main.ts` runs on Node 22+ with nothing to install. It validates the pick with grapheme segmentation (exactly one visible glyph) and a Unicode emoji check, then writes it to `/output/entry.txt` byte for byte, with no trailing newline and no other characters.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
