// src/lib/types.ts

export type User = {
  email: string;
  password?: string; // Stored for simulation, would be hashed in a real app
  role: 'participant' | 'admin' | 'contestant';
  votes?: number;
};

export type LoginCredentials = Pick<User, 'email' | 'password'>;

export type RegisterCredentials = Omit<User, 'votes' | 'password'> & {
    password?: string;
};
