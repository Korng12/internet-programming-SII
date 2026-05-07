import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { User } from './user.model';
import { UserService } from './user.service';

@Resolver(() => User)
export class UserResolver {
  constructor(private userService: UserService) {}

  // 🔍 Query = GET
  @Query(() => [User])
  users() {
    return this.userService.findAll();
  }

//   // ✏️ Mutation = POST
//   @Mutation(() => User)
//   createUser(@Args('name') name: string) {
//     console.log('Creating user with name:', name);
//     return this.userService.create(name);
//   }
  @Query(() => String)
hello() {
  return "Hello GraphQL";
}
}