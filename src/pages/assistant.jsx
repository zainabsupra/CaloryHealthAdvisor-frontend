import Card from '../components/ui/card';

export default function Assistant() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">AI Assistant</h2>
      <Card title="Chat">
        <p className="text-sm text-slate-600">
          Your CaloryHealthAdvisor chatbot interface will live here.
        </p>
      </Card>
    </div>
  );
}