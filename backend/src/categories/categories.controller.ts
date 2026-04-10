import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get()
  getAll() {
    return this.categoriesService.getAll();
  }

  @Post()
  create(@Body() body: { name: string }) {
    return this.categoriesService.create(body.name);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.categoriesService.remove(id);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: { name: string }) {
    return this.categoriesService.update(id, body.name);
  }

  @Post('note/:noteId')
  addToNote(@Param('noteId') noteId: string, @Body() body: { categoryId: number }) {
    return this.categoriesService.addToNote(noteId, body.categoryId);
  }

  @Delete('note/:noteId/:categoryId')
  removeFromNote(
    @Param('noteId') noteId: string,
    @Param('categoryId', ParseIntPipe) categoryId: number,
  ) {
    return this.categoriesService.removeFromNote(noteId, categoryId);
  }
}
