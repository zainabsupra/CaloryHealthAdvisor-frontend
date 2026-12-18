import Card from '../components/ui/card';
import Input from '../components/ui/input';
import Button from '../components/ui/button';

export default function Profile() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Profile</h2>
      <Card title="Your Details">
        <div className="space-y-3">
          <Input label="Display Name" placeholder="Enter your name" />
          <Input label="Dietary Preferences" placeholder="e.g., Vegetarian, High Protein" />
          <Button>Save Profile</Button>
        </div>
      </Card>
    </div>
  );
}