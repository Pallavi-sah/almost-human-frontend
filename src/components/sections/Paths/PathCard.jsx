import Button from '../../ui/Button'

/** One of the two "ways to build with us": headline, copy and a link. */
export default function PathCard({ path, className = '', titleClassName = '', style }) {
  return (
    <article className={`box-border flex flex-col items-center bg-white text-center text-charcoal ${className}`} style={style}>
      <h3 className={`t m-0 font-editorial font-extralight ${titleClassName}`}>{path.title}</h3>
      <p className="t m-0 text-xl font-light leading-8">{path.copy}</p>
      <Button href={path.href} icon="/assets/tw/arrow.svg">
        Learn more
      </Button>
    </article>
  )
}
