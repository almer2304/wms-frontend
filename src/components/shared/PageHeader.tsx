import { Info } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

interface PageHeaderProps {
  title: string;
  description?: string;
  helpText?: string;
  children?: React.ReactNode;
}

export function PageHeader({ title, description, helpText, children }: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          {helpText && (
            <Popover>
              <PopoverTrigger asChild>
                <button className="text-muted-foreground hover:text-primary transition-colors focus:outline-none">
                  <Info className="w-5 h-5" />
                  <span className="sr-only">Info Halaman</span>
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-80 text-sm" align="start">
                {helpText}
              </PopoverContent>
            </Popover>
          )}
        </div>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}
