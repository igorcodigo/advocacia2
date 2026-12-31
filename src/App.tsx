import { WhatsAppFlutuante } from './componentes/WhatsAppFlutuante';
import { Abertura } from './secoes/Abertura';
import { Areas } from './secoes/Areas';
import { Cabecalho } from './secoes/Cabecalho';
import { Contato } from './secoes/Contato';
import { Diferenciais } from './secoes/Diferenciais';
import { Numeros } from './secoes/Numeros';
import { Rodape } from './secoes/Rodape';
import { Sobre } from './secoes/Sobre';

export function App() {
  return (
    <>
      <Cabecalho />
      <main>
        <Abertura />
        <Numeros />
        <Sobre />
        <Areas />
        <Diferenciais />
        <Contato />
      </main>
      <Rodape />
      <WhatsAppFlutuante />
    </>
  );
}
