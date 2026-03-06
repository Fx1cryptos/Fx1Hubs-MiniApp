import React from 'react'
import { motion } from 'framer-motion'
import { 
  ArrowUpRight, 
  TrendingUp, 
  Zap, 
  Sparkles, 
  ShieldCheck, 
  Globe,
  ExternalLink,
  ShoppingBag
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const images = [
  "https://v3b.fal.media/files/b/0a8fc2f7/d76bNliOK6Cc3OUBjxaKt_pliWhdTW.png",
  "https://v3b.fal.media/files/b/0a8fc2f7/EV61B_oy-YCfD8HOEK3if_2YCk0A2v.png",
  "https://v3b.fal.media/files/b/0a8fc2f7/P5icAFegqj6fXCgC0B12k_aMPhnUT8.png",
  "https://v3b.fal.media/files/b/0a8fc2f7/Mwnm87JQ0PeBnYuRlQm5I_bzmwBLNM.png"
]

export function HomePage() {
  return (
    <div className="p-8 space-y-12">
      {/* Hero Section */}
      <section className="relative h-[450px] rounded-[2.5rem] overflow-hidden primary-glow">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
        </div>
        
        <div className="relative h-full flex flex-col justify-center px-12 space-y-6 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="bg-cyan-500 text-white glow-cyan border-none px-4 py-1.5 rounded-full font-bold tracking-wider mb-4 uppercase">
              Where Web3 Art & Fashion Come Alive
            </Badge>
            <h1 className="text-6xl font-display font-bold text-white leading-[1.1] tracking-tighter">
              FX1 Digital Hubs — <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-200 text-glow-gold italic">Art, Fashion & NFTs</span>
            </h1>
            <p className="text-white/70 text-xl font-medium max-w-2xl leading-relaxed mt-6">
              Explore a multichain universe where creators, collectors, and innovators build, showcase, and trade digital art, NFT fashion, and blockchain experiences across <span className="text-blue-400 font-bold">Base</span> & <span className="text-purple-400 font-bold">Solana</span>.
            </p>
          </motion.div>

          <motion.div 
            className="flex items-center gap-6 pt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Button size="lg" className="rounded-2xl h-16 px-10 font-display font-bold text-lg primary-glow bg-primary text-white border border-primary/50 hover:bg-primary/80 transition-all">
              Explore NFTs
            </Button>
            <Button size="lg" variant="outline" className="rounded-2xl h-16 px-10 font-display font-bold text-lg bg-white/5 text-white border-white/10 hover:bg-white/10 backdrop-blur-md transition-all">
              Join Community
            </Button>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-white/40 text-xs font-bold uppercase tracking-[0.2em] mt-8 flex items-center gap-3"
          >
            <span className="w-8 h-[1px] bg-white/20" />
            Powered by $FDH Token
            <span className="w-8 h-[1px] bg-white/20" />
          </motion.p>
        </div>

        {/* Floating Token Card */}
        <div className="absolute top-1/2 -translate-y-1/2 right-12 w-80 space-y-4">
          <Card className="glass-morphism border-white/10 text-white p-6 card-hover group cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                  <div className="w-4 h-4 rounded-full bg-blue-500" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-white/50 tracking-widest">BASE FDH</p>
                  <p className="text-lg font-bold">$0.0423</p>
                </div>
              </div>
              <Badge className="bg-emerald-500/20 text-emerald-400 border-none">+12.4%</Badge>
            </div>
            <div className="h-10 w-full bg-white/5 rounded-lg flex items-end gap-1 px-2 py-1">
              {[4, 7, 5, 8, 10, 6, 9, 7, 12].map((h, i) => (
                <div key={i} className="flex-1 bg-accent/50 rounded-sm" style={{ height: `${h * 8}%` }} />
              ))}
            </div>
          </Card>

          <Card className="glass-morphism border-white/10 text-white p-6 card-hover group cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
                  <div className="w-4 h-4 rounded-full bg-purple-500" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-white/50 tracking-widest">SOLANA FDH</p>
                  <p className="text-lg font-bold">$0.0425</p>
                </div>
              </div>
              <Badge className="bg-emerald-500/20 text-emerald-400 border-none">+8.2%</Badge>
            </div>
            <div className="h-10 w-full bg-white/5 rounded-lg flex items-end gap-1 px-2 py-1">
              {[6, 8, 7, 10, 5, 9, 8, 12, 10].map((h, i) => (
                <div key={i} className="flex-1 bg-accent/50 rounded-sm" style={{ height: `${h * 8}%` }} />
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-4 gap-6">
        {[
          { label: 'Total NFT Supply', value: '12,450', icon: Zap, color: 'text-blue-500' },
          { label: 'Global Holders', value: '45.2K', icon: Globe, color: 'text-accent' },
          { label: 'Ecosystem TVL', value: '$8.4M', icon: TrendingUp, color: 'text-emerald-500' },
          { label: 'Creators Active', value: '1,240', icon: Sparkles, color: 'text-purple-500' },
        ].map((stat, i) => (
          <Card key={i} className="border-primary/10 shadow-sm overflow-hidden group hover:border-primary/30 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <div className={cn("p-2.5 rounded-xl bg-primary/5", stat.color)}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold font-display">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Featured Digital Wardrobe */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-display font-bold">Digital Wardrobe</h2>
            <p className="text-muted-foreground">Premium onchain fashion drops and creator collectibles.</p>
          </div>
          <Button variant="ghost" className="text-primary font-bold gap-2 hover:bg-primary/10">
            View All Marketplace <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {images.map((img, i) => (
            <Card key={i} className="border-primary/10 overflow-hidden group card-hover cursor-pointer">
              <div className="aspect-square relative overflow-hidden">
                <img src={img} alt={`Fashion ${i}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <Badge className="bg-black/60 backdrop-blur-md text-white border-none px-2 py-0.5 text-[10px]">
                    #00{i + 124}
                  </Badge>
                  <Badge className="bg-accent text-accent-foreground gold-glow border-none px-2 py-0.5 text-[10px] font-bold">
                    PREMIUM
                  </Badge>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <Button className="w-full rounded-xl bg-white text-primary font-bold hover:bg-accent hover:text-accent-foreground gap-2">
                    <ShoppingBag className="w-4 h-4" />
                    Mint Now
                  </Button>
                </div>
              </div>
              <CardContent className="p-4 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-sm">Imperial Core Jacket</h3>
                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">FX1 SOLHUBS</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-primary">0.85 SOL</p>
                    <p className="text-[10px] text-muted-foreground">≈ $124.50</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ')
}

function ChevronRight(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}
