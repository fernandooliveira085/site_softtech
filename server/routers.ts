import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { saveContactMessage } from "./db";
import { notifyOwner } from "./_core/notification";
import { sendCustomerConfirmationEmail, sendOwnerNotificationEmail } from "./_core/email";
import { ENV } from "./_core/env";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  contact: router({
    sendMessage: publicProcedure
      .input(z.object({
        name: z.string().min(1, "Nome é obrigatório"),
        email: z.string().email("Email inválido"),
        phone: z.string().optional(),
        subject: z.string().optional(),
        message: z.string().min(1, "Mensagem é obrigatória"),
      }))
      .mutation(async ({ input }) => {
        try {
          // Save to database
          await saveContactMessage({
            name: input.name,
            email: input.email,
            phone: input.phone || null,
            subject: input.subject || null,
            message: input.message,
            status: "new",
          });

          // Send confirmation email to customer
          await sendCustomerConfirmationEmail(
            input.email,
            input.name,
            input.subject || "Consulta Geral"
          );

          // Send notification email to owner
          const ownerEmail = process.env.OWNER_EMAIL || "contato@softtech.com.br";
          await sendOwnerNotificationEmail(
            ownerEmail,
            input.name,
            input.email,
            input.subject || "Consulta Geral",
            input.message,
            input.phone
          );

          // Notify owner via in-app notification
          await notifyOwner({
            title: "Nova Mensagem de Contato",
            content: `De: ${input.name} (${input.email})\n\nAssunto: ${input.subject || "Sem assunto"}\n\nMensagem: ${input.message}`,
          });

          return {
            success: true,
            message: "Mensagem enviada com sucesso",
          };
        } catch (error) {
          console.error("[Contact] Error sending message:", error);
          throw error;
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
