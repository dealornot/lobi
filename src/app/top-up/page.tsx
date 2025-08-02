'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useTranslation } from 'react-i18next';

const packages = [
    { checks: 10, price: 9.99 },
    { checks: 50, price: 44.99 },
    { checks: 100, price: 79.99 },
];

export default function TopUpPage() {
    const { t } = useTranslation();
    const [selectedPackage, setSelectedPackage] = useState(packages[0]);
    return (
        <Card>
            <CardHeader>
                <CardTitle>{t('Top Up')}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col space-y-4">
                <p>{t('Choose a package:')}</p>
                <div className="flex space-x-4">
                    {packages.map(p => (
                        <Button
                            key={p.checks}
                            variant={selectedPackage.checks === p.checks ? 'default' : 'outline'}
                            onClick={() => setSelectedPackage(p)}
                        >
                            {p.checks} {t('checks')} - ${p.price}
                        </Button>
                    ))}
                </div>
                <Button>{t('Next')}</Button>
            </CardContent>
        </Card>
    );
}
