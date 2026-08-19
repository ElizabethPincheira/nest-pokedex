import { Injectable } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';
import { PokeResponse } from './interfaces/poke-response.interface';
import { Pokemon } from 'src/pokemon/entities/pokemon.entity';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';


@Injectable()
export class SeedService {

  private readonly axios: AxiosInstance = axios;

  constructor(@InjectModel(Pokemon.name)
  private readonly PokemonModel: Model<Pokemon>,) { }

  async executeSeed() {

    await this.PokemonModel.deleteMany({});

    const { data } = await this.axios.get<PokeResponse>('https://pokeapi.co/api/v2/pokemon?limit=650')

    const pokemonToInsert: { name: string, no: number }[] = []

    data.results.forEach(({ name, url }) => {

      const segments = url.split('/');
      const no = +segments[segments.length - 2];

      pokemonToInsert.push({ name, no });
    });

    await this.PokemonModel.insertMany(pokemonToInsert);

    return 'Seed Exacuted';
  }

}



/*const insertPromisesArray = [];

data.results.forEach(({ name, url }) => {

  const segments = url.split('/');
  const no = +segments[segments.length - 2];

  //const pokemon = await this.PokemonModel.create({name, no});

  insertPromisesArray.push(
    this.PokemonModel.create({ name, no })

  );
})

await Promise.all(insertPromisesArray);

return 'Seed Exacuted';
}

}
*/