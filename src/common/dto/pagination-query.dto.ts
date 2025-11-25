import { SortOrderEnum } from '@common/constants/enums/sort-order.enum';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class PaginationQueryDto {
  @ApiPropertyOptional({ type: Number, description: 'Page number (starts from 1)', example: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @ApiPropertyOptional({ type: Number, description: 'Items per page', example: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit: number = 10;

  @ApiPropertyOptional({ type: String, description: 'Sort by field', example: 'created_at' })
  @IsOptional()
  @IsString()
  sortBy: string = 'created_at';

  @ApiPropertyOptional({
    enum: SortOrderEnum,
    description: 'Sort order (ASC or DESC)',
    example: SortOrderEnum.DESC,
  })
  @IsOptional()
  @IsEnum(SortOrderEnum)
  sortOrder: SortOrderEnum = SortOrderEnum.DESC;
}
