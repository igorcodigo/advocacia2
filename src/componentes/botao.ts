const BASE =
  'inline-block cursor-pointer rounded-sm border-2 text-center font-semibold transition-all duration-300 ease-in-out';

const TAMANHOS = {
  normal: 'px-7 py-3',
  grande: 'px-[35px] py-[15px] text-[1.1rem]',
};

const VARIANTES = {
  ouro: 'border-transparent bg-ouro text-noite hover:-translate-y-0.5 hover:bg-ouro-escuro hover:shadow-[0_5px_15px_rgb(212_175_55/0.4)]',
  contorno: 'border-white text-white hover:bg-white hover:text-noite',
  escuro: 'border-noite bg-noite text-white hover:bg-noite-clara',
};

/** Classes de um botão, para usar tanto em `<a>` quanto em `<button>`. */
export function botao(variante: keyof typeof VARIANTES, tamanho: keyof typeof TAMANHOS = 'normal'): string {
  return `${BASE} ${TAMANHOS[tamanho]} ${VARIANTES[variante]}`;
}
