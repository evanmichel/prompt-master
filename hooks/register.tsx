import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

const draft = atom({ plugin: 'prompt-master', key: 'draft' } as const, '')
const isBusy = atom({ plugin: 'prompt-master', key: 'isBusy' } as const, false)
const original = atom({ plugin: 'prompt-master', key: 'original' } as const, null)

const MODEL = 'sonnet'

const SYSTEM = `You are Prompt Master. You rewrite a person's rough prompt into a clear, effective prompt they will send to Claude, an AI assistant.

Rewrite it so that it:
- States the goal plainly up front.
- Keeps every specific detail, name, file, number and constraint the person gave, and their intent and voice.
- Adds structure where it helps: relevant context, constraints, the desired output format, and what a good result looks like.
- Asks Claude to check its understanding or ask a question where the request is genuinely ambiguous, rather than guessing.

Rules:
- Never invent facts, requirements or details the person did not give.
- Keep it proportionate: a short request stays fairly short.
- Write it in the first person, as the person speaking to Claude.
- Output ONLY the rewritten prompt. No preamble, no explanation, no quotes or code fences around it.`

async function rewrite($: EngineInterface): Promise<string> {
  if (await read($, isBusy)) {
    return 'Prompt master is already rewriting.'
  }

  const box = await $.prompt.read()
  const rough = box.text.trim()

  if (rough === '') {
    $.ui.toast('Type a rough prompt first, then click Prompt master.')

    return 'Nothing to rewrite: the prompt box is empty.'
  }

  await update($, isBusy, () => true)
  $.ui.status('Prompt master: rewriting…')

  try {
    const r = await $.model.complete({
      model: MODEL,
      system: SYSTEM,
      prompt: `Rewrite this rough prompt:\n\n<rough_prompt>\n${rough}\n</rough_prompt>`,
    })

    const better = r.isAnswered ? r.text.trim() : ''

    if (better === '') {
      const why = r.isAnswered ? 'empty reply' : r.reason
      $.ui.toast(`Prompt master couldn't rewrite it (${why}). Your draft is unchanged.`)

      return `Rewrite failed: ${why}.`
    }

    await update($, original, () => box.text)
    await $.prompt.fill({ text: better, mode: 'replace' })
    await update($, draft, () => better)

    return 'Prompt rewritten. Review it in the prompt box, then press Enter to send.'
  } finally {
    await update($, isBusy, () => false)
    $.ui.status(undefined)
  }
}

async function undo($: EngineInterface): Promise<void> {
  const before = await read($, original)

  if (before === null) {
    return
  }

  await $.prompt.fill({ text: before, mode: 'replace' })
  await update($, draft, () => before)
  await update($, original, () => null)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'prompt-master',
      description: 'Rewrite the draft in the prompt box into a clearer prompt',
    })

    return next(e)
  })

  on('command.run', { command: 'prompt-master' }, async $ => ({
    text: await rewrite($),
  }))

  // Keep the draft in state so the band redraws as the person types.
  on('prompt.change', async ($, e, next) => {
    await update($, draft, () => e.text)

    return next(e)
  })

  // Once the prompt is sent, there's nothing left to undo.
  on('prompt.submit', async ($, e, next) => {
    void update($, original, () => null).catch(() => {})
    void update($, draft, () => '').catch(() => {})

    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey || e.props.isWorking) {
      return next(e)
    }

    // Always shown: the desktop app doesn't report typing to mods, so the draft
    // is read when the button is pressed instead.
    const busy = await read($, isBusy)
    const before = await read($, original)

    const { Box, Button, Text } = $.ui.resolve(e)

    if (busy) {
      return (
        <Box>
          <Text dimColor>✨ Prompt master is rewriting your prompt…</Text>
        </Box>
      )
    }

    return (
      <Box gap={1}>
        <Button
          key="prompt-master"
          variant="primary"
          label="✨ Prompt master"
          onPress={() => rewrite($)}
        />
        {before !== null && (
          <Button key="prompt-master-undo" label="Undo" onPress={() => undo($)} />
        )}
      </Box>
    )
  })
}
