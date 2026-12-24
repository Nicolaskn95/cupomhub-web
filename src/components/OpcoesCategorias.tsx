import type { Categoria } from '@/interface/Prefixo/IPrefixo'
import { ordenarPorHierarquia } from '@/lib/categorias'

interface OpcoesCategoriasProps {
  categorias: Array<
    Pick<Categoria, '_id' | 'codigo' | 'nome' | 'categoriaPai'>
  >
}

/** `<option>`s de um `<select>` de categorias, com as subcategorias recuadas. */
export function OpcoesCategorias({ categorias }: OpcoesCategoriasProps) {
  return (
    <>
      {ordenarPorHierarquia(categorias).map((cat) => (
        <option key={cat._id} value={cat._id}>
          {cat.categoriaPai ? `\u00A0\u00A0\u00A0\u00A0${cat.nome}` : cat.nome}
        </option>
      ))}
    </>
  )
}
