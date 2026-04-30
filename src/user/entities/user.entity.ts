export interface IUser {
  id: number;
  fName: string;
  lName?: string | null;
  email: string;
  password: string;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
export class User implements IUser {
  id: number;
  fName: string;
  lName: string | undefined;
  email: string;
  password: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;

  constructor(user: IUser) {
    this.id = user.id;
    this.fName = user.fName;
    this.lName = user.lName ?? undefined;
    this.email = user.email;
    this.password = user.password;

    this.isActive = user.isActive ?? true;
    this.createdAt = user.createdAt ?? new Date();
    this.updatedAt = user.updatedAt ?? new Date();
  }
}
export const userDB: Array<User> = [
  new User({
    id: 1,
    fName: 'Pradeep',
    lName: 'Acharya',
    email: 'pradeep@gmail.com',
    password: '123',
    isActive: true,
    createdAt: new Date('2026-04-29T09:00:00Z'),
    updatedAt: new Date('2026-04-29T09:00:00Z'),
  }),
  new User({
    id: 2,
    fName: 'Rahul',
    email: 'rahul@gmail.com',
    password: '123',
    isActive: true,
    createdAt: new Date('2026-04-29T09:05:00Z'),
    updatedAt: new Date('2026-04-29T09:05:00Z'),
  }),
  new User({
    id: 3,
    fName: 'Amit',

    email: 'amit@gmail.com',
    password: '123',
    isActive: false,
    createdAt: new Date('2026-04-29T09:10:00Z'),
    updatedAt: new Date('2026-04-29T09:10:00Z'),
  }),
];
