import type { StoreApi } from 'zustand'
import type React from 'react'

// Plugin Components Using React Hooks
// ====================================
// When creating React components in plugins that use hooks (useState, useMemo, etc.),
// you MUST pass hooks from context.React via props to avoid "Invalid hook call" errors.
//
// The bundled plugin code uses a different React instance than the host application.
// Direct imports from 'react' will cause runtime errors.
//
// CORRECT PATTERN:
// ----------------
// Component receives hooks as props:
//   interface MyProps { useState: UseStateFn; useMemo: UseMemoFn }
//   export function MyComponent({ useState, useMemo }: MyProps) { ... }
//
// Plugin passes hooks from context.React when registering:
//   context.registerTab({
//     component: (props) => <MyComponent {...props} useState={context.React.useState} useMemo={context.React.useMemo} />
//   })
//
// WRONG PATTERN:
// --------------
//   import { useState, useMemo } from 'react'  // Causes "Invalid hook call" error!
//   export function MyComponent() { const [x, setX] = useState(0) ... }

export type CategoryId = 'core' | 'feature' | 'integration' | 'experimental'

export const PluginLifecyclePhase = {
  UNINITIALIZED: 'uninitialized',
  INITIALIZING: 'initializing',
  ENABLED: 'enabled',
  DISABLED: 'disabled',
  ERROR: 'error',
} as const

export type PluginLifecyclePhase = typeof PluginLifecyclePhase[keyof typeof PluginLifecyclePhase]

export interface PluginManifest {
  id: string
  name: string
  description: string
  version: string
  author: string
  minSolFlowVersion?: string
  category: CategoryId
  defaultEnabled: boolean
  disableable: boolean
  dependencies?: string[]
  icon?: string
}

export interface PluginSetting {
  key: string
  label: string
  type: 'boolean' | 'string' | 'number' | 'select' | 'color'
  description?: string
  defaultValue: unknown
  options?: Array<{ value: string | number; label: string }>
  min?: number
  max?: number
}

export interface TabDefinition {
  type: string
  title: string
  component: React.ComponentType
  icon?: string
}

export interface CommandItem {
  id: string
  label: string
  description?: string
}

export interface SubSearchConfig {
  placeholder: string
  getItems: () => CommandItem[]
  onSelect: (item: CommandItem) => void
  filter?: (items: CommandItem[], query: string) => CommandItem[]
}

export interface CommandDefinition {
  id: string
  label: string
  description?: string
  enabled?: boolean
  action?: () => void
  subSearch?: SubSearchConfig
  keepOpen?: boolean
}

export interface PluginContext {
  pluginId: string
  emitEvent: <T>(eventType: string, payload?: T) => void
  onEvent: <T>(eventType: string, callback: (payload: T) => void) => () => void
  getEventBus: () => { on: <T>(event: string, callback: (data: T) => void) => () => void; emit: <T>(event: string, data?: T) => void }
  React: typeof React
  ReactDOM: typeof import('react-dom/client')
  registerStoreListeners: (cleanup: () => void) => void
  getPluginStore: <T>(pluginId: string) => StoreApi<T> | null
  getPluginAPI: <T>(targetPluginId: string) => T | null
  log: (message: string, data?: unknown) => void
  registerTab: (tabDef: TabDefinition) => void
  registerCommand: (command: CommandDefinition) => void
  cssInject: (css: string | string[]) => void
}

export interface PluginLifecycle {
  onInit?: (context: PluginContext) => void | Promise<void>
  onEnable?: (context: PluginContext) => void | Promise<void>
  onDisable?: (context: PluginContext) => void | Promise<void>
  onCleanup?: (context: PluginContext) => void | Promise<void>
}

export interface PluginDefinition<TStoreState = unknown, TPublicAPI = unknown> {
  manifest: PluginManifest
  createStore?: () => StoreApi<TStoreState>
  lifecycle: PluginLifecycle
  settings?: PluginSetting[]
  SettingsComponent?: React.ComponentType<{ pluginId: string }>
  events?: Record<string, string>
  createPublicAPI?: (context: PluginContext, store: StoreApi<TStoreState>) => TPublicAPI
}

export interface PluginInstance<TStoreState = unknown, TPublicAPI = unknown> {
  definition: PluginDefinition<TStoreState, TPublicAPI>
  phase: PluginLifecyclePhase
  store: StoreApi<TStoreState> | null
  publicAPI: TPublicAPI | null
  error?: Error
}