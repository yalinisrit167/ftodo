import db from '../config/db.js'

export const updatetask = (id, List )=>{
    const query = 'UPDATE task set List = ? WHERE id =?';
    return new Promise ((resolve, reject) => {
        db.query(query, [List,id], (err,result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
};