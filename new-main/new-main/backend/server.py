from fastapi import FastAPI, APIRouter, HTTPException, Depends, status, File, UploadFile
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from passlib.hash import bcrypt
from jose import JWTError, jwt
from datetime import datetime, timedelta
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
import shutil

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# JWT Configuration
SECRET_KEY = os.environ.get('JWT_SECRET_KEY', 'your-secret-key-change-in-production')
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# Create the main app
app = FastAPI(title="Sara Design Portfolio API")

# Security
security = HTTPBearer()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user: dict

class ProjectCreate(BaseModel):
    title: str
    description: str
    category: str
    image: str = ""
    bgColor: str = "#FFD1E7"
    tags: List[str] = []

class ProjectUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    image: Optional[str] = None
    bgColor: Optional[str] = None
    tags: Optional[List[str]] = None

class ServiceCreate(BaseModel):
    title: str
    description: str
    icon: str = ""
    price: str

class ServiceUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    icon: Optional[str] = None
    price: Optional[str] = None

class TestimonialCreate(BaseModel):
    name: str
    company: str
    text: str
    rating: int = 5
    image: str = ""

class TestimonialUpdate(BaseModel):
    name: Optional[str] = None
    company: Optional[str] = None
    text: Optional[str] = None
    rating: Optional[int] = None
    image: Optional[str] = None

class AboutUpdate(BaseModel):
    name: Optional[str] = None
    title: Optional[str] = None
    bio: Optional[str] = None
    image: Optional[str] = None
    skills: Optional[List[str]] = None
    experience: Optional[str] = None
    projects: Optional[str] = None
    clients: Optional[str] = None

class ContactUpdate(BaseModel):
    email: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    social: Optional[dict] = None

class MessageCreate(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str

# Authentication functions
def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    
    user = await db.users.find_one({"email": email})
    if user is None:
        raise credentials_exception
    return user

# Initialize default admin user
async def init_admin_user():
    admin_exists = await db.users.find_one({"email": "admin@saradesign.com"})
    if not admin_exists:
        hashed_password = bcrypt.hash("admin123")
        admin_user = {
            "email": "admin@saradesign.com",
            "password": hashed_password,
            "name": "Sara Admin",
            "is_admin": True,
            "created_at": datetime.utcnow()
        }
        await db.users.insert_one(admin_user)

# Initialize sample data
async def init_sample_data():
    # Check if data already exists
    projects_count = await db.projects.count_documents({})
    if projects_count > 0:
        return
    
    # Sample projects
    sample_projects = [
        {
            "title": "تصميم هوية بصرية متكاملة",
            "description": "تصميم شعار وهوية بصرية كاملة لشركة تكنولوجيا حديثة",
            "category": "Brand Identity",
            "image": "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&h=400&fit=crop",
            "bgColor": "#FFD1E7",
            "tags": ["Logo", "Brand Identity", "Colors"],
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "title": "تصميم مطبوعات إعلانية",
            "description": "مجموعة بروشورات وفلايرز لمطعم عربي تقليدي",
            "category": "Print Design",
            "image": "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
            "bgColor": "#F6FD87",
            "tags": ["Brochure", "Print", "Arabic Typography"],
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "title": "تصاميم سوشيال ميديا",
            "description": "حملة تسويقية متكاملة لمنتجات التجميل على منصات التواصل",
            "category": "Digital Design",
            "image": "https://images.unsplash.com/photo-1611262588024-d12430b98920?w=600&h=400&fit=crop",
            "bgColor": "#D987FF",
            "tags": ["Social Media", "Instagram", "Beauty"],
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
    ]
    await db.projects.insert_many(sample_projects)
    
    # Sample services
    sample_services = [
        {
            "title": "تصميم الهوية البصرية",
            "description": "إنشاء هوية بصرية متكاملة تشمل الشعار والألوان والخطوط",
            "icon": "Palette",
            "price": "من 500$",
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "title": "تصميم المطبوعات",
            "description": "تصميم البروشورات والفلايرز والكتالوجات",
            "icon": "FileText",
            "price": "من 150$",
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
    ]
    await db.services.insert_many(sample_services)
    
    # Sample testimonials
    sample_testimonials = [
        {
            "name": "أحمد محمد",
            "company": "شركة التكنولوجيا المتقدمة",
            "text": "تصميم رائع وخدمة مميزة. سارة فهمت رؤيتنا بسرعة وحولتها لواقع مذهل",
            "rating": 5,
            "image": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
    ]
    await db.testimonials.insert_many(sample_testimonials)
    
    # About data
    about_data = {
        "name": "سارة أحمد",
        "title": "مصممة جرافيك محترفة",
        "bio": "مصممة جرافيك شغوفة مع خبرة تزيد عن 3 سنوات في تصميم الهويات البصرية والمطبوعات. أحب إنشاء تصاميم تحكي قصص جميلة وتترك انطباعاً قوياً لدى المشاهدين.",
        "image": "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=400&h=400&fit=crop",
        "skills": ["Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", "Figma", "Canva", "Typography", "Color Theory", "Branding"],
        "experience": "3+ سنوات",
        "projects": "50+ مشروع",
        "clients": "30+ عميل راضٍ",
        "updated_at": datetime.utcnow()
    }
    await db.about.insert_one(about_data)
    
    # Contact data
    contact_data = {
        "email": "sara.designer@example.com",
        "phone": "+970-599-123456",
        "location": "رام الله، فلسطين",
        "social": {
            "instagram": "https://instagram.com/sara_designs",
            "behance": "https://behance.net/sara_designer",
            "dribbble": "https://dribbble.com/sara_designer"
        },
        "updated_at": datetime.utcnow()
    }
    await db.contact.insert_one(contact_data)

# Auth endpoints
@api_router.post("/auth/login", response_model=Token)
async def login(user_data: UserLogin):
    user = await db.users.find_one({"email": user_data.email})
    if not user or not bcrypt.verify(user_data.password, user["password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="البريد الإلكتروني أو كلمة المرور غير صحيحة"
        )
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user["email"]}, expires_delta=access_token_expires
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "email": user["email"],
            "name": user["name"],
            "is_admin": user.get("is_admin", False)
        }
    }

@api_router.get("/auth/verify")
async def verify_token(current_user: dict = Depends(get_current_user)):
    return {
        "user": {
            "email": current_user["email"],
            "name": current_user["name"],
            "is_admin": current_user.get("is_admin", False)
        }
    }

@api_router.post("/auth/logout")
async def logout():
    return {"message": "تم تسجيل الخروج بنجاح"}

# Projects endpoints
@api_router.get("/projects")
async def get_projects():
    projects = await db.projects.find().sort("created_at", -1).to_list(1000)
    for project in projects:
        project["id"] = str(project["_id"])
        del project["_id"]
    return projects

@api_router.get("/projects/{project_id}")
async def get_project(project_id: str):
    from bson import ObjectId
    try:
        project = await db.projects.find_one({"_id": ObjectId(project_id)})
        if not project:
            raise HTTPException(status_code=404, detail="المشروع غير موجود")
        project["id"] = str(project["_id"])
        del project["_id"]
        return project
    except:
        raise HTTPException(status_code=400, detail="معرف المشروع غير صحيح")

@api_router.get("/projects/category/{category}")
async def get_projects_by_category(category: str):
    projects = await db.projects.find({"category": category}).sort("created_at", -1).to_list(1000)
    for project in projects:
        project["id"] = str(project["_id"])
        del project["_id"]
    return projects

@api_router.post("/projects")
async def create_project(project: ProjectCreate, current_user: dict = Depends(get_current_user)):
    project_dict = project.dict()
    project_dict["created_at"] = datetime.utcnow()
    project_dict["updated_at"] = datetime.utcnow()
    
    result = await db.projects.insert_one(project_dict)
    project_dict["id"] = str(result.inserted_id)
    if "_id" in project_dict:
        del project_dict["_id"]
    
    return project_dict

@api_router.put("/projects/{project_id}")
async def update_project(project_id: str, project: ProjectUpdate, current_user: dict = Depends(get_current_user)):
    from bson import ObjectId
    try:
        update_data = {k: v for k, v in project.dict().items() if v is not None}
        update_data["updated_at"] = datetime.utcnow()
        
        result = await db.projects.update_one(
            {"_id": ObjectId(project_id)}, 
            {"$set": update_data}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="المشروع غير موجود")
            
        updated_project = await db.projects.find_one({"_id": ObjectId(project_id)})
        updated_project["id"] = str(updated_project["_id"])
        del updated_project["_id"]
        
        return updated_project
    except:
        raise HTTPException(status_code=400, detail="معرف المشروع غير صحيح")

@api_router.delete("/projects/{project_id}")
async def delete_project(project_id: str, current_user: dict = Depends(get_current_user)):
    from bson import ObjectId
    try:
        result = await db.projects.delete_one({"_id": ObjectId(project_id)})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="المشروع غير موجود")
        return {"message": "تم حذف المشروع بنجاح"}
    except:
        raise HTTPException(status_code=400, detail="معرف المشروع غير صحيح")

# Services endpoints
@api_router.get("/services")
async def get_services():
    services = await db.services.find().sort("created_at", -1).to_list(1000)
    for service in services:
        service["id"] = str(service["_id"])
        del service["_id"]
    return services

@api_router.post("/services")
async def create_service(service: ServiceCreate, current_user: dict = Depends(get_current_user)):
    service_dict = service.dict()
    service_dict["created_at"] = datetime.utcnow()
    service_dict["updated_at"] = datetime.utcnow()
    
    result = await db.services.insert_one(service_dict)
    service_dict["id"] = str(result.inserted_id)
    if "_id" in service_dict:
        del service_dict["_id"]
    
    return service_dict

# Testimonials endpoints
@api_router.get("/testimonials")
async def get_testimonials():
    testimonials = await db.testimonials.find().sort("created_at", -1).to_list(1000)
    for testimonial in testimonials:
        testimonial["id"] = str(testimonial["_id"])
        del testimonial["_id"]
    return testimonials

@api_router.post("/testimonials")
async def create_testimonial(testimonial: TestimonialCreate, current_user: dict = Depends(get_current_user)):
    testimonial_dict = testimonial.dict()
    testimonial_dict["created_at"] = datetime.utcnow()
    testimonial_dict["updated_at"] = datetime.utcnow()
    
    result = await db.testimonials.insert_one(testimonial_dict)
    testimonial_dict["id"] = str(result.inserted_id)
    if "_id" in testimonial_dict:
        del testimonial_dict["_id"]
    
    return testimonial_dict

# About endpoint
@api_router.get("/about")
async def get_about():
    about = await db.about.find_one()
    if about:
        about["id"] = str(about["_id"])
        del about["_id"]
    return about

@api_router.put("/about")
async def update_about(about: AboutUpdate, current_user: dict = Depends(get_current_user)):
    update_data = {k: v for k, v in about.dict().items() if v is not None}
    update_data["updated_at"] = datetime.utcnow()
    
    result = await db.about.update_one({}, {"$set": update_data}, upsert=True)
    updated_about = await db.about.find_one()
    updated_about["id"] = str(updated_about["_id"])
    del updated_about["_id"]
    
    return updated_about

# Contact endpoint
@api_router.get("/contact")
async def get_contact():
    contact = await db.contact.find_one()
    if contact:
        contact["id"] = str(contact["_id"])
        del contact["_id"]
    return contact

@api_router.put("/contact")
async def update_contact(contact: ContactUpdate, current_user: dict = Depends(get_current_user)):
    update_data = {k: v for k, v in contact.dict().items() if v is not None}
    update_data["updated_at"] = datetime.utcnow()
    
    result = await db.contact.update_one({}, {"$set": update_data}, upsert=True)
    updated_contact = await db.contact.find_one()
    updated_contact["id"] = str(updated_contact["_id"])
    del updated_contact["_id"]
    
    return updated_contact

# Messages endpoints
@api_router.post("/messages")
async def send_message(message: MessageCreate):
    message_dict = message.dict()
    message_dict["is_read"] = False
    message_dict["created_at"] = datetime.utcnow()
    
    result = await db.messages.insert_one(message_dict)
    return {"message": "تم إرسال رسالتك بنجاح"}

@api_router.get("/messages")
async def get_messages(current_user: dict = Depends(get_current_user)):
    messages = await db.messages.find().sort("created_at", -1).to_list(1000)
    for message in messages:
        message["id"] = str(message["_id"])
        del message["_id"]
    return messages

@api_router.put("/messages/{message_id}/read")
async def mark_message_as_read(message_id: str, current_user: dict = Depends(get_current_user)):
    from bson import ObjectId
    try:
        result = await db.messages.update_one(
            {"_id": ObjectId(message_id)}, 
            {"$set": {"is_read": True}}
        )
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="الرسالة غير موجودة")
        return {"message": "تم تحديد الرسالة كمقروءة"}
    except:
        raise HTTPException(status_code=400, detail="معرف الرسالة غير صحيح")

# Dashboard stats
@api_router.get("/stats/dashboard")
async def get_dashboard_stats(current_user: dict = Depends(get_current_user)):
    projects_count = await db.projects.count_documents({})
    services_count = await db.services.count_documents({})
    testimonials_count = await db.testimonials.count_documents({})
    messages_count = await db.messages.count_documents({})
    unread_messages_count = await db.messages.count_documents({"is_read": False})
    
    return {
        "projects": projects_count,
        "services": services_count,
        "testimonials": testimonials_count,
        "messages": messages_count,
        "unread_messages": unread_messages_count
    }

# Upload endpoint
@api_router.post("/upload/image")
async def upload_image(image: UploadFile = File(...), current_user: dict = Depends(get_current_user)):
    # Create uploads directory if it doesn't exist
    upload_dir = Path("uploads")
    upload_dir.mkdir(exist_ok=True)
    
    # Generate unique filename
    file_extension = image.filename.split(".")[-1]
    unique_filename = f"{uuid.uuid4()}.{file_extension}"
    file_path = upload_dir / unique_filename
    
    # Save file
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(image.file, buffer)
    
    # Return file URL (you might want to use a proper file server in production)
    file_url = f"/uploads/{unique_filename}"
    return {"url": file_url}

# Test endpoint
@api_router.get("/")
async def root():
    return {"message": "Sara Design Portfolio API is running!"}

# Include the router in the main app
app.include_router(api_router)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_event():
    await init_admin_user()
    await init_sample_data()
    logger.info("Sara Design Portfolio API started successfully!")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()