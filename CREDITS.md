# Sound and voice credits

## Voices

The clips in `voice/` were made with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0): Bella (`af_bella`) reads English and Dora (`pf_dora`) reads Brazilian Portuguese. `voice/en.json` and `voice/pt.json` list every phrase that has a clip. A new line in the game needs new clips, or the iPad's own voice reads it.

## Sounds

The clips in `sfx/` were cut, mixed and pitched from these sources.

**Instruments** (note, tap, good1-3, bad, coin, fanfare, hop, charge, whistle, bell, bird): FluidR3 GM SoundFont by Frank Wen, MIT license.

**Fire** (fire1, fire2, flare): [recording by Dynamicell](https://freesound.org/people/Dynamicell/sounds/17548/), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), as edited for Minetest Game. Filtered, trimmed and mixed here.

**Public domain (CC0)**

- Water (splash, water): [Yuval](https://freesound.org/people/Yuval/sounds/197023/)
- Explosion (boom, rocket): [steveygos93](https://freesound.org/s/80401/)
- Sparkler fuse (fizz, flare, zap, chug, whistle): [theneedle.tv](https://freesound.org/s/316682/)
- Road flare (rocket): [frankelmedico](https://freesound.org/s/348767/)
- Swooshes, impacts, pop, bell and scratch (splash, whoosh, flip, flare, clunk, pop, ding, zap): samples from [Sonic Pi](https://github.com/sonic-pi-net/sonic-pi/tree/dev/etc/samples), all CC0

The `buzz` clip was made for this game.

# World games credits

`world-data.js` is made by `tools/build-world-data.mjs` from:

- Flags: [flag-icons](https://github.com/lipis/flag-icons), MIT license.
- Map: [Natural Earth](https://www.naturalearthdata.com/) (public domain) through [world-atlas](https://github.com/topojson/world-atlas), ISC license.
- Country names and continents: [countries-list](https://github.com/annexare/Countries) and [i18n-iso-countries](https://github.com/michaelwittig/node-i18n-iso-countries), both MIT license.
- `world-flags.js` (the flags of the other 147 countries, small) is made by `tools/build-world-flags.mjs` from flag-icons and Natural Earth. Capitals and continents were checked against [countries-list](https://github.com/annexare/Countries), MIT license.
- Landmark pictures (`world-art.js`): drawn for this game.
