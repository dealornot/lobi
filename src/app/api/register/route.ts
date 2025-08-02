import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { sendPasswordEmail } from '@/lib/mailer';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    // Проверяем, не занят ли email
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ success: false, error: "Email already in use" }, { status: 400 });
    }

    // Генерируем пароль
    const password = Math.random().toString(36).slice(-8);
    const hashedPassword = await bcrypt.hash(password, 10);

    // Создаем пользователя в базе данных
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });

    // Отправляем письмо с паролем
    await sendPasswordEmail(email, password);

    return NextResponse.json({ success: true, message: "Registration successful. Password has been sent to your email." });

  } catch (error) {
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
}
