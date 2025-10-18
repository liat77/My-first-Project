import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middleware/userMiddleware.js';
import { login, register, getAllUsers, getUserByEmail,  deleteUserById} from '../controllers/userController.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/', requireAuth, requireAdmin, getAllUsers);           // הצגת כל המשתמשים
router.get('/email/:email', requireAuth, requireAdmin, getUserByEmail); // הצגת משתמש לפי אימייל
router.delete('/:id', requireAuth, requireAdmin, deleteUserById);     // מחיקת משתמש לפי ID


export default router;
