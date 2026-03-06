import React from 'react'
import { motion } from 'framer-motion'
import { 
  MessageSquare, 
  Heart, 
  Share2, 
  Repeat2, 
  MoreHorizontal, 
  Image as ImageIcon,
  Link as LinkIcon,
  Search,
  Users,
  TrendingUp,
  Award,
  Clock
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'

const posts = [
  {
    id: '1',
    user: {
      name: 'Olamide Olayemi',
      handle: 'olamide.eth',
      avatar: 'https://github.com/shadcn.png',
      verified: true
    },
    content: 'Just minted the latest Imperial Sol-Step X1 from the Digital Wardrobe. The texture details on Solana are absolutely insane! 🚀 #FX1 #OnchainFashion',
    image: 'https://v3b.fal.media/files/b/0a8fc2fe/DBJVSrWSl6Rx_wIbv1NMa_qUCsOAiE.png',
    likes: 124,
    comments: 18,
    reposts: 12,
    time: '2h ago',
    chain: 'Solana'
  },
  {
    id: '2',
    user: {
      name: 'Crypto Fashionista',
      handle: 'cfash.base',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop',
      verified: true
    },
    content: 'Building the future of identity on Base. Your wardrobe is your reputation. Who else is stacking $FDH today? 🔵💎',
    likes: 89,
    comments: 7,
    reposts: 5,
    time: '5h ago',
    chain: 'Base'
  },
  {
    id: '3',
    user: {
      name: 'FX1 Hubs Official',
      handle: 'fx1_hubs',
      avatar: 'https://github.com/shadcn.png',
      verified: true
    },
    content: 'New Onchain Fashion drop coming this weekend. Exclusive for $FDH holders. Get your wallets ready. 🧥✨',
    image: 'https://v3b.fal.media/files/b/0a8fc2f7/d76bNliOK6Cc3OUBjxaKt_pliWhdTW.png',
    likes: 452,
    comments: 64,
    reposts: 89,
    time: '8h ago',
    chain: 'Both'
  }
]

export function NFTSocialPage() {
  return (
    <div className="p-8 grid grid-cols-12 gap-8 max-w-7xl mx-auto">
      {/* Left Column: Feed */}
      <div className="col-span-12 lg:col-span-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-display font-bold text-primary">NFT Social</h1>
          <p className="text-muted-foreground">The Web3 social layer for the FX1 ecosystem.</p>
        </div>

        {/* Create Post */}
        <Card className="border-primary/20 bg-background/40 backdrop-blur-xl p-6 rounded-[2rem]">
          <div className="flex gap-4">
            <Avatar className="w-12 h-12 border-2 border-primary/20">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>FX</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-4">
              <textarea 
                placeholder="Share your latest mint or Web3 thoughts..." 
                className="w-full bg-transparent border-none focus:ring-0 text-lg resize-none min-h-[100px] font-medium placeholder:text-white/20 text-white"
              />
              <div className="flex items-center justify-between pt-4 border-t border-primary/10">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="rounded-xl text-cyan-400/60 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all">
                    <ImageIcon className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="rounded-xl text-cyan-400/60 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all">
                    <LinkIcon className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="rounded-xl text-cyan-400/60 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all">
                    <MessageSquare className="w-5 h-5" />
                  </Button>
                </div>
                <Button className="rounded-xl px-8 font-bold primary-glow bg-primary text-white hover:bg-primary/80 transition-all">Post Onchain</Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Posts List */}
        <div className="space-y-6">
          {posts.map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="border-primary/20 hover:border-cyan-400/30 transition-all duration-300 rounded-[2rem] overflow-hidden bg-background/40 backdrop-blur-xl group">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-3">
                      <Avatar className="w-11 h-11 border-2 border-primary/20 p-0.5">
                        <AvatarImage src={post.user.avatar} className="rounded-full" />
                        <AvatarFallback>{post.user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-bold text-sm text-white">{post.user.name}</h4>
                          {post.user.verified && (
                            <div className="w-3.5 h-3.5 rounded-full bg-cyan-400 flex items-center justify-center glow-cyan">
                              <CheckIcon className="w-2 h-2 text-primary" />
                            </div>
                          )}
                          <span className="text-white/40 text-xs font-medium ml-1">@{post.user.handle}</span>
                          <span className="text-white/20 text-[10px] ml-1">• {post.time}</span>
                        </div>
                        <Badge className={cn(
                          "mt-1 text-[10px] px-2 py-0 h-4 border-none font-bold",
                          post.chain === 'Base' ? "bg-blue-600/20 text-blue-400" : 
                          post.chain === 'Solana' ? "bg-purple-600/20 text-purple-400" : "bg-cyan-400/20 text-cyan-400"
                        )}>
                          {post.chain}
                        </Badge>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="rounded-full text-white/20 hover:text-white hover:bg-white/5 transition-all">
                      <MoreHorizontal className="w-5 h-5" />
                    </Button>
                  </div>

                  <div className="mt-4 pl-14 space-y-4">
                    <p className="text-white/70 leading-relaxed font-medium">{post.content}</p>
                    {post.image && (
                      <div className="rounded-2xl overflow-hidden border border-primary/20 group/img cursor-pointer relative">
                        <img src={post.image} alt="Post content" className="w-full h-auto object-cover transition-transform duration-700 group-hover/img:scale-105" />
                        <div className="absolute inset-0 bg-cyan-400/10 opacity-0 group-hover/img:opacity-100 transition-opacity" />
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-8">
                        <button className="flex items-center gap-2 text-white/30 hover:text-cyan-400 transition-all group/action">
                          <div className="p-2 rounded-lg group-hover/action:bg-cyan-400/10 transition-all">
                            <MessageSquare className="w-4.5 h-4.5 group-hover/action:scale-110 transition-transform" />
                          </div>
                          <span className="text-xs font-bold">{post.comments}</span>
                        </button>
                        <button className="flex items-center gap-2 text-white/30 hover:text-emerald-400 transition-all group/action">
                          <div className="p-2 rounded-lg group-hover/action:bg-emerald-400/10 transition-all">
                            <Repeat2 className="w-4.5 h-4.5 group-hover/action:scale-110 transition-transform" />
                          </div>
                          <span className="text-xs font-bold">{post.reposts}</span>
                        </button>
                        <button className="flex items-center gap-2 text-white/30 hover:text-rose-400 transition-all group/action">
                          <div className="p-2 rounded-lg group-hover/action:bg-rose-400/10 transition-all">
                            <Heart className="w-4.5 h-4.5 group-hover/action:fill-rose-400 group-hover/action:scale-110 transition-transform" />
                          </div>
                          <span className="text-xs font-bold">{post.likes}</span>
                        </button>
                      </div>
                      <button className="p-2 rounded-lg text-white/30 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all">
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right Column: Sidebar info */}
      <div className="col-span-12 lg:col-span-4 space-y-8">
        {/* Trending Section */}
        <Card className="border-primary/10 rounded-[2rem] overflow-hidden glass-morphism">
          <CardHeader className="bg-primary/5 border-b border-primary/5">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              <h3 className="font-display font-bold text-sm tracking-widest uppercase">Trending Hubs</h3>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-primary/5">
              {[
                { tag: '#FX1Genesis', posts: '1.2K' },
                { tag: '#Solhubs', posts: '856' },
                { tag: '#BaseOnchain', posts: '642' },
                { tag: '#DigitalWardrobe', posts: '423' },
              ].map((trend, i) => (
                <div key={i} className="p-4 hover:bg-primary/5 cursor-pointer transition-colors">
                  <p className="font-bold text-sm text-primary">{trend.tag}</p>
                  <p className="text-[10px] text-muted-foreground font-bold mt-1">{trend.posts} POSTS</p>
                </div>
              ))}
            </div>
            <div className="p-4">
              <Button variant="ghost" className="w-full text-xs font-bold text-primary hover:bg-primary/10 rounded-xl">Show More</Button>
            </div>
          </CardContent>
        </Card>

        {/* Suggested Creators */}
        <Card className="border-primary/10 rounded-[2rem] overflow-hidden glass-morphism">
          <CardHeader className="bg-primary/5 border-b border-primary/5">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <h3 className="font-display font-bold text-sm tracking-widest uppercase">Suggested Creators</h3>
            </div>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            {[
              { name: 'X-Ray Designs', handle: '@xray.nft', avatar: 'https://github.com/shadcn.png' },
              { name: 'Base Builder', handle: '@base.build', avatar: 'https://github.com/shadcn.png' },
              { name: 'Pixel Fashion', handle: '@pixel.fash', avatar: 'https://github.com/shadcn.png' },
            ].map((creator, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="w-9 h-9 border border-primary/10">
                    <AvatarImage src={creator.avatar} />
                    <AvatarFallback>C</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-xs font-bold">{creator.name}</p>
                    <p className="text-[10px] text-muted-foreground font-medium">{creator.handle}</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="h-8 rounded-lg border-primary/20 hover:bg-primary text-primary hover:text-white text-[10px] font-bold">Follow</Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Reputation Badge */}
        <Card className="border-none bg-primary text-white rounded-[2rem] overflow-hidden primary-glow">
          <CardContent className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto border border-white/20 gold-glow">
              <Award className="w-8 h-8 text-accent" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display font-bold text-xl">Onchain Reputation</h3>
              <p className="text-white/60 text-xs">Build your social proof across the FX1 ecosystem.</p>
            </div>
            <Button className="w-full rounded-xl bg-accent text-accent-foreground gold-glow font-bold h-11">
              Mint My ID
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ')
}

function CheckIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}
