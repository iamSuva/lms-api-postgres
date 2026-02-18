import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Enrollment } from './entities/enrollment.entity';
import { Course } from 'src/courses/entities/course.entity';
@Injectable()
export class EnrollmentsService {
    
    constructor(
        @InjectRepository(Enrollment) private enrollmentRepository: Repository<Enrollment>,
        @InjectRepository(Course) private courseRepository: Repository<Course>
    ){}

    async enroll(studentId:number, courseId:number){
        //check if course exists
        const course = await this.courseRepository.findOne({ where: { id: courseId } });
        if(!course){
            throw new NotFoundException("Course not found");
        }

        // prevent duplicate enrollment
        const existing = await this.enrollmentRepository.findOne({ 
            where: { studentId: studentId, courseId: courseId }
        });
        if(existing){
            throw new ConflictException("Student already enrolled in this course");
        }

        const enrollment = this.enrollmentRepository.create({
            studentId: studentId,
            courseId: courseId,
        });

        return await this.enrollmentRepository.save(enrollment);
    }

    async getEnrollments(studentId:number){
        const enrollments = await this.enrollmentRepository.find({ where: { studentId: studentId } });
        if(enrollments.length === 0){
            throw new NotFoundException("No enrollments found");
        }
        return enrollments;
    }
}
