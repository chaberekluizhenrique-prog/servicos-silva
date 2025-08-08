import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react'
import Link from "next/link"

import { Button } from "@/components/ui/button"

export default function Footer() {
  const whatsappNumber = "5541988292962"
  const whatsappMessage = "Olá! Gostaria de mais informações sobre os serviços."

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`, '_blank')
  }

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-green-600 to-blue-600">
                <span className="text-sm font-bold text-white">SGS</span>
              </div>
              <span className="text-lg font-bold">Serviços Gerais Silva</span>
            </div>
            <p className="text-gray-400 text-sm">
              Oferecemos serviços de qualidade em limpeza, manutenção e jardinagem para residências e empresas em São Paulo.
            </p>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Serviços</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Limpeza Residencial</li>
              <li>Manutenção Predial</li>
              <li>Jardinagem</li>
              <li>Limpeza Pós-Obra</li>
              <li>Manutenção de Jardins</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Links Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/sobre" className="text-gray-400 hover:text-white transition-colors">Sobre Nós</Link></li>
              <li><Link href="/servicos" className="text-gray-400 hover:text-white transition-colors">Serviços</Link></li>
              <li><Link href="/depoimentos" className="text-gray-400 hover:text-white transition-colors">Depoimentos</Link></li>
              <li><Link href="/contato" className="text-gray-400 hover:text-white transition-colors">Contato</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contato</h3>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>São Paulo, SP</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>(11) 9999-9999</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>contato@servicosgeraissilva.com.br</span>
              </div>
            </div>
            <Button onClick={handleWhatsApp} className="w-full bg-green-600 hover:bg-green-700">
              <MessageCircle className="h-4 w-4 mr-2" />
              Fale no WhatsApp
            </Button>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 Serviços Gerais Silva. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
