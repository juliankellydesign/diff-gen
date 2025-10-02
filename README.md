# Diff Generator - Figma Plugin

A Figma plugin that generates realistic-looking code diffs with syntax highlighting, line numbers, and proper add/remove highlighting.

## Features

- ✅ Realistic GitHub-style diff appearance
- ✅ Line numbers for both old and new versions
- ✅ Syntax highlighting with proper colors
- ✅ Green highlighting for added lines
- ✅ Red highlighting for removed lines
- ✅ +/- symbols in the gutter
- ✅ File name and change statistics in header
- ✅ Monospace font for code readability

## Installation

1. Open Figma Desktop App
2. Go to **Plugins** → **Development** → **Import plugin from manifest...**
3. Select the `manifest.json` file from this directory
4. The plugin will now appear in your plugins menu

## Usage

1. Run the plugin from **Plugins** → **Development** → **Diff Generator**
2. Click the **"Generate Diff"** button
3. A realistic diff will be inserted into your Figma canvas

## Development

To modify the plugin:

1. Install dependencies:
   ```bash
   npm install
   ```

2. Make changes to `code.ts`

3. Build the plugin:
   ```bash
   npm run build
   ```

4. For continuous development:
   ```bash
   npm run watch
   ```

## Customization

The sample diff data is currently hardcoded in `code.ts`. You can modify the `diffData` object to show different code changes, or extend the plugin to:

- Accept user input for custom diffs
- Load diffs from external sources
- Support different programming languages with appropriate syntax highlighting
- Add more diff styles (side-by-side, unified, etc.)

## Color Scheme

The plugin uses a GitHub-inspired dark theme:
- Background: `#0d1117`
- Header: `#161b22`
- Line numbers: `#6e7681`
- Normal text: `#e6edf3`
- Added lines: `#7ee787` on `#1f3d1f` background
- Removed lines: `#ff7b72` on `#3d1f1f` background

## Requirements

- Figma Desktop App
- Node.js (for building)
- TypeScript
