import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { botao } from '../componentes/botao';
import { Contido } from '../componentes/Contido';
import { Icone } from '../componentes/Icone';
import { TituloDeSecao } from '../componentes/TituloDeSecao';
import advogado from '../imagens/advogado.avif';

const COMPROMISSOS = ['Profissionais Altamente Qualificados', 'Abordagem Personalizada', 'Ética e Sigilo Absoluto'];

export function Sobre() {
  return (
    <section id="sobre" className="bg-white py-[60px] md:py-[100px]">
      <Contido className="grid items-center gap-10 lg:grid-cols-2 lg:gap-[60px]">
        <div className="relative">
          <div className="absolute -top-5 -left-5 size-full border-3 border-ouro" />
          <img
            src={advogado}
            alt="Retrato do Advogado Principal"
            loading="lazy"
            className="relative h-[400px] w-full object-cover shadow-leve lg:h-[500px]"
          />
        </div>

        <div>
          <TituloDeSecao>Sobre o Escritório</TituloDeSecao>
          <h3 className="mb-[25px] font-texto text-2xl leading-[1.6] font-normal text-suave">
            Tradição aliada à inovação na busca por justiça.
          </h3>
          <p className="mb-5">
            Na <strong className="font-bold">Silva &amp; Costa Advocacia</strong>, acreditamos que cada cliente é único e
            merece uma abordagem estratégica exclusiva. Fundado há mais de 15 anos, nosso escritório se consolidou como
            referência na resolução de conflitos complexos.
          </p>
          <p className="mb-5">
            Atuamos com ética rigorosa, transparência e profissionalismo, sempre buscando soluções ágeis para proteger
            seus interesses e assegurar seus direitos em qualquer cenário.
          </p>

          <ul className="my-[30px]">
            {COMPROMISSOS.map((item) => (
              <li key={item} className="mb-[15px] flex items-center gap-[15px] font-medium">
                <span className="flex size-[30px] items-center justify-center rounded-full bg-ouro/10 text-[0.8rem] text-ouro">
                  <Icone icone={faCheck} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <a href="#contato" className={`${botao('escuro')} mt-4`}>
            Conheça nossa equipe
          </a>
        </div>
      </Contido>
    </section>
  );
}
