'use client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTranslation } from 'react-i18next';

export default function PaymentsPage() {
  const { t } = useTranslation();
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('Payments')}</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>{t('Add Payment Method')}</Button>
      </CardContent>
    </Card>
  );
}
