'use client'
import Image from "next/image";
import { useEffect } from "react";
import { useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { usePokemon } from "@/app/context/pokemonContext";


export default function Home() {
  const [dataApi, setdataApi] = useState([]);
  const [loading, setLoading] = useState();
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const { addPokemon } = usePokemon();

  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [aliasInput, setAliasInput] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (pokemon) => {
    setSelectedPokemon(pokemon);
    setAliasInput("");
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (selectedPokemon) {
      addPokemon(selectedPokemon, aliasInput);
      setIsModalOpen(false);
      setSelectedPokemon(null);
      alert(`${selectedPokemon.name} berhasil disimpan dengan alias "${aliasInput}"!`);
    }
  };
  useEffect(() => {
    setLoading(true);
    async function fetchPoke() {
      const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=300')
      const data = await response.json();

      const pokemonPromises = data.results.map(async (item) => {
        const fetchUrl = await fetch(item.url);
        const detail = await fetchUrl.json();
        console.log(detail)

        return {
          id: detail.id,
          name: detail.name,
          image: detail.sprites.other['official-artwork'].front_default || detail.sprites.front_default,
          type1: detail.types[0].type.name,
          type2: detail.types[1]?.type.name,
          weight: detail.weight,
          height: detail.height

        }
      })
      const detailedPokemons = await Promise.all(pokemonPromises);
      setdataApi(detailedPokemons);
      setLoading(false);
    }

    fetchPoke();

  }, [])
  const pokemonTypes = [
    "all", "grass", "poison", "fire", "flying", "water",
    "bug", "normal", "electric", "ground", "fairy", "fighting",
    "psychic", "rock", "steel", "ice", "ghost", "dragon"
  ];
  const filteredPokemons = dataApi.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesType =
      selectedType === "all" ||
      item.type1 === selectedType ||
      item.type2 === selectedType;
    return matchesSearch && matchesType;
  });

  const putarBebek = (e) => {
    const target = e.currentTarget;


    if (target.dataset.cooldown === "true") return;

    target.dataset.cooldown = "true";


    gsap.fromTo(
      target,
      { rotationY: 0 },
      { rotationY: 360, duration: 1, ease: "back.out(1.7)" }
    );

    setTimeout(() => {
      target.dataset.cooldown = "false";
    }, 2000);
  };

  // console.log(dataApi)

if (loading) {
  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex flex-col items-center justify-center text-white font-mono">
        Loading...
    </div>
  );
}
  return (
    <div className="bg-[url('/bg.png')] bg-no-repeat bg-fixed min-h-screen">
      <div className="flex justify-center m-5 text-3xl font-bold font-mono">Pokémon</div>
      <div className="flex justify-center items-center gap-2 m-5">
        <div className="">
          <input
            type="text"
            placeholder="Cari Pokémon..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-black/60 border border-white/20 text-white placeholder-slate-400"
          />
        </div>
        <div>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-black/60 border border-white/20 text-white capitalize focus:outline-none focus:border-amber-400 transition cursor-pointer"
          >
            {pokemonTypes.map((type) => (
              <option key={type} value={type} className="bg-slate-900 text-white capitalize">
                {type === "all" ? "Semua Tipe" : type}
              </option>
            ))}
          </select>
        </div>
      </div>
      <Link
        href="/saved"
        className=" m-5 p-3 w-fit mx-auto flex justify-center bg-[#D23B7B] text-white font-bold  rounded-lg hover:bg-amber-300 transition "
      >
        <span> Lihat Pokémon Tersimpan</span>
      </Link>


      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 mx-5">

        {filteredPokemons.map((item) => {
          return (
            <div key={item.id}>
              <div
                className="flex justify-center w-auto lg:w-fit lg:mx-auto"
                onMouseEnter={putarBebek}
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
                        {item.name}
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
                      onClick={() => handleOpenModal(item)}
                      className="mt-3 w-full bg-black/40 text-white font-bold py-1.5 rounded hover:bg-amber-300 transition"
                    >
                      Catch
                    </button>
                  </div>
                </div>
              </div>
            </div>

          );
        })}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 p-4">
            <div className="bg-black/30 ring-2  p-6 rounded-xl max-w-sm w-full text-white">
              <h3 className="text-xl font-bold mb-2">
                Tangkap {selectedPokemon?.name}!
              </h3>
              <p className="text-sm text-slate-300 mb-4">
                Beri nama alias untuk Pokémon ini sebelum disimpan:
              </p>

              <input
                type="text"
                placeholder="Jepri Turbo"
                value={aliasInput}
                onChange={(e) => setAliasInput(e.target.value)}
                className="w-full p-2.5 rounded bg-black/50 border border-white/20 text-white mb-4 focus:outline-none focus:border-amber-400"
              />

              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-[#D23B7B] rounded hover:bg-slate-600"
                >
                  Batal
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-amber-400 text-black font-bold rounded hover:bg-amber-300"
                >
                  Simpan
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
