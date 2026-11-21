/** Mantém só letras e dígitos, em maiúsculas. Serve para CPF e CNPJ (inclusive o alfanumérico). */
export function normalizarCpfCnpj(value: string): string {
  return value.replace(/[^A-Za-z0-9]/g, '').toUpperCase()
}

const PESOS_DV1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
const PESOS_DV2 = [6, ...PESOS_DV1]

/**
 * Valida CNPJ numérico ou alfanumérico (IN RFB 2.229/2024): 12 caracteres [A-Z0-9]
 * seguidos de 2 dígitos verificadores. Cada caractere vale (código ASCII - 48).
 */
export function isValidCnpj(value: string): boolean {
  const cnpj = normalizarCpfCnpj(value)
  if (!/^[A-Z0-9]{12}\d{2}$/.test(cnpj) || /^(.)\1{13}$/.test(cnpj)) return false

  const valores = cnpj.split('').map((c) => c.charCodeAt(0) - 48)
  const digitoVerificador = (pesos: number[]) => {
    const soma = pesos.reduce((acc, peso, i) => acc + valores[i] * peso, 0)
    const resto = soma % 11
    return resto < 2 ? 0 : 11 - resto
  }

  return digitoVerificador(PESOS_DV1) === valores[12] && digitoVerificador(PESOS_DV2) === valores[13]
}
