import { fail, redirect } from '@sveltejs/kit';
import { desc, eq, count } from 'drizzle-orm';
import type { Actions, PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { productTable, userTable } from '$lib/server/schema';

export const load: PageServerLoad = async () => {
	// 1. Fetch total counts
	const [userCountRes] = await db.select({ value: count() }).from(userTable);
	const [productCountRes] = await db.select({ value: count() }).from(productTable);
	const [verifiedUserRes] = await db
		.select({ value: count() })
		.from(userTable)
		.where(eq(userTable.emailVerified, true));

	// 2. Fetch products (latest 20)
	const productsList = await db.select().from(productTable).orderBy(desc(productTable.id)).limit(30);

	// 3. Fetch users (latest 20)
	const usersList = await db
		.select({
			id: userTable.id,
			name: userTable.name,
			email: userTable.email,
			role: userTable.role,
			emailVerified: userTable.emailVerified,
			createdAt: userTable.createdAt
		})
		.from(userTable)
		.orderBy(desc(userTable.createdAt))
		.limit(30);

	// 4. Calculate total inventory valuation in KES
	const allPrices = await db.select({ price: productTable.price }).from(productTable);
	const totalInventoryValue = allPrices.reduce((sum, item) => sum + item.price, 0);

	return {
		metrics: {
			totalProducts: productCountRes?.value ?? 0,
			totalUsers: userCountRes?.value ?? 0,
			verifiedUsers: verifiedUserRes?.value ?? 0,
			inventoryValue: totalInventoryValue,
			monthlySalesEstimate: Math.round(totalInventoryValue * 0.42)
		},
		products: productsList,
		users: usersList
	};
};

export const actions: Actions = {
	/** Add a new lighting object to the store catalog */
	createProduct: async ({ request }) => {
		const form = await request.formData();
		const name = String(form.get('name') ?? '').trim();
		const category = String(form.get('category') ?? '').trim();
		const priceRaw = Number(form.get('price') ?? 0);
		const image = String(form.get('image') ?? '').trim();
		const description = String(form.get('description') ?? '').trim();

		if (!name || !category || !priceRaw || !image) {
			return fail(400, { error: 'Please complete all required product fields.', name, category, price: priceRaw, image, description });
		}

		await db.insert(productTable).values({
			name,
			category,
			price: Math.round(priceRaw),
			image,
			description: description || `Sculptural ${category.toLowerCase()} crafted for refined interior illumination.`
		});

		return { success: true, message: 'Product added successfully!' };
	},

	/** Delete a product from the catalog */
	deleteProduct: async ({ request }) => {
		const form = await request.formData();
		const productId = Number(form.get('id'));

		if (!productId) {
			return fail(400, { error: 'Invalid product ID.' });
		}

		await db.delete(productTable).where(eq(productTable.id, productId));
		return { success: true, message: 'Product deleted successfully.' };
	},

	/** Toggle user role (admin <-> user) */
	toggleUserRole: async ({ request, locals }) => {
		const form = await request.formData();
		const targetUserId = String(form.get('userId') ?? '');

		if (!targetUserId) {
			return fail(400, { error: 'Target user ID is missing.' });
		}

		// Prevent admin from demoting themselves
		if (targetUserId === locals.user?.id) {
			return fail(400, { error: 'You cannot change your own admin role.' });
		}

		const [targetUser] = await db.select().from(userTable).where(eq(userTable.id, targetUserId));
		if (!targetUser) {
			return fail(404, { error: 'User not found.' });
		}

		const newRole = targetUser.role === 'admin' ? 'user' : 'admin';
		await db.update(userTable).set({ role: newRole }).where(eq(userTable.id, targetUserId));

		return { success: true, message: `Updated ${targetUser.email} role to ${newRole}.` };
	}
};
