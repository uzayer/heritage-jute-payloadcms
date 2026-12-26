import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`payload_llm_instructions\` (
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`entity_slug\` text NOT NULL,
  	\`entity_type\` text NOT NULL,
  	\`additional_instructions\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_llm_instructions_entity_slug_idx\` ON \`payload_llm_instructions\` (\`entity_slug\`);`)
  await db.run(sql`CREATE INDEX \`payload_llm_instructions_updated_at_idx\` ON \`payload_llm_instructions\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_llm_instructions_created_at_idx\` ON \`payload_llm_instructions\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_llm_instructions_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` text NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_llm_instructions\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_llm_instructions_rels_order_idx\` ON \`payload_llm_instructions_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_llm_instructions_rels_parent_idx\` ON \`payload_llm_instructions_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_llm_instructions_rels_path_idx\` ON \`payload_llm_instructions_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_llm_instructions_rels_users_id_idx\` ON \`payload_llm_instructions_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_jobs_stats\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`stats\` text,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`DROP TABLE \`payload_folders_folder_type\`;`)
  await db.run(sql`DROP INDEX \`payload_jobs_processing_idx\`;`)
  await db.run(sql`ALTER TABLE \`payload_jobs\` ADD \`meta\` text;`)
  await db.run(sql`ALTER TABLE \`payload_jobs\` ADD \`processing_until\` text;`)
  await db.run(sql`ALTER TABLE \`payload_jobs\` ADD \`processing_token\` text;`)
  await db.run(sql`ALTER TABLE \`payload_jobs\` ADD \`concurrency_key\` text;`)
  await db.run(sql`CREATE INDEX \`payload_jobs_processing_until_idx\` ON \`payload_jobs\` (\`processing_until\`);`)
  await db.run(sql`CREATE INDEX \`payload_jobs_concurrency_key_idx\` ON \`payload_jobs\` (\`concurrency_key\`);`)
  await db.run(sql`ALTER TABLE \`payload_jobs\` DROP COLUMN \`processing\`;`)
  await db.run(sql`DROP INDEX \`payload_folders_name_idx\`;`)
  // Hand-edited: Drizzle's copy also selected `parent_task_slug` and `parent_task_i_d`, which the old
  // table does not have. Existing log rows are kept, with those two columns left null.
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_payload_jobs_log\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`executed_at\` text NOT NULL,
  	\`completed_at\` text NOT NULL,
  	\`task_slug\` text NOT NULL,
  	\`task_i_d\` text NOT NULL,
  	\`input\` text NOT NULL,
  	\`output\` text,
  	\`state\` text NOT NULL,
  	\`error\` text,
  	\`parent_task_slug\` text,
  	\`parent_task_i_d\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`payload_jobs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_payload_jobs_log\`("_order", "_parent_id", "id", "executed_at", "completed_at", "task_slug", "task_i_d", "input", "output", "state", "error", "_uuid") SELECT "_order", "_parent_id", "id", "executed_at", "completed_at", "task_slug", "task_i_d", "input", "output", "state", "error", "_uuid" FROM \`payload_jobs_log\`;`)
  await db.run(sql`DROP TABLE \`payload_jobs_log\`;`)
  await db.run(sql`ALTER TABLE \`__new_payload_jobs_log\` RENAME TO \`payload_jobs_log\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`payload_jobs_log_order_idx\` ON \`payload_jobs_log\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`payload_jobs_log_parent_id_idx\` ON \`payload_jobs_log\` (\`_parent_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`payload_jobs_log_parent_uuid_idx\` ON \`payload_jobs_log\` (\`_parent_id\`,\`_uuid\`);`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`prefix\` text DEFAULT '';`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`_objectkey\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`_stored\` integer;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`_transforms\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`original_filename\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`original_url\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`original_mime_type\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`original_filesize\` numeric;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`original_width\` numeric;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`original_height\` numeric;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`original_prefix\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`original__objectkey\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`original__stored\` integer;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_thumbnail_prefix\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_thumbnail__objectkey\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_thumbnail__stored\` integer;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_square_prefix\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_square__objectkey\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_square__stored\` integer;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_small_prefix\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_small__objectkey\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_small__stored\` integer;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_medium_prefix\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_medium__objectkey\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_medium__stored\` integer;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_large_prefix\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_large__objectkey\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_large__stored\` integer;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_xlarge_prefix\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_xlarge__objectkey\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_xlarge__stored\` integer;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_og_prefix\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_og__objectkey\` text;`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`variants_og__stored\` integer;`)
  await db.run(sql`CREATE INDEX \`media_original_original_filename_idx\` ON \`media\` (\`original_filename\`);`)
  await db.run(sql`ALTER TABLE \`users_sessions\` ADD \`refresh_count\` numeric;`)
  await db.run(sql`ALTER TABLE \`users_sessions\` ADD \`refreshed_at\` text;`)
  await db.run(sql`ALTER TABLE \`users_sessions\` ADD \`label\` text;`)
  await db.run(sql`ALTER TABLE \`users_sessions\` ADD \`type\` text;`)
  await db.run(sql`ALTER TABLE \`users_sessions\` ADD \`metadata\` text;`)
  await db.run(sql`ALTER TABLE \`users\` ADD \`reset_password_requested_at\` text;`)
  await db.run(sql`ALTER TABLE \`posts\` DROP COLUMN \`generate_slug\`;`)
  await db.run(sql`ALTER TABLE \`_posts_v\` DROP COLUMN \`version_generate_slug\`;`)
  await db.run(sql`ALTER TABLE \`products\` DROP COLUMN \`generate_slug\`;`)
  await db.run(sql`ALTER TABLE \`_products_v\` DROP COLUMN \`version_generate_slug\`;`)
  await db.run(sql`ALTER TABLE \`product_categories\` DROP COLUMN \`generate_slug\`;`)
  await db.run(sql`ALTER TABLE \`categories\` DROP COLUMN \`generate_slug\`;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`payload_folders_folder_type\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_folders\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_folders_folder_type_order_idx\` ON \`payload_folders_folder_type\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_folders_folder_type_parent_idx\` ON \`payload_folders_folder_type\` (\`parent_id\`);`)
  await db.run(sql`DROP TABLE \`payload_llm_instructions\`;`)
  await db.run(sql`DROP TABLE \`payload_llm_instructions_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_jobs_stats\`;`)
  await db.run(sql`DROP INDEX \`media_original_original_filename_idx\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`prefix\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`_objectkey\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`_stored\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`_transforms\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`original_filename\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`original_url\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`original_mime_type\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`original_filesize\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`original_width\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`original_height\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`original_prefix\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`original__objectkey\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`original__stored\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_thumbnail_prefix\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_thumbnail__objectkey\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_thumbnail__stored\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_square_prefix\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_square__objectkey\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_square__stored\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_small_prefix\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_small__objectkey\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_small__stored\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_medium_prefix\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_medium__objectkey\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_medium__stored\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_large_prefix\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_large__objectkey\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_large__stored\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_xlarge_prefix\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_xlarge__objectkey\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_xlarge__stored\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_og_prefix\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_og__objectkey\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`variants_og__stored\`;`)
  await db.run(sql`DROP INDEX \`payload_jobs_processing_until_idx\`;`)
  await db.run(sql`DROP INDEX \`payload_jobs_concurrency_key_idx\`;`)
  await db.run(sql`ALTER TABLE \`payload_jobs\` ADD \`processing\` integer DEFAULT false;`)
  await db.run(sql`CREATE INDEX \`payload_jobs_processing_idx\` ON \`payload_jobs\` (\`processing\`);`)
  await db.run(sql`ALTER TABLE \`payload_jobs\` DROP COLUMN \`meta\`;`)
  await db.run(sql`ALTER TABLE \`payload_jobs\` DROP COLUMN \`processing_until\`;`)
  await db.run(sql`ALTER TABLE \`payload_jobs\` DROP COLUMN \`processing_token\`;`)
  await db.run(sql`ALTER TABLE \`payload_jobs\` DROP COLUMN \`concurrency_key\`;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_payload_jobs_log\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`executed_at\` text NOT NULL,
  	\`completed_at\` text NOT NULL,
  	\`task_slug\` text NOT NULL,
  	\`task_i_d\` text NOT NULL,
  	\`input\` text,
  	\`output\` text,
  	\`state\` text NOT NULL,
  	\`error\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`payload_jobs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_payload_jobs_log\`("_order", "_parent_id", "id", "executed_at", "completed_at", "task_slug", "task_i_d", "input", "output", "state", "error", "_uuid") SELECT "_order", "_parent_id", "id", "executed_at", "completed_at", "task_slug", "task_i_d", "input", "output", "state", "error", "_uuid" FROM \`payload_jobs_log\`;`)
  await db.run(sql`DROP TABLE \`payload_jobs_log\`;`)
  await db.run(sql`ALTER TABLE \`__new_payload_jobs_log\` RENAME TO \`payload_jobs_log\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`payload_jobs_log_order_idx\` ON \`payload_jobs_log\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`payload_jobs_log_parent_id_idx\` ON \`payload_jobs_log\` (\`_parent_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`payload_jobs_log_parent_uuid_idx\` ON \`payload_jobs_log\` (\`_parent_id\`,\`_uuid\`);`)
  await db.run(sql`ALTER TABLE \`posts\` ADD \`generate_slug\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`_posts_v\` ADD \`version_generate_slug\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`generate_slug\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`_products_v\` ADD \`version_generate_slug\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`product_categories\` ADD \`generate_slug\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`categories\` ADD \`generate_slug\` integer DEFAULT true;`)
  await db.run(sql`CREATE INDEX \`payload_folders_name_idx\` ON \`payload_folders\` (\`name\`);`)
  await db.run(sql`ALTER TABLE \`users_sessions\` DROP COLUMN \`refresh_count\`;`)
  await db.run(sql`ALTER TABLE \`users_sessions\` DROP COLUMN \`refreshed_at\`;`)
  await db.run(sql`ALTER TABLE \`users_sessions\` DROP COLUMN \`label\`;`)
  await db.run(sql`ALTER TABLE \`users_sessions\` DROP COLUMN \`type\`;`)
  await db.run(sql`ALTER TABLE \`users_sessions\` DROP COLUMN \`metadata\`;`)
  await db.run(sql`ALTER TABLE \`users\` DROP COLUMN \`reset_password_requested_at\`;`)
}
