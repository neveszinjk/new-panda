import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { iphones } from "@/data/products";
import { ArrowLeft, Check, Minus, Plus } from "lucide-react";

/**
 * Design: Minimalismo Corporativo Moderno
 * - Imagem do produto em destaque
 * - Informações organizadas em coluna
 * - Seletor de cores e quantidade
 * - Botão "Comprar Parcelado" em destaque
 */

export default function ProductDetail() {
  const [, navigate] = useLocation();
  const params = new URLSearchParams(window.location.search);
  const productId = window.location.pathname.split("/").pop();

  const product = iphones.find((p) => p.id === productId);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || "");
  const [selectedInstallments, setSelectedInstallments] = useState(12);

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: "Poppins" }}>
            Produto não encontrado
          </h1>
          <Button onClick={() => navigate("/")} className="bg-primary hover:bg-primary/90">
            Voltar
          </Button>
        </div>
      </div>
    );
  }

  const totalPrice = product.discountedPrice * quantity;
  const installmentValue = Math.round(totalPrice / selectedInstallments);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="container flex items-center justify-between h-16">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-primary hover:bg-secondary p-2 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span style={{ fontFamily: "Inter" }}>Voltar</span>
          </button>
          <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: "Poppins" }}>
            {product.displayName}
          </h1>
          <div className="w-12" />
        </div>
      </header>

      {/* Product Detail */}
      <section className="bg-white py-8 md:py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* Product Image */}
            <div className="flex items-center justify-center">
              <div className="w-full bg-secondary rounded-lg p-8 flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.displayName}
                  className="w-full h-auto max-w-sm"
                />
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              {/* Title and Price */}
              <div>
                <h1
                  className="text-3xl md:text-4xl font-bold text-foreground mb-4"
                  style={{ fontFamily: "Poppins" }}
                >
                  {product.displayName}
                </h1>
                <p className="text-lg text-secondary-foreground mb-6" style={{ fontFamily: "Inter" }}>
                  {product.storage} • {product.specs.processor}
                </p>

                {/* Price Display */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-baseline gap-3">
                    <span
                      className="text-4xl font-bold text-primary"
                      style={{ fontFamily: "Poppins" }}
                    >
                      R$ {product.discountedPrice.toLocaleString("pt-BR")}
                    </span>
                    <span className="text-lg text-muted-foreground line-through">
                      R$ {product.originalPrice.toLocaleString("pt-BR")}
                    </span>
                  </div>
                  <div className="inline-block bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-semibold">
                    Economize R$ {(product.originalPrice - product.discountedPrice).toLocaleString("pt-BR")}
                  </div>
                </div>
              </div>

              {/* Specifications */}
              <Card className="p-6 bg-secondary border-0">
                <h3 className="font-semibold text-foreground mb-4" style={{ fontFamily: "Poppins" }}>
                  Especificações
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-secondary-foreground" style={{ fontFamily: "Inter" }}>
                      Display
                    </span>
                    <span className="font-semibold text-foreground">{product.specs.display}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-foreground" style={{ fontFamily: "Inter" }}>
                      Processador
                    </span>
                    <span className="font-semibold text-foreground">{product.specs.processor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-foreground" style={{ fontFamily: "Inter" }}>
                      Câmera
                    </span>
                    <span className="font-semibold text-foreground">{product.specs.camera}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-foreground" style={{ fontFamily: "Inter" }}>
                      Bateria
                    </span>
                    <span className="font-semibold text-foreground">{product.specs.battery}</span>
                  </div>
                </div>
              </Card>

              {/* Color Selection */}
              <div>
                <h3 className="font-semibold text-foreground mb-4" style={{ fontFamily: "Poppins" }}>
                  Cores Disponíveis
                </h3>
                <div className="flex gap-3 flex-wrap">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 rounded-lg border-2 transition-all ${
                        selectedColor === color
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-primary/50"
                      }`}
                      style={{ fontFamily: "Inter" }}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selection */}
              <div>
                <h3 className="font-semibold text-foreground mb-4" style={{ fontFamily: "Poppins" }}>
                  Quantidade
                </h3>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 border border-border rounded-lg hover:bg-secondary transition-colors"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="text-xl font-semibold text-foreground w-8 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 border border-border rounded-lg hover:bg-secondary transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Installments Selection */}
              <div>
                <h3 className="font-semibold text-foreground mb-4" style={{ fontFamily: "Poppins" }}>
                  Parcelamento
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {[3, 6, 12, 24, 36, 40].map((installments) => (
                    <button
                      key={installments}
                      onClick={() => setSelectedInstallments(installments)}
                      className={`py-3 px-2 rounded-lg border-2 transition-all text-sm font-semibold ${
                        selectedInstallments === installments
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border hover:border-primary/50"
                      }`}
                      style={{ fontFamily: "Inter" }}
                    >
                      {installments}x
                    </button>
                  ))}
                </div>
                <p className="text-sm text-secondary-foreground mt-3" style={{ fontFamily: "Inter" }}>
                  R$ {installmentValue.toLocaleString("pt-BR")} por parcela
                </p>
              </div>

              {/* Order Summary */}
              <Card className="p-6 bg-secondary border-0 space-y-3">
                <div className="flex justify-between">
                  <span className="text-secondary-foreground" style={{ fontFamily: "Inter" }}>
                    Subtotal ({quantity}x)
                  </span>
                  <span className="font-semibold text-foreground">
                    R$ {totalPrice.toLocaleString("pt-BR")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-foreground" style={{ fontFamily: "Inter" }}>
                    Cor
                  </span>
                  <span className="font-semibold text-foreground">{selectedColor}</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between">
                  <span className="font-semibold text-foreground" style={{ fontFamily: "Poppins" }}>
                    Total
                  </span>
                  <span
                    className="text-2xl font-bold text-primary"
                    style={{ fontFamily: "Poppins" }}
                  >
                    R$ {totalPrice.toLocaleString("pt-BR")}
                  </span>
                </div>
              </Card>

              {/* CTA Buttons */}
              <div className="space-y-3">
                <Button
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg py-6"
                >
                  Comprar Parcelado
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-2 border-primary text-primary hover:bg-primary/5 font-bold text-lg py-6"
                >
                  Adicionar ao Carrinho
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-primary" />
                  <span className="text-sm text-secondary-foreground" style={{ fontFamily: "Inter" }}>
                    Frete Grátis
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-primary" />
                  <span className="text-sm text-secondary-foreground" style={{ fontFamily: "Inter" }}>
                    Garantia Oficial
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-primary" />
                  <span className="text-sm text-secondary-foreground" style={{ fontFamily: "Inter" }}>
                    Sem Juros
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-primary" />
                  <span className="text-sm text-secondary-foreground" style={{ fontFamily: "Inter" }}>
                    Entrega Rápida
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
