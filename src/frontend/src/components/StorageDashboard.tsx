import { useStorageMetrics } from '../hooks/useStorageMetrics';
import { HardDrive, AlertTriangle, TrendingUp } from 'lucide-react';
import { formatFileSize } from '../utils/fileHelpers';

export default function StorageDashboard() {
  const { usage, capacity, percentage, isLoading } = useStorageMetrics();

  const isWarning = percentage > 80;
  const isNearFull = percentage > 95;

  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-card shadow-soft">
      {/* Background decoration */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'url(/assets/generated/storage-bg.dim_800x400.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="relative p-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-1">Storage Overview</h2>
            <p className="text-sm text-muted-foreground">Monitor your storage capacity</p>
          </div>
          <div className="p-3 rounded-lg bg-primary/10">
            <HardDrive className="w-6 h-6 text-primary" />
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            <div className="h-8 bg-muted animate-pulse rounded" />
            <div className="h-4 bg-muted animate-pulse rounded w-3/4" />
          </div>
        ) : (
          <div className="space-y-4">
            {/* Progress bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Used Storage</span>
                <span className="font-mono font-semibold text-foreground">
                  {percentage.toFixed(1)}%
                </span>
              </div>
              <div className="h-3 bg-secondary rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 rounded-full ${
                    isNearFull
                      ? 'bg-destructive'
                      : isWarning
                      ? 'bg-warning'
                      : 'bg-gradient-to-r from-accent to-primary'
                  }`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-accent" />
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    Used
                  </span>
                </div>
                <p className="text-2xl font-bold text-foreground font-mono">
                  {formatFileSize(Number(usage))}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                <div className="flex items-center gap-2 mb-1">
                  <HardDrive className="w-4 h-4 text-primary" />
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    Available
                  </span>
                </div>
                <p className="text-2xl font-bold text-foreground font-mono">
                  {formatFileSize(Number(capacity))}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                <div className="flex items-center gap-2 mb-1">
                  <HardDrive className="w-4 h-4 text-muted-foreground" />
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    Total
                  </span>
                </div>
                <p className="text-2xl font-bold text-foreground font-mono">
                  {formatFileSize(Number(usage) + Number(capacity))}
                </p>
              </div>
            </div>

            {/* Warning message */}
            {isWarning && (
              <div
                className={`flex items-start gap-3 p-4 rounded-lg border ${
                  isNearFull
                    ? 'bg-destructive/10 border-destructive/30 text-destructive'
                    : 'bg-warning/10 border-warning/30 text-warning'
                }`}
              >
                <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold mb-1">
                    {isNearFull ? 'Storage Almost Full' : 'Storage Warning'}
                  </p>
                  <p className="opacity-90">
                    {isNearFull
                      ? 'Your storage is nearly full. Please delete some documents to free up space.'
                      : 'You are approaching your storage limit. Consider managing your documents.'}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

