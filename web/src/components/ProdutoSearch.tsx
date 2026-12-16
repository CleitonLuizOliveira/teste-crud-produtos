interface Props {
  value: string
  onChange: (value: string) => void
}

export default function ProdutoSearch({ value, onChange }: Props) {
  return (
    <input
      type="search"
      aria-label="Buscar produtos por nome"
      placeholder="Buscar por nome..."
      value={value}
      onChange={event => onChange(event.target.value)}
    />
  )
}