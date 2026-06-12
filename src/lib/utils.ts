export function formatRupiah(amount: number): string {
	return new Intl.NumberFormat('id-ID', {
		style: 'currency',
		currency: 'IDR',
		minimumFractionDigits: 0,
		maximumFractionDigits: 0
	}).format(amount);
}

export function buildWhatsAppLink(phone: string, message: string): string {
	const clean = phone.replace(/[^0-9]/g, '');
	const encoded = encodeURIComponent(message);
	return clean ? `https://wa.me/${clean}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
}

export function getPlanPrice(plan: string): number {
	switch (plan) {
		case 'basic':
			return 500000;
		case 'standard':
			return 1000000;
		case 'premium':
			return 2000000;
		default:
			return 500000;
	}
}
