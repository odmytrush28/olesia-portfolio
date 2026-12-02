import type { ElementType, ReactNode, CSSProperties, HTMLAttributes } from 'react'
import { useInView } from '../hooks/useInView'

type Props = Omit<HTMLAttributes<HTMLElement>, 'className' | 'style' | 'children'> & {
  as?: ElementType
  children: ReactNode
  className?: string
  delay?: number
  style?: CSSProperties
}

/** Fades/slides its content in once it enters the viewport. Extra attributes (id, tabIndex, aria-*) pass through. */
export function Reveal({ as: Tag = 'div', children, className = '', delay = 0, style, ...rest }: Props) {
  const { ref, inView } = useInView<HTMLElement>()
  return (
    <Tag
      {...rest}
      ref={ref}
      className={`reveal${inView ? ' is-visible' : ''} ${className}`.trim()}
      style={{ ...style, ['--delay' as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}
