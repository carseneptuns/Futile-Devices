
import { Eraser, PenLine, Redo2, Trash, Type, Undo2 } from 'lucide-react'

const COLORS = [
  { value: '#164F9C', name: 'Summer blue' },
  { value: '#2b2620', name: 'Ink' },
  { value: '#A23B2A', name: 'Terracotta' },
  { value: '#71804A', name: 'Olive' },
  { value: '#D18A36', name: 'Apricot' },
]

const TOOLS = [
  { key: 'write', label: 'Write', Icon: Type },
  { key: 'pen', label: 'Draw', Icon: PenLine },
  { key: 'eraser', label: 'Erase', Icon: Eraser },
]

const buttonBase =
  'inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold transition-all duration-200'

export default function DrawingToolbar({
  tool,
  setTool,
  color,
  setColor,
  size,
  setSize,
  history,
  dispatch,
  background,
  setBackground,
}) {
  return (
    <div className="w-full">
      <div className="flex flex-col gap-5">

        {/* MAIN CONTROLS */}
        <div className="flex flex-wrap items-center justify-between gap-5">

          {/* TOOLS */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#164F9C]/45">
              Tools
            </span>

            <div
              role="group"
              aria-label="Tool"
              className="flex items-center gap-1 rounded-full border border-[#164F9C]/15 bg-[#FFF9DC] p-1"
            >
              {TOOLS.map(({ key, label, Icon }) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={tool === key}
                  onClick={() => setTool(key)}
                  className={`${buttonBase} rounded-full ${
                    tool === key
                      ? 'bg-[#164F9C] text-[#FFF9DC] shadow-sm'
                      : 'text-[#164F9C]/65 hover:bg-[#F3E64D]/60 hover:text-[#164F9C]'
                  }`}
                >
                  <Icon aria-hidden="true" className="size-4" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* HISTORY */}
          <div className="flex items-center gap-1">
            <span className="mr-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#164F9C]/45">
              History
            </span>

            <button
              type="button"
              title="Undo"
              aria-label="Undo drawing"
              disabled={!history.past.length}
              onClick={() => dispatch({ type: 'undo' })}
              className="flex size-9 items-center justify-center rounded-full border border-[#164F9C]/15 text-[#164F9C] transition hover:bg-[#F3E64D] disabled:cursor-not-allowed disabled:opacity-25"
            >
              <Undo2 className="size-4" />
            </button>

            <button
              type="button"
              title="Redo"
              aria-label="Redo drawing"
              disabled={!history.future.length}
              onClick={() => dispatch({ type: 'redo' })}
              className="flex size-9 items-center justify-center rounded-full border border-[#164F9C]/15 text-[#164F9C] transition hover:bg-[#F3E64D] disabled:cursor-not-allowed disabled:opacity-25"
            >
              <Redo2 className="size-4" />
            </button>

            <button
              type="button"
              title="Clear drawing"
              aria-label="Clear drawing"
              disabled={!history.present.length}
              onClick={() => dispatch({ type: 'clear' })}
              className="ml-1 flex size-9 items-center justify-center rounded-full border border-[#A23B2A]/25 text-[#A23B2A] transition hover:bg-[#A23B2A] hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
            >
              <Trash className="size-4" />
            </button>
          </div>
        </div>

        <div className="h-px bg-[#164F9C]/10" />

        {/* SECONDARY CONTROLS */}
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">

          {/* COLORS */}
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#164F9C]/45">
              Ink
            </span>

            <div role="group" aria-label="Pen colour" className="flex items-center gap-3">
              {COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  title={c.name}
                  aria-label={c.name}
                  aria-pressed={color === c.value}
                  onClick={() => {
                    setColor(c.value)
                    setTool('pen')
                  }}
                  className={`flex size-7 items-center justify-center rounded-full transition ${
                    color === c.value
                      ? 'ring-2 ring-[#164F9C] ring-offset-[3px] ring-offset-[#FFF9DC]'
                      : 'hover:scale-110'
                  }`}
                  style={{ background: c.value }}
                >
                  {color === c.value && (
                    <span className="size-1.5 rounded-full bg-white" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* BRUSH SIZE */}
          <label className="flex min-w-48 items-center gap-3">
            <span className="whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.2em] text-[#164F9C]/45">
              Brush size
            </span>

            <input
              type="range"
              min="1"
              max="18"
              value={size}
              onChange={(event) => setSize(Number(event.target.value))}
              className="h-1 min-w-20 flex-1 cursor-pointer accent-[#164F9C]"
            />

            <span className="w-5 text-right font-mono text-xs tabular-nums text-[#164F9C]">
              {size}
            </span>
          </label>

          {/* PAPER */}
          <label className="flex items-center gap-3">
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#164F9C]/45">
              Paper
            </span>

            <select
              value={background}
              onChange={(event) => setBackground(event.target.value)}
              className="cursor-pointer border-b border-[#164F9C]/35 bg-transparent px-2 py-2 text-xs font-semibold text-[#164F9C] outline-none transition hover:border-[#164F9C] focus:border-[#164F9C]"
            >
              <option value="ruled">Ruled</option>
              <option value="grid">Grid</option>
              <option value="plain">Plain</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  )
}
