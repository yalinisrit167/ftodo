import { deletetask } from "../models/delete.js";
 
export const removetask = async (req,res) => {
    try {
        const {id} = req.params;

        if(!id) {
            return res.status(400).json({ msg: "List id is required" });
        }
        const result = await deletetask(id);

        if (!result) {
            return res.status(404).json({msg: "List not found"});
        }
        res.status(200).json({ msg: "List not found" });
    }
    catch (error){
        res.status(500).json({ msg: "Server error", error: error.message });
    }
};