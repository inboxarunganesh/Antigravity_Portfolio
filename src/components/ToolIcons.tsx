import type { ToolkitItem } from '../data/portfolio'

interface ToolIconProps {
  id: ToolkitItem['id']
  size?: number
  className?: string
}

export function ToolIcon({ id, size = 20, className }: ToolIconProps) {
  switch (id) {
    case 'notion':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M4.46 4.21c.71.58.98.53 2.31.44l12.55-.75c.26 0 .04-.27-.04-.31L17.2 2.09c-.4-.31-.94-.67-1.96-.58L3.09 2.4c-.45.04-.53.27-.36.44l1.73 1.37Zm.76 2.98v13.24c0 .71.36.98 1.15.93l13.79-.8c.8-.04.89-.53.89-1.11V6.31c0-.58-.22-.89-.71-.84l-14.41.84c-.53.04-.71.31-.71.88Zm13.56.71c.09.4 0 .8-.4.84l-.67.13v9.78c-.58.31-1.11.49-1.56.49-.71 0-.89-.22-1.42-.89l-4.36-6.84v6.62l1.38.31s0 .8-.1.8l-3.82.22c-.11-.22 0-.78.38-.87l1-.27V9.46L7.78 9.35c-.09-.4.13-.98.76-1.02l4.09-.27 4.53 6.93V9.04l-1.15-.13c-.09-.49.27-.84.71-.89l3.06-.18Z" />
        </svg>
      )

    case 'claude':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" className={className} aria-hidden="true">
          <path d="M12 2.5v19M2.5 12h19M5.3 5.3l13.4 13.4M18.7 5.3L5.3 18.7" />
          <path d="M8.3 3.2l7.4 17.6M20.8 8.3L3.2 15.7" strokeWidth="1.5" opacity="0.65" />
        </svg>
      )

    case 'antigravity':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3.5L4.8 19.5c2.2-1.7 4.7-2.6 7.2-2.6s5 .9 7.2 2.6L12 3.5Z" />
          <circle cx="12" cy="11.5" r="2.1" fill="currentColor" stroke="none" />
        </svg>
      )

    case 'chatgpt':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3.5a4.2 4.2 0 0 1 3.7 2.2 4.2 4.2 0 0 1 4.4 5.5 4.2 4.2 0 0 1-1.9 5.5 4.2 4.2 0 0 1-6.2 2.8 4.2 4.2 0 0 1-5.8-3.4 4.2 4.2 0 0 1 1.4-6.4A4.2 4.2 0 0 1 12 3.5Z" />
          <path d="M12 7.2l4.1 2.4v4.8L12 16.8l-4.1-2.4V9.6L12 7.2Z" />
        </svg>
      )

    case 'git':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M10.8 2.8a1.7 1.7 0 0 1 2.4 0l8 8a1.7 1.7 0 0 1 0 2.4l-8 8a1.7 1.7 0 0 1-2.4 0l-8-8a1.7 1.7 0 0 1 0-2.4l8-8Z" />
          <circle cx="12" cy="8.5" r="1.4" fill="currentColor" />
          <circle cx="12" cy="15.5" r="1.4" fill="currentColor" />
          <circle cx="16" cy="12" r="1.4" fill="currentColor" />
          <path d="M12 9.9v4.2M13.2 9.5l1.9 1.6" />
        </svg>
      )

    case 'wordpress':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.2" />
          <path d="M6.3 8.8l3.2 8.7 2.5-6.6 2.5 6.6 3.2-8.7" />
          <path d="M5.2 8.8h2.6M10.6 8.8h2.8M16.4 8.8h2.3" />
        </svg>
      )

    case 'vercel':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 4L21 20H3L12 4Z" />
        </svg>
      )

    case 'vscode':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M16.8 3.5L20.5 5.2v13.6l-3.7 1.7-9.6-8.5 9.6-8.5Z" />
          <path d="M16.8 3.5v17M3.5 9.1L10.5 14l-7 1.9V9.1Z" opacity="0.7" />
        </svg>
      )

    case 'jira':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M20.3 11.2L12.8 3.7 12 2.9 6.3 8.6l-2.6 2.6a1.1 1.1 0 0 0 0 1.6l5.2 5.2L12 21.1l5.7-5.7.1-.1 2.5-2.5a1.1 1.1 0 0 0 0-1.6ZM12 14.8L9.2 12 12 9.2l2.8 2.8L12 14.8Z" />
        </svg>
      )
  }
}
