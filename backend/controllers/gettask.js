import {gettask } from '../models/get.js'

export const gettasks = async(req , res) => {
    try{
        const tasks = await gettask();
        res.status(200).json(tasks);
    }catch(error){
        res.status(500).json({ msg:'server error',error});
    }
};