# Moonlit

A calm, night-only dark theme for Obsidian, with a softly glowing moon on the empty view.

![Moonlit](./screenshot.png)

Everything has a sensible default, so Moonlit looks right the moment you pick it. The optional
[Style Settings](https://github.com/mgmeyers/obsidian-style-settings) plugin adds about 120 settings if you
want to change things.

## What it looks like

- **A moon instead of shortcuts.** The empty view shows a realistic, softly glowing moon. Its size,
  position and glow are settings, and you can bring Obsidian's normal shortcuts back instead.
- **Smooth and quiet.** Rounded shapes, hidden borders, one near-black surface (with deeper and
  slate options), and a warm moonlight accent.
- **One icon style.** Folder icons and every other icon follow a single setting: Duotone, Outline,
  Filled, or Obsidian's own arrows. Folders can optionally be coloured.
- **Menus that match.** Context menus, the command palette and quick switcher, suggestions, tooltips,
  buttons, toggles, sliders and dropdowns share one soft look, with short animations.
- **The vault changer.** The vault name in the sidebar shows a moon, and the vault list rises out of it.
- **Notes.** An accent bar beside headings 1 and 2 that doubles as the fold toggle, plus styles for links,
  tags, quotes, callouts, code blocks, lists and checkboxes.
- **Properties.** A soft card by default, or Plain or Compact, with options to hide the icons and the
  "Add property" button.
- **Graph view.** Notes, tags and attachments in palette colours, a quieter look, and a filters panel that
  matches the rest of the theme.
- **Optional glow.** A faint moonlit glow on the vault moon, the focused search bar, toggles and
  checkboxes. Turn it off, or change its strength, in Style Settings.

## Install

From Obsidian: open Settings, then Appearance, then Themes, select Manage, search for **Moonlit** and
select Install and use.

By hand:

1. Download `theme.css` and `manifest.json` from the latest release.
2. Put them in `<your vault>/.obsidian/themes/Moonlit/`.
3. Open Settings, then Appearance, and select Moonlit.

## Settings

Install **Style Settings** to find the options under **Moonlit**. Every option starts at a default. All
the toggles start switched off, so nothing surprising is turned on for you. Options that depend on
another option are greyed out until it applies.

## Good to know

- **Dark mode.** Moonlit is designed for dark mode. Light mode works but is a plain fallback for now.
- **Obsidian 1.9.0 or newer.** The animated dropdown list needs a recent Obsidian (it relies on newer
  browser features) and falls back to a normal list on older ones.
- **Other colour schemes.** The moon only shows with Moonlit's own palette.
- **Graph.** Line thickness, node size and when labels fade in are set in the graph's own Display panel,
  not by a theme.

## Development

```
npm install
cp .env.example .env   # set OBSIDIAN_PATH to your vault's .obsidian/themes/Moonlit folder
npm run dev            # watch src/ and rebuild on every change
npm run build          # one-off build
```

Source lives in `src/` (`src/moonlit.scss` is the entry point across `core/`, `components/`,
`modules/` and `styles/`, and Style Settings fragments live in `src/settings/`). See
[src/README.md](src/README.md) for the folder map. The build writes `theme.css` (minified, used by
Obsidian) and `ml.css` (the same, readable).

To release: set the version in `manifest.json` and `versions.json`, commit, then push a tag with the same
number (for example `git tag -a 1.0.1 -m "1.0.1"` and `git push origin 1.0.1`). A GitHub Action builds
the theme and creates a draft release with `manifest.json` and `theme.css` attached.

## License

MIT, see [LICENSE](LICENSE).
