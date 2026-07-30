'use client'

import { usePokemon } from "@/app/context/pokemonContext";
import Link from "next/link";

export default function SavedPage() {
    const { savedPokemons, removePokemon } = usePokemon();

    return (
        <div className="bg-[url('/bg.png')] min-h-screen p-6 text-white">
            <div className="flex justify-between items-center max-w-4xl mx-auto mb-8">
                <h1 className="text-3xl font-bold font-mono text-black">
                    Saved Pokémon ({savedPokemons.length})
                </h1>
                <Link href="/" className="bg-slate-800 px-4 py-2 rounded hover:bg-slate-700">
                    Kembali
                </Link>
            </div>

            {savedPokemons.length === 0 ? (
                <p className="text-center text-slate-400 mt-10">
                    Belum ada Pokémon yang ditangkap.
                </p>
            ) : (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mx-5">
                    {savedPokemons.map((item) => (
                        <div key={item.id}>
                            <div
                                className="flex justify-center w-auto lg:w-fit lg:mx-auto"
                            >
                                <div className="backdrop-blur-lg border-2  rounded-md">
                                    <div className="w-full">
                                        <div className="flex flex-col items-center rounded-sm">
                                            <div className=" ring-2 rounded-md m-5">
                                                <img
                                                    alt="duck"
                                                    src={item.image}
                                                >
                                                </img>
                                            </div>
                                        </div>
                                        <div className="text-amber-100 font-bold flex flex-col gap-3 m-2">
                                            <div
                                                className="font-extrabold items-center bg-[#D23B7B] rounded-sm p-3 flex justify-center"
                                            >
                                                {item.alias}
                                            </div>

                                            <div className="font-extrabold flex items-center gap-2">
                                                <div className="bg-[#D23B7B] rounded-sm p-3 flex gap-2">type:</div>
                                                <div className="bg-[#831C91] p-2 rounded-sm">{item.type1}</div>
                                                {item.type2 ? <div className="bg-[#831C91] p-2 rounded-sm">{item.type2}</div> : <p></p>}
                                                <div className="text-xs">Height : {item.height}</div>
                                                <div className="text-xs">Weight : {item.weight}</div>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => removePokemon(item.savedId)}
                                            className="mt-2 w-full bg-red-600/80 hover:bg-red-600 text-white text-sm font-bold py-1.5 rounded transition"
                                        >
                                            Hapus Pokémon
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}