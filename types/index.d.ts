export type TextSize = number

declare module 'claude-code' {
  interface PluginState {
    'text-size': { size: TextSize; isHidden: boolean }
  }
}
