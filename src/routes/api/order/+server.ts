import { json } from '@sveltejs/kit';
import { db } from '$lib/server/db/index.js';
import { customers, orders } from '$lib/server/db/schema.js';
import { eq } from 'drizzle-orm';
import { createQRIS } from '$lib/server/xendit.js';

export async function POST({ request }) {
	try {
		const body = await request.json();
		const {
			name,
			businessName,
			businessType,
			description,
			phone,
			plan,
			planPrice,
			hasCustomDomain,
			domainPreference,
			notes
		} = body;

		// Validate required fields
		if (!name || !businessName || !phone || !plan) {
			return json({ error: 'Nama, nama bisnis, WhatsApp, dan paket wajib diisi' }, { status: 400 });
		}

		// Create customer
		const [customer] = await db
			.insert(customers)
			.values({
				name,
				business_name: businessName,
				business_type: businessType || 'lainnya',
				phone,
				description: description || null
			})
			.returning();

		// Create order
		const [order] = await db
			.insert(orders)
			.values({
				customer_id: customer.id,
				template_name: 'Warung Makan',
				plan,
				plan_price: planPrice || 500000,
				domain_preference: hasCustomDomain ? domainPreference : null,
				status: 'baru',
				notes: notes || null
			})
			.returning();

		// Create QRIS payment
		let qrCodeUrl = '';
		try {
			const qrisResult = await createQRIS(order.id, planPrice || 500000, {
				name,
				business_name: businessName
			});
			qrCodeUrl = qrisResult.qrCodeUrl;
		} catch (qrisError) {
			console.error('QRIS creation failed:', qrisError);
			// Still return the order even if QRIS fails
			return json({
				success: true,
				orderId: order.id,
				qrCodeUrl: '',
				warning: 'Pesanan tersimpan, tapi gagal buat QRIS'
			});
		}

		return json({
			success: true,
			orderId: order.id,
			qrCodeUrl
		});
	} catch (error) {
		console.error('Order creation error:', error);
		return json({ error: 'Gagal membuat pesanan. Silakan coba lagi.' }, { status: 500});
	}
}
