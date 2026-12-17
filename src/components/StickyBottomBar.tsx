'use client';
import { Phone } from 'lucide-react';
import { ContactActionLink } from '@/components/ContactActionLink';

export default function StickyBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden bg-primary-950 border-t border-gold-500/40 shadow-[0_-8px_24px_rgba(10,26,51,0.25)] pb-[env(safe-area-inset-bottom)]">
      <ContactActionLink action="call" source="Sticky Bottom Bar" className="flex-1 flex items-center justify-center gap-2 min-h-[60px] py-3.5 text-[17px] text-primary-950 font-bold bg-gold-500 rounded-none active:bg-gold-400 transition-colors">
        <Phone className="w-5 h-5" /> Gọi tư vấn
      </ContactActionLink>
      <ContactActionLink action="zalo" source="Sticky Bottom Bar" className="flex-1 flex items-center justify-center gap-2 min-h-[60px] py-3.5 text-[17px] text-white font-bold rounded-none active:bg-primary-900 transition-colors">
        Trao đổi Zalo
      </ContactActionLink>
    </div>
  );
}
