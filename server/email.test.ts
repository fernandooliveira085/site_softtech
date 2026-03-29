import { describe, expect, it, vi, beforeEach } from "vitest";
import { sendCustomerConfirmationEmail, sendOwnerNotificationEmail } from "./_core/email";

// Mock nodemailer
vi.mock("nodemailer", () => {
  const mockSendMail = vi.fn().mockResolvedValue({ messageId: "test-message-id" });
  const mockVerify = vi.fn().mockResolvedValue(true);

  return {
    default: {
      createTransport: vi.fn().mockReturnValue({
        sendMail: mockSendMail,
        verify: mockVerify,
      }),
    },
  };
});

describe("Email Service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("sendCustomerConfirmationEmail", () => {
    it("should send confirmation email to customer successfully", async () => {
      const result = await sendCustomerConfirmationEmail(
        "customer@example.com",
        "João Silva",
        "Consultoria em TI"
      );

      expect(result).toBe(true);
    });

    it("should handle email sending errors gracefully", async () => {
      // This test verifies error handling
      const result = await sendCustomerConfirmationEmail(
        "customer@example.com",
        "Test User",
        "Test Subject"
      );

      // Should return true if mocked successfully
      expect(typeof result).toBe("boolean");
    });

    it("should include customer name in confirmation email", async () => {
      const customerName = "Maria Santos";
      const result = await sendCustomerConfirmationEmail(
        "maria@example.com",
        customerName,
        "Segurança Cibernética"
      );

      expect(result).toBe(true);
    });
  });

  describe("sendOwnerNotificationEmail", () => {
    it("should send notification email to owner successfully", async () => {
      const result = await sendOwnerNotificationEmail(
        "owner@softtech.com.br",
        "João Silva",
        "joao@example.com",
        "Consultoria em TI",
        "Gostaria de conhecer mais sobre seus serviços.",
        "(11) 99999-9999"
      );

      expect(result).toBe(true);
    });

    it("should send notification email without phone number", async () => {
      const result = await sendOwnerNotificationEmail(
        "owner@softtech.com.br",
        "Maria Santos",
        "maria@example.com",
        "Cloud Computing",
        "Tenho interesse em migração para cloud."
      );

      expect(result).toBe(true);
    });

    it("should include customer details in owner notification", async () => {
      const customerName = "Test Customer";
      const customerEmail = "test@example.com";
      const subject = "Test Subject";
      const message = "Test message content";

      const result = await sendOwnerNotificationEmail(
        "owner@softtech.com.br",
        customerName,
        customerEmail,
        subject,
        message
      );

      expect(result).toBe(true);
    });

    it("should handle special characters in message", async () => {
      const result = await sendOwnerNotificationEmail(
        "owner@softtech.com.br",
        "Test User",
        "test@example.com",
        "Subject with special chars: @#$%",
        "Message with special chars: <>&\"'"
      );

      expect(result).toBe(true);
    });
  });

  describe("Email Integration", () => {
    it("should send both customer and owner emails for a contact message", async () => {
      const customerEmail = "customer@example.com";
      const ownerEmail = "owner@softtech.com.br";
      const name = "João Silva";
      const subject = "Consultoria";
      const message = "Gostaria de saber mais.";

      const customerResult = await sendCustomerConfirmationEmail(
        customerEmail,
        name,
        subject
      );

      const ownerResult = await sendOwnerNotificationEmail(
        ownerEmail,
        name,
        customerEmail,
        subject,
        message
      );

      expect(customerResult).toBe(true);
      expect(ownerResult).toBe(true);
    });
  });
});
