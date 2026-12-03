import nodemailer from "nodemailer";
import fs from "fs";

interface MailData {
  to: string | string[];
  subject: string;
  html: string;
  attachmentPath?: string;
  attachmentName?: string;
  base64?: string;
  replyTo?: string;
}

export async function sendMail(data: MailData) {
  const SMTP_FROM = process.env.SMTP_FROM?.trim();
  // Gmail app passwords are often stored with spaces; strip them for auth.
  const SMTP_PASS = process.env.SMTP_PASS?.replace(/\s+/g, "").trim();

  if (!SMTP_FROM || !SMTP_PASS) {
    throw new Error(
      "Missing SMTP_FROM or SMTP_PASS. Add them to .env and restart the server."
    );
  }

  if (SMTP_PASS.length !== 16) {
    throw new Error(
      "SMTP_PASS must be a 16-character Gmail App Password (spaces are ok)."
    );
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: SMTP_FROM,
      pass: SMTP_PASS,
    },
  });

  try {
    await transporter.verify();
  } catch (error) {
    console.error("SMTP verification failed:", error);
    throw new Error(
      "Failed to connect to Gmail SMTP. Check SMTP_FROM and the 16-digit App Password."
    );
  }

  const headers = {
    "Content-Type": "text/html; charset=utf-8",
  };

  const base64ToBuffer = (base64: string): Buffer => {
    return Buffer.from(base64, "base64");
  };

  try {
    const attachments: {
      filename: string;
      content: Buffer;
      cid?: string;
    }[] = [];

    if (data.attachmentPath && data.attachmentPath !== "") {
      const filePath = process.env.BASE_PATH
        ? `${process.env.BASE_PATH}${data.attachmentPath}`
        : data.attachmentPath;

      attachments.push({
        filename: data.attachmentName || "attachment",
        content: fs.readFileSync(filePath),
        cid: "merchant-logo",
      });
    }

    if (data.base64 && data.base64 !== "") {
      attachments.push({
        filename: "receipt.pdf",
        content: base64ToBuffer(data.base64),
      });
    }

    const mailOptions = {
      from: `"Muhammad Altaf" <${SMTP_FROM}>`,
      to: Array.isArray(data.to) ? data.to.join(", ") : data.to,
      subject: data.subject,
      html: data.html,
      replyTo: data.replyTo,
      attachments: attachments.length > 0 ? attachments : undefined,
      headers,
    };

    const response = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully:", response.messageId);
    return response;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
}
