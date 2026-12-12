import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

const SIZES = [
  { value: '13', label: 'Small' },
  { value: '15', label: 'Normal' },
  { value: '17', label: 'Large' },
  { value: '19', label: 'Larger' },
  { value: '22', label: 'Extra large' },
  { value: '26', label: 'Huge' },
] as const

const DEFAULT = 17

const size = atom({ plugin: 'text-size', key: 'size' } as const, DEFAULT)
const isHidden = atom({ plugin: 'text-size', key: 'isHidden' } as const, false)

async function apply($: EngineInterface, px: number, isLoud = false) {
  if (px === 15) {
    // "Normal": leave the app's own sizes alone.
    await $.theme.clear()
    return
  }
  const lineHeight = Math.min(48, Math.round(px * 1.55))
  try {
    const result = await $.theme.set({
      style: {
        Text: { fontSize: px, lineHeight },
        Heading: { fontSize: Math.min(28, px + 3), lineHeight: Math.min(48, Math.round((px + 3) * 1.4)) },
      },
    })
    if (!result.isDrawn) $.ui.toast(`Text size not applied: ${result.reason}`)
  } catch (error) {
    $.ui.toast(`Text size error: ${String(error)}`)
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const saved = Number((await $.store.get('size')) ?? DEFAULT)
    const px = SIZES.some(s => Number(s.value) === saved) ? saved : DEFAULT
    await update($, size, () => px)
    const hidden = await await$hidden($)
    await update($, isHidden, () => hidden)
    if (px !== 15) await apply($, px)
    await $.command.register({ name: 'textsize', description: 'Show or hide the Text size dropdown' })
    return next(e)
  })

  on('command.run', { command: 'textsize' }, async ($, e, next) => {
    const hidden = !(await read($, isHidden))
    await update($, isHidden, () => hidden)
    await $.store.set('isHidden', hidden)
    return { text: hidden ? 'Text size dropdown hidden. Type /textsize to show it again.' : 'Text size dropdown shown.' }
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey || (await read($, isHidden))) return next(e)
    const current = await read($, size)
    const { Box, Select, Button } = $.ui.resolve(e)
    return (
      <Box>
        <Select
          key="text-size"
          label="Text size: "
          options={SIZES}
          value={String(current)}
          onSelect={async value => {
            const px = Number(value)
            await update($, size, () => px)
            await $.store.set('size', px)
            await apply($, px, true)
          }}
        />
        <Button
          key="hide"
          label="Hide"
          onPress={async () => {
            await update($, isHidden, () => true)
            await $.store.set('isHidden', true)
            $.ui.toast('Type /textsize to bring the Text size dropdown back')
          }}
        />
      </Box>
    )
  })
}

async function await$hidden($: EngineInterface) {
  return (await $.store.get('isHidden')) === true
}
