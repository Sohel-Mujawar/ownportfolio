import { createTransport } from "nodemailer";

import { siteMetadata } from "@/data/siteMetaData.mjs";

export const sendMail = async function (
  name: string,
  email: string | "SELF",
  subject: string,
  message: string,
): Promise<{ status: number; message: string }> {
  const user = process.env.NODEMAILER_USER;
  const pass = process.env.NODEMAILER_PASS;
  const recipient = process.env.NODEMAILER_TO || siteMetadata.email;

  if (!user || !pass) {
    return {
      status: 500,
      message: "Nodemailer credentials are not configured",
    };
  }

  const transporter = createTransport({
    service: "gmail",
    auth: {
      user,
      pass,
    },
  });

  const mailOptions = {
    from: `"${name} via Portfolio" <${user}>`,
    to: recipient,
    replyTo: email !== "SELF" ? email : recipient,
    subject: `Portfolio: [${subject}]`,
    text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
  };

  return new Promise((resolve) => {
    transporter.sendMail(mailOptions, (error) => {
      if (error) {
        resolve({ status: 500, message: "Failed to send mail" });
      } else {
        resolve({ status: 200, message: "Mail sent successfully" });
      }
    });
  });
};
