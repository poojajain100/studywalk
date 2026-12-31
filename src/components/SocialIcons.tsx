export function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function XIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function PinterestIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.243 2.64 7.868 6.364 9.32-.087-.79-.166-2.005.035-2.867.181-.778 1.17-4.96 1.17-4.96s-.298-.597-.298-1.48c0-1.387.804-2.423 1.805-2.423.851 0 1.262.639 1.262 1.404 0 .856-.545 2.136-.826 3.321-.235.993.498 1.802 1.477 1.802 1.772 0 3.134-1.869 3.134-4.566 0-2.388-1.716-4.057-4.167-4.057-2.838 0-4.504 2.128-4.504 4.327 0 .857.33 1.776.742 2.275a.299.299 0 0 1 .069.286c-.076.314-.244.993-.277 1.131-.044.181-.144.22-.333.132-1.242-.578-2.018-2.393-2.018-3.852 0-3.136 2.279-6.017 6.571-6.017 3.449 0 6.13 2.458 6.13 5.743 0 3.427-2.161 6.185-5.16 6.185-1.008 0-1.956-.524-2.28-1.142l-.62 2.364c-.225.864-.832 1.946-1.239 2.607A10.017 10.017 0 0 0 12.017 22C17.548 22 22.034 17.514 22.034 12.017 22.034 6.486 17.548 2 12.017 2Z" />
    </svg>
  );
}

export function FacebookIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8.25h2.77l.415-3.22H13.5V8.47c0-.932.259-1.568 1.596-1.568h1.706V4.022A22.9 22.9 0 0 0 14.316 3.9c-2.46 0-4.144 1.502-4.144 4.26v2.37H7.39v3.22h2.782V22z" />
    </svg>
  );
}

export function YouTubeIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.936-1.948C17.936 4.78 12 4.78 12 4.78s-5.936 0-7.644.462A2.75 2.75 0 0 0 2.42 7.19C1.96 8.91 1.96 12.5 1.96 12.5s0 3.59.46 5.31a2.75 2.75 0 0 0 1.936 1.948c1.708.462 7.644.462 7.644.462s5.936 0 7.644-.462a2.75 2.75 0 0 0 1.936-1.948c.46-1.72.46-5.31.46-5.31s0-3.59-.46-5.31ZM9.95 15.79V9.21l5.72 3.29z" />
    </svg>
  );
}
