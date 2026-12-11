import { expect, test } from 'claude-code/testing'

const BAND = {
  plugin: 'prompt-master',
  component: 'AbovePrompt',
  surface: 'desktop',
  props: {
    hasSurvey: false,
    isCollapsed: false,
    isWorking: false,
    maxRows: 10,
    columns: 80,
    scroll: { offset: 0, bodyRows: 10 },
  },
} as const

test('the button shows even before anything is typed', async $ => {
  const ui = await $.ui.mount(BAND)

  expect((await ui.find({ type: 'Button', key: 'prompt-master' })) !== undefined).toBe(true)
  await ui.unmount()
})

test('a click rewrites the draft, and Undo puts it back', async ($, on) => {
  let box = 'fix my code its broken'
  const fills: string[] = []

  on('prompt.read', () => ({ value: { text: box, cursor: box.length } }))
  on('prompt.fill', (_, e) => {
    box = e.text
    fills.push(e.text)

    return { isFilled: true, text: box, cursor: box.length }
  })
  on('model.complete', () => ({
    value: { isAnswered: true, text: 'Please help me fix a bug in my code.' },
  }))
  on('prompt.change', (_, e) => e)
  on('ui.status', () => ({ value: undefined }))

  await $.prompt.change({ text: box, cursor: box.length, origin: { kind: 'composer' } })

  const ui = await $.ui.mount(BAND)
  await ui.press({ key: 'prompt-master' })

  expect(fills[0]).toBe('Please help me fix a bug in my code.')

  await ui.press({ key: 'prompt-master-undo' })
  expect(fills[1]).toBe('fix my code its broken')
  await ui.unmount()
})
