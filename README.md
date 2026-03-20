# Sample Plugin

A minimal example plugin demonstrating SolFlow plugin development.

## What It Does

Registers a "MyPlugin: Invoke" command in the command palette.

## Build

```bash
npm install
npm run build
```

Output: `dist/my-plugin.xvt`

## Installation

Settings > Plugins > Install > select `dist/my-plugin.xvt`

## Usage

Press `/` to open command palette, then search "MyPlugin: Invoke"

## Structure

- `src/MyPlugin.ts` - Plugin definition
- `src/index.ts` - Entry point
- `src/types.ts` - Type stubs
