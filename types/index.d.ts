export type Draft = string

declare module 'claude-code' {
  interface PluginState {
    'prompt-master': {
      draft: Draft
      isBusy: boolean
      original: string | null
    }
  }
}
