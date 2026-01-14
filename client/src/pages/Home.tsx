import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { iphones } from "@/data/products";
import { ShoppingCart, Search } from "lucide-react";

/**
 * Design: Minimalismo Corporativo Moderno
 * - Azul primário (#0066FF) como destaque
 * - Tipografia Poppins para títulos, Inter para corpo
 * - Cards com sombra sutil, grid responsivo
 * - Hero section com imagem gerada
 */

export default function Home() {
  const [, navigate] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredIphones = iphones.filter((iphone) =>
    iphone.displayName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleProductClick = (id: string) => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">i</span>
            </div>
            <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: "Poppins" }}>
              iPhone Store
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
              <ShoppingCart className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-white to-secondary overflow-hidden">
        <div className="container py-12 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div>
                <h2
                  className="text-4xl md:text-5xl font-bold text-foreground mb-4"
                  style={{ fontFamily: "Poppins" }}
                >
                  Até 40x <span className="text-primary">Parcelado</span>
                </h2>
                <p className="text-lg text-secondary-foreground" style={{ fontFamily: "Inter" }}>
                  Compre seu iPhone com as melhores condições de parcelamento. Sem juros e com
                  desconto exclusivo de 20%.
                </p>
              </div>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                onClick={() => {
                  const element = document.getElementById("products");
                  element?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Ver Modelos
              </Button>
            </div>
            <div className="hidden md:flex justify-center">
              <img
                src="/images/promotional-banner.png"
                alt="iPhone Promocional"
                className="w-full max-w-md h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="bg-white border-b border-border">
        <div className="container py-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar modelo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              style={{ fontFamily: "Inter" }}
            />
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section id="products" className="bg-background py-12 md:py-16">
        <div className="container">
          <h2
            className="text-3xl font-bold text-foreground mb-2"
            style={{ fontFamily: "Poppins" }}
          >
            Nossos Modelos
          </h2>
          <p className="text-secondary-foreground mb-8" style={{ fontFamily: "Inter" }}>
            Escolha entre os últimos modelos de iPhone com desconto de 20%
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredIphones.map((iphone) => (
              <Card
                key={iphone.id}
                className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
                onClick={() => handleProductClick(iphone.id)}
              >
                {/* Product Image */}
                <div className="relative bg-secondary h-64 flex items-center justify-center overflow-hidden">
                  <img
                    src={iphone.image}
                    alt={iphone.displayName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* Discount Badge */}
                  <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    -{iphone.discount}%
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3
                      className="text-lg font-semibold text-foreground"
                      style={{ fontFamily: "Poppins" }}
                    >
                      {iphone.displayName}
                    </h3>
                    <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter" }}>
                      {iphone.storage}
                    </p>
                  </div>

                  {/* Prices */}
                  <div className="space-y-1">
                    <div className="flex items-baseline gap-2">
                      <span
                        className="text-2xl font-bold text-primary"
                        style={{ fontFamily: "Poppins" }}
                      >
                        R$ {iphone.discountedPrice.toLocaleString("pt-BR")}
                      </span>
                      <span className="text-sm text-muted-foreground line-through">
                        R$ {iphone.originalPrice.toLocaleString("pt-BR")}
                      </span>
                    </div>
                    <p className="text-xs text-secondary-foreground" style={{ fontFamily: "Inter" }}>
                      ou {iphone.maxInstallments}x de R$ {iphone.installmentPrice.toLocaleString(
                        "pt-BR"
                      )}
                    </p>
                  </div>

                  {/* CTA Button */}
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                    Ver Detalhes
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {filteredIphones.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground" style={{ fontFamily: "Inter" }}>
                Nenhum modelo encontrado
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-primary-foreground py-8 border-t border-border">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4" style={{ fontFamily: "Poppins" }}>
                Sobre
              </h4>
              <p className="text-sm opacity-90" style={{ fontFamily: "Inter" }}>
                A melhor loja de iPhones com parcelamento flexível e descontos exclusivos.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4" style={{ fontFamily: "Poppins" }}>
                Atendimento
              </h4>
              <p className="text-sm opacity-90" style={{ fontFamily: "Inter" }}>
                Segunda a sexta: 9h às 18h
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4" style={{ fontFamily: "Poppins" }}>
                Contato
              </h4>
              <p className="text-sm opacity-90" style={{ fontFamily: "Inter" }}>
                contato@iphonestore.com
              </p>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm opacity-75">
            <p>© 2026 iPhone Store. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
