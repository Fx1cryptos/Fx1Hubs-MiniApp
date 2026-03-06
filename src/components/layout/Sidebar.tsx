import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  Coins, 
  Shirt, 
  Sparkles, 
  Users, 
  Globe, 
  MessageSquare, 
  Twitter, 
  Disc, 
  Youtube,
  Search,
  Wallet,
  LogOut,
  ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const navItems = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Projects', path: '/projects', icon: Sparkles },
  { name: 'NFT Marketplace', path: '/wardrobe', icon: Shirt },
  { name: 'Social Feed', path: '/social', icon: Users },
  { name: 'Tokenomics', path: '/tokenomics', icon: Coins },
  { name: 'Onchain Fashion', path: '/fashion', icon: Star },
  { name: 'Ecosystem', path: '/ecosystem', icon: Globe },
]

const socialLinks = [
  { name: 'X', url: 'https://x.com/fx1_hubs', icon: Twitter },
  { name: 'Telegram', url: 'https://t.me/fx1digitalhub', icon: MessageSquare },
  { name: 'Discord', url: 'https://discord.gg/5hRKNcv4', icon: Disc },
  { name: 'YouTube', url: 'https://youtube.com/@fx1_hubs', icon: Youtube },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/olamide-olayemi-97998937a', icon: Users },
  { name: 'Farcaster', url: 'https://farcaster.xyz/fx1-faucet', icon: Globe },
]

const marketplaceLinks = [
  { name: 'Zora', url: 'https://zora.co/@fx1_hubs' },
  { name: 'Manifold', url: 'https://manifold.xyz/@fx1hubs' },
  { name: 'Foundation', url: 'https://foundation.app/@fx1_hubs' },
  { name: 'Drip.haus', url: 'https://drip.haus/profile/Fx1Hubs' },
]

export function Sidebar() {
  const location = useLocation()
  const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/blink-451505.firebasestorage.app/o/user-uploads%2FKjzHcK7ncVR9d3BhDWL0J7SaxBk1%2FIMG_5845__db65fb11.png?alt=media&token=852b1e33-acba-4fd0-9742-ae034e153472"

  return (
    <aside className="w-64 h-screen flex flex-col glass-morphism border-r border-primary/20 bg-background/50 sticky top-0 z-50">
      <div className="h-24 flex items-center px-6 border-b border-primary/10">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-400/20 blur-xl rounded-full animate-pulse group-hover:bg-cyan-400/40 transition-colors" />
            <img 
              src={LOGO_URL} 
              alt="FX1 Logo" 
              className="w-12 h-12 relative z-10 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)] transition-transform duration-500 group-hover:scale-110" 
            />
          </div>
          <div>
            <h1 className="font-display font-bold text-sm tracking-tighter text-white group-hover:text-cyan-400 transition-colors">FX1 DIGITAL HUBS</h1>
            <p className="text-[9px] text-cyan-400/70 font-bold tracking-[0.2em] uppercase">Multi-Chain Hub</p>
          </div>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8">
        <div className="space-y-2">
          <p className="px-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4">Navigation</p>
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative",
                location.pathname === item.path 
                  ? "bg-primary text-white shadow-lg primary-glow" 
                  : "text-muted-foreground hover:bg-primary/10 hover:text-primary"
              )}
            >
              <item.icon className={cn("w-5 h-5", location.pathname === item.path ? "text-white" : "text-primary/70 group-hover:text-primary")} />
              <span className="font-medium text-sm">{item.name}</span>
              {location.pathname === item.path && (
                <div className="absolute right-3 w-1.5 h-1.5 rounded-full bg-accent gold-glow" />
              )}
            </Link>
          ))}
        </div>

        <div className="space-y-2">
          <p className="px-2 text-[10px] font-bold text-cyan-400/50 uppercase tracking-widest mb-4">Ecosystem</p>
          {marketplaceLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3 py-2 rounded-xl text-white/50 hover:bg-white/5 hover:text-white transition-colors group"
            >
              <span className="font-medium text-sm">{link.name}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-30 group-hover:opacity-100 transition-opacity" />
            </a>
          ))}
        </div>

        <div className="space-y-2">
          <p className="px-2 text-[10px] font-bold text-cyan-400/50 uppercase tracking-widest mb-4">Community</p>
          {socialLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3 py-2 rounded-xl text-muted-foreground hover:bg-primary/5 hover:text-primary transition-colors group"
            >
              <div className="flex items-center gap-3">
                <link.icon className="w-5 h-5 text-primary/50 group-hover:text-primary transition-colors" />
                <span className="font-medium text-sm">{link.name}</span>
              </div>
              <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-primary/10 bg-primary/5">
        <div className="flex items-center gap-3 p-2">
          <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center border border-accent/30">
            <Coins className="w-4 h-4 text-accent" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-muted-foreground uppercase">$FDH HUB</p>
            <p className="text-xs font-bold text-primary">0.00 FDH</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
