import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Download, Grid3X3, Box, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import FloorPlanGenerator from "@/components/FloorPlanGenerator";
import ThreeDViewer from "@/components/ThreeDViewer";

type ViewTab = "2d" | "3d";

export default function FloorPlanPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<ViewTab>("2d");

  if (!state?.result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center mx-auto mb-4 shadow-glow">
            <Grid3X3 className="w-8 h-8 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-display text-foreground mb-3">No Layout Data</h2>
          <p className="text-muted-foreground mb-6">Please generate a recommendation first.</p>
          <Button onClick={() => navigate("/")} className="rounded-xl gradient-hero text-primary-foreground">Go Home</Button>
        </motion.div>
      </div>
    );
  }

  const { result, input, location, familySize, isElevated, isCompact } = state;

  const tabs = [
    { id: "2d" as ViewTab, label: "2D Blueprint", icon: Layers },
    { id: "3d" as ViewTab, label: "3D Model", icon: Box },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-b border-border/40 bg-card/80 backdrop-blur-xl sticky top-0 z-20"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate(-1)} className="rounded-xl gap-2">
            <ArrowLeft className="w-4 h-4" /> Back
          </Button>
          <div className="flex items-center gap-2">
            {tabs.map(tab => (
              <Button key={tab.id} variant={activeTab === tab.id ? "default" : "ghost"}
                className={`rounded-xl gap-2 text-sm ${activeTab === tab.id ? "gradient-hero text-primary-foreground shadow-sm" : ""}`}
                onClick={() => setActiveTab(tab.id)}>
                <tab.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </Button>
            ))}
          </div>
          <Button variant="outline" onClick={() => window.print()} className="rounded-xl gap-2">
            <Download className="w-4 h-4" /> <span className="hidden sm:inline">Export</span>
          </Button>
        </div>
      </motion.div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* Title */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="flex items-center gap-4 mb-2">
            <div className="w-14 h-14 rounded-2xl gradient-hero flex items-center justify-center shadow-glow">
              {activeTab === "2d" ? <Layers className="w-7 h-7 text-primary-foreground" /> : <Box className="w-7 h-7 text-primary-foreground" />}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-display text-foreground">
                {activeTab === "2d" ? "Architectural Blueprint" : "3D Housing Model"}
              </h1>
              <p className="text-muted-foreground text-sm">{result.designType}</p>
            </div>
          </div>
        </motion.div>

        {/* Info bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3"
        >
          {[
            { label: "Family Size", value: `${familySize} members` },
            { label: "Location", value: location?.name || input?.locationName || "—" },
            { label: "Climate", value: location?.climate || input?.climate || "—" },
            { label: "Design", value: isElevated ? "Elevated" : isCompact ? "Compact" : "Standard" },
          ].map((item, i) => (
            <motion.div key={item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.05 }}
              className="bg-card rounded-xl p-4 border border-border/50 shadow-card"
            >
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">{item.label}</div>
              <div className="text-sm font-semibold text-foreground mt-1">{item.value}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* View */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
            className="mt-8"
          >
            {activeTab === "2d" ? (
              <FloorPlanGenerator result={result} familySize={familySize} isElevated={isElevated} isCompact={isCompact} />
            ) : (
              <ThreeDViewer result={result} familySize={familySize} isElevated={isElevated} isCompact={isCompact} />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 p-6 rounded-2xl bg-primary/5 border border-primary/15"
        >
          <p className="text-sm text-muted-foreground leading-relaxed">
            This layout is optimized for a family of {familySize} in a {location?.climate?.toLowerCase() || "detected"} {location?.terrain?.toLowerCase() || ""} region.
            {isCompact && " The compact arrangement improves thermal efficiency."}
            {isElevated && " The elevated design provides flood protection and ventilation."}
            {result.deployment.expandable && " The modular design allows easy phased expansion."}
          </p>
        </motion.div>

        {/* Modules detail */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <h3 className="text-xl font-display text-foreground mb-4">Module Breakdown</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {result.modules.map((m: any, i: number) => (
              <motion.div key={m.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 + i * 0.05 }}
                whileHover={{ y: -2, transition: { duration: 0.2 } }}
                className="bg-card rounded-xl p-5 border border-border/50 shadow-card hover:shadow-elevated transition-shadow">
                <div className="font-semibold text-foreground">{m.name}</div>
                <div className="text-sm text-primary font-medium mt-0.5">{m.area}</div>
                <div className="text-xs text-muted-foreground mt-1">{m.purpose}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
