
const nodemailer = require("nodemailer");

const sendEmail = async ({ to, subject, html }) => {
  const emailUser = process.env.EMAIL_USER;
  const emailPassword = process.env.EMAIL_APP_PASSWORD;

  if (!emailUser || !emailPassword) {
    throw new Error("Email configuration is missing in .env");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: emailUser,
      pass: emailPassword.replace(/\s/g, "")
    }
  });

  return await transporter.sendMail({
    from: `"HireSphere" <${emailUser}>`,
    to,
    subject,
    html
  });
};

module.exports = sendEmail;
