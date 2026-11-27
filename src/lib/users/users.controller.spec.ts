import { Test, TestingModule } from "@nestjs/testing";
import { UsersController } from "./users.controller.js";
import { UsersService } from "./users.service.js";
import { mock } from "vitest-mock-extended";
import { ThrottlerGuard } from "@nestjs/throttler";
import { Types } from "mongoose";
import { UserDocument } from "./schemas/user.schema.js";

describe("UsersController", () => {
  let controller: UsersController;

  const usersServiceMock = mock<UsersService>();

  beforeEach(async () => {
    const moduleBuilder = Test.createTestingModule({
      controllers: [UsersController],
      providers: [{ provide: UsersService, useValue: usersServiceMock }],
    });

    moduleBuilder
      .overrideGuard(ThrottlerGuard)
      .useValue({ canActivate: () => true });

    const module: TestingModule = await moduleBuilder.compile();

    controller = module.get<UsersController>(UsersController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });

  it("users/id should return the user with the specified id", async () => {
    const userId = "1";

    const expectedUser = Object.assign(mock<UserDocument>(), {
      _id: new Types.ObjectId(),
      __v: 0,
      id: userId,
      email: "email@example.com",
      password: "password",
      name: "Name",
      tel: "1234567890",
      googleId: "googleId",
    });
    
    usersServiceMock.findOne.mockResolvedValue(expectedUser);

    const result = await controller.findOne(userId);
    expect(result).toEqual(expectedUser);
  });
});
