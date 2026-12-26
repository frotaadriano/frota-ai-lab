const paths = {
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5',
  moon: 'M21 13a9 9 0 1 1-10-10A8 8 0 0 0 21 13Z',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  diagonal: 'M5 19 19 5M6 5h13v13',
  user: 'M20 21v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
  brain: 'M12 5a3 3 0 0 0-6 0v.5A4 4 0 0 0 3.5 12 4.5 4.5 0 0 0 5 19a3.6 3.6 0 0 0 7-.6V5Zm0 0a3 3 0 0 1 6 0v.5a4 4 0 0 1 2.5 6.5 4.5 4.5 0 0 1-1.5 7 3.6 3.6 0 0 1-7-.6M6 5c0 1.5.6 2.4 1.6 3M18 5c0 1.5-.6 2.4-1.6 3M3.5 12l1.7-.6M20.5 12l-1.7-.6M12 10c0 2.3-1.3 3.7-3.3 4.2m3.3-4.2c0 2.3 1.3 3.7 3.3 4.2',
  layers: 'm12 2 10 5-10 5L2 7l10-5Zm-10 10 10 5 10-5M2 17l10 5 10-5',
  workflow: 'M3 3h6v6H3zM15 15h6v6h-6zM3 15h6v6H3zM9 6h6a3 3 0 0 1 3 3v6M6 9v6',
  close: 'm5 5 14 14M19 5 5 19',
  menu: 'M3 6h18M3 12h18M3 18h18',
  clock: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0ZM12 6.5V12l3.5 2',
}

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
