import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  ShoppingBag, 
  Eye, 
  User, 
  Clock,
  Zap,
  Star
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const looks = [
  {
    id: '1',
    name: 'Ethereal Nebula Gown',
    creator: 'X-Ray Designs',
    description: 'A masterpiece of holographic textures and zero-gravity physics. Designed for the meta-runway.',
    image: 'https://v3b.fal.media/files/b/0a8fc305/W2Knx_j_Bw9xRYgz27hJG_H4Gsl6vY.png',
    price: '2.5 SOL',
    rarity: 'Legendary',
    traits: ['Holographic', 'Bio-luminescent', 'Self-repairing']
  },
  {
    id: '2',
    name: 'Cobalt Command Armor',
    creator: 'Imperial Hubs',
    description: 'Tactical digital fashion with integrated biometric tracking. The peak of onchain utility.',
    image: 'https://v3b.fal.media/files/b/0a8fc305/f2HAh00KRmK4bhpIaLqvd_Z1DGlaJa.png',
    price: '0.12 ETH',
    rarity: 'Epic',
    traits: ['Tactical', 'Reactive', 'Smart-mesh']
  },
  {
    id: '3',
    name: 'Gold Horizon Shroud',
    creator: 'Digital Alchemist',
    description: 'Woven from liquid gold and stored on Base. A testament to decentralized luxury.',
    image: 'https://v3b.fal.media/files/b/0a8fc305/2CWTukSBTK6rsHT5C-y2E_yQ82FzKB.png',
    price: '1.8 SOL',
    rarity: 'Mythic',
    traits: ['Liquid Gold', 'Solar-powered', 'AR-enabled']
  },
  {
    id: '4',
    name: 'Starlight Phase Cloak',
    creator: 'Aero Labs',
    description: 'Transitions between visible and invisible states based on the current block height.',
    image: 'https://v3b.fal.media/files/b/0a8fc305/Px_DeHVjxFNLzecJtyet9_GvEY3O1z.png',
    price: '0.08 ETH',
    rarity: 'Rare',
    traits: ['Phase-shift', 'Stealth', 'Block-reactive']
  },
]

export function OnchainFashionPage() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextLook = () => setCurrentIndex((prev) => (prev + 1) % looks.length)
  const prevLook = () => setCurrentIndex((prev) => (prev - 1 + looks.length) % looks.length)

  return (
    <div className="min-h-[calc(100vh-80px)] bg-background overflow-hidden flex flex-col">
      {/* Immersive Hero / Runway */}
      <section className="relative flex-1 flex items-center justify-center p-8 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background">
        <div className="absolute top-8 left-12 space-y-2 z-20">
          <Badge className="bg-accent text-accent-foreground gold-glow border-none px-4 py-1 font-bold">VIRTUAL RUNWAY</Badge>
          <h1 className="text-5xl font-display font-bold text-primary">Onchain Fashion</h1>
          <p className="text-muted-foreground max-w-sm">Experience the convergence of high-fashion and blockchain technology.</p>
        </div>

        <div className="relative w-full max-w-6xl aspect-[16/9] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={looks[currentIndex].id}
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-full h-full rounded-[3rem] overflow-hidden shadow-2xl primary-glow group"
            >
              <img src={looks[currentIndex].image} alt={looks[currentIndex].name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              
              <div className="absolute bottom-12 left-12 right-12 flex items-end justify-between">
                <div className="space-y-4 max-w-xl">
                  <Badge className="bg-accent text-accent-foreground font-bold">{looks[currentIndex].rarity.toUpperCase()}</Badge>
                  <h2 className="text-5xl font-display font-bold text-white">{looks[currentIndex].name}</h2>
                  <p className="text-white/70 text-lg leading-relaxed">{looks[currentIndex].description}</p>
                  <div className="flex items-center gap-3 pt-2">
                    <Avatar className="w-10 h-10 border border-white/20">
                      <AvatarImage src="https://github.com/shadcn.png" />
                      <AvatarFallback>C</AvatarFallback>
                    </Avatar>
                    <div className="text-sm">
                      <p className="text-white/50 font-bold uppercase tracking-widest text-[10px]">Creator</p>
                      <p className="text-white font-bold">{looks[currentIndex].creator}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 text-right">
                  <div className="p-6 rounded-3xl glass-morphism border-white/10 text-white inline-block">
                    <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1">Minting Price</p>
                    <p className="text-3xl font-display font-bold text-accent">{looks[currentIndex].price}</p>
                  </div>
                  <Button className="w-full rounded-2xl h-14 bg-white text-primary font-bold hover:bg-accent hover:text-accent-foreground primary-glow gap-3 text-lg">
                    <ShoppingBag className="w-5 h-5" />
                    Mint the Fit
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute -left-12 top-1/2 -translate-y-1/2 flex flex-col gap-4">
            <Button variant="outline" size="icon" onClick={prevLook} className="w-12 h-12 rounded-2xl border-primary/20 bg-background/50 backdrop-blur-md hover:bg-primary hover:text-white transition-all shadow-lg">
              <ChevronLeft className="w-6 h-6" />
            </Button>
          </div>
          <div className="absolute -right-12 top-1/2 -translate-y-1/2 flex flex-col gap-4">
            <Button variant="outline" size="icon" onClick={nextLook} className="w-12 h-12 rounded-2xl border-primary/20 bg-background/50 backdrop-blur-md hover:bg-primary hover:text-white transition-all shadow-lg">
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>

          {/* Indicators */}
          <div className="absolute -bottom-12 flex gap-2">
            {looks.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setCurrentIndex(i)}
                className={cn(
                  "w-12 h-1.5 rounded-full transition-all duration-300",
                  i === currentIndex ? "bg-primary w-24 primary-glow" : "bg-primary/20 hover:bg-primary/40"
                )}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Lookbook / Collection Section */}
      <section className="p-12 space-y-8 bg-background/40 backdrop-blur-xl border-t border-primary/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-primary/20 text-cyan-400 border border-primary/20">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-display font-bold uppercase tracking-tight text-white">Ecosystem Lookbook</h3>
          </div>
          <Button variant="ghost" className="text-primary font-bold gap-2">
            View Archives <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-4 gap-8">
          {looks.map((look) => (
            <Card key={look.id} className="border-primary/20 overflow-hidden group card-hover cursor-pointer bg-background/40 backdrop-blur-xl">
              <div className="aspect-[4/5] relative overflow-hidden">
                <img src={look.image} alt={look.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {look.traits.map((trait, i) => (
                      <Badge key={i} className="bg-white/10 backdrop-blur-md text-white border-none text-[8px] font-bold">
                        {trait.toUpperCase()}
                      </Badge>
                    ))}
                  </div>
                  <Button className="w-full rounded-xl bg-white text-primary font-bold hover:bg-accent hover:text-accent-foreground h-10 text-xs shadow-lg">
                    View Details
                  </Button>
                </div>
              </div>
              <CardContent className="p-4 space-y-1">
                <h4 className="font-bold text-sm truncate text-white">{look.name}</h4>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-white/40 font-bold">{look.creator}</span>
                  <span className="text-xs font-bold text-cyan-400">{look.price}</span>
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

function ArrowRight(props: any) {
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
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}
