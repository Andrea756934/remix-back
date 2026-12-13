import { favoriteModel } from "./favorite.model";
import { ListFavoriteDTO } from "./favorite.dto";
import { Product, ProductList } from "../prodotti/prodotti.entity";
import { productModel } from "../prodotti/prodotti.model";
import { NotFoundError } from "../../errors/not-found.error";

export class favoriteService {
    async find(userId: string, filters: ListFavoriteDTO): Promise<ProductList> {
        const page = filters.page ?? 1;
        const limit = filters.limit ?? 12;
        const filter = { user: userId };

        const [favorite, total] = await Promise.all([
            favoriteModel.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
            favoriteModel.countDocuments(filter)
        ]);

        const products = await productModel.find({ _id: { $in: favorite.map(favorites => favorites.product) } });
        const byId = new Map(products.map(product => [product.id, product]));

        // se un prodotto è stato cancellato, il preferito orfano viene saltato
        const items = favorite
            .map(favorites => byId.get(favorites.product.toString()))
            .filter(product => !!product)
            .map(product => product!.toObject() as unknown as Product);

        return {
            items,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
    }

    async ids(userId: string): Promise<string[]> {
        const favorites = await favoriteModel.find({ user: userId }).select('product');
        return favorites.map(favorite => favorite.product.toString());
    }

    async update(productId: string, userId: string): Promise<void> {
        this.checkId(productId);

        if (!(await productModel.exists({ _id: productId }))) {
            throw new NotFoundError();
        }

        //upsert: aggiungerlo due volte non crea doppioni
        await favoriteModel.updateOne(
            { user: userId, product: productId },
            { $setOnInsert: { createdAt: new Date() } },
            { upsert: true }
        );
    }

    async delete(productId: string, userId: string): Promise<void> {
        this.checkId(productId);
        await favoriteModel.deleteOne({ user: userId, product: productId });
    }

    private checkId(id: string): void {
        if (!/^[0-9a-fA-F]{24}$/.test(id)) {
            throw new NotFoundError();
        }
    }
}

export default new favoriteService();