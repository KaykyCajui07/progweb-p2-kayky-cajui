// Regras do lado do front, as mesmas do clienteService.js do Projeto 1.
// Funções puras: não conhecem React, nem DOM, nem fetch.

export function formatarCpf(cpf) {
  return cpf.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4');
}

// Confere os campos do formulário e devolve TODOS os erros de uma vez,
// um texto por campo: { nome: '...', cpf: '...' }. Objeto vazio = tudo certo.
export function validarCliente({ nome, cpf, email }) {
  const erros = {};
  if (!(nome ?? '').trim()) erros.nome = 'Informe o nome.';
  const digitos = (cpf ?? '').replace(/\D/g, '');
  if (!digitos) erros.cpf = 'Informe o CPF.';
  else if (digitos.length !== 11) erros.cpf = 'O CPF precisa ter 11 dígitos.';
  const mail = (email ?? '').trim();
  if (mail && !/^\S+@\S+\.\S+$/.test(mail)) erros.email = 'Informe um e-mail válido, como nome@exemplo.com.';
  return erros;
}

// Limpa e valida o que veio do formulário. Se algo estiver errado, lança um Error.
export function prepararCliente(campos) {
  const erros = validarCliente(campos);
  const primeiro = Object.values(erros)[0];
  if (primeiro) throw new Error(primeiro);
  return {
    nome: campos.nome.trim(),
    cpf: campos.cpf.replace(/\D/g, ''), // fica só com os dígitos
    email: (campos.email ?? '').trim() || null,
  };
}
