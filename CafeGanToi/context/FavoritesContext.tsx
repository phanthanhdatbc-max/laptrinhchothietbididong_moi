
import {
  createContext,
  useContext,
  useState,
} from 'react';

import type { ReactNode } from 'react';

type FavoritesContextValue = {
  ids: string[];
  toggle: (id: string) => void;
  isFavorite: (id: string) => boolean;
};

const FavoritesContext =
  createContext<FavoritesContextValue | undefined>(
    undefined
  );

type FavoritesProviderProps = {
  children: ReactNode;
};

export function FavoritesProvider({
  children,
}: FavoritesProviderProps) {
  const [ids, setIds] = useState<string[]>([]);

  const toggle = (id: string) => {
    setIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const isFavorite = (id: string) => {
    return ids.includes(id);
  };

  return (
    <FavoritesContext.Provider
      value={{
        ids,
        toggle,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error(
      'useFavorites must be used within FavoritesProvider'
    );
  }

  return context;
}