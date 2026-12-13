import { model, Schema, Types } from "mongoose";
import { Favorite } from "./favorite.entity";

interface FavoriteDocument extends Omit<Favorite, 'id' | 'user' | 'product'> {
    user: Types.ObjectId;
    product: Types.ObjectId;
}

const FavoriteSchema = new Schema<FavoriteDocument>({
    user: { type: Schema.Types.ObjectId, ref: 'user', required: true },
    product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    createdAt: { type: Date, default: Date.now }
});

// un prodotto è nei preferiti di un utente una sola volta
FavoriteSchema.index({ user: 1, product: 1 }, { unique: true });
FavoriteSchema.index({ user: 1, createdAt: -1 });

const transform = (_: any, ret: any) => ({
    id: ret.id,
    user: ret.user,
    product: ret.product,
    createdAt: ret.createdAt
});

FavoriteSchema.set('toJSON', { virtuals: true, transform });
FavoriteSchema.set('toObject', { virtuals: true, transform });

export const favoriteModel = model<FavoriteDocument>('favorite', FavoriteSchema);