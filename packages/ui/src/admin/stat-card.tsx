import { TrendingDown, TrendingUp } from 'lucide-react';
import { Badge } from '../components/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../components/card';

export function StatCard({
  label,
  value,
  delta,
  positive = true
}: {
  label: string;
  value: string;
  delta: string;
  positive?: boolean;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm text-[hsl(var(--ds-text-muted))]">{label}</CardTitle>
      </CardHeader>
      <CardContent className="flex items-end justify-between">
        <span className="text-2xl font-semibold">{value}</span>
        <Badge variant={positive ? 'success' : 'danger'} className="inline-flex items-center gap-1">
          {positive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />} {delta}
        </Badge>
      </CardContent>
    </Card>
  );
}
