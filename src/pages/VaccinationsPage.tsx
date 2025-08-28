import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, User, CheckCircle, AlertCircle } from 'lucide-react';
import { Cow } from '@/types';
import { useLanguage } from '@/contexts/LanguageContext';

interface VaccinationsPageProps {
  cows: Cow[];
}

export function VaccinationsPage({ cows }: VaccinationsPageProps) {
  const { t } = useLanguage();

  const allVaccinations = cows.flatMap(cow => 
    cow.vaccinations.map(vaccination => ({
      ...vaccination,
      cowName: cow.name,
      cowTag: cow.tagNumber
    }))
  );

  const upcomingVaccinations = allVaccinations
    .filter(v => {
      const nextDue = new Date(v.nextDue);
      const today = new Date();
      const monthFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
      return nextDue <= monthFromNow && !v.completed;
    })
    .sort((a, b) => new Date(a.nextDue).getTime() - new Date(b.nextDue).getTime());

  const recentVaccinations = allVaccinations
    .filter(v => v.completed)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10);

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold">{t('vaccination.schedule')}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="animate-slide-up">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-warning">
              <Clock className="h-5 w-5" />
              {t('dashboard.upcoming-vaccinations')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingVaccinations.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No upcoming vaccinations in the next 30 days.
              </p>
            ) : (
              <div className="space-y-3">
                {upcomingVaccinations.map((vaccination, index) => (
                  <div 
                    key={`${vaccination.id}-${vaccination.cowName}`}
                    className="flex items-center justify-between p-3 bg-muted rounded-lg animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="space-y-1">
                      <p className="font-medium">{vaccination.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {vaccination.cowName} (#{vaccination.cowTag})
                      </p>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        Due: {new Date(vaccination.nextDue).toLocaleDateString()}
                      </div>
                    </div>
                    <Badge variant="outline" className="bg-warning/10 text-warning">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      Pending
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="animate-slide-up" style={{ animationDelay: '200ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-success">
              <CheckCircle className="h-5 w-5" />
              Recent Vaccinations
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentVaccinations.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No recent vaccinations recorded.
              </p>
            ) : (
              <div className="space-y-3">
                {recentVaccinations.map((vaccination, index) => (
                  <div 
                    key={`${vaccination.id}-${vaccination.cowName}`}
                    className="flex items-center justify-between p-3 bg-muted rounded-lg animate-fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="space-y-1">
                      <p className="font-medium">{vaccination.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {vaccination.cowName} (#{vaccination.cowTag})
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(vaccination.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {vaccination.veterinarian}
                        </div>
                      </div>
                    </div>
                    <Badge className="bg-success text-success-foreground">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Completed
                    </Badge>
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