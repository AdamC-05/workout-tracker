import dotenv from 'dotenv';
import express from 'express';
import tasksRouter from './api/tasks/index.js';
import './db/index.js';
import cors from 'cors';
import usersRouter from './api/users/index.js';
import authenticate from './authenticate/index.js';

dotenv.config();

const errHandler = (err, req, res, next) => {
    if (err.name === 'ValidationError') {
        return res.status(400).json({ code: 400, msg: err.message });
    }

    if (process.env.NODE_ENV === 'production') {
        return res.status(500).send('Something went wrong!');
    }

    res.status(500).send(
        `Hey!! You caught the error 👍👍. Here's the details: ${err.stack}`
    );
};

const app = express();

// Enable CORS for all requests
app.use(cors());

const port = process.env.PORT;

app.use(express.static('public'));

app.use(express.json());

app.use('/api/workouts', authenticate, tasksRouter);
app.use('/api/users', usersRouter);

app.use(errHandler);

app.listen(port, () => {
  console.info(`Server running at ${port}`);
});