import React, { createContext, useContext, useState } from "react";

const FavoritesContext = createContext(null);

/** Guarda los ids de las recetas favoritas y los comparte con toda la app. */
export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  const isFavorite = (id) => favorites.includes(id);

  const toggleFavorite = (id) =>
    setFavorites((current) =>
      current.includes(id) ? current.filter((f) => f !== id) : [...current, id]
    );

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
