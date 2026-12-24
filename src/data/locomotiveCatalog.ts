import cargoImg from "../assets/img/blank-cargo-truck-road.jpg";
import logisticsImg from "../assets/img/transport-logistics-concept.jpg";
import team1 from "../assets/img/man-working-as-truck-driver.jpg";
import team2 from "../assets/img/medium-shot-female-economist-working-office.jpg";
import team3 from "../assets/img/medium-shot-man-wearing-helmet.jpg";
import team4 from "../assets/img/young-worker-checks-wheel-truck-malfunction-service-work.jpg";

import cementSvg from "../assets/icons/noun-cement-truck-7138166.svg";
import dumpSvg from "../assets/icons/noun-dump-trucks-2817498.svg";
import fireSvg from "../assets/icons/noun-fire-trucks-7398337.svg";
import tankerSvg from "../assets/icons/noun-tanker-truck-6730056.svg";
import serviceSvg from "../assets/icons/noun-service-truck-4374515.svg";
import handshakeSvg from "../assets/icons/noun-handshake-3940522.svg";
import repairSvg from "../assets/icons/noun-truck-repair-2898638.svg";
import deliverySvg from "../assets/icons/noun-delivery-truck-7165971.svg";

export interface ServiceItem {
  slug: string;
  code: string;
  title: string;
  summary: string;
  deliverables: string[];
  sla: string;
  icon: string;
}

export interface CareerItem {
  slug: string;
  department: string;
  role: string;
  location: string;
  shift: string;
  summary: string;
  requirements: string[];
  photo: string;
  alt: string;
}

export interface FleetUnit {
  slug: string;
  name: string;
  category: string;
  rateLabel: string;
  payload: string;
  spec: string;
  icon: string;
  photo: string;
}

export const BRAND_SLOGAN = "Heavy Haul. Zero Guesswork.";

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    slug: "purchase",
    code: "SVC-01",
    title: "Fleet Acquisition",
    summary: "Inspected prime movers, chassis units, and trailers with verified maintenance logs.",
    deliverables: [
      "210-point mechanical audit",
      "Title & customs clearance",
      "Terminal handoff briefing",
    ],
    sla: "48h dossier turnaround",
    icon: handshakeSvg,
  },
  {
    slug: "repair",
    code: "SVC-02",
    title: "Bay & Roadside Repair",
    summary: "Heavy diesel diagnostics, brake/suspension rebuilds, and rapid recovery dispatch.",
    deliverables: [
      "OEM fault telemetry",
      "Mobile field mechanics",
      "Warranty-backed parts",
    ],
    sla: "24/7 corridor dispatch",
    icon: repairSvg,
  },
  {
    slug: "delivery",
    code: "SVC-03",
    title: "Corridor Delivery",
    summary: "Scheduled multi-stop freight movement with live milestone reporting.",
    deliverables: [
      "Route risk planning",
      "Seal & manifest checks",
      "Dedicated account desk",
    ],
    sla: "99.2% on-time target",
    icon: deliverySvg,
  },
];

export const CAREER_ITEMS: CareerItem[] = [
  {
    slug: "driver-careers",
    department: "Operations",
    role: "Commercial Linehaul Drivers",
    location: "Regional & Inter-State Corridors",
    shift: "Rotation / Scheduled Home Time",
    summary: "Operate late-model tractors on high-priority freight lanes with safety bonuses.",
    requirements: [
      "Valid heavy commercial license",
      "Clean defensive driving record",
      "Load securement familiarity",
    ],
    photo: team1,
    alt: "Commercial truck driver inside cab preparing for dispatch",
  },
  {
    slug: "office-careers",
    department: "Dispatch & Finance",
    role: "Fleet Coordinators & Analysts",
    location: "Terminal HQ",
    shift: "Day / Hybrid Operations",
    summary: "Coordinate load assignments, billing reconciliations, and client SLA reporting.",
    requirements: [
      "Spreadsheet & ERP fluency",
      "Clear vendor communication",
      "Detail-oriented documentation",
    ],
    photo: team2,
    alt: "Operations specialist reviewing logistics schedules at desk",
  },
  {
    slug: "shop-careers",
    department: "Maintenance",
    role: "Heavy Diesel Technicians",
    location: "Service Bays",
    shift: "Day & Night Bay Shifts",
    summary: "Execute drivetrain overhauls, pneumatics, electrical diagnostics, and PM schedules.",
    requirements: [
      "Commercial chassis experience",
      "Diagnostic scan proficiency",
      "PPE & bay safety compliance",
    ],
    photo: team3,
    alt: "Maintenance technician wearing safety helmet beside commercial truck",
  },
  {
    slug: "driver-training",
    department: "Safety Academy",
    role: "Instructor & Yard Mentors",
    location: "Training Yard",
    shift: "Structured Daytime",
    summary: "Coach new operators on backing, coupling, inspection discipline, and fuel economy.",
    requirements: [
      "5+ years accident-free haulage",
      "Coaching & evaluation skills",
      "DOT/safety standards mastery",
    ],
    photo: team4,
    alt: "Service technician inspecting heavy truck wheel assembly",
  },
];

export const FLEET_UNITS: FleetUnit[] = [
  {
    slug: "cement-mixers",
    name: "Cement Mixers",
    category: "Ready-Mix",
    rateLabel: "From $420 / day",
    payload: "10–12 m³ drum",
    spec: "High-torque drum haulage for pour schedules.",
    icon: cementSvg,
    photo: logisticsImg,
  },
  {
    slug: "dump-trucks",
    name: "Dump Trucks",
    category: "Earthworks",
    rateLabel: "From $360 / day",
    payload: "30–40 ton",
    spec: "Reinforced tippers for quarry and civil sites.",
    icon: dumpSvg,
    photo: cargoImg,
  },
  {
    slug: "tankers",
    name: "Bulk Tankers",
    category: "Liquid Freight",
    rateLabel: "From $490 / day",
    payload: "38,000 L",
    spec: "Baffled fuel and industrial liquid transport.",
    icon: tankerSvg,
    photo: cargoImg,
  },
  {
    slug: "mobile-service",
    name: "Mobile Service Units",
    category: "Field Support",
    rateLabel: "From $290 / callout",
    payload: "On-site rig",
    spec: "Compressor, welding, and diagnostic support.",
    icon: serviceSvg,
    photo: logisticsImg,
  },
  {
    slug: "fire-industrial",
    name: "Fire & Site Chassis",
    category: "Specialty",
    rateLabel: "Custom contract",
    payload: "Industrial spec",
    spec: "High-readiness perimeter and plant units.",
    icon: fireSvg,
    photo: logisticsImg,
  },
];