import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { PokemonService } from './pokemon.service';
import { PokemonController } from './pokemon.controller';
import { Pokemon, PokemonSchema } from './entities/pokemon.entity';


@Module({
  controllers: [PokemonController],
  providers: [PokemonService],
  imports: [
    ConfigModule,
    MongooseModule.forFeature([ //con esto conectamos el esquema (que esta definido en la entidad) de la maceta con la base de datos
      {
        name: Pokemon.name,
        schema: PokemonSchema
      } //Acá se colocan mas modelos o entidades si se quiere, por eso es un arreglo
    ])
  ],
  exports:[
    MongooseModule
  ]
})
export class PokemonModule { }
