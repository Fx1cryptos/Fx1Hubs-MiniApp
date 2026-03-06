import React from 'react'
import { Search, Bell, Wallet, ChevronDown, Activity } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu'

export function Header() {
  const [chain, setChain] = React.useState<'base' | 'solana'>('base')

  return (
    <header className="h-20 flex items-center justify-between px-8 bg-background/50 backdrop-blur-xl border-b border-primary/20 sticky top-0 z-40 circuit-bg">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400/50 group-focus-within:text-cyan-400 transition-colors" />
          <Input 
            placeholder="Search NFTs, Creators, or Tokens..." 
            className="pl-12 h-11 bg-primary/10 border-primary/20 rounded-2xl focus-visible:ring-cyan-400/50 focus-visible:border-cyan-400 transition-all text-white placeholder:text-white/30"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-1 p-1 bg-primary/10 rounded-2xl border border-primary/20 shadow-inner">
          <Button 
            variant={chain === 'base' ? 'default' : 'ghost'} 
            size="sm"
            onClick={() => setChain('base')}
            className={cn(
              "rounded-xl h-8 px-4 transition-all duration-300",
              chain === 'base' 
                ? "bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)] border-blue-400/50" 
                : "text-white/40 hover:text-white hover:bg-white/5"
            )}
          >
            <div className={cn("w-1.5 h-1.5 rounded-full mr-2", chain === 'base' ? "bg-white animate-pulse" : "bg-blue-500")} />
            Base
          </Button>
          <Button 
            variant={chain === 'solana' ? 'default' : 'ghost'} 
            size="sm"
            onClick={() => setChain('solana')}
            className={cn(
              "rounded-xl h-8 px-4 transition-all duration-300",
              chain === 'solana' 
                ? "bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.4)] border-purple-400/50" 
                : "text-white/40 hover:text-white hover:bg-white/5"
            )}
          >
            <div className={cn("w-1.5 h-1.5 rounded-full mr-2", chain === 'solana' ? "bg-white animate-pulse" : "bg-purple-500")} />
            Solana
          </Button>
        </div>

        <div className="h-8 w-[1px] bg-primary/10" />

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="relative rounded-xl hover:bg-primary/10">
            <Bell className="w-5 h-5 text-primary/70" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-accent border-2 border-background gold-glow" />
          </Button>

          <Button className="rounded-xl gap-2 font-display font-bold shadow-lg primary-glow h-11 px-6">
            <Wallet className="w-4 h-4" />
            Connect Wallet
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="p-0 rounded-full hover:bg-transparent">
                <Avatar className="w-10 h-10 border-2 border-primary/20 p-0.5">
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback className="bg-primary text-white">FX</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 rounded-2xl glass-morphism border-primary/20">
              <DropdownMenuItem className="rounded-xl gap-2 cursor-pointer focus:bg-primary/10 focus:text-primary">
                <Activity className="w-4 h-4" />
                Profile Activity
              </DropdownMenuItem>
              <DropdownMenuItem className="rounded-xl gap-2 cursor-pointer text-destructive focus:bg-destructive/10">
                Log Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
