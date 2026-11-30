# Public Wiki for TheCavern

[Main Website](https://wiki.thecavern.net),
[Dev Website](https://wiki-next.thecavern.net).

The Main webite gets pushed from [live](https://github.com/TheCavern/wiki.thecavern.net/tree/live) while the dev gets pushed from [main](https://github.com/TheCavern/wiki.thecavern.net/tree/main)

## How to contribute?

[Contributing guide](https://wiki.thecavern.net/Contributing)

## Updating the MoFood data

The MoFood tables (recipes, crops, ingredients, drinks, enchantments, ...) and item icons are generated from the
MoFood plugin configs and the Nexo resource pack. After the plugin changes, regenerate them with:

```
pip install pyyaml
python scripts/generate-mofood.py --mofood <path to MoFood repo> --nexo <path to CavernCore/libs/Nexo>
```

This only rewrites `docs/plugins/MoFood/_generated/`, the kitchen pages in `docs/plugins/MoFood/Cooking/`,
`src/components/MoFood/items.json` and `static/img/mofood/`. The hand-written MoFood pages are left alone.
