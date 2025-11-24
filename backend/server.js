import express from 'express';
import bodyParser from 'body-parser'
import cors from 'cors';
import todoroutes from './routes/todoroutes.js'


const app = express();

app.use(bodyParser.json());
app.use(cors())
app.use(express.json())

app.use('/api/todo',todoroutes);

app.listen(5000, ()  => {
    console.log('Backend listening at http://localhost:5000');
});