import { faFacebookF, faInstagram, faLinkedin, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { Contido } from '../componentes/Contido';
import { Icone } from '../componentes/Icone';
import { Logo } from '../componentes/Logo';

const REDES = [
  { nome: 'LinkedIn', icone: faLinkedin },
  { nome: 'Instagram', icone: faInstagram },
  { nome: 'Facebook', icone: faFacebookF },
  { nome: 'WhatsApp', icone: faWhatsapp },
];

const COLUNAS = [
  {
    titulo: 'Navegação',
    links: [
      { href: '#home', texto: 'Início' },
      { href: '#sobre', texto: 'Nossa História' },
      { href: '#areas', texto: 'Profissionais' },
      { href: '#areas', texto: 'Áreas de Atuação' },
    ],
  },
  {
    titulo: 'Serviços',
    links: ['Assessoria Empresarial', 'Planejamento Sucessório', 'Contratos', 'Defesa Trabalhista'].map((texto) => ({
      href: '#areas',
      texto,
    })),
  },
];

export function Rodape() {
  return (
    <footer className="bg-noite pt-20 text-nevoa">
      <Contido className="mb-[50px] grid gap-10 lg:grid-cols-[2fr_1fr_1fr] lg:gap-[60px]">
        <div>
          <div className="mb-5">
            <Logo />
          </div>
          <p className="mb-[25px] max-w-[400px]">
            Especialistas em resultados. Uma advocacia moderna, estratégica e incansavelmente focada na solução do seu
            problema.
          </p>
          <div className="flex gap-[15px]">
            {REDES.map(({ nome, icone }) => (
              <a
                key={nome}
                href="#home"
                aria-label={nome}
                title={nome}
                className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-300 ease-in-out hover:-translate-y-[3px] hover:border-ouro hover:bg-ouro hover:text-noite"
              >
                <Icone icone={icone} />
              </a>
            ))}
          </div>
        </div>

        {COLUNAS.map(({ titulo, links }) => (
          <nav key={titulo} aria-label={titulo}>
            <h4 className="mb-5 text-[1.2rem] text-white">{titulo}</h4>
            <ul>
              {links.map(({ href, texto }) => (
                <li key={texto} className="mb-3">
                  <a href={href} className="transition-all duration-300 ease-in-out hover:pl-[5px] hover:text-ouro">
                    {texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Contido>

      <div className="bg-[#050a14] py-[25px] text-center text-[0.9rem]">
        <Contido>
          © {new Date().getFullYear()} Silva &amp; Costa Advocacia. Todos os direitos reservados. Feito com rigor pela
          lei. | OAB/SP 123.456
        </Contido>
      </div>
    </footer>
  );
}
