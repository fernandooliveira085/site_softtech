import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";
import { ENV } from "./env";

let transporter: Transporter | null = null;

/**
 * Initialize the email transporter
 * Uses environment variables for SMTP configuration
 */
function initializeTransporter(): Transporter {
  if (transporter) {
    return transporter;
  }

  // For development/testing, use Ethereal Email (free SMTP service)
  // For production, configure real SMTP server via environment variables
  const isProduction = process.env.NODE_ENV === "production";

  if (isProduction && process.env.SMTP_HOST) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true", // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });
  } else {
    // Development: Use test account or mock transporter
    console.warn("[Email] Using development email configuration");
    transporter = nodemailer.createTransport({
      host: "localhost",
      port: 1025,
      secure: false,
    });
  }

  return transporter;
}

/**
 * Send email to customer confirming their contact message
 */
export async function sendCustomerConfirmationEmail(
  customerEmail: string,
  customerName: string,
  subject: string
): Promise<boolean> {
  try {
    const mailer = initializeTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM || "contato@softtech.com.br",
      to: customerEmail,
      subject: "Recebemos sua mensagem - Softtech",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #0F3A7D 0%, #1a4d9e 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 24px;">Obrigado por Entrar em Contato!</h1>
          </div>
          
          <div style="background-color: #f5f5f5; padding: 30px; border-radius: 0 0 8px 8px;">
            <p style="color: #333; font-size: 16px; line-height: 1.6;">
              Olá <strong>${customerName}</strong>,
            </p>
            
            <p style="color: #555; font-size: 14px; line-height: 1.8;">
              Recebemos sua mensagem com sucesso! Agradecemos seu interesse nos serviços da <strong>Softtech</strong>.
            </p>
            
            <div style="background-color: white; border-left: 4px solid #FF8C42; padding: 15px; margin: 20px 0;">
              <p style="color: #666; font-size: 14px; margin: 0;">
                <strong>Assunto:</strong> ${subject || "Consulta Geral"}
              </p>
            </div>
            
            <p style="color: #555; font-size: 14px; line-height: 1.8;">
              Nosso time de especialistas analisará sua mensagem e entrará em contato em breve para discutir como podemos ajudar seu negócio.
            </p>
            
            <p style="color: #555; font-size: 14px; line-height: 1.8;">
              Enquanto isso, você pode conhecer mais sobre nossos serviços visitando nosso site.
            </p>
            
            <div style="background-color: #0F3A7D; color: white; padding: 12px 20px; border-radius: 4px; text-align: center; margin: 20px 0;">
              <a href="https://softtech.manus.space" style="color: white; text-decoration: none; font-weight: bold;">
                Visite Nosso Site
              </a>
            </div>
            
            <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">
            
            <p style="color: #999; font-size: 12px; line-height: 1.6; margin: 0;">
              <strong>Softtech - Serviços de Informática</strong><br>
              Transformando desafios tecnológicos em oportunidades de crescimento<br>
              <a href="mailto:contato@softtech.com.br" style="color: #FF8C42; text-decoration: none;">contato@softtech.com.br</a> | 
              <a href="tel:+5511300000000" style="color: #FF8C42; text-decoration: none;">(11) 3000-0000</a>
            </p>
          </div>
        </div>
      `,
    };

    const info = await mailer.sendMail(mailOptions);
    console.log("[Email] Customer confirmation sent:", info.messageId);
    return true;
  } catch (error) {
    console.error("[Email] Failed to send customer confirmation:", error);
    return false;
  }
}

/**
 * Send email to owner notifying about new contact message
 */
export async function sendOwnerNotificationEmail(
  ownerEmail: string,
  customerName: string,
  customerEmail: string,
  subject: string,
  message: string,
  phone?: string
): Promise<boolean> {
  try {
    const mailer = initializeTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM || "contato@softtech.com.br",
      to: ownerEmail,
      subject: `[NOVA MENSAGEM] ${subject || "Consulta de Contato"} - ${customerName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #FF8C42 0%, #ff7a2e 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 24px;">🔔 Nova Mensagem de Contato</h1>
          </div>
          
          <div style="background-color: #f5f5f5; padding: 30px; border-radius: 0 0 8px 8px;">
            <div style="background-color: white; border: 1px solid #ddd; padding: 20px; border-radius: 4px; margin-bottom: 20px;">
              <table style="width: 100%; font-size: 14px;">
                <tr>
                  <td style="color: #666; font-weight: bold; width: 100px; padding: 8px 0;">Nome:</td>
                  <td style="color: #333; padding: 8px 0;">${customerName}</td>
                </tr>
                <tr>
                  <td style="color: #666; font-weight: bold; padding: 8px 0;">Email:</td>
                  <td style="color: #333; padding: 8px 0;">
                    <a href="mailto:${customerEmail}" style="color: #FF8C42; text-decoration: none;">${customerEmail}</a>
                  </td>
                </tr>
                ${phone ? `
                <tr>
                  <td style="color: #666; font-weight: bold; padding: 8px 0;">Telefone:</td>
                  <td style="color: #333; padding: 8px 0;">
                    <a href="tel:${phone}" style="color: #FF8C42; text-decoration: none;">${phone}</a>
                  </td>
                </tr>
                ` : ""}
                <tr>
                  <td style="color: #666; font-weight: bold; padding: 8px 0;">Assunto:</td>
                  <td style="color: #333; padding: 8px 0;">${subject || "Sem assunto"}</td>
                </tr>
              </table>
            </div>
            
            <div style="background-color: white; border-left: 4px solid #FF8C42; padding: 20px; border-radius: 4px; margin-bottom: 20px;">
              <h3 style="color: #0F3A7D; margin-top: 0;">Mensagem:</h3>
              <p style="color: #555; font-size: 14px; line-height: 1.8; white-space: pre-wrap; margin: 0;">
                ${message}
              </p>
            </div>
            
            <div style="background-color: #e8f4f8; border: 1px solid #b3dce8; padding: 15px; border-radius: 4px; font-size: 12px; color: #666;">
              <strong>Próximos passos:</strong><br>
              1. Revise a mensagem acima<br>
              2. Responda ao cliente em breve<br>
              3. Atualize o status da mensagem no painel administrativo
            </div>
          </div>
        </div>
      `,
    };

    const info = await mailer.sendMail(mailOptions);
    console.log("[Email] Owner notification sent:", info.messageId);
    return true;
  } catch (error) {
    console.error("[Email] Failed to send owner notification:", error);
    return false;
  }
}

/**
 * Verify email configuration (for testing)
 */
export async function verifyEmailConfiguration(): Promise<boolean> {
  try {
    const mailer = initializeTransporter();
    await mailer.verify();
    console.log("[Email] Configuration verified successfully");
    return true;
  } catch (error) {
    console.error("[Email] Configuration verification failed:", error);
    return false;
  }
}
