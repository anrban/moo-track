import { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Heart, Edit3, AlertTriangle } from 'lucide-react';
import { Cow } from '@/types';
import { useLanguage } from '@/contexts/LanguageContext';
import { animateHover } from '@/lib/animations';
import cowIcon from '@/assets/cow-icon.png';

interface CowCardProps {
  cow: Cow;
  onEdit: (cow: Cow) => void;
}

export function CowCard({ cow, onEdit }: CowCardProps) {
  const { t } = useLanguage();
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    if (cardRef.current) animateHover.scale(cardRef.current);
  };

  const handleMouseLeave = () => {
    if (cardRef.current) animateHover.scaleReset(cardRef.current);
  };

  const getHealthStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'bg-success text-success-foreground';
      case 'sick':
        return 'bg-destructive text-destructive-foreground';
      case 'needs-attention':
        return 'bg-warning text-warning-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getHealthIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <Heart className="h-4 w-4" />;
      case 'sick':
        return <AlertTriangle className="h-4 w-4" />;
      case 'needs-attention':
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <Heart className="h-4 w-4" />;
    }
  };

  const calculateAge = (birthDate: string) => {
    const birth = new Date(birthDate);
    const today = new Date();
    const years = today.getFullYear() - birth.getFullYear();
    const months = today.getMonth() - birth.getMonth();
    
    if (years > 0) {
      return `${years}y ${months >= 0 ? months : 12 + months}m`;
    }
    return `${months >= 0 ? months : 12 + months}m`;
  };

  return (
    <Card 
      ref={cardRef}
      className="group bg-gradient-to-br from-card to-card/80 border-primary/10 hover:border-primary/30 transition-all duration-300 cursor-pointer shadow-soft"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
              <Heart className="h-6 w-6 text-primary" />
            </div>
            <div className="text-left">
              <CardTitle className="text-lg font-bold leading-tight">{cow.name}</CardTitle>
              <p className="text-sm text-muted-foreground font-medium mt-1">#{cow.tagNumber}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(cow)}
            className="h-8 w-8 p-0"
          >
            <Edit3 className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-left">{t('cow.breed')}:</span>
          <span className="text-sm font-medium text-right">{cow.breed}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-left">{t('cow.age')}:</span>
          <span className="text-sm font-medium text-right">{calculateAge(cow.birthDate)}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-left">{t('cow.health-status')}:</span>
          <Badge className={`gap-1 ${getHealthStatusColor(cow.healthStatus)}`}>
            {getHealthIcon(cow.healthStatus)}
            {t(`status.${cow.healthStatus}`)}
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-left">{t('cow.last-checkup')}:</span>
          <div className="flex items-center gap-1 text-sm text-muted-foreground font-medium">
            <Calendar className="h-3 w-3" />
            {new Date(cow.lastCheckup).toLocaleDateString()}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-left">{t('adoption.title')}:</span>
          <Badge variant={cow.adoptionStatus === 'available' ? 'outline' : 'secondary'}>
            {t(`adoption.${cow.adoptionStatus}`)}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}