import React from 'react'
import { motion } from 'framer-motion'
import { 
  Rocket, 
  Map, 
  Bot, 
  Mail, 
  ArrowRight, 
  Star, 
  Lock, 
  Users,
  Coins,
  ShieldCheck,
  CheckCircle2,
  Circle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'

const roadmap = [
  { phase: 'Phase 1', title: 'Genesis Hub', status: 'completed', items: ['Token Launch on Base & Solana', 'Core Social Network', 'Digital Wardrobe v1'] },
  { phase: 'Phase 2', title: 'Multi-Chain Expansion', status: 'in-progress', items: ['Staking Module', 'Creator Payouts', 'Onchain Fashion Runway'] },
  { phase: 'Phase 3', title: 'AI Integration', status: 'upcoming', items: ['AI Personal Stylist', 'Autonomous Hub Governance', 'Cross-chain NFT Bridge'] },
  { phase: 'Phase 4', title: 'Metaverse Nexus', status: 'upcoming', items: ['Virtual Boutique VR', 'HubDAO Launch', 'Global Fashion Week Hub'] },
]

export function EcosystemPage() {
  return (
    <div className="p-8 space-y-16 max-w-7xl mx-auto pb-20">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <Badge className="bg-primary/10 text-primary border-primary/20 rounded-full px-6 py-1.5 font-bold tracking-widest uppercase">Ecosystem</Badge>
        <h1 className="text-6xl font-display font-bold text-primary">The FX1 Multi-Chain Vision</h1>
        <p className="text-muted-foreground text-xl leading-relaxed">
          Building the infrastructure for the next generation of digital identity, fashion, and social connection.
        </p>
      </div>

      {/* AI Agent Highlight */}
      <section className="bg-primary rounded-[3rem] p-12 text-white relative overflow-hidden primary-glow">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=2070&auto=format&fit=crop')] bg-cover opacity-10" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          <div className="space-y-6">
            <Badge className="bg-accent text-accent-foreground gold-glow border-none px-4 py-1 font-bold">NEW: AI NAVIGATOR</Badge>
            <h2 className="text-5xl font-display font-bold leading-tight">Your AI Fashion Assistant</h2>
            <p className="text-white/70 text-lg">
              Meet the FX1 AI Stylist. Get personalized outfit recommendations, navigate the hub using natural language, and receive real-time alpha on upcoming drops.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <Button size="lg" className="rounded-2xl h-14 px-8 bg-white text-primary font-bold hover:bg-accent hover:text-accent-foreground transition-all gap-3 text-lg">
                <Bot className="w-5 h-5" />
                Launch AI Agent
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-80 h-80 rounded-[3rem] glass-morphism border-white/20 flex items-center justify-center p-8 relative">
              <div className="absolute inset-0 animate-pulse bg-accent/20 blur-3xl rounded-full" />
              <div className="w-full h-full bg-primary/20 rounded-2xl flex items-center justify-center border border-white/10 primary-glow relative overflow-hidden">
                <Bot className="w-32 h-32 text-accent animate-float" />
                <div className="absolute bottom-4 left-4 right-4 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-accent w-1/2 animate-[progress_2s_ease-in-out_infinite]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className="space-y-12">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-primary text-white primary-glow">
            <Map className="w-6 h-6" />
          </div>
          <h2 className="text-4xl font-display font-bold">Ecosystem Roadmap</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {roadmap.map((step, i) => (
            <Card key={i} className={cn(
              "border-primary/20 rounded-3xl overflow-hidden relative group backdrop-blur-xl",
              step.status === 'completed' ? "bg-primary/10" : "bg-background/40"
            )}>
              <div className={cn(
                "h-2 w-full",
                step.status === 'completed' ? "bg-cyan-400 glow-cyan" : 
                step.status === 'in-progress' ? "bg-accent gold-glow" : "bg-primary/20"
              )} />
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">{step.phase}</p>
                  {step.status === 'completed' ? <CheckCircle2 className="w-4 h-4 text-cyan-400" /> : <Circle className="w-4 h-4 text-white/20" />}
                </div>
                <CardTitle className="font-display font-bold text-xl text-white">{step.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {step.items.map((item, j) => (
                  <div key={j} className="flex items-center gap-2 text-sm font-medium text-white/50">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400/30" />
                    {item}
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Staking & Utility Placeholder */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="col-span-1 lg:col-span-2 border-primary/20 rounded-[2.5rem] p-8 overflow-hidden relative bg-background/40 backdrop-blur-xl">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="space-y-6 flex-1">
              <div className="flex items-center gap-3">
                <Lock className="w-6 h-6 text-cyan-400" />
                <h3 className="text-3xl font-display font-bold text-white">FDH Staking Hub</h3>
              </div>
              <p className="text-white/50 text-lg leading-relaxed">
                Stake your $FDH tokens to unlock exclusive fashion drops, governance rights, and yield rewards from marketplace fees.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20">
                  <p className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">Est. APY</p>
                  <p className="text-2xl font-display font-bold text-white">12.4%</p>
                </div>
                <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20">
                  <p className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">Rewards Claimed</p>
                  <p className="text-2xl font-display font-bold text-white">850K FDH</p>
                </div>
              </div>
              <Button disabled className="w-full rounded-2xl h-14 bg-white/5 text-white/30 cursor-not-allowed font-bold border border-white/5">
                Coming Phase 2
              </Button>
            </div>
            <div className="w-64 h-64 relative">
              <div className="absolute inset-0 bg-cyan-400/10 blur-2xl rounded-full animate-pulse" />
              <Coins className="w-full h-full text-cyan-400 opacity-10 relative z-10" />
            </div>
          </div>
        </Card>

        <Card className="border-primary/20 rounded-[2.5rem] p-8 bg-background/40 backdrop-blur-xl flex flex-col justify-between">
          <div className="space-y-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto text-cyan-400 border border-primary/20">
              <Mail className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-display font-bold text-white">Stay Onchain</h3>
            <p className="text-sm text-white/50 leading-relaxed">Get the latest alpha on new drops and ecosystem updates.</p>
          </div>
          <div className="space-y-3">
            <Input placeholder="Enter your email..." className="h-12 rounded-xl bg-primary/10 border-primary/20 focus-visible:ring-cyan-400 text-white placeholder:text-white/20" />
            <Button className="w-full rounded-xl h-12 primary-glow font-bold bg-primary text-white hover:bg-primary/80 transition-all">Subscribe</Button>
            <p className="text-[10px] text-center text-white/30 font-medium">We respect your privacy. No spam, just alpha.</p>
          </div>
        </Card>
      </section>

      {/* Positioning Statement */}
      <section className="pt-20 text-center space-y-8 border-t border-primary/5">
        <div className="flex justify-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all">
          <Badge variant="outline" className="text-lg py-2 px-6 border-primary/20">BASE</Badge>
          <Badge variant="outline" className="text-lg py-2 px-6 border-primary/20">SOLANA</Badge>
          <Badge variant="outline" className="text-lg py-2 px-6 border-primary/20">WEB3 FASHION</Badge>
        </div>
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-4xl font-display font-bold italic text-primary">
            "FX1 Digital Hubs is not just a platform; it's a movement where identity is immutable, and style is decentralized."
          </h2>
          <div className="flex items-center justify-center gap-4 pt-6">
            <div className="h-[1px] w-20 bg-primary/10" />
            <p className="font-display font-bold tracking-widest text-primary uppercase">Olamide Olayemi, Founder</p>
            <div className="h-[1px] w-20 bg-primary/10" />
          </div>
        </div>
      </section>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ')
}
