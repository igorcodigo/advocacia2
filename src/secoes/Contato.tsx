import { faEnvelope, faLocationDot, faPhone, type IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { Contido } from '../componentes/Contido';
import { Formulario } from '../componentes/Formulario';
import { Icone } from '../componentes/Icone';

const CONTATOS: { icone: IconDefinition; rotulo: string; valor: string }[] = [
  { icone: faPhone, rotulo: 'Telefone / WhatsApp', valor: '(11) 99999-9999' },
  { icone: faEnvelope, rotulo: 'E-mail', valor: 'contato@silvaecosta.adv.br' },
  { icone: faLocationDot, rotulo: 'Nosso Endereço', valor: 'Av. Paulista, 1000 - SP' },
];

export function Contato() {
  return (
    <section id="contato" className="border-b-4 border-ouro bg-noite-clara py-[60px] text-white md:py-[100px]">
      <Contido className="grid gap-10 lg:grid-cols-2 lg:gap-[60px]">
        <div>
          <h2 className="mb-5 text-[2rem] text-white md:text-[2.8rem]">Seus direitos não podem esperar.</h2>
          <p className="text-[1.1rem] text-nevoa">
            Agende uma avaliação do seu caso com nossa equipe especializada. Estamos prontos para lutar por você e pela
            sua empresa.
          </p>

          <div className="mt-6 flex flex-col gap-5">
            {CONTATOS.map(({ icone, rotulo, valor }) => (
              <div key={rotulo} className="flex items-center gap-5 rounded-sm border border-white/10 bg-white/5 p-5">
                <span className="flex size-[60px] items-center justify-center rounded-full bg-ouro/10 text-[2rem] text-ouro">
                  <Icone icone={icone} />
                </span>
                <div>
                  <div className="mb-[5px] font-bold">{rotulo}</div>
                  <div className="text-[0.95rem] font-medium text-ouro">{valor}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-white p-10 text-texto shadow-[0_20px_40px_rgb(0_0_0/0.3)]">
          <Formulario />
        </div>
      </Contido>
    </section>
  );
}
