import React from 'react'
import { motion } from 'framer-motion'
import { 
  Copy, 
  ExternalLink, 
  PieChart as PieChartIcon, 
  BarChart3, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Lock,
  Flame
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'

const tokens = [
  {
    name: '$FDH on Base',
    chain: 'Base',
    address: '0x1f85705d939bb6fa1aebe99d7105adcee75ce380',
    scanUrl: 'https://basescan.org/token/0x1f85705d939bb6fa1aebe99d7105adcee75ce380',
    color: 'bg-blue-500',
    symbol: '🔵'
  },
  {
    name: '$FDH on Solana',
    chain: 'Solana',
    address: '7rihB1YgjpP5M7HpbrqrHqFykdavDiftyEsYYr2qpump',
    scanUrl: 'https://dexscreener.com/solana/7rihB1YgjpP5M7HpbrqrHqFykdavDiftyEsYYr2qpump',
    color: 'bg-purple-500',
    symbol: '🟣'
  }
]

const allocation = [
  { label: 'Ecosystem & Growth', value: 40, color: 'bg-primary' },
  { label: 'Community & Rewards', value: 25, color: 'bg-accent' },
  { label: 'Liquidity & Treasury', value: 20, color: 'bg-emerald-500' },
  { label: 'Creators & Partnerships', value: 15, color: 'bg-purple-500' },
]

export function TokenomicsPage() {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Address copied to clipboard!')
  }

  return (
    <div className="p-8 space-y-12 max-w-7xl mx-auto">
      <div className="space-y-4">
        <h1 className="text-5xl font-display font-bold text-primary">Tokenomics</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          $FDH is the utility & community token at the heart of FX1 Hubs, powering the intersection of NFT-Art and Onchain Fashion.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-8">
        {tokens.map((token, i) => (
          <Card key={i} className="border-primary/10 overflow-hidden group card-hover relative">
            <div className={cn("absolute top-0 right-0 w-32 h-32 opacity-5 -translate-y-1/2 translate-x-1/2 rounded-full", token.color)} />
            <CardHeader className="space-y-1">
              <div className="flex items-center justify-between">
                <Badge className={cn("text-white border-none px-3 py-1", token.color)}>
                  {token.chain} Deployment
                </Badge>
                <span className="text-2xl">{token.symbol}</span>
              </div>
              <CardTitle className="text-2xl font-display font-bold">{token.name}</CardTitle>
              <CardDescription>Official $FDH multi-chain deployment.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-background/40 rounded-2xl border border-primary/20 space-y-3">
                <p className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">Contract Address</p>
                <div className="flex items-center justify-between gap-4">
                  <code className="text-xs font-mono break-all text-white/80 font-bold">{token.address}</code>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="shrink-0 rounded-xl hover:bg-primary/10 text-cyan-400"
                    onClick={() => copyToClipboard(token.address)}
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button className="w-full rounded-xl bg-primary shadow-lg primary-glow gap-2" asChild>
                  <a href={token.scanUrl} target="_blank" rel="noopener noreferrer">
                    Explorer <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
                <Button variant="outline" className="w-full rounded-xl border-primary/20 hover:bg-primary/5 text-primary gap-2">
                  Trade Now <BarChart3 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="grid grid-cols-3 gap-8">
        <Card className="col-span-2 border-primary/20 bg-background/40 backdrop-blur-xl">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-primary/20 text-cyan-400 border border-primary/20">
                <PieChartIcon className="w-5 h-5" />
              </div>
              <div>
                <CardTitle className="font-display font-bold text-white">Supply Allocation</CardTitle>
                <CardDescription className="text-white/50">Strategic distribution for long-term sustainability.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="h-4 w-full flex rounded-full overflow-hidden">
              {allocation.map((item, i) => (
                <div 
                  key={i} 
                  className={item.color} 
                  style={{ width: `${item.value}%` }} 
                  title={`${item.label}: ${item.value}%`}
                />
              ))}
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {allocation.map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-2xl border border-primary/10 bg-primary/5 hover:border-primary/30 transition-all">
                  <div className={cn("w-3 h-3 rounded-full mt-1.5 shrink-0", item.color)} />
                  <div>
                    <p className="font-bold text-sm text-white/80">{item.label}</p>
                    <p className="text-2xl font-display font-bold text-cyan-400">{item.value}%</p>
                    <p className="text-xs text-white/40 mt-1">Total supply allocated for this sector.</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-background/40 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="font-display font-bold text-white">Token Utility</CardTitle>
            <CardDescription className="text-white/50">What $FDH powers in our ecosystem.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: 'Exclusive Drops', icon: Sparkles },
              { label: 'Creator Staking', icon: Lock },
              { label: 'Governance Voting', icon: CheckCircle2 },
              { label: 'Marketplace Fees', icon: ShieldCheck },
              { label: 'Burn Mechanisms', icon: Flame },
            ].map((util, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="p-1.5 rounded-lg bg-primary/20 text-cyan-400">
                  <util.icon className="w-4 h-4" />
                </div>
                <span className="font-medium text-sm text-white/80">{util.label}</span>
              </div>
            ))}
            
            <div className="pt-4">
              <Button className="w-full rounded-xl bg-accent text-accent-foreground gold-glow font-bold gap-2">
                Join Community <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="bg-primary rounded-[2.5rem] p-12 text-white relative overflow-hidden primary-glow">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2232&auto=format&fit=crop')] bg-cover opacity-10" />
        <div className="relative z-10 space-y-8">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <Badge className="bg-accent text-accent-foreground gold-glow border-none px-4 py-1 font-bold">ECOSYSTEM ALPHA</Badge>
            <h2 className="text-4xl font-display font-bold leading-tight">Multi-Chain Deployment Policy</h2>
            <p className="text-white/70">
              $FDH exists on Base and Solana as independent multi-chain deployments under FX1 Digital Hubs, ensuring high-speed accessibility and liquidity for all creators.
            </p>
          </div>
          
          <div className="grid grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10">
              <p className="text-3xl font-display font-bold text-accent">100%</p>
              <p className="text-sm font-bold text-white/50 uppercase tracking-widest mt-2">Authority Status</p>
            </div>
            <div className="text-center p-6 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10">
              <p className="text-3xl font-display font-bold text-accent">Verified</p>
              <p className="text-sm font-bold text-white/50 uppercase tracking-widest mt-2">Liquidity Info</p>
            </div>
            <div className="text-center p-6 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10">
              <p className="text-3xl font-display font-bold text-accent">Open</p>
              <p className="text-sm font-bold text-white/50 uppercase tracking-widest mt-2">Governance Participation</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ')
}
