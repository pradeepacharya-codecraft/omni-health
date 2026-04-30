// import {
//   Controller,
//   Get,
//   Post,
//   Body,
//   Patch,
//   Param,
//   Delete,
//   NotFoundException,
// } from '@nestjs/common';

// import { UserService } from './user.service';
// import { CreateUserDto } from './dto/create-user.dto';
// import { UpdateUserDto } from './dto/update-user.dto';

// @Controller('user')
// export class UserController {
//   constructor(private readonly userService: UserService) {}

//   @Post()
//   create(@Body() createUserDto: CreateUserDto) {
//     return this.userService.create(createUserDto);
//   }

//   @Get()
//   findAll() {
//     const result = this.userService.findAll();

//     return result;
//   }

//   @Get(':id')
//   findOne(@Param('id') id: string) {
//     const result = this.userService.findOne(+id);

//     if (!result) {
//       throw new NotFoundException(`Userd with ID: ${id}  not foun`);
//     }

//     return result;
//   }

//   @Patch(':id')
//   update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
//     const result = this.userService.update(+id, updateUserDto);

//     if (!result) {
//       throw new NotFoundException(
//         `Cannot update. User  with ID: ${id} not foun`,
//       );
//     }

//     return result;
//   }

//   @Delete(':id')
//   remove(@Param('id') id: string) {
//     const result = this.userService.remove(+id);

//     if (!result) {
//       throw new NotFoundException(
//         `Cannot delete. User with ID: ${id}  not founs`,
//       );
//     }

//     return result;
//   }
// }
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  NotFoundException,
} from '@nestjs/common';

import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

import {
  ApiTags,
  ApiOperation,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiParam,
} from '@nestjs/swagger';

import { UserDto } from './dto/user.dto';

@ApiTags('Users')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiCreatedResponse({
    description: 'User successfully created',
    type: UserDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid user data',
    schema: {
      example: {
        statusCode: 400,
        message: ['email must be a valid email', 'password too short'],
        error: 'Bad Request',
      },
    },
  })
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all users' })
  @ApiOkResponse({
    description: 'List of all users',
    type: [UserDto],
  })
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a user by ID' })
  @ApiParam({ name: 'id', example: 1, description: 'User ID' })
  @ApiOkResponse({
    description: 'User found',
    type: UserDto,
  })
  @ApiNotFoundResponse({
    description: 'User not found',
    schema: {
      example: {
        statusCode: 404,
        message: 'User with ID: 1 not found',
        error: 'Not Found',
      },
    },
  })
  findOne(@Param('id') id: string) {
    const result = this.userService.findOne(+id);

    if (!result) {
      throw new NotFoundException(`User with ID: ${id} not found`);
    }

    return result;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a user' })
  @ApiParam({ name: 'id', example: 1, description: 'User ID' })
  @ApiOkResponse({
    description: 'User updated successfully',
    type: UserDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid update data',
  })
  @ApiNotFoundResponse({
    description: 'User not found',
  })
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    const result = this.userService.update(+id, updateUserDto);

    if (!result) {
      throw new NotFoundException(
        `Cannot update. User with ID: ${id} not found`,
      );
    }

    return result;
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a user' })
  @ApiParam({ name: 'id', example: 1, description: 'User ID' })
  @ApiOkResponse({
    description: 'User deleted successfully',
  })
  @ApiNotFoundResponse({
    description: 'User not found',
  })
  remove(@Param('id') id: string) {
    const result = this.userService.remove(+id);

    if (!result) {
      throw new NotFoundException(
        `Cannot delete. User with ID: ${id} not found`,
      );
    }

    return result;
  }
}
