import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppLayout } from '@/components/AppLayout';
import { Dashboard } from '@/components/Dashboard';
import { CattlePage } from '@/pages/CattlePage';
import { VaccinationsPage } from '@/pages/VaccinationsPage';
import { AdoptionsPage } from '@/pages/AdoptionsPage';
import { AddCowPage } from '@/pages/AddCowPage';
import { AuthPage } from '@/pages/AuthPage';
import { AddCowForm } from '@/components/AddCowForm';
import { AddVaccinationForm } from '@/components/AddVaccinationForm';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { useCows } from '@/hooks/useCows';
import { Cow } from '@/types';

const Index = () => {
  const { cows, addCow, updateCow, deleteCow, addVaccination } = useCows();
  const [editingCow, setEditingCow] = useState<Cow | null>(null);
  const [showAddCowForm, setShowAddCowForm] = useState(false);
  const [showVaccinationForm, setShowVaccinationForm] = useState(false);

  const handleEditCow = (cow: Cow) => {
    setEditingCow(cow);
    // TODO: Open edit modal/form
  };

  return (
    <>
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/*" element={
          <AppLayout>
            <Routes>
              <Route 
                index 
                element={
                  <Dashboard 
                    cows={cows} 
                    onAddCow={() => setShowAddCowForm(true)}
                    onScheduleVaccination={() => setShowVaccinationForm(true)}
                  />
                } 
              />
              <Route path="cattle" element={<CattlePage cows={cows} onEditCow={handleEditCow} />} />
              <Route path="vaccinations" element={<VaccinationsPage cows={cows} />} />
              <Route path="adoptions" element={<AdoptionsPage cows={cows} />} />
              <Route path="add-cow" element={<AddCowPage />} />
            </Routes>
          </AppLayout>
        } />
      </Routes>

      {/* Add Cow Dialog */}
      <Dialog open={showAddCowForm} onOpenChange={setShowAddCowForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <AddCowForm 
            onAddCow={addCow}
            onClose={() => setShowAddCowForm(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Add Vaccination Dialog */}
      <Dialog open={showVaccinationForm} onOpenChange={setShowVaccinationForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <AddVaccinationForm 
            cows={cows}
            onAddVaccination={addVaccination}
            onClose={() => setShowVaccinationForm(false)}
          />
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Index;
