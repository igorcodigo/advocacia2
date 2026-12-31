import type { ReactNode } from 'react';
import { Contador } from '../componentes/Contador';
import { Contido } from '../componentes/Contido';

function Numero({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return (
    <div>
      <div className="mb-2.5 font-titulo text-[3rem] font-bold text-ouro">{children}</div>
      <p className="text-[0.9rem] font-medium tracking-[1px] text-[#94a3b8] uppercase">{rotulo}</p>
    </div>
  );
}

export function Numeros() {
  return (
    <section className="border-t-2 border-ouro bg-noite py-[60px]">
      <Contido className="grid grid-cols-2 gap-10 text-center md:grid-cols-1 lg:grid-cols-4 lg:gap-[30px]">
        <Numero rotulo="Anos de Experiência">
          <Contador ate={15} />+
        </Numero>
        <Numero rotulo="Casos Resolvidos">
          <Contador ate={2000} />+
        </Numero>
        <Numero rotulo="Clientes Satisfeitos">
          <Contador ate={98} />%
        </Numero>
        <Numero rotulo="Atendimento Dedicado">24/7</Numero>
      </Contido>
    </section>
  );
}
