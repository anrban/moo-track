import { useState } from 'react';
import { CowCard } from '@/components/CowCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter } from 'lucide-react';
import { Cow } from '@/types';
import { useLanguage } from '@/contexts/LanguageContext';

interface CattlePageProps {
  cows: Cow[];
  onEditCow: (cow: Cow) => void;
}

export function CattlePage({ cows, onEditCow }: CattlePageProps) {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [healthFilter, setHealthFilter] = useState<string>('all');

  const filteredCows = cows.filter(cow => {
    const matchesSearch = cow.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cow.tagNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cow.breed.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesHealth = healthFilter === 'all' || cow.healthStatus === healthFilter;
    return matchesSearch && matchesHealth;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <h1 className="text-2xl font-bold">{t('nav.cattle')}</h1>
        
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search cattle..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 w-full sm:w-64"
            />
          </div>
          
          <Select value={healthFilter} onValueChange={setHealthFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by health" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="healthy">{t('status.healthy')}</SelectItem>
              <SelectItem value="sick">{t('status.sick')}</SelectItem>
              <SelectItem value="needs-attention">{t('status.needs-attention')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCows.map((cow, index) => (
          <div 
            key={cow.id} 
            className="animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CowCard cow={cow} onEdit={onEditCow} />
          </div>
        ))}
      </div>

      {filteredCows.length === 0 && (
        <div className="text-center py-12 animate-fade-in">
          <p className="text-muted-foreground">No cattle found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}