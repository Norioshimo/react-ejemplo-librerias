import { LoadingSpinner } from "@/components/LoadingSpinner";
import { usePokemons } from "@/hooks";

export const PokemonListPage = () => {
  const { data: pokemons, isLoading } = usePokemons();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  console.log(pokemons);

  return (
    <>
      <h1>Lista de Pokemons.  </h1>
      <h1>Total Pokemons: {pokemons?.count}</h1>
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {pokemons?.results.map((p, index) => (
            <div
              className="bg-white rounded-xl shadow hover:shadow-lg transition"
              key={index}
            >
              <img
                src={p.imgPokemon}
                alt={`Imagen ${p.name}`}
                className="w-full h-40  rounded-t-xl"
              />
              <div className="p-4 text-center">
                <hr/>
                <h3 className="text-lg font-semibold text-gray-800">
                  {p.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
