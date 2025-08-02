'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from 'react-i18next';

export default function DashboardPage() {
    const { t } = useTranslation();

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="relative group claim-button">
                <div className="blur-sm">
                    <CardHeader>
                        <CardTitle>{t('AML Risk')}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center">
                        <div className="text-4xl font-bold">+</div>
                        <p className="text-sm text-gray-500">{t('Add Wallet')}</p>
                        <p className="text-xs text-gray-400 text-center mt-2">
                            {t('BitOK allows to monitor your wallets (BTC, ETH, TRX) on AML risks')}
                        </p>
                    </CardContent>
                </div>
                <div className="button-interact-overlay">
                    <p className="button-interact-text">Click to Start &gt;</p>
                </div>
            </Card>
            <Card className="relative group claim-button">
                <div className="blur-sm">
                    <CardHeader>
                        <CardTitle>{t('Asset Distribution')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-500">{t('Connect wallet to see asset distribution')}</p>
                    </CardContent>
                </div>
                <div className="button-interact-overlay">
                    <p className="button-interact-text">Click to Start &gt;</p>
                </div>
            </Card>
            <Card className="relative group md:col-span-2 lg:col-span-4 claim-button">
                <div className="blur-sm">
                    <CardHeader>
                        <CardTitle>{t('Asset Value')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-500">{t('Connect wallet to see asset value')}</p>
                    </CardContent>
                </div>
                <div className="button-interact-overlay">
                    <p className="button-interact-text">Click to Start &gt;</p>
                </div>
            </Card>
        </div>
    );
}
