"use client"

import { Star, Quote } from 'lucide-react'

import { Card, CardContent } from "@/components/ui/card"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function DepoimentosPage() {
  const testimonials = [
    {
      name: "Maria Silva",
      location: "Vila Madalena, SP",
      service: "Limpeza Residencial",
      rating: 5,
      text: "Excelente serviço! A equipe é muito profissional e deixa minha casa impecável. Já são mais de 2 anos contratando e sempre superam minhas expectativas. Recomendo de olhos fechados!",
      image: "/happy-woman-customer.png"
    },
    {
      name: "João Santos",
      location: "Pinheiros, SP",
      service: "Manutenção Predial",
      rating: 5,
      text: "Contratei para manutenção do meu prédio e fiquei muito satisfeito. Resolveram todos os problemas rapidamente e com preço justo. Equipe muito competente e pontual.",
      image: "/satisfied-man-customer.png"
    },
    {
      name: "Ana Costa",
      location: "Jardins, SP",
      service: "Jardinagem",
      rating: 5,
      text: "Meu jardim nunca esteve tão bonito! O pessoal da Serviços Gerais Silva transformou completamente o espaço. Muito cuidadosos e conhecem muito bem o que fazem.",
      image: "/happy-elderly-woman.png"
    },
    {
      name: "Carlos Oliveira",
      location: "Moema, SP",
      service: "Limpeza Pós-Obra",
      rating: 5,
      text: "Após uma reforma grande, precisava de uma limpeza especializada. O resultado foi incrível! Removeram toda a sujeira da obra e deixaram tudo pronto para morar. Serviço impecável!",
      image: "/professional-man-customer.png"
    },
    {
      name: "Fernanda Lima",
      location: "Itaim Bibi, SP",
      service: "Limpeza de Estofados",
      rating: 5,
      text: "Meu sofá estava muito manchado e achei que não tinha mais jeito. A equipe fez um trabalho fantástico, ficou como novo! Atendimento excelente e preço justo.",
      image: "/young-woman-smiling.png"
    },
    {
      name: "Roberto Mendes",
      location: "Brooklin, SP",
      service: "Pequenos Reparos",
      rating: 5,
      text: "Precisava de vários pequenos reparos em casa e eles resolveram tudo em uma única visita. Muito práticos e eficientes. Já virou minha empresa de confiança para manutenções.",
      image: "/happy-middle-aged-man.png"
    },
    {
      name: "Luciana Ferreira",
      location: "Vila Olímpia, SP",
      service: "Limpeza Residencial",
      rating: 5,
      text: "Trabalho muito e não tenho tempo para limpeza pesada. A equipe da SGS é uma salvação! Sempre pontuais, cuidadosos com meus objetos e deixam tudo brilhando. Recomendo muito!",
      image: "/satisfied-businesswoman.png"
    },
    {
      name: "Paulo Rodrigues",
      location: "Perdizes, SP",
      service: "Manutenção Predial",
      rating: 5,
      text: "Como síndico, preciso de uma empresa confiável para manutenção do prédio. A Serviços Gerais Silva sempre atende prontamente e resolve os problemas com qualidade. Parceria de anos!",
      image: "/confident-professional-man.png"
    },
    {
      name: "Camila Souza",
      location: "Alto de Pinheiros, SP",
      service: "Jardinagem",
      rating: 5,
      text: "Tenho um jardim grande e sempre tive dificuldade para manter. Desde que contratei a SGS, meu jardim está sempre lindo! Eles sabem exatamente o que cada planta precisa.",
      image: "/woman-gardening.png"
    }
  ]

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ))
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-green-50">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              O que nossos{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
                Clientes Dizem
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              A satisfação dos nossos clientes é nossa maior recompensa. 
              Veja o que eles têm a dizer sobre nossos serviços.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-green-600">500+</div>
              <div className="text-gray-600">Clientes Atendidos</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-blue-600">98%</div>
              <div className="text-gray-600">Satisfação</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-green-600">4.9</div>
              <div className="text-gray-600">Avaliação Média</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-blue-600">85%</div>
              <div className="text-gray-600">Clientes Recorrentes</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Quote className="h-8 w-8 text-green-600 opacity-50" />
                  </div>
                  
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="flex items-center mb-4">
                    {renderStars(testimonial.rating)}
                  </div>
                  
                  <div className="flex items-center">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full mr-4"
                    />
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.location}</div>
                      <div className="text-sm text-green-600 font-medium">{testimonial.service}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-white">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Por que nossos clientes confiam em nós?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100">
                  <Star className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Qualidade Garantida</h3>
                <p className="text-gray-600">
                  Todos os nossos serviços são executados com os mais altos padrões de qualidade.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100">
                  <Quote className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Transparência</h3>
                <p className="text-gray-600">
                  Orçamentos claros, sem surpresas, e comunicação transparente em todo o processo.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100">
                  <Star className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Pontualidade</h3>
                <p className="text-gray-600">
                  Respeitamos seus horários e sempre chegamos no tempo combinado.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Quer ser nosso próximo cliente satisfeito?
            </h2>
            <p className="text-xl opacity-90">
              Junte-se aos centenas de clientes que já confiam na qualidade dos nossos serviços. 
              Entre em contato e faça parte da nossa família!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => window.open('https://wa.me/5541988292962?text=Olá! Gostaria de solicitar um orçamento gratuito.', '_blank')}
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-green-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
              >
                Solicitar Orçamento
              </button>
              <button 
                onClick={() => window.location.href = '/contato'}
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-green-600 transition-colors"
              >
                Fale Conosco
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
