interface Props {
  children: string;
  centralizado?: boolean;
}

export function TituloDeSecao({ children, centralizado = false }: Props) {
  return (
    <h2
      className={`relative mb-4 pb-[15px] text-[2.5rem] after:absolute after:bottom-0 after:h-[3px] after:w-[60px] after:bg-ouro ${centralizado ? 'text-center after:left-1/2 after:-translate-x-1/2' : 'after:left-0'}`}
    >
      {children}
    </h2>
  );
}
