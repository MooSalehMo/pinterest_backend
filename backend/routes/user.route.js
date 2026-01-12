import express from 'express'
import {registerUser, logoutUSer, getUser, loginUser, followUSer} from '../controller/user.controller.js';
import {verifyToken} from '../middlewares/verifyToken.js'

const router = express()

router.get('/:username', getUser)
router.post('/auth/login', loginUser)
router.post('/auth/register', registerUser)
router.post('/auth/logout', logoutUSer)
router.post('/follow/:username', verifyToken, followUSer)

export default router ;
