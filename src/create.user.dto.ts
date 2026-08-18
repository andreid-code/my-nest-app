import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty({ message: 'ID tidak boleh kosong' })
  id!: string;
  @IsString()
  @IsNotEmpty({ message: 'Nama tidak boleh kosong' })
  nama!: string;
  @IsString()
  @IsOptional()
  role!: string;
  @IsString()
  @IsNotEmpty({ message: 'Status tidak boleh kosong' })
  status!: string;
}
