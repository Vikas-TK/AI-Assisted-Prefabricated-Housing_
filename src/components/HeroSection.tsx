import { motion } from "framer-motion";
import { Sparkles, MapPin, Leaf, IndianRupee, Box, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  onStart: () => void;
}

const features = [
  { icon: MapPin, title: "Map Intelligence", desc: "Auto-detect terrain, climate & deployment challenges from location" },
  { icon: Leaf, title: "Sustainability", desc: "Environmental scoring with local material optimization" },
  { icon: IndianRupee, title: "Cost Estimation", desc: "Detailed budget breakdowns with material-wise analysis" },
  { icon: Box, title: "2D & 3D Models", desc: "Auto-generated blueprints and interactive 3D model viewer" },
];

export default function HeroSection({ onStart }: Props) {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-200px] right-[-200px] w-[700px] h-[700px] rounded-full opacity-[0.04] gradient-hero blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-150px] left-[-150px] w-[500px] h-[500px] rounded-full opacity-[0.05] gradient-sage blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-[0.02] bg-primary blur-[120px] pointer-events-none" />

      {/* Nav */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex items-center justify-between px-6 sm:px-10 py-5 max-w-7xl mx-auto w-full"
      >
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 10 }}
            className="w-11 h-11 rounded-xl gradient-hero flex items-center justify-center shadow-glow"
          >
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </motion.div>
          <span className="font-display text-2xl text-foreground tracking-tight">Structura AI</span>
        </div>
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
          <Button variant="outline" size="sm" onClick={onStart} className="rounded-full px-6 border-border/80 hover:border-primary/40 transition-colors">
            Get Started
          </Button>
        </motion.div>
      </motion.nav>

      {/* Hero */}
      <div className="flex-1 flex items-center justify-center px-6 sm:px-10 relative z-10">
        <div className="max-w-3xl text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 text-primary px-5 py-2 rounded-full font-medium mb-8 border border-primary/15 text-lg font-sans bg-inherit"
            >
              <Sparkles className="w-3.5 h-3.5" /> AI-Powered Housing Intelligence
            </motion.div>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-display leading-[1.08] mb-6 text-foreground tracking-tight">
              AI-Powered Design of Cost-Effective{" "}
              <span className="text-primary relative">
                Prefabricated Housing
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.6, ease: "easeOut" }}
                  className="absolute bottom-0 left-0 right-0 h-[3px] bg-primary/20 rounded-full origin-left"
                />
              </span>{" "}
              for Remote Communities
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
              An AI-powered housing planner that analyzes terrain, climate, and site conditions
              to recommend optimal prefabricated housing with 2D blueprints & 3D models.
            </p>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button size="lg" className="gradient-hero text-primary-foreground px-10 py-7 text-lg rounded-2xl shadow-glow hover:shadow-[0_0_50px_hsl(var(--primary)_/_0.25)] transition-shadow" onClick={onStart}>
                Start Assessment <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-6 sm:px-10 pb-20 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <motion.div key={f.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-card border border-border/50 hover:shadow-elevated hover:border-border transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl gradient-sage flex items-center justify-center mb-4 group-hover:shadow-sm transition-shadow">
                <f.icon className="w-5 h-5 text-secondary-foreground" />
              </div>
              <h3 className="font-display text-lg text-foreground mb-1.5">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
