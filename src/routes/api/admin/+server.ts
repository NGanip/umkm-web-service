import { json, error } from '@sveltejs/kit';
import { db } from '$lib/server/db/index.js';
import { orders, customers, payments } from '$lib/server/db/schema.js';
import { eq, desc } from 'drizzle-orm';

// Simple auth check
function checkAuth(request: Request) {
	const authHeader = request.headers.get('authorization');
	const adminPassword = process.env.ADMIN_PASSWORD;

	if (!adminPassword) {
		throw error(500, 'ADMIN_PASSWORD not configured');
	}

	if (!authHeader || authHeader !== `Bearer ${adminPassword}`) {
		throw error(401, 'Unauthorized');
	}
}

// GET /api/admin — list all orders
export async function GET({ url, request }) {
	checkAuth(request);

	const statusFilter = url.searchParams.get('status');

	let allOrders: Array<{
		id: string;
		customer_id: string;
		template_name: string;
		plan: string;
		plan_price: number;
		domain_preference: string | null;
		status: string;
		notes: string | null;
		created_at: Date;
		updated_at: Date;
	}>;

	if (statusFilter) {
		allOrders = await db
			.select()
			.from(orders)
			.where(eq(orders.status, statusFilter))
			.orderBy(desc(orders.created_at));
	} else {
		allOrders = await db
			.select()
			.from(orders)
			.orderBy(desc(orders.created_at));
	}

	// Fetch customer and payment data for each order
	const result = await Promise.all(
		allOrders.map(async (order) => {
			const [customer] = await db
				.select()
				.from(customers)
				.where(eq(customers.id, order.customer_id))
				.limit(1);

			const [payment] = await db
				.select()
				.from(payments)
				.where(eq(payments.order_id, order.id))
				.limit(1);

			return {
				...order,
				customer,
				payment
			};
		})
	);

	// Calculate stats
	const totalRevenue = result
		.filter((o) => o.payment?.payment_status === 'paid')
		.reduce((sum, o) => sum + o.plan_price, 0);

	return json({
		orders: result,
		stats: {
			total: result.length,
			baru: result.filter((o) => o.status === 'baru').length,
			proses: result.filter((o) => o.status === 'proses').length,
			selesai: result.filter((o) => o.status === 'selesai').length,
			revenue: totalRevenue
		}
	});
}

// POST /api/admin — update order status
export async function POST({ request }) {
	checkAuth(request);

	const body = await request.json();
	const { orderId, status } = body;

	if (!orderId || !status) {
		return json({ error: 'orderId and status are required' }, { status: 400 });
	}

	const validStatuses = ['baru', 'proses', 'selesai', 'dibatalkan'];
	if (!validStatuses.includes(status)) {
		return json({ error: 'Invalid status' }, { status: 400 });
	}

	await db
		.update(orders)
		.set({ status, updated_at: new Date() })
		.where(eq(orders.id, orderId));

	return json({ success: true });
}
