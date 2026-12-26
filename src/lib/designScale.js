// The desktop layout is drawn on a 1440 x 912 grid and scaled to the window (see `desk-scale` in index.css).
// 1em on the page root is 16 design pixels, so the scale factor is the root font size divided by 16.

/** Media query for the desktop layout (above 1180px); below it the stacked layouts are used. */
export const DESKTOP_QUERY = '(min-width: 73.8125rem)'

/** Design pixels (1440-wide grid) to real pixels: 1 on a 1440 x 912 window. */
export const getDesignScale = () => {
  const root = document.querySelector('[data-design-root]')
  return root ? parseFloat(getComputedStyle(root).fontSize) / 16 : 1
}
