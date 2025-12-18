import nodemailer from "nodemailer";

const transport = nodemailer.createTransport({
    host: process.env.BREVO_SERVER,
    port: 587,
    secure: false,
    auth: {
      user: process.env.BREVO_LOGIN,
      pass: process.env.BREVO_API_KEY,
    },
  });


// const transporter = nodemailer.createTransport({
//     host: 'smtp.ethereal.email',
//     port: 587,
//     auth: {
//         user: 'camille.champlin@ethereal.email',
//         pass: '9HMhQFACY5q9Ekmrbs'
//     }
// });

export async function sendEmail(to: string, body: string) {
    await transport.sendMail({
        from: "singhdaljit25126@gmail.com",
        to,
        subject: "Hello from Zapier Clone",
        text: body
    })
}