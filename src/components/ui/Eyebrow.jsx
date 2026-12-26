/** Small uppercase mono label that sits above headings, e.g. "[ Pricing ]". */
export default function Eyebrow({ as: Tag = 'p', className = '', children }) {
  return <Tag className={`t m-0 font-label text-sm uppercase ${className}`}>{children}</Tag>
}
