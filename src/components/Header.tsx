import { BookOpen } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b-2 border-gray-200 bg-white sticky top-0 z-10 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary text-primary-foreground">
            <BookOpen className="h-5 w-5" strokeWidth={2} />
          </div>
          <div>
            <h1 className="text-xl font-bold">CA Monk Blog</h1>
            <p className="text-xs text-muted-foreground">
              Finance & Accounting Insights
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
