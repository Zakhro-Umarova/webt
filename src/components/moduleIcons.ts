import { BookOpen, Film, Globe, GraduationCap, History, Image as ImageIcon, Layers, Map as MapIcon, Network, Users, type LucideIcon } from "lucide-react";
import type { ModuleIcon } from "@/data/modules";

export const moduleIcons: Record<ModuleIcon, LucideIcon> = {
  globe: Globe, history: History, users: Users, network: Network, layers: Layers,
  map: MapIcon, film: Film, image: ImageIcon, book: BookOpen, graduation: GraduationCap,
};
