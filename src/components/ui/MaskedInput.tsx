import { IMaskInput } from 'react-imask'

/** Uma das opções de máscara dinâmica; o imask escolhe a que aceita a entrada digitada. */
export interface MaskOption {
  mask: string
  definitions?: Record<string, RegExp>
}

interface MaskedInputProps {
  mask: string | MaskOption[]
  /** Transforma cada caractere antes de aplicar a máscara (ex.: maiúsculas). */
  prepareChar?: (value: string) => string
  value: string
  onChange: (unmaskedValue: string) => void
  onBlur?: () => void
  placeholder?: string
  invalid?: boolean
  disabled?: boolean
  name?: string
  id?: string
}

/** Input com máscara (CPF, celular) que expõe o valor sem formatação via onChange, para uso com react-hook-form Controller. */
export function MaskedInput({
  mask,
  prepareChar,
  value,
  onChange,
  onBlur,
  placeholder,
  invalid = false,
  disabled = false,
  name,
  id,
}: MaskedInputProps) {
  return (
    <IMaskInput
      // Os tipos do react-imask não aceitam a união string | array; em runtime ambos são suportados (máscara dinâmica).
      mask={mask as string}
      prepareChar={prepareChar}
      unmask
      value={value}
      onAccept={(unmaskedValue: string) => onChange(unmaskedValue)}
      onBlur={onBlur}
      placeholder={placeholder}
      disabled={disabled}
      name={name}
      id={id}
      className={[
        'h-[46px] rounded-control border px-3 text-[15px] text-ink-900 outline-none transition-colors',
        'placeholder:text-ink-400',
        disabled
          ? 'bg-surface-muted border-line-card text-ink-350 cursor-not-allowed'
          : invalid
            ? 'bg-danger-bg border-danger'
            : 'bg-white border-line-input focus:border-brand focus:ring-3 focus:ring-brand/10',
      ].join(' ')}
    />
  )
}
