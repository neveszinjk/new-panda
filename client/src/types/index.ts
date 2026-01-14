export interface ColorOption {
  name: string;
  image: string;
  inStock: boolean;
}

export interface iPhone {
  id: string;
  model: string;
  displayName: string;
  storage: string;
  originalPrice: number;
  discountedPrice: number;
  discount: number;
  image: string;
  colors: ColorOption[];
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
  color: string;
}
