import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cow } from '@/types';
import { Plus, Heart } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface AddCowFormProps {
  onAddCow: (cow: Omit<Cow, 'id'>) => void;
  onClose: () => void;
}

export function AddCowForm({ onAddCow, onClose }: AddCowFormProps) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    tagNumber: '',
    breed: '',
    birthDate: '',
    gender: 'female' as 'male' | 'female',
    healthStatus: 'healthy' as 'healthy' | 'sick' | 'needs-attention',
    lastCheckup: '',
    notes: '',
    isPregnant: false,
    expectedCalvingDate: '',
    pregnancyNotes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newCow: Omit<Cow, 'id'> = {
      ...formData,
      vaccinations: [],
      adoptionStatus: 'available'
    };
    onAddCow(newCow);
    onClose();
  };

  const cowBreeds = [
    'Holstein', 'Jersey', 'Angus', 'Hereford', 'Charolais', 'Simmental',
    'Limousin', 'Brahman', 'Gir', 'Sahiwal', 'Red Sindhi', 'Tharparkar'
  ];

  return (
    <Card className="w-full max-w-2xl mx-auto animate-scale-in">
      <CardHeader className="bg-gradient-to-r from-primary/10 to-primary/5 text-center">
        <CardTitle className="flex items-center justify-center gap-3 text-xl font-bold">
          <Plus className="h-6 w-6 text-primary" />
          Add New Cattle
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="name" className="text-sm font-semibold text-left block">Cattle Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter cattle name"
                required
                className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="tagNumber" className="text-sm font-semibold text-left block">Tag Number</Label>
              <Input
                id="tagNumber"
                value={formData.tagNumber}
                onChange={(e) => setFormData({ ...formData, tagNumber: e.target.value })}
                placeholder="e.g., A001"
                required
                className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="breed" className="text-sm font-semibold text-left block">Breed</Label>
              <Select value={formData.breed} onValueChange={(value) => setFormData({ ...formData, breed: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select breed" />
                </SelectTrigger>
                <SelectContent>
                  {cowBreeds.map((breed) => (
                    <SelectItem key={breed} value={breed}>{breed}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-3">
              <Label htmlFor="gender" className="text-sm font-semibold text-left block">Gender</Label>
              <Select value={formData.gender} onValueChange={(value: 'male' | 'female') => setFormData({ ...formData, gender: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="male">Male</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="birthDate" className="text-sm font-semibold text-left block">Birth Date</Label>
              <Input
                id="birthDate"
                type="date"
                value={formData.birthDate}
                onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                required
                className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="lastCheckup" className="text-sm font-semibold text-left block">Last Checkup</Label>
              <Input
                id="lastCheckup"
                type="date"
                value={formData.lastCheckup}
                onChange={(e) => setFormData({ ...formData, lastCheckup: e.target.value })}
                required
                className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label htmlFor="healthStatus" className="text-sm font-semibold text-left block">Health Status</Label>
            <Select value={formData.healthStatus} onValueChange={(value: 'healthy' | 'sick' | 'needs-attention') => setFormData({ ...formData, healthStatus: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="healthy">Healthy</SelectItem>
                <SelectItem value="needs-attention">Needs Attention</SelectItem>
                <SelectItem value="sick">Sick</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {formData.gender === 'female' && (
            <div className="bg-gradient-to-r from-pink-50 to-rose-50 dark:from-pink-950/20 dark:to-rose-950/20 p-4 rounded-lg border border-pink-200 dark:border-pink-800 space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="isPregnant"
                  checked={formData.isPregnant}
                  onCheckedChange={(checked) => setFormData({ ...formData, isPregnant: checked })}
                />
                <Label htmlFor="isPregnant" className="flex items-center gap-2 text-sm font-semibold">
                  <Heart className="h-4 w-4 text-pink-500" />
                  Is Pregnant
                </Label>
              </div>
              
              {formData.isPregnant && (
                  <div className="space-y-4 animate-fade-in">
                    <div className="space-y-3">
                      <Label htmlFor="expectedCalvingDate" className="text-sm font-semibold text-left block">Expected Calving Date</Label>
                    <Input
                      id="expectedCalvingDate"
                      type="date"
                      value={formData.expectedCalvingDate}
                      onChange={(e) => setFormData({ ...formData, expectedCalvingDate: e.target.value })}
                      className="transition-all duration-200 focus:ring-2 focus:ring-pink-500/20"
                    />
                  </div>
                    <div className="space-y-3">
                      <Label htmlFor="pregnancyNotes" className="text-sm font-semibold text-left block">Pregnancy Notes</Label>
                    <Textarea
                      id="pregnancyNotes"
                      value={formData.pregnancyNotes}
                      onChange={(e) => setFormData({ ...formData, pregnancyNotes: e.target.value })}
                      placeholder="Any notes about the pregnancy..."
                      className="transition-all duration-200 focus:ring-2 focus:ring-pink-500/20"
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="space-y-3">
            <Label htmlFor="notes" className="text-sm font-semibold text-left block">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Additional notes about the cattle..."
              className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70">
              <Plus className="h-4 w-4 mr-2" />
              Add Cattle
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