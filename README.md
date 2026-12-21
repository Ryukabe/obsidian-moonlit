# Moonlit

A calm, cold dark theme for [Obsidian](https://obsidian.md) with a softly glowing moon on the empty view.

![Moonlit](screenshot.png)

Moonlit is built to stay out of your way: quiet surfaces, soft glow instead of hard lines, and a lot of
options you can ignore. Every option has a sensible default, so you only change what you want to.

## Highlights

- **Dark first.** Dark is the main design. A simple light palette is included, but it has had much less
  attention.
- **Three surface layouts.** One colour (black), Deep sidebar (lighter note area) or One colour (slate).
- **Three window styles.** Normal, Card (the page becomes a rounded card) and Floating (the sidebar
  floats on the page like the sidebar in macOS Tahoe).
- **A vault bar you can place.** Put the vault icon and settings button on the ribbon or in the
  sidebar. They fade in when you point at them, or stay visible if you prefer.
- **Window buttons that match.** In a frameless window, minimize, maximize and close follow the palette
  instead of sitting on a black block.
- **Soft glow.** Hover and focus states glow instead of getting hard outlines. One switch turns it off.
- **Rounded, tidy details.** Pill or underline tabs, circle checkboxes, tinted callouts, card-style
  properties, and heading accent bars.
- **No embedded font.** Moonlit prefers Inter and falls back to Obsidian's default or the font set in
  Appearance.

## Install

**From Obsidian**

1. Open **Settings > Appearance** and click **Manage** next to Themes.
2. Search for **Moonlit** and click **Install and use**.

**By hand**

1. Download `theme.css` and `manifest.json` from the latest
   [release](https://github.com/Ryukabe/obsidian-moonlit/releases).
2. Put both files in `<your vault>/.obsidian/themes/Moonlit/`.
3. Open **Settings > Appearance**, choose **Moonlit** under Themes.

Moonlit needs Obsidian **1.9.0** or newer. It is made for the desktop app. It has not been checked on
mobile or in pop-out windows yet.

## Style Settings

Moonlit works on its own, but nearly everything is adjustable through the
[Style Settings](https://github.com/mgmeyers/obsidian-style-settings) plugin. Install it from
**Community plugins**, then open **Settings > Style Settings > Moonlit**. Every section is collapsed
until you open it.

| Section | What you can change |
| --- | --- |
| Layout and borders | Surface layout (black, deep, slate) and borders |
| Icons | Icon style (duotone, outline, filled, Obsidian default) and tint strength |
| Sidebars | Sidebar tab style, selected item look, row radius, indentation guides |
| Folders | Folder colours (icon, name, soft row tint, side marker), colour dot, cycling |
| Tabs | Pill, underline or Obsidian default |
| Canvas, Bases | Grid and table looks |
| Status bar | Hidden until hover, floating pill, flat bar, plain text |
| Window style | Normal, Card or Floating |
| Vault bar | Position, always-visible icon, icon above or below settings, icon size, hide buttons |
| Empty view | Moon or shortcuts, moon size, position and glow |
| Glow | Strength, or off |
| Headings | Style, accent bar, and colour, size and weight for H1 to H6 |
| Properties | Plain, card or compact, label width, icons, dividers |
| Links, Tags | Colours, underlines, tag shape |
| Lists and tasks | Bullet and checkbox colours, checkbox shape, strikethrough |
| Blockquotes, Callouts, Code blocks | Styles, radius, tint, font size |
| Graph view | Node, line and highlight colours |
| Notes and images | Readable line width, image radius |

### Window style

| Style | Look |
| --- | --- |
| Normal | The flat layout. The default. |
| Card | The main page, tabs included, becomes a rounded card with a thin border and a gap around it. |
| Floating | The whole window takes the page colour and the sidebar floats on top of it as one rounded card with a soft edge and shadow. The ribbon is part of the card, and so is the vault bar when it sits in the sidebar. The note's Properties card floats as well. |

### Vault bar

- **Vault bar position:** on the ribbon (default) or in the sidebar. If you hide the ribbon in
  Obsidian, the vault bar always sits in the sidebar.
- **Always show vault icon, name and buttons:** off by default. Then the icon and buttons fade in when
  you point at the bar. On the ribbon, the vault name appears as a small label next to the icon.
- **Vault icon above the settings button:** ribbon only.
- **Vault icon size**, **Hide help button**, **Hide settings button**.

Settings can still be opened with `Ctrl+,` (`Cmd+,` on Mac) if you hide the settings button.

## Build from source

Moonlit is written in Sass and compiled to a single `theme.css`.

```bash
npm install
npm run build
```

The build writes two files:

- `theme.css`, the minified theme that Obsidian loads.
- `ml.css`, the same thing unminified, for reading.

To copy the result into a vault automatically, copy `.env.example` to `.env` and set `OBSIDIAN_PATH`
to the theme folder, for example `<vault>/.obsidian/themes/Moonlit`. To rebuild whenever you save, run
`node build.js --watch`.

### Project layout

```
src/
  moonlit.scss        entry point: core, then components, then modules, then styles
  core/               palette, Obsidian variable mapping, surfaces, icons, shared Sass tools
  components/         buttons, menus, toggles, sliders, tooltips, shared motion
  modules/            feature areas: sidebar, vault bar, tab bar, graph, properties, notes ...
  styles/             alternative looks switched by Style Settings (window style, callouts ...)
  settings/           the Style Settings block as YAML fragments, joined in the order in order.txt
  assets/             the moon and the icon set
  raise-specificity.js  turns most !important into higher selector specificity
```

Conventions used throughout:

- Everything is prefixed `ml` (`--ml-*` variables, `ml-*` classes, Style Settings ids).
- Every Style Settings toggle is off by default.
- `theme.css` must stay plain ASCII. The build stops if a stray character gets in.
- `!important` is kept only for geometry that Obsidian also sets inline.

## Feedback

Found a bug, or have an idea? Please open an
[issue](https://github.com/Ryukabe/obsidian-moonlit/issues) and include a screenshot and your Obsidian
version.

## License

[MIT](LICENSE)
