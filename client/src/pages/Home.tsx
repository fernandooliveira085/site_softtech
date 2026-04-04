import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, ArrowRight, MessageCircle } from "lucide-react";

/**
 * Softtech - Serviços de Informática
 * Design Philosophy: Futurism Minimalist with Geometric Dynamics
 * 
 * Color Palette:
 * - Primary Blue: #0F3A7D (trust, technology)
 * - Accent Orange: #FF8C42 (energy, action)
 * - White: #FFFFFF (clarity)
 * - Text Dark: #1A1A1A
 * - Light BG: #F5F5F5
 * 
 * Typography:
 * - Display/Headings: Poppins Bold (700)
 * - Body: Inter Regular (400)
 * 
 * Key Elements:
 * - Diagonal cuts between sections
 * - Geometric patterns and lines
 * - Circuit-inspired icons
 * - Dynamic hover effects
 */

export default function Home() {
  const { user } = useAuth();

  const services = [
    {
      icon: "https://d2xsxph8kpxj0f.cloudfront.net/310519663287387635/SbY5rNDuPX84vYWUsR5mcy/services-icon-1-L4Ry7WMk2NbpjjehtsSjcz.webp",
      title: "Formatação de Computadores",
      description: "Garanta a continuidade dos seus negócios com nossos serviços de manutenção de computadores e notebooks. Atendimento técnico especializado para empresas, com opções de contrato de suporte, backup de dados e configuração de rede. Aumente a vida útil dos seus equipamentos com serviços de alto padrão."
    },
    {
      icon: "https://d2xsxph8kpxj0f.cloudfront.net/310519663287387635/SbY5rNDuPX84vYWUsR5mcy/services-icon-2-Z92EESspuztnF4BtaSiGrm.webp",
      title: "Manutenção de Equipamentos",
      description: "Manutenção corretiva e preventiva para servidores, computadores e redes de empresas. Garantimos a continuidade do seu negócio com laboratório especializado e suporte técnico ágil. Serviços de TI que aumentam a performance e a segurança do seu ambiente de trabalho."
    },
    {
      icon: "https://d2xsxph8kpxj0f.cloudfront.net/310519663287387635/SbY5rNDuPX84vYWUsR5mcy/services-icon-3-2PfTnJeYY3iXziKV5ktLMQ.webp",
      title: "Instalação de CFTV",
      description: "Oferecemos soluções completas de monitoramento com câmeras de alta definição (HD/Full HD), tecnologia infravermelha para visão noturna e sistemas IP inteligentes. Proteja seu patrimônio residencial ou comercial com equipamentos de ponta, garantia de qualidade e suporte técnico especializado. Monitoramento em tempo real na palma da sua mão.."
    }
  ];

  const whatsappNumber = "5585988153603";
  const whatsappMessage = "Olá! Gostaria de saber mais sobre os serviços da Softtech.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  const testimonials = [
    {
      name: "Carlos Silva",
      company: "Silva & Cia Consultoria",
      text: "A Softtech resolveu todos os problemas de infraestrutura da nossa empresa. Equipe profissional e muito atenciosa!",
      rating: 5
    },
    {
      name: "Marina Santos",
      company: "Loja Santos Eletrônicos",
      text: "Formataram meus computadores e notebooks com perfeição. Agora tudo funciona muito mais rápido!",
      rating: 5
    },
    {
      name: "João Oliveira",
      company: "Restaurante Oliveira",
      text: "Instalaram o CFTV e agora tenho total controle sobre a segurança do meu estabelecimento. Recomendo!",
      rating: 5
    },
    {
      name: "Fernanda Costa",
      company: "Consultório Médico Costa",
      text: "Manutenção impecável! Equipamentos funcionando perfeitamente. Ótimo custo-benefício!",
      rating: 5
    },
    {
      name: "Roberto Alves",
      company: "Escritório de Advocacia Alves",
      text: "Suporte técnico excepcional. Resolvem qualquer problema rapidamente. Muito satisfeito com os serviços!",
      rating: 5
    },
    {
      name: "Beatriz Lima",
      company: "Agência de Publicidade Lima",
      text: "Profissionais competentes e atenciosos. Melhoraram significativamente a performance dos nossos equipamentos.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navigation */}
      {/*<nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0F3A7D] to-[#FF8C42] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">ST</span>
            </div>
            <span className="font-bold text-xl text-[#0F3A7D]">Softtech</span>
          </div>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#services" className="text-gray-700 hover:text-[#FF8C42] transition">Serviços</a>
            <a href="#about" className="text-gray-700 hover:text-[#FF8C42] transition">Sobre</a>
            <a href="#contact" className="text-gray-700 hover:text-[#FF8C42] transition">Contato</a>
          </div>
        </div>
      </nav>*/}

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F3A7D] to-[#1a4d9e] text-white py-20 md:py-32">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663287387635/SbY5rNDuPX84vYWUsR5mcy/abstract-pattern-8d82efRYqrn4EJfxWvBgHE.webp')`,
            backgroundSize: 'cover'
          }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="accent-line"></div>
            <h1 className="heading-lg text-4xl md:text-5xl font-bold mb-6">
              Transforme sua Infraestrutura Tecnológica
            </h1>
            <p className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed">
              Soluções inovadoras em consultoria, cloud computing e segurança cibernética para empresas que buscam excelência tecnológica.
            </p>
            <div className="flex gap-4">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Button className="bg-[#FF8C42] hover:bg-orange-600 text-white px-8 py-6 text-lg rounded flex items-center gap-2">
                  Começar Agora <ArrowRight size={20} />
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Diagonal cut bottom */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-24 bg-white"
          style={{
            clipPath: 'polygon(0 40%, 100% 0, 100% 100%, 0 100%)'
          }}
        />
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="accent-line mx-auto"></div>
            <h2 className="heading-md text-3xl md:text-4xl font-bold text-[#0F3A7D] mb-4">
              Nossos Serviços
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Oferecemos soluções completas em tecnologia da informação para impulsionar seu negócio.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="card-hover bg-white border border-gray-200 p-8 rounded-lg group"
              >
                <div className="mb-6 h-24 flex items-center justify-center">
                  <img 
                    src={service.icon} 
                    alt={service.title}
                    className="h-24 w-24 object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-[#0F3A7D] mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32 bg-[#F5F5F5] diagonal-cut-top">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="accent-line"></div>
              <h2 className="heading-md text-3xl md:text-4xl font-bold text-[#0F3A7D] mb-6">
                Sobre a Softtech
              </h2>
              <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                A Softtech é uma empresa especializada em soluções de tecnologia da informação, com mais de uma década de experiência no mercado.
              </p>
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                Nosso time de especialistas trabalha para entregar soluções inovadoras que transformam desafios tecnológicos em oportunidades de crescimento para nossos clientes.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#FF8C42] rounded-full"></div>
                  <span className="text-gray-700">Expertise em múltiplas plataformas</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#FF8C42] rounded-full"></div>
                  <span className="text-gray-700">Suporte  para seus sistemas</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#FF8C42] rounded-full"></div>
                  <span className="text-gray-700">Soluções customizadas para seu negócio</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663287387635/SbY5rNDuPX84vYWUsR5mcy/notebook-maintenance-f8bSACwa3PnBvApdC62stt.webp"
                alt="Manutenção de Notebook"
                className="rounded-lg shadow-lg"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#FF8C42] rounded-lg opacity-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="accent-line mx-auto"></div>
            <h2 className="heading-md text-3xl md:text-4xl font-bold text-[#0F3A7D] mb-4">
              O Que Nossos Clientes Dizem
            </h2>
            <p className="text-gray-600 text-lg">
              Confira os depoimentos de clientes satisfeitos com nossos serviços.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card-hover bg-[#F5F5F5] border border-gray-200 p-6 rounded-lg">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-[#FF8C42] text-lg">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-gray-300 pt-4">
                  <p className="font-bold text-[#0F3A7D]">{testimonial.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-[#0F3A7D] to-[#1a4d9e] text-white diagonal-cut-top">
        <div className="container mx-auto px-4 text-center">
          <div className="accent-line mx-auto"></div>
          <h2 className="heading-md text-3xl md:text-4xl font-bold mb-6">
            Pronto para Transformar sua Tecnologia?
          </h2>
          <p className="text-lg text-gray-100 mb-8 max-w-2xl mx-auto">
            Entre em contato com nossos especialistas e descubra como podemos ajudar seu negócio a crescer com tecnologia.
          </p>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <Button className="bg-[#FF8C42] hover:bg-orange-600 text-white px-8 py-6 text-lg rounded">
              Solicitar Consultoria Gratuita
            </Button>
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="accent-line mx-auto"></div>
            <h2 className="heading-md text-3xl md:text-4xl font-bold text-[#0F3A7D] mb-4">
              Entre em Contato
            </h2>
            <p className="text-gray-600 text-lg">
              Estamos aqui para ajudar. Fale conosco através dos canais abaixo.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="card-hover bg-white border border-gray-200 p-8 rounded-lg text-center max-w-sm">
              <div className="w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-[#0F3A7D] mb-2 text-lg">WhatsApp</h3>
              <p className="text-gray-600 mb-6 text-base">(85) 98815-3603</p>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Button className="w-full bg-[#25D366] hover:bg-green-600 text-white py-3 text-base">
                  Abrir WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0F3A7D] text-white py-12 diagonal-cut-top">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
              {/*<div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-[#FF8C42] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">ST</span>
                </div>*/}
                <span className="font-bold text-lg">Softtech informática</span>
              </div>
              <p className="text-gray-300 text-sm">
                Soluções inovadoras em tecnologia da informação.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Serviços</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#services" className="hover:text-[#FF8C42] transition">Formatação</a></li>
                <li><a href="#services" className="hover:text-[#FF8C42] transition">Manutenção</a></li>
                <li><a href="#services" className="hover:text-[#FF8C42] transition">CFTV</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#about" className="hover:text-[#FF8C42] transition">Sobre Nós</a></li>
                <li><a href="#contact" className="hover:text-[#FF8C42] transition">Contato</a></li>
                {/* <li><a href="#" className="hover:text-[#FF8C42] transition">Blog</a></li> */}
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-[#FF8C42] transition">Privacidade</a></li>
                <li><a href="#" className="hover:text-[#FF8C42] transition">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-[#FF8C42] transition">Cookies</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-300">
              <p>&copy; 2026 Softtech. Todos os direitos reservados.</p>
              <div className="flex gap-6 mt-4 md:mt-0">
                {/* <a href="#" className="hover:text-[#FF8C42] transition">LinkedIn</a> */}
                {/* <a href="#" className="hover:text-[#FF8C42] transition">Twitter</a> */}
                {/* <a href="#" className="hover:text-[#FF8C42] transition">Facebook</a> */}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
