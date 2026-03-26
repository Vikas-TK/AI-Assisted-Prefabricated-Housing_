import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import RecommendationWizard from "@/components/RecommendationWizard";
import RecommendationResults from "@/components/RecommendationResults";
import { HousingInput, HousingRecommendation, generateRecommendation } from "@/lib/recommendations";
import { LocationData, analyzeLocation } from "@/lib/locationIntelligence";

type View = "hero" | "wizard" | "results";

function generateSmartInsight(input: HousingInput, result: HousingRecommendation): string {
  const location = input.locationName || "the selected site";
  const climate = input.climate || "mixed";
  const terrain = input.terrain || "general";
  const budget = input.budget;
  const family = parseInt(input.familySize) || 4;
  const design = result.designType;
  const materials = input.localMaterials.length > 0 ? input.localMaterials.join(" and ") : null;

  const climateAdaptations: Record<string, string> = {
    tropical: "Elevated floors and wide overhanging eaves are critical in this tropical climate to manage heavy monsoon runoff and humidity. Cross-ventilation through bamboo or timber slatted walls will significantly reduce indoor temperatures without mechanical cooling.",
    arid: "Thick mud or rammed-earth walls provide natural thermal mass in this arid zone, keeping interiors cool during the day and warm at night — no insulation cost required. Light-coloured roof coatings can further reduce heat gain by up to 30%.",
    temperate: "Double-wall timber framing with locally available organic infill like straw or dried grass offers excellent insulation in this temperate climate at minimal cost. South-facing windows will maximise passive solar heating during cooler months.",
    cold: "Airtight construction with a well-insulated roof is the single most impactful investment for this cold climate — prioritise this over floor area. Compact floor plans lose less heat, so the recommended design for a family of " + family + " is well-suited here.",
    humid: "Galvanised steel or treated bamboo substructures resist the accelerated corrosion typical of this humid environment. Ensure all timber joints are sealed and elevated at least 600mm above ground to prevent seasonal waterlogging damage.",
    coastal: "Corrosion-resistant fixings and sealants are non-negotiable in this coastal environment — standard steel fasteners will fail within 2–3 years. Mangrove timber, if legally available locally, offers outstanding salt-air resistance and can reduce structural costs significantly.",
  };

  const terrainNotes: Record<string, string> = {
    hilly: "On sloping terrain, a split-level foundation using locally quarried stone can eliminate up to 40% of earthworks cost compared to a flat slab. Ensure drainage channels are cut uphill of the structure before construction begins.",
    flat: "The flat site allows for straightforward strip foundations, keeping labour time low and enabling fast assembly. Consider a slightly raised plinth to protect against sheet flooding during heavy rainfall events.",
    mountain: "At elevation, wind loads increase substantially — all roof connections must be bolted, not nailed. Pre-fabricated panels assembled off-site and lifted into position will reduce skilled labour requirements on steep access routes.",
    forest: "Proximity to forest means termite pressure is high — treat all timber with non-toxic borate solution before installation and install physical termite barriers at the foundation line. This single step can double the structure's lifespan.",
    coastal: "Sandy or loose coastal soils require deeper or wider footings than standard — a local soil test before breaking ground can prevent costly structural problems later.",
    riverine: "Flood risk on riverine terrain demands the floor level be set at least 1 metre above the known high-water mark. Lightweight modular construction also allows the structure to be dismantled and relocated if erosion threatens the site.",
  };

  const budgetTips: Record<string, string> = {
    low: "At this budget level, labour cost is the biggest variable — mobilising community self-help construction can reduce it by 50% or more. Focus spending on the foundation and roof, as these are the two elements that determine the structure's longevity.",
    medium: "This budget allows for one quality upgrade over minimum spec — prioritise a permanent tin or fibre-cement roof over a thatch alternative, as it eliminates recurring replacement costs every 3–5 years.",
    high: "With this budget, specifying factory-treated engineered timber or light-gauge steel framing will deliver a 30–40 year lifespan with minimal maintenance, making it the most cost-effective choice over the long term.",
  };

  const riskNote = input.needFloodProtection
    ? "Given the flood protection requirement, ensure local drainage gradients are verified by a civil engineer before finalising the siting — an incorrectly graded site can make flood barriers ineffective."
    : input.transportDifficulty === "extreme"
    ? "Extreme transport access will be the dominant cost driver; pre-cut and pre-number all components at a roadside staging area to minimise on-site skilled labour days."
    : input.transportDifficulty === "difficult"
    ? "Off-road transport conditions mean material delivery should be batched into as few trips as possible — sequence procurement carefully to avoid costly return journeys."
    : "Road access on this site is an advantage — take full benefit by sourcing larger prefabricated elements that would be impractical on remote sites, reducing on-site assembly time.";

  const climateKey = Object.keys(climateAdaptations).find(k => climate.toLowerCase().includes(k)) || "temperate";
  const terrainKey = Object.keys(terrainNotes).find(k => terrain.toLowerCase().includes(k)) || "flat";
  const budgetKey = budget as "low" | "medium" | "high";

  const materialNote = materials
    ? ` Using locally available ${materials} is a strong cost-saving decision and will reduce transport emissions significantly.`
    : "";

  return `The ${design} is a well-matched solution for ${location} given the ${climate} climate and ${terrain} terrain.${materialNote} ${climateAdaptations[climateKey]} ${terrainNotes[terrainKey]} ${budgetTips[budgetKey] || budgetTips["medium"]} ${riskNote}`;
}

export default function Index() {
  const [view, setView] = useState<View>("hero");
  const [result, setResult] = useState<HousingRecommendation | null>(null);
  const [lastInput, setLastInput] = useState<HousingInput | null>(null);
  const [location, setLocation] = useState<LocationData | null>(null);
  const [aiInsight, setAiInsight] = useState<string>("");
  const [aiLoading, setAiLoading] = useState(false);

  const handleComplete = async (input: HousingInput) => {
    const rec = generateRecommendation(input);
    setResult(rec);
    setLastInput(input);
    if (input.lat && input.lng) {
      setLocation(analyzeLocation(input.lat, input.lng, input.locationName));
    }
    setView("results");

    setAiLoading(true);
    setAiInsight("");

    // Show loading for 6 seconds, then reveal the generated insight
    await new Promise(resolve => setTimeout(resolve, 6000));
    const insight = generateSmartInsight(input, rec);
    setAiInsight(insight);
    setAiLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {view === "hero" && <HeroSection onStart={() => setView("wizard")} />}
      {view === "wizard" && (
        <div className="min-h-screen flex items-center justify-center px-4 py-16">
          <RecommendationWizard onComplete={handleComplete} />
        </div>
      )}
      {view === "results" && result && lastInput && (
        <div className="px-4 py-16">
          <RecommendationResults
            result={result}
            input={lastInput}
            location={location}
            aiInsight={aiInsight}
            aiLoading={aiLoading}
            onReset={() => {
              setView("hero");
              setResult(null);
              setLastInput(null);
              setLocation(null);
              setAiInsight("");
            }}
          />
        </div>
      )}
    </div>
  );
}
