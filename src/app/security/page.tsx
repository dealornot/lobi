'use client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTranslation } from 'react-i18next';

export default function SecurityPage() {
  const { t } = useTranslation();
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('Security')}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
            <Input type="text" placeholder={t('Bind Telegram')} />
            <Button>{t('Bind Telegram')}</Button>
        </div>
        <div className="flex items-center justify-between">
            <Input type="text" placeholder={t('Bind Phone')} />
            <Button>{t('Bind Phone')}</Button>
        </div>
        <div className="flex items-center justify-between">
            <p>{t('Email Confirmation')}</p>
            <Button>{t('Re-Send Email')}</Button>
        </div>
        <div>
            <label htmlFor="password">{t('New Password')}</label>
            <Input id="password" type="password"/>
        </div>
        <div>
            <label htmlFor="confirm-password">{t('Confirm New Password')}</label>
            <Input id="confirm-password" type="password"/>
        </div>
        <Button>{t('Change Password')}</Button>
      </CardContent>
    </Card>
  );
}
