import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Star, Users, Briefcase, Clock, MessageCircle } from "lucide-react";
import { mockProjects, mockServices, mockTestimonials, mockAbout } from "../data/mock";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { openWhatsApp } from "../utils/whatsapp";

const Home = () => {
  const featuredProjects = mockProjects.slice(0, 3);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-right space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              أحول أفكارك إلى 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                {" "}تصاميم مبهرة
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
              مصممة جرافيك شغوفة أساعدك في بناء هوية بصرية قوية تميزك عن منافسيك وتترك انطباعاً لا يُنسى
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700">
                <Link to="/portfolio">
                  استعرض أعمالي
                  <ArrowLeft className="mr-2 h-4 w-4" />
                </Link>
              </Button>
              <Button 
                size="lg" 
                className="bg-green-500 hover:bg-green-600"
                onClick={() => openWhatsApp()}
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                تواصل واتساب
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative z-10">
              <img 
                src={mockAbout.image} 
                alt="سارة أحمد - مصممة جرافيك"
                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-purple-300 rounded-full opacity-70"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-pink-300 rounded-full opacity-70"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-3">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Briefcase className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900">{mockAbout.projects}</h3>
              <p className="text-gray-600">مشروع منجز</p>
            </div>
            <div className="space-y-3">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-pink-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900">{mockAbout.clients}</h3>
              <p className="text-gray-600">عميل راضٍ</p>
            </div>
            <div className="space-y-3">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Clock className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900">{mockAbout.experience}</h3>
              <p className="text-gray-600">من الخبرة</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              أعمال مميزة
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              مجموعة مختارة من أحدث مشاريعي التي تعكس شغفي بالتصميم والإبداع
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <Card key={project.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.map((tag, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors cursor-pointer"
                      onClick={() => openWhatsApp(project.title, project.description)}>
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">
                    {project.description}
                  </p>
                  <Button 
                    size="sm" 
                    className="bg-green-500 hover:bg-green-600 w-full"
                    onClick={() => openWhatsApp(project.title, project.description)}
                  >
                    <MessageCircle size={16} className="ml-2" />
                    استفسر عبر الواتساب
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to="/portfolio">
                عرض جميع الأعمال
                <ArrowLeft className="mr-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              خدماتي
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              أقدم مجموعة شاملة من خدمات التصميم لتلبية احتياجاتك
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mockServices.map((service) => (
              <Card key={service.id} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 space-y-4">
                  <div className="bg-gradient-to-br from-purple-100 to-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                    <div className="text-purple-600">
                      {/* Icon placeholder - in real implementation would use lucide icons */}
                      <div className="w-8 h-8 bg-purple-600 rounded"></div>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  <p className="text-purple-600 font-semibold">
                    {service.price}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              آراء العملاء
            </h2>
            <p className="text-xl text-gray-600">
              ما يقوله عملائي عن تجربتهم معي
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center space-x-reverse space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center space-x-reverse space-x-3">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            جاهز لبدء مشروعك؟
          </h2>
          <p className="text-xl mb-8 opacity-90">
            دعنا نعمل معاً لتحويل رؤيتك إلى واقع مذهل
          </p>
          <Button asChild size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-100">
            <button onClick={() => openWhatsApp()}>
              <MessageCircle className="mr-2 h-4 w-4" />
              ابدأ مشروعك الآن
            </button>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;