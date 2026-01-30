import {Router} from 'express';
import {createPost, deletePost, getPost, updatePost} from '../controller/post.controller.js'
const router = Router();
import { verifyJwt } from '../middleware/verifyJwt.js';

router.route('/create').post(verifyJwt, createPost);
router.route('/getPost').get(getPost);
router.route('/update/:id').patch(updatePost);
router.route('/delete/:id').delete(deletePost);

export default router;