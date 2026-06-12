<script lang="ts">
	import { formatRupiah } from '$lib/utils.js';
	import config from '../data/site-config.js';

	let { pricing } = config;
</script>

<section id="pricing" class="py-16 md:py-24 bg-white">
	<div class="max-w-5xl mx-auto px-4">
		<div class="text-center mb-12">
			<h2 class="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
				Paket Harga
			</h2>
			<p class="text-gray-600 max-w-xl mx-auto">
				Pilih paket yang sesuai kebutuhan bisnis kamu. Semua pakai pembayaran QRIS.
			</p>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
			{#each pricing as plan}
				<div
					class="relative rounded-2xl p-6 border-2 transition hover:shadow-lg {plan.highlighted
						? 'border-emerald-500 bg-emerald-50 shadow-md'
						: 'border-gray-200 bg-white'}"
				>
					{#if plan.highlighted}
						<div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
							PALING POPULER
						</div>
					{/if}

					<h3 class="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
					<div class="text-3xl font-bold text-gray-900 mb-4">
						{formatRupiah(plan.price)}
					</div>
					<p class="text-sm text-gray-500 mb-6">Sekali bayar</p>

					<ul class="space-y-3 mb-8">
						{#each plan.features as feature}
							<li class="flex items-start gap-3 text-sm">
								<svg class="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
									<path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
								</svg>
								<span class="text-gray-700">{feature}</span>
							</li>
						{/each}
					</ul>

					<a
						href="/order"
						class="block text-center font-semibold py-3 px-6 rounded-xl transition {plan.highlighted
							? 'bg-emerald-600 text-white hover:bg-emerald-700'
							: 'bg-gray-100 text-gray-800 hover:bg-gray-200'}"
					>
						Pilih {plan.name}
					</a>
				</div>
			{/each}
		</div>

		<p class="text-center text-sm text-gray-500 mt-8">
			Sembilan semua paket: pembayaran via QRIS (GoPay, BCA, ShopeePay, dll)
		</p>
	</div>
</section>
