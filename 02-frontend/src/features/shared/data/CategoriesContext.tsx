import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { getCategories } from "../../02-categories/api/read"
import { getSubcategories } from "../../01-subcategories/api/read"
import { getAccounts } from "../../03-account/api/read"
import type { Category } from "../../../models/Category"
import type { Subcategory } from "../../../models/Subcategory"
import type { Account } from "../../../models/Account"

type Catalog = {
  categories: Category[]
  subcategories: Subcategory[]
  accounts: Account[]
  loading: boolean
  error: string | null
  categoryName: (id: number) => string | undefined
  subcategoryName: (id: number) => string | undefined
  accountName: (id: number) => string | undefined
}

const CatalogContext = createContext<Catalog | null>(null)

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState<Category[]>([])
  const [subcategories, setSubcategories] = useState<Subcategory[]>([])
  const [accounts, setAccounts] = useState<Account[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      try {
        const [cats, subs, accs] = await Promise.all([
          getCategories(),
          getSubcategories(),
          getAccounts(),
        ])
        setCategories(cats)
        setSubcategories(subs)
        setAccounts(accs)
      } catch (e) {
        setError(e instanceof Error ? e.message : "Unknown error")
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  const categoryName = (id: number) => categories.find((c) => c.id === id)?.name
  const subcategoryName = (id: number) => subcategories.find((s) => s.id === id)?.name
  const accountName = (id: number) => accounts.find((a) => a.id === id)?.name

  const value: Catalog = {
    categories,
    subcategories,
    accounts,
    loading,
    error,
    categoryName,
    subcategoryName,
    accountName,
  }

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
}

export function useCatalog(): Catalog {
  const ctx = useContext(CatalogContext)
  if (!ctx) {
    throw new Error("useCatalog must be used inside <CatalogProvider>")
  }
  return ctx
}
