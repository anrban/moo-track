import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cow, Vaccination } from '@/types';
import { Syringe, Calendar } from 'lucide-react';

interface AddVaccinationFormProps {
  cows: Cow[];
  onAddVaccination: (cowId: string, vaccination: Omit<Vaccination, 'id'>) => void;
  onClose: () => void;
}

export function AddVaccinationForm({ cows, onAddVaccination, onClose }: AddVaccinationFormProps) {
  const [formData, setFormData] = useState({
    cowId: '',
    name: '',
    date: '',
    nextDue: '',
    veterinarian: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.cowId) return;
    
    const vaccination: Omit<Vaccination, 'id'> = {
      name: formData.name,
      date: formData.date,
      nextDue: formData.nextDue,
      completed: true,
      veterinarian: formData.veterinarian
    };
    
    onAddVaccination(formData.cowId, vaccination);
    onClose();
  };

  const vaccinationTypes = [
    'Annual Vaccination',
    'Booster Shot',
    'Routine Vaccination',
    'FMD Vaccine',
    'Anthrax Vaccine',
    'Blackleg Vaccine',
    'Brucellosis Vaccine',
    'Rabies Vaccine'
  ];

  const availableCows = cows.filter(cow => cow.healthStatus !== 'sick');

  return (
    <Card className="w-full max-w-2xl mx-auto animate-scale-in">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20">
        <CardTitle className="flex items-center gap-2 text-xl">
          <Syringe className="h-5 w-5 text-blue-600" />
          Schedule Vaccination
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="cowId" className="text-sm font-medium">Select Cattle</Label>
            <Select value={formData.cowId} onValueChange={(value) => setFormData({ ...formData, cowId: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Choose cattle for vaccination" />
              </SelectTrigger>
              <SelectContent>
                {availableCows.map((cow) => (
                  <SelectItem key={cow.id} value={cow.id}>
                    {cow.name} (#{cow.tagNumber}) - {cow.breed}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="vaccinationName" className="text-sm font-medium">Vaccination Type</Label>
            <Select value={formData.name} onValueChange={(value) => setFormData({ ...formData, name: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select vaccination type" />
              </SelectTrigger>
              <SelectContent>
                {vaccinationTypes.map((type) => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Vaccination Date
              </Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
                className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nextDue" className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Next Due Date
              </Label>
              <Input
                id="nextDue"
                type="date"
                value={formData.nextDue}
                onChange={(e) => setFormData({ ...formData, nextDue: e.target.value })}
                required
                className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="veterinarian" className="text-sm font-medium">Veterinarian Name</Label>
            <Input
              id="veterinarian"
              value={formData.veterinarian}
              onChange={(e) => setFormData({ ...formData, veterinarian: e.target.value })}
              placeholder="Dr. Smith"
              required
              className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-sm font-medium">Notes (Optional)</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Any additional notes about the vaccination..."
              className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
              <Syringe className="h-4 w-4 mr-2" />
              Schedule Vaccination
            </Button>
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}