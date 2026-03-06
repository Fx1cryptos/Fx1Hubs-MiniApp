import React from 'react'
import { motion } from 'framer-motion'
import { 
  Cpu, 
  Sparkles, 
  ExternalLink, 
  ChevronRight, 
  Zap, 
  Layers,
  ArrowRight,
  Blocks,
  Binary
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const projects = [
  {
    id: '1',
    name: 'BasedOracle AI',
    description: 'The first AI-driven oracle ecosystem on Base, providing real-time data insights and automated decision-making for the FX1 ecosystem.',
    image: 'https://v3b.fal.media/files/b/0a9123e8/XTo8078Tm31kMr5F7Fxox_kjyUwSW6.png',
    tags: ['AI', 'Infrastructure', 'Base'],
    link: '#',
    accent: 'text-blue-400'
  },
  {
    id: '2',
    name: 'FX1 StyleForge',
    description: 'A revolutionary digital fashion lab where users can craft, customize, and mint unique 3D fashion assets powered by generative design.',
    image: 'https://v3b.fal.media/files/b/0a9123e8/iHLMgcAF-XDNTmV19B4LB_oLoiq9Vq.png',
    tags: ['Fashion', 'Creative', 'Minting'],
    link: '#',
    accent: 'text-accent'
  },
  {
    id: '3',
    name: 'Genesis NFT Hub',
    description: 'The central marketplace for all official FX1 NFT drops, featuring exclusive collaborations with world-class digital artists.',
    image: 'https://v3b.fal.media/files/b/0a9123e8/aCpSfmZdxPyDxy8U3H2e4_IkRelXdN.png',
    tags: ['Marketplace', 'Art', 'Drops'],
    link: '#',
    accent: 'text-cyan-400'
  },
  {
    id: '4',
    name: 'Solhubs Layer',
    description: 'High-speed infrastructure on Solana designed to handle massive volumes of fashion NFT transactions with near-zero fees.',
    image: 'https://v3b.fal.media/files/b/0a9123e8/CYnpBwTXtuDTLS2tI5q21_SAUzIQEN.png',
    tags: ['Scale', 'Network', 'Solana'],
    link: '#',
    accent: 'text-purple-400'
  }
]

export function ProjectsPage() {
  return (
    <div className="p-8 space-y-16 max-w-7xl mx-auto pb-24">
      <div className="flex flex-col items-center text-center space-y-6">
        <Badge className="bg-primary/20 text-cyan-400 border-cyan-400/30 rounded-full px-6 py-1.5 font-bold tracking-widest uppercase glow-cyan">
          FX1 ECOSYSTEM PROJECTS
        </Badge>
        <h1 className="text-6xl font-display font-bold text-white tracking-tighter">
          Pioneering the <span className="text-accent text-glow-gold italic">Onchain Future</span>
        </h1>
        <p className="text-white/50 text-xl max-w-2xl leading-relaxed">
          From AI-driven oracles to generative fashion labs, discover the core projects driving the FX1 Digital Hubs vision forward.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <Card className="border-primary/20 overflow-hidden group card-hover bg-background/40 backdrop-blur-xl h-full flex flex-col">
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 flex gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} className="bg-black/60 backdrop-blur-md text-white border-white/10 text-[10px] font-bold px-2.5 py-0.5">
                      {tag.toUpperCase()}
                    </Badge>
                  ))}
                </div>
              </div>
              <CardHeader className="flex-1 space-y-4">
                <div className="flex items-center justify-between">
                  <CardTitle className={`text-3xl font-display font-bold ${project.accent}`}>{project.name}</CardTitle>
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                    <Layers className={`w-5 h-5 ${project.accent}`} />
                  </div>
                </div>
                <CardDescription className="text-white/60 text-base leading-relaxed">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 pb-8">
                <Button className="w-full rounded-2xl h-12 bg-white text-primary font-bold hover:bg-accent hover:text-accent-foreground transition-all gap-2 group/btn">
                  Explore Project <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <section className="bg-primary/10 rounded-[3rem] p-12 border border-primary/20 relative overflow-hidden circuit-bg">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyan-400/10">
                <Binary className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="text-3xl font-display font-bold text-white uppercase tracking-tight">Technical Infrastructure</h3>
            </div>
            <p className="text-white/60 text-lg leading-relaxed">
              Our ecosystem is built on robust, decentralized infrastructure that bridges the gap between high-performance gaming networks and the creative economy. $FDH acts as the universal utility layer across all deployments.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                <Blocks className="w-4 h-4 text-accent" />
                <span className="text-sm font-bold text-white/80">Cross-Chain Bridge</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-bold text-white/80">AI Nodes</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                <Zap className="w-4 h-4 text-purple-400" />
                <span className="text-sm font-bold text-white/80">High-Throughput</span>
              </div>
            </div>
          </div>
          <div className="bg-primary rounded-[2rem] p-8 text-center space-y-6 primary-glow border border-primary/50">
            <h4 className="text-2xl font-display font-bold text-white italic">Build with FX1</h4>
            <p className="text-white/60 text-sm">Are you a developer or creator looking to integrate with our ecosystem?</p>
            <Button className="w-full rounded-xl bg-accent text-accent-foreground gold-glow font-bold h-12">
              Apply for Grant
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
