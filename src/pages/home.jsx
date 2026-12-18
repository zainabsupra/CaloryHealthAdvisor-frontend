
import Card from '../components/ui/card';
import Button from '../components/ui/button';

export default function Home() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Home</h2>
      <Card title="Welcome back">
        <p className="mb-4 text-sm text-slate-600">
          Your daily nutrition and fitness overview will appear here.
        </p>
        <Button>Get Started</Button>
      </Card>
    </div>
  );
}