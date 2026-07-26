export interface StatItem {
  title: string;
  value: string | number;
  change: string;
  isPositive: boolean;
  type: "links" | "clicks" | "countries" | "conversion";
}
