// const nodemailer = require('nodemailer');
// module.exports = async ({ name, email, subject, message }) => {
//   if (!process.env.SMTP_USER) return;
//   const t = nodemailer.createTransport({ host: process.env.SMTP_HOST, port: +process.env.SMTP_PORT, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
//   await t.sendMail({ from: process.env.SMTP_USER, to: process.env.NOTIFY_TO, replyTo: email, subject: `Portfolio: ${subject}`, text: `From: ${name} <${email}>\n\n${message}` });
// };



const { Resend } = require('resend');

let resend;

module.exports = async ({ name, email, subject, message }) => {
  if (!process.env.RESEND_API_KEY) {
    throw new Error('RESEND_API_KEY is required to send contact notifications');
  }

  if (!resend) {
    resend = new Resend(process.env.RESEND_API_KEY);
  }

  const { data, error } = await resend.emails.send({
    from: process.env.MAIL_FROM,
    to: [process.env.NOTIFY_TO],

    replyTo: email,

    subject: `Portfolio: ${subject}`,

    text: `From: ${name} <${email}>\n\n${message}`

  });

  if (error) {
    throw new Error(error.message);
  }

  console.log('Email sent successfully:', data.id);

  return data;
};
