import { updatetask } from "../models/update.js";

export const edittask = async (req, res) => {
    try{
        const { id } = req.params;
        const { List } = req.body;

        if (!id || !List) {
            return res.status(400).json({ msg: "List ,id is required" });
        }

       

        await updatetask(id,List);
        res.status(200).json({
            msg: "List added successfully",
            task: {
                id,
                List,
            },
        });
    }catch (error) {
        res.status(500).json({ msg: "server error",error: error.message });
    }
};