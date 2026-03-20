# Sample Plugin

A minimal example plugin demonstrating SolFlow plugin development.

## What It Does

Registers a "MyPlugin: Invoke" command in the command palette.
Registers a "Sample Tab" demonstrating React hooks usage.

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
Click the "Sample Tab" tab to see the React hooks demo.

## React Hooks Pattern

Plugin components using React hooks must receive them via props from `context.React`.
Direct imports from 'react' cause "Invalid hook call" errors.

```typescript
// Component receives hooks as props
interface SampleTabProps {
  useState: <T>(initial: T) => [T, (value: T) => void]
  useMemo: <T>(fn: () => T, deps: unknown[]) => T
}

// Plugin passes hooks when registering
context.registerTab({
  component: (props) => (
    <SampleTab
      {...props}
      useState={context.React.useState}
      useMemo={context.React.useMemo}
    />
  ),
})
```

See `src/types.ts` for detailed explanation.

## Structure

- `src/MyPlugin.ts` - Plugin definition
- `src/components/SampleTab.tsx` - Tab component with useState/useMemo
- `src/index.ts` - Entry point
- `src/types.ts` - Type stubs with hook pattern documentation
