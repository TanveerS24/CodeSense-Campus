/**
 * CodeSense Academy — Enrollment Routes
 */
import { Router } from 'express';
import { EnrollmentController } from '../controllers/enrollment.controller';

const router = Router();
const controller = new EnrollmentController();

router.get('/me', (req, res) => controller.getMyEnrollments(req, res));
router.post('/', (req, res) => controller.enroll(req, res));
router.get('/access/:courseId', (req, res) => controller.checkAccess(req, res));

export { router as enrollmentRoutes };
