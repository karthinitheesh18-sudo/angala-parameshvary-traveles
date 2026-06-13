export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  features: string[];
  iconName: string;
  image: string;
}

export interface StatItem {
  value: string;
  label: string;
  description: string;
  iconName: string;
}

export interface ValueItem {
  title: string;
  description: string;
  iconName: string;
}

export interface RouteHub {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  isOrigin?: boolean;
}

export interface CargoRoute {
  id: string;
  from: string;
  to: string;
  transitTime: string;
  status: 'active' | 'scheduled';
}

export interface InquiryForm {
  name: string;
  companyName: string;
  phone: string;
  email: string;
  requirement: string;
  origin: string;
  destination: string;
  vehicleType: string;
}
