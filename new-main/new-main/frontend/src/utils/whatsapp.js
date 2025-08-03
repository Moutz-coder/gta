import { mockContact } from "../data/mock";

export const openWhatsApp = (projectTitle = '', projectDescription = '') => {
  const phoneNumber = mockContact.phone.replace(/[-\s+]/g, ''); // Clean phone number
  
  let message = "مرحباً سارة! 🎨\n\n";
  
  if (projectTitle) {
    message += `أعجبني مشروع "${projectTitle}" في معرض أعمالك، `;
    if (projectDescription) {
      message += `وأريد الاستفسار عن خدمة مشابهة.\n\n`;
      message += `تفاصيل المشروع الذي أعجبني:\n${projectDescription}\n\n`;
    }
    message += "هل يمكنك مساعدتي في تصميم شيء مشابه؟";
  } else {
    message += "أريد الاستفسار عن خدمات التصميم الخاصة بك.";
  }
  
  message += "\n\nشكراً لك! 🌟";
  
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  
  window.open(whatsappUrl, '_blank');
};

export const openInstagram = () => {
  window.open(mockContact.social.instagram, '_blank');
};

export const openBehance = () => {
  window.open(mockContact.social.behance, '_blank');
};

export const openDribbble = () => {
  window.open(mockContact.social.dribbble, '_blank');
};