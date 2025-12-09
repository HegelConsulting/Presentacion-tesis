export interface SlideProps {
  isActive?: boolean;
}

export interface ChartData {
  name: string;
  latency: number;
  depth?: number;
}

export enum SlideType {
  TITLE,
  CONTENT,
  CHART,
  CONCLUSION
}