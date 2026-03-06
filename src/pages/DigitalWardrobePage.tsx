import React, { useState } from 'react'
import { 
  Filter, 
  Search, 
  ShoppingBag, 
  Zap, 
  Sparkles, 
  LayoutGrid, 
  List,
  FilterX,
  Plus
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

const wardrobeItems = [
  {
    id: '1',
    name: 'Imperial Sol-Step X1',
    creator: 'FX1 Labs',
    price: '1.2 SOL',
    priceUsd: '$180.50',
    image: 'https://v3b.fal.media/files/b/0a8fc2fe/DBJVSrWSl6Rx_wIbv1NMa_qUCsOAiE.png',
    chain: 'Solana',
    rarity: 'Legendary',
    collection: 'GENESIS SERIES'
  },
  {
    id: '2',
    name: 'Base-Core Runner v2',
    creator: 'Digital Artisans',
    price: '0.05 ETH',
    priceUsd: '$165.20',
    image: 'https://v3b.fal.media/files/b/0a8fc2fe/K8-Efch-WlvsDFpLWHEfF_SICYoyPh.png',
    chain: 'Base',
    rarity: 'Epic',
    collection: 'BASE BUILDERS'
  },
  {
    id: '3',
    name: 'Royal Cobalt Glide',
    creator: 'Solhubs Exclusive',
    price: '2.5 SOL',
    priceUsd: '$375.00',
    image: 'https://v3b.fal.media/files/b/0a8fc2fe/iKHyYQmdfMMhSJVx5T9S7_ybE1Vl5B.png',
    chain: 'Solana',
    rarity: 'Mythic',
    collection: 'IMPERIAL COLLECTION'
  },
  {
    id: '4',
    name: 'Gold Horizon Aero',
    creator: 'FX1 Labs',
    price: '0.08 ETH',
    priceUsd: '$264.80',
    image: 'https://v3b.fal.media/files/b/0a8fc2fe/pf2a9sgysBem3QzN6wIX__N6r9Ffk4.png',
    chain: 'Base',
    rarity: 'Rare',
    collection: 'GENESIS SERIES'
  },
]

export function DigitalWardrobePage() {
  const [activeChain, setActiveChain] = useState('all')

  const filteredItems = activeChain === 'all' 
    ? wardrobeItems 
    : wardrobeItems.filter(item => item.chain.toLowerCase() === activeChain.toLowerCase())

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <Badge className="bg-primary/10 text-primary border-primary/20 rounded-full px-4 py-1 font-bold">MARKETPLACE</Badge>
          <h1 className="text-5xl font-display font-bold text-primary">Digital Wardrobe</h1>
          <p className="text-muted-foreground text-lg">Collect, trade, and flex premium onchain fashion from top creators.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl border-primary/20 hover:bg-primary/5 text-primary gap-2 h-12 px-6">
            <LayoutGrid className="w-4 h-4" />
            Creator Dashboard
          </Button>
          <Button className="rounded-xl h-12 px-6 primary-glow gap-2 font-bold">
            <Plus className="w-4 h-4" />
            Create Listing
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4 bg-primary/10 p-4 rounded-3xl border border-primary/20 backdrop-blur-xl">
        <div className="flex-1 w-full relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400/50" />
          <Input 
            placeholder="Filter by name, trait, or creator..." 
            className="pl-11 h-12 bg-background/40 border-primary/20 rounded-2xl focus-visible:ring-cyan-400 text-white placeholder:text-white/20"
          />
        </div>
        
        <Tabs defaultValue="all" className="w-full md:w-auto" onValueChange={setActiveChain}>
          <TabsList className="h-12 bg-background/40 border border-primary/20 rounded-2xl p-1 gap-1">
            <TabsTrigger value="all" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-white">All Chains</TabsTrigger>
            <TabsTrigger value="base" className="rounded-xl h-10 px-6 data-[state=active]:bg-blue-600 data-[state=active]:text-white">Base</TabsTrigger>
            <TabsTrigger value="solana" className="rounded-xl h-10 px-6 data-[state=active]:bg-purple-600 data-[state=active]:text-white">Solana</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-2">
          <Select defaultValue="recent">
            <SelectTrigger className="h-12 w-40 bg-background/40 border-primary/20 rounded-2xl text-white">
              <SelectValue placeholder="Sort By" />
            </SelectTrigger>
            <SelectContent className="rounded-2xl glass-morphism border-primary/20">
              <SelectItem value="recent">Recently Listed</SelectItem>
              <SelectItem value="low-high">Price: Low to High</SelectItem>
              <SelectItem value="high-low">Price: High to Low</SelectItem>
              <SelectItem value="rarity">Rarity Rank</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="outline" size="icon" className="h-12 w-12 rounded-2xl border-primary/20 bg-background/40 hover:bg-primary/10 transition-all group">
            <Filter className="w-4 h-4 text-cyan-400 group-hover:scale-110" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredItems.map((item) => (
          <Card key={item.id} className="border-primary/20 overflow-hidden group card-hover cursor-pointer bg-background/40 backdrop-blur-xl">
            <div className="aspect-square relative overflow-hidden bg-primary/5">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              
              <div className="absolute top-4 right-4 z-10">
                <Badge className={cn(
                  "border-none px-3 py-1 font-bold text-[10px] shadow-lg",
                  item.rarity === 'Legendary' ? "bg-accent text-accent-foreground gold-glow" :
                  item.rarity === 'Mythic' ? "bg-purple-500 text-white" :
                  item.rarity === 'Epic' ? "bg-blue-500 text-white" : "bg-emerald-500 text-white"
                )}>
                  {item.rarity.toUpperCase()}
                </Badge>
              </div>

              <div className="absolute top-4 left-4 z-10 flex gap-2">
                <Badge className={cn(
                  "w-8 h-8 rounded-full p-0 flex items-center justify-center border-2 border-white/20 backdrop-blur-md",
                  item.chain === 'Base' ? "bg-blue-500" : "bg-purple-500"
                )}>
                  <div className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_5px_white]" />
                </Badge>
              </div>

              <div className="absolute inset-x-4 bottom-4 z-10 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <Button className="w-full rounded-2xl h-12 bg-white text-primary font-bold hover:bg-accent hover:text-accent-foreground primary-glow gap-2">
                  <ShoppingBag className="w-4 h-4" />
                  Collect Now
                </Button>
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            <CardContent className="p-5 space-y-4">
              <div>
                <p className="text-[10px] font-bold text-primary tracking-widest uppercase mb-1">{item.collection}</p>
                <h3 className="text-lg font-display font-bold truncate group-hover:text-primary transition-colors">{item.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-xs text-muted-foreground font-medium">{item.creator}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-primary/5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Price</p>
                  <p className="text-xl font-display font-bold text-primary">{item.price}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">USD</p>
                  <p className="text-sm font-bold text-muted-foreground/80">{item.priceUsd}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-primary/5 rounded-[2.5rem] p-12 text-center border border-primary/10 space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mx-auto primary-glow">
          <Zap className="w-10 h-10 text-primary" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-display font-bold">Creator Economy Focused</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            FX1 Hubs is built for creators. Low fees, instant multi-chain payouts, and direct connection to your community.
          </p>
        </div>
        <div className="flex items-center justify-center gap-4">
          <Button className="rounded-2xl h-14 px-10 font-display font-bold text-lg primary-glow">
            Apply as Creator
          </Button>
          <Button variant="ghost" className="rounded-2xl h-14 px-10 font-display font-bold text-lg text-primary hover:bg-primary/5">
            Learn More
          </Button>
        </div>
      </div>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ')
}
