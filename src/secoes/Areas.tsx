import {
  faBriefcase,
  faGavel,
  faHandcuffs,
  faHouseChimneyWindow,
  faPeopleRoof,
  faUserShield,
  type IconDefinition,
} from '@fortawesome/free-solid-svg-icons';
import { Contido } from '../componentes/Contido';
import { Icone } from '../componentes/Icone';
import { TituloDeSecao } from '../componentes/TituloDeSecao';

const AREAS: { icone: IconDefinition; nome: string; descricao: string }[] = [
  {
    icone: faBriefcase,
    nome: 'Direito Empresarial',
    descricao:
      'Consultoria e assessoria jurídica para empresas. Elaboração de contratos, fusões, aquisições e estruturação societária.',
  },
  {
    icone: faPeopleRoof,
    nome: 'Direito de Família',
    descricao:
      'Atendimento humanizado em divórcios, pensão alimentícia, guarda, inventários e planejamento sucessório.',
  },
  {
    icone: faGavel,
    nome: 'Direito Civil',
    descricao:
      'Resolução de litígios, indenizações, responsabilidade civil e ações de cobrança com foco em resultados rápidos.',
  },
  {
    icone: faUserShield,
    nome: 'Direito Trabalhista',
    descricao:
      'Defesa dos direitos de empregados e empregadores, com forte atuação estratégica tanto preventiva quanto contenciosa.',
  },
  {
    icone: faHouseChimneyWindow,
    nome: 'Direito Imobiliário',
    descricao:
      'Assessoria completa em transações imobiliárias, regularização de imóveis, usucapião, leilões e contratos de locação.',
  },
  {
    icone: faHandcuffs,
    nome: 'Direito Penal',
    descricao:
      'Atuação diligente e contundente na defesa dos seus direitos processuais e garantias fundamentais com o máximo sigilo.',
  },
];

export function Areas() {
  return (
    <section id="areas" className="py-[60px] md:py-[100px]">
      <Contido>
        <TituloDeSecao centralizado>Nossas Áreas de Atuação</TituloDeSecao>
        <p className="mx-auto mb-12 max-w-[600px] text-center text-[1.1rem] text-suave">
          Especialização máxima para atender às suas necessidades com profunda precisão técnica e atenção aos detalhes.
        </p>

        <div className="grid gap-[30px] md:grid-cols-2 lg:grid-cols-3">
          {AREAS.map(({ icone, nome, descricao }) => (
            <article
              key={nome}
              className="rounded-sm border-b-4 border-transparent bg-white px-[30px] py-10 shadow-leve transition-all duration-300 ease-in-out hover:-translate-y-2.5 hover:border-ouro hover:shadow-[0_15px_40px_rgb(0_0_0/0.1)]"
            >
              <div className="mb-5 text-[2.5rem] text-ouro">
                <Icone icone={icone} />
              </div>
              <h3 className="mb-[15px] text-[1.4rem]">{nome}</h3>
              <p className="text-[0.95rem] text-suave">{descricao}</p>
            </article>
          ))}
        </div>
      </Contido>
    </section>
  );
}
