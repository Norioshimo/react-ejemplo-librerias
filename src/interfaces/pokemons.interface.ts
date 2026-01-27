export interface PokemonInterface {
    count:    number;
    next:     string;
    previous: null;
    results:  PokemonsInterface[];

}

export interface PokemonsInterface {
    name: string;
    url:  string;
    imgPokemon: string;
}
