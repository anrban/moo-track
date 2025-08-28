import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, Calendar, User, DollarSign, Phone } from 'lucide-react';
import { Cow } from '@/types';
import { useLanguage } from '@/contexts/LanguageContext';
import cowIcon from '@/assets/farm-hero.jpg';

interface AdoptionsPageProps {
  cows: Cow[];
}

export function AdoptionsPage({ cows }: AdoptionsPageProps) {
  const { t } = useLanguage();

  const availableForAdoption = cows.filter(cow => cow.adoptionStatus === 'available');
  const adoptedCows = cows.filter(cow => cow.adoptionStatus === 'adopted');

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold">{t('nav.adoptions')}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="animate-slide-up">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-accent">
              <Heart className="h-5 w-5" />
              {t('adoption.available')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {availableForAdoption.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No cattle currently available for adoption.
              </p>
            ) : (
              <div className="space-y-4">
                {availableForAdoption.map((cow, index) => (
                  <div 
                    key={cow.id}
                    className="flex items-center gap-4 p-4 bg-muted rounded-lg animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <img src={cowIcon} alt="Cow" className="h-12 w-12" />
                    <div className="flex-1">
                      <h3 className="font-medium">{cow.name}</h3>
                      <p className="text-sm text-muted-foreground">#{cow.tagNumber} • {cow.breed}</p>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                        <Heart className="h-3 w-3" />
                        {t(`status.${cow.healthStatus}`)}
                      </div>
                    </div>
                    <Badge className="bg-accent text-accent-foreground">
                      {t('adoption.available')}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="animate-slide-up" style={{ animationDelay: '200ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <User className="h-5 w-5" />
              {t('adoption.adopted')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {adoptedCows.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No cattle have been adopted yet.
              </p>
            ) : (
              <div className="space-y-4">
                {adoptedCows.map((cow, index) => (
                  <div 
                    key={cow.id}
                    className="space-y-3 p-4 bg-muted rounded-lg animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center gap-4">
                      <img src={cowIcon} alt="Cow" className="h-12 w-12" />
                      <div className="flex-1">
                        <h3 className="font-medium">{cow.name}</h3>
                        <p className="text-sm text-muted-foreground">#{cow.tagNumber} • {cow.breed}</p>
                      </div>
                      <Badge className="bg-primary text-primary-foreground">
                        {t('adoption.adopted')}
                      </Badge>
                    </div>
                    
                    {cow.adoptionDetails && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                        <div className="flex items-center gap-2">
                          <User className="h-3 w-3 text-muted-foreground" />
                          <span className="text-muted-foreground">{t('adoption.adopted-by')}:</span>
                          <span>{cow.adoptionDetails.adoptedBy}</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Calendar className="h-3 w-3 text-muted-foreground" />
                          <span className="text-muted-foreground">{t('adoption.date')}:</span>
                          <span>{cow.adoptionDetails.adoptionDate && new Date(cow.adoptionDetails.adoptionDate).toLocaleDateString()}</span>
                        </div>
                        
                        {cow.adoptionDetails.contact && (
                          <div className="flex items-center gap-2">
                            <Phone className="h-3 w-3 text-muted-foreground" />
                            <span className="text-muted-foreground">{t('adoption.contact')}:</span>
                            <span>{cow.adoptionDetails.contact}</span>
                          </div>
                        )}
                        
                        {cow.adoptionDetails.adoptionFee && (
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-3 w-3 text-muted-foreground" />
                            <span className="text-muted-foreground">{t('adoption.fee')}:</span>
                            <span>${cow.adoptionDetails.adoptionFee}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}