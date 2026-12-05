import type { PropsWithChildren } from 'react'

interface ContainerProps {
  className?: string
}

/** Limita a largura do conteúdo e centraliza — usado em todas as seções. */
export function Container({ className = '', children }: PropsWithChildren<ContainerProps>) {
  return <div className={`mx-auto w-full max-w-6xl px-6 ${className}`}>{children}</div>
}
