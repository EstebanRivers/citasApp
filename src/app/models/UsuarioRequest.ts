export interface UsuarioRequest {
    usuername: string;
    password: string;
    roles: string[];
}

export interface UsuarioResponse {
    username: string;
    roles: string[];
}
