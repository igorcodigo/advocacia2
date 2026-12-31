import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { useEffect, useState } from 'react';
import { botao } from '../componentes/botao';
import { Contido } from '../componentes/Contido';
import { Icone } from '../componentes/Icone';
import { Logo } from '../componentes/Logo';

const LINKS = [
  { href: '#home', texto: 'Início' },
  { href: '#sobre', texto: 'Sobre' },
  { href: '#areas', texto: 'Áreas de Atuação' },
  { href: '#diferenciais', texto: 'Diferenciais' },
];

export function Cabecalho() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 50);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-1000 border-b border-white/10 bg-noite/95 backdrop-blur-[10px] transition-all duration-300 ease-in-out ${rolou ? 'py-2.5 shadow-[0_5px_20px_rgb(0_0_0/0.5)]' : 'py-[15px]'}`}
    >
      <Contido className="flex items-center justify-between">
        <Logo comLegenda />

        <button
          className="cursor-pointer px-1.5 py-px text-2xl leading-[normal] text-white md:hidden"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={aberto}
          onClick={() => setAberto(!aberto)}
        >
          <Icone icone={aberto ? faXmark : faBars} />
        </button>

        <nav
          aria-label="Navegação principal"
          onClick={() => setAberto(false)}
          className={`absolute top-full left-0 w-full flex-col items-center gap-5 bg-noite p-5 text-center md:static md:flex md:w-auto md:flex-row md:gap-[30px] md:bg-transparent md:p-0 ${aberto ? 'flex' : 'hidden'}`}
        >
          {LINKS.map(({ href, texto }) => (
            <a
              key={href}
              href={href}
              className="relative pb-[5px] text-[0.95rem] font-medium text-white after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-ouro after:transition-all after:duration-300 hover:after:w-full"
            >
              {texto}
            </a>
          ))}
          <a href="#contato" className={botao('ouro')}>
            Fale com um Especialista
          </a>
        </nav>
      </Contido>
    </header>
  );
}
