<script lang="ts">
	import { goto } from '$app/navigation';
	import { formatRupiah, getPlanPrice } from '$lib/utils.js';

	let name = $state('');
	let businessName = $state('');
	let businessType = $state('kuliner');
	let description = $state('');
	let phone = $state('');
	let plan = $state('basic');
	let hasCustomDomain = $state(false);
	let domainPreference = $state('');
	let notes = $state('');

	let loading = $state(false);
	let error = $state('');
	let success = $state(false);
	let qrCodeUrl = $state('');
	let orderId = $state('');

	const businessTypes = [
		{ value: 'kuliner', label: 'Kuliner / Makanan & Minuman' },
		{ value: 'toko', label: 'Toko Online' },
		{ value: 'jasa', label: 'Jasa' },
		{ value: 'lainnya', label: 'Lainnya' }
	];

	const plans = [
		{ value: 'basic', label: 'Basic', desc: '1 halaman, 1 revisi' },
		{ value: 'standard', label: 'Standard', desc: '3 halaman, 3 revisi' },
		{ value: 'premium', label: 'Premium', desc: '5 halaman, revisi tanpa batas' }
	];

	const selectedPrice = $derived(getPlanPrice(plan));

	async function submitOrder() {
		loading = true;
		error = '';

		try {
			const response = await fetch('/api/order', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name,
					businessName,
					businessType,
					description,
					phone,
					plan,
					planPrice: selectedPrice,
					hasCustomDomain,
					domainPreference: hasCustomDomain ? domainPreference : '',
					notes
				})
			});

			const data = await response.json();

			if (!response.ok) {
				throw new Error(data.error || 'Gagal membuat pesanan');
			}

			if (data.qrCodeUrl) {
				orderId = data.orderId;
				qrCodeUrl = data.qrCodeUrl;
				success = true;
			} else {
				// QRIS creation failed but order was saved
				orderId = data.orderId;
				error =
					'Pesanan tersimpan, tetapi gagal membuat QRIS. Kami akan hubungi Anda via WhatsApp.';
			}
		} catch (e: unknown) {
			error = e instanceof Error ? e.message : 'Terjadi kesalahan. Silakan coba lagi.';
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head>
	<title>Pesan Website — DigitalkanUsahamu</title>
</svelte:head>

<div class="min-h-screen bg-gray-50 py-12 px-4">
	<div class="max-w-2xl mx-auto">
		<!-- Header -->
		<div class="text-center mb-8">
			<a href="/" class="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
				← Kembali ke Beranda
			</a>
			<h1 class="text-3xl font-bold text-gray-900 mt-4">Formulir Pemesanan</h1>
			<p class="text-gray-600 mt-2">Isi data di bawah, lalu bayar via QRIS.</p>
		</div>

		{#if success}
			<!-- Success state: show QR code -->
			<div class="bg-white rounded-2xl shadow-lg p-8 text-center">
				<div class="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
					<svg class="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
					</svg>
				</div>
				<h2 class="text-2xl font-bold text-gray-900 mb-2">Pesanan Berhasil!</h2>
				<p class="text-gray-600 mb-6">
					Scan kode QR di bawah untuk melakukan pembayaran sebesar
					<strong>{formatRupiah(selectedPrice)}</strong>.
				</p>

				{#if qrCodeUrl}
					<div class="bg-white border-2 border-gray-200 rounded-xl p-4 inline-block mb-6">
						<img src={qrCodeUrl} alt="QRIS Code" class="w-64 h-64" />
					</div>
				{:else}
					<div class="bg-gray-100 rounded-xl p-8 inline-block mb-6">
						<p class="text-gray-500">QR Code akan muncul di sini</p>
					</div>
				{/if}

				<div class="bg-amber-50 border border-amber-200 rounded-xl p-4 text-left text-sm text-amber-800">
					<p class="font-semibold mb-1">📌 Instruksi Pembayaran:</p>
					<ol class="list-decimal list-inside space-y-1">
						<li>Buka aplikasi e-wallet (GoPay, OVO, Dana, dll)</li>
						<li>Scan kode QR di atas</li>
						<li>Konfirmasi pembayaran</li>
						<li>Website kamu akan dibuat dalam 1-3 hari</li>
					</ol>
				</div>

				<p class="text-sm text-gray-500 mt-6">
					Nomor pesanan: <code class="bg-gray-100 px-2 py-1 rounded">{orderId}</code>
				</p>
			</div>
		{:else}
			<!-- Order form -->
			<form
				class="bg-white rounded-2xl shadow-lg p-6 md:p-8"
				onsubmit={(e) => {
					e.preventDefault();
					submitOrder();
				}}
			>
				{#if error}
					<div class="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6 text-sm">
						{error}
					</div>
				{/if}

				<div class="space-y-5">
					<!-- Nama Lengkap -->
					<div>
						<label for="name" class="block text-sm font-medium text-gray-700 mb-1">
							Nama Lengkap <span class="text-red-500">*</span>
						</label>
						<input
							type="text"
							id="name"
							bind:value={name}
							required
							placeholder="Masukkan nama lengkap"
							class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
						/>
					</div>

					<!-- Nama Bisnis -->
					<div>
						<label for="businessName" class="block text-sm font-medium text-gray-700 mb-1">
							Nama Bisnis <span class="text-red-500">*</span>
						</label>
						<input
							type="text"
							id="businessName"
							bind:value={businessName}
							required
							placeholder="Contoh: Warung Makan Pak Jayen"
							class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
						/>
					</div>

					<!-- Jenis Bisnis -->
					<div>
						<label for="businessType" class="block text-sm font-medium text-gray-700 mb-1">
							Jenis Bisnis
						</label>
						<select
							id="businessType"
							bind:value={businessType}
							class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition bg-white"
						>
							{#each businessTypes as type}
								<option value={type.value}>{type.label}</option>
							{/each}
						</select>
					</div>

					<!-- Deskripsi Singkat -->
					<div>
						<label for="description" class="block text-sm font-medium text-gray-700 mb-1">
							Deskripsi Singkat
						</label>
						<textarea
							id="description"
							bind:value={description}
							rows="3"
							placeholder="Ceritakan bisnis kamu..."
							class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition resize-none"
						></textarea>
					</div>

					<!-- Nomor WhatsApp -->
					<div>
						<label for="phone" class="block text-sm font-medium text-gray-700 mb-1">
							Nomor WhatsApp <span class="text-red-500">*</span>
						</label>
						<input
							type="tel"
							id="phone"
							bind:value={phone}
							required
							placeholder="Contoh: 081234567890"
							class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
						/>
					</div>

					<!-- Paket -->
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-3">
							Pilih Paket <span class="text-red-500">*</span>
						</label>
						<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
							{#each plans as p}
								<label
									class="relative flex flex-col p-4 border-2 rounded-xl cursor-pointer transition {plan === p.value
										? 'border-emerald-500 bg-emerald-50'
										: 'border-gray-200 hover:border-gray-300'}"
								>
									<input
										type="radio"
										name="plan"
										value={p.value}
										bind:group={plan}
										class="sr-only"
									/>
									<span class="font-semibold text-gray-900">{p.label}</span>
									<span class="text-sm text-gray-500">{p.desc}</span>
									<span class="text-emerald-600 font-bold mt-1">{formatRupiah(getPlanPrice(p.value))}</span>
								</label>
							{/each}
						</div>
					</div>

					<!-- Custom domain -->
					<div>
						<label class="flex items-center gap-3 cursor-pointer">
							<input
								type="checkbox"
								bind:checked={hasCustomDomain}
								class="w-5 h-5 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
							/>
							<span class="text-sm text-gray-700">Saya punya domain sendiri</span>
						</label>
						{#if hasCustomDomain}
							<input
								type="text"
								bind:value={domainPreference}
								placeholder="Contoh: warung-makan.com"
								class="mt-2 w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
							/>
						{/if}
					</div>

					<!-- Catatan tambahan -->
					<div>
						<label for="notes" class="block text-sm font-medium text-gray-700 mb-1">
							Catatan Tambahan
						</label>
						<textarea
							id="notes"
							bind:value={notes}
							rows="2"
							placeholder="Permintaan khusus, referensi website, dll (opsional)"
							class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition resize-none"
						></textarea>
					</div>
				</div>

				<!-- Submit -->
				<button
					type="submit"
					disabled={loading}
					class="w-full mt-8 bg-emerald-600 text-white font-semibold py-4 rounded-xl hover:bg-emerald-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
				>
					{loading ? 'Memproses...' : `Pesan Sekarang — ${formatRupiah(selectedPrice)}`}
				</button>

				<p class="text-xs text-gray-500 text-center mt-4">
					Dengan memesan, Anda setuju bahwa kami akan menghubungi Anda via WhatsApp untuk proses lebih lanjut.
				</p>
			</form>
		{/if}
	</div>
</div>
