export interface GridItem {
  id: string;
  title: string;
  icon: string;
  iconType?: 'emoji' | 'material' | 'text';
  materialIconName?: string;
  color: string;
  textColor?: string;
  size?: number;
  fontSize?: number;
  x: number;
  y: number;
  screen?: string;
}

export interface ItemDefinition {
  id: string;
  title: string;
  icon: string;
  iconType?: 'emoji' | 'material' | 'text';
  materialIconName?: string;
  color: string;
  textColor: string;
  size: number;
  fontSize: number;
}


