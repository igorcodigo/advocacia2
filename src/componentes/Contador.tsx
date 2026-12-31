import { useEffect, useRef, useState } from 'react';

const DURACAO = 2000;

/** Conta de zero até o valor quando entra na tela, uma vez só. */
export function Contador({ ate }: { ate: number }) {
  const elemento = useRef<HTMLSpanElement>(null);
  const [valor, setValor] = useState(0);

  useEffect(() => {
    let quadro = 0;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada?.isIntersecting) return;
        observador.disconnect();
        const inicio = performance.now();
        const avancar = (agora: number) => {
          const progresso = Math.min((agora - inicio) / DURACAO, 1);
          setValor(Math.ceil(ate * progresso));
          if (progresso < 1) quadro = requestAnimationFrame(avancar);
        };
        quadro = requestAnimationFrame(avancar);
      },
      { threshold: 0.5 },
    );
    observador.observe(elemento.current!);
    return () => {
      observador.disconnect();
      cancelAnimationFrame(quadro);
    };
  }, [ate]);

  return <span ref={elemento}>{valor}</span>;
}
