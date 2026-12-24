import type { Categoria } from '@/interface/Prefixo/IPrefixo'

type CategoriaComPai = Pick<Categoria, 'codigo' | 'categoriaPai'>

/** Código da categoria principal: o do pai, ou o próprio se ela não tiver pai. */
export function codigoPrincipal(categoria: CategoriaComPai): string {
  return categoria.categoriaPai || categoria.codigo
}

/** Ordena por nome, com as subcategorias logo depois da categoria-pai. */
export function ordenarPorHierarquia<T extends CategoriaComPai & { nome: string }>(
  categorias: T[],
): T[] {
  const porNome = [...categorias].sort((a, b) =>
    a.nome.localeCompare(b.nome, 'pt-BR'),
  )
  const codigos = new Set(categorias.map((c) => c.codigo))
  const temPaiNaLista = (c: T) =>
    Boolean(c.categoriaPai && codigos.has(c.categoriaPai))

  return porNome
    .filter((c) => !temPaiNaLista(c))
    .flatMap((principal) => [
      principal,
      ...porNome.filter(
        (c) => temPaiNaLista(c) && c.categoriaPai === principal.codigo,
      ),
    ])
}
