import type { ComponentType } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  Award,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Filter,
  Gem,
  Globe,
  GraduationCap,
  HeartPulse,
  Image as ImageIcon,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Pause,
  Pencil,
  Phone,
  Play,
  Plus,
  RotateCcw,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Trash2,
  TrendingUp,
  Upload,
  UserCheck,
  Users,
  Video,
  Volume2,
  VolumeX,
  X,
  Zap,
} from "lucide-react";
import {
  SiFacebook,
  SiGooglemaps,
  SiInstagram,
  SiWhatsapp,
  SiX,
  SiYoutube,
} from "react-icons/si";
import {
  FaAward,
  FaHeartPulse,
  FaShieldHalved,
  FaUserDoctor,
} from "react-icons/fa6";
import {
  HiOutlineClipboardDocumentCheck,
  HiShieldCheck,
  HiSparkles,
} from "react-icons/hi2";

type IconProps = {
  className?: string;
  size?: number;
  strokeWidth?: number;
  "aria-hidden"?: boolean;
};

export const ICON_REGISTRY = {
  Phone,
  Mail,
  MapPin,
  CalendarDays,
  Clock,
  ClipboardCheck,
  BookOpen,
  Download,
  Gem,
  GraduationCap,
  Star,
  TrendingUp,
  UserCheck,
  ShieldCheck,
  Award,
  HeartPulse,
  Sparkles,
  CheckCircle: CheckCircle2,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  ArrowUpDown,
  Menu,
  X,
  Image: ImageIcon,
  Video,
  LayoutDashboard,
  Settings,
  Users,
  LogOut,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Search,
  Filter,
  Stethoscope,
  Zap,
  FileText,
  MessageCircle,
  Play,
  Pause,
  Volume2,
  VolumeX,
  RotateCcw,
  Send,
  Plus,
  Upload,
  ExternalLink,
  Globe,
  Lock,
  Check,
  AlertCircle,
  // React Icons (fa6 & hi2)
  FaUserDoctor,
  FaAward,
  FaHeartPulse,
  FaShieldHalved,
  HiSparkles,
  HiShieldCheck,
  HiClipboardCheck: HiOutlineClipboardDocumentCheck,
  // Simple Icons (brands)
  SiWhatsapp,
  SiInstagram,
  SiFacebook,
  SiYoutube,
  SiX,
  SiGooglemaps,
} satisfies Record<string, ComponentType<IconProps>>;

export type AppIconName = keyof typeof ICON_REGISTRY;

export const CMS_CLINIC_ICON_OPTIONS: { value: AppIconName; label: string }[] = [
  { value: "ShieldCheck", label: "Clinical Safety (Shield)" },
  { value: "Award", label: "Recognition / Award" },
  { value: "Sparkles", label: "Aesthetic Glow (Sparkles)" },
  { value: "HeartPulse", label: "Medical Care (Pulse)" },
  { value: "Stethoscope", label: "Dermatologist Led" },
  { value: "GraduationCap", label: "Academy Fellowship" },
  { value: "Gem", label: "Luxury Beauty Studio" },
  { value: "CheckCircle2", label: "Verified Protocol" },
  { value: "CalendarDays", label: "Appointments & Planning" },
  { value: "Clock", label: "Duration & Longevity" },
  { value: "FileText", label: "Clinical Documentation" },
  { value: "Zap", label: "Precision Laser" },
  { value: "FaUserDoctor", label: "Specialist Doctor" },
  { value: "HiSparkles", label: "Refined Finish" },
];

export function AppIcon({
  name,
  className = "h-4 w-4 shrink-0",
  strokeWidth = 1.75,
}: {
  name?: string;
  className?: string;
  strokeWidth?: number;
}) {
  const key = (name && name in ICON_REGISTRY ? name : "Sparkles") as AppIconName;
  const Component = ICON_REGISTRY[key];
  return <Component className={className} strokeWidth={strokeWidth} aria-hidden />;
}

export function SocialPlatformIcon({
  platform,
  className = "h-4 w-4 shrink-0",
}: {
  platform: string;
  className?: string;
}) {
  switch (platform) {
    case "instagram":
      return <SiInstagram className={className} aria-hidden />;
    case "youtube":
      return <SiYoutube className={className} aria-hidden />;
    case "facebook":
      return <SiFacebook className={className} aria-hidden />;
    case "x":
      return <SiX className={className} aria-hidden />;
    case "google_maps":
      return <SiGooglemaps className={className} aria-hidden />;
    default:
      return <Globe className={className} aria-hidden />;
  }
}

export { SiWhatsapp, SiInstagram, SiFacebook, SiYoutube, SiX, SiGooglemaps };
