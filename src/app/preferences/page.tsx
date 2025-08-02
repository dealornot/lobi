'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslation } from 'react-i18next';

export default function PreferencesPage() {
  const { t } = useTranslation();
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('Preferences')}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col space-y-4">
        <div>
          <label htmlFor="language">{t('Language')}</label>
          <Select defaultValue="en">
            <SelectTrigger id="language">
              <SelectValue placeholder={t('Select language')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">{t('English')}</SelectItem>
              <SelectItem value="ru">{t('Русский')}</SelectItem>
              <SelectItem value="ua">{t('Українська')}</SelectItem>
              <SelectItem value="es">{t('Español')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label htmlFor="country">{t('Country')}</label>
          <Select defaultValue="us">
            <SelectTrigger id="country">
              <SelectValue placeholder={t('Select country')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="us">{t('United States')}</SelectItem>
              <SelectItem value="ua">{t('Ukraine')}</SelectItem>
              <SelectItem value="es">{t('Spain')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label htmlFor="currency">{t('Currency')}</label>
          <Select defaultValue="usd">
            <SelectTrigger id="currency">
              <SelectValue placeholder={t('Select currency')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="usd">{t('USD')}</SelectItem>
              <SelectItem value="eur">{t('EUR')}</SelectItem>
              <SelectItem value="uah">{t('UAH')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label htmlFor="timezone">{t('Timezone')}</label>
          <Select defaultValue="utc">
            <SelectTrigger id="timezone">
              <SelectValue placeholder={t('Select timezone')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="utc">{t('UTC')}</SelectItem>
              <SelectItem value="gmt">{t('GMT')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label htmlFor="datetime">{t('Date/Time Format')}</label>
          <Select defaultValue="mm-dd-yyyy">
            <SelectTrigger id="datetime">
              <SelectValue placeholder={t('Select format')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="mm-dd-yyyy">{t('MM/DD/YYYY')}</SelectItem>
              <SelectItem value="dd-mm-yyyy">{t('DD/MM/YYYY')}</SelectItem>
              <SelectItem value="yyyy-mm-dd">{t('YYYY-MM-DD')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button>{t('Save')}</Button>
      </CardContent>
    </Card>
  );
}
