export default function Marquee() {
  const items = [
    'Hip Hop', '✦', 'Contemporary', '✦', 'Bollywood', '✦',
    'Salsa', '✦', 'Breaking', '✦', 'Waacking', '✦',
    'Hip Hop', '✦', 'Contemporary', '✦', 'Bollywood', '✦',
    'Salsa', '✦', 'Breaking', '✦', 'Waacking', '✦',
  ]

  return (
    <div
      className="w-full overflow-hidden py-4 relative"
      style={{
        borderTop: '1px solid rgba(200,132,58,0.12)',
        borderBottom: '1px solid rgba(200,132,58,0.12)',
        background: 'rgba(200,132,58,0.04)'
      }}
    >
      <div className="marquee-track whitespace-nowrap">
        {items.map((item, i) => (
          <span
            key={i}
            className={`inline-block mx-6 ${
              item === '✦'
                ? 'text-amber-500 text-xs'
                : 'font-display text-white/20 tracking-widest text-sm'
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
