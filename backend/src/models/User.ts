export interface User {
  _id?: string;
  id?: string;
  username: string;
  email: string;
  password?: string;
  role: 'user' | 'admin';
  created_at?: Date;
}

export interface CreateUserDTO {
  username: string;
  email: string;
  password: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}
