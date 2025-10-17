// Main user interface
export interface IUser {
	id: number | string;
	username: string;
	email: string;
	is_staff: boolean;
	is_superuser: boolean;
	is_active: boolean;
	first_name?: string;
	last_name?: string;
	created_at?: string;
	updated_at?: string;
	token?: string;
}
