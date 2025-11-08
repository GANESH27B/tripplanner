'use client';
import React from 'react';
import { MapPin, Milestone, Smartphone, Bus, Phone, Star } from 'lucide-react';
import { useTranslation } from '@/lib/i18n';
import { Card, CardContent } from '@/components/ui/card';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title }) => (
  <Card className="flex cursor-pointer flex-col items-center justify-center p-6 text-center transition-all hover:shadow-lg hover:-translate-y-1">
    <CardContent className="p-0">
      <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
        {icon}
      </div>
      <p className="font-semibold text-foreground">{title}</p>
    </CardContent>
  </Card>
);

const FeatureGrid = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: <MapPin className="h-12 w-12 text-primary" />,
      title: t('searchBusStopNearMe'),
    },
    {
      icon: <Milestone className="h-12 w-12 text-primary" />,
      title: t('searchBusesBetweenTwoLocations'),
    },
    {
      icon: <Smartphone className="h-12 w-12 text-primary" />,
      title: t('trackBusByReservation'),
    },
    {
      icon: <Bus className="h-12 w-12 text-primary" />,
      title: t('trackBusByVehicle'),
    },
    {
      icon: <Phone className="h-12 w-12 text-primary" />,
      title: t('emergency'),
    },
    {
      icon: <Star className="h-12 w-12 text-primary" />,
      title: t('myFavourites'),
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
      {features.map((feature, index) => (
        <FeatureCard key={index} {...feature} />
      ))}
    </div>
  );
};

export default FeatureGrid;
