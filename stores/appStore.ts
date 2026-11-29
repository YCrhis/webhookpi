import { createStore } from "zustand/vanilla";
import { persist, createJSONStorage } from "zustand/middleware";
import { GenericItem } from "@/types/Generic";

export type ItemActions = {
  saveInformation: (item: GenericItem) => void;
  deleteInformation: (name: string) => void;
};

export type ItemStore = GenericItem & ItemActions;

export const defaultInitState: GenericItem = {
  item: {},
};

export const createAppStore = (
  initState: GenericItem = defaultInitState,
) => {
  return createStore<ItemStore>()(
    persist(
      (set) => ({
        ...initState,

        saveInformation: (item) =>
          set((state) => ({
            ...state,
            ...item,
            item: {
              ...state.item,
              ...item.item,
            },
          })),

        deleteInformation: (name) =>
          set((state) => {
            const { [name]: _, ...remainingItems } = state.item;

            return {
              item: remainingItems,
            };
          }),
      }),
      {
        name: "item-storage",
        storage: createJSONStorage(() => localStorage),
      },
    ),
  );
};