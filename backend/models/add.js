import db from '../config/db.js'

export const addtask = (List) => {
    const query = 'INSERT into task(list) values (?)';
    return new Promise ((resolve, reject) => {
        db.query(query, [List], (err, result) => {
            if(err) reject(err);
            else resolve(result);
        });
    });
};