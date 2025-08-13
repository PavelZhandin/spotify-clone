import { Module } from '@nestjs/common';
import { TrackModule } from './track/track.module';
import { MongooseModule } from '@nestjs/mongoose';
import { FileModule } from './files/file.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import * as path from 'path';

@Module({
    imports: [
        ServeStaticModule.forRoot({rootPath: path.join(__dirname, 'static')}),
        MongooseModule.forRoot('mongodb://localhost:27017/',{
            dbName: 'music_app'
        }),
        // MongooseModule.forRoot('mongodb+srv://admin:admin@musiccluster.luv7igr.mongodb.net/?retryWrites=true&w=majority&appName=musicCluster'),
        TrackModule,
        FileModule,
    ],
})
export class AppModule {}
 