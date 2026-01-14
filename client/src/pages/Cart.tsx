import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { CartItem } from "@/types";
import { ArrowLeft, CreditCard, Store, Banknote, Check, Shield, Clock } from "lucide-react";

/**
 * Página de Carrinho - Opções de Pagamento
 * - Resumo do produto selecionado
 * - 3 opções de pagamento:
 *   1. Pagar à vista (PIX) → vai para cadastro de endereço
 *   2. Pagar parcelado com Cartão → (a definir)
 *   3. Pagar parcelado direto com a loja → solicita CPF
 */

export default function Cart() {
  const [, navigate] = useLocation();
  const [cartItem, setCartItem] = useState<CartItem | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);

  useEffect(() => {
    const savedItem = localStorage.getItem("cartItem");
    if (savedItem) {
      setCartItem(JSON.parse(savedItem));
    }
  }, []);

  if (!cartItem) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-xl font-bold text-gray-800 mb-4">
            Carrinho vazio
          </h1>
          <button
            onClick={() => navigate("/catalogo")}
            className="magalu-btn-green px-6 py-2 rounded-lg font-semibold"
          >
            Ver produtos
          </button>
        </div>
      </div>
    );
  }

  const pixPrice = Math.round(cartItem.price * 0.9);
  const installmentValue = Math.round(cartItem.price / 40);

  const handlePaymentSelect = (method: string) => {
    setSelectedPayment(method);
  };

  const handleContinue = () => {
    if (selectedPayment === "pix") {
      // Salvar método de pagamento e ir para cadastro de endereço
      localStorage.setItem("paymentMethod", "pix");
      navigate("/endereco");
    } else if (selectedPayment === "card") {
      // Salvar método de pagamento e ir para cadastro de endereço
      localStorage.setItem("paymentMethod", "card");
      navigate("/endereco");
    } else if (selectedPayment === "store") {
      // Ir para página de solicitação de CPF
      localStorage.setItem("paymentMethod", "store");
      navigate("/cpf");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 magalu-header">
        <div className="flex items-center px-3 py-3">
          <button
            onClick={() => window.history.back()}
            className="p-1 text-white"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-bold text-white ml-3">Carrinho</h1>
        </div>
      </header>

      {/* Product Summary */}
      <div className="bg-white px-4 py-4">
        <div className="flex gap-4">
          <img
            src={cartItem.image}
            alt={cartItem.productName}
            className="w-20 h-20 object-contain bg-gray-50 rounded-lg"
          />
          <div className="flex-1">
            <h2 className="text-sm font-semibold text-gray-800 mb-1">
              {cartItem.productName}
            </h2>
            <p className="text-xs text-gray-500 mb-1">
              Cor: {cartItem.color}
            </p>
            <p className="text-xs text-gray-500 mb-2">
              Quantidade: {cartItem.quantity}
            </p>
            <p className="text-lg font-bold text-gray-800">
              R$ {(cartItem.price * cartItem.quantity).toLocaleString("pt-BR")}
            </p>
          </div>
        </div>
      </div>

      {/* Payment Options Title */}
      <div className="px-4 py-4">
        <h2 className="text-lg font-bold text-gray-800 mb-2">
          Escolha como pagar
        </h2>
        <p className="text-sm text-gray-600">
          Selecione a forma de pagamento que preferir
        </p>
      </div>

      {/* Payment Options */}
      <div className="px-4 space-y-3">
        {/* Opção 1: Pagar à vista (PIX) */}
        <button
          onClick={() => handlePaymentSelect("pix")}
          className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
            selectedPayment === "pix"
              ? "border-[#00A650] bg-green-50"
              : "border-gray-200 bg-white"
          }`}
        >
          <div className="flex items-start gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              selectedPayment === "pix" ? "bg-[#00A650]" : "bg-gray-100"
            }`}>
              <Banknote className={`w-5 h-5 ${
                selectedPayment === "pix" ? "text-white" : "text-gray-600"
              }`} />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-800">Pagar à vista</h3>
                {selectedPayment === "pix" && (
                  <Check className="w-5 h-5 text-[#00A650]" />
                )}
              </div>
              <p className="text-sm text-gray-600 mt-1">
                PIX, boleto ou transferência
              </p>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-xl font-bold magalu-price-green">
                  R$ {(pixPrice * cartItem.quantity).toLocaleString("pt-BR")}
                </span>
                <span className="text-sm text-green-600">10% de desconto</span>
              </div>
            </div>
          </div>
        </button>

        {/* Opção 2: Pagar parcelado com Cartão */}
        <button
          onClick={() => handlePaymentSelect("card")}
          className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
            selectedPayment === "card"
              ? "border-[#0086FF] bg-blue-50"
              : "border-gray-200 bg-white"
          }`}
        >
          <div className="flex items-start gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              selectedPayment === "card" ? "bg-[#0086FF]" : "bg-gray-100"
            }`}>
              <CreditCard className={`w-5 h-5 ${
                selectedPayment === "card" ? "text-white" : "text-gray-600"
              }`} />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-800">Pagar parcelado com Cartão</h3>
                {selectedPayment === "card" && (
                  <Check className="w-5 h-5 text-[#0086FF]" />
                )}
              </div>
              <p className="text-sm text-gray-600 mt-1">
                Cartão de crédito em até 12x
              </p>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-xl font-bold text-gray-800">
                  12x de R$ {Math.round((cartItem.price * cartItem.quantity) / 12).toLocaleString("pt-BR")}
                </span>
                <span className="text-sm text-gray-500">sem juros</span>
              </div>
            </div>
          </div>
        </button>

        {/* Opção 3: Pagar parcelado direto com a loja */}
        <button
          onClick={() => handlePaymentSelect("store")}
          className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
            selectedPayment === "store"
              ? "border-[#E83E8C] bg-pink-50"
              : "border-gray-200 bg-white"
          }`}
        >
          <div className="flex items-start gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              selectedPayment === "store" ? "bg-[#E83E8C]" : "bg-gray-100"
            }`}>
              <Store className={`w-5 h-5 ${
                selectedPayment === "store" ? "text-white" : "text-gray-600"
              }`} />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-800">Parcelado direto com a loja</h3>
                {selectedPayment === "store" && (
                  <Check className="w-5 h-5 text-[#E83E8C]" />
                )}
              </div>
              <p className="text-sm text-gray-600 mt-1">
                Sem cartão de crédito, em até 40x
              </p>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-xl font-bold text-gray-800">
                  40x de R$ {(installmentValue * cartItem.quantity).toLocaleString("pt-BR")}
                </span>
                <span className="text-sm text-gray-500">sem juros</span>
              </div>
              
              {/* Destaque do programa */}
              <div className="mt-3 p-3 bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg">
                <p className="text-xs font-semibold text-[#E83E8C] mb-2">
                  Programa exclusivo Magalu + Apple
                </p>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Check className="w-3 h-3 text-[#00A650]" />
                    <span className="text-xs text-gray-700">Sem consulta ao SPC/SERASA</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3 h-3 text-[#00A650]" />
                    <span className="text-xs text-gray-700">Crédito para negativados</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3 h-3 text-[#00A650]" />
                    <span className="text-xs text-gray-700">Sem cartão de crédito</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Security Info */}
      <div className="px-4 py-6">
        <div className="flex items-center gap-3 p-3 bg-gray-100 rounded-lg">
          <Shield className="w-5 h-5 text-[#0086FF]" />
          <div>
            <p className="text-xs font-semibold text-gray-800">Compra 100% segura</p>
            <p className="text-xs text-gray-500">Seus dados estão protegidos</p>
          </div>
        </div>
      </div>

      {/* Continue Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-4">
        <button
          onClick={handleContinue}
          disabled={!selectedPayment}
          className={`w-full py-3 rounded-lg font-bold text-lg ${
            selectedPayment
              ? "magalu-btn-green"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Continuar
        </button>
      </div>

      {/* Bottom Spacer */}
      <div className="h-24" />
    </div>
  );
}
