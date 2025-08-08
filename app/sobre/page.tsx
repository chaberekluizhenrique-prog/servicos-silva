"use client"

import { Users, Target, Heart, Award } from 'lucide-react'
import { Card, CardContent } from "@/components/ui/card"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function SobrePage() {
  const values = [
    {
      icon: Target,
      title: "Qualidade",
      description: "Comprometidos em entregar sempre o melhor resultado em cada serviço realizado."
    },
    {
      icon: Heart,
      title: "Confiança",
      description: "Construímos relacionamentos duradouros baseados na transparência e honestidade."
    },
    {
      icon: Users,
      title: "Profissionalismo",
      description: "Equipe treinada e qualificada para atender suas necessidades com excelência."
    },
    {
      icon: Award,
      title: "Experiência",
      description: "Anos de mercado nos proporcionaram conhecimento e expertise únicos."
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
              Sobre a{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
                Serviços Gerais Silva
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Uma empresa familiar dedicada a oferecer serviços de qualidade superior 
              em limpeza, manutenção e jardinagem para residências e empresas em São Paulo.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Nossa História
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  A Serviços Gerais Silva nasceu do sonho de uma família em oferecer 
                  serviços de qualidade que realmente façam a diferença na vida das pessoas. 
                  Fundada há mais de 5 anos, começamos como uma pequena empresa familiar 
                  e hoje somos referência em serviços de limpeza e manutenção em São Paulo.
                </p>
                <p>
                  Nossa jornada começou com a percepção de que muitas pessoas precisavam 
                  de serviços confiáveis e de qualidade para manter seus lares e empresas 
                  sempre impecáveis. Desde então, investimos constantemente em treinamento, 
                  equipamentos modernos e produtos de alta qualidade.
                </p>
                <p>
                  Hoje, orgulhamo-nos de ter uma equipe de profissionais qualificados 
                  que compartilham nossos valores de excelência, confiança e dedicação 
                  ao cliente.
                </p>
              </div>
            </div>
            <div>
              <img
                src="/family-cleaning-team.png"
                alt="Equipe da Serviços Gerais Silva"
                className="rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gray-50">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/cleaning-mission-vision-values.png"
                alt="Missão e valores"
                className="rounded-2xl shadow-lg"
              />
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Nossa Missão</h3>
                <p className="text-gray-600 leading-relaxed">
                  Proporcionar ambientes limpos, organizados e saudáveis através de 
                  serviços de alta qualidade, contribuindo para o bem-estar e qualidade 
                  de vida de nossos clientes.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Nossa Visão</h3>
                <p className="text-gray-600 leading-relaxed">
                  Ser reconhecida como a empresa líder em serviços de limpeza e manutenção 
                  em São Paulo, conhecida pela excelência, confiabilidade e inovação.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossos Valores
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Os princípios que guiam nosso trabalho e relacionamento com clientes e colaboradores.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-green-600 to-blue-600 mb-4">
                    <value.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Nossa Equipe
            </h2>
            <p className="text-xl opacity-90 leading-relaxed">
              Contamos com profissionais experientes, treinados e comprometidos em 
              oferecer o melhor atendimento. Cada membro da nossa equipe passa por 
              capacitação contínua para garantir a qualidade dos serviços.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold">15+</div>
                <div className="text-lg opacity-90">Profissionais</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">100%</div>
                <div className="text-lg opacity-90">Treinados</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">24h</div>
                <div className="text-lg opacity-90">Suporte</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
