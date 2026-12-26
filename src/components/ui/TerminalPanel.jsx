// Catppuccin colour themes; the `.tc` token classes in index.css read these variables.
const themes = {
  mocha:
    '[--bg:#141414] [--tx:#cdd6f4] [--sub:#a6adc8] [--ov:#7f849c] [--mauve:#c3a6f2] [--peach:#fab387] [--blue:#89b4fa] [--yellow:#f9e2af] [--green:#a6e3a1] [--teal:#94e2d5] [--sky:#89dceb] [--flag:#f2cdcd] [--cur:#b4befe]',
  macchiato:
    '[--bg:#1a1d34] [--tx:#cad3f5] [--sub:#a5adcb] [--ov:#8087a2] [--mauve:#c6a0f6] [--peach:#f5a97f] [--blue:#8aadf4] [--yellow:#eed49f] [--green:#a6da95] [--teal:#8bd5ca] [--sky:#91d7e3] [--flag:#f0c6c6] [--cur:#f4dbd6]',
  latte:
    '[--bg:#f5f5f7] [--tx:#4c4f69] [--sub:#6c6f85] [--ov:#8c8fa1] [--mauve:#9358e0] [--peach:#fe640b] [--blue:#1e66f5] [--yellow:#df8e1d] [--green:#40a02b] [--teal:#179299] [--sky:#04a5e5] [--flag:#dd7878] [--cur:#4c4f69]',
}

/**
 * Decorative terminal text. `html` is pre-highlighted markup (see data files); set the font size and line height
 * with `--tfs` and `--tlh` in `className`, along with the panel's position and padding.
 */
export default function TerminalPanel({ html, theme, className = '', ref }) {
  return (
    <pre
      ref={ref}
      aria-hidden="true"
      className={`tc m-0 box-border overflow-hidden whitespace-pre bg-[var(--bg)] font-label text-[var(--tx)] [font-size:var(--tfs)] [line-height:var(--tlh)] ${themes[theme]} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
