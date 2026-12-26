import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'
import { migrateSQLRowIDs } from '@payloadcms/db-sqlite/migration-utils'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await migrateSQLRowIDs({ db, plan: {
    "createStatements": [
      "CREATE TABLE `__payload_rows_1` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`title` text,\n\t`description` text,\n\t`icon` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_3` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`value` text,\n\t`suffix` text,\n\t`description_lead` text,\n\t`description_rest` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_5` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`title` text,\n\t`description` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_7` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`label` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_9` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`flag` text,\n\t`name` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `__payload_rows_7`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_11` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`question` text,\n\t`answer` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_13` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`value` text,\n\t`label` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_15` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`title` text,\n\t`content` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_17` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`image_id` integer,\n\t`_uuid` text,\n\tFOREIGN KEY (`image_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE set null,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_19` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`value` text,\n\t`label` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_21` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`title` text,\n\t`description` text,\n\t`icon` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_23` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`title` text,\n\t`description` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_25` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`value` text,\n\t`label` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_27` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`name` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `posts`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_29` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`paragraph` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `products`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_31` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`name` text,\n\t`description` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `products`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_33` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`label` text,\n\t`value` text,\n\t`highlight` integer DEFAULT false,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `__payload_rows_31`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_35` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`name` text,\n\t`description` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `products`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_37` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`label` text,\n\t`value` text,\n\t`highlight` integer DEFAULT false,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `__payload_rows_35`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_39` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`doc_id` integer,\n\t`url` text,\n\t`label` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`doc_id`) REFERENCES `categories`(`id`) ON UPDATE no action ON DELETE set null,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `categories`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_41` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`created_at` text,\n\t`expires_at` text NOT NULL,\n\t`_uuid` text NOT NULL,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_43` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`_path` text NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`name` text NOT NULL,\n\t`label` text,\n\t`width` numeric,\n\t`required` integer,\n\t`default_value` integer,\n\t`block_name` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `forms`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_45` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`_path` text NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`name` text NOT NULL,\n\t`label` text,\n\t`width` numeric,\n\t`required` integer,\n\t`block_name` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `forms`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_47` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`_path` text NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`name` text NOT NULL,\n\t`label` text,\n\t`width` numeric,\n\t`required` integer,\n\t`block_name` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `forms`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_49` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`_path` text NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`message` text,\n\t`block_name` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `forms`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_51` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`_path` text NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`name` text NOT NULL,\n\t`label` text,\n\t`width` numeric,\n\t`default_value` numeric,\n\t`required` integer,\n\t`block_name` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `forms`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_53` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`_path` text NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`name` text NOT NULL,\n\t`label` text,\n\t`width` numeric,\n\t`default_value` text,\n\t`placeholder` text,\n\t`required` integer,\n\t`block_name` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `forms`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_55` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`label` text NOT NULL,\n\t`value` text NOT NULL,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `__payload_rows_53`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_57` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`_path` text NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`name` text NOT NULL,\n\t`label` text,\n\t`width` numeric,\n\t`required` integer,\n\t`block_name` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `forms`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_59` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`_path` text NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`name` text NOT NULL,\n\t`label` text,\n\t`width` numeric,\n\t`default_value` text,\n\t`required` integer,\n\t`block_name` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `forms`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_61` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`_path` text NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`name` text NOT NULL,\n\t`label` text,\n\t`width` numeric,\n\t`default_value` text,\n\t`required` integer,\n\t`block_name` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `forms`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_63` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`email_to` text,\n\t`cc` text,\n\t`bcc` text,\n\t`reply_to` text,\n\t`email_from` text,\n\t`subject` text DEFAULT 'You''ve received a new message.' NOT NULL,\n\t`message` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `forms`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_65` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`field` text NOT NULL,\n\t`value` text NOT NULL,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `form_submissions`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_67` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`relation_to` text,\n\t`category_i_d` text,\n\t`title` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `search`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_69` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`executed_at` text NOT NULL,\n\t`completed_at` text NOT NULL,\n\t`task_slug` text NOT NULL,\n\t`task_i_d` text NOT NULL,\n\t`input` text,\n\t`output` text,\n\t`state` text NOT NULL,\n\t`error` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `payload_jobs`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_71` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`label` text NOT NULL,\n\t`url` text NOT NULL,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `header`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_73` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`label` text NOT NULL,\n\t`description` text,\n\t`url` text NOT NULL,\n\t`image_id` integer,\n\t`_uuid` text,\n\tFOREIGN KEY (`image_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE set null,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `__payload_rows_71`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_75` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`title` text NOT NULL,\n\t`url` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `header`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_77` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`label` text NOT NULL,\n\t`url` text NOT NULL,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `__payload_rows_75`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_79` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`heading` text NOT NULL,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `footer`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_81` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`label` text NOT NULL,\n\t`url` text NOT NULL,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `__payload_rows_79`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_83` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`network` text NOT NULL,\n\t`url` text NOT NULL,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `company`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_85` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`label` text NOT NULL,\n\t`value` text NOT NULL,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `company`(`id`) ON UPDATE no action ON DELETE cascade\n);\n"
    ],
    "dialect": "sqlite",
    "idType": "number",
    "indexStatements": [
      "CREATE INDEX `pages_home_product_range_items_order_idx` ON `pages_home_product_range_items` (`_order`);",
      "CREATE INDEX `pages_home_product_range_items_parent_id_idx` ON `pages_home_product_range_items` (`_parent_id`);",
      "CREATE UNIQUE INDEX `pages_home_product_range_items_parent_uuid_idx` ON `pages_home_product_range_items` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `pages_home_global_reach_stats_order_idx` ON `pages_home_global_reach_stats` (`_order`);",
      "CREATE INDEX `pages_home_global_reach_stats_parent_id_idx` ON `pages_home_global_reach_stats` (`_parent_id`);",
      "CREATE UNIQUE INDEX `pages_home_global_reach_stats_parent_uuid_idx` ON `pages_home_global_reach_stats` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `pages_home_compliance_items_order_idx` ON `pages_home_compliance_items` (`_order`);",
      "CREATE INDEX `pages_home_compliance_items_parent_id_idx` ON `pages_home_compliance_items` (`_parent_id`);",
      "CREATE UNIQUE INDEX `pages_home_compliance_items_parent_uuid_idx` ON `pages_home_compliance_items` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `pages_home_countries_regions_countries_order_idx` ON `pages_home_countries_regions_countries` (`_order`);",
      "CREATE INDEX `pages_home_countries_regions_countries_parent_id_idx` ON `pages_home_countries_regions_countries` (`_parent_id`);",
      "CREATE UNIQUE INDEX `pages_home_countries_regions_countries_parent_uuid_idx` ON `pages_home_countries_regions_countries` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `pages_home_countries_regions_order_idx` ON `pages_home_countries_regions` (`_order`);",
      "CREATE INDEX `pages_home_countries_regions_parent_id_idx` ON `pages_home_countries_regions` (`_parent_id`);",
      "CREATE UNIQUE INDEX `pages_home_countries_regions_parent_uuid_idx` ON `pages_home_countries_regions` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `pages_home_faqs_items_order_idx` ON `pages_home_faqs_items` (`_order`);",
      "CREATE INDEX `pages_home_faqs_items_parent_id_idx` ON `pages_home_faqs_items` (`_parent_id`);",
      "CREATE UNIQUE INDEX `pages_home_faqs_items_parent_uuid_idx` ON `pages_home_faqs_items` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `pages_about_intro_achievements_order_idx` ON `pages_about_intro_achievements` (`_order`);",
      "CREATE INDEX `pages_about_intro_achievements_parent_id_idx` ON `pages_about_intro_achievements` (`_parent_id`);",
      "CREATE UNIQUE INDEX `pages_about_intro_achievements_parent_uuid_idx` ON `pages_about_intro_achievements` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `pages_about_intro_sections_order_idx` ON `pages_about_intro_sections` (`_order`);",
      "CREATE INDEX `pages_about_intro_sections_parent_id_idx` ON `pages_about_intro_sections` (`_parent_id`);",
      "CREATE UNIQUE INDEX `pages_about_intro_sections_parent_uuid_idx` ON `pages_about_intro_sections` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `pages_about_gallery_images_order_idx` ON `pages_about_gallery_images` (`_order`);",
      "CREATE INDEX `pages_about_gallery_images_parent_id_idx` ON `pages_about_gallery_images` (`_parent_id`);",
      "CREATE INDEX `pages_about_gallery_images_image_idx` ON `pages_about_gallery_images` (`image_id`);",
      "CREATE UNIQUE INDEX `pages_about_gallery_images_parent_uuid_idx` ON `pages_about_gallery_images` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `pages_about_numbers_stats_order_idx` ON `pages_about_numbers_stats` (`_order`);",
      "CREATE INDEX `pages_about_numbers_stats_parent_id_idx` ON `pages_about_numbers_stats` (`_parent_id`);",
      "CREATE UNIQUE INDEX `pages_about_numbers_stats_parent_uuid_idx` ON `pages_about_numbers_stats` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `pages_about_reasons_items_order_idx` ON `pages_about_reasons_items` (`_order`);",
      "CREATE INDEX `pages_about_reasons_items_parent_id_idx` ON `pages_about_reasons_items` (`_parent_id`);",
      "CREATE UNIQUE INDEX `pages_about_reasons_items_parent_uuid_idx` ON `pages_about_reasons_items` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `pages_about_compliance_items_order_idx` ON `pages_about_compliance_items` (`_order`);",
      "CREATE INDEX `pages_about_compliance_items_parent_id_idx` ON `pages_about_compliance_items` (`_parent_id`);",
      "CREATE UNIQUE INDEX `pages_about_compliance_items_parent_uuid_idx` ON `pages_about_compliance_items` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `pages_contact_form_incoterms_order_idx` ON `pages_contact_form_incoterms` (`_order`);",
      "CREATE INDEX `pages_contact_form_incoterms_parent_id_idx` ON `pages_contact_form_incoterms` (`_parent_id`);",
      "CREATE UNIQUE INDEX `pages_contact_form_incoterms_parent_uuid_idx` ON `pages_contact_form_incoterms` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `posts_populated_authors_order_idx` ON `posts_populated_authors` (`_order`);",
      "CREATE INDEX `posts_populated_authors_parent_id_idx` ON `posts_populated_authors` (`_parent_id`);",
      "CREATE UNIQUE INDEX `posts_populated_authors_parent_uuid_idx` ON `posts_populated_authors` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `products_overview_order_idx` ON `products_overview` (`_order`);",
      "CREATE INDEX `products_overview_parent_id_idx` ON `products_overview` (`_parent_id`);",
      "CREATE UNIQUE INDEX `products_overview_parent_uuid_idx` ON `products_overview` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `products_specification_groups_specifications_order_idx` ON `products_specification_groups_specifications` (`_order`);",
      "CREATE INDEX `products_specification_groups_specifications_parent_id_idx` ON `products_specification_groups_specifications` (`_parent_id`);",
      "CREATE UNIQUE INDEX `products_specification_groups_specifications_parent_uuid_idx` ON `products_specification_groups_specifications` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `products_specification_groups_order_idx` ON `products_specification_groups` (`_order`);",
      "CREATE INDEX `products_specification_groups_parent_id_idx` ON `products_specification_groups` (`_parent_id`);",
      "CREATE UNIQUE INDEX `products_specification_groups_parent_uuid_idx` ON `products_specification_groups` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `products_variants_specifications_order_idx` ON `products_variants_specifications` (`_order`);",
      "CREATE INDEX `products_variants_specifications_parent_id_idx` ON `products_variants_specifications` (`_parent_id`);",
      "CREATE UNIQUE INDEX `products_variants_specifications_parent_uuid_idx` ON `products_variants_specifications` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `products_variants_order_idx` ON `products_variants` (`_order`);",
      "CREATE INDEX `products_variants_parent_id_idx` ON `products_variants` (`_parent_id`);",
      "CREATE UNIQUE INDEX `products_variants_parent_uuid_idx` ON `products_variants` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `categories_breadcrumbs_order_idx` ON `categories_breadcrumbs` (`_order`);",
      "CREATE INDEX `categories_breadcrumbs_parent_id_idx` ON `categories_breadcrumbs` (`_parent_id`);",
      "CREATE INDEX `categories_breadcrumbs_doc_idx` ON `categories_breadcrumbs` (`doc_id`);",
      "CREATE UNIQUE INDEX `categories_breadcrumbs_parent_uuid_idx` ON `categories_breadcrumbs` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `users_sessions_order_idx` ON `users_sessions` (`_order`);",
      "CREATE INDEX `users_sessions_parent_id_idx` ON `users_sessions` (`_parent_id`);",
      "CREATE UNIQUE INDEX `users_sessions_parent_uuid_idx` ON `users_sessions` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `forms_blocks_checkbox_order_idx` ON `forms_blocks_checkbox` (`_order`);",
      "CREATE INDEX `forms_blocks_checkbox_parent_id_idx` ON `forms_blocks_checkbox` (`_parent_id`);",
      "CREATE INDEX `forms_blocks_checkbox_path_idx` ON `forms_blocks_checkbox` (`_path`);",
      "CREATE INDEX `forms_blocks_country_order_idx` ON `forms_blocks_country` (`_order`);",
      "CREATE INDEX `forms_blocks_country_parent_id_idx` ON `forms_blocks_country` (`_parent_id`);",
      "CREATE INDEX `forms_blocks_country_path_idx` ON `forms_blocks_country` (`_path`);",
      "CREATE INDEX `forms_blocks_email_order_idx` ON `forms_blocks_email` (`_order`);",
      "CREATE INDEX `forms_blocks_email_parent_id_idx` ON `forms_blocks_email` (`_parent_id`);",
      "CREATE INDEX `forms_blocks_email_path_idx` ON `forms_blocks_email` (`_path`);",
      "CREATE INDEX `forms_blocks_message_order_idx` ON `forms_blocks_message` (`_order`);",
      "CREATE INDEX `forms_blocks_message_parent_id_idx` ON `forms_blocks_message` (`_parent_id`);",
      "CREATE INDEX `forms_blocks_message_path_idx` ON `forms_blocks_message` (`_path`);",
      "CREATE INDEX `forms_blocks_number_order_idx` ON `forms_blocks_number` (`_order`);",
      "CREATE INDEX `forms_blocks_number_parent_id_idx` ON `forms_blocks_number` (`_parent_id`);",
      "CREATE INDEX `forms_blocks_number_path_idx` ON `forms_blocks_number` (`_path`);",
      "CREATE INDEX `forms_blocks_select_options_order_idx` ON `forms_blocks_select_options` (`_order`);",
      "CREATE INDEX `forms_blocks_select_options_parent_id_idx` ON `forms_blocks_select_options` (`_parent_id`);",
      "CREATE UNIQUE INDEX `forms_blocks_select_options_parent_uuid_idx` ON `forms_blocks_select_options` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `forms_blocks_select_order_idx` ON `forms_blocks_select` (`_order`);",
      "CREATE INDEX `forms_blocks_select_parent_id_idx` ON `forms_blocks_select` (`_parent_id`);",
      "CREATE INDEX `forms_blocks_select_path_idx` ON `forms_blocks_select` (`_path`);",
      "CREATE INDEX `forms_blocks_state_order_idx` ON `forms_blocks_state` (`_order`);",
      "CREATE INDEX `forms_blocks_state_parent_id_idx` ON `forms_blocks_state` (`_parent_id`);",
      "CREATE INDEX `forms_blocks_state_path_idx` ON `forms_blocks_state` (`_path`);",
      "CREATE INDEX `forms_blocks_text_order_idx` ON `forms_blocks_text` (`_order`);",
      "CREATE INDEX `forms_blocks_text_parent_id_idx` ON `forms_blocks_text` (`_parent_id`);",
      "CREATE INDEX `forms_blocks_text_path_idx` ON `forms_blocks_text` (`_path`);",
      "CREATE INDEX `forms_blocks_textarea_order_idx` ON `forms_blocks_textarea` (`_order`);",
      "CREATE INDEX `forms_blocks_textarea_parent_id_idx` ON `forms_blocks_textarea` (`_parent_id`);",
      "CREATE INDEX `forms_blocks_textarea_path_idx` ON `forms_blocks_textarea` (`_path`);",
      "CREATE INDEX `forms_emails_order_idx` ON `forms_emails` (`_order`);",
      "CREATE INDEX `forms_emails_parent_id_idx` ON `forms_emails` (`_parent_id`);",
      "CREATE UNIQUE INDEX `forms_emails_parent_uuid_idx` ON `forms_emails` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `form_submissions_submission_data_order_idx` ON `form_submissions_submission_data` (`_order`);",
      "CREATE INDEX `form_submissions_submission_data_parent_id_idx` ON `form_submissions_submission_data` (`_parent_id`);",
      "CREATE UNIQUE INDEX `form_submissions_submission_data_parent_uuid_idx` ON `form_submissions_submission_data` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `search_categories_order_idx` ON `search_categories` (`_order`);",
      "CREATE INDEX `search_categories_parent_id_idx` ON `search_categories` (`_parent_id`);",
      "CREATE UNIQUE INDEX `search_categories_parent_uuid_idx` ON `search_categories` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `payload_jobs_log_order_idx` ON `payload_jobs_log` (`_order`);",
      "CREATE INDEX `payload_jobs_log_parent_id_idx` ON `payload_jobs_log` (`_parent_id`);",
      "CREATE UNIQUE INDEX `payload_jobs_log_parent_uuid_idx` ON `payload_jobs_log` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `header_nav_items_links_order_idx` ON `header_nav_items_links` (`_order`);",
      "CREATE INDEX `header_nav_items_links_parent_id_idx` ON `header_nav_items_links` (`_parent_id`);",
      "CREATE INDEX `header_nav_items_links_image_idx` ON `header_nav_items_links` (`image_id`);",
      "CREATE UNIQUE INDEX `header_nav_items_links_parent_uuid_idx` ON `header_nav_items_links` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `header_nav_items_order_idx` ON `header_nav_items` (`_order`);",
      "CREATE INDEX `header_nav_items_parent_id_idx` ON `header_nav_items` (`_parent_id`);",
      "CREATE UNIQUE INDEX `header_nav_items_parent_uuid_idx` ON `header_nav_items` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `header_mobile_groups_links_order_idx` ON `header_mobile_groups_links` (`_order`);",
      "CREATE INDEX `header_mobile_groups_links_parent_id_idx` ON `header_mobile_groups_links` (`_parent_id`);",
      "CREATE UNIQUE INDEX `header_mobile_groups_links_parent_uuid_idx` ON `header_mobile_groups_links` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `header_mobile_groups_order_idx` ON `header_mobile_groups` (`_order`);",
      "CREATE INDEX `header_mobile_groups_parent_id_idx` ON `header_mobile_groups` (`_parent_id`);",
      "CREATE UNIQUE INDEX `header_mobile_groups_parent_uuid_idx` ON `header_mobile_groups` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `footer_columns_links_order_idx` ON `footer_columns_links` (`_order`);",
      "CREATE INDEX `footer_columns_links_parent_id_idx` ON `footer_columns_links` (`_parent_id`);",
      "CREATE UNIQUE INDEX `footer_columns_links_parent_uuid_idx` ON `footer_columns_links` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `footer_columns_order_idx` ON `footer_columns` (`_order`);",
      "CREATE INDEX `footer_columns_parent_id_idx` ON `footer_columns` (`_parent_id`);",
      "CREATE UNIQUE INDEX `footer_columns_parent_uuid_idx` ON `footer_columns` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `company_social_links_order_idx` ON `company_social_links` (`_order`);",
      "CREATE INDEX `company_social_links_parent_id_idx` ON `company_social_links` (`_parent_id`);",
      "CREATE UNIQUE INDEX `company_social_links_parent_uuid_idx` ON `company_social_links` (`_parent_id`,`_uuid`);",
      "CREATE INDEX `company_trade_terms_order_idx` ON `company_trade_terms` (`_order`);",
      "CREATE INDEX `company_trade_terms_parent_id_idx` ON `company_trade_terms` (`_parent_id`);",
      "CREATE UNIQUE INDEX `company_trade_terms_parent_uuid_idx` ON `company_trade_terms` (`_parent_id`,`_uuid`);"
    ],
    "tables": [
      {
        "name": "pages_home_product_range_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "title",
          "description",
          "icon",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "pages_home_product_range_items",
        "knownIndexes": [
          "pages_home_product_range_items_order_idx",
          "pages_home_product_range_items_parent_id_idx"
        ],
        "mapping": "__payload_row_map_0",
        "serialColumns": [],
        "temporary": "__payload_rows_1"
      },
      {
        "name": "pages_home_global_reach_stats",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "value",
          "suffix",
          "description_lead",
          "description_rest",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "pages_home_global_reach_stats",
        "knownIndexes": [
          "pages_home_global_reach_stats_order_idx",
          "pages_home_global_reach_stats_parent_id_idx"
        ],
        "mapping": "__payload_row_map_2",
        "serialColumns": [],
        "temporary": "__payload_rows_3"
      },
      {
        "name": "pages_home_compliance_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "title",
          "description",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "pages_home_compliance_items",
        "knownIndexes": [
          "pages_home_compliance_items_order_idx",
          "pages_home_compliance_items_parent_id_idx"
        ],
        "mapping": "__payload_row_map_4",
        "serialColumns": [],
        "temporary": "__payload_rows_5"
      },
      {
        "name": "pages_home_countries_regions",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "label",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "pages_home_countries_regions",
        "knownIndexes": [
          "pages_home_countries_regions_order_idx",
          "pages_home_countries_regions_parent_id_idx"
        ],
        "mapping": "__payload_row_map_6",
        "serialColumns": [],
        "temporary": "__payload_rows_7"
      },
      {
        "name": "pages_home_countries_regions_countries",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "flag",
          "name",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "pages_home_countries_regions"
          }
        ],
        "key": "pages_home_countries_regions_countries",
        "knownIndexes": [
          "pages_home_countries_regions_countries_order_idx",
          "pages_home_countries_regions_countries_parent_id_idx"
        ],
        "mapping": "__payload_row_map_8",
        "serialColumns": [],
        "temporary": "__payload_rows_9"
      },
      {
        "name": "pages_home_faqs_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "question",
          "answer",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "pages_home_faqs_items",
        "knownIndexes": [
          "pages_home_faqs_items_order_idx",
          "pages_home_faqs_items_parent_id_idx"
        ],
        "mapping": "__payload_row_map_10",
        "serialColumns": [],
        "temporary": "__payload_rows_11"
      },
      {
        "name": "pages_about_intro_achievements",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "value",
          "label",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "pages_about_intro_achievements",
        "knownIndexes": [
          "pages_about_intro_achievements_order_idx",
          "pages_about_intro_achievements_parent_id_idx"
        ],
        "mapping": "__payload_row_map_12",
        "serialColumns": [],
        "temporary": "__payload_rows_13"
      },
      {
        "name": "pages_about_intro_sections",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "title",
          "content",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "pages_about_intro_sections",
        "knownIndexes": [
          "pages_about_intro_sections_order_idx",
          "pages_about_intro_sections_parent_id_idx"
        ],
        "mapping": "__payload_row_map_14",
        "serialColumns": [],
        "temporary": "__payload_rows_15"
      },
      {
        "name": "pages_about_gallery_images",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "image_id",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "pages_about_gallery_images",
        "knownIndexes": [
          "pages_about_gallery_images_order_idx",
          "pages_about_gallery_images_parent_id_idx",
          "pages_about_gallery_images_image_idx"
        ],
        "mapping": "__payload_row_map_16",
        "serialColumns": [],
        "temporary": "__payload_rows_17"
      },
      {
        "name": "pages_about_numbers_stats",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "value",
          "label",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "pages_about_numbers_stats",
        "knownIndexes": [
          "pages_about_numbers_stats_order_idx",
          "pages_about_numbers_stats_parent_id_idx"
        ],
        "mapping": "__payload_row_map_18",
        "serialColumns": [],
        "temporary": "__payload_rows_19"
      },
      {
        "name": "pages_about_reasons_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "title",
          "description",
          "icon",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "pages_about_reasons_items",
        "knownIndexes": [
          "pages_about_reasons_items_order_idx",
          "pages_about_reasons_items_parent_id_idx"
        ],
        "mapping": "__payload_row_map_20",
        "serialColumns": [],
        "temporary": "__payload_rows_21"
      },
      {
        "name": "pages_about_compliance_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "title",
          "description",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "pages_about_compliance_items",
        "knownIndexes": [
          "pages_about_compliance_items_order_idx",
          "pages_about_compliance_items_parent_id_idx"
        ],
        "mapping": "__payload_row_map_22",
        "serialColumns": [],
        "temporary": "__payload_rows_23"
      },
      {
        "name": "pages_contact_form_incoterms",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "value",
          "label",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "pages_contact_form_incoterms",
        "knownIndexes": [
          "pages_contact_form_incoterms_order_idx",
          "pages_contact_form_incoterms_parent_id_idx"
        ],
        "mapping": "__payload_row_map_24",
        "serialColumns": [],
        "temporary": "__payload_rows_25"
      },
      {
        "name": "posts_populated_authors",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "name",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "posts_populated_authors",
        "knownIndexes": [
          "posts_populated_authors_order_idx",
          "posts_populated_authors_parent_id_idx"
        ],
        "mapping": "__payload_row_map_26",
        "serialColumns": [],
        "temporary": "__payload_rows_27"
      },
      {
        "name": "products_overview",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "paragraph",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "products_overview",
        "knownIndexes": [
          "products_overview_order_idx",
          "products_overview_parent_id_idx"
        ],
        "mapping": "__payload_row_map_28",
        "serialColumns": [],
        "temporary": "__payload_rows_29"
      },
      {
        "name": "products_specification_groups",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "name",
          "description",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "products_specification_groups",
        "knownIndexes": [
          "products_specification_groups_order_idx",
          "products_specification_groups_parent_id_idx"
        ],
        "mapping": "__payload_row_map_30",
        "serialColumns": [],
        "temporary": "__payload_rows_31"
      },
      {
        "name": "products_specification_groups_specifications",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "label",
          "value",
          "highlight",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "products_specification_groups"
          }
        ],
        "key": "products_specification_groups_specifications",
        "knownIndexes": [
          "products_specification_groups_specifications_order_idx",
          "products_specification_groups_specifications_parent_id_idx"
        ],
        "mapping": "__payload_row_map_32",
        "serialColumns": [],
        "temporary": "__payload_rows_33"
      },
      {
        "name": "products_variants",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "name",
          "description",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "products_variants",
        "knownIndexes": [
          "products_variants_order_idx",
          "products_variants_parent_id_idx"
        ],
        "mapping": "__payload_row_map_34",
        "serialColumns": [],
        "temporary": "__payload_rows_35"
      },
      {
        "name": "products_variants_specifications",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "label",
          "value",
          "highlight",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "products_variants"
          }
        ],
        "key": "products_variants_specifications",
        "knownIndexes": [
          "products_variants_specifications_order_idx",
          "products_variants_specifications_parent_id_idx"
        ],
        "mapping": "__payload_row_map_36",
        "serialColumns": [],
        "temporary": "__payload_rows_37"
      },
      {
        "name": "categories_breadcrumbs",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "doc_id",
          "url",
          "label",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "categories_breadcrumbs",
        "knownIndexes": [
          "categories_breadcrumbs_order_idx",
          "categories_breadcrumbs_parent_id_idx",
          "categories_breadcrumbs_doc_idx"
        ],
        "mapping": "__payload_row_map_38",
        "serialColumns": [],
        "temporary": "__payload_rows_39"
      },
      {
        "name": "users_sessions",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "created_at",
          "expires_at",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "users_sessions",
        "knownIndexes": [
          "users_sessions_order_idx",
          "users_sessions_parent_id_idx"
        ],
        "mapping": "__payload_row_map_40",
        "serialColumns": [],
        "temporary": "__payload_rows_41"
      },
      {
        "name": "forms_blocks_checkbox",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "name",
          "label",
          "width",
          "required",
          "default_value",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "forms_blocks_checkbox",
        "knownIndexes": [
          "forms_blocks_checkbox_order_idx",
          "forms_blocks_checkbox_parent_id_idx",
          "forms_blocks_checkbox_path_idx"
        ],
        "mapping": "__payload_row_map_42",
        "serialColumns": [],
        "temporary": "__payload_rows_43"
      },
      {
        "name": "forms_blocks_country",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "name",
          "label",
          "width",
          "required",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "forms_blocks_country",
        "knownIndexes": [
          "forms_blocks_country_order_idx",
          "forms_blocks_country_parent_id_idx",
          "forms_blocks_country_path_idx"
        ],
        "mapping": "__payload_row_map_44",
        "serialColumns": [],
        "temporary": "__payload_rows_45"
      },
      {
        "name": "forms_blocks_email",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "name",
          "label",
          "width",
          "required",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "forms_blocks_email",
        "knownIndexes": [
          "forms_blocks_email_order_idx",
          "forms_blocks_email_parent_id_idx",
          "forms_blocks_email_path_idx"
        ],
        "mapping": "__payload_row_map_46",
        "serialColumns": [],
        "temporary": "__payload_rows_47"
      },
      {
        "name": "forms_blocks_message",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "message",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "forms_blocks_message",
        "knownIndexes": [
          "forms_blocks_message_order_idx",
          "forms_blocks_message_parent_id_idx",
          "forms_blocks_message_path_idx"
        ],
        "mapping": "__payload_row_map_48",
        "serialColumns": [],
        "temporary": "__payload_rows_49"
      },
      {
        "name": "forms_blocks_number",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "name",
          "label",
          "width",
          "default_value",
          "required",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "forms_blocks_number",
        "knownIndexes": [
          "forms_blocks_number_order_idx",
          "forms_blocks_number_parent_id_idx",
          "forms_blocks_number_path_idx"
        ],
        "mapping": "__payload_row_map_50",
        "serialColumns": [],
        "temporary": "__payload_rows_51"
      },
      {
        "name": "forms_blocks_select",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "name",
          "label",
          "width",
          "default_value",
          "placeholder",
          "required",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "forms_blocks_select",
        "knownIndexes": [
          "forms_blocks_select_order_idx",
          "forms_blocks_select_parent_id_idx",
          "forms_blocks_select_path_idx"
        ],
        "mapping": "__payload_row_map_52",
        "serialColumns": [],
        "temporary": "__payload_rows_53"
      },
      {
        "name": "forms_blocks_select_options",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "label",
          "value",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "forms_blocks_select"
          }
        ],
        "key": "forms_blocks_select_options",
        "knownIndexes": [
          "forms_blocks_select_options_order_idx",
          "forms_blocks_select_options_parent_id_idx"
        ],
        "mapping": "__payload_row_map_54",
        "serialColumns": [],
        "temporary": "__payload_rows_55"
      },
      {
        "name": "forms_blocks_state",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "name",
          "label",
          "width",
          "required",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "forms_blocks_state",
        "knownIndexes": [
          "forms_blocks_state_order_idx",
          "forms_blocks_state_parent_id_idx",
          "forms_blocks_state_path_idx"
        ],
        "mapping": "__payload_row_map_56",
        "serialColumns": [],
        "temporary": "__payload_rows_57"
      },
      {
        "name": "forms_blocks_text",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "name",
          "label",
          "width",
          "default_value",
          "required",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "forms_blocks_text",
        "knownIndexes": [
          "forms_blocks_text_order_idx",
          "forms_blocks_text_parent_id_idx",
          "forms_blocks_text_path_idx"
        ],
        "mapping": "__payload_row_map_58",
        "serialColumns": [],
        "temporary": "__payload_rows_59"
      },
      {
        "name": "forms_blocks_textarea",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "name",
          "label",
          "width",
          "default_value",
          "required",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "forms_blocks_textarea",
        "knownIndexes": [
          "forms_blocks_textarea_order_idx",
          "forms_blocks_textarea_parent_id_idx",
          "forms_blocks_textarea_path_idx"
        ],
        "mapping": "__payload_row_map_60",
        "serialColumns": [],
        "temporary": "__payload_rows_61"
      },
      {
        "name": "forms_emails",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "email_to",
          "cc",
          "bcc",
          "reply_to",
          "email_from",
          "subject",
          "message",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "forms_emails",
        "knownIndexes": [
          "forms_emails_order_idx",
          "forms_emails_parent_id_idx"
        ],
        "mapping": "__payload_row_map_62",
        "serialColumns": [],
        "temporary": "__payload_rows_63"
      },
      {
        "name": "form_submissions_submission_data",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "field",
          "value",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "form_submissions_submission_data",
        "knownIndexes": [
          "form_submissions_submission_data_order_idx",
          "form_submissions_submission_data_parent_id_idx"
        ],
        "mapping": "__payload_row_map_64",
        "serialColumns": [],
        "temporary": "__payload_rows_65"
      },
      {
        "name": "search_categories",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "relation_to",
          "category_i_d",
          "title",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "search_categories",
        "knownIndexes": [
          "search_categories_order_idx",
          "search_categories_parent_id_idx"
        ],
        "mapping": "__payload_row_map_66",
        "serialColumns": [],
        "temporary": "__payload_rows_67"
      },
      {
        "name": "payload_jobs_log",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "executed_at",
          "completed_at",
          "task_slug",
          "task_i_d",
          "input",
          "output",
          "state",
          "error",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "payload_jobs_log",
        "knownIndexes": [
          "payload_jobs_log_order_idx",
          "payload_jobs_log_parent_id_idx"
        ],
        "mapping": "__payload_row_map_68",
        "serialColumns": [],
        "temporary": "__payload_rows_69"
      },
      {
        "name": "header_nav_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "label",
          "url",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "header_nav_items",
        "knownIndexes": [
          "header_nav_items_order_idx",
          "header_nav_items_parent_id_idx"
        ],
        "mapping": "__payload_row_map_70",
        "serialColumns": [],
        "temporary": "__payload_rows_71"
      },
      {
        "name": "header_nav_items_links",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "label",
          "description",
          "url",
          "image_id",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "header_nav_items"
          }
        ],
        "key": "header_nav_items_links",
        "knownIndexes": [
          "header_nav_items_links_order_idx",
          "header_nav_items_links_parent_id_idx",
          "header_nav_items_links_image_idx"
        ],
        "mapping": "__payload_row_map_72",
        "serialColumns": [],
        "temporary": "__payload_rows_73"
      },
      {
        "name": "header_mobile_groups",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "title",
          "url",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "header_mobile_groups",
        "knownIndexes": [
          "header_mobile_groups_order_idx",
          "header_mobile_groups_parent_id_idx"
        ],
        "mapping": "__payload_row_map_74",
        "serialColumns": [],
        "temporary": "__payload_rows_75"
      },
      {
        "name": "header_mobile_groups_links",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "label",
          "url",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "header_mobile_groups"
          }
        ],
        "key": "header_mobile_groups_links",
        "knownIndexes": [
          "header_mobile_groups_links_order_idx",
          "header_mobile_groups_links_parent_id_idx"
        ],
        "mapping": "__payload_row_map_76",
        "serialColumns": [],
        "temporary": "__payload_rows_77"
      },
      {
        "name": "footer_columns",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "heading",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "footer_columns",
        "knownIndexes": [
          "footer_columns_order_idx",
          "footer_columns_parent_id_idx"
        ],
        "mapping": "__payload_row_map_78",
        "serialColumns": [],
        "temporary": "__payload_rows_79"
      },
      {
        "name": "footer_columns_links",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "label",
          "url",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "footer_columns"
          }
        ],
        "key": "footer_columns_links",
        "knownIndexes": [
          "footer_columns_links_order_idx",
          "footer_columns_links_parent_id_idx"
        ],
        "mapping": "__payload_row_map_80",
        "serialColumns": [],
        "temporary": "__payload_rows_81"
      },
      {
        "name": "company_social_links",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "network",
          "url",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "company_social_links",
        "knownIndexes": [
          "company_social_links_order_idx",
          "company_social_links_parent_id_idx"
        ],
        "mapping": "__payload_row_map_82",
        "serialColumns": [],
        "temporary": "__payload_rows_83"
      },
      {
        "name": "company_trade_terms",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "label",
          "value",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "company_trade_terms",
        "knownIndexes": [
          "company_trade_terms_order_idx",
          "company_trade_terms_parent_id_idx"
        ],
        "mapping": "__payload_row_map_84",
        "serialColumns": [],
        "temporary": "__payload_rows_85"
      }
    ]
  } })
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
    // Migration code
}
