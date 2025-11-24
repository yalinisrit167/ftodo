import mysql from 'mysql2';

const db = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Nethra123',
    database:'ftodo'
});

db.connect((err) => {
    if(err){
        console.error('MySQL connection failed:',err.message);
    }
    else{
        console.log('MySQL connected successfully');
    }
});
export default db;