import { Router } from "express";
import { list, id, add, remove } from "./favorite.controller";
import { isAuthenticated } from "../../utils/auth/authenticated-middleware";
import { validate } from "../../utils/validation-middleware";
import { ListFavoriteDTO } from "./favorite.dto";

const router = Router();

router.get('/', isAuthenticated, validate(ListFavoriteDTO, 'query'), list);
router.get('/id', isAuthenticated, id);
router.put('/:productId', isAuthenticated, add);
router.delete('/:productId', isAuthenticated, remove);

export default router;