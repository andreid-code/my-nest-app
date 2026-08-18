import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { AppService } from './app.service';
import { CreateUserDto } from './create.user.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('profiles')
  getAll() {
    return this.appService.getAllProfiles();
  }

  // Method untuk mendapatkan profil pengguna berdasarkan ID
  @Get('profile/:id')
  getProfile(@Param('id') id: string) {
    return this.appService.getProfileByID(id);
  }

  // Method untuk menambah profil pengguna baru
  @Post('profile')
  addProfile(@Body() dataBaru: CreateUserDto) {
    return this.appService.addProfile(dataBaru);
  }

  // Method untuk memperbarui data profil pengguna berdasarkan ID
  @Patch('profile/:id')
  updateProfile(
    @Param('id') id: string,
    @Body() dataUpdate: { nama?: string; role?: string; status?: string },
  ) {
    return this.appService.updateProfile(id, dataUpdate);
  }

  // Method untuk menghapus profil pengguna berdasarkan ID
  @Delete('profile/:id')
  deleteProfile(@Param('id') id: string) {
    return this.appService.deleteProfile(id);
  }
}
