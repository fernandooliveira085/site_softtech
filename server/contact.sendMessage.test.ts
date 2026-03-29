import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the database and notification functions
vi.mock("./db", () => ({
  saveContactMessage: vi.fn().mockResolvedValue({ insertId: 1 }),
}));

vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("contact.sendMessage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should send a contact message successfully with all fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.sendMessage({
      name: "João Silva",
      email: "joao@example.com",
      phone: "(11) 99999-9999",
      subject: "Consultoria em TI",
      message: "Gostaria de conhecer mais sobre seus serviços de consultoria.",
    });

    expect(result).toEqual({
      success: true,
      message: "Mensagem enviada com sucesso",
    });
  });

  it("should send a contact message successfully with minimal fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.sendMessage({
      name: "Maria Santos",
      email: "maria@example.com",
      message: "Tenho interesse em seus serviços.",
    });

    expect(result).toEqual({
      success: true,
      message: "Mensagem enviada com sucesso",
    });
  });

  it("should reject message with missing name", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.contact.sendMessage({
        name: "",
        email: "test@example.com",
        message: "Test message",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("Nome é obrigatório");
    }
  });

  it("should reject message with invalid email", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.contact.sendMessage({
        name: "Test User",
        email: "invalid-email",
        message: "Test message",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("Email inválido");
    }
  });

  it("should reject message with missing message", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.contact.sendMessage({
        name: "Test User",
        email: "test@example.com",
        message: "",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("Mensagem é obrigatória");
    }
  });

  it("should accept optional phone and subject fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.sendMessage({
      name: "Optional Fields User",
      email: "optional@example.com",
      message: "Message without phone and subject",
    });

    expect(result.success).toBe(true);
  });
});
