import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Pokemon } from './entities/pokemon.entity';

import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';

@Injectable()
export class PokemonService {

  private defaultLimit: number;

  //preguntar a Nexo por este constructor (se injecto el modelo al servicio)
  //se agrego este cntructor que usa el model de mongoose

  constructor(
    @InjectModel(Pokemon.name)
    private readonly PokemonModel: Model<Pokemon>,
    private readonly configService: ConfigService
  ) {
    this.defaultLimit = configService.get<number>('defaultLimit')!;
   }

  //preguntar a Nexo por coomo se agrega a la bd
  //se agrego este cntructor que usa el model de mongoose


  async create(createPokemonDto: CreatePokemonDto) {
    //esto lo convierte en minuscula y podría no ir
    createPokemonDto.name = createPokemonDto.name.toLocaleLowerCase();
    //esta linea usa el model para poner el lo que lleha el el body del post y que pasa por el dto a la bd
    //esto sirve para no duplicar data en la bd ej: presionar dos veces el post con el mismo json en el body
    try {
      const pokemon = await this.PokemonModel.create(createPokemonDto);
      return pokemon;

    } catch (error) {
      this.handleExceptions(error)

    }
  }

  findAll(paginationDto: PaginationDto) {

    const { limit = this.defaultLimit, offset=0 } = paginationDto

    return this.PokemonModel.find()
      .limit ( limit )
      .skip ( offset )
      .sort ({
        no: 1
      })
      .select('-__v')
  }

  async findOne(term: string) {

    let pokemon: Pokemon | null = null;
    //busca por número
    if (!isNaN(+term)) {
      pokemon = await this.PokemonModel.findOne({ no: +term })
    }

    //Mongo ID => busca por Id de mongo
    if (!pokemon && isValidObjectId(term)) {
      pokemon = await this.PokemonModel.findById(term)
    }

    //Name => busca por nombre del pokemon
    if (!pokemon) {
      pokemon = await this.PokemonModel.findOne({ name: term.toLowerCase().trim() })
    }

    if (!pokemon)
      throw new NotFoundException(`Pokemon with id, name or no "${term}" not found`)


    return pokemon

  }

  async update(term: string, updatePokemonDto: UpdatePokemonDto) {

    const pokemon = await this.findOne(term)

    if (updatePokemonDto.name)
      updatePokemonDto.name = updatePokemonDto.name.toLowerCase()


    try {
      await pokemon.updateOne(updatePokemonDto);
      return { ...pokemon.toJSON(), ...updatePokemonDto };

    } catch (error) {
      this.handleExceptions(error)
    }


  }


  async remove(id: string) {
    /*
    const pokemon = await this.findOne(id)
    await pokemon.deleteOne();
    return { id };
    const result = await this.PokemonModel.findByIdAndDelete(id)
    */

    const { deletedCount } = await this.PokemonModel.deleteOne({ _id: id });
    if (deletedCount === 0)
      throw new BadRequestException(`Pokemon whith id "${id}" not found `)
    return;

  }


  private handleExceptions(error: any) {
    if (error.code === 11000) {
      throw new BadRequestException(`Pokemon exist in db ${JSON.stringify(error.keyValue)}`)
    }
    console.log(error);
    throw new InternalServerErrorException(`Can't create Pokemon - Check server logs`)
  }




}
