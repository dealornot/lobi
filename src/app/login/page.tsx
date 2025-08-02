'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { useTranslation } from 'react-i18next';

function LoginContent() {
  const { t } = useTranslation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (searchParams.get('new_user') === 'true') {
      toast.success(t('Gift for new users'), {
        description: t('You have received 1 free check!'),
        duration: 8000,
      });
    }
  }, [searchParams, t]);

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(data.message);
        router.push('/dashboard');
      } else {
        toast.error(data.error || t("Login failed"));
      }
    } catch (error) {
      toast.error(t("Network error"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>{t('Login')}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col space-y-4">
          <Input
            type="email"
            placeholder={t('Email')}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
          />
          <Input
            type="password"
            placeholder={t('Password')}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
          />
          <Button onClick={handleLogin} disabled={isLoading}>
            {isLoading ? t('Logging in...') : t('Login')}
          </Button>
          <p className="text-center text-sm">
            {t("Don't have an account?")} <a href="/register" className="underline">{t('Register')}</a>
          </p>
        </CardContent>
      </Card>
      <Toaster />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginContent />
    </Suspense>
  );
}
