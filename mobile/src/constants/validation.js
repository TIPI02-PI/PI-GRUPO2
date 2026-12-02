export const minimumPassword = 8;
export const states =
  "AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(
    " ",
  );

export function validateEmail(value = "") {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
    ? ""
    : "Informe um e-mail válido, como nome@exemplo.com.";
}
export function validatePassword(value = "") {
  return value.trim().length >= minimumPassword
    ? ""
    : "Use pelo menos 8 caracteres na senha.";
}
export function checkStep(step, data) {
  const errors = {};
  if (step === 1) {
    if (!data.nome?.trim()) errors.nome = "Informe seu nome completo.";
    const emailError = validateEmail(data.email);
    if (emailError) errors.email = emailError;
    if (!data.cpf && !data.cnpj) errors.cpf = "Preencha o CPF ou o CNPJ.";
    if (data.cpf && !/^\d{11}$/.test(data.cpf.replace(/[.\s-]/g, "")))
      errors.cpf = "O CPF deve ter 11 dígitos.";
    if (
      data.cnpj &&
      !/^[0-9A-Z]{12}\d{2}$/i.test(data.cnpj.replace(/[./\s-]/g, ""))
    )
      errors.cnpj = "Informe os 14 caracteres do CNPJ.";
  } else if (step === 2) {
    if (!/^\d{5}-?\d{3}$/.test(data.cep || ""))
      errors.cep = "Informe os 8 dígitos do CEP.";
    for (const [key, message] of Object.entries({
      rua: "Informe a rua ou avenida.",
      numero: "Informe o número ou S/N.",
      bairro: "Informe seu bairro.",
      cidade: "Informe sua cidade.",
    })) {
      if (!data[key]?.trim()) errors[key] = message;
    }
    if (!states.includes(data.estado?.trim().toUpperCase()))
      errors.estado = "Informe uma UF válida.";
  } else {
    const error = validatePassword(data.senha);
    if (error) errors.senha = error;
    if (!data.confirmacao || data.senha !== data.confirmacao)
      errors.confirmacao = "Repita a mesma senha.";
  }
  return errors;
}
