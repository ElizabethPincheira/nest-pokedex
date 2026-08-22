
import { join } from 'path';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ServeStaticModule } from '@nestjs/serve-static';
import { ConfigModule } from '@nestjs/config';
import { PokemonModule } from './pokemon/pokemon.module';
import { CommonModule } from './common/common.module';
import { SeedModule } from './seed/seed.module';
import { EnvConfiguration } from './config/env.config';


@Module({
  imports: [

    ConfigModule.forRoot({
      load: [EnvConfiguration]
    }),
    //contenido estatico, esto es para que el front pueda acceder a los archivos estaticos, con un index.html, css, js, etc. y se pueda acceder a ellos desde el navegador
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
    }),

    //inserta la base de datos en la aplicacion
    MongooseModule.forRoot(process.env.MONGODB!),

    PokemonModule,

    CommonModule,

    SeedModule,

  ],
  controllers: [],
  providers: [],
})
export class AppModule {

  constructor() {
    console.log(process.env)
  }

 }
