
import { join } from 'path';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ServeStaticModule } from '@nestjs/serve-static';
import { PokemonModule } from './pokemon/pokemon.module';
import { CommonModule } from './common/common.module';
import { SeedModule } from './seed/seed.module';


@Module({
  imports: [
    //contenido estatico, esto es para que el front pueda acceder a los archivos estaticos, con un index.html, css, js, etc. y se pueda acceder a ellos desde el navegador
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
    }),

    //inserta la base de datos en la aplicacion
    MongooseModule.forRoot('mongodb://localhost:27018/nest-pokemon'),

    PokemonModule,

    CommonModule,

    SeedModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
