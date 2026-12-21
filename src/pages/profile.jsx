import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import Card from '../components/ui/card';
import Input from '../components/ui/input';
import Button from '../components/ui/button';

export default function Profile() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Profile</h2>
      <Card title="Your Details">
        <div className="space-y-3">
          <Input label="Display Name" placeholder="Enter your name" />
          <Input label="Dietary Preferences" placeholder="e.g., Vegetarian, High Protein" />
          <Button>Save Profile</Button>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-2 w-full rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
          >
            Log Out
          </button>
        </div>
      </Card>
    </div>
  );
}