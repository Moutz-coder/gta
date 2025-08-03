import React, { useState } from "react";
import { 
  Settings, 
  Plus, 
  Edit, 
  Trash2, 
  Users, 
  MessageSquare, 
  BarChart3,
  Image,
  User,
  Mail
} from "lucide-react";
import { mockProjects, mockServices, mockTestimonials, mockAbout } from "../data/mock";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { useToast } from "../hooks/use-toast";

const AdminDashboard = () => {
  const [projects, setProjects] = useState(mockProjects);
  const [services, setServices] = useState(mockServices);
  const [testimonials, setTestimonials] = useState(mockTestimonials);
  const [aboutData, setAboutData] = useState(mockAbout);
  const [isEditingProject, setIsEditingProject] = useState(null);
  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    category: "",
    image: "",
    tags: []
  });
  const { toast } = useToast();

  const handleDeleteProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
    toast({
      title: "تم حذف المشروع بنجاح",
      description: "تم حذف المشروع من معرض الأعمال",
    });
  };

  const handleAddProject = () => {
    if (newProject.title && newProject.description) {
      const project = {
        ...newProject,
        id: Date.now(),
        bgColor: "#FFD1E7",
        tags: newProject.tags || []
      };
      setProjects([...projects, project]);
      setNewProject({
        title: "",
        description: "",
        category: "",
        image: "",
        tags: []
      });
      toast({
        title: "تم إضافة المشروع بنجاح",
        description: "تم إضافة المشروع الجديد إلى معرض الأعمال",
      });
    }
  };

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">لوحة التحكم</h1>
              <p className="text-gray-600">إدارة محتوى موقعك الشخصي</p>
            </div>
            <div className="flex items-center space-x-reverse space-x-4">
              <Badge variant="secondary" className="bg-green-100 text-green-700">
                متصل
              </Badge>
              <Button size="sm">
                <Settings className="h-4 w-4 ml-2" />
                الإعدادات
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي المشاريع</p>
                  <p className="text-2xl font-bold text-gray-900">{projects.length}</p>
                </div>
                <div className="bg-purple-100 p-3 rounded-full">
                  <BarChart3 className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">الخدمات</p>
                  <p className="text-2xl font-bold text-gray-900">{services.length}</p>
                </div>
                <div className="bg-pink-100 p-3 rounded-full">
                  <Settings className="h-6 w-6 text-pink-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">التوصيات</p>
                  <p className="text-2xl font-bold text-gray-900">{testimonials.length}</p>
                </div>
                <div className="bg-indigo-100 p-3 rounded-full">
                  <Users className="h-6 w-6 text-indigo-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">الرسائل</p>
                  <p className="text-2xl font-bold text-gray-900">12</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <MessageSquare className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="projects" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="projects">المشاريع</TabsTrigger>
            <TabsTrigger value="services">الخدمات</TabsTrigger>
            <TabsTrigger value="testimonials">التوصيات</TabsTrigger>
            <TabsTrigger value="profile">الملف الشخصي</TabsTrigger>
          </TabsList>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>إدارة المشاريع</CardTitle>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 ml-2" />
                      إضافة مشروع جديد
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>إضافة مشروع جديد</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="title">عنوان المشروع</Label>
                        <Input
                          id="title"
                          value={newProject.title}
                          onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                          placeholder="أدخل عنوان المشروع"
                        />
                      </div>
                      <div>
                        <Label htmlFor="description">وصف المشروع</Label>
                        <Textarea
                          id="description"
                          value={newProject.description}
                          onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                          placeholder="اكتب وصف تفصيلي للمشروع"
                          rows={3}
                        />
                      </div>
                      <div>
                        <Label htmlFor="category">الفئة</Label>
                        <Input
                          id="category"
                          value={newProject.category}
                          onChange={(e) => setNewProject({...newProject, category: e.target.value})}
                          placeholder="مثل: Brand Identity, Web Design"
                        />
                      </div>
                      <div>
                        <Label htmlFor="image">رابط الصورة</Label>
                        <Input
                          id="image"
                          value={newProject.image}
                          onChange={(e) => setNewProject({...newProject, image: e.target.value})}
                          placeholder="أدخل رابط صورة المشروع"
                        />
                      </div>
                      <Button onClick={handleAddProject} className="w-full">
                        إضافة المشروع
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {projects.map((project) => (
                    <Card key={project.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="aspect-video bg-gray-200 rounded-lg mb-3 overflow-hidden">
                          {project.image ? (
                            <img 
                              src={project.image} 
                              alt={project.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Image className="h-8 w-8 text-gray-400" />
                            </div>
                          )}
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-1 text-right">
                          {project.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2 text-right">
                          {project.description.substring(0, 50)}...
                        </p>
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary">{project.category}</Badge>
                          <div className="flex space-x-reverse space-x-2">
                            <Button size="sm" variant="outline">
                              <Edit className="h-3 w-3" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleDeleteProject(project.id)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Services Tab */}
          <TabsContent value="services">
            <Card>
              <CardHeader>
                <CardTitle>إدارة الخدمات</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {services.map((service) => (
                    <div key={service.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="text-right">
                        <h3 className="font-semibold text-gray-900">{service.title}</h3>
                        <p className="text-sm text-gray-600">{service.description}</p>
                        <p className="text-purple-600 font-medium">{service.price}</p>
                      </div>
                      <div className="flex space-x-reverse space-x-2">
                        <Button size="sm" variant="outline">
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Testimonials Tab */}
          <TabsContent value="testimonials">
            <Card>
              <CardHeader>
                <CardTitle>إدارة آراء العملاء</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {testimonials.map((testimonial) => (
                    <div key={testimonial.id} className="flex items-start justify-between p-4 border rounded-lg">
                      <div className="flex items-start space-x-reverse space-x-3 text-right">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                          <p className="text-sm text-gray-500">{testimonial.company}</p>
                          <p className="text-sm text-gray-600 mt-1">"{testimonial.text}"</p>
                        </div>
                      </div>
                      <div className="flex space-x-reverse space-x-2">
                        <Button size="sm" variant="outline">
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>تحديث الملف الشخصي</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name">الاسم الكامل</Label>
                    <Input
                      id="name"
                      value={aboutData.name}
                      onChange={(e) => setAboutData({...aboutData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="title">المسمى الوظيفي</Label>
                    <Input
                      id="title"
                      value={aboutData.title}
                      onChange={(e) => setAboutData({...aboutData, title: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="bio">النبذة الشخصية</Label>
                  <Textarea
                    id="bio"
                    value={aboutData.bio}
                    onChange={(e) => setAboutData({...aboutData, bio: e.target.value})}
                    rows={4}
                  />
                </div>
                <div>
                  <Label htmlFor="image">رابط الصورة الشخصية</Label>
                  <Input
                    id="image"
                    value={aboutData.image}
                    onChange={(e) => setAboutData({...aboutData, image: e.target.value})}
                  />
                </div>
                <Button className="w-full">
                  حفظ التغييرات
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;