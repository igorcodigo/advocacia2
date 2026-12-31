import { botao } from '../componentes/botao';
import { Contido } from '../componentes/Contido';
import escritorio from '../imagens/escritorio.avif';

export function Abertura() {
  return (
    <section
      id="home"
      style={{ backgroundImage: `url(${escritorio})` }}
      className="relative flex h-screen min-h-[600px] items-center bg-cover bg-fixed bg-center before:absolute before:inset-0 before:bg-[linear-gradient(135deg,rgb(11_17_32/0.9)_0%,rgb(11_17_32/0.7)_100%)]"
    >
      <Contido className="relative z-10 max-w-[800px]! animate-surgir pt-20 text-white">
        <span className="mb-5 inline-block rounded-full border border-ouro bg-ouro/20 px-[15px] py-1.5 text-[0.85rem] font-semibold tracking-[1px] text-ouro uppercase">
          Excelência Jurídica
        </span>
        <h1 className="mb-5 text-[2.2rem] leading-[1.2] text-white md:text-[3rem] lg:text-[4rem]">
          Defendendo seus Direitos com Estratégia e Transparência.
        </h1>
        <p className="mb-10 max-w-[650px] text-[1.2rem] font-light text-nevoa">
          Nosso escritório possui um histórico de sucesso em casos complexos. Atendimento personalizado focado em
          resultados rápidos e seguros para você ou sua empresa.
        </p>
        <div className="flex flex-col gap-5 md:flex-row">
          <a href="#contato" className={botao('ouro', 'grande')}>
            Agende sua Consulta
          </a>
          <a href="#areas" className={botao('contorno', 'grande')}>
            Nossas Áreas
          </a>
        </div>
      </Contido>
    </section>
  );
}
