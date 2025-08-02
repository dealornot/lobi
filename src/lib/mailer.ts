import nodemailer from 'nodemailer';

const smtpConfig = {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: true, // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
};

const transporter = nodemailer.createTransport(smtpConfig);

export const sendPasswordEmail = async (to: string, password: string) => {
    const mailOptions = {
        from: process.env.SMTP_USER,
        to,
        subject: 'Добро пожаловать в AML-Trust!',
        html: `<p>Спасибо за регистрацию! Ваш пароль: <strong>${password}</strong></p>`,
    };

    await transporter.sendMail(mailOptions);
};
