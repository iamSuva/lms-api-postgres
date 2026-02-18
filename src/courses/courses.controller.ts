import { Controller ,Get, Param, UseGuards, Post, Body, Request, Patch, Delete} from '@nestjs/common';
import { CoursesService } from './courses.service';
import {CreateCourseDto} from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import {UserRole} from 'src/users/entities/user.entity';
import { Roles } from 'src/common/decorators/roles.decorator';
import { RolesGuard } from 'src/common/guards/roles.guard';
@Controller('courses')
export class CoursesController {
    constructor(private readonly coursesService: CoursesService) {}

    // public 
    @Get()
    async findAll() {
        return await this.coursesService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: number) {
        return await this.coursesService.findOne(id);
    }

    // instuctor only
    @UseGuards(AuthGuard, RolesGuard)
    @Roles(UserRole.INSTRUCTOR)
    @Post()
    async create(@Body() createCourseDto: CreateCourseDto, @Request() req: any) {
        console.log("createCourseDto", createCourseDto);
        console.log("req", req.user);
        const userId = req.user?.sub;
        return await this.coursesService.create(createCourseDto, userId);
    }

    // Owner or Admin
    @UseGuards(AuthGuard, RolesGuard)
    @Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
    @Patch(':id')
    update(
        @Param('id') id: number,
        @Body() dto: UpdateCourseDto,
        @Request() req: any,
    ) {
        const userId = req.user?.sub;
        console.log("userId", userId);
        console.log("dto", dto);
        return this.coursesService.update(+id, dto, userId);
    }
    
    // Owner or Admin
    @UseGuards(AuthGuard, RolesGuard)
    @Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
    @Delete(':id')
    delete(
        @Param('id') id: number,
        @Request() req: any,
    ) {
        const userId = req.user?.sub;
        return this.coursesService.remove(+id, userId);
    }
}
