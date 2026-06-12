<script lang="ts">
	import { onMount } from 'svelte';
	import { formatRupiah, buildWhatsAppLink } from '$lib/utils.js';
	import { goto } from '$app/navigation';

	interface Customer {
		id: string;
		name: string;
		business_name: string;
		business_type: string;
		phone: string;
	}

	interface Payment {
		id: string;
		amount_idr: number;
		payment_status: string;
	}

	interface Order {
		id: string;
		template_name: string;
		plan: string;
		plan_price: number;
		status: string;
		notes: string | null;
		created_at: Date;
		customer: Customer;
		payment: Payment | null;
	}

	interface Stats {
		total: number;
		baru: number;
		proses: number;
		selesai: number;
		revenue: number;
	}

	let orders = $state<Order[]>([]);
	let stats = $state<Stats | null>(null);
	let loading = $state(true);
	let error = $state('');
	let filterStatus = $state('all');

	onMount(async () => {
		const password = sessionStorage.getItem('adminPassword');
		if (!password) {
			goto('/admin/login');
			return;
		}

		await fetchOrders(password);
	});

	async function fetchOrders(password: string) {
		loading = true;
		error = '';

		try {
			const url = filterStatus === 'all' ? '/api/admin' : `/api/admin?status=${filterStatus}`;
			const response = await fetch(url, {
				headers: { Authorization: `Bearer ${password}` }
			});

			if (response.status === 401) {
				sessionStorage.removeItem('adminPassword');
				goto('/admin/login');
				return;
			}

			if (!response.ok) {
				throw new Error('Gagal mengambil data');
			}

			const data = await response.json();
			orders = data.orders;
			stats = data.stats;
		} catch (e: unknown) {
			error = e instanceof Error ? e.message : 'Gagal mengambil data';
		} finally {
			loading = false;
		}
	}

	async function updateStatus(orderId: string, newStatus: string) {
		const password = sessionStorage.getItem('adminPassword');
		if (!password) return;

		try {
			const response = await fetch('/api/admin', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${password}`
				},
				body: JSON.stringify({ orderId, status: newStatus })
			});

			if (response.ok) {
				await fetchOrders(password);
			}
		} catch {
			error = 'Gagal update status';
		}
	}

	function logout() {
		sessionStorage.removeItem('adminPassword');
		goto('/admin/login');
	}

	function statusColor(status: string): string {
		switch (status) {
			case 'baru':
				return 'bg-blue-100 text-blue-800';
			case 'proses':
				return 'bg-yellow-100 text-yellow-800';
			case 'selesai':
				return 'bg-green-100 text-green-800';
			case 'dibatalkan':
				return 'bg-red-100 text-red-800';
			default:
				return 'bg-gray-100 text-gray-800';
		}
	}

	function statusLabel(status: string): string {
		switch (status) {
			case 'baru':
				return 'Baru';
			case 'proses':
				return 'Proses';
			case 'selesai':
				return 'Selesai';
			case 'dibatalkan':
				return 'Dibatalkan';
			default:
				return status;
		}
	}

	const filteredOrders = $derived(
		filterStatus === 'all' ? orders : orders.filter((o) => o.status === filterStatus)
	);
</script>

<svelte:head>
	<title>Admin Dashboard — DigitalkanUsahamu</title>
</svelte:head>

<div class="min-h-screen bg-gray-100">
	<!-- Top bar -->
	<header class="bg-white shadow-sm border-b border-gray-200">
		<div class="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
			<div>
				<h1 class="text-xl font-bold text-gray-900">DigitalkanUsahamu</h1>
				<p class="text-sm text-gray-500">Admin Dashboard</p>
			</div>
			<button
				onclick={logout}
				class="text-sm text-gray-500 hover:text-gray-700"
			>
				Keluar
			</button>
		</div>
	</header>

	<main class="max-w-7xl mx-auto px-4 py-8">
		{#if loading}
			<div class="text-center py-12">
				<div class="inline-block w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
				<p class="text-gray-500 mt-4">Memuat data...</p>
			</div>
		{:else if error}
			<div class="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-center">
				{error}
			</div>
		{:else}
			<!-- Stats -->
			{#if stats}
				<div class="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
					<div class="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
						<p class="text-sm text-gray-500">Total Pesanan</p>
						<p class="text-2xl font-bold text-gray-900">{stats.total}</p>
					</div>
					<div class="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
						<p class="text-sm text-gray-500">Baru</p>
						<p class="text-2xl font-bold text-blue-600">{stats.baru}</p>
					</div>
					<div class="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
						<p class="text-sm text-gray-500">Proses</p>
						<p class="text-2xl font-bold text-yellow-600">{stats.proses}</p>
					</div>
					<div class="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
						<p class="text-sm text-gray-500">Selesai</p>
						<p class="text-2xl font-bold text-green-600">{stats.selesai}</p>
					</div>
					<div class="bg-white rounded-xl p-4 shadow-sm border border-gray-200 col-span-2 md:col-span-1">
						<p class="text-sm text-gray-500">Pendapatan</p>
						<p class="text-2xl font-bold text-emerald-600">{formatRupiah(stats.revenue)}</p>
					</div>
				</div>
			{/if}

			<!-- Filter -->
			<div class="flex gap-2 mb-6 flex-wrap">
				{#each [{ value: 'all', label: 'Semua' }, { value: 'baru', label: 'Baru' }, { value: 'proses', label: 'Proses' }, { value: 'selesai', label: 'Selesai' }] as f}
					<button
						onclick={() => {
							filterStatus = f.value;
							const password = sessionStorage.getItem('adminPassword');
							if (password) fetchOrders(password);
						}}
						class="px-4 py-2 rounded-lg text-sm font-medium transition {filterStatus === f.value
							? 'bg-emerald-600 text-white'
							: 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}"
					>
						{f.label}
					</button>
				{/each}
			</div>

			<!-- Orders list -->
			{#if filteredOrders.length === 0}
				<div class="bg-white rounded-xl p-12 text-center border border-gray-200">
					<p class="text-gray-500">Belum ada pesanan</p>
				</div>
			{:else}
				<div class="space-y-4">
					{#each filteredOrders as order (order.id)}
						<div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
							<div class="p-4 md:p-6">
								<div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
									<div class="flex-1">
										<div class="flex items-center gap-3 mb-2">
											<h3 class="font-semibold text-gray-900">{order.customer.business_name}</h3>
											<span class="px-2 py-0.5 rounded-full text-xs font-medium {statusColor(order.status)}">
												{statusLabel(order.status)}
											</span>
											{#if order.payment}
												<span class="px-2 py-0.5 rounded-full text-xs font-medium {order.payment.payment_status === 'paid'
													? 'bg-green-100 text-green-800'
													: 'bg-gray-100 text-gray-600'}">
													{order.payment.payment_status === 'paid' ? 'Lunas' : 'Pending'}
												</span>
											{/if}
										</div>
										<div class="text-sm text-gray-500 space-y-1">
											<p>👤 {order.customer.name} · 📱 {order.customer.phone}</p>
											<p>📦 {order.plan.charAt(0).toUpperCase() + order.plan.slice(1)} · 💰 {formatRupiah(order.plan_price)}</p>
											{#if order.notes}
												<p>📝 {order.notes}</p>
											{/if}
										</div>
									</div>

									<div class="flex items-center gap-2">
										<!-- WhatsApp link -->
										<a
											href={buildWhatsAppLink(order.customer.phone, `Halo ${order.customer.name}, pesanan website ${order.customer.business_name} sudah kami terima.`)}
											target="_blank"
											rel="noopener"
											class="p-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition"
											title="Chat WhatsApp"
										>
											<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
												<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
											</svg>
										</a>

										<!-- Status actions -->
										{#if order.status === 'baru'}
											<button
												onclick={() => updateStatus(order.id, 'proses')}
												class="px-3 py-2 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition text-sm font-medium"
											>
												Proses
											</button>
										{/if}
										{#if order.status === 'proses'}
											<button
												onclick={() => updateStatus(order.id, 'selesai')}
												class="px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition text-sm font-medium"
											>
												Selesai
											</button>
										{/if}
									</div>
								</div>
							</div>
						</div>
					{/each}
				</div>
			{/if}
		{/if}
	</main>
</div>
