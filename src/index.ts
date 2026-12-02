import 'reflect-metadata';
import 'dotenv/config';
import { createServer } from 'http';
import app from './app';
import mongoose from 'mongoose';
import { initSocket } from './utils/socket/socket';

mongoose.set('debug', true);
mongoose.connect('mongodb://localhost:27017/vinted')
    .then(_ => {
        const server = createServer(app);
        initSocket(server);

        server.listen(3000, () => {
            console.log('Server listening on port 3000');
        });
    })
    .catch(err => {
        console.error(err);
    })