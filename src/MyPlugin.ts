import type { PluginDefinition } from './types'
import { SampleTab } from './components/SampleTab'

export const MyPlugin: PluginDefinition = {
  manifest: {
    id: 'sample.my-plugin',
    name: 'Sample Plugin',
    description: 'A sample plugin demonstrating commands and React hooks',
    version: '1.0.0',
    author: 'SolFlow',
    category: 'feature',
    defaultEnabled: true,
    disableable: true,
  },

  lifecycle: {
    onEnable: async (context) => {
      context.registerTab({
        type: 'sample-tab',
        title: 'Sample Tab',
        component: (props) => (
          <SampleTab
            {...props}
            useState={context.React.useState}
            useMemo={context.React.useMemo}
          />
        ),
      })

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
