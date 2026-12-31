import { faScaleBalanced } from '@fortawesome/free-solid-svg-icons';
import { Icone } from './Icone';

export function Logo({ comLegenda = false }: { comLegenda?: boolean }) {
  return (
    <a href="#home" className="flex items-center gap-[15px] text-white">
      <span className="text-[2rem] text-ouro">
        <Icone icone={faScaleBalanced} />
      </span>
      <span className="font-titulo text-[1.4rem] leading-[1.1] font-bold">
        Silva &amp; Costa
        {comLegenda && (
          <>
            {' '}
            <br />
            <small className="text-[0.8rem] font-normal tracking-[2px] text-ouro-escuro uppercase">Advocacia</small>
          </>
        )}
      </span>
    </a>
  );
}
