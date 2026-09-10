import { desc } from 'drizzle-orm';
import type { PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { productTable } from '$lib/server/schema';
import { products as staticProducts } from '$lib/products.js';

export const load: PageServerLoad = async () => {
	try {
		const dbProducts = await db.select().from(productTable).orderBy(desc(productTable.id));

		if (dbProducts.length > 0) {
			return {
				products: dbProducts
			};
		}
	} catch (e) {
		console.warn('Could not query database for products, falling back to static dataset:', e);
	}

	// Fallback to static dataset from src/lib/products.js
	return {
		products: staticProducts.map((p) => {
			const item = p as { id: number; name: string; price: number; image: string; category?: string };
			return {
				...p,
				category: item.category ?? ['Pendant', 'Floor Lamp', 'Table Lamp', 'Sconce', 'Chandelier'][p.id % 5],
				price: p.price > 1000 ? p.price : Math.round(p.price * 130)
			};
		})
	};
};
