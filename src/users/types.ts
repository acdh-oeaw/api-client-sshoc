import type { IsoDateTimeString } from "../items/types.ts";

export const userRoles = [
	"administrator",
	"contributor",
	"moderator",
	"system-contributor",
	"system-moderator",
] as const;

export type UserRole = (typeof userRoles)[number];

export const userStatuses = ["during-registration", "enabled", "locked"] as const;

export type UserStatus = (typeof userStatuses)[number];

export interface User {
	config: boolean;
	displayName: string;
	/** Depends on the endpoint and the current user's role, e.g. missing in item details for contributors. */
	email?: string;
	id: number;
	registrationDate: IsoDateTimeString;
	role: UserRole;
	status: UserStatus;
	username: string;
}
