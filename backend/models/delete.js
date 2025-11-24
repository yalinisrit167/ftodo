import db from '../config/db.js'

export const deletetask=(id) =>{
    const query = 'delete from task where id=?';
    return new Promise ((resolve,reject) => {
        db.query(query, [id], (err,result) =>{
            if(err) reject(err);
            else resolve(result);
        });
    });
};