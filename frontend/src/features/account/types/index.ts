export interface AddEmailPayload {
	password: string;
	email: string;
}

export interface ChangePasswordPayload {
	old_password: string;
	new_password: string;
}
