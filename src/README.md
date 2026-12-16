# Moonlit Source (`src/`)

Moonlit's source is organised into four SCSS layers, a split Style Settings directory, and SVG assets.

## Folder Map

- `moonlit.scss` — entry point (`@use` only, in cascade order: `core` -> `components` -> `modules` -> `styles`).
- `core/` — foundational tokens and helpers everything else depends on:
  - `_tools.scss` — shared Sass functions (`ml-chevron()`, `ml-check()`, `ml-glow-stops()`, `plain()`) and maps (`$ml-deps`, `$ml-callout-types`, `$ml-folder-colors`, `$ml-moon-on`, `$ml-vault-open`).
  - `_palette.scss` — dark and light colour maps and `--ml-*-rgb` twins.
  - `_mapping.scss` — maps `--ml-*` palette variables onto Obsidian's CSS variables.
  - `_surfaces.scss` — black, deep sidebar, and slate surface layouts plus pane border toggle.
  - `_icons.scss` — unified icon-style system (Duotone, Outline, Filled, Arrows).
- `components/` — reusable UI controls, one file each:
  - `_motion.scss` — shared keyframes and `--ml-pop-*` popout surface variables.
  - `_button.scss`, `_toggle.scss`, `_checkbox.scss`, `_slider.scss`, `_dropdown.scss`, `_text-input.scss`
  - `_menu.scss`, `_suggestion.scss`, `_command-prompt.scss`, `_tooltip.scss`, `_search-bar.scss`
- `modules/` — one folder per feature area:
  - `moon/` — empty-view glowing moon.
  - `sidebar/` — `_explorer.scss`, `_selected-item.scss`, `_tabs.scss`, `_search.scss`, `_ribbon.scss`.
  - `vault/` — `_bar.scss`, `_help-settings.scss`, `_moon-follow.scss`, `_changer.scss`.
  - `notes/` — `_headings.scss`, `_links.scss`, `_tags.scss`, `_quotes.scss`, `_lists.scss`, `_code.scss`, `_tables.scss`, `_images.scss`, `_reading-width.scss`.
  - `callouts/` — base callout variables and per-type palette colours.
  - `properties/` — note properties block (Card, Plain, Compact).
  - `graph/` — `_colours.scss`, `_halo.scss`, `_controls.scss`.
  - `glow/` — soft moonlit glow on active controls.
  - `settings-page/` — `_layout.scss`, `_titles.scss`, `_dependent-options.scss`.
- `styles/` — alternative looks switched by Style Settings, one file per choice:
  - `headings/` (`_fade.scss`, `_bar.scss`, `_plain.scss`)
  - `tags/` (`_outline.scss`, `_plain.scss`, `_square.scss`)
  - `quotes/` (`_bar.scss`, `_soft.scss`)
  - `callouts/` (`_one-colour.scss`, `_soft.scss`, `_outline.scss`, `_bar.scss`, `_flat.scss`)
  - `code/` (`_outline.scss`, `_sharp.scss`, `_nowrap.scss`)
  - `links/` (`_internal-hover.scss`, `_internal-always.scss`, `_external-always.scss`, `_external-none.scss`)
  - `checkboxes/` (`_rounded.scss`, `_square.scss`, `_no-strike.scss`)
  - `folder-colours/` (`_cycle.scss`, `_icon.scss`, `_name.scss`, `_tint.scss`)
  - `selected-item/` (`_match.scss`, `_accent.scss`, `_dot.scss`)
- `settings/` — Style Settings YAML fragments (`_head.yml`, one `.yml` per module/style, `_tail.yml`) assembled in `order.txt` order by `build.js`.
- `assets/` — SVGs inlined by `build.js` via `url('ML_MOON_SVG')` and `url('ML_ASSET:icons/<name>')`.

## Naming Rules

- File and folder names use lowercase `kebab-case`.
- Every SCSS partial starts with `_` (except `src/moonlit.scss`).
- Every folder has an `_index.scss` that `@use`s its files in order, with a one-line comment per file.
- Every partial starts with a short comment explaining what it styles and which Style Settings ids (`ml-*`) it reacts to.
- Use `@use` only (never `@import`).

## Recipes

### Add a new module
1. Create `src/modules/<feature>/_index.scss` (and any sub-partials it needs).
2. Add `@use '<feature>';` to `src/modules/_index.scss`.
3. If it has Style Settings options, add `src/settings/<feature>.yml` and list it in `src/settings/order.txt`.

### Add a new choice to an existing style
1. Create `src/styles/<group>/_<choice>.scss` scoping its rules to `body.ml-<class>`.
2. Add `@use '<choice>';` to `src/styles/<group>/_index.scss`.
3. Add the option to the matching `class-select` in `src/settings/<group>.yml`.

### Add a Style Settings option
1. Add the setting entry (4-space YAML indentation) to the matching `src/settings/<area>.yml`.
2. If the option only applies when another setting is active, add an entry to `$ml-deps` in `src/core/_tools.scss`.
3. Run `npm run build` and verify `theme.css` compiles without non-ASCII characters.
