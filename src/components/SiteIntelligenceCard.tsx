import { motion } from "framer-motion";
import { MapPin, Mountain, Cloud, AlertTriangle, Lightbulb, Truck } from "lucide-react";
import { LocationData } from "@/lib/locationIntelligence";

interface Props {
  location: LocationData;
}

export default function SiteIntelligenceCard({ location }: Props) {
  const items = [
    { icon: MapPin, label: "Region", value: location.name },
    { icon: Mountain, label: "Terrain", value: location.terrain },
    { icon: Cloud, label: "Climate", value: location.climate },
    { icon: AlertTriangle, label: "Deploy Challenge", value: location.deploymentChallenge },
    { icon: Truck, label: "Transport", value: location.transportAccess },
    { icon: Lightbulb, label: "Key Need", value: location.keyDesignNeed },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-card rounded-2xl p-6 shadow-card border border-border/60"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center">
          <MapPin className="w-4 h-4 text-primary-foreground" />
        </div>
        <h3 className="font-display text-lg text-foreground">Site Analysis</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * i, duration: 0.3 }}
            className="flex items-start gap-3 bg-muted/40 rounded-xl p-3.5"
          >
            <div className="w-8 h-8 rounded-lg gradient-sage flex items-center justify-center shrink-0">
              <item.icon className="w-3.5 h-3.5 text-secondary-foreground" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground font-medium">{item.label}</div>
              <div className="text-sm font-medium text-foreground">{item.value}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-5 p-4 rounded-xl bg-primary/5 border border-primary/15"
      >
        <div className="flex items-center gap-2 mb-1.5">
          <Lightbulb className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">Strategy</span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{location.designStrategy}</p>
      </motion.div>
    </motion.div>
  );
}
