import express from 'express';
import cors from 'cors';
const app = express();

app.set('port', 8081);

// define middleware body parser
app.use(express.json({limit: '2mb'}));

// define cors header
app.use(cors({
    origin: '*', methods: ['GET', 'POST']
}));

app.get('/ping', (req, res) => {
    res.send({message: 'pong'});
});

app.listen(app.get('port'), () => {
    console.log(`Server running on port ${app.get('port')}`);
});
