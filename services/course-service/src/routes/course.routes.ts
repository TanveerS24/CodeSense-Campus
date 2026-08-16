/**
 * CodeSense Academy — Course Routes
 */
import { Router } from 'express';
import { CourseController } from '../controllers/course.controller';

const router = Router();
const controller = new CourseController();

router.get('/', (req, res) => controller.listCourses(req, res));
router.get('/slug/:slug', (req, res) => controller.getCourseBySlug(req, res));
router.get('/:id', (req, res) => controller.getCourseById(req, res));
router.get('/:id/curriculum', (req, res) => controller.getCurriculum(req, res));
router.get('/lessons/:id', (req, res) => controller.getLesson(req, res));

export { router as courseRoutes };
