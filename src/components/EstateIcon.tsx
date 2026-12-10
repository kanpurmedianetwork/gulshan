import {
  Activity,
  CarFront,
  Columns3,
  Droplets,
  Dumbbell,
  Flower2,
  Footprints,
  GraduationCap,
  HeartPulse,
  Leaf,
  PawPrint,
  ShoppingBag,
  Sparkles,
  Store,
  Sun,
  Target,
  TrainFront,
  Trees,
  Waves,
  Wine,
} from 'lucide-react';

export type EstateIconKey =
  | 'energy'
  | 'jogging'
  | 'skate'
  | 'senior'
  | 'children'
  | 'meditation'
  | 'pool'
  | 'lotus'
  | 'cricket'
  | 'pet'
  | 'gym'
  | 'banquet'
  | 'pergola'
  | 'golfcart'
  | 'commercial'
  | 'university'
  | 'metro'
  | 'shopping'
  | 'hospital';

const ICON_MAP = {
  energy: Leaf,
  jogging: Footprints,
  skate: Activity,
  senior: Sun,
  children: Trees,
  meditation: Sparkles,
  pool: Waves,
  lotus: Flower2,
  cricket: Target,
  pet: PawPrint,
  gym: Dumbbell,
  banquet: Wine,
  pergola: Columns3,
  golfcart: CarFront,
  commercial: Store,
  university: GraduationCap,
  metro: TrainFront,
  shopping: ShoppingBag,
  hospital: HeartPulse,
} satisfies Record<EstateIconKey, typeof Droplets>;

interface EstateIconProps {
  name: EstateIconKey;
  className?: string;
  strokeWidth?: number;
}

export function EstateIcon({ name, className = 'h-5 w-5', strokeWidth = 1.4 }: EstateIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} strokeWidth={strokeWidth} />;
}
