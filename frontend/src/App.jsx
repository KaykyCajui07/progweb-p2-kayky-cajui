import { useState } from 'react';
import Aviso from './components/Aviso.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import FormCliente from './components/FormCliente.jsx';
import ListaClientes from './components/ListaClientes.jsx';
import { clientesIniciais } from './data/clientes.js';
import { prepararCliente } from './services/clienteRegras.js';

export default function App() {
  // Estado: a memória do componente. Mudou o estado, o React desenha de novo.
  // Mora aqui porque o formulário e a lista precisam dele: é o pai comum dos dois.
  const [clientes, setClientes] = useState(clientesIniciais);
  // null ou { tipo, texto, onde }. "onde" diz em que cartão o aviso aparece:
  // junto do formulário ou junto da lista, perto de onde a ação foi feita.
  const [aviso, setAviso] = useState(null);

  // Devolve true se cadastrou e false se não, para o formulário saber se pode limpar.
  function cadastrar(campos) {
    try {
      const dados = prepararCliente(campos);
      if (clientes.some((c) => c.cpf === dados.cpf)) {
        throw new Error('Já existe um cliente com este CPF.');
      }
      const id = Math.max(0, ...clientes.map((c) => c.id)) + 1;
      // Nunca altere o array que está no estado: crie um novo, com o cliente no fim.
      setClientes([...clientes, { id, ...dados }]);
      setAviso({ tipo: 'sucesso', texto: `cliente ${dados.nome} cadastrado.`, onde: 'form' });
      return true;
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message, onde: 'form' });
      return false;
    }
  }

  function remover(cliente) {
    // A confirmação diz QUEM será removido, não um número.
    if (!confirm(`Remover o cliente ${cliente.nome}?`)) return;
    // De novo um array novo, agora sem o cliente.
    setClientes(clientes.filter((c) => c.id !== cliente.id));
    setAviso({ tipo: 'sucesso', texto: `cliente ${cliente.nome} removido.`, onde: 'lista' });
  }

  return (
    <>
      <Cabecalho
        titulo="Locadora de Veículos · Clientes"
        subtitulo="Cadastre e acompanhe os clientes da locadora"
      />
      <main className="container pb-4">
        <div className="row g-4">
          <section className="col-lg-4" aria-labelledby="titulo-form">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-form" className="h5 mb-0">Novo cliente</h2>
              </div>
              <div className="card-body">
                {/* O aviso do cadastro aparece aqui, ao lado do botão que a pessoa apertou. */}
                <Aviso aviso={aviso?.onde === 'form' ? aviso : null} />
                <FormCliente onCadastrar={cadastrar} />
              </div>
            </div>
          </section>
          <section className="col-lg-8" aria-labelledby="titulo-lista">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-lista" className="h5 mb-0">
                  Clientes ({clientes.length})
                </h2>
              </div>
              <div className="card-body">
                <Aviso aviso={aviso?.onde === 'lista' ? aviso : null} />
                <ListaClientes clientes={clientes} onRemover={remover} />
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
