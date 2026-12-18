import EmptyState from '../components/ui/emptystate';
import Button from '../components/ui/button';

export default function Exercise() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Exercise</h2>
      <EmptyState
        title="No workouts logged yet"
        description="Track your exercises and activity level here."
        action={<Button>Add Workout</Button>}
      />
    </div>
  );
}