import type { ReactNode } from 'react'
import { privacyNoticeBlocks, type PrivacyBlock } from '@/content/privacy/notice'

const linkClassName =
  'text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent'

function linkify(text: string): ReactNode[] {
  const pattern = /([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|\+506 8517 4990)/g
  const nodes: ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null
  let key = 0

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index))
    const token = match[0]
    if (token.includes('@')) {
      nodes.push(
        <a key={key} href={`mailto:${token}`} className={linkClassName}>
          {token}
        </a>,
      )
    } else {
      nodes.push(
        <a key={key} href="tel:+50685174990" className={linkClassName}>
          {token}
        </a>,
      )
    }
    lastIndex = match.index + token.length
    key += 1
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex))
  return nodes
}

function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g).filter((part) => part !== '')

  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="text-neutral font-semibold">
          {linkify(part.slice(2, -2))}
        </strong>
      )
    }
    return <span key={index}>{linkify(part)}</span>
  })
}

function NoticeBlock({ block }: { block: PrivacyBlock }) {
  if (block.type === 'h2') {
    return (
      <h2 className="text-neutral mt-10 text-xl tracking-tight first:mt-0 md:text-2xl">
        {block.text}
      </h2>
    )
  }

  if (block.type === 'ul') {
    return (
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
        {block.items.map((item) => (
          <li key={item}>
            <InlineText text={item} />
          </li>
        ))}
      </ul>
    )
  }

  if (block.type === 'p') {
    return (
      <p className="mt-4 leading-relaxed">
        <InlineText text={block.text} />
      </p>
    )
  }

  return <h2 className="text-neutral mt-10 text-xl tracking-tight md:text-2xl">{block.text}</h2>
}

const PrivacyNotice = () => {
  const [title, version, ...body] = privacyNoticeBlocks

  if (!title || title.type !== 'h1' || !version || version.type !== 'p') {
    throw new Error('Privacy notice is missing its title or version line.')
  }

  return (
    <main lang="es">
      <section className="bg-primary bg-small-glow bg-small-glow-position md:bg-large-glow-position lg:bg-large-glow min-h-[calc(40dvh-4rem)] bg-no-repeat">
        <div className="mx-auto max-w-[1200px] px-4 py-12 md:py-16">
          <h1 className="text-neutral max-w-3xl text-3xl font-bold tracking-tight md:text-4xl">
            {title.text}
          </h1>
          <p className="text-neutral mt-4 max-w-3xl text-base md:text-lg">
            <InlineText text={version.text} />
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-[1200px] px-4 py-12 md:py-16">
        <div className="text-primary-content max-w-3xl text-base">
          {body.map((block, index) => (
            <NoticeBlock key={index} block={block} />
          ))}
        </div>
      </article>
    </main>
  )
}

export default PrivacyNotice
