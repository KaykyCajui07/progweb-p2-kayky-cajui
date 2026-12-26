import { useState } from 'react';
import { validarCliente } from '../services/clienteRegras.js';
import Campo from './Campo.jsx';

// Ordem dos campos na tela: é nela que o foco vai para o primeiro campo com erro.
const ORDEM = ['nome', 'cpf', 'email'];

// Formulário controlado: o que está em cada campo mora no estado (um useState por campo).
// O formulário não sabe o que é "cadastrar": ele entrega os campos ao pai (onCadastrar).
export default function FormCliente({ onCadastrar }) {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  // Os erros também são estado: um texto por campo, ex.: { nome: 'Informe o nome.' }.
  const [erros, setErros] = useState({});

  // Ao digitar em um campo, o erro dele some: a pessoa já está corrigindo.
  function limparErro(campo) {
    setErros((atuais) => ({ ...atuais, [campo]: undefined }));
  }

  function handleSubmit(evento) {
    evento.preventDefault(); // sem isto, o navegador recarrega a página
    const campos = { nome, cpf, email };

    // 1) Valida tudo e mostra TODOS os erros de uma vez, cada um junto do seu campo.
    const novosErros = validarCliente(campos);
    setErros(novosErros);
    const primeiroComErro = ORDEM.find((campo) => novosErros[campo]);
    if (primeiroComErro) {
      // Leva o foco ao primeiro campo errado: o teclado e o leitor de tela vão direto a ele.
      evento.currentTarget.elements[primeiroComErro].focus();
      return;
    }

    // 2) Campos válidos: o pai decide (por exemplo, recusa um CPF repetido).
    const deuCerto = onCadastrar(campos);
    if (deuCerto) {
      // Limpar o formulário é limpar o estado.
      setNome('');
      setCpf('');
      setEmail('');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <p className="text-muted small">
        Campos com <span className="text-danger">*</span> são obrigatórios.
      </p>
      <Campo
        id="cli-nome"
        nome="nome"
        rotulo="Nome"
        obrigatorio
        valor={nome}
        onMudar={(v) => { setNome(v); limparErro('nome'); }}
        erro={erros.nome}
        autoComplete="name"
      />
      <Campo
        id="cli-cpf"
        nome="cpf"
        rotulo="CPF"
        obrigatorio
        inputMode="numeric"
        valor={cpf}
        onMudar={(v) => { setCpf(v); limparErro('cpf'); }}
        erro={erros.cpf}
        dica="11 dígitos, com ou sem pontos. Exemplo: 000.000.000-00"
        autoComplete="off"
      />
      <Campo
        id="cli-email"
        nome="email"
        rotulo="E-mail"
        tipo="email"
        valor={email}
        onMudar={(v) => { setEmail(v); limparErro('email'); }}
        erro={erros.email}
        autoComplete="email"
      />
      <button type="submit" className="btn btn-primary">Cadastrar cliente</button>
    </form>
  );
}
