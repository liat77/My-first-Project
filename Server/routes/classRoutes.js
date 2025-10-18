import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middleware/userMiddleware.js';
import { 
  listClasses, 
  getAllClass, 
  getClassById, 
  createClass, 
  updateClass, 
  deleteClass 
} from '../controllers/classController.js';

const router = Router();

// חשוב! /all חייב להיות לפני /:id
router.get('/all', getAllClass);       // GET כל הקורסים ללא חיפוש
router.get('/:id', getClassById);     // GET קורס לפי מזהה מספרי
router.get('/', listClasses);         // GET רשימת קורסים עם חיפוש

// רק מנהל יכול לשנות/למחוק/ליצור קורסים
router.post('/', requireAuth, requireAdmin, createClass);
router.put('/:id', requireAuth, requireAdmin, updateClass);
router.delete('/:id', requireAuth, requireAdmin, deleteClass);

export default router;
