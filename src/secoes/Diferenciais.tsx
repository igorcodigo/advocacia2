import { faBolt, faBuildingShield, faHandshakeAngle, type IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { Contido } from '../componentes/Contido';
import { Icone } from '../componentes/Icone';
import { TituloDeSecao } from '../componentes/TituloDeSecao';
import escritorio from '../imagens/escritorio.avif';

const DIFERENCIAIS: { icone: IconDefinition; titulo: string; texto: string }[] = [
  {
    icone: faBuildingShield,
    titulo: 'Sólida Experiência',
    texto:
      'Anos de prática que nos permitem antever os piores cenários e evitar riscos desnecessários para nossos clientes.',
  },
  {
    icone: faHandshakeAngle,
    titulo: 'Transparência Total',
    texto:
      'Você será informado sobre cada etapa do seu processo de forma clara, atualizada e, principalmente, sem juridiquês.',
  },
  {
    icone: faBolt,
    titulo: 'Agilidade e Eficiência',
    texto:
      'Utilizamos das melhores tecnologias para acelerar trâmites sempre que possível, entregando a excelência no menor tempo.',
  },
];

export function Diferenciais() {
  return (
    <section id="diferenciais" className="bg-white py-[60px] md:py-[100px]">
      <Contido className="grid items-center gap-10 lg:grid-cols-2 lg:gap-[60px]">
        <div>
          <TituloDeSecao>Por que nos escolher?</TituloDeSecao>
          <p className="mx-auto mb-12 max-w-[600px] text-[1.1rem] text-suave">
            Não somos apenas advogados, somos estrategistas trabalhando para blindar seu patrimônio e garantir seus
            direitos.
          </p>

          {DIFERENCIAIS.map(({ icone, titulo, texto }) => (
            <div
              key={titulo}
              className="mb-[15px] flex gap-5 rounded-r-sm border-l-4 border-ouro bg-papel p-5 transition-all duration-300 ease-in-out hover:translate-x-2.5 hover:bg-[#f1f5f9] lg:mb-[30px]"
            >
              <div className="min-w-[50px] text-[2rem] text-ouro">
                <Icone icone={icone} />
              </div>
              <div>
                <h4 className="mb-2.5 text-[1.2rem]">{titulo}</h4>
                <p>{texto}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="relative">
          <img
            src={escritorio}
            alt="Escritório Moderno"
            loading="lazy"
            className="h-[500px] w-full rounded-sm object-cover shadow-leve"
          />
          <div className="absolute bottom-5 left-5 rounded-sm border-2 border-ouro bg-noite p-[25px] text-center text-white shadow-[0_10px_20px_rgb(0_0_0/0.2)] lg:-bottom-[30px] lg:-left-[30px]">
            <span className="mb-[5px] block font-titulo text-[2.5rem] leading-none font-bold text-ouro">15+</span>
            <span className="text-[0.9rem] tracking-[1px] uppercase">
              Anos de
              <br />
              Sucesso
            </span>
          </div>
        </div>
      </Contido>
    </section>
  );
}
