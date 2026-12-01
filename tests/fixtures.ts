import type { test } from 'claude-code/testing'

type Client = Parameters<Parameters<typeof test>[1]>[0]

// The toggles the old defaults had and the shipped ones do not: tests of those features turn them back.
export const OLD_DEFAULTS = {
  band: true, frame: true, tldr: true, notify: true, guard: true, quota: true, abbrev: true, weather: true,
  blast: true, ctxwarn: true, meters: true, statecolor: true, anim: true, splash: true, heatmap: true,
  images: true, secrets: true, budget: true, checkpoints: true, quotaalert: true, autocompact: false,
}

// Sets toggles the way a person does, in the settings tab (`/mods budget` etc. are commands, not toggles).
export async function setToggles($: Client, wanted: Record<string, boolean> = OLD_DEFAULTS) {
  const ui = await $.ui.mount({
    plugin: 'terminal-polish',
    surface: 'terminal',
    component: 'Pane',
    requestId: 'terminal-polish-settings',
    props: { title: 'Cài đặt', isFocused: false, bodyColumns: 70, placement: 'dock', scroll: { offset: 0, bodyRows: 30 }, view: {} },
  })
  for (const [key, on] of Object.entries(wanted)) {
    const shown = (await ui.find({ key: `dot-${key}` }))?.text.includes('◉')
    if (shown !== on) await ui.press({ key: `set-${key}` })
  }
  await ui.unmount()
}
