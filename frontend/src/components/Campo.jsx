// Um campo do formulário: rótulo, input, dica e mensagem de erro, tudo ligado.
// É o conserto do problema 2 do REL_HEURISTICA.md: o erro aparece LOGO ABAIXO do campo
// e o leitor de tela o lê junto com o campo (aria-describedby).
export default function Campo({
  id,
  nome,
  rotulo,
  valor,
  onMudar,
  erro,
  dica,
  obrigatorio = false,
  tipo = 'text',
  ...resto // inputMode, placeholder, step, autoComplete…
}) {
  const idDica = `${id}-dica`;
  const idErro = `${id}-erro`;
  const descritoPor = [dica && idDica, erro && idErro].filter(Boolean).join(' ');

  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label">
        {rotulo}
        {obrigatorio ? (
          <span aria-hidden="true" className="text-danger"> *</span>
        ) : (
          <span className="text-muted"> (opcional)</span>
        )}
      </label>
      <input
        id={id}
        name={nome}
        type={tipo}
        className={`form-control${erro ? ' is-invalid' : ''}`}
        value={valor}
        onChange={(evento) => onMudar(evento.target.value)}
        required={obrigatorio}
        aria-invalid={erro ? 'true' : undefined}
        aria-describedby={descritoPor || undefined}
        {...resto}
      />
      {dica && (
        <div id={idDica} className="form-text">
          {dica}
        </div>
      )}
      {erro && (
        <div id={idErro} className="invalid-feedback">
          {erro}
        </div>
      )}
    </div>
  );
}
