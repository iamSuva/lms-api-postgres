import { Controller, Param, Post, Req, UseGuards, Get } from '@nestjs/common';
import { EnrollmentsService } from './enrollments.service';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UserRole } from 'src/users/entities/user.entity';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller('enrollments')
export class EnrollmentsController {
    constructor(private readonly enrollmentsService: EnrollmentsService) {}
    
    @Post(':courseId')
    @UseGuards(AuthGuard)
    @Roles(UserRole.STUDENT)
    async enroll(
      @Param('courseId') courseId: number,
      @Req() req,
    ) {
      const studentId = req.user.sub;
  
      const enrollment = await this.enrollmentsService.enroll(
        studentId,
        Number(courseId),
      );
  
      return {
        message: 'Enrolled successfully',
        data: enrollment,
      };
    }
    //get all enrollments for a student
    @Get()
    @UseGuards(AuthGuard)
    @Roles(UserRole.STUDENT)
    async getEnrollments(@Req() req) {
      const studentId = req.user.sub;
      return await this.enrollmentsService.getEnrollments(studentId);
    }
}
