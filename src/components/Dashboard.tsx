import { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, User, Heart, AlertTriangle, Calendar, Plus, Syringe, Baby } from 'lucide-react';
import { Cow as CowType } from '@/types';
import { useLanguage } from '@/contexts/LanguageContext';
import { animateIn } from '@/lib/animations';

interface DashboardProps {
  cows: CowType[];
  onAddCow: () => void;
  onScheduleVaccination: () => void;
}

export function Dashboard({ cows, onAddCow, onScheduleVaccination }: DashboardProps) {
  const { t } = useLanguage();
  const headerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate elements on mount
    if (headerRef.current) animateIn.fadeIn(headerRef.current, 0);
    if (statsRef.current) animateIn.stagger(Array.from(statsRef.current.children), 100);
    if (cardsRef.current) animateIn.stagger(Array.from(cardsRef.current.children), 150);
  }, []);

  const totalCows = cows.length;
  const healthyCows = cows.filter(cow => cow.healthStatus === 'healthy').length;
  const sickCows = cows.filter(cow => cow.healthStatus === 'sick').length;
  const adoptedCows = cows.filter(cow => cow.adoptionStatus === 'adopted').length;
  const pregnantCows = cows.filter(cow => cow.isPregnant).length;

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

  return (
    <div className="space-y-8">
      <div ref={headerRef} className="flex items-center justify-between opacity-0">
        <div className="text-left">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent leading-tight">
            {t('nav.dashboard')}
          </h1>
          <p className="text-muted-foreground mt-2 text-base font-medium">Manage your cattle farm efficiently</p>
        </div>
        <div className="flex gap-3">
          <Button 
            onClick={onScheduleVaccination} 
            variant="outline" 
            className="group transition-all duration-300 hover:border-primary hover:text-primary"
          >
            <Syringe className="h-4 w-4 mr-2 group-hover:rotate-12 transition-transform" />
            Schedule Vaccination
          </Button>
          <Button 
            onClick={onAddCow} 
            className="bg-gradient-to-r from-primary to-accent shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Cattle
          </Button>
        </div>
      </div>

      <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card className="group opacity-0 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 hover:shadow-lg transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-semibold text-left">{t('dashboard.total-cattle')}</CardTitle>
            <Users className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-3xl font-bold text-primary text-left leading-none mb-1">{totalCows}</div>
            <p className="text-xs text-muted-foreground text-left font-medium">
              Total registered cattle
            </p>
          </CardContent>
        </Card>

        <Card className="group opacity-0 bg-gradient-to-br from-success/5 to-success/10 border-success/20 hover:shadow-lg transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-semibold text-left">Healthy Cattle</CardTitle>
            <Heart className="h-5 w-5 text-success group-hover:scale-110 transition-transform" />
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-3xl font-bold text-success text-left leading-none mb-1">{healthyCows}</div>
            <p className="text-xs text-muted-foreground text-left font-medium">
              {((healthyCows / totalCows) * 100 || 0).toFixed(1)}% of total
            </p>
          </CardContent>
        </Card>

        <Card className="group opacity-0 bg-gradient-to-br from-warning/5 to-warning/10 border-warning/20 hover:shadow-lg transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-semibold text-left">{t('dashboard.needs-attention')}</CardTitle>
            <AlertTriangle className="h-5 w-5 text-warning group-hover:scale-110 transition-transform" />
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-3xl font-bold text-warning text-left leading-none mb-1">{sickCows}</div>
            <p className="text-xs text-muted-foreground text-left font-medium">
              Require immediate care
            </p>
          </CardContent>
        </Card>

        <Card className="group opacity-0 bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20 hover:shadow-lg transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-semibold text-left">Adoptions</CardTitle>
            <User className="h-5 w-5 text-accent group-hover:scale-110 transition-transform" />
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-3xl font-bold text-accent text-left leading-none mb-1">{adoptedCows}</div>
            <p className="text-xs text-muted-foreground text-left font-medium">
              Successfully adopted
            </p>
          </CardContent>
        </Card>

        <Card className="group opacity-0 bg-gradient-to-br from-farm-brown/5 to-farm-brown/10 border-farm-brown/20 hover:shadow-lg transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-semibold text-left">Pregnant Cattle</CardTitle>
            <Baby className="h-5 w-5 text-farm-brown group-hover:scale-110 transition-transform" />
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-3xl font-bold text-farm-brown text-left leading-none mb-1">{pregnantCows}</div>
            <p className="text-xs text-muted-foreground text-left font-medium">
              Expecting calves
            </p>
          </CardContent>
        </Card>
      </div>

      <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="group opacity-0 bg-gradient-to-br from-warning/5 to-warning/10 border-warning/20 hover:shadow-xl transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-warning">
              <Calendar className="h-5 w-5 group-hover:rotate-12 transition-transform" />
              {t('dashboard.upcoming-vaccinations')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingVaccinations.length === 0 ? (
              <div className="text-center py-8 px-4">
                <Syringe className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground font-medium text-sm leading-relaxed">
                  No upcoming vaccinations in the next 30 days.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {upcomingVaccinations.slice(0, 3).map((vaccination, index) => (
                  <div key={vaccination.id} className="flex items-center justify-between p-4 bg-card rounded-lg border border-warning/20 hover:bg-warning/5 transition-colors">
                    <div className="text-left">
                      <p className="font-semibold text-base leading-tight">{vaccination.name}</p>
                      <p className="text-sm text-muted-foreground mt-1 font-medium">
                        {vaccination.cowName} (#{vaccination.cowTag})
                      </p>
                    </div>
                    <Badge variant="outline" className="bg-warning/10 text-warning border-warning/30">
                      {new Date(vaccination.nextDue).toLocaleDateString()}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="group opacity-0 bg-gradient-to-br from-farm-brown/5 to-farm-brown/10 border-farm-brown/20 hover:shadow-xl transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-farm-brown">
              <Baby className="h-5 w-5 group-hover:scale-110 transition-transform" />
              Pregnancy Dashboard
            </CardTitle>
          </CardHeader>
          <CardContent>
            {pregnantCows === 0 ? (
              <div className="text-center py-8 px-4">
                <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground font-medium text-sm leading-relaxed">
                  No pregnant cattle currently.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {cows.filter(cow => cow.isPregnant).slice(0, 3).map((cow) => (
                  <div key={cow.id} className="flex items-center justify-between p-4 bg-card rounded-lg border border-farm-brown/20 hover:bg-farm-brown/5 transition-colors">
                    <div className="text-left">
                      <p className="font-semibold text-base leading-tight">{cow.name}</p>
                      <p className="text-sm text-muted-foreground mt-1 font-medium">
                        Tag: #{cow.tagNumber} • {cow.breed}
                      </p>
                    </div>
                    <Badge variant="outline" className="bg-farm-brown/10 text-farm-brown border-farm-brown/30">
                      {cow.expectedCalvingDate ? 
                        `Due: ${new Date(cow.expectedCalvingDate).toLocaleDateString()}` : 
                        'Pregnant'
                      }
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