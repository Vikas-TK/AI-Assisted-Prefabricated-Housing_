import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HousingInput } from "@/lib/recommendations";
import { LocationData, analyzeLocation, locationToClimate, locationToTerrain, locationToTransport } from "@/lib/locationIntelligence";
import MapLocationPicker from "@/components/MapLocationPicker";
import SiteIntelligenceCard from "@/components/SiteIntelligenceCard";

const budgetOptions = [
  { value: "low", label: "Low", desc: "Under ₹3 Lakh", emoji: "💰" },
  { value: "medium", label: "Medium", desc: "₹3–6 Lakh", emoji: "💵" },
  { value: "high", label: "High", desc: "₹6–10 Lakh", emoji: "🏦" },
];

const materialOptions = ["Bamboo", "Timber", "Stone", "Clay / Mud", "Thatch", "Laterite", "Steel", "Insulated Panels"];

const toggleFeatures = [
  { key: "needExpandable", label: "Expandable Design", desc: "Allow future room additions", emoji: "🔄" },
  { key: "needSolar", label: "Solar Support", desc: "Integrated solar roof panels", emoji: "☀️" },
  { key: "needFloodProtection", label: "Flood Protection", desc: "Elevated floor, drainage systems", emoji: "🌊" },
  { key: "needThermalInsulation", label: "Thermal Insulation", desc: "Double-wall insulation", emoji: "❄️" },
  { key: "needFastAssembly", label: "Fast Assembly", desc: "Rapid deployment priority", emoji: "⚡" },
];

interface Props {
  onComplete: (input: HousingInput) => void;
}

export default function RecommendationWizard({ onComplete }: Props) {
  const [step, setStep] = useState(0);
  const [location, setLocation] = useState<LocationData | null>(null);
  const [input, setInput] = useState<HousingInput>({
    climate: "", terrain: "", budget: "medium", familySize: "4",
    transportDifficulty: "difficult", localMaterials: [], offGridNeeds: [],
    disasterRisk: "moderate", culturalPreference: "",
    skilledLabor: "limited", electricityAvailable: false,
    needExpandable: false, needSolar: false, needFloodProtection: false,
    needThermalInsulation: false, needFastAssembly: false,
  });

  const handleLocationSelect = useCallback((lat: number, lng: number, name: string) => {
    const loc = analyzeLocation(lat, lng, name);
    setLocation(loc);
    setInput(prev => ({
      ...prev,
      climate: locationToClimate(loc),
      terrain: locationToTerrain(loc),
      transportDifficulty: locationToTransport(loc),
      locationName: loc.name,
      lat, lng,
      localMaterials: (loc as any).suggestedMaterials ?? prev.localMaterials,
    }));
  }, []);

  const toggleArray = (key: "localMaterials" | "offGridNeeds", val: string) => {
    setInput(prev => ({
      ...prev,
      [key]: prev[key].includes(val) ? prev[key].filter(v => v !== val) : [...prev[key], val],
    }));
  };

  const toggleFeature = (key: string) => {
    setInput(prev => ({ ...prev, [key]: !(prev as any)[key] }));
  };

  const steps = [
    {
      title: "Select Location",
      subtitle: "Click on the map or search for the deployment site",
      content: (
        <div className="space-y-5">
          <MapLocationPicker
            onLocationSelect={handleLocationSelect}
            selectedLat={input.lat}
            selectedLng={input.lng}
          />
          {location && <SiteIntelligenceCard location={location} />}
        </div>
      ),
      valid: !!location,
    },
    {
      title: "Family & Budget",
      subtitle: "Set the household size and budget range",
      content: (
        <div className="space-y-8">
          <div>
            <label className="text-sm font-semibold text-foreground mb-3 block">
              Family Size: <span className="text-primary">{input.familySize} members</span>
            </label>
            <input type="range" min="1" max="12" value={input.familySize}
              onChange={e => setInput(p => ({ ...p, familySize: e.target.value }))}
              className="w-full accent-primary h-2 rounded-full" />
            <div className="flex justify-between text-xs text-muted-foreground mt-1"><span>1</span><span>12</span></div>
          </div>
          <div>
            <label className="text-sm font-semibold text-foreground mb-3 block">Budget Range</label>
            <div className="grid grid-cols-3 gap-3">
              {budgetOptions.map(b => (
                <motion.button key={b.value} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
                  onClick={() => setInput(p => ({ ...p, budget: b.value }))}
                  className={`p-5 rounded-2xl border-2 text-center transition-all duration-200 ${
                    input.budget === b.value
                      ? "border-primary bg-primary/8 shadow-sm"
                      : "border-border hover:border-primary/30 bg-card"
                  }`}>
                  <div className="text-2xl mb-2">{b.emoji}</div>
                  <div className="font-semibold text-foreground">{b.label}</div>
                  <div className="text-xs text-muted-foreground mt-1">{b.desc}</div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      ),
      valid: true,
    },
    {
      title: "Materials & Features",
      subtitle: "Select locally available materials and housing features",
      content: (
        <div className="space-y-8">
          <div>
            <label className="text-sm font-semibold text-foreground mb-3 block">Available Local Materials</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {materialOptions.map(m => (
                <motion.button key={m} whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}
                  onClick={() => toggleArray("localMaterials", m.toLowerCase())}
                  className={`p-3.5 rounded-xl border-2 text-sm text-center transition-all duration-200 ${
                    input.localMaterials.includes(m.toLowerCase())
                      ? "border-secondary bg-secondary/8 shadow-sm"
                      : "border-border hover:border-secondary/30 bg-card"
                  }`}>
                  <span className="font-medium text-foreground">{m}</span>
                </motion.button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-semibold text-foreground mb-3 block">Housing Features</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {toggleFeatures.map(f => (
                <motion.button key={f.key} whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}
                  onClick={() => toggleFeature(f.key)}
                  className={`p-4 rounded-xl border-2 text-left transition-all duration-200 flex items-start gap-3 ${
                    (input as any)[f.key]
                      ? "border-primary bg-primary/8 shadow-sm"
                      : "border-border hover:border-primary/30 bg-card"
                  }`}>
                  <span className="text-xl">{f.emoji}</span>
                  <div>
                    <div className="font-medium text-sm text-foreground">{f.label}</div>
                    <div className="text-xs text-muted-foreground">{f.desc}</div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-semibold text-foreground mb-3 block">Cultural Design Preference</label>
            <motion.button whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}
              onClick={() => setInput(p => ({ ...p, culturalPreference: p.culturalPreference === "traditional" ? "" : "traditional" }))}
              className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 flex items-start gap-3 ${
                input.culturalPreference === "traditional"
                  ? "border-primary bg-primary/8 shadow-sm"
                  : "border-border hover:border-primary/30 bg-card"
              }`}>
              <span className="text-xl">🏡</span>
              <div>
                <div className="font-medium text-sm text-foreground">Prefer Traditional Design Elements</div>
                <div className="text-xs text-muted-foreground">Use bamboo walls, sloped roof, verandah, and other culturally familiar construction patterns</div>
              </div>
            </motion.button>
          </div>
        </div>
      ),
      valid: true,
    },
  ];

  const currentStep = steps[step];

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Progress */}
      <div className="flex gap-1.5 mb-10">
        {steps.map((s, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
            <div className={`h-1.5 w-full rounded-full transition-all duration-500 ${i <= step ? "bg-primary" : "bg-muted"}`} />
            <span className={`text-[10px] font-medium transition-colors ${i <= step ? "text-primary" : "text-muted-foreground"}`}>
              {s.title}
            </span>
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.35, ease: "easeOut" }}>
          <div className="mb-1 text-sm font-semibold text-primary">Step {step + 1} of {steps.length}</div>
          <h2 className="text-3xl font-display mb-2 text-foreground">{currentStep.title}</h2>
          <p className="text-muted-foreground mb-8">{currentStep.subtitle}</p>
          {currentStep.content}
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between mt-10 pt-6 border-t border-border/60">
        <Button variant="outline" onClick={() => setStep(s => s - 1)} disabled={step === 0} className="rounded-xl px-6">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Button>
        {step < steps.length - 1 ? (
          <Button onClick={() => setStep(s => s + 1)} disabled={!currentStep.valid} className="rounded-xl px-6">
            Next <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        ) : (
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button onClick={() => onComplete(input)} className="gradient-hero rounded-xl px-8 text-primary-foreground shadow-glow">
              <Sparkles className="w-4 h-4 mr-2" /> Generate Recommendation
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
