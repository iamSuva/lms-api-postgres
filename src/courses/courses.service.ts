import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Course } from './entities/course.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CoursesService {

    constructor(@InjectRepository(Course) private courseRepository: Repository<Course>) {}

    // Create a new course by an instructor
    async create(createCourseDto: CreateCourseDto,userId: number) {
        try {
            const newCourse = this.courseRepository.create({
                ...createCourseDto,
                instructorId: userId
            });
            return await this.courseRepository.save(newCourse);
        } catch (error) {
            throw error;
        }
    }

    async findAll() {
        return await this.courseRepository.find();
    }

    async findOne(id: number) {
        const course = await this.courseRepository.findOne({ where: { id } });
        if(!course){
            throw new NotFoundException('Course not found');
        }
        return course;
    }

    async update(id: number, updateCourseDto: UpdateCourseDto,userId: number) {
        const course = await this.courseRepository.findOne({ where: { id } });
        if(!course){
            throw new NotFoundException('Course not found');
        }
        if(course.instructorId !== userId){
            throw new ForbiddenException('You are not authorized to update this course');
        }
        Object.assign(course, updateCourseDto);
        return await this.courseRepository.save(course);
    }

    async remove(id: number,userId: number) {
        const course = await this.courseRepository.findOne({ where: { id } });
        if(!course){
            throw new NotFoundException('Course not found');
        }
        if(course.instructorId !== userId){
            throw new ForbiddenException('You are not authorized to delete this course');
        }
        return await this.courseRepository.delete(id);
    }
    // Find all courses by an instructor
    async findAllByInstructor(userId: number) {
        return await this.courseRepository.find({ where: { instructorId: userId } });
    }

    // Find a course by an instructor
    async findOneByInstructor(id: number,userId: number) {
        const course = await this.courseRepository.findOne({ where: { id, instructorId: userId } });
        if(!course){
            throw new NotFoundException('Course not found');
        }
        return course;
    }
}
