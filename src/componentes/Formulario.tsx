import { faLock, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import type { FormEvent } from 'react';
import { botao } from './botao';
import { Icone } from './Icone';

const CAMPOS = [
  { tipo: 'text', nome: 'nome', rotulo: 'Seu Nome Completo', completar: 'name' },
  { tipo: 'tel', nome: 'telefone', rotulo: 'Seu Telefone (WhatsApp)', completar: 'tel' },
  { tipo: 'email', nome: 'email', rotulo: 'Seu E-mail', completar: 'email' },
];

const AREAS = [
  'Direito Empresarial',
  'Direito de Família e Sucessões',
  'Direito Civil',
  'Direito Trabalhista',
  'Ainda não sei / Outros',
];

const CAMPO =
  'block w-full rounded-sm border border-nevoa bg-papel p-[15px] leading-[normal] transition-all duration-300 ease-in-out focus:border-ouro focus:shadow-[0_0_0_3px_rgb(212_175_55/0.2)] focus:outline-none';

export function Formulario() {
  // Site de demonstração: o envio é simulado.
  function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    alert('Mensagem enviada com sucesso! Logo entraremos em contato.');
  }

  return (
    <form onSubmit={enviar}>
      <h3 className="mb-[25px] text-center text-[1.8rem]">Solicitar Consulta</h3>

      <div className="mb-[27px] space-y-5">
        {CAMPOS.map(({ tipo, nome, rotulo, completar }) => (
          <input
            key={nome}
            type={tipo}
            name={nome}
            placeholder={rotulo}
            aria-label={rotulo}
            autoComplete={completar}
            required
            className={CAMPO}
          />
        ))}
        <select name="area" aria-label="Área de Interesse" required defaultValue="" className={CAMPO}>
          <option value="" disabled>
            Área de Interesse
          </option>
          {AREAS.map((area) => (
            <option key={area}>{area}</option>
          ))}
        </select>
        <textarea
          name="resumo"
          rows={4}
          placeholder="Resumo do seu caso (Opcional)"
          aria-label="Resumo do seu caso (opcional)"
          className={CAMPO}
        />
      </div>

      <button type="submit" className={`${botao('ouro')} w-full text-[13.3333px] leading-[normal]`}>
        Enviar Solicitação Confidencial <Icone icone={faPaperPlane} />
      </button>
      <p className="mt-[15px] text-center text-[0.85rem] text-suave">
        <Icone icone={faLock} className="text-[#10b981]" /> Seus dados estão seguros e protegidos pelo sigilo profissional.
      </p>
    </form>
  );
}
