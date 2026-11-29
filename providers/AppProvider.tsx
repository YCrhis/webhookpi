'use client'

import { createAppStore, ItemStore } from "@/stores/appStore"
import { createContext, useContext, useRef } from "react"
import { useStore } from "zustand"

type AppStoreApi = ReturnType<typeof createAppStore>

const AppStoreContext = createContext<AppStoreApi | null>(null)

export function AppProvider({
  children
}: {
  children: React.ReactNode
}) {
  const storeRef = useRef<AppStoreApi | null>(null)

  if (!storeRef.current) {
    storeRef.current = createAppStore()
  }

  return (
    <AppStoreContext.Provider value={storeRef.current}>
      {children}
    </AppStoreContext.Provider>
  )
}

export function useAppStore<T>(
  selector: (state: ItemStore) => T
): T {
  const store = useContext(AppStoreContext)

  if (!store) {
    throw new Error('useAppStore must be used within AppProvider')
  }

  return useStore(store, selector)
}
