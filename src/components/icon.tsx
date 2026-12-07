import {
  Activity, BadgeCheck, BarChart3, Briefcase, Building2, CalendarCheck, CalendarClock, CalendarDays, ClipboardCheck, Database,
  FileSpreadsheet, Gamepad2, Gauge, Globe, GraduationCap, Hammer, Handshake, Headphones, HeartPulse, Home, Inbox,
  KeyRound, Landmark, Laptop, LayoutGrid, ListChecks, Lock, Mail, Megaphone, MessageSquareText, Phone, PhoneCall,
  PhoneForwarded, Plug, Radar, Repeat, Rocket, Route, Search, Send, ShieldCheck, Smartphone, Sparkles, Store, Sun,
  Target, Timer, TrendingUp, Trophy, Truck, UserPlus, Users, Workflow, Zap, type LucideProps,
} from "lucide-react";

const icons = {
  Activity, BadgeCheck, BarChart3, Briefcase, Building2, CalendarCheck, CalendarClock, CalendarDays, ClipboardCheck, Database,
  FileSpreadsheet, Gamepad2, Gauge, Globe, GraduationCap, Hammer, Handshake, Headphones, HeartPulse, Home, Inbox,
  KeyRound, Landmark, Laptop, LayoutGrid, ListChecks, Lock, Mail, Megaphone, MessageSquareText, Phone, PhoneCall,
  PhoneForwarded, Plug, Radar, Repeat, Rocket, Route, Search, Send, ShieldCheck, Smartphone, Sparkles, Store, Sun,
  Target, Timer, TrendingUp, Trophy, Truck, UserPlus, Users, Workflow, Zap,
};

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Component = icons[name as IconName] ?? Sparkles;
  return <Component aria-hidden {...props} />;
}
