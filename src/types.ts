export interface PluginManifest {
  id: string
  name: string
  description: string
  version: string
  author: string
  category: 'core' | 'feature' | 'integration' | 'experimental'
  defaultEnabled: boolean
  disableable: boolean
  dependencies?: string[]
  minSolFlowVersion?: string
}

export interface PluginLifecycle {
  onInit?: (context: PluginContext) => void | Promise<void>
  onEnable?: (context: PluginContext) => void | Promise<void>
  onDisable?: (context: PluginContext) => void | Promise<void>
  onCleanup?: (context: PluginContext) => void | Promise<void>
}

export interface PluginContext {
  emitEvent: <T>(eventType: string, payload?: T) => void
  onEvent: <T>(eventType: string, callback: (payload: T) => void) => () => void
  registerStoreListeners: (cleanup: () => void) => void
  getPluginStore: <T>(pluginId: string) => unknown
  getPluginAPI: <T>(pluginId: string) => T | null
  log: (message: string, data?: unknown) => void
  registerTab: (tabDef: unknown) => void
  registerCommand: (command: CommandDefinition) => void
}

export interface CommandDefinition {
  id: string
  label: string
  description?: string
  enabled?: boolean
  action?: () => void
  subSearch?: SubSearchConfig
}

export interface SubSearchConfig {
  placeholder: string
  getItems: () => CommandItem[]
  onSelect: (item: CommandItem) => void
  filter?: (items: CommandItem[], query: string) => CommandItem[]
}

export interface CommandItem {
  id: string
  label: string
  description?: string
}

export interface PluginDefinition<TStoreState = unknown, TPublicAPI = unknown> {
  manifest: PluginManifest
  createStore?: () => unknown
  lifecycle: PluginLifecycle
  settings?: unknown[]
  createPublicAPI?: (context: PluginContext, store: unknown) => TPublicAPI
}
