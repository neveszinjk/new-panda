export interface iPhone {
  id: string;
  model: string;
  displayName: string;
  storage: string;
  originalPrice: number;
  discountedPrice: number;
  discount: number;
  image: string;
  colors: string[];
  colorImages?: Record<string, string>; // Mapeamento cor -> imagem
  specs: {
    display: string;
    processor: string;
    camera: string;
    battery: string;
  };
  maxInstallments: number;
  installmentPrice: number;
}

export interface CartItem {
  id: string;
  quantity: number;
  installments: number;
}
