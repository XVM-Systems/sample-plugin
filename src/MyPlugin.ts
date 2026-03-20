import type { PluginDefinition } from './types'

export const MyPlugin: PluginDefinition = {
  manifest: {
    id: 'sample.my-plugin',
    name: 'Sample Plugin',
    description: 'A sample plugin demonstrating command registration',
    version: '1.0.0',
    author: 'SolFlow',
    category: 'feature',
    defaultEnabled: true,
    disableable: true,
  },

  lifecycle: {
    onEnable: async (context) => {
      context.registerCommand({
        id: 'sample.invoke',
        label: 'MyPlugin: Invoke',
        action: () => {
          window.alert('Welcome developers!')
        },
      })
    },
  },
}
