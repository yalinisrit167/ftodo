import { addtask } from "../models/add.js";

export const addtasks = async (req, res) => {
    try{
        const { List } = req.body;

        if(!List){
            return res.status(400).json({msg: 'all fields required'});
        }

        const result = await addtask(List);
res.status(201).json({
        msg: 'task added successfully',
        todo: {
            List
        },
    });
    
    }
    catch (error){
        res.status(500).json({ msg: 'Server error',error});
    }
};