import { Server as HttpServer } from "http";
import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import { userModel } from "../../api/user/user.model";

let io: Server | null = null;

export function initSocket(server: HttpServer) {
    io = new Server(server, {
        cors: { origin: process.env.FRONTEND_URL ?? 'http://localhost:4200' }
    });

    //autenticazione: il client manda il JWT in handshake.auth.token
    io.use(async (socket, next) => {
        try {
            const token = socket.handshake.auth?.token;
            if (!token) {
                return next(new Error('unauthorized'));
            }

            //stesso segreto di jwt.strategy.ts
            const payload = jwt.verify(token, 'my_jwt_secret') as { id: string };

            const user = await userModel.findById(payload.id);
            if (!user || user.deletedAt) {
                return next(new Error('unauthorized'));
            }

            socket.data.userId = user.id;
            next();
        }
        catch {
            next(new Error('unauthorized'));
        }
    });

    //ogni utente entra nella sua 'stanza': più schede/dispositivi ricevono gli stessi eventi
    io.on('connection', (socket) => {
        socket.join(`user:${socket.data.userId}`);
    });
}

export function emitToUser(userId: string, event: string, payload: unknown) {
    io?.to(`user:${userId}`).emit(event, payload);
}