'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { useTranslation } from 'react-i18next';

export default function RegisterPage() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  const handleRegister = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setIsRegistered(true);
      } else {
        toast.error(data.error || t("Registration failed"));
      }
    } catch (error) {
      toast.error(t("Network error"));
    } finally {
      setIsLoading(false);
    }
  };

  if (isRegistered) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <Card className="w-full max-w-sm text-center">
          <CardHeader>
            <CardTitle>{t('Thank you for registering!')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">{t('Your password has been sent to your email.')}</p>
            <Button asChild>
              <a href="/login?new_user=true">{t('Go to Login')}</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex h-screen items-center justify-center bg-gray-50">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>{t('Register')}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col space-y-4">
          <Input
            type="email"
            placeholder={t('Email')}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
          />
          <Button onClick={handleRegister} disabled={isLoading}>
            {isLoading ? t('Registering...') : t('Register')}
          </Button>
          <p className="text-center text-sm">
            {t('Already have an account?')}{' '}
            <a href="/login" className="underline">{t('Login')}</a>
          </p>
        </CardContent>
      </Card>
      <Toaster />
    </div>
  );
}
