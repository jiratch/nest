import { Test, TestingModule } from "@nestjs/testing";
import { AuthController } from "./auth.controller.js";
import { AuthService } from "./auth.service.js";
import { mock } from "vitest-mock-extended";
import type { Request } from "express";

describe("AuthController", () => {
  let controller: AuthController;
  const authServiceMock = mock<AuthService>();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [],
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: authServiceMock }],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });

  it("auth/login", async () => {
    const user = { email: "belt@gmail.com", userId: "user-1" };
    const expectedResult = { access_token: "test-token" };
    const req = mock<Request>();
    req.user = user;

    authServiceMock.login.mockResolvedValue(expectedResult);

    await expect(controller.login(req)).resolves.toEqual(expectedResult);
    expect(authServiceMock.login).toHaveBeenCalledWith(user);
  });

  
});
