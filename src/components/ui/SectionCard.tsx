interface Props {
  title?: string
  children: React.ReactNode
  className?: string
  titleRight?: React.ReactNode
}

export default function SectionCard({ title, children, className = '', titleRight }: Props) {
  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-5 ${className}`}>
      {title && (
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
          {titleRight}
        </div>
      )}
      {children}
    </div>
  )
}
