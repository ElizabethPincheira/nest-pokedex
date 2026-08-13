import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

//decorador que define que esto será un esquema de base de datos
@Schema()
export class Pokemon extends Document {

    //id: string; // Mongo me lo da automaticamente

    @Prop({
        unique: true, //para que no se repita el nombre de los pokemones
        index: true //para que se pueda buscar por nombre más rápido, es un indice de base de datos
    })
    name!: string;

    @Prop({
        unique: true,
        index: true
    })
    no!: number;

}

export const PokemonSchema = SchemaFactory.createForClass(Pokemon)