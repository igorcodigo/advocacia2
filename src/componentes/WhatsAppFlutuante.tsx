import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { Icone } from './Icone';

export function WhatsAppFlutuante() {
  return (
    <a
      href="https://wa.me/5511999999999"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco no WhatsApp"
      className="fixed right-[30px] bottom-[30px] z-100 flex size-[65px] items-center justify-center rounded-full bg-[#25d366] text-[35px] text-white shadow-[2px_2px_10px_rgb(0_0_0/0.3)] transition-all duration-300 ease-in-out hover:scale-110 hover:bg-[#128c7e]"
    >
      <Icone icone={faWhatsapp} />
    </a>
  );
}
