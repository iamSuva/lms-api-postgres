import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { Course } from 'src/courses/entities/course.entity';

@Entity('enrollments')
export class Enrollment {
    @PrimaryGeneratedColumn()
    id: number;
    
    @ManyToOne(() => User, { eager: true })
    @JoinColumn({ name: 'studentId' })
    Student: User;

    @Column()
    studentId: number;

    @ManyToOne(() => Course, { eager: true })
    @JoinColumn({ name: 'courseId' })
    Course: Course;

    @Column()
    courseId: number;

    @CreateDateColumn()
    enrolledAt: Date;
}