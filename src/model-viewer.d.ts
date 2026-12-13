import type { DetailedHTMLProps, HTMLAttributes } from 'react'

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string
        alt?: string
        'camera-controls'?: boolean
        'auto-rotate'?: boolean
        'auto-rotate-delay'?: number | string
        'touch-action'?: string
        'shadow-intensity'?: number | string
        'environment-image'?: string
        poster?: string
        loading?: 'eager' | 'lazy' | 'auto'
      }
    }
  }
}
