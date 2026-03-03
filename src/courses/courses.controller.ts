import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CoursesService } from './courses.service';

@ApiTags('courses')
@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Get()
  @ApiOperation({ summary: '获取所有课程' })
  @ApiResponse({ status: 200, description: '成功获取课程列表' })
  findAll() {
    return this.coursesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: '根据ID获取课程' })
  @ApiResponse({ status: 200, description: '成功获取课程' })
  @ApiResponse({ status: 404, description: '课程不存在' })
  findOne(@Param('id') id: string) {
    return this.coursesService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: '创建新课程' })
  @ApiResponse({ status: 201, description: '课程创建成功' })
  @ApiResponse({ status: 400, description: '请求参数错误' })
  create(@Body() createCourseDto: any) {
    return this.coursesService.create(createCourseDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: '更新课程信息' })
  @ApiResponse({ status: 200, description: '课程更新成功' })
  @ApiResponse({ status: 404, description: '课程不存在' })
  update(@Param('id') id: string, @Body() updateCourseDto: any) {
    return this.coursesService.update(id, updateCourseDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除课程' })
  @ApiResponse({ status: 200, description: '课程删除成功' })
  @ApiResponse({ status: 404, description: '课程不存在' })
  remove(@Param('id') id: string) {
    return this.coursesService.remove(id);
  }
}