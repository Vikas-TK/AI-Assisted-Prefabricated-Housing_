import { motion } from "framer-motion";
import { HousingRecommendation } from "@/lib/recommendations";

interface Props {
  result: HousingRecommendation;
  familySize: number;
  isElevated: boolean;
  isCompact: boolean;
}

interface Room {
  label: string;
  dims: string;
  x: number;
  y: number;
  w: number;
  h: number;
  type: "living" | "bedroom" | "kitchen" | "bath" | "dining" | "stair" | "sitout" | "wc" | "utility" | "veranda";
}

interface Door {
  x: number;
  y: number;
  direction: "right" | "left" | "up" | "down";
  size?: number;
}

interface Window {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

const ROOM_COLORS: Record<string, string> = {
  living: "hsl(210 40% 96%)",
  bedroom: "hsl(340 30% 96%)",
  kitchen: "hsl(45 50% 95%)",
  bath: "hsl(190 40% 94%)",
  dining: "hsl(30 40% 95%)",
  stair: "hsl(0 0% 95%)",
  sitout: "hsl(140 30% 95%)",
  wc: "hsl(260 25% 95%)",
  utility: "hsl(0 0% 94%)",
  veranda: "hsl(120 25% 95%)",
};

const WALL = 6;
const MARGIN = 20;

function generateProfessionalLayout(familySize: number, isElevated: boolean, isCompact: boolean) {
  const bedroomCount = Math.max(1, Math.ceil(familySize / 2));
  const totalW = isCompact ? 460 : 540;
  const totalH = isCompact ? 580 : 660;

  const rooms: Room[] = [];
  const doors: Door[] = [];
  const windows: Window[] = [];

  if (isElevated) {
    // Elevated layout - 2-story feel with veranda
    const colLeft = totalW * 0.45;
    const colRight = totalW - colLeft - MARGIN * 2;

    // Top row
    rooms.push({
      label: "KITCHEN", dims: `${Math.round(colLeft / 10 * 3.5)}X${Math.round(totalH * 0.28 / 10 * 3.3)}`,
      x: MARGIN, y: MARGIN, w: colLeft * 0.6, h: totalH * 0.28, type: "kitchen"
    });
    rooms.push({
      label: "W/A", dims: `${Math.round(colLeft * 0.4 / 10 * 1.9)}X${Math.round(totalH * 0.28 / 10 * 3.3)}`,
      x: MARGIN + colLeft * 0.6 + WALL, y: MARGIN, w: colLeft * 0.4 - WALL, h: totalH * 0.28, type: "utility"
    });
    rooms.push({
      label: "BATH", dims: `${Math.round(colRight * 0.5 / 10 * 1.4)}X${Math.round(totalH * 0.28 / 10 * 2.1)}`,
      x: MARGIN + colLeft + WALL, y: MARGIN, w: colRight, h: totalH * 0.2, type: "bath"
    });

    // Middle row
    rooms.push({
      label: "DINING", dims: `${Math.round(colLeft * 0.55 / 10 * 2.5)}X${Math.round(totalH * 0.22 / 10 * 2.6)}`,
      x: MARGIN, y: MARGIN + totalH * 0.28 + WALL, w: colLeft * 0.55, h: totalH * 0.22, type: "dining"
    });
    rooms.push({
      label: "STAIR", dims: `${Math.round((colLeft * 0.45 + colRight) / 10 * 3.7)}X${Math.round(totalH * 0.22 / 10 * 2.8)}`,
      x: MARGIN + colLeft * 0.55 + WALL, y: MARGIN + totalH * 0.28 + WALL,
      w: colLeft * 0.45 + colRight - WALL, h: totalH * 0.3, type: "stair"
    });

    // Bottom row
    rooms.push({
      label: "W/C", dims: `${Math.round(colLeft * 0.45 / 10 * 2.0)}X${Math.round(totalH * 0.18 / 10 * 1.3)}`,
      x: MARGIN, y: MARGIN + totalH * 0.5 + WALL * 2, w: colLeft * 0.45, h: totalH * 0.14, type: "wc"
    });

    for (let i = 0; i < bedroomCount; i++) {
      const bh = (totalH * 0.3) / bedroomCount;
      rooms.push({
        label: `BEDROOM ${i + 1}`, dims: `${Math.round(colLeft * 0.6 / 10 * 3.5)}X${Math.round(bh / 10 * 3.5)}`,
        x: MARGIN, y: MARGIN + totalH * 0.64 + WALL * 3 + i * (bh + WALL), w: colLeft * 0.6, h: bh, type: "bedroom"
      });
    }

    rooms.push({
      label: "LIVING ROOM", dims: `${Math.round(colRight / 10 * 3.5)}X${Math.round(totalH * 0.32 / 10 * 3.5)}`,
      x: MARGIN + colLeft + WALL, y: MARGIN + totalH * 0.28 + totalH * 0.22 + WALL * 2,
      w: colRight, h: totalH * 0.32, type: "living"
    });

    rooms.push({
      label: "SITOUT", dims: `${Math.round(colRight * 0.7 / 10 * 2.8)}X${Math.round(totalH * 0.12 / 10 * 2.0)}`,
      x: MARGIN + colLeft + WALL + colRight * 0.15, y: totalH - MARGIN - totalH * 0.1,
      w: colRight * 0.7, h: totalH * 0.1, type: "sitout"
    });

    // Doors
    doors.push({ x: MARGIN + colLeft * 0.3, y: MARGIN + totalH * 0.28, direction: "down" });
    doors.push({ x: MARGIN + colLeft + WALL + colRight * 0.5, y: totalH - MARGIN - totalH * 0.1, direction: "down", size: 28 });

    // Windows
    windows.push({ x1: MARGIN, y1: MARGIN + 30, x2: MARGIN, y2: MARGIN + 55 });
    windows.push({ x1: MARGIN + colLeft + WALL + colRight, y1: MARGIN + totalH * 0.4, x2: MARGIN + colLeft + WALL + colRight, y2: MARGIN + totalH * 0.4 + 30 });
    windows.push({ x1: MARGIN + colLeft * 0.6 + 20, y1: MARGIN, x2: MARGIN + colLeft * 0.6 + 45, y2: MARGIN });
  } else {
    // Standard layout - like the reference floor plan
    const colLeft = totalW * 0.48;
    const colRight = totalW - colLeft - MARGIN * 2;

    // Kitchen - top left
    rooms.push({
      label: "KITCHEN", dims: `350X330`,
      x: MARGIN, y: MARGIN, w: colLeft * 0.65, h: totalH * 0.25, type: "kitchen"
    });

    // W/A - top middle
    rooms.push({
      label: "W/A", dims: `190X330`,
      x: MARGIN + colLeft * 0.65 + WALL, y: MARGIN, w: colLeft * 0.35 - WALL, h: totalH * 0.25, type: "utility"
    });

    // Bath - top right
    rooms.push({
      label: "BATH", dims: `140X210`,
      x: MARGIN + colLeft + WALL, y: MARGIN, w: colRight, h: totalH * 0.18, type: "bath"
    });

    // Dining - middle left
    rooms.push({
      label: "DINING", dims: `250X260`,
      x: MARGIN, y: MARGIN + totalH * 0.25 + WALL, w: colLeft * 0.55, h: totalH * 0.2, type: "dining"
    });

    // Stair - center
    rooms.push({
      label: "STAIR", dims: `370X280`,
      x: MARGIN + colLeft * 0.55 + WALL, y: MARGIN + totalH * 0.25 + WALL,
      w: colLeft * 0.45 + colRight - WALL, h: totalH * 0.25, type: "stair"
    });

    // W/C - left middle
    rooms.push({
      label: "W/C", dims: `200X130`,
      x: MARGIN, y: MARGIN + totalH * 0.45 + WALL * 2, w: colLeft * 0.45, h: totalH * 0.12, type: "wc"
    });

    // Bedrooms - bottom left
    const bedroomH = (totalH * 0.35) / bedroomCount;
    for (let i = 0; i < bedroomCount; i++) {
      rooms.push({
        label: `BEDROOM ${i + 1}`, dims: `350X350`,
        x: MARGIN, y: MARGIN + totalH * 0.57 + WALL * 3 + i * (bedroomH + WALL),
        w: colLeft * 0.65, h: bedroomH, type: "bedroom"
      });
    }

    // Living Room - right center
    rooms.push({
      label: "LIVING ROOM", dims: `350X350`,
      x: MARGIN + colLeft + WALL, y: MARGIN + totalH * 0.25 + WALL,
      w: colRight, h: totalH * 0.4, type: "living"
    });

    // Sitout - bottom right
    rooms.push({
      label: "SITOUT", dims: `280X200`,
      x: MARGIN + colLeft + WALL + colRight * 0.1, y: totalH - MARGIN - totalH * 0.12,
      w: colRight * 0.8, h: totalH * 0.12, type: "sitout"
    });

    // Doors
    doors.push({ x: MARGIN + colLeft * 0.33, y: MARGIN + totalH * 0.25, direction: "down" });
    doors.push({ x: MARGIN + colLeft + WALL, y: MARGIN + totalH * 0.45, direction: "right" });
    doors.push({ x: MARGIN + colLeft * 0.65 + WALL + 10, y: MARGIN + totalH * 0.57 + WALL * 3, direction: "down" });
    doors.push({ x: MARGIN + colLeft + WALL + colRight * 0.5, y: totalH - MARGIN - totalH * 0.12, direction: "down", size: 28 });

    // Windows
    windows.push({ x1: MARGIN, y1: MARGIN + 25, x2: MARGIN, y2: MARGIN + 55 });
    windows.push({ x1: MARGIN + colLeft + WALL + colRight, y1: MARGIN + totalH * 0.35, x2: MARGIN + colLeft + WALL + colRight, y2: MARGIN + totalH * 0.35 + 35 });
    windows.push({ x1: MARGIN + colLeft * 0.3, y1: totalH - MARGIN, x2: MARGIN + colLeft * 0.3 + 30, y2: totalH - MARGIN });
    windows.push({ x1: MARGIN + colLeft + WALL + colRight, y1: MARGIN + totalH * 0.55, x2: MARGIN + colLeft + WALL + colRight, y2: MARGIN + totalH * 0.55 + 25 });
  }

  const totalArea = 200 + (familySize - 1) * 120;
  return { rooms, doors, windows, width: totalW, height: totalH, totalArea };
}

function renderFurniture(room: Room) {
  const cx = room.x + room.w / 2;
  const cy = room.y + room.h / 2;
  const elements: JSX.Element[] = [];

  switch (room.type) {
    case "kitchen":
      // Counter / stove symbol
      elements.push(
        <rect key="counter" x={room.x + 8} y={room.y + 8} width={room.w * 0.7} height={12} rx={2} fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="0.8" opacity={0.4} />,
        <circle key="burner1" cx={room.x + 25} cy={room.y + 14} r={3} fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="0.6" opacity={0.4} />,
        <circle key="burner2" cx={room.x + 40} cy={room.y + 14} r={3} fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="0.6" opacity={0.4} />,
      );
      break;
    case "bedroom":
      // Bed
      const bedW = Math.min(room.w * 0.5, 55);
      const bedH = Math.min(room.h * 0.6, 40);
      elements.push(
        <rect key="bed" x={cx - bedW / 2} y={cy - bedH / 2 + 5} width={bedW} height={bedH} rx={3} fill="none" stroke="hsl(var(--primary))" strokeWidth="0.8" opacity={0.35} />,
        <rect key="pillow" x={cx - bedW / 2 + 3} y={cy - bedH / 2 + 7} width={bedW - 6} height={8} rx={2} fill="none" stroke="hsl(var(--primary))" strokeWidth="0.6" opacity={0.3} />,
      );
      break;
    case "living":
      // Sofa
      const sofaW = Math.min(room.w * 0.55, 65);
      elements.push(
        <rect key="sofa" x={cx - sofaW / 2} y={cy + 5} width={sofaW} height={16} rx={3} fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="0.8" opacity={0.35} />,
        <rect key="table" x={cx - 12} y={cy - 10} width={24} height={14} rx={2} fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="0.6" opacity={0.3} />,
      );
      break;
    case "dining":
      // Table with chairs
      elements.push(
        <rect key="table" x={cx - 18} y={cy - 10} width={36} height={20} rx={2} fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="0.8" opacity={0.35} />,
        ...[0, 1, 2].map(i => (
          <rect key={`chair-t-${i}`} x={cx - 14 + i * 12} y={cy - 16} width={8} height={4} rx={1} fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="0.5" opacity={0.3} />
        )),
        ...[0, 1, 2].map(i => (
          <rect key={`chair-b-${i}`} x={cx - 14 + i * 12} y={cy + 12} width={8} height={4} rx={1} fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="0.5" opacity={0.3} />
        )),
      );
      break;
    case "bath":
      // Toilet + basin symbols
      elements.push(
        <ellipse key="toilet" cx={cx} cy={cy + 5} rx={6} ry={8} fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="0.7" opacity={0.35} />,
        <rect key="basin" x={cx - 14} y={room.y + 8} width={10} height={8} rx={4} fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="0.6" opacity={0.3} />,
      );
      break;
    case "stair":
      // Stair treads
      const stairCount = 8;
      const stairW = room.w * 0.5;
      const stairH = room.h * 0.7;
      const treadH = stairH / stairCount;
      for (let i = 0; i < stairCount; i++) {
        elements.push(
          <line key={`tread-${i}`}
            x1={cx - stairW / 2} y1={room.y + room.h * 0.15 + i * treadH}
            x2={cx + stairW / 2} y2={room.y + room.h * 0.15 + i * treadH}
            stroke="hsl(var(--destructive))" strokeWidth="0.8" opacity={0.4} />
        );
      }
      // Arrow
      elements.push(
        <line key="arrow" x1={cx} y1={room.y + room.h * 0.15} x2={cx} y2={room.y + room.h * 0.85} stroke="hsl(var(--destructive))" strokeWidth="1" opacity={0.5} />,
        <polygon key="arrowhead" points={`${cx},${room.y + room.h * 0.85} ${cx - 4},${room.y + room.h * 0.8} ${cx + 4},${room.y + room.h * 0.8}`} fill="hsl(var(--destructive))" opacity={0.5} />,
      );
      break;
  }
  return elements;
}

function renderDoor(door: Door, i: number) {
  const size = door.size || 22;
  const { x, y, direction } = door;

  switch (direction) {
    case "down":
      return (
        <g key={`door-${i}`}>
          <line x1={x} y1={y} x2={x + size} y2={y} stroke="hsl(var(--foreground))" strokeWidth="2.5" />
          <path d={`M ${x} ${y} A ${size} ${size} 0 0 1 ${x + size} ${y + size * 0.7}`} fill="none" stroke="hsl(var(--primary))" strokeWidth="0.8" strokeDasharray="3,2" opacity={0.6} />
        </g>
      );
    case "right":
      return (
        <g key={`door-${i}`}>
          <line x1={x} y1={y} x2={x} y2={y + size} stroke="hsl(var(--foreground))" strokeWidth="2.5" />
          <path d={`M ${x} ${y} A ${size} ${size} 0 0 0 ${x + size * 0.7} ${y + size}`} fill="none" stroke="hsl(var(--primary))" strokeWidth="0.8" strokeDasharray="3,2" opacity={0.6} />
        </g>
      );
    default:
      return null;
  }
}

function renderWindow(win: Window, i: number) {
  return (
    <g key={`window-${i}`}>
      <line x1={win.x1} y1={win.y1} x2={win.x2} y2={win.y2} stroke="hsl(var(--primary))" strokeWidth="3" opacity={0.6} />
      <line x1={win.x1} y1={win.y1} x2={win.x2} y2={win.y2} stroke="hsl(190 80% 60%)" strokeWidth="1.5" opacity={0.8} />
    </g>
  );
}

export default function FloorPlanGenerator({ result, familySize, isElevated, isCompact }: Props) {
  const { rooms, doors, windows, width, height, totalArea } = generateProfessionalLayout(familySize, isElevated, isCompact);

  return (
    <div className="space-y-6">
      <div className="bg-card rounded-2xl border border-border/60 p-4 sm:p-8 overflow-x-auto shadow-card">
        <svg viewBox={`0 0 ${width} ${height + 50}`} className="w-full max-w-2xl mx-auto" style={{ minWidth: 320 }}>
          {/* Blueprint grid background */}
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="hsl(var(--border))" strokeWidth="0.3" opacity="0.5" />
            </pattern>
          </defs>
          <rect x="0" y="0" width={width} height={height} fill="url(#grid)" />

          {/* Outer walls */}
          <rect x={MARGIN - 2} y={MARGIN - 2} width={width - MARGIN * 2 + 4} height={height - MARGIN * 2 + 4}
            fill="none" stroke="hsl(var(--foreground))" strokeWidth="4" />
          <rect x={MARGIN} y={MARGIN} width={width - MARGIN * 2} height={height - MARGIN * 2}
            fill="hsl(var(--background))" stroke="hsl(var(--foreground))" strokeWidth="2" />

          {/* Rooms */}
          {rooms.map((room, i) => (
            <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.06, duration: 0.4 }}>
              {/* Room fill */}
              <rect x={room.x} y={room.y} width={room.w} height={room.h} rx={1}
                fill={ROOM_COLORS[room.type] || "hsl(var(--background))"} />
              {/* Inner walls */}
              <rect x={room.x} y={room.y} width={room.w} height={room.h} rx={1}
                fill="none" stroke="hsl(var(--foreground))" strokeWidth="1.5"
                strokeDasharray={room.type === "sitout" || room.type === "veranda" ? "6,4" : "none"} />

              {/* Furniture */}
              {renderFurniture(room)}

              {/* Room label */}
              <text x={room.x + room.w / 2} y={room.y + room.h / 2 - 4}
                textAnchor="middle" dominantBaseline="middle"
                className="text-[8px] font-bold tracking-wider"
                fill="hsl(var(--foreground))" opacity={0.85}>{room.label}</text>
              {/* Dimensions */}
              <text x={room.x + room.w / 2} y={room.y + room.h / 2 + 10}
                textAnchor="middle"
                className="text-[7px]"
                fill="hsl(var(--muted-foreground))">{room.dims}</text>
            </motion.g>
          ))}

          {/* Doors */}
          {doors.map((door, i) => renderDoor(door, i))}

          {/* Windows */}
          {windows.map((win, i) => renderWindow(win, i))}

          {/* Compass */}
          <g transform={`translate(${width - 40}, 40)`}>
            <circle cx="0" cy="0" r="14" fill="hsl(var(--background))" stroke="hsl(var(--border))" strokeWidth="1" />
            <polygon points="0,-10 -3,0 3,0" fill="hsl(var(--destructive))" opacity={0.7} />
            <polygon points="0,10 -3,0 3,0" fill="hsl(var(--muted-foreground))" opacity={0.3} />
            <text x="0" y="-12" textAnchor="middle" className="text-[6px] font-bold" fill="hsl(var(--destructive))" opacity={0.8}>N</text>
          </g>

          {/* Entry marker */}
          <g>
            <rect x={width / 2 - 18} y={height - MARGIN - 2} width="36" height="6" rx="2" fill="hsl(var(--primary))" opacity={0.5} />
            <text x={width / 2} y={height - MARGIN + 14} textAnchor="middle" className="text-[7px] font-semibold" fill="hsl(var(--primary))">MAIN ENTRY</text>
          </g>

          {/* Landscaping symbols at entry */}
          {[0, 1, 2, 3, 4].map(i => (
            <g key={`plant-${i}`} transform={`translate(${width / 2 - 50 + i * 22}, ${height - MARGIN + 22})`}>
              <circle cx="0" cy="0" r="6" fill="hsl(var(--accent))" opacity={0.2} />
              <text x="0" y="3" textAnchor="middle" className="text-[8px]">🌿</text>
            </g>
          ))}

          {/* Title block */}
          <rect x={10} y={height + 8} width={width - 20} height={36} rx={4} fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text x={20} y={height + 24} className="text-[8px] font-bold" fill="hsl(var(--foreground))">{result.designType.toUpperCase()}</text>
          <text x={20} y={height + 36} className="text-[6px]" fill="hsl(var(--muted-foreground))">TOTAL AREA: ~{totalArea} SQ FT | FAMILY: {familySize} MEMBERS</text>
          <text x={width - 30} y={height + 30} textAnchor="end" className="text-[7px] font-semibold" fill="hsl(var(--primary))">SCALE: NTS</text>
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 justify-center px-4">
        {[
          { color: "bg-[hsl(210_40%_96%)]", border: "border-[hsl(210_40%_90%)]", label: "Living" },
          { color: "bg-[hsl(340_30%_96%)]", border: "border-[hsl(340_30%_90%)]", label: "Bedrooms" },
          { color: "bg-[hsl(45_50%_95%)]", border: "border-[hsl(45_50%_88%)]", label: "Kitchen" },
          { color: "bg-[hsl(190_40%_94%)]", border: "border-[hsl(190_40%_88%)]", label: "Bath / WC" },
          { color: "bg-[hsl(140_30%_95%)]", border: "border-[hsl(140_30%_88%)]", label: "Outdoor" },
        ].map(item => (
          <div key={item.label} className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className={`w-4 h-4 rounded-sm ${item.color} ${item.border} border`} />
            <span className="font-medium">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
