'use client'

import { createContext, useContext, useState } from 'react';

const PokemonContext = createContext();
export function PokemonProvider({ children }) {
    const [savedPokemons, setSavedPokemons] = useState([]);
    const addPokemon = (pokemon, alias) => {
        const newEntry = {
            ...pokemon,
            alias: alias || pokemon.name,
            savedId: Date.now()
        };
        setSavedPokemons((prev) => [...prev, newEntry]);
    };
    const removePokemon = (savedId) => {
        setSavedPokemons((prev) => prev.filter((item) => item.savedId !== savedId));
    };
    return (
        <PokemonContext.Provider value={{ savedPokemons, addPokemon, removePokemon }}>
            {children}
        </PokemonContext.Provider>
    );
}

export const usePokemon = () => useContext(PokemonContext);