const nodemailer = require('nodemailer');

const sendEmail = async (firstname, lastname, email, message, mobile) => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST, 
    port: process.env.SMTP_PORT,
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const mailOptions = {
    from: process.env.SMTP_USER,
    to: process.env.CONTACT_EMAIL,
    subject: `Enquiry from Mr/Mrs ${firstname}`,
    text: `You have a new enquiry message:\n\nFirst Name: ${firstname}\nLast Name: ${lastname}\nEmail: ${email}\nMobile: ${mobile}\nMessage: ${message}`,
  };
  await transporter.sendMail(mailOptions);
}

module.exports = sendEmail;