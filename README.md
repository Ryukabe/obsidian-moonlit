<h1 align="center">Moonlit</h1>

<p align="center">
  A calm, cold dark theme for <a href="https://obsidian.md">Obsidian</a><br>
  with a softly glowing moon on the empty view.
</p>

<p align="center">
  <img src="screenshot.png" alt="Moonlit: a dark Obsidian theme with a glowing moon">
</p>

Moonlit is for people who want Obsidian to look quiet. The surfaces are dark and close in tone, edges are
hairlines instead of hard borders, hover and focus states glow softly, and nothing shouts. It looks good
the moment you install it, and nearly everything can be changed later without touching any CSS.

- **Looks finished out of the box.** Every option has a sensible default, so you only change what you want to.
- **Three window styles.** Flat, a rounded page card, or a floating sidebar in the spirit of macOS.
- **A vault bar you can place.** Keep the vault icon and settings button on the ribbon or in the sidebar.
- **Made to be adjusted.** Around a hundred options in Style Settings, grouped into collapsed sections.

## Contents

- [A tour](#a-tour)
- [Install](#install)
- [Style Settings](#style-settings)
- [Window styles in detail](#window-styles-in-detail)
- [The vault bar](#the-vault-bar)
- [Fonts](#fonts)
- [Tips and troubleshooting](#tips-and-troubleshooting)
- [Compatibility](#compatibility)
- [Build from source](#build-from-source)
- [Feedback](#feedback)
- [License and disclaimer](#license-and-disclaimer)

## A tour

### The moon

On the empty view a soft moon replaces the usual list of shortcuts. You can change its size, move it up or
down, set how strongly it glows, or switch back to the shortcuts list.

<p align="center">
  <img src="docs/images/moon.png" alt="The empty view with the glowing moon">
</p>

### Surface layouts

Three layouts decide how dark colours are shared between the sidebar and the page:
**One colour (black)**, **Deep sidebar** (a lighter note area next to a black sidebar) and
**One colour (slate)**. A separate switch shows or hides the borders between panes.

<p align="center">
  <img src="docs/images/layouts.png" alt="The three surface layouts side by side">
</p>

### Window styles

**Normal** is the flat layout. **Card** turns the page, tabs included, into a rounded card. **Floating**
lifts the sidebars off the window edge. See [Window styles in detail](#window-styles-in-detail).

<p align="center">
  <img src="docs/images/window-card.png" alt="Card window style" width="49%">
  <img src="docs/images/window-floating.png" alt="Floating window style" width="49%">
</p>

### The vault bar

The vault icon (the moon), the vault name and the help and settings buttons can sit on the ribbon or at
the bottom of the sidebar. They fade in when you point at them, or stay visible if you prefer. See
[The vault bar](#the-vault-bar).

<p align="center">
  <img src="docs/images/vault-bar.png" alt="The vault bar on the ribbon and in the sidebar">
</p>

### Notes

Notes get a few quiet touches: headings with a soft accent bar, tinted callouts, blockquote cards,
card-style properties, tag pills, circle checkboxes and gently rounded code blocks. Each one has its own
style options.

<p align="center">
  <img src="docs/images/notes.png" alt="A note with headings, callouts, properties and tasks">
</p>

### Folders and sidebar

Folders get duotone icons, and can also take a colour of their own (icon, name, a soft row tint or a
side marker, optionally cycling through a palette). The selected row, row radius and indent guides are
adjustable too.

<p align="center">
  <img src="docs/images/folders.png" alt="Coloured folders in the file explorer">
</p>

### And more

- **Soft glow.** Hover and focus states glow instead of getting hard outlines. One switch turns it off.
- **Tabs.** Pill, underline, or Obsidian's default tabs.
- **Window buttons that match.** In a frameless window, minimize, maximize and close follow the palette
  instead of sitting on a black block.
- **Status bar.** Hidden until you point at it, a floating pill, a flat bar, or plain text.
- **Canvas and Bases.** Calmer grids and tables, with optional striped rows.
- **Light mode.** A simple light palette is included. Dark is the main design and gets most of the care.

## Install

**From Obsidian**

1. Open **Settings > Appearance** and click **Manage** next to Themes.
2. Search for **Moonlit** and click **Install and use**.

**By hand**

1. Download `theme.css` and `manifest.json` from the latest
   [release](https://github.com/Ryukabe/obsidian-moonlit/releases).
2. Put both files in `<your vault>/.obsidian/themes/Moonlit/`.
3. Open **Settings > Appearance** and choose **Moonlit** under Themes.

## Style Settings

Moonlit works on its own. To change things, install the
[Style Settings](https://github.com/mgmeyers/obsidian-style-settings) plugin:

1. Open **Settings > Community plugins** and browse for **Style Settings**. Install it, then enable it.
2. Open **Settings > Style Settings** and pick **Moonlit**.

Every section starts collapsed, and each option has a reset arrow that takes it back to its default.

| Section | What you can change |
| --- | --- |
| Appearance | Surface layout (black, deep, slate), pane borders, icon style and tint, soft glow |
| Window and workspace | Normal, Card or Floating window style, card gap and radius, tab style and width, dim inactive panes, status bar, empty-view moon |
| Sidebars and navigation | Sidebar tabs, ribbon auto-hide, file explorer selection/wrapping/guides, folder colours, vault bar |
| Notes and typography | Readable line width, image radius, striped tables, headings (H1–H6), links, tags, lists and checkboxes |
| Blocks and properties | Properties style and toggles, blockquotes, callouts, code blocks |
| Canvas, Bases and Graph | Canvas grid, Bases table style, Graph view colours and hover halo |

## Window styles in detail

Pick one under **Style Settings > Moonlit > Window and workspace > Window style**.

| Style | What it does |
| --- | --- |
| **Normal** | The flat layout. This is the default. |
| **Card** | The main page, tab strip included, becomes a rounded card with a thin border and a gap around it. The sidebars stay flush with the window. |
| **Floating** | The whole window takes the page colour. The left sidebar floats on it as one rounded card, inset from the window edge, with a hairline light edge. With the ribbon showing, the card reaches over the ribbon, so the ribbon, the file list and the vault bar sit on one surface. The right sidebar docks to the right edge of the window, full height, so it seems to slide in from the screen edge, and the window buttons sit inside it. The note's Properties card floats too. |

## The vault bar

Under **Style Settings > Moonlit > Sidebars and navigation > Vault bar**:

- **Vault bar position:** on the ribbon (the default) or in the sidebar. If you hide the ribbon in
  Obsidian, the vault bar always sits in the sidebar.
- **Always show vault icon, name and buttons:** off by default, so the icon and the buttons fade in when
  you point at the bar. Turn it on to keep them visible. On the ribbon the vault name still appears as a
  small label next to the icon when you point at it.
- **Vault icon above the settings button:** ribbon only.
- **Vault icon size**, **Hide help button** and **Hide settings button.**

If you hide the settings button, you can still open settings with `Ctrl+,` (`Cmd+,` on Mac).

## Fonts

Moonlit does not ship a font. It prefers [Inter](https://rsms.me/inter/) for the interface and for text,
and falls back to Obsidian's default or to the font you set in **Settings > Appearance**. For the closest
match, install Inter on your system.

## Tips and troubleshooting

**I can't see the vault icon.** By default it fades in when you point at it. On the ribbon, point at the
bottom of the ribbon. To keep it visible, turn on **Always show vault icon, name and buttons**.

**The window buttons still look like Windows.** Moonlit styles the buttons Obsidian draws itself in a
frameless window. It cannot restyle the native Windows title bar.

**The options don't show up in Style Settings.** Make sure the Style Settings plugin is installed and
enabled. After updating Moonlit, reload Obsidian (`Ctrl+R`) or switch to another theme and back.

**File names are cut off in the Floating style.** The card is exactly as wide as the sidebar you drag.
Drag its edge a little wider.

**My checkbox doesn't appear.** Tasks need spaces: type `- [ ] task`, with a space after the dash and a
space inside the brackets. Without them (for example `-[]`) Obsidian doesn't see a task.

## Compatibility

- Obsidian **1.9.0** or newer.
- Made for the desktop app, and developed on Windows. It has not been checked on macOS, Linux, mobile or
  in pop-out windows yet.
- Dark mode is the main design. Light mode is a simple palette.

## Build from source

Moonlit is written in Sass and compiled to a single `theme.css`.

```bash
npm install
npm run build
```

The build writes two files:

- `theme.css`, the minified theme that Obsidian loads.
- `ml.css`, the same thing unminified, for reading.

To copy the result into a vault automatically, copy `.env.example` to `.env` and set `OBSIDIAN_PATH` to
the theme folder, for example `<vault>/.obsidian/themes/Moonlit`. To rebuild whenever you save, run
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

Found a bug, or have an idea? Please open an [issue](https://github.com/Ryukabe/obsidian-moonlit/issues)
and include a screenshot and your Obsidian version. If something looks wrong in the Floating style,
a screenshot of your Style Settings for Window style and Vault bar helps a lot.

## License and disclaimer

Moonlit is released under the [MIT License](LICENSE).

It restyles large parts of the Obsidian interface, so a future Obsidian update may break something, and
it may clash with other custom CSS you use. If that happens, please open an issue.
