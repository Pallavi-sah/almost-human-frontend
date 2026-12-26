/** A founder: photo, name, role and LinkedIn link. */
export default function TeamMember({ member }) {
  return (
    <div className="flex items-center gap-8">
      <span className="relative block size-16 flex-none overflow-hidden bg-line">
        <img src={member.photo} alt={member.name} loading="lazy" className="size-full object-cover" />
      </span>
      <div className="flex flex-col gap-[18px] whitespace-nowrap text-ink">
        <span className="t font-editorial text-2xl font-extralight leading-6">{member.name}</span>
        <span className="flex items-start gap-6 text-sm">
          <span className="t uppercase leading-6">{`[ ${member.role} ]`}</span>
          <a href={member.href} target="_blank" rel="noopener" className="t leading-4 underline hover:opacity-60">
            LinkedIn ↗︎
          </a>
        </span>
      </div>
    </div>
  )
}
