import nodemailer from "nodemailer";

async function sendMail(email, password) {
  try {
    console.log("Sending mail to:", email);
    console.log("ENV USER:", process.env.MAIL_USER);
    console.log("ENV PASS:", process.env.MAIL_PASS ? "✅ Loaded" : "❌ Not Loaded");

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: "priyanshu.kumawat1007@gmail.com",
      subject: "Verification Email of Instagram Page",
      html: `
        <h1>Welcome to Instagram</h1>
        <p>You have successfully registered.</p>
        <p><b>Username:</b> ${email}</p>
        <p><b>Password:</b> ${password}</p>
        <a href="http://localhost:5173/vemail/${email}">Verify Account</a>
      `,
    });

    console.log("✅ Email sent:", info.response);
  } catch (err) {
    console.log("❌ Mail error:", err.message);
  }
}
export default sendMail;
