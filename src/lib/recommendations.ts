export interface HousingInput {
  climate: string;
  terrain: string;
  budget: string;
  familySize: string;
  transportDifficulty: string;
  localMaterials: string[];
  offGridNeeds: string[];
  disasterRisk: string;
  culturalPreference: string;
  // New fields
  locationName?: string;
  lat?: number;
  lng?: number;
  skilledLabor?: string;
  electricityAvailable?: boolean;
  needExpandable?: boolean;
  needSolar?: boolean;
  needFloodProtection?: boolean;
  needThermalInsulation?: boolean;
  needFastAssembly?: boolean;
}

export interface HousingRecommendation {
  designType: string;
  designDescription: string;
  whyThisDesign: string[];
  modules: { name: string; area: string; purpose: string }[];
  materials: { name: string; percentage: number; reason: string; local: boolean }[];
  costEstimate: {
    total: string;
    perSqFt: string;
    breakdown: { item: string; cost: string; percentage: number }[];
  };
  sustainability: {
    score: number;
    factors: { name: string; score: number; description: string }[];
  };
  scores: {
    climateSuitability: number;
    affordability: number;
    deploymentEase: number;
  };
  deployment: {
    timeline: string;
    phases: { phase: string; duration: string; description: string }[];
    logistics: string[];
    challenges: string[];
    workersRequired: string;
    assemblyTime: string;
    expandable: boolean;
  };
}

interface DesignEntry {
  type: string;
  desc: string;
  whyReasons: string[];
}

const designTypes: Record<string, DesignEntry> = {
  tropical: {
    type: "Bamboo Eco Module",
    desc: "Elevated platform design with cross-ventilation, steep roof pitch for heavy rainfall, and covered verandah. Bamboo and timber framing with prefab steel joints for durability.",
    whyReasons: ["Suitable for hot humid climate with heavy rainfall", "Elevated floor prevents flooding and improves ventilation", "Bamboo framing is locally available and sustainable", "Steep roof handles monsoon rain efficiently"],
  },
  arid: {
    type: "Insulated Earth-Block Module",
    desc: "Thick-walled compressed earth block construction with prefab roof panels. High thermal mass for temperature regulation, small windows with deep reveals, and shaded courtyard layout.",
    whyReasons: ["High thermal mass regulates extreme desert temperatures", "Earth blocks can be manufactured on-site reducing cost", "Deep window reveals minimize direct sun exposure", "Courtyard layout creates natural cooling airflow"],
  },
  cold: {
    type: "Steel Panel Shelter",
    desc: "Compact double-wall insulated modules with prefab SIP panels. Minimal surface area for heat retention, south-facing glazing for passive solar gain, and integrated heating system.",
    whyReasons: ["Superior thermal insulation for cold climates", "Compact design minimizes heat loss", "Steel panels are durable for hill/mountain terrain", "Passive solar design reduces energy needs"],
  },
  temperate: {
    type: "Hybrid Frame Modular Home",
    desc: "Light steel and timber hybrid frame with prefab wall panels. Balanced ventilation, moderate insulation, flexible room layout adaptable to seasonal changes.",
    whyReasons: ["Adaptable to seasonal temperature variations", "Flexible layout suits different family structures", "Balanced ventilation for comfort year-round", "Cost-effective hybrid construction approach"],
  },
  coastal: {
    type: "Storm-Resistant Elevated Module",
    desc: "Reinforced concrete pile foundation with prefab lightweight panels. Aerodynamic roof profile, corrosion-resistant materials, and quick-connect utility systems.",
    whyReasons: ["Cyclone-resistant aerodynamic design", "Elevated structure handles storm surges", "Corrosion-resistant materials for coastal salt air", "Quick-connect systems enable fast emergency deployment"],
  },
  emergency: {
    type: "Foldable Rapid Relief Unit",
    desc: "Ultra-lightweight foldable modular unit designed for rapid deployment. Pre-assembled wall panels fold out, requiring minimal tools and labor. Ideal for disaster relief and extreme access zones.",
    whyReasons: ["Deploys in under 48 hours with minimal labor", "Foldable design fits on a single truck or helicopter", "No specialized tools required for assembly", "Designed for emergency and disaster-relief scenarios"],
  },
};

const terrainMods: Record<string, string[]> = {
  flat: ["Standard foundation pads", "Easy transport access"],
  hilly: ["Stepped foundation design", "Contour-adapted layout", "Retaining wall modules"],
  mountainous: ["Anchor-bolt foundation system", "Helicopter-liftable panels", "Compact footprint design"],
  riverine: ["Elevated pile foundation", "Flood-resistant lower panels", "Amphibious base option"],
  forest: ["Minimal clearing footprint", "Tree-integrated layout", "Natural canopy preservation"],
  coastal: ["Reinforced pile foundation", "Salt-resistant coatings", "Wind-braced frame"],
};

export function generateRecommendation(input: HousingInput): HousingRecommendation {
  // Determine climate key
  let climateKey: string;
  const cl = input.climate.toLowerCase();
  if (cl.includes("cold") || cl.includes("alpine") || cl.includes("misty")) climateKey = "cold";
  else if (cl.includes("arid") || cl.includes("desert") || cl.includes("hot")) climateKey = "arid";
  else if (cl.includes("coastal")) climateKey = "coastal";
  else if (
    cl.includes("tropical") ||
    cl.includes("humid") ||
    cl.includes("rainy") ||
    cl.includes("cool")
  ) climateKey = "tropical";
  else climateKey = "temperate";

  // Override for emergency/difficult access
  if (input.needFastAssembly && input.transportDifficulty === "extreme" && input.skilledLabor === "none") {
    climateKey = "emergency";
  }

  const design = designTypes[climateKey];
  const familyNum = parseInt(input.familySize) || 4;
  const baseArea = 200 + (familyNum - 1) * 120;

  const budgetMultiplier = input.budget === "low" ? 0.7 : input.budget === "high" ? 1.4 : 1;
  const baseCostPerSqFt = climateKey === "cold" ? 950 : climateKey === "coastal" ? 1100 : climateKey === "arid" ? 750 : climateKey === "emergency" ? 1200 : 850;
  const adjustedCost = Math.round(baseCostPerSqFt * budgetMultiplier);
  const totalCost = adjustedCost * baseArea;

  const modules = [
    { name: "Living Module", area: `${Math.round(baseArea * 0.35)} sq ft`, purpose: "Main living and community space" },
    { name: "Sleeping Module", area: `${Math.round(baseArea * 0.35)} sq ft`, purpose: `${Math.ceil(familyNum / 2)} sleeping areas with privacy partitions` },
    { name: "Kitchen-Utility Module", area: `${Math.round(baseArea * 0.2)} sq ft`, purpose: "Cooking, washing, and storage" },
    { name: "Sanitation Module", area: `${Math.round(baseArea * 0.1)} sq ft`, purpose: "Toilet and bathing facilities" },
  ];

  if (input.needExpandable) {
    modules.push({ name: "Expansion Module", area: `${Math.round(baseArea * 0.15)} sq ft`, purpose: "Future expansion zone for growing families" });
  }

  const localMats = input.localMaterials.length > 0 ? input.localMaterials : ["bamboo", "stone"];
  const materials = climateKey === "cold" || climateKey === "emergency"
    ? [
        { name: "Lightweight Steel Frames", percentage: 30, reason: "Structural integrity, durable for harsh climate", local: false },
        { name: "Insulated Sandwich Panels", percentage: 25, reason: "Superior thermal insulation", local: false },
        { name: "Fiber Cement Board", percentage: 20, reason: "Weather-resistant interior/exterior finishing", local: false },
        { name: localMats[0]?.charAt(0).toUpperCase() + localMats[0]?.slice(1) || "Stone", percentage: 15, reason: "Locally sourced foundation/wall material", local: true },
        { name: input.needSolar ? "Solar Roof Kit" : "Galvanized Roofing", percentage: 10, reason: input.needSolar ? "Integrated solar power generation" : "Weather-resistant roofing", local: false },
      ]
    : [
        { name: "Prefab Steel Frame Connectors", percentage: 25, reason: "Structural integrity and quick assembly", local: false },
        { name: localMats[0]?.charAt(0).toUpperCase() + localMats[0]?.slice(1) || "Bamboo", percentage: 30, reason: "Locally sourced, reduces transport cost", local: true },
        { name: "Compressed Earth Blocks", percentage: 20, reason: "High thermal mass, sustainable, on-site manufacture", local: true },
        { name: "Galvanized Roofing Sheets", percentage: 15, reason: "Weather-resistant, lightweight for transport", local: false },
        { name: "Recycled Composite Panels", percentage: 10, reason: "Insulation and interior finishing", local: false },
      ];

  const localPercentage = materials.filter(m => m.local).reduce((s, m) => s + m.percentage, 0);
  const sustainScore = Math.min(95, 40 + localPercentage + (input.offGridNeeds.length * 5) + (climateKey === "arid" ? 5 : 0));

  const climateSuitability = climateKey === "emergency" ? 75 : Math.min(98, 70 + (input.needThermalInsulation && climateKey === "cold" ? 20 : 10) + (input.needFloodProtection && (climateKey === "tropical" || climateKey === "coastal") ? 10 : 5));
  const affordability = input.budget === "low" ? 90 : input.budget === "high" ? 65 : 80;
  const deploymentEase = input.transportDifficulty === "extreme" ? 40 : input.transportDifficulty === "difficult" ? 60 : 85;

  const sustainFactors = [
    { name: "Local Material Usage", score: Math.min(100, localPercentage * 2), description: `${localPercentage}% materials sourced locally` },
    { name: "Energy Efficiency", score: climateKey === "cold" ? 85 : climateKey === "arid" ? 90 : 75, description: "Passive design strategies matched to climate" },
    { name: "Water Management", score: input.offGridNeeds.includes("rainwater harvesting") || input.needFloodProtection ? 90 : 60, description: input.needFloodProtection ? "Rainwater harvesting and flood protection included" : "Basic water management" },
    { name: "Waste Reduction", score: 80, description: "Prefabricated components minimize construction waste by 60%" },
    { name: "Cultural Compatibility", score: 85, description: "Design respects local building traditions" },
  ];

  const terrainKey = Object.keys(terrainMods).find(k => input.terrain.toLowerCase().includes(k)) || "flat";
  const transportWeeks = input.transportDifficulty === "extreme" ? 6 : input.transportDifficulty === "difficult" ? 4 : 2;
  const assemblyDays = climateKey === "emergency" ? "1-2 days" : `${transportWeeks + 8}-${transportWeeks + 12} days`;
  const workersNeeded = climateKey === "emergency" ? "4-6 workers" : input.skilledLabor === "none" ? "8-12 semi-skilled workers" : "6-8 workers";

  const deployment = {
    timeline: climateKey === "emergency" ? "1-2 weeks total" : `${transportWeeks + 8}-${transportWeeks + 12} weeks total`,
    phases: [
      { phase: "Site Assessment & Prep", duration: `${Math.ceil(transportWeeks / 2)} weeks`, description: "Ground clearing, foundation marking, community consultation" },
      { phase: "Material Transport", duration: `${transportWeeks} weeks`, description: `Delivery via ${input.transportDifficulty === "extreme" ? "helicopter/mule train" : input.transportDifficulty === "difficult" ? "off-road vehicles" : "standard trucks"}` },
      { phase: "Foundation Work", duration: "2-3 weeks", description: terrainMods[terrainKey]?.[0] || "Standard foundation" },
      { phase: "Module Assembly", duration: climateKey === "emergency" ? "1-2 days" : "3-4 weeks", description: "Prefab panel erection, structural connections, roof installation" },
      { phase: "Utilities & Finishing", duration: "2-3 weeks", description: "Electrical, plumbing, interior finishing, and handover" },
    ],
    logistics: [
      ...terrainMods[terrainKey] || [],
      `Budget allocation: ₹${totalCost.toLocaleString("en-IN")}`,
      `Total built area: ${baseArea} sq ft for ${familyNum} family members`,
    ],
    challenges: [
      input.transportDifficulty === "extreme" ? "Requires aerial or animal transport for last-mile delivery" : "Road access may need temporary improvements",
      input.disasterRisk !== "low" ? `${input.disasterRisk} disaster risk zone — reinforced connections recommended` : "Standard structural connections sufficient",
      "Community training required for basic maintenance",
      "Seasonal construction window may apply",
    ],
    workersRequired: workersNeeded,
    assemblyTime: assemblyDays,
    expandable: !!input.needExpandable,
  };

  return {
    designType: design.type,
    designDescription: design.desc,
    whyThisDesign: design.whyReasons,
    modules,
    materials,
    costEstimate: {
      total: `₹${totalCost.toLocaleString("en-IN")}`,
      perSqFt: `₹${adjustedCost.toLocaleString("en-IN")}`,
      breakdown: [
        { item: "Structure & Frame", cost: `₹${Math.round(totalCost * 0.35).toLocaleString("en-IN")}`, percentage: 35 },
        { item: "Materials & Panels", cost: `₹${Math.round(totalCost * 0.25).toLocaleString("en-IN")}`, percentage: 25 },
        { item: "Foundation", cost: `₹${Math.round(totalCost * 0.15).toLocaleString("en-IN")}`, percentage: 15 },
        { item: "Utilities & Off-Grid", cost: `₹${Math.round(totalCost * 0.15).toLocaleString("en-IN")}`, percentage: 15 },
        { item: "Transport & Labor", cost: `₹${Math.round(totalCost * 0.10).toLocaleString("en-IN")}`, percentage: 10 },
      ],
    },
    sustainability: { score: sustainScore, factors: sustainFactors },
    scores: { climateSuitability, affordability, deploymentEase },
    deployment,
  };
}
