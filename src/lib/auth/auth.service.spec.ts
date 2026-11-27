import { Test, TestingModule } from "@nestjs/testing";
import { AuthService } from "./auth.service.js";
import { UsersService } from "../users/users.service.js";
import { JwtService } from "@nestjs/jwt";
import { getModelToken } from "@nestjs/mongoose";
import { User, UserDocument } from "../users/schemas/user.schema.js";
import { mock } from "vitest-mock-extended";
import { Model, Types } from "mongoose";
import * as bcrypt from "bcrypt";

describe("AuthService", () => {
  let authService: AuthService;
  const usersServiceMock = mock<UsersService>();
  const jwtServiceMock = mock<JwtService>();
  const userModelMock = mock<Model<UserDocument>>();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: usersServiceMock },
        { provide: JwtService, useValue: jwtServiceMock },
        { provide: getModelToken(User.name), useValue: userModelMock },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
  });

  it("should AuthService be defined", () => {
    expect(authService).toBeDefined();
  });

  it("should validate user with correct credentials", async () => {
    const email = "belt@gmail.com";
    const password = "password";

    const user = mock<UserDocument>();
    const hashedPassword = await bcrypt.hash(password, 10);

    user.email = email;
    user.password = hashedPassword;

    const userObject = {
      _id: new Types.ObjectId(),
      __v: 0,
      email,
      password: hashedPassword,
      name: "Belt",
      tel: "",
      googleId: "",
    };

    usersServiceMock.findByEmail.mockResolvedValue(user);
    user.toObject.mockReturnValue(userObject);

    const result = await authService.validateUser(email, password);

    expect(result).toBeDefined();
    expect(result).not.toBeNull();
    expect(result.email).toBe(user.email);

    const isMatch = await bcrypt.compare(password, user.password);
    expect(isMatch).toBe(true);
  });

  it("should validate user with incorrect credentials", async () => {
    const email = "belt@gmail.com";
    const wrongPassword = "wrongPassword";

    const user = mock<UserDocument>();
    const hashedPassword = await bcrypt.hash("password", 10);

    user.email = email;
    user.password = hashedPassword;

    const userObject = {
      _id: new Types.ObjectId(),
      __v: 0,
      email,
      password: hashedPassword,
      name: "Belt",
      tel: "",
      googleId: "",
    };

    usersServiceMock.findByEmail.mockResolvedValue(user);
    user.toObject.mockReturnValue(userObject);

    const result = await authService.validateUser(email, wrongPassword);

    expect(result).toBeNull();

    const isMatch = await bcrypt.compare(wrongPassword, user.password);
    expect(isMatch).toBe(false);
  });
});
