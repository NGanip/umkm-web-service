import { json } from '@sveltejs/kit';
import { handleXenditWebhook } from '$lib/server/xendit.js';

export async function POST({ request }) {
	try {
		const payload = await request.json();

		// Xends verification token (optional but recommended)
		const callbackToken = request.headers.get('x-callback-token');
		const expectedToken = process.env.XENDIT_WEBHOOK_TOKEN;

		if (expectedToken && callbackToken !== expectedToken) {
			return json({ error: 'Invalid webhook token' }, { status: 401 });
		}

		await handleXenditWebhook(payload);

		return json({ success: true });
	} catch (error) {
		console.error('Webhook error:', error);
		return json({ error: 'Webhook processing failed' }, { status: 500 });
	}
}
