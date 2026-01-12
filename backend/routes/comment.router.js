import express from 'express'
import { getPostComments, addComment} from '../controller/comment.controller.js';
import {verifyToken} from '../middlewares/verifyToken.js'
const router = express()

router.get('/:postId', getPostComments)
router.post('/', verifyToken,addComment)

export default router ;
