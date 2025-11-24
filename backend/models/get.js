import db from '../config/db.js'

export const gettask = () => {
    const query = 'SELECT * FROM task ORDER BY id DESC';
    return new Promise ((resolve,reject) => {
        db.query(query,(err,result) =>{
            if(err) reject (err);
            else resolve(result);
        });
    });
};