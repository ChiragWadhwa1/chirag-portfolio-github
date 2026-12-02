CREATE TABLE `inquiries` (
	`id` text PRIMARY KEY NOT NULL,
	`received_at` integer NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`company` text NOT NULL,
	`website` text NOT NULL,
	`service` text NOT NULL,
	`volume` text NOT NULL,
	`budget` text NOT NULL,
	`details` text NOT NULL
);
