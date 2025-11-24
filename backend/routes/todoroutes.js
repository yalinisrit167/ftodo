import express from 'express'
import { addtasks} from "../controllers/addtask.js";
import { edittask } from '../controllers/updatetask.js';
import { removetask } from '../controllers/deletetask.js';
import {gettasks } from '../controllers/gettask.js'

const router = express.Router()

router.post('/add',addtasks);
router.delete('/delete/:id',removetask);
router.put('/edit/:id',edittask);
router.get('/tasks',gettasks);

export default router;