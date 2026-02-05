import { apiPokemon } from "@/api/api";
import { sleep } from "@/helpers/sleep ";
import type { PokemonDetail, PokemonInterface } from "@/interfaces";


export const getPokemosActions = async (): Promise<PokemonInterface> => {


    try {
        await sleep(2000);
        const { data } = await apiPokemon.get<PokemonInterface>(`/pokemon?limit=10&offset=0`);


        const resultsWithImages = await Promise.all(
            data.results.map(async (d) => {

                const { data } = await apiPokemon.get<PokemonDetail>(`${d.url}`);

                //console.log(data.sprites.other.dream_world.front_default)

                return {
                    ...d,
                    imgPokemon: data.sprites.other.dream_world.front_default
                }
            })
        );



        return {...data, results: resultsWithImages,};
    } catch (error) {
        console.log(error);

        throw error;
    }


}
