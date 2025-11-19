import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateFlavorDto {
  @ApiProperty({ example: 'Chocolate' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Flavor description', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: true, required: false, default: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
