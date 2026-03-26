import { motion, AnimatePresence } from "framer-motion";
import { Home, Layers, IndianRupee, Truck, ArrowLeft, Download, MapPin, CheckCircle, BarChart3, Zap, Shield, TrendingUp, Grid3X3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HousingRecommendation, HousingInput } from "@/lib/recommendations";
import { LocationData } from "@/lib/locationIntelligence";
import { useNavigate } from "react-router-dom";

interface Props {
  result: HousingRecommendation;
  input: HousingInput;
  location: LocationData | null;
  onReset: () => void;
  aiInsight?: string;
  aiLoading?: boolean;
}

const fadeIn = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
});

const staggerContainer = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { delay, staggerChildren: 0.06 },
});

function ScoreRing({ score, label, size = 84 }: { score: number; label: string; size?: number }) {
  const r = size * 0.36;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? "hsl(var(--secondary))" : score >= 60 ? "hsl(var(--primary))" : "hsl(var(--destructive))";
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="-rotate-90" viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="hsl(var(--muted))" strokeWidth="3.5" />
          <motion.circle
            cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth="3.5"
            strokeDasharray={circumference}
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            className="text-lg font-bold text-foreground"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.3 }}
          >
            {score}
          </motion.span>
        </div>
      </div>
      <span className="text-[11px] text-muted-foreground text-center font-medium leading-tight">{label}</span>
    </div>
  );
}

function DashboardCard({ icon: Icon, title, children, className = "", delay = 0 }: {
  icon: React.ElementType; title: string; children: React.ReactNode; className?: string; delay?: number;
}) {
  return (
    <motion.div {...fadeIn(delay)}
      whileHover={{ y: -2 }}
      className={`bg-card rounded-2xl border border-border/50 shadow-card hover:shadow-elevated transition-all duration-300 overflow-hidden ${className}`}>
      <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-border/30 bg-muted/20">
        <div className="w-8 h-8 rounded-lg gradient-hero flex items-center justify-center shadow-sm">
          <Icon className="w-4 h-4 text-primary-foreground" />
        </div>
        <h3 className="text-sm font-semibold text-foreground tracking-tight">{title}</h3>
      </div>
      <div className="p-5">{children}</div>
    </motion.div>
  );
}

export default function RecommendationResults({ result, input, location, onReset, aiInsight, aiLoading }: Props) {
  const navigate = useNavigate();
  const familySize = parseInt(input.familySize) || 4;

  const handleViewFloorPlan = () => {
    navigate("/floor-plan", { state: { result, input, location, familySize, isElevated: false, isCompact: false } });
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      {/* Top bar */}
      <motion.div {...fadeIn(0)} className="flex items-center justify-between">
        <Button variant="outline" size="sm" onClick={onReset} className="rounded-xl gap-1.5 hover:bg-muted/60 transition-colors">
          <ArrowLeft className="w-4 h-4" /> New Assessment
        </Button>
        <Button variant="outline" size="sm" onClick={() => window.print()} className="rounded-xl gap-1.5 hover:bg-muted/60 transition-colors">
          <Download className="w-4 h-4" /> Export
        </Button>
      </motion.div>

      {/* Row 1: AI Analysis + Recommended Housing Model */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <DashboardCard icon={Zap} title="✨ AI Analysis" delay={0.05}>
          {aiLoading ? (
            <div className="flex flex-col items-center gap-3 py-8">
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-primary border-t-transparent"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="absolute inset-2 rounded-full border-2 border-accent border-b-transparent"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
              </div>
              <div className="text-center">
                <p className="text-xs font-medium text-foreground">Analyzing terrain data for {input.locationName || "selected location"}...</p>
                <p className="text-[11px] text-muted-foreground mt-1">Evaluating climate, materials & site conditions</p>
              </div>
            </div>
          ) : aiInsight ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="bg-primary/5 border border-primary/15 rounded-xl p-4"
            >
              <p className="text-sm text-foreground leading-relaxed">{aiInsight}</p>
            </motion.div>
          ) : (
            <p className="text-sm text-muted-foreground italic">AI insight not available.</p>
          )}
        </DashboardCard>

        <DashboardCard icon={Home} title="Recommended Housing Model" delay={0.1}>
          <h3 className="text-xl font-display text-foreground mb-4">{result.designType}</h3>
          <div className="grid grid-cols-2 gap-2.5">
            {result.modules.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.05, duration: 0.35 }}
                className="bg-muted/40 rounded-xl p-3 hover:bg-muted/60 transition-colors"
              >
                <div className="font-semibold text-xs text-foreground">{m.name}</div>
                <div className="text-[11px] text-primary font-medium mt-0.5">{m.area}</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">{m.purpose}</div>
              </motion.div>
            ))}
          </div>
        </DashboardCard>
      </div>

      {/* Row 2: Recommended Materials + Location Intelligence */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <DashboardCard icon={Layers} title="Recommended Materials" delay={0.2}>
          <div className="space-y-3.5">
            {result.materials.map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.4 }}
                className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-medium text-xs text-foreground">{m.name}</span>
                    {m.local && (
                      <span className="text-[9px] uppercase tracking-wider bg-secondary/10 text-secondary px-1.5 py-0.5 rounded-full font-semibold">
                        Local
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-muted-foreground mt-0.5 truncate">{m.reason}</div>
                </div>
                <div className="w-24 shrink-0">
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div className="h-full bg-secondary rounded-full" initial={{ width: 0 }} animate={{ width: `${m.percentage}%` }} transition={{ delay: 0.35 + i * 0.08, duration: 0.6, ease: "easeOut" }} />
                  </div>
                  <div className="text-[10px] text-muted-foreground text-right mt-0.5 font-medium">{m.percentage}%</div>
                </div>
              </motion.div>
            ))}
          </div>
        </DashboardCard>

        {location && (
          <DashboardCard icon={MapPin} title="Location Intelligence" delay={0.25}>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: "Site", value: location.name },
                { label: "Terrain", value: location.terrain },
                { label: "Climate", value: location.climate },
                { label: "Elevation", value: location.elevation },
                { label: "Challenge", value: location.deploymentChallenge },
                { label: "Transport", value: location.transportAccess },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.04, duration: 0.3 }}
                  className="bg-muted/40 rounded-xl p-3 hover:bg-muted/60 transition-colors"
                >
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">{item.label}</div>
                  <div className="text-xs font-medium text-foreground mt-1">{item.value}</div>
                </motion.div>
              ))}
            </div>
          </DashboardCard>
        )}
      </div>

      {/* Row 3: Deployment Feasibility + Cost Estimation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <DashboardCard icon={Truck} title="Deployment Feasibility" delay={0.3}>
          <div className="grid grid-cols-2 gap-2.5 mb-5">
            {[
              { label: "Assembly", value: result.deployment.assemblyTime, icon: Zap },
              { label: "Workers", value: result.deployment.workersRequired, icon: Shield },
              { label: "Transport", value: input.transportDifficulty === "extreme" ? "Helicopter" : input.transportDifficulty === "difficult" ? "Off-road" : "Road", icon: Truck },
              { label: "Expandable", value: result.deployment.expandable ? "Yes" : "No", icon: TrendingUp },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.05 }}
                className="bg-muted/40 rounded-xl p-3 text-center hover:bg-muted/60 transition-colors"
              >
                <item.icon className="w-4 h-4 text-primary mx-auto mb-1.5" />
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">{item.label}</div>
                <div className="text-xs font-bold text-foreground mt-0.5">{item.value}</div>
              </motion.div>
            ))}
          </div>
          <div className="text-xs font-semibold text-foreground mb-2">
            Timeline: <span className="text-primary">{result.deployment.timeline}</span>
          </div>
          <div className="space-y-0 mt-3">
            {result.deployment.phases.map((p, i) => (
              <div key={p.phase} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4 + i * 0.08, type: "spring", stiffness: 300 }}
                    className="w-7 h-7 rounded-full gradient-hero flex items-center justify-center text-[10px] font-bold text-primary-foreground shadow-sm"
                  >
                    {i + 1}
                  </motion.div>
                  {i < result.deployment.phases.length - 1 && <div className="w-px flex-1 bg-border/60 mt-1" />}
                </div>
                <div className="pb-4">
                  <div className="text-xs font-semibold text-foreground">{p.phase} <span className="text-primary font-medium">({p.duration})</span></div>
                  <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">{p.description}</p>
                </div>
              </div>
            ))}
          </div>
          {result.deployment.challenges.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-4 p-3.5 rounded-xl bg-destructive/5 border border-destructive/15"
            >
              <div className="text-[11px] font-semibold text-foreground mb-1.5">Key Challenges</div>
              <ul className="space-y-1">
                {result.deployment.challenges.map((c, i) => (
                  <li key={i} className="text-[11px] text-muted-foreground flex items-start gap-1.5">
                    <span className="text-destructive mt-0.5">•</span> {c}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </DashboardCard>

        <DashboardCard icon={IndianRupee} title="Cost Estimation" className="h-full" delay={0.35}>
          <div className="flex items-baseline gap-2 mb-4">
            <motion.span
              className="text-2xl font-display text-foreground"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              {result.costEstimate.total}
            </motion.span>
            <span className="text-xs text-muted-foreground">({result.costEstimate.perSqFt}/sq ft)</span>
          </div>
          <div className="space-y-2.5">
            {result.costEstimate.breakdown.map((b, i) => (
              <motion.div key={b.item} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.06, duration: 0.35 }}
                className="flex items-center gap-2">
                <span className="text-xs text-foreground w-24 font-medium truncate">{b.item}</span>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div className="h-full bg-primary/50 rounded-full" initial={{ width: 0 }} animate={{ width: `${b.percentage}%` }} transition={{ delay: 0.5 + i * 0.08, duration: 0.6, ease: "easeOut" }} />
                </div>
                <span className="text-xs text-muted-foreground w-20 text-right font-medium">{b.cost}</span>
              </motion.div>
            ))}
          </div>
        </DashboardCard>
      </div>

      {/* Row 4: Suitability Scores + Why This Design */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <DashboardCard icon={BarChart3} title="Suitability Scores" delay={0.4}>
          <div className="grid grid-cols-4 gap-4 py-2">
            <ScoreRing score={result.sustainability.score} label="Sustainability" />
            <ScoreRing score={result.scores.climateSuitability} label="Climate Fit" />
            <ScoreRing score={result.scores.affordability} label="Affordability" />
            <ScoreRing score={result.scores.deploymentEase} label="Deploy Ease" />
          </div>
        </DashboardCard>

        <DashboardCard icon={CheckCircle} title="Why This Design" delay={0.45}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {result.whyThisDesign.map((reason, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.05, duration: 0.35 }}
                className="flex items-start gap-2.5 p-2.5 bg-secondary/5 rounded-xl hover:bg-secondary/10 transition-colors">
                <CheckCircle className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
                <span className="text-xs text-foreground leading-relaxed">{reason}</span>
              </motion.div>
            ))}
          </div>
        </DashboardCard>
      </div>

      {/* Row 5: Floor Plan CTA — full width */}
      <DashboardCard icon={Grid3X3} title="2D Blueprint & 3D Model" className="col-span-full" delay={0.5}>
        <div className="text-center py-5">
          <p className="text-sm text-muted-foreground mb-6">
            View the auto-generated blueprint and 3D model for a family of {familySize} in {location?.climate?.toLowerCase() || "detected"} climate.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }} transition={{ type: "spring", stiffness: 400 }}>
              <Button onClick={handleViewFloorPlan} className="gradient-hero text-primary-foreground rounded-xl px-7 py-5 text-sm shadow-glow">
                <Grid3X3 className="w-4 h-4 mr-2" /> View 2D Blueprint
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }} transition={{ type: "spring", stiffness: 400 }}>
              <Button onClick={handleViewFloorPlan} variant="outline" className="rounded-xl px-7 py-5 text-sm border-primary/30 hover:bg-primary/5">
                <Grid3X3 className="w-4 h-4 mr-2" /> View 3D Model
              </Button>
            </motion.div>
          </div>
        </div>
      </DashboardCard>
    </div>
  );
}
