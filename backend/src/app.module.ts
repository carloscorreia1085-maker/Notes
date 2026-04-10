import { Module } from '@nestjs/common';
import { NotesModule } from './notes/notes.module';
import { CategoriesModule } from './categories/categories.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [NotesModule, CategoriesModule, AuthModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
