import { ArrayMinSize, IsArray, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class DeleteUsersDto {
  @ApiProperty({
    description: '要删除的用户ID数组',
    example: ['507f1f77bcf86cd799439011', '507f1f77bcf86cd799439012'],
    type: [String]
  })
  @IsArray()
  @ArrayMinSize(1, { message: '至少需要提供一个用户ID' })
  @IsString({ each: true, message: '每个ID都必须是字符串' })
  ids: string[];
}