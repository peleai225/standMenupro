import Link from 'next/link'
import { MessageCircle } from 'lucide-react'

// Remplace le numéro par le vrai numéro WhatsApp de MenuPro
const WA_URL =
  'https://wa.me/2250700000000?text=Bonjour%20MenuPro%2C%20je%20veux%20des%20infos%20sur%20l%27offre%20Stand'

export function WhatsappFloat() {
  return (
    <Link
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Nous écrire sur WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex min-h-[56px] items-center gap-2 rounded-full bg-[#25D366] pl-4 pr-5 font-bold text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.7)] transition-transform duration-150 active:scale-95"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="hidden sm:inline">Une question ?</span>
    </Link>
  )
}
