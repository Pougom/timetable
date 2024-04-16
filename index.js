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

app.post('/ping', (req, res) => {
    res.send({message: 'pong', timestamp: req.body?.timestamp});
});

app.listen(app.get('port'), () => {
    console.log(`Server running on port ${app.get('port')}`);
});
