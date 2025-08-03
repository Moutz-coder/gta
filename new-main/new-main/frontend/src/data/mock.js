// Mock data for portfolio website
export const mockProjects = [
  {
    id: 1,
    title: "تصميم هوية بصرية متكاملة",
    description: "تصميم شعار وهوية بصرية كاملة لشركة تكنولوجيا حديثة",
    category: "Brand Identity",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&h=400&fit=crop",
    bgColor: "#FFD1E7", // light-pink
    tags: ["Logo", "Brand Identity", "Colors"]
  },
  {
    id: 2,
    title: "تصميم مطبوعات إعلانية",
    description: "مجموعة بروشورات وفلايرز لمطعم عربي تقليدي",
    category: "Print Design",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
    bgColor: "#F6FD87", // light-yellow
    tags: ["Brochure", "Print", "Arabic Typography"]
  },
  {
    id: 3,
    title: "تصاميم سوشيال ميديا",
    description: "حملة تسويقية متكاملة لمنتجات التجميل على منصات التواصل",
    category: "Digital Design",
    image: "https://images.unsplash.com/photo-1611262588024-d12430b98920?w=600&h=400&fit=crop",
    bgColor: "#D987FF", // mid-purple
    tags: ["Social Media", "Instagram", "Beauty"]
  },
  {
    id: 4,
    title: "تصميم تطبيق موبايل",
    description: "واجهات مستخدم لتطبيق توصيل طعام",
    category: "UI/UX Design",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
    bgColor: "#88A2FF", // mid-blue
    tags: ["Mobile App", "UI/UX", "Food App"]
  },
  {
    id: 5,
    title: "تصميم موقع إلكتروني",
    description: "تصميم واجهة موقع لمتجر إلكتروني للأزياء",
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    bgColor: "#78D692", // mid-green
    tags: ["Website", "E-commerce", "Fashion"]
  },
  {
    id: 6,
    title: "تصميم عبوات المنتجات",
    description: "تصميم عبوات لخط منتجات العناية بالبشرة",
    category: "Packaging Design",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    bgColor: "#B6CBCB", // grey
    tags: ["Packaging", "Skincare", "Minimalist"]
  }
];

export const mockCategories = [
  "All",
  "Brand Identity", 
  "Print Design",
  "Digital Design",
  "UI/UX Design",
  "Web Design",
  "Packaging Design"
];

export const mockServices = [
  {
    id: 1,
    title: "تصميم الهوية البصرية",
    description: "إنشاء هوية بصرية متكاملة تشمل الشعار والألوان والخطوط",
    icon: "Palette",
    price: "من 500$"
  },
  {
    id: 2, 
    title: "تصميم المطبوعات",
    description: "تصميم البروشورات والفلايرز والكتالوجات",
    icon: "FileText",
    price: "من 150$"
  },
  {
    id: 3,
    title: "تصميم الواجهات",
    description: "تصميم واجهات المواقع والتطبيقات",
    icon: "Monitor",
    price: "من 800$"
  },
  {
    id: 4,
    title: "تصميم السوشيال ميديا",
    description: "محتوى بصري لمنصات التواصل الاجتماعي",
    icon: "Share2",
    price: "من 100$"
  }
];

export const mockAbout = {
  name: "سارة أحمد",
  title: "مصممة جرافيك محترفة",
  bio: "مصممة جرافيك شغوفة مع خبرة تزيد عن 3 سنوات في تصميم الهويات البصرية والمطبوعات. أحب إنشاء تصاميم تحكي قصص جميلة وتترك انطباعاً قوياً لدى المشاهدين.",
  image: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=400&h=400&fit=crop",
  skills: [
    "Adobe Photoshop",
    "Adobe Illustrator", 
    "Adobe InDesign",
    "Figma",
    "Canva",
    "Typography",
    "Color Theory",
    "Branding"
  ],
  experience: "3+ سنوات",
  projects: "50+ مشروع",
  clients: "30+ عميل راضٍ"
};

export const mockTestimonials = [
  {
    id: 1,
    name: "أحمد محمد",
    company: "شركة التكنولوجيا المتقدمة",
    text: "تصميم رائع وخدمة مميزة. سارة فهمت رؤيتنا بسرعة وحولتها لواقع مذهل",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
  },
  {
    id: 2,
    name: "فاطمة علي",
    company: "مطعم الأصالة",
    text: "التصاميم المطبوعة كانت بأعلى جودة وعكست روح المطعم التراثي بشكل مثالي",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
  },
  {
    id: 3,
    name: "محمد خالد",
    company: "متجر الأزياء العصرية",
    text: "موقعنا الإلكتروني أصبح أكثر جاذبية وحصلنا على زيادة ملحوظة في المبيعات",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
  }
];

export const mockContact = {
  email: "sara.designer@example.com",
  phone: "+970-599-123456", 
  location: "رام الله، فلسطين",
  social: {
    instagram: "https://instagram.com/sara_designs",
    behance: "https://behance.net/sara_designer",
    dribbble: "https://dribbble.com/sara_designer"
  }
};