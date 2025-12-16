export interface OrnamentData {
  id: string;
  icon: string;
  label: string;
  position: [number, number, number];
  scale: number;
}

export interface AppState {
  isCardOpen: boolean;
  openCard: () => void;
  closeCard: () => void;
}