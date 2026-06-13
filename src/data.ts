import { ServiceItem, StatItem, ValueItem, CargoRoute, RouteHub } from './types';

export const COMPAN_STATS: StatItem[] = [
  {
    value: "17+",
    label: "Years Experience",
    description: "Industry leaders in reliable heavy commercial transport operations since 2009",
    iconName: "Award"
  },
  {
    value: "2000+",
    label: "Driver Network",
    description: "Experienced, verified commercial vehicle operators deployed Pan-India",
    iconName: "Users"
  },
  {
    value: "Pan-India",
    label: "Operational Coverage",
    description: "Seamless transport network across all major manufacturing & port hubs in India",
    iconName: "MapPin"
  },
  {
    value: "100%",
    label: "Compliant POD Process",
    description: "Prompt, verified Proof of Delivery documentation & submission management",
    iconName: "FileCheck"
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "heavy-vehicle",
    title: "Heavy Commercial Vehicle Transportation",
    description: "Specialized logistics and delivery of heavy-duty trucks, prime movers, and industrial chassis across India.",
    detailedDescription: "Angalaeswari Transport specializes in the secure physical transport and transit coordination of heavy commercial vehicles. We operate a specialized workflow ensuring that empty commercial chassis, prime movers, tippers, and specialty heavy machinery are transported safely from manufacturing lines to dealerships and major ports across the nation.",
    features: [
      "Experienced heavy vehicle transit operators",
      "Robust en-route fuel and transit allowance management",
      "GPS-enabled transit status reports",
      "Comprehensive vehicle pre-delivery inspection checks",
      "Fast, reliable delivery of flatbed, trailer, and prime movers"
    ],
    iconName: "Truck",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "pod-management",
    title: "Proof of Delivery (POD) Management",
    description: "Prompt document collection, electronic validation, and strict submission compliance for enterprise clients.",
    detailedDescription: "In the shipping ecosystem, a Proof of Delivery is the lifeblood of corporate billing and supply chain visibility. We pride ourselves on a flawless POD system where physical delivery confirmations are digitized, processed, and delivered back to our principals with strict turnaround time guarantees.",
    features: [
      "SLA-driven physical POD collection and returning",
      "Immediate digital copy scanning and electronic archiving",
      "Uncompromising audit trails for high-volume billing verification",
      "Seamless integration with client transport management portals",
      "Discrepancy resolution and real-time support desks"
    ],
    iconName: "FileCheck",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "fleet-movement",
    title: "Fleet Movement Support",
    description: "Coordinated mass delivery solutions for large corporate orders and multi-location commercial dealerships.",
    detailedDescription: "Moving major fleets of new commercial vehicles requires advanced routing coordination and substantial driver mobilization. With an active pool of over 2,000 drivers nationwide, we have the capability to dispatch large fleets concurrently, maintaining convoy discipline and uniform delivery schedules.",
    features: [
      "Rapid mobilization for high-volume enterprise orders",
      "Convoy coordination with experienced team leads",
      "Strategic direct-to-port logistics for exports",
      "Dynamic route optimization to bypass congested zones",
      "Dedicated account managers for large-scale operations"
    ],
    iconName: "Layers",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "logistics-coordination",
    title: "Logistics Coordination Support",
    description: "End-to-end transportation planning, route diagnostics, driver compliance, and professional safety management.",
    detailedDescription: "Beyond the physical transit of commercial vehicles, our team provides intensive operational planning. From checking physical route heights and clearance limitations for oversized assets to ensuring compliance with state regulations, we make transportation hassle-free.",
    features: [
      "Pre-route path mapping and bridge clearance assessments",
      "Comprehensive driver safety briefings and transit rules checklists",
      "24/7 dedicated control room support for mechanical or route emergencies",
      "Liaison support with state transit authorities for permits",
      "Statutory compliance for E-Way Bills and transport documentation"
    ],
    iconName: "Briefcase",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800"
  }
];

export const CORE_VALUES: ValueItem[] = [
  {
    title: "Reliability",
    description: "We deliver on our promises, period. Over 17 years, we have maintained a standard of dependable truck operations.",
    iconName: "ShieldCheck"
  },
  {
    title: "Safety First",
    description: "The safety of our drivers, vehicles, and the public is non-negotiable. We conduct strict vehicle checks and safe-driving audits.",
    iconName: "AlertTriangle"
  },
  {
    title: "Integrity",
    description: "Transparent billing, honest communication about delays, and highly compliant legal registrations form the bedrock of our company.",
    iconName: "Activity"
  },
  {
    title: "Unwavering Commitment",
    description: "We are committed to helping commercial manufacturers and traders keep their supply lines open, regardless of terrain and timeline.",
    iconName: "CalendarClock"
  },
  {
    title: "Operational Transparency",
    description: "Providing clear status reports, authentic document sharing, and honest communication at every freight milestone.",
    iconName: "Eye"
  }
];

export const INDUSTRIES_SERVED = [
  {
    name: "Commercial Vehicle Manufacturers",
    description: "Transporting brand new commercial vehicle chassis, dumpers, buses, and prime movers from assembly plants to distribution nodes.",
    icon: "Layers"
  },
  {
    name: "Fleet Operators",
    description: "Relocating existing vehicle fleets, prime movers, and specialized logistics carriers to active project sites across India.",
    icon: "Users"
  },
  {
    name: "Transport Companies",
    description: "Serving as trusted physical transit partners for major express cargo carriers requiring bulk chassis mobilization support.",
    icon: "TrendingUp"
  },
  {
    name: "Logistics Partners",
    description: "Providing on-demand heavy trucking support and backup logistics capacity for transnational supply chains.",
    icon: "Network"
  },
  {
    name: "Industrial Businesses",
    description: "Deploying high-duty machinery, construction vehicles, and heavy chassis directly to industrial projects.",
    icon: "Building"
  }
];

export const OPERATIONAL_HUBS: RouteHub[] = [
  { id: 'chennai', name: 'Chennai Hub (HQ)', latitude: 13.0827, longitude: 80.2707, isOrigin: true },
  { id: 'mumbai', name: 'Mumbai Terminal', latitude: 19.0760, longitude: 72.8777 },
  { id: 'delhi', name: 'Delhi NCR Hub', latitude: 28.6139, longitude: 77.2090 },
  { id: 'kolkata', name: 'Kolkata Depot', latitude: 22.5726, longitude: 88.3639 },
  { id: 'hyderabad', name: 'Hyderabad Junction', latitude: 17.3850, longitude: 78.4867 },
  { id: 'bangalore', name: 'Bangalore Depot', latitude: 12.9716, longitude: 77.5946 },
  { id: 'ahmedabad', name: 'Ahmedabad Port Terminal', latitude: 23.0225, longitude: 72.5714 },
  { id: 'pune', name: 'Pune Trans-hub', latitude: 18.5204, longitude: 73.8567 }
];

export const POPULAR_ROUTES: CargoRoute[] = [
  { id: 'route-1', from: 'Chennai, TN', to: 'Mumbai, MH', transitTime: '48-60 Hrs', status: 'active' },
  { id: 'route-2', from: 'Chennai, TN', to: 'Delhi NCR', transitTime: '72-84 Hrs', status: 'active' },
  { id: 'route-3', from: 'Chennai, TN', to: 'Kolkata, WB', transitTime: '64-76 Hrs', status: 'active' },
  { id: 'route-4', from: 'Chennai, TN', to: 'Bangalore, KA', transitTime: '12-16 Hrs', status: 'active' },
  { id: 'route-5', from: 'Chennai, TN', to: 'Pune, MH', transitTime: '44-52 Hrs', status: 'active' },
  { id: 'route-6', from: 'Chennai, TN', to: 'Ahmedabad, GJ', transitTime: '60-72 Hrs', status: 'active' }
];

export const FAQS_DATA = [
  {
    question: "What types of vehicle transport does Angalaeswari Transport support?",
    answer: "We specialize in the drive-away and flatbed transportation of heavy commercial vehicles, including medium and heavy trucks, tippers, cargo chassis, prime movers, multi-axle trailers, and industrial utility vehicles."
  },
  {
    question: "How long has Angalaeswari Transport been in operation?",
    answer: "We have been operating in the heavy commercial logistics sector for over 17 years, serving India's top vehicle manufacturers, dealership networks, and logistics organizations since 2009."
  },
  {
    question: "How are drivers selected and verified?",
    answer: "Our network of over 2000+ drivers undergoes rigorous background verification, commercial license validation, and safety checks. We select drivers who are highly experienced with heavy-duty vehicles and long-route navigation across national highways."
  },
  {
    question: "Can we track the progress of our vehicles in transit?",
    answer: "Yes, we provide standard transit reports and point-to-point status updates. Our operations desk is in continuous communication with convoy leaders, ensuring reliable progress updates and timely ETA notifications."
  },
  {
    question: "Are your services registered under MSME?",
    answer: "Yes, Angalaeswari Transport is a fully registered MSME enterprise under the Government of India, adhering strictly to commercial enterprise protocols, tax compliances, and industry regulations."
  },
  {
    question: "What is your Proof of Delivery (POD) turnaround time?",
    answer: "We recognize that physical POD flow is critical. We scan physical PODs within hours of delivery and coordinate the express physical return of the original hard copies directly to our client's head offices under a strict service agreement."
  }
];
