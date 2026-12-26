import { toolIcons } from '../../../data/approach'

/**
 * Endless row of the tools we build with. Size it with `--tool` (icon size) and position it with `className`,
 * e.g. "[--tool:99px] bottom-[138px]".
 */
export default function ToolsMarquee({ className = '' }) {
  const set = (
    <div className="flex flex-none [&>*]:mr-[calc(var(--tool)*0.4545)] [&>*]:flex-none">
      {toolIcons.map((src) => (
        <img key={src} src={src} alt="" width="88" height="88" className="size-[var(--tool)]" />
      ))}
      <span className="grid size-[var(--tool)] place-items-center rounded-[calc(var(--tool)*0.222)] border-[1.4px] border-white/15">
        <img src="/assets/approach/tool-8.svg" alt="" width="18.225" height="29.333" className="h-[calc(var(--tool)*0.333)] w-[calc(var(--tool)*0.207)]" />
      </span>
    </div>
  )
  return (
    <div className={`absolute inset-x-0 h-[var(--tool)] overflow-hidden ${className}`} aria-hidden="true">
      <div className="flex w-max animate-[marquee_32s_linear_infinite]">
        {set}
        {set}
      </div>
    </div>
  )
}
