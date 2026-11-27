import { Test, TestingModule } from "@nestjs/testing";
import { UsersService } from "./users.service.js";
import { getModelToken } from "@nestjs/mongoose";
import { User, UserDocument } from "./schemas/user.schema.js";
import { mock } from "vitest-mock-extended";
import { Model } from "mongoose";

describe("UsersService", () => {
  let usersService: UsersService;
  const userModelMock = mock<Model<UserDocument>>();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getModelToken(User.name), useValue: userModelMock },
      ],
    }).compile();

    usersService = module.get<UsersService>(UsersService);
  });

  it("should be defined", () => {
    expect(usersService).toBeDefined();
  });

  it("should create a new user", async () => {
    let registerDTO = {
      email: "",
      password: "",
      name: "",
      tel: "",
      googleId: "",
    };

    await usersService.create(registerDTO);

    expect(userModelMock.create).toHaveBeenCalledWith(registerDTO);
  });
});
