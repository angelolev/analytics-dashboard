import type { DateRange } from '../../types'

interface Props {
  active: DateRange
  onSelect: (range: DateRange) => void
  onCustom?: (start: string, end: string) => void
}

const presets: { value: DateRange; label: string }[] = [
  { value: '7d', label: '7 días' },
  { value: '30d', label: '30 días' },
  { value: '90d', label: '90 días' },
]

export default function DateFilter({ active, onSelect }: Props) {
  return (
    <div className="flex items-center gap-1.5">
      {presets.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onSelect(value)}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
            active === value
              ? 'bg-accent text-white shadow-accent-glow'
              : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
