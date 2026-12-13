import { TypedRequest } from "../../utils/typed-request.interface";
import { Response, NextFunction } from "express";
import favoriteService from "./favorite.service";
import { ListFavoriteDTO } from "./favorite.dto";
import { user } from "../user/user.entity";

export const list = async (req: TypedRequest, res: Response, next: NextFunction) => {
    try {
        let results = await favoriteService.find((req.user! as user).id, req.query as ListFavoriteDTO);
        res.json(results);
    }
    catch (err) {
        next(err);
    }
}

export const id = async (req: TypedRequest, res: Response, next: NextFunction) => {
    try {
        let results = await favoriteService.ids((req.user! as user).id);
        res.json(results);
    }
    catch (err) {
        next(err);
    }
}

export const add = async (req: TypedRequest, res: Response, next: NextFunction) => {
    try {
        const id = req.params.id as string;
        let results = await favoriteService.update(id, (req.user! as user).id);

        res.json(results);
    }
    catch (err) {
        next(err);
    }
}

export const remove = async (req: TypedRequest, res: Response, next: NextFunction) => {
    try {
        const id = req.params.id as string;
        let results = await favoriteService.delete(id, (req.user! as user).id);

        res.json(results);
    }
    catch (err) {
        next(err);
    }
}