import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const customers = sqliteTable('customers', {
	id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
	name: text('name').notNull(),
	business_name: text('business_name').notNull(),
	business_type: text('business_type').notNull(),
	email: text('email'),
	phone: text('phone').notNull(),
	description: text('description'),
	created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});

export const orders = sqliteTable('orders', {
	id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
	customer_id: text('customer_id')
		.notNull()
		.references(() => customers.id),
	template_name: text('template_name').notNull().default('Warung Makan'),
	plan: text('plan').notNull(), // basic, standard, premium
	plan_price: integer('plan_price').notNull(), // in IDR
	domain_preference: text('domain_preference'),
	status: text('status').notNull().default('baru'), // baru, proses, selesai, dibatalkan
	notes: text('notes'),
	created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
	updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});

export const payments = sqliteTable('payments', {
	id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
	order_id: text('order_id')
		.notNull()
		.references(() => orders.id),
	amount_idr: integer('amount_idr').notNull(),
	qris_transaction_id: text('qris_transaction_id'),
	payment_status: text('payment_status').notNull().default('pending'), // pending, paid, expired, failed
	paid_at: integer('paid_at', { mode: 'timestamp' }),
	created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});
