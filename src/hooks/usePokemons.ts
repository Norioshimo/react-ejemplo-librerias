import { getPokemosActions } from "@/actions";
import { useQuery } from "@tanstack/react-query";


export const usePokemons = () => {

    const query = useQuery({
        queryKey: ["pokemons"],
        queryFn: () => getPokemosActions(),
        retry: false,
        staleTime: 1000 * 60 * 2, // 2 minutes
    });

    return {
        ...query,
    };
};
