import React from "react";
import { mockAbout } from "../data/mock";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";

const About = () => {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            نبذة عني
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            تعرف على قصتي وخبرتي في عالم التصميم
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative">
              <div className="relative z-10">
                <img 
                  src={mockAbout.image} 
                  alt={mockAbout.name}
                  className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-purple-200 rounded-full opacity-50"></div>
              <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-pink-200 rounded-full opacity-50"></div>
              <div className="absolute top-1/2 -left-12 w-16 h-16 bg-indigo-200 rounded-full opacity-30"></div>
            </div>

            {/* Content */}
            <div className="space-y-6 text-center lg:text-right">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {mockAbout.name}
                </h2>
                <p className="text-xl text-purple-600 font-medium">
                  {mockAbout.title}
                </p>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                {mockAbout.bio}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-1">
                    {mockAbout.experience}
                  </div>
                  <div className="text-gray-600">خبرة</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-pink-600 mb-1">
                    {mockAbout.projects}
                  </div>
                  <div className="text-gray-600">مشروع</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-indigo-600 mb-1">
                    {mockAbout.clients}
                  </div>
                  <div className="text-gray-600">عميل راضٍ</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              مهاراتي
            </h2>
            <p className="text-xl text-gray-600">
              الأدوات والتقنيات التي أستخدمها لإنجاز مشاريعي
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {mockAbout.skills.map((skill, index) => (
              <Badge 
                key={index} 
                variant="secondary" 
                className="px-6 py-3 text-base bg-white text-gray-700 hover:bg-purple-50 hover:text-purple-700 transition-colors cursor-default border border-gray-200"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              رحلتي المهنية
            </h2>
            <p className="text-xl text-gray-600">
              المحطات المهمة في مسيرتي كمصممة جرافيك
            </p>
          </div>

          <div className="space-y-8">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-start space-x-reverse space-x-4">
                  <div className="bg-purple-100 p-3 rounded-full">
                    <div className="w-6 h-6 bg-purple-600 rounded-full"></div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      2022 - حتى الآن
                    </h3>
                    <h4 className="text-purple-600 font-medium mb-2">
                      مصممة جرافيك مستقلة
                    </h4>
                    <p className="text-gray-600">
                      العمل مع عملاء متنوعين لتصميم الهويات البصرية والمطبوعات والمحتوى الرقمي
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-start space-x-reverse space-x-4">
                  <div className="bg-pink-100 p-3 rounded-full">
                    <div className="w-6 h-6 bg-pink-600 rounded-full"></div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      2021 - 2022
                    </h3>
                    <h4 className="text-pink-600 font-medium mb-2">
                      مصممة في وكالة إعلانية
                    </h4>
                    <p className="text-gray-600">
                      تطوير الحملات الإعلانية والمحتوى التسويقي لعملاء كبار في المنطقة
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-start space-x-reverse space-x-4">
                  <div className="bg-indigo-100 p-3 rounded-full">
                    <div className="w-6 h-6 bg-indigo-600 rounded-full"></div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      2019 - 2021
                    </h3>
                    <h4 className="text-indigo-600 font-medium mb-2">
                      دراسة التصميم الجرافيكي
                    </h4>
                    <p className="text-gray-600">
                      تخرجت بدرجة البكالوريوس في التصميم الجرافيكي مع مرتبة الشرف
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;