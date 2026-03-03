import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ description: '用户姓名', example: '张三' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ description: '地址', example: '中国 北京' })
  @IsString()
  address?: string;

  @ApiProperty({ description: '金额', example: '1000' })
  @IsString()
  money?: string;

  @ApiProperty({ description: '唯一标识', example: 'unique-123456' })
  @IsNotEmpty()
  @IsString()
  keys: string;
}