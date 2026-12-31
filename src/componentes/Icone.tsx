import type { IconDefinition } from '@fortawesome/free-solid-svg-icons';

/** Desenha um ícone do Font Awesome em SVG, no tamanho e na cor do texto em volta. */
export function Icone({ icone, className = '' }: { icone: IconDefinition; className?: string }) {
  const [largura, altura, , , desenho] = icone.icon;
  return (
    <svg
      viewBox={`0 0 ${largura} ${altura}`}
      style={{ width: `${largura / altura}em` }}
      className={`inline-block h-[1em] overflow-visible fill-current align-[-0.125em] ${className}`}
      aria-hidden="true"
    >
      <path d={String(desenho)} />
    </svg>
  );
}
