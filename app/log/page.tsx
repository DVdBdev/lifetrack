import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle } from 'lucide-react';

export default function LogEntryPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 text-2xl font-bold text-white">Log Entry</h1>
      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <PlusCircle className="h-8 w-8 text-indigo-400" />
          <div>
            <CardTitle>Coming soon</CardTitle>
            <CardDescription>
              The entry form will be built in a future PR. Choose a category, fill in details, and
              save.
            </CardDescription>
          </div>
        </CardHeader>
      </Card>
    </div>
  );
}
