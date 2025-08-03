import React, { useState } from "react";
import { Mail, Phone, MapPin, Instagram, Send, MessageCircle } from "lucide-react";
import { mockContact } from "../data/mock";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { useToast } from "../hooks/use-toast";
import { openWhatsApp, openInstagram } from "../utils/whatsapp";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock form submission
    setTimeout(() => {
      toast({
        title: "تم إرسال الرسالة بنجاح!",
        description: "سأتواصل معك في أقرب وقت ممكن",
      });
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            تواصل معي
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
            لديك مشروع أو فكرة؟ دعنا نتحدث ونحولها إلى واقع مذهل
          </p>
          
          {/* Quick Contact Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-green-500 hover:bg-green-600"
              onClick={() => openWhatsApp()}
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              تواصل واتساب فوري
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-purple-500 text-purple-600 hover:bg-purple-50"
              onClick={openInstagram}
            >
              <Instagram className="mr-2 h-5 w-5" />
              تابعني على انستجرام
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card className="shadow-lg">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                    أرسل رسالة
                  </h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name" className="text-right block mb-2">
                        الاسم الكامل *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="text-right"
                        placeholder="أدخل اسمك الكامل"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-right block mb-2">
                        البريد الإلكتروني *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="text-right"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <Label htmlFor="subject" className="text-right block mb-2">
                        موضوع الرسالة *
                      </Label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="text-right"
                        placeholder="موضوع مشروعك أو استفسارك"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-right block mb-2">
                        تفاصيل المشروع *
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        className="text-right resize-none"
                        placeholder="اكتب تفاصيل مشروعك أو استفسارك هنا..."
                      />
                    </div>

                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-purple-600 hover:bg-purple-700 py-3"
                    >
                      {isSubmitting ? (
                        "جارٍ الإرسال..."
                      ) : (
                        <>
                          إرسال الرسالة
                          <Send className="mr-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center lg:text-right">
                  معلومات التواصل
                </h2>
                <div className="space-y-6">
                  <Card className="hover:shadow-md transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-reverse space-x-4">
                        <div className="bg-purple-100 p-3 rounded-full">
                          <Mail className="h-6 w-6 text-purple-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">البريد الإلكتروني</h3>
                          <p className="text-gray-600">{mockContact.email}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-md transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-reverse space-x-4">
                        <div className="bg-pink-100 p-3 rounded-full">
                          <Phone className="h-6 w-6 text-pink-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">رقم الهاتف</h3>
                          <p className="text-gray-600">{mockContact.phone}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-md transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-reverse space-x-4">
                        <div className="bg-indigo-100 p-3 rounded-full">
                          <MapPin className="h-6 w-6 text-indigo-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">الموقع</h3>
                          <p className="text-gray-600">{mockContact.location}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 text-center lg:text-right">
                  تابعني على
                </h3>
                <div className="flex justify-center lg:justify-start space-x-reverse space-x-4">
                  <button 
                    onClick={() => openWhatsApp()}
                    className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full transition-all duration-200 hover:scale-110"
                    title="واتساب"
                  >
                    <MessageCircle size={20} />
                  </button>
                  <button 
                    onClick={openInstagram}
                    className="bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white p-3 rounded-full transition-all duration-200 hover:scale-110"
                    title="انستجرام"
                  >
                    <Instagram size={20} />
                  </button>
                  <a 
                    href={mockContact.social.behance} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition-all duration-200 hover:scale-110"
                    title="بيهانس"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M7.799 5.698c.589 0 1.105.051 1.549.154.444.102.805.272 1.084.51.279.238.472.539.58.903.108.364.162.788.162 1.271 0 .499-.062.942-.185 1.329-.123.387-.32.715-.592.984-.272.269-.618.464-1.038.585-.42.121-.928.182-1.523.182H3.5V5.698h4.299zm8.405.132c1.178 0 2.073.295 2.684.884.611.589.917 1.429.917 2.518v.565H17.67c.045.606.232 1.045.562 1.317.33.272.778.408 1.344.408.407 0 .763-.069 1.067-.206.304-.137.533-.315.687-.534h1.856c-.384.915-.934 1.609-1.651 2.083-.717.474-1.621.711-2.713.711-1.473 0-2.648-.439-3.525-1.317-.877-.878-1.316-2.1-1.316-3.667 0-1.567.416-2.789 1.249-3.667.833-.878 1.963-1.317 3.39-1.317v.222zm-8.405 2.738c.453 0 .808-.098 1.064-.295.256-.197.384-.497.384-.902 0-.405-.128-.705-.384-.902-.256-.197-.611-.295-1.064-.295H6.25v2.394h1.549z"/>
                    </svg>
                  </a>
                  <a 
                    href={mockContact.social.dribbble} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-pink-500 hover:bg-pink-600 text-white p-3 rounded-full transition-all duration-200 hover:scale-110"
                    title="دريبل"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.374 0 0 5.374 0 12s5.374 12 12 12 12-5.374 12-12S18.626 0 12 0zm7.568 5.302c1.4 1.5 2.252 3.5 2.273 5.698-.653-.126-1.542-.248-2.764-.248-.211 0-.427.006-.647.02-.14-3.237-1.002-6.07-2.97-8.536 1.8.665 3.416 1.816 4.108 3.066zm-1.394 10.936c-.704-3.1-2.666-5.7-5.604-6.98.86 2.302 1.445 4.973 1.627 7.892.925-.617 1.722-1.278 2.295-2.09.573-.81.93-1.71 1.018-2.642-.108.01-.218.018-.336.023zm-6.174-1.862c-.184-2.754-.748-5.307-1.57-7.534C8.616 4.46 6.23 4.85 4.474 6.702c1.06 1.06 2.474 1.65 4.026 1.65.553 0 1.093-.069 1.613-.199.42 1.313.747 2.68.887 4.127zm-7.263-7.61C6.26 4.26 8.884 3.11 11.737 3.11c.553 0 1.093.069 1.613.199-.825 2.22-1.389 4.77-1.572 7.523-1.553 0-2.967-.59-4.027-1.65zm7.737 16.932C8.884 20.89 6.26 19.74 4.737 17.24c1.06-1.06 2.474-1.65 4.026-1.65.553 0 1.093.069 1.613.199.183 2.754.747 5.304 1.571 7.531z"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Work Hours */}
              <Card className="bg-gradient-to-br from-purple-50 to-pink-50">
                <CardContent className="p-6 text-center">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    ساعات العمل
                  </h3>
                  <div className="space-y-1 text-gray-600">
                    <p>الأحد - الخميس: 9:00 ص - 6:00 م</p>
                    <p>الجمعة - السبت: بموعد مسبق</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;