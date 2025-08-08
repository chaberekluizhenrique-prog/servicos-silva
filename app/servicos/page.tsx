"use client"

import { Home, Building, TreePine, Sparkles, Wrench, Droplets, MessageCircle } from 'lucide-react'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function ServicosPage() {
  const whatsappNumber = "5541988292962"
  const whatsappMessage = "Olá! Gostaria de mais informações sobre os serviços."

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`, '_blank')
  }

  const services = [
    {
      icon: Home,
      title: "Limpeza Residencial",
      description: "Serviço completo de limpeza para sua casa, incluindo todos os cômodos.",
      features: [
        "Limpeza de todos os cômodos",
        "Produtos de qualidade e ecológicos",
        "Limpeza de vidros e espelhos",
        "Organização de ambientes",
        "Limpeza de eletrodomésticos",
        "Periodicidade flexível"
      ]
    },
    {
      icon: Building,
      title: "Manutenção Predial",
      description: "Manutenção preventiva e corretiva para edifícios e condomínios.",
      features: [
        "Manutenção preventiva",
        "Reparos hidráulicos",
        "Reparos elétricos básicos",
        "Pintura e acabamentos",
        "Limpeza de áreas comuns",
        "Manutenção de jardins"
      ]
    },
    {
      icon: TreePine,
      title: "Jardinagem",
      description: "Cuidado completo do seu jardim, desde poda até paisagismo.",
      features: [
        "Poda de árvores e arbustos",
        "Plantio e replantio",
        "Adubação e fertilização",
        "Controle de pragas",
        "Paisagismo básico",
        "Manutenção de gramados"
      ]
    },
    {
      icon: Sparkles,
      title: "Limpeza Pós-Obra",
      description: "Limpeza especializada após reformas e construções.",
      features: [
        "Remoção de entulhos",
        "Limpeza de resíduos de obra",
        "Limpeza profunda de superfícies",
        "Polimento de pisos",
        "Limpeza de vidros e esquadrias",
        "Preparação para ocupação"
      ]
    },
    {
      icon: Droplets,
      title: "Limpeza de Estofados",
      description: "Higienização profissional de sofás, poltronas e colchões.",
      features: [
        "Limpeza a seco ou úmida",
        "Remoção de manchas",
        "Eliminação de ácaros",
        "Produtos hipoalergênicos",
        "Secagem rápida",
        "Proteção antimanchas"
      ]
    },
    {
      icon: Wrench,
      title: "Pequenos Reparos",
      description: "Serviços de manutenção e pequenos reparos domésticos.",
      features: [
        "Instalação de prateleiras",
        "Troca de torneiras",
        "Reparos em portas e janelas",
        "Instalação de suportes",
        "Pequenos reparos elétricos",
        "Montagem de móveis"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-green-50">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Nossos{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
                Serviços
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Oferecemos uma ampla gama de serviços para manter seu ambiente sempre 
              limpo, organizado e bem cuidado. Conheça todas as nossas especialidades.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="text-center pb-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-green-600 to-blue-600 mb-4 mx-auto">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-gray-900">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600 text-center">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-green-600 rounded-full mr-3 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button onClick={handleWhatsApp} className="w-full bg-green-600 hover:bg-green-700 mt-4">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Solicitar Orçamento
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Como Trabalhamos
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Nosso processo é simples e transparente, garantindo a melhor experiência para você.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-600 text-white font-bold text-lg mb-4">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Contato</h3>
              <p className="text-gray-600 text-sm">Entre em contato conosco via WhatsApp ou telefone</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white font-bold text-lg mb-4">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Avaliação</h3>
              <p className="text-gray-600 text-sm">Visitamos o local para avaliar suas necessidades</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-600 text-white font-bold text-lg mb-4">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Orçamento</h3>
              <p className="text-gray-600 text-sm">Apresentamos um orçamento detalhado e transparente</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white font-bold text-lg mb-4">
                4
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Execução</h3>
              <p className="text-gray-600 text-sm">Realizamos o serviço com qualidade e pontualidade</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Precisa de algum desses serviços?
            </h2>
            <p className="text-xl opacity-90">
              Entre em contato conosco agora mesmo e solicite seu orçamento gratuito. 
              Estamos prontos para atender você!
            </p>
            <Button onClick={handleWhatsApp} size="lg" className="bg-white text-green-600 hover:bg-gray-100 text-lg px-8 py-3">
              <MessageCircle className="h-5 w-5 mr-2" />
              Falar no WhatsApp
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
