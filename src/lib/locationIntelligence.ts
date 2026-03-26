export interface LocationData {
  lat: number;
  lng: number;
  name: string;
  terrain: string;
  climate: string;
  elevation: string;
  deploymentChallenge: string;
  designStrategy: string;
  transportAccess: string;
  keyDesignNeed: string;
  suggestedMaterials: string[];
}

interface KnownRegion {
  name: string;
  lat: number;
  lng: number;
  radius: number;
  terrain: string;
  climate: string;
  elevation: string;
  deploymentChallenge: string;
  designStrategy: string;
  transportAccess: string;
  keyDesignNeed: string;
  suggestedMaterials: string[];
}

const knownRegions: KnownRegion[] = [
  { name: "Ooty", lat: 11.41, lng: 76.69, radius: 40, terrain: "Hilly", climate: "Cold / Misty", elevation: "2240m", deploymentChallenge: "Medium", designStrategy: "Insulated modular prefab housing", transportAccess: "Moderate", keyDesignNeed: "Thermal insulation and slope-friendly structure", suggestedMaterials: ["timber", "stone", "insulated panels"] },
  { name: "Wayanad", lat: 11.6, lng: 76.08, radius: 35, terrain: "Hilly / Forest", climate: "Humid / Cool", elevation: "700-2100m", deploymentChallenge: "Medium-High", designStrategy: "Elevated bamboo eco module", transportAccess: "Moderate", keyDesignNeed: "Rain protection and natural ventilation", suggestedMaterials: ["bamboo", "timber", "thatch"] },
  { name: "Araku Valley", lat: 18.33, lng: 82.88, radius: 30, terrain: "Hilly / Forest", climate: "Cool / Humid", elevation: "900m", deploymentChallenge: "High", designStrategy: "Steel panel shelter with insulated walls", transportAccess: "Difficult", keyDesignNeed: "Thermal insulation and durable modular framing", suggestedMaterials: ["timber", "stone", "steel"] },
  { name: "Dandeli", lat: 15.25, lng: 74.62, radius: 25, terrain: "Forest", climate: "Humid / Rainy", elevation: "470m", deploymentChallenge: "Medium", designStrategy: "Bamboo eco module with raised floor", transportAccess: "Moderate", keyDesignNeed: "Raised floor, sloped roof, natural ventilation", suggestedMaterials: ["bamboo", "timber", "thatch"] },
  { name: "Sundarbans", lat: 21.95, lng: 88.87, radius: 50, terrain: "Riverine / Coastal", climate: "Tropical Humid", elevation: "0-10m", deploymentChallenge: "High", designStrategy: "Storm-resistant elevated module", transportAccess: "Difficult (boat access)", keyDesignNeed: "Flood-resistant, elevated, cyclone-ready", suggestedMaterials: ["bamboo", "steel", "insulated panels"] },
  { name: "Thar Desert", lat: 26.9, lng: 70.9, radius: 80, terrain: "Flat / Desert", climate: "Arid / Hot", elevation: "200m", deploymentChallenge: "Medium", designStrategy: "Insulated earth-block module", transportAccess: "Moderate", keyDesignNeed: "High thermal mass, sand-resistant", suggestedMaterials: ["clay / mud", "stone", "laterite"] },
  { name: "Leh-Ladakh", lat: 34.15, lng: 77.58, radius: 60, terrain: "Mountainous", climate: "Cold / Alpine", elevation: "3500m", deploymentChallenge: "Extreme", designStrategy: "Double-shell insulated cabin", transportAccess: "Very Difficult", keyDesignNeed: "Extreme cold insulation, compact design", suggestedMaterials: ["stone", "insulated panels", "steel"] },
  { name: "Andaman", lat: 11.67, lng: 92.73, radius: 40, terrain: "Coastal / Forest", climate: "Tropical Humid", elevation: "0-100m", deploymentChallenge: "High", designStrategy: "Storm-resistant elevated module", transportAccess: "Sea transport only", keyDesignNeed: "Cyclone resistance, corrosion-proof materials", suggestedMaterials: ["bamboo", "timber", "steel"] },
  { name: "Bastar", lat: 19.1, lng: 81.95, radius: 50, terrain: "Forest / Hilly", climate: "Tropical Humid", elevation: "550m", deploymentChallenge: "High", designStrategy: "Bamboo eco module", transportAccess: "Difficult", keyDesignNeed: "Forest-adapted, minimal clearing, ventilation", suggestedMaterials: ["bamboo", "timber", "thatch"] },
  { name: "Meghalaya", lat: 25.47, lng: 91.37, radius: 50, terrain: "Hilly / Forest", climate: "Humid / Very Rainy", elevation: "1500m", deploymentChallenge: "High", designStrategy: "Elevated bamboo eco module with steep roof", transportAccess: "Difficult", keyDesignNeed: "Extreme rain protection, steep roof, raised floor", suggestedMaterials: ["bamboo", "timber", "stone"] },
  { name: "Kutch", lat: 23.73, lng: 69.86, radius: 60, terrain: "Flat / Desert", climate: "Arid / Hot", elevation: "50m", deploymentChallenge: "Medium", designStrategy: "Insulated earth-block module", transportAccess: "Moderate", keyDesignNeed: "Earthquake resistance, thermal mass", suggestedMaterials: ["clay / mud", "stone", "laterite"] },
  { name: "Chennai Coast", lat: 13.08, lng: 80.27, radius: 30, terrain: "Coastal / Flat", climate: "Tropical Humid", elevation: "5m", deploymentChallenge: "Low-Medium", designStrategy: "Storm-resistant elevated module", transportAccess: "Easy", keyDesignNeed: "Cyclone resistance, flood elevation", suggestedMaterials: ["steel", "insulated panels", "bamboo"] },
];

function haversineDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function inferFromCoordinates(lat: number, lng: number): Omit<LocationData, 'name'> {
  let terrain = "Flat Plains";
  let climate = "Temperate";
  let elevation = "~100m";
  let deploymentChallenge = "Low";
  let designStrategy = "Hybrid frame modular home";
  let transportAccess = "Easy";
  let keyDesignNeed = "Balanced ventilation and moderate insulation";
  let suggestedMaterials = ["timber", "stone", "steel"];

  if (lat > 30 && lng > 74 && lng < 80) {
    terrain = "Mountainous"; climate = "Cold / Alpine"; elevation = ">3000m";
    deploymentChallenge = "Extreme"; designStrategy = "Double-shell insulated cabin";
    transportAccess = "Very Difficult"; keyDesignNeed = "Extreme cold insulation, compact design";
    suggestedMaterials = ["stone", "insulated panels", "steel"];
  }
  else if ((lat > 8 && lat < 20) && (lng > 73 && lng < 78)) {
    terrain = "Hilly / Forest"; climate = "Humid / Cool"; elevation = "500-2000m";
    deploymentChallenge = "Medium-High"; designStrategy = "Elevated bamboo eco module";
    transportAccess = "Moderate"; keyDesignNeed = "Rain protection and natural ventilation";
    suggestedMaterials = ["bamboo", "timber", "thatch"];
  }
  else if ((lat > 15 && lat < 22) && (lng > 79 && lng < 84)) {
    terrain = "Hilly / Forest"; climate = "Tropical Humid"; elevation = "300-900m";
    deploymentChallenge = "High"; designStrategy = "Bamboo eco module";
    transportAccess = "Difficult"; keyDesignNeed = "Forest-adapted, ventilation";
    suggestedMaterials = ["bamboo", "timber", "laterite"];
  }
  else if ((lat > 24 && lat < 30) && (lng > 68 && lng < 74)) {
    terrain = "Flat / Desert"; climate = "Arid / Hot"; elevation = "100-300m";
    deploymentChallenge = "Medium"; designStrategy = "Insulated earth-block module";
    transportAccess = "Moderate"; keyDesignNeed = "High thermal mass, sand-resistant";
    suggestedMaterials = ["clay / mud", "stone", "laterite"];
  }
  else if ((lat > 22 && lat < 28) && (lng > 88 && lng < 97)) {
    terrain = "Hilly / Forest"; climate = "Humid / Very Rainy"; elevation = "500-2000m";
    deploymentChallenge = "High"; designStrategy = "Elevated bamboo eco module with steep roof";
    transportAccess = "Difficult"; keyDesignNeed = "Extreme rain protection, steep roof";
    suggestedMaterials = ["bamboo", "timber", "stone"];
  }
  else if (lat < 15 && (lng > 77 || lng < 74)) {
    terrain = "Coastal"; climate = "Tropical Humid"; elevation = "0-50m";
    deploymentChallenge = "Medium"; designStrategy = "Storm-resistant elevated module";
    transportAccess = "Moderate"; keyDesignNeed = "Cyclone resistance, corrosion-proof materials";
    suggestedMaterials = ["steel", "bamboo", "insulated panels"];
  }
  else if ((lat > 24 && lat < 30) && (lng > 78 && lng < 88)) {
    terrain = "Flat Plains"; climate = "Temperate / Humid"; elevation = "50-200m";
    deploymentChallenge = "Low"; designStrategy = "Hybrid frame modular home";
    transportAccess = "Easy"; keyDesignNeed = "Flood resistance, ventilation";
    suggestedMaterials = ["timber", "stone", "steel"];
  }

  return { lat, lng, terrain, climate, elevation, deploymentChallenge, designStrategy, transportAccess, keyDesignNeed, suggestedMaterials };
}

export function analyzeLocation(lat: number, lng: number, placeName?: string): LocationData {
  // Check known regions first
  let closestRegion: KnownRegion | null = null;
  let closestDist = Infinity;

  for (const region of knownRegions) {
    const dist = haversineDistance(lat, lng, region.lat, region.lng);
    if (dist < region.radius && dist < closestDist) {
      closestRegion = region;
      closestDist = dist;
    }
  }

  if (closestRegion) {
    return {
      lat, lng,
      name: placeName || closestRegion.name,
      terrain: closestRegion.terrain,
      climate: closestRegion.climate,
      elevation: closestRegion.elevation,
      deploymentChallenge: closestRegion.deploymentChallenge,
      designStrategy: closestRegion.designStrategy,
      transportAccess: closestRegion.transportAccess,
      keyDesignNeed: closestRegion.keyDesignNeed,
      suggestedMaterials: closestRegion.suggestedMaterials,
    };
  }

  const inferred = inferFromCoordinates(lat, lng);
  return { ...inferred, name: placeName || `Location (${lat.toFixed(2)}°N, ${lng.toFixed(2)}°E)` };
}

export function locationToClimate(location: LocationData): string {
  const c = location.climate.toLowerCase();
  if (c.includes("cold") || c.includes("alpine") || c.includes("misty")) return "Cold / Alpine";
  if (c.includes("arid") || c.includes("desert") || c.includes("hot")) return "Arid / Desert";
  if (c.includes("tropical") || c.includes("humid")) return "Tropical Humid";
  if (c.includes("coastal")) return "Coastal";
  return "Temperate";
}

export function locationToTerrain(location: LocationData): string {
  const t = location.terrain.toLowerCase();
  if (t.includes("mountain")) return "Mountainous";
  if (t.includes("hill")) return "Hilly";
  if (t.includes("river") || t.includes("flood")) return "Riverine / Floodplain";
  if (t.includes("forest")) return "Forest / Dense Vegetation";
  if (t.includes("coastal")) return "Coastal";
  if (t.includes("desert")) return "Flat Plains";
  return "Flat Plains";
}

export function locationToTransport(location: LocationData): string {
  const d = location.deploymentChallenge.toLowerCase();
  if (d.includes("extreme") || d.includes("very")) return "extreme";
  if (d.includes("high") || d.includes("difficult")) return "difficult";
  return "easy";
}
