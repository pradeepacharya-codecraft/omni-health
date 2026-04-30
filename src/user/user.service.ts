import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserDto } from './dto/user.dto';
import { userDB, User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';
import { ProductDto } from 'src/product/dto/product.dto';

@Injectable()
export class UserService {
  async create(createUserDto: CreateUserDto): Promise<UserDto> {
    const maxId = userDB.length ? Math.max(...userDB.map((u) => u.id)) : 0;

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    const newUser = new User({
      ...createUserDto,
      password: hashedPassword,
      id: maxId + 1,
    });
    console.log(typeof newUser.id); // "number"
    console.log(typeof newUser.email); // "string"
    console.log(newUser.createdAt instanceof Date); // true/false
    userDB.push(newUser);

    return newUser;
  }
  findAll(): UserDto[] {
    return userDB;
  }

  findOne(id: number): UserDto | undefined {
    const user = userDB.find((u) => u.id === id);
    if (!user) {
      return undefined;
    } else {
      return user;
    }
  }
  // findAll(): UserDto[] {
  //   return userDB.map(({ password, ...user }) => user as UserDto);
  // }
  // findOne(id: number): UserDto | undefined {
  //   const user = userDB.find((u) => u.id === id);

  //   if (!user) return undefined;

  //   const { password, ...safeUser } = user;
  //   return safeUser as UserDto;
  // }

  update(id: number, updateUserDto: UpdateUserDto): UserDto | undefined {
    const user = userDB.find((u) => u.id === id);

    if (!user) return undefined;

    Object.assign(user, updateUserDto);
    user.updatedAt = new Date();
    return user;
  }

  remove(id: number): UserDto | undefined {
    const user = userDB.find((u) => u.id === id);

    if (!user) {
      return undefined;
    }

    user.isActive = false;
    user.updatedAt = new Date();

    return user;
  }
}
