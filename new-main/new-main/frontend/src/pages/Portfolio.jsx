import React, { useState } from "react";
import { mockProjects, mockCategories } from "../data/mock";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { MessageCircle, ExternalLink } from "lucide-react";
import { openWhatsApp } from "../utils/whatsapp";

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [filteredProjects, setFilteredProjects] = useState(mockProjects);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === "All") {
      setFilteredProjects(mockProjects);
    } else {
      setFilteredProjects(mockProjects.filter(project => project.category === category));
    }
  };

  const handleProjectClick = (project) => {
    openWhatsApp(project.title, project.description);
  };

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            معرض أعمالي
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
            اكتشف مجموعة متنوعة من مشاريعي في مختلف مجالات التصميم
          </p>
          <p className="text-sm text-purple-600 bg-purple-50 inline-block px-4 py-2 rounded-full">
            💡 اضغط على أي مشروع للتواصل معي عبر الواتساب
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {mockCategories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => handleCategoryChange(category)}
                className={`transition-all duration-200 ${
                  selectedCategory === category 
                    ? "bg-purple-600 hover:bg-purple-700" 
                    : "hover:bg-purple-50 hover:text-purple-600 hover:border-purple-200"
                }`}
              >
                {category === "All" ? "الكل" : category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Card 
                key={project.id} 
                className="group hover:shadow-xl transition-all duration-300 overflow-hidden bg-white cursor-pointer transform hover:-translate-y-2"
                style={{ backgroundColor: project.bgColor }}
                onClick={() => handleProjectClick(project)}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex flex-wrap gap-2 mb-3">
                        {project.tags.map((tag, index) => (
                          <span 
                            key={index}
                            className="px-2 py-1 bg-white/90 text-gray-800 text-xs rounded-full backdrop-blur-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Button 
                        size="sm" 
                        className="bg-green-500 hover:bg-green-600 text-white w-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleProjectClick(project);
                        }}
                      >
                        <MessageCircle size={16} className="ml-2" />
                        تواصل عبر الواتساب
                      </Button>
                    </div>
                  </div>
                  
                  {/* Hover Overlay with WhatsApp Icon */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-green-500 text-white p-2 rounded-full shadow-lg">
                      <MessageCircle size={20} />
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {project.description}
                    </p>
                    
                    {/* Click to Contact CTA */}
                    <div className="pt-3 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">اضغط للاستفسار</span>
                        <ExternalLink size={16} className="text-purple-500 group-hover:text-green-500 transition-colors" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-gray-500">
                لا توجد مشاريع في هذه الفئة حالياً
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-500 to-green-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            أعجبك أحد المشاريع؟
          </h2>
          <p className="text-xl mb-8 opacity-90">
            تواصل معي الآن عبر الواتساب وحول فكرتك إلى واقع مذهل
          </p>
          <Button 
            size="lg" 
            variant="secondary" 
            className="bg-white text-green-600 hover:bg-gray-100"
            onClick={() => openWhatsApp()}
          >
            <MessageCircle size={20} className="ml-2" />
            تواصل عبر الواتساب
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;