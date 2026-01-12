import express from 'express'
import {getPin, getPins, craetePin, interactionCheck, interact} from '../controller/pin.controller.js';
import { verifyToken } from '../middlewares/verifyToken.js';
const router = express()

router.get('/', getPins)
router.get('/:id', getPin)
router.post('/', verifyToken, craetePin)
router.get('/interaction-check/:id', interactionCheck)
router.post('/interact/:id', verifyToken, interact)


export default router ;
