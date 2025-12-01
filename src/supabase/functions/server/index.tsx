import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-3ca2dc94/health", (c) => {
  return c.json({ status: "ok" });
});

// Send contact form email
app.post("/make-server-3ca2dc94/send-contact", async (c) => {
  try {
    const body = await c.req.json();
    const { name, email, country, investment, message } = body;

    // Validate required fields
    if (!name || !email || !country || !investment || !message) {
      return c.json({ error: "Todos os campos são obrigatórios" }, 400);
    }

    // Save contact form data to database
    const timestamp = new Date().toISOString();
    const contactId = `contact_${Date.now()}`;
    
    const contactData = {
      id: contactId,
      name,
      email,
      country,
      investment,
      message,
      timestamp,
      status: 'new'
    };

    try {
      await kv.set(contactId, contactData);
      console.log("Contato salvo com sucesso no banco:", contactId, contactData);
    } catch (dbError) {
      console.error("Erro ao salvar no banco:", dbError);
      return c.json({ error: "Erro ao salvar dados do contato" }, 500);
    }

    // Get Resend API Key
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    
    if (!resendApiKey) {
      console.error("RESEND_API_KEY não encontrada - contato salvo mas email não enviado");
      return c.json({ 
        success: true, 
        message: "Contato registrado com sucesso!",
        contactId: contactId,
        warning: "Email não configurado - RESEND_API_KEY não encontrada"
      });
    }

    console.log("RESEND_API_KEY encontrada, tamanho:", resendApiKey.length);

    // Send email using Resend API
    try {
      console.log('=== INICIANDO ENVIO DE EMAIL ===');
      console.log('Tentando enviar email via Resend API...');
      
      const emailPayload = {
        from: "SOLA Token <onboarding@resend.dev>",
        to: ["isabellabeatriz1603@gmail.com"],
        subject: `🌟 Novo Contato - ${name}`,
        html: `
          <!DOCTYPE html>
          <html>
            <head>
              <meta charset="UTF-8">
            </head>
            <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
              <div style="max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f4f4f4;">
                <div style="background-color: #000; color: #fff; padding: 20px; text-align: center;">
                  <h1 style="margin: 0;">SOLA TOKEN</h1>
                  <p style="margin: 5px 0 0 0; color: #00F4A1;">Novo Contato Recebido</p>
                </div>
                
                <div style="background-color: #fff; padding: 30px; margin-top: 20px;">
                  <h2 style="color: #0057FF; margin-top: 0;">Informações do Contato</h2>
                  
                  <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                      <td style="padding: 10px; border-bottom: 1px solid #eee;"><strong>Nome:</strong></td>
                      <td style="padding: 10px; border-bottom: 1px solid #eee;">${name}</td>
                    </tr>
                    <tr>
                      <td style="padding: 10px; border-bottom: 1px solid #eee;"><strong>Email:</strong></td>
                      <td style="padding: 10px; border-bottom: 1px solid #eee;">${email}</td>
                    </tr>
                    <tr>
                      <td style="padding: 10px; border-bottom: 1px solid #eee;"><strong>País:</strong></td>
                      <td style="padding: 10px; border-bottom: 1px solid #eee;">${country}</td>
                    </tr>
                    <tr>
                      <td style="padding: 10px; border-bottom: 1px solid #eee;"><strong>Investimento:</strong></td>
                      <td style="padding: 10px; border-bottom: 1px solid #eee;">${investment}</td>
                    </tr>
                  </table>
                  
                  <h3 style="color: #0057FF; margin-top: 30px;">Mensagem:</h3>
                  <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #00F4A1;">
                    ${message.replace(/\n/g, '<br>')}
                  </div>
                  
                  <p style="margin-top: 30px; color: #666; font-size: 14px;">
                    <strong>Data/Hora:</strong> ${new Date(timestamp).toLocaleString('pt-BR')}
                  </p>
                </div>
                
                <div style="text-align: center; padding: 20px; color: #666; font-size: 12px;">
                  <p>Este email foi enviado automaticamente pelo formulário de contato do site SOLA Token</p>
                </div>
              </div>
            </body>
          </html>
        `,
      };
      
      console.log('Payload do email preparado:', JSON.stringify({ from: emailPayload.from, to: emailPayload.to, subject: emailPayload.subject }));
      
      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify(emailPayload),
      });

      console.log('Status da resposta do Resend:', emailResponse.status);

      if (!emailResponse.ok) {
        const errorData = await emailResponse.text();
        console.error("Erro ao enviar email via Resend - Status:", emailResponse.status, "Dados:", errorData);
        
        // Retornar erro COMPLETO para o frontend
        return c.json({ 
          success: true, 
          message: "Contato registrado com sucesso!",
          contactId: contactId,
          warning: "Erro ao enviar email - veja detalhes no console",
          errorDetails: {
            status: emailResponse.status,
            statusText: emailResponse.statusText,
            error: errorData
          }
        });
      }

      const emailData = await emailResponse.json();
      console.log("Email enviado com sucesso:", emailData);

      return c.json({ 
        success: true, 
        message: "Contato registrado e email enviado com sucesso!",
        contactId: contactId,
        emailId: emailData.id
      });
    } catch (emailError) {
      const errorMessage = emailError?.message || emailError?.toString() || 'Erro desconhecido';
      console.error("Erro DETALHADO ao enviar email:");
      console.error("Tipo do erro:", typeof emailError);
      console.error("Nome do erro:", emailError?.name);
      console.error("Mensagem do erro:", errorMessage);
      console.error("Stack do erro:", emailError?.stack);
      
      return c.json({ 
        success: true, 
        message: "Contato registrado com sucesso!",
        contactId: contactId,
        warning: `Erro ao enviar email: ${errorMessage}`
      });
    }
  } catch (error) {
    console.error("Erro no endpoint send-contact:", error);
    return c.json({ error: "Erro interno do servidor", details: error.message }, 500);
  }
});

Deno.serve(app.fetch);