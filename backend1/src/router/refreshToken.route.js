import {Router} from 'express';
import { handleRefreshToken } from '../controller/refreshToken.controller.js';
const router = Router();

router.route('/refresh').get(handleRefreshToken);

export default router;