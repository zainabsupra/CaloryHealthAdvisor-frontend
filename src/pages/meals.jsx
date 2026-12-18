import EmptyState from '../components/ui/emptystate';
import Button from '../components/ui/button';

export default function Meals() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Meals</h2>
      <EmptyState
        title="No meals logged yet"
        description="Start tracking your daily calories and macros here."
        action={<Button>Log Meal</Button>}
      />
    </div>
  );
}