import { AddCowForm } from '@/components/AddCowForm';
import { useCows } from '@/hooks/useCows';
import { useNavigate } from 'react-router-dom';

export function AddCowPage() {
  const { addCow } = useCows();
  const navigate = useNavigate();

  const handleAddCow = (cow: any) => {
    addCow(cow);
    navigate('/cattle');
  };

  const handleClose = () => {
    navigate(-1);
  };

  return (
    <div className="container mx-auto py-6">
      <AddCowForm onAddCow={handleAddCow} onClose={handleClose} />
    </div>
  );
}