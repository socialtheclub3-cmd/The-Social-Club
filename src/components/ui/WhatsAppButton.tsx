import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const WhatsAppButton: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '201043971900';
  if (!phoneNumber) return null;

  const defaultMessage = isAr
    ? 'مرحباً، أود الاستفسار عن خدمات The Social Club'
    : "Hello! I'd like to inquire about The Social Club services";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={isAr ? 'تواصل معنا عبر واتساب' : 'Chat with us on WhatsApp'}
      className="fixed bottom-4 right-4 z-[8000] w-[52px] h-[52px] rounded-full bg-[#7ED6B7] text-[#1E1E1E] border-[1.5px] border-[#1E1E1E] shadow-md flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95"
    >
      <MessageCircle size={24} strokeWidth={2.2} />
    </a>
  );
};

export default WhatsAppButton;
