"use client"

import { MapPin, Phone, Mail, MessageCircle, Clock, Send } from 'lucide-react'
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    servico: '',
    mensagem: ''
  })

  const whatsappNumber = "5541988292962"

  const handleWhatsApp = () => {
    const message = "Olá! Gostaria de solicitar um orçamento gratuito."
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const whatsappMessage = `Olá! Meu nome é ${formData.nome}.

📧 Email: ${formData.email}
📱 Telefone: ${formData.telefone}
🔧 Serviço: ${formData.servico}

💬 Mensagem: ${formData.mensagem}

Gostaria de solicitar um orçamento. Obrigado!`

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`, '_blank')
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Telefone",
      info: "(11) 9999-9999",
      description: "Ligue para nós"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      info: "(41) 98829-2962",
      description: "Fale conosco agora"
    },
    {
      icon: Mail,
      title: "Email",
      info: "contato@servicosgeraissilva.com.br",
      description: "Envie sua mensagem"
    },
    {
      icon: MapPin,
      title: "Localização",
      info: "São Paulo, SP",
      description: "Atendemos toda a região"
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
              Entre em{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
                Contato
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Estamos prontos para atender você! Entre em contato conosco e solicite 
              seu orçamento gratuito. Responderemos o mais rápido possível.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((contact, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-green-600 to-blue-600 mb-4">
                    <contact.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{contact.title}</h3>
                  <p className="text-green-600 font-medium mb-1">{contact.info}</p>
                  <p className="text-sm text-gray-600">{contact.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-20 bg-gray-50">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">Solicite seu Orçamento</CardTitle>
                <p className="text-gray-600">Preencha o formulário abaixo e entraremos em contato via WhatsApp.</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nome">Nome Completo *</Label>
                      <Input
                        id="nome"
                        value={formData.nome}
                        onChange={(e) => handleInputChange('nome', e.target.value)}
                        placeholder="Seu nome completo"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="telefone">Telefone *</Label>
                      <Input
                        id="telefone"
                        value={formData.telefone}
                        onChange={(e) => handleInputChange('telefone', e.target.value)}
                        placeholder="(11) 99999-9999"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="seu@email.com"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="servico">Serviço de Interesse</Label>
                    <Select value={formData.servico} onValueChange={(value) => handleInputChange('servico', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um serviço" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="limpeza-residencial">Limpeza Residencial</SelectItem>
                        <SelectItem value="manutencao-predial">Manutenção Predial</SelectItem>
                        <SelectItem value="jardinagem">Jardinagem</SelectItem>
                        <SelectItem value="limpeza-pos-obra">Limpeza Pós-Obra</SelectItem>
                        <SelectItem value="limpeza-estofados">Limpeza de Estofados</SelectItem>
                        <SelectItem value="pequenos-reparos">Pequenos Reparos</SelectItem>
                        <SelectItem value="outros">Outros</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mensagem">Mensagem</Label>
                    <Textarea
                      id="mensagem"
                      value={formData.mensagem}
                      onChange={(e) => handleInputChange('mensagem', e.target.value)}
                      placeholder="Descreva suas necessidades, endereço, frequência desejada, etc."
                      className="min-h-[120px]"
                    />
                  </div>

                  <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-lg py-3">
                    <Send className="h-5 w-5 mr-2" />
                    Enviar via WhatsApp
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Additional Info */}
            <div className="space-y-8">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900 flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-green-600" />
                    Horário de Atendimento
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Segunda a Sexta:</span>
                    <span className="font-medium">8h às 18h</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sábado:</span>
                    <span className="font-medium">8h às 14h</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Domingo:</span>
                    <span className="font-medium">Fechado</span>
                  </div>
                  <div className="mt-4 p-3 bg-green-50 rounded-lg">
                    <p className="text-sm text-green-700">
                      <strong>Emergências:</strong> Atendemos 24h para casos urgentes
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900">Áreas de Atendimento</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Atendemos toda a região metropolitana de São Paulo, incluindo:
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                    <div>• Vila Madalena</div>
                    <div>• Pinheiros</div>
                    <div>• Jardins</div>
                    <div>• Moema</div>
                    <div>• Itaim Bibi</div>
                    <div>• Vila Olímpia</div>
                    <div>• Brooklin</div>
                    <div>• Perdizes</div>
                    <div>• Alto de Pinheiros</div>
                    <div>• E outras regiões</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-gradient-to-r from-green-600 to-blue-600 text-white">
                <CardContent className="p-6 text-center">
                  <MessageCircle className="h-12 w-12 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Prefere falar direto?</h3>
                  <p className="mb-4 opacity-90">
                    Clique no botão abaixo e fale conosco agora mesmo pelo WhatsApp!
                  </p>
                  <Button onClick={handleWhatsApp} className="bg-white text-green-600 hover:bg-gray-100">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Abrir WhatsApp
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Perguntas Frequentes
              </h2>
              <p className="text-xl text-gray-600">
                Tire suas dúvidas sobre nossos serviços
              </p>
            </div>

            <div className="space-y-6">
              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Como funciona o orçamento gratuito?
                  </h3>
                  <p className="text-gray-600">
                    Após o contato, agendamos uma visita para avaliar suas necessidades e 
                    apresentamos um orçamento detalhado sem nenhum custo ou compromisso.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Vocês trabalham com contratos mensais?
                  </h3>
                  <p className="text-gray-600">
                    Sim! Oferecemos tanto serviços avulsos quanto contratos mensais com 
                    condições especiais e descontos progressivos.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Os produtos de limpeza estão inclusos?
                  </h3>
                  <p className="text-gray-600">
                    Sim, todos os produtos e equipamentos necessários estão inclusos no 
                    valor do serviço. Utilizamos produtos de qualidade e ecológicos.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Qual o prazo para agendamento?
                  </h3>
                  <p className="text-gray-600">
                    Normalmente conseguimos agendar em até 48h. Para emergências, 
                    oferecemos atendimento no mesmo dia quando possível.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
