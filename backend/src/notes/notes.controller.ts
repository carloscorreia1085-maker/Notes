import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards } from '@nestjs/common';
import { NotesService } from './notes.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Post()
  create(@Body() body: { title: string; details: string; userId: string }) {
    return this.notesService.create(body.title, body.details, body.userId);
  }

  @Get('active/:userId')
  listActive(@Param('userId') userId: string) {
    return this.notesService.listActive(userId);
  }

  @Get('archived/:userId')
  listArchived(@Param('userId') userId: string) {
    return this.notesService.listArchived(userId);
  }

  @Get('all/:userId')
  listAll(@Param('userId') userId: string) {
    return this.notesService.listAll(userId);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() body: { title: string; details: string },
  ) {
    return this.notesService.update(id, body.title, body.details);
  }

  @Put(':id/archive')
  archive(@Param('id') id: string, @Body() body: { archive: boolean }) {
    return this.notesService.toggleArchive(id, body.archive);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.notesService.remove(id);
  }
}
