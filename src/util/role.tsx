import { ROLE, type Role } from "@/config/profile";

export function isRole(value: string): value is Role {
    return Object.values(ROLE).includes(value as Role);
}