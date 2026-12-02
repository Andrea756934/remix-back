import { Router } from "express";
import { list, me, userId, update, remove, getProfile, changePassword } from "./user.controller";
import { isAuthenticated } from "../../utils/auth/authenticated-middleware";
import { validate } from "../../utils/validation-middleware";
import { updateProfileDTO, deleteAccountDTO, changePasswordDTO } from "./user.dto";

const router = Router();

router.get('/', list);
router.get('/profilo', isAuthenticated, getProfile);
router.get('/me', isAuthenticated, me);
router.get('/:id', isAuthenticated, userId);
router.put('/me', isAuthenticated, validate(updateProfileDTO, 'body'), update);
router.put('/me/password', isAuthenticated, validate(changePasswordDTO, 'body'), changePassword);
router.delete('/me', isAuthenticated, validate(deleteAccountDTO, 'body'), remove);

export default router;