const siteConfig = {
	businessName: 'DigitalkanUsahamu',
	tagline: 'Website untuk UMKM, Jadi Dalam 3 Hari',
	subheadline: 'Rp 500.000 — Rp 2.000.000. Tanpa ribet. Langsung pakai.',
	whatsappNumber: '6287774011964',
	whatsappMessage: 'Halo, saya ingin pesan website untuk bisnis saya',
	templates: [
		{
			name: 'Warung Makan',
			slug: 'warung-makan',
			category: 'F&B / Kuliner',
			features: [
				'Tampilan menu makanan & minuman',
				'Tombol pesan via WhatsApp',
				'Informasi kontak & lokasi',
				'Responsif di semua perangkat'
			]
		}
	],
	pricing: [
		{
			name: 'Basic',
			price: 500000,
			features: [
				'1 halaman website',
				'Template Warung Makan',
				'Tombol WhatsApp',
				'1x revisi'
			],
			highlighted: false
		},
		{
			name: 'Standard',
			price: 1000000,
			features: [
				'3 halaman website',
				'Warna bisa disesuaikan',
				'Form kontak',
				'3x revisi'
			],
			highlighted: true
		},
		{
			name: 'Premium',
			price: 2000000,
			features: [
				'5 halaman website',
				'Custom domain',
				'SEO setup',
				'Revisi tanpa batas'
			],
			highlighted: false
		}
	],
	faq: [
		{
			question: 'Berapa lama website jadi?',
			answer: '1-3 hari kerja setelah pembayaran dikonfirmasi.'
		},
		{
			question: 'Apakah bisa revisi?',
			answer: 'Ya, sesuai paket yang dipilih. Basic 1x revisi, Standard 3x revisi, Premium tanpa batas.'
		},
		{
			question: 'Bagaimana cara bayar?',
			answer: 'Via QRIS — bisa pakai GoPay, BCA Mobile, ShopeePay, dan e-wallet lainnya.'
		},
		{
			question: 'Apakah ada biaya bulanan?',
			answer: 'Tidak, hanya sekali bayar. Kecuali jika Anda ingin custom domain sendiri.'
		},
		{
			question: 'Saya tidak paham teknologi, bisa?',
			answer: 'Tentu! Kami yang handle semua. Anda cukup kasih info bisnis, kami yang buatkan.'
		},
		{
			question: 'Bagaimana update konten?',
			answer: 'Via WhatsApp, kami yang bantu update konten website Anda.'
		}
	]
};

export default siteConfig;
