export type AuthJwtPayload = {
	sub: string;
}

export type RefreshJwtPayload = {
	sub: string;
	type: 'refresh';
}