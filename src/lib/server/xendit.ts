import { db } from './db/index.js';
import { payments } from './db/schema.js';
import { eq } from 'drizzle-orm';

interface QRISResult {
	qrCodeUrl: string;
	transactionId: string;
	expiresAt: Date;
}

export async function createQRIS(
	orderId: string,
	amount: number,
	customerInfo: { name: string; business_name: string }
): Promise<QRISResult> {
	const apiKey = process.env.XENDIT_API_KEY;

	if (!apiKey) {
		throw new Error('XENDIT_API_KEY is not set');
	}

	const externalId = `order-${orderId}-${Date.now()}`;

	// Create QRIS via Xendit API
	const response = await fetch('https://api.xendit.co/qr_codes', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Authorization: `Basic ${Buffer.from(apiKey + ':').toString('base64')}`,
			'api-version': '2022-07-31'
		},
		body: JSON.stringify({
			external_id: externalId,
			type: 'DYNAMIC',
			callback_virtual_account_id: '',
			qr_string: '',
			amount,
			customer: {
				given_names: customerInfo.name,
				email: ''
			}
		})
	});

	if (!response.ok) {
		const errorText = await response.text();
		throw new Error(`Xendit QRIS error: ${response.status} ${errorText}`);
	}

	const data = await response.json();

	// Store payment record
	await db.insert(payments).values({
		order_id: orderId,
		amount_idr: amount,
		qris_transaction_id: data.id,
		payment_status: 'pending'
	});

	return {
		qrCodeUrl: data.qr_string || data.qr_code?.qr_string || '',
		transactionId: data.id,
		expiresAt: new Date(data.expires_at || Date.now() + 24 * 60 * 60 * 1000)
	};
}

export async function handleXenditWebhook(payload: {
	id: string;
	external_id: string;
	status: string;
	amount?: number;
}): Promise<void> {
	const { id, status } = payload;

	if (status === 'COMPLETED' || status === 'PAID') {
		// Update payment status
		await db
			.update(payments)
			.set({
				payment_status: 'paid',
				paid_at: new Date()
			})
			.where(eq(payments.qris_transaction_id, id));
	}
}
