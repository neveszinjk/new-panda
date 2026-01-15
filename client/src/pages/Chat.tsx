import { useEffect, useState } from "react";
import { ArrowLeft, MessageCircle, Shield } from "lucide-react";
import { useLocation, useSearch } from "wouter";
import { CartItem } from "@/types";

/**
 * Página de Chat - Placeholder para Typebot
 * - Espaço reservado para integração do Typebot
 * - Header com informações do atendimento
 * - Foto da atendente Julia Silva
 * - Recebe UTMs: cpf, iphone, parcela
 */

interface CPFData {
  nome?: string;
  cpf?: string;
  [key: string]: unknown;
}

export default function Chat() {
  const [, navigate] = useLocation();
  const searchString = useSearch();
  const [cpfData, setCpfData] = useState<CPFData | null>(null);
  const [cartItem, setCartItem] = useState<CartItem | null>(null);
  
  // Extrair parâmetros UTM da URL
  const urlParams = new URLSearchParams(searchString);
  const cpfParam = urlParams.get("cpf") || "";
  const iphoneParam = urlParams.get("iphone") || "";
  const parcelaParam = urlParams.get("parcela") || "";

  useEffect(() => {
    const savedCpfData = localStorage.getItem("cpfData");
    const savedCartItem = localStorage.getItem("cartItem");

    if (savedCpfData) {
      setCpfData(JSON.parse(savedCpfData));
    }
    if (savedCartItem) {
      setCartItem(JSON.parse(savedCartItem));
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 magalu-header">
        <div className="flex items-center px-3 py-3">
          <button
            onClick={() => navigate("/")}
            className="p-1 text-white"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="ml-3 flex items-center gap-3">
            {/* Foto da atendente */}
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white">
              <img 
                src="/images/atendente-julia.jpg" 
                alt="Julia Silva - Atendente" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-sm font-bold text-white">Julia Silva - Atendente</h1>
              <p className="text-xs text-white/80">Online agora</p>
            </div>
          </div>
        </div>
      </header>

      {/* User Info */}
      {cpfData && cartItem && (
        <div className="bg-blue-50 px-4 py-3 border-b border-blue-100">
          <p className="text-xs text-gray-600">
            <strong>Cliente:</strong> {cpfData.nome || "Cliente"} | 
            <strong> Produto:</strong> {cartItem.productName}
          </p>
        </div>
      )}

      {/* Chat Container - Placeholder para Typebot */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-20 h-20 bg-[#0086FF] rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            Chat de Atendimento
          </h2>
          <p className="text-gray-600 mb-4">
            Espaço reservado para integração do Typebot
          </p>
          
          {/* Exibir parâmetros UTM recebidos */}
          {(cpfParam || iphoneParam || parcelaParam) && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 max-w-sm mx-auto mb-4">
              <p className="text-sm font-semibold text-green-800 mb-2">
                Parâmetros recebidos via URL:
              </p>
              <div className="text-left text-xs text-green-700 space-y-1">
                {cpfParam && <p><strong>CPF:</strong> {cpfParam}</p>}
                {iphoneParam && <p><strong>iPhone:</strong> {iphoneParam}</p>}
                {parcelaParam && <p><strong>Parcelas:</strong> {parcelaParam}x</p>}
              </div>
            </div>
          )}
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 max-w-sm mx-auto">
            <p className="text-sm text-yellow-800">
              <strong>Nota:</strong> O Typebot será integrado aqui para o atendimento automatizado.
            </p>
            <p className="text-xs text-yellow-700 mt-2">
              Use no Typebot:<br/>
              <code className="bg-yellow-100 px-1 rounded">urlParams.get('cpf')</code><br/>
              <code className="bg-yellow-100 px-1 rounded">urlParams.get('iphone')</code><br/>
              <code className="bg-yellow-100 px-1 rounded">urlParams.get('parcela')</code>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white border-t border-gray-200 px-4 py-3">
        <div className="flex items-center justify-center gap-2 mb-1">
          <Shield className="w-4 h-4 text-[#00A650]" />
          <p className="text-xs text-gray-600">
            Atendimento seguro e verificado pela Magazine Luiza
          </p>
        </div>
        <p className="text-xs text-center text-gray-500">
          Feito por Magazine Luiza
        </p>
      </div>
    </div>
  );
}
