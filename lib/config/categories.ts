import {
  Utensils,
  Dumbbell,
  Briefcase,
  Gamepad2,
  Footprints,
  Wind,
  Heart,
  Sparkles,
  UtensilsCrossed,
  HardHat,
  Code2,
  Flower2,
  MoreHorizontal,
  type LucideIcon,
} from 'lucide-react';
import type { CategoryType } from '@/db/types';

export interface CategoryMeta {
  type: CategoryType;
  label: string;
  icon: LucideIcon;
  /** Tailwind text color class */
  color: string;
  /** Tailwind background color class (soft) */
  bg: string;
  /** Tailwind border color class (soft) */
  border: string;
}

export const CATEGORY_META: Record<CategoryType, CategoryMeta> = {
  food: {
    type: 'food',
    label: 'Food',
    icon: Utensils,
    color: 'text-amber-400',
    bg: 'bg-amber-400/10',
    border: 'border-amber-400/20',
  },
  workout: {
    type: 'workout',
    label: 'Workout',
    icon: Dumbbell,
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    border: 'border-green-400/20',
  },
  work: {
    type: 'work',
    label: 'Work',
    icon: Briefcase,
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/20',
  },
  gaming: {
    type: 'gaming',
    label: 'Gaming',
    icon: Gamepad2,
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
    border: 'border-purple-400/20',
  },
  walking: {
    type: 'walking',
    label: 'Walking',
    icon: Footprints,
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10',
    border: 'border-emerald-400/20',
  },
  jogging: {
    type: 'jogging',
    label: 'Jogging',
    icon: Wind,
    color: 'text-orange-400',
    bg: 'bg-orange-400/10',
    border: 'border-orange-400/20',
  },
  intimacy: {
    type: 'intimacy',
    label: 'Intimacy',
    icon: Heart,
    color: 'text-pink-400',
    bg: 'bg-pink-400/10',
    border: 'border-pink-400/20',
  },
  relationship: {
    type: 'relationship',
    label: 'Quality Time',
    icon: Sparkles,
    color: 'text-fuchsia-400',
    bg: 'bg-fuchsia-400/10',
    border: 'border-fuchsia-400/20',
  },
  restaurant: {
    type: 'restaurant',
    label: 'Restaurant',
    icon: UtensilsCrossed,
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
    border: 'border-yellow-400/20',
  },
  shift: {
    type: 'shift',
    label: 'BASF Shift',
    icon: HardHat,
    color: 'text-slate-400',
    bg: 'bg-slate-400/10',
    border: 'border-slate-400/20',
  },
  coding: {
    type: 'coding',
    label: 'Coding',
    icon: Code2,
    color: 'text-cyan-400',
    bg: 'bg-cyan-400/10',
    border: 'border-cyan-400/20',
  },
  selfcare: {
    type: 'selfcare',
    label: 'Self-Care',
    icon: Flower2,
    color: 'text-rose-400',
    bg: 'bg-rose-400/10',
    border: 'border-rose-400/20',
  },
  other: {
    type: 'other',
    label: 'Other',
    icon: MoreHorizontal,
    color: 'text-neutral-400',
    bg: 'bg-neutral-400/10',
    border: 'border-neutral-400/20',
  },
};

/** Ordered list of categories for the dashboard quick-action grid */
export const DASHBOARD_QUICK_ACTIONS: CategoryType[] = [
  'food',
  'workout',
  'work',
  'gaming',
  'walking',
  'coding',
  'relationship',
  'selfcare',
];

export function getCategoryMeta(type: CategoryType): CategoryMeta {
  return CATEGORY_META[type];
}
