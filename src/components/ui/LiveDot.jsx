export default function LiveDot({ className = 'size-[1.5em]' }) {
  return (
    <span
      aria-hidden="true"
      className={`relative block flex-none animate-live-core rounded-full ${className}`}
      style={{
        background:
          'radial-gradient(circle, #34A7FF 0 4.29px, rgba(52,167,255,.56) 4.3px 7.14px, rgba(52,167,255,.24) 7.15px 10px, transparent 10.1px)',
      }}
    >
      <span className="absolute inset-0 animate-live-ring rounded-full bg-[#34A7FF] opacity-0" />
      <span className="absolute inset-0 animate-live-ring rounded-full bg-[#34A7FF] opacity-0 [animation-delay:1.2s]" />
    </span>
  )
}
