# مواصفات التكامل بين Frontend و Backend
## موقع بورتفوليو سارة ديزاين

### البيانات المؤقتة (Mock Data) الحالية في `/frontend/src/data/mock.js`:
- `mockProjects`: 6 مشاريع مع صور وتصنيفات
- `mockServices`: 4 خدمات مع أسعار  
- `mockTestimonials`: 3 آراء عملاء
- `mockAbout`: بيانات شخصية ومهارات
- `mockContact`: معلومات التواصل
- `mockCategories`: تصنيفات المشاريع

### المجموعات (Collections) المطلوبة في MongoDB:

#### 1. Projects Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String, 
  category: String,
  image: String, // URL للصورة
  bgColor: String, // لون الخلفية
  tags: [String],
  createdAt: Date,
  updatedAt: Date
}
```

#### 2. Services Collection  
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  icon: String,
  price: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### 3. Testimonials Collection
```javascript
{
  _id: ObjectId,
  name: String,
  company: String,  
  text: String,
  rating: Number,
  image: String, // URL للصورة
  createdAt: Date,
  updatedAt: Date
}
```

#### 4. About Collection (document واحد)
```javascript
{
  _id: ObjectId,
  name: String,
  title: String,
  bio: String,
  image: String,
  skills: [String],
  experience: String,
  projects: String, // عدد المشاريع  
  clients: String, // عدد العملاء
  updatedAt: Date
}
```

#### 5. Contact Collection (document واحد)
```javascript
{
  _id: ObjectId,
  email: String,
  phone: String,
  location: String,
  social: {
    instagram: String,
    behance: String, 
    dribbble: String
  },
  updatedAt: Date
}
```

#### 6. Messages Collection (رسائل العملاء)
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  subject: String,
  message: String,
  isRead: Boolean,
  createdAt: Date
}
```

### API Endpoints المطلوبة:

#### Projects APIs:
- `GET /api/projects` - جلب جميع المشاريع
- `GET /api/projects/:id` - جلب مشروع محدد
- `POST /api/projects` - إضافة مشروع جديد  
- `PUT /api/projects/:id` - تحديث مشروع
- `DELETE /api/projects/:id` - حذف مشروع
- `GET /api/projects/category/:category` - جلب مشاريع حسب التصنيف

#### Services APIs:
- `GET /api/services` - جلب جميع الخدمات
- `POST /api/services` - إضافة خدمة جديدة
- `PUT /api/services/:id` - تحديث خدمة
- `DELETE /api/services/:id` - حذف خدمة

#### Testimonials APIs:  
- `GET /api/testimonials` - جلب جميع آراء العملاء
- `POST /api/testimonials` - إضافة رأي جديد
- `PUT /api/testimonials/:id` - تحديث رأي
- `DELETE /api/testimonials/:id` - حذف رأي

#### About & Contact APIs:
- `GET /api/about` - جلب البيانات الشخصية
- `PUT /api/about` - تحديث البيانات الشخصية
- `GET /api/contact` - جلب معلومات التواصل
- `PUT /api/contact` - تحديث معلومات التواصل

#### Messages APIs:
- `POST /api/messages` - إرسال رسالة جديدة
- `GET /api/messages` - جلب جميع الرسائل (admin)
- `PUT /api/messages/:id/read` - تحديد رسالة كمقروءة
- `DELETE /api/messages/:id` - حذف رسالة

### تغييرات Frontend المطلوبة:

#### 1. إنشاء API Client (`src/services/api.js`)
- إعداد Axios instance مع baseURL
- دوال لجميع API calls

#### 2. تحديث الصفحات لاستخدام البيانات الحقيقية:
- **Home.jsx**: استبدال mock data بـ API calls
- **Portfolio.jsx**: جلب المشاريع من API مع الفلترة
- **About.jsx**: جلب البيانات الشخصية من API  
- **Contact.jsx**: إرسال الرسائل عبر API
- **AdminDashboard.jsx**: CRUD operations للجميع البيانات

#### 3. إضافة Loading States و Error Handling:
- Skeleton loaders أثناء التحميل
- رسائل خطأ عند فشل الطلبات
- Toast notifications للعمليات الناجحة

#### 4. State Management:
- استخدام React hooks للـ state management
- إضافة useEffect لجلب البيانات عند تحميل الصفحات

### الميزات الإضافية:
1. **رفع الصور**: إمكانية رفع صور المشاريع والصورة الشخصية
2. **البحث**: إمكانية البحث في المشاريع
3. **الفلترة المتقدمة**: فلترة المشاريع حسب متعدد معايير  
4. **Dashboard Analytics**: إحصائيات للمشاريع والرسائل
5. **Authentication**: حماية لوحة التحكم بكلمة مرور

### الأولويات:
1. **أولاً**: إنشاء Backend APIs الأساسية
2. **ثانياً**: تكامل Frontend مع APIs  
3. **ثالثاً**: إضافة رفع الصور والمزيد من المميزات

### ملاحظات التطوير:
- استخدام معالجة الأخطاء المناسبة في جميع APIs
- التحقق من صحة البيانات (validation)
- إرجاع رسائل خطأ واضحة باللغة العربية
- دعم CORS للـ frontend
- استخدام MongoDB indexes للأداء الأفضل