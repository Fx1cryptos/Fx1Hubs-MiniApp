import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Twitter, 
  Disc, 
  Youtube, 
  Github, 
  Linkedin, 
  MessageSquare, 
  Globe,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Zap
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const footerLinks = {
  ecosystem: [
    { name: 'Zora', url: 'https://zora.co/@fx1_hubs' },
    { name: 'Manifold', url: 'https://manifold.xyz/@fx1hubs' },
    { name: 'Foundation', url: 'https://foundation.app/@fx1_hubs' },
    { name: 'Drip.haus', url: 'https://drip.haus/profile/Fx1Hubs' },
    { name: 'ArtStation', url: 'https://fx1hubs.artstation.com' },
  ],
  social: [
    { name: 'X / Twitter', url: 'https://x.com/fx1_hubs', icon: Twitter },
    { name: 'Discord', url: 'https://discord.gg/5hRKNcv4', icon: Disc },
    { name: 'Telegram', url: 'https://t.me/fx1digitalhub', icon: MessageSquare },
    { name: 'Farcaster', url: 'https://farcaster.xyz/fx1-faucet', icon: Globe },
    { name: 'TikTok', url: 'https://www.tiktok.com/@fx1_hubs', icon: Zap },
    { name: 'YouTube', url: 'https://youtube.com/@fx1_hubs', icon: Youtube },
  ],
  legal: [
    { name: 'Privacy Policy', url: '#' },
    { name: 'Terms of Service', url: '#' },
    { name: 'Cookie Policy', url: '#' },
  ]
}

export function Footer() {
  const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/blink-451505.firebasestorage.app/o/user-uploads%2FKjzHcK7ncVR9d3BhDWL0J7SaxBk1%2FIMG_5845__db65fb11.png?alt=media&token=852b1e33-acba-4fd0-9742-ae034e153472"

  return (
    <footer className="bg-background/80 backdrop-blur-xl border-t border-primary/20 py-16 px-8 relative overflow-hidden circuit-bg">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
        {/* Brand Section */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src={LOGO_URL} 
              alt="FX1 Logo" 
              className="w-12 h-12 relative z-10 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)] transition-transform duration-500 group-hover:scale-110" 
            />
            <div>
              <h2 className="font-display font-bold text-xl tracking-tighter text-white">FX1 DIGITAL HUBS</h2>
              <p className="text-[10px] text-cyan-400 font-bold tracking-[0.2em] uppercase">Multi-Chain Innovation</p>
            </div>
          </Link>
          <p className="text-white/50 text-sm leading-relaxed max-w-xs">
            The world's first multi-chain hub for high-end digital fashion, AI-driven oracles, and decentralized social identity.
          </p>
          <div className="flex items-center gap-3">
            {footerLinks.social.slice(0, 4).map((link) => (
              <a 
                key={link.name} 
                href={link.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-white/50 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/5 transition-all group"
              >
                <link.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            ))}
          </div>
        </div>

        {/* Links Sections */}
        <div>
          <h3 className="font-display font-bold text-white text-sm uppercase tracking-[0.2em] mb-6">Marketplaces</h3>
          <ul className="space-y-4">
            {footerLinks.ecosystem.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/50 hover:text-white text-sm flex items-center gap-2 transition-colors group"
                >
                  <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all text-cyan-400" />
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display font-bold text-white text-sm uppercase tracking-[0.2em] mb-6">Community Hubs</h3>
          <ul className="space-y-4">
            {footerLinks.social.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/50 hover:text-white text-sm flex items-center gap-2 transition-colors group"
                >
                  <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all text-cyan-400" />
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter / Contact */}
        <div className="space-y-6">
          <h3 className="font-display font-bold text-white text-sm uppercase tracking-[0.2em] mb-6">Stay Onchain</h3>
          <div className="p-6 rounded-3xl bg-primary/10 border border-primary/20 space-y-4">
            <p className="text-white/60 text-xs leading-relaxed">
              Get the latest alpha on new $FDH drops and ecosystem projects.
            </p>
            <div className="flex flex-col gap-2">
              <Button className="w-full rounded-xl bg-white text-primary font-bold hover:bg-accent hover:text-accent-foreground transition-all">
                Sign Up for Alpha
              </Button>
              <Button variant="ghost" className="w-full rounded-xl text-white/50 text-xs hover:bg-white/5">
                Contact HQ
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-primary/10 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <p className="text-white/30 text-xs font-medium">
          © 2026 FX1 Digital Hubs. All rights reserved. Built for the Onchain Economy.
        </p>
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 text-white/30">
            <ShieldCheck className="w-4 h-4 text-emerald-500/50" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Base Verified</span>
          </div>
          <div className="flex items-center gap-2 text-white/30">
            <Zap className="w-4 h-4 text-purple-500/50" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Solana Secured</span>
          </div>
        </div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/20 blur-[120px] rounded-full" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-400/10 blur-[120px] rounded-full" />
    </footer>
  )
}
