import { Request, Response } from 'express';
import * as UserService from '../services/user.service';

export async function getUsers(req: Request, res: Response): Promise<void> {
  const users = await UserService.getAllUsers();
  res.json({ data: users, total: users.length });
}

export async function getUserById(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  const user = await UserService.getUserById(id);
  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  res.json(user);
}

export async function createUser(req: Request, res: Response): Promise<void> {
  const { name, email } = req.body as { name?: string; email?: string };
  if (!name || !email) {
    res.status(400).json({ error: 'name and email are required' });
    return;
  }
  const user = await UserService.createUser({ name, email });
  res.status(201).json(user);
}

export async function deleteUser(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  const deleted = await UserService.deleteUser(id);
  if (!deleted) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  res.json({ message: 'Deleted successfully' });
}
