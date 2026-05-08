import { motion } from 'framer-motion'

export default function Footer() {
  const links = {
    Studio: ['About', 'Philosophy', 'Artists', 'Awards'],
    Classes: ['Hip Hop', 'Contemporary', 'Bollywood', 'Salsa', 'Breaking'],
    Visit: ['Schedule', 'Pricing', 'Book Trial', 'Contact'],
    Connect: ['Instagram', 'YouTube', 'Facebook', 'Spotify'],
  }

  return (
    <footer
      className="relative w-full overflow-hidden isolate-layer pt-20 pb-10"
      style={{
        background: '#070605',
        borderTop: '1px solid rgba(200,132,58,0.1)'
      }}
    >
      <div className="px-6 md:px-12 lg:px-16 max-w-screen-2xl mx-auto">
        {/* Top: Logo + tagline */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 mb-16 pb-16"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
          <div className="max-w-xs">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 border border-amber-500 flex items-center justify-center">
                <span className="font-display text-amber-500 text-lg leading-none">M</span>
              </div>
              <div>
                <p className="font-display text-white tracking-widest text-base leading-none">MVMT</p>
                <p className="text-[9px] tracking-[0.3em] text-amber-500/70 leading-none mt-1">UNDERGROUND MOVEMENT STUDIO</p>
              </div>
            </div>
            <p className="font-editorial italic text-white/30 text-sm leading-relaxed">
              Where movement becomes identity. Mumbai's premier dance studio since 2012.
            </p>
          </div>

          {/* Links grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {Object.entries(links).map(([category, items]) => (
              <div key={category}>
                <p className="text-[9px] tracking-[0.3em] uppercase text-amber-400/60 mb-4 font-medium">
                  {category}
                </p>
                <ul className="space-y-2.5">
                  {items.map(item => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-xs text-white/30 hover:text-white/70 transition-colors duration-300 tracking-wider"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Big logo watermark */}
        <div
          className="font-display text-white/[0.02] leading-none text-center select-none mb-10 overflow-hidden"
          style={{ fontSize: 'clamp(5rem, 20vw, 16rem)' }}
        >
          MVMT
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6"
          style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
        >
          <p className="text-[10px] tracking-[0.2em] uppercase text-white/20">
            © 2024 MVMT Studio. All rights reserved.
          </p>
          <p className="text-[10px] tracking-[0.2em] uppercase text-white/20">
            Mumbai, Maharashtra, India
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map(item => (
              <a
                key={item}
                href="#"
                className="text-[10px] tracking-[0.15em] uppercase text-white/20 hover:text-white/50 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
