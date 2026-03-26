import { useState, useCallback, useEffect } from "react";
import { Search, MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Props {
  onLocationSelect: (lat: number, lng: number, name: string) => void;
  selectedLat?: number;
  selectedLng?: number;
}

const quickLocations = [
  { name: "Ooty", lat: 11.41, lng: 76.69 },
  { name: "Wayanad", lat: 11.6, lng: 76.08 },
  { name: "Leh-Ladakh", lat: 34.15, lng: 77.58 },
  { name: "Sundarbans", lat: 21.95, lng: 88.87 },
  { name: "Bastar", lat: 19.1, lng: 81.95 },
  { name: "Meghalaya", lat: 25.47, lng: 91.37 },
  { name: "Araku Valley", lat: 18.33, lng: 82.88 },
  { name: "Kutch", lat: 23.73, lng: 69.86 },
];

function LeafletMap({ marker, onMapClick, flyTarget }: {
  marker: { lat: number; lng: number } | null;
  onMapClick: (lat: number, lng: number) => void;
  flyTarget: { lat: number; lng: number } | null;
}) {
  const mapRef = useCallback((container: HTMLDivElement | null) => {
    if (!container || (container as any)._leafletMap) return;

    import("leaflet").then((L) => {
      const map = L.default.map(container).setView([22.5, 80], 5);
      (container as any)._leafletMap = map;

      L.default.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);

      let currentMarker: any = null;

      const addMarker = (lat: number, lng: number) => {
        if (currentMarker) map.removeLayer(currentMarker);
        currentMarker = L.default.marker([lat, lng]).addTo(map);
      };

      map.on("click", (e: any) => {
        const { lat, lng } = e.latlng;
        addMarker(lat, lng);
        onMapClick(lat, lng);
      });

      (container as any)._addMarker = addMarker;
      (container as any)._mapInstance = map;

      if (marker) {
        addMarker(marker.lat, marker.lng);
        map.setView([marker.lat, marker.lng], 10);
      }
    });

    return () => {
      if ((container as any)._leafletMap) {
        (container as any)._leafletMap.remove();
        (container as any)._leafletMap = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!flyTarget) return;
    const container = document.getElementById("hometown-map");
    if (container && (container as any)._mapInstance) {
      (container as any)._mapInstance.flyTo([flyTarget.lat, flyTarget.lng], 10, { duration: 1.5 });
      (container as any)._addMarker?.(flyTarget.lat, flyTarget.lng);
    }
  }, [flyTarget]);

  return (
    <div
      id="hometown-map"
      ref={mapRef}
      className="rounded-2xl overflow-hidden border border-border shadow-card"
      style={{ height: 380, width: "100%" }}
    />
  );
}

export default function MapLocationPicker({ onLocationSelect, selectedLat, selectedLng }: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [marker, setMarker] = useState<{ lat: number; lng: number } | null>(
    selectedLat && selectedLng ? { lat: selectedLat, lng: selectedLng } : null
  );
  const [flyTarget, setFlyTarget] = useState<{ lat: number; lng: number } | null>(null);

  const handleMapClick = useCallback(async (lat: number, lng: number) => {
    setMarker({ lat, lng });
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&zoom=10`);
      const data = await res.json();
      const name = data.address?.city || data.address?.town || data.address?.village || data.address?.county || data.address?.state || "Selected Location";
      onLocationSelect(lat, lng, name);
    } catch {
      onLocationSelect(lat, lng, "Selected Location");
    }
  }, [onLocationSelect]);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setSearching(true);
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchQuery)}&format=json&limit=1&countrycodes=in`);
      const data = await res.json();
      if (data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lng = parseFloat(data[0].lon);
        const name = data[0].display_name.split(",")[0];
        setMarker({ lat, lng });
        setFlyTarget({ lat, lng });
        onLocationSelect(lat, lng, name);
      }
    } catch { /* silently fail */ }
    setSearching(false);
  };

  const handleQuickSelect = (loc: typeof quickLocations[0]) => {
    setMarker({ lat: loc.lat, lng: loc.lng });
    setFlyTarget({ lat: loc.lat, lng: loc.lng });
    onLocationSelect(loc.lat, loc.lng, loc.name);
  };

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search a place in India..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSearch()}
            className="pl-10 rounded-xl h-11 bg-card"
          />
        </div>
        <Button onClick={handleSearch} disabled={searching} variant="outline" className="rounded-xl h-11 px-5">
          {searching ? "..." : "Search"}
        </Button>
      </div>

      {/* Quick locations */}
      <div className="flex flex-wrap gap-2">
        {quickLocations.map(loc => (
          <button
            key={loc.name}
            onClick={() => handleQuickSelect(loc)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-all duration-200 ${
              marker?.lat === loc.lat && marker?.lng === loc.lng
                ? "border-primary bg-primary/10 text-primary shadow-sm"
                : "border-border text-muted-foreground hover:border-primary/40 hover:bg-card"
            }`}
          >
            <MapPin className="w-3 h-3" />
            {loc.name}
          </button>
        ))}
      </div>

      {/* Map */}
      <LeafletMap marker={marker} onMapClick={handleMapClick} flyTarget={flyTarget} />

      {!marker && (
        <p className="text-sm text-muted-foreground text-center flex items-center justify-center gap-1.5 py-2">
          <Navigation className="w-3.5 h-3.5" /> Click on the map or search for a location to begin
        </p>
      )}
    </div>
  );
}
