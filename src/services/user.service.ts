import pool from '../db/database';
import { User, CreateUserDto } from '../types/user';
import { ResultSetHeader, RowDataPacket } from 'mysql2';

export async function getAllUsers(): Promise<User[]> {
  const [rows] = await pool.execute<RowDataPacket[]>(
    'SELECT * FROM users ORDER BY id DESC'
  );
  return rows as User[];
}

export async function getUserById(id: number): Promise<User | null> {
  const [rows] = await pool.execute<RowDataPacket[]>(
    'SELECT * FROM users WHERE id = ?',
    [id]
  );
  return rows.length > 0 ? (rows[0] as User) : null;
}

export async function createUser(dto: CreateUserDto): Promise<User> {
  const [result] = await pool.execute<ResultSetHeader>(
    'INSERT INTO users (name, email) VALUES (?, ?)',
    [dto.name, dto.email]
  );
  return { id: result.insertId, ...dto, created_at: new Date() };
}

export async function deleteUser(id: number): Promise<boolean> {
  const [result] = await pool.execute<ResultSetHeader>(
    'DELETE FROM users WHERE id = ?',
    [id]
  );
  return result.affectedRows > 0;
}
