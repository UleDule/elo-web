// Ikonene i de tegnede app-skjermene. Appen bruker Material-ikoner (Apache 2.0),
// og dette er de samme formene. Størrelse og plass settes med className.

type IconProps = { className?: string; style?: React.CSSProperties }

function Icon({ d, className, style }: IconProps & { d: string }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export const ChevronIcon = (p: IconProps) => <Icon {...p} d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z" />

export const TuneIcon = (p: IconProps) => (
  <Icon
    {...p}
    d="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z"
  />
)

export const TrophyIcon = (p: IconProps) => (
  <Icon
    {...p}
    d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"
  />
)

export const PeopleIcon = (p: IconProps) => (
  <Icon
    {...p}
    d="M12 12.2a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2zm-6.6.6a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6zm13.2 0a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6zM12 13.6c-2.6 0-5.2 1.3-5.2 3.2V18h10.4v-1.2c0-1.9-2.6-3.2-5.2-3.2zm-6.9.5C3 14.2 1 15.2 1 16.7V18h4.3v-1.2c0-1 .5-1.9 1.3-2.6-.5-.1-1-.1-1.500-.1zm13.800 0c-.5 0-1 0-1.500.1.8.7 1.300 1.600 1.300 2.600V18H23v-1.300c0-1.500-2-2.500-4.100-2.600z"
  />
)

export const HistoryIcon = (p: IconProps) => (
  <Icon
    {...p}
    d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"
  />
)

export const BarsIcon = (p: IconProps) => <Icon {...p} d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z" />

export const ShareIcon = (p: IconProps) => (
  <Icon
    {...p}
    d="M16 5l-1.42 1.42-1.59-1.59V16h-1.98V4.83L9.420 6.420 8 5l4-4 4 4zm4 5v11c0 1.100-.900 2-2 2H6a2 2 0 0 1-2-2V10c0-1.110.890-2 2-2h3v2H6v11h12V10h-3V8h3a2 2 0 0 1 2 2z"
  />
)

export const CloudIcon = (p: IconProps) => (
  <Icon
    {...p}
    d="M19.35 10.040A7.490 7.490 0 0 0 12 4C9.110 4 6.600 5.640 5.350 8.040A5.994 5.994 0 0 0 0 14c0 3.310 2.690 6 6 6h13c2.760 0 5-2.240 5-5 0-2.640-2.050-4.780-4.650-4.960z"
  />
)

export const CheckIcon = (p: IconProps) => <Icon {...p} d="M9 16.170 4.830 12l-1.420 1.410L9 19 21 7l-1.410-1.410z" />

export const ArrowUpIcon = (p: IconProps) => <Icon {...p} d="M4 12l1.410 1.410L11 7.830V20h2V7.830l5.580 5.590L20 12l-8-8-8 8z" />

export const ArrowDownIcon = (p: IconProps) => <Icon {...p} d="M20 12l-1.410-1.410L13 16.170V4h-2v12.170l-5.580-5.590L4 12l8 8 8-8z" />

export const EditIcon = (p: IconProps) => (
  <Icon
    {...p}
    d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
  />
)

export const CloseIcon = (p: IconProps) => (
  <Icon {...p} d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
)

export const LockIcon = (p: IconProps) => (
  <Icon
    {...p}
    d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"
  />
)

export const UndoIcon = (p: IconProps) => (
  <Icon
    {...p}
    d="M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z"
  />
)
