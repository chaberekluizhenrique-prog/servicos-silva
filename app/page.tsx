"use client"

import { CheckCircle, Home, Building, TreePine, Sparkles, Users, Award, MessageCircle } from 'lucide-react'
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function HomePage() {
  const whatsappNumber = "5541988292962"
  const whatsappMessage = "Olá! Gostaria de solicitar um orçamento gratuito."

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`, '_blank')
  }

  const services = [
    {
      icon: Home,
      title: "Limpeza Residencial",
      description: "Limpeza completa para sua casa com produtos de qualidade e profissionais treinados."
    },
    {
      icon: Building,
      title: "Manutenção Predial",
      description: "Serviços de manutenção preventiva e corretiva para edifícios e condomínios."
    },
    {
      icon: TreePine,
      title: "Jardinagem",
      description: "Cuidado completo do seu jardim, desde poda até paisagismo e manutenção."
    }
  ]

  const features = [
    "Profissionais qualificados e treinados",
    "Produtos de limpeza ecológicos",
    "Orçamento gratuito e sem compromisso",
    "Atendimento personalizado",
    "Garantia de qualidade nos serviços",
    "Flexibilidade de horários"
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-blue-50 to-green-50 py-20">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Serviços de{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
                  Qualidade
                </span>{" "}
                para sua Casa
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Limpeza residencial, manutenção predial e jardinagem em São Paulo. 
                Profissionais qualificados e resultados garantidos.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={handleWhatsApp} size="lg" className="bg-green-600 hover:bg-green-700 text-lg px-8 py-3">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Orçamento Grátis
                </Button>
                <Button asChild variant="outline" size="lg" className="text-blue-600 border-blue-600 hover:bg-blue-50 text-lg px-8 py-3">
                  <Link href="/servicos">Ver Serviços</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/placeholder-y02ii.png"
                alt="Equipe de limpeza profissional"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossos Principais Serviços
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Oferecemos soluções completas para manter seu ambiente sempre limpo, 
              organizado e bem cuidado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-green-600 to-blue-600 mb-6">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/organized-cleaning-supplies.png"
                alt="Equipamentos de limpeza profissionais"
                className="rounded-2xl shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Por que escolher a Serviços Gerais Silva?
              </h2>
              <p className="text-lg text-gray-600">
                Com anos de experiência no mercado, oferecemos serviços de alta qualidade 
                com profissionais treinados e produtos adequados para cada necessidade.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 mb-4">
                <Users className="h-8 w-8" />
              </div>
              <div className="text-4xl font-bold">500+</div>
              <div className="text-lg opacity-90">Clientes Satisfeitos</div>
            </div>
            <div className="space-y-2">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 mb-4">
                <Sparkles className="h-8 w-8" />
              </div>
              <div className="text-4xl font-bold">1000+</div>
              <div className="text-lg opacity-90">Serviços Realizados</div>
            </div>
            <div className="space-y-2">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 mb-4">
                <Award className="h-8 w-8" />
              </div>
              <div className="text-4xl font-bold">5+</div>
              <div className="text-lg opacity-90">Anos de Experiência</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Pronto para ter um ambiente impecável?
            </h2>
            <p className="text-xl text-gray-600">
              Entre em contato conosco e solicite seu orçamento gratuito. 
              Nossa equipe está pronta para atender você!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={handleWhatsApp} size="lg" className="bg-green-600 hover:bg-green-700 text-lg px-8 py-3">
                <MessageCircle className="h-5 w-5 mr-2" />
                Solicitar Orçamento
              </Button>
              <Button asChild variant="outline" size="lg" className="text-blue-600 border-blue-600 hover:bg-blue-50 text-lg px-8 py-3">
                <Link href="/contato">Fale Conosco</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
