import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { History } from 'lucide-react';

export default function HistoryPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 text-2xl font-bold text-white">History</h1>
      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <History className="h-8 w-8 text-indigo-400" />
          <div>
            <CardTitle>Coming soon</CardTitle>
            <CardDescription>
              Your full log history with filtering and search will be available in a future PR.
            </CardDescription>
          </div>
        </CardHeader>
      </Card>
    </div>
  );
}
