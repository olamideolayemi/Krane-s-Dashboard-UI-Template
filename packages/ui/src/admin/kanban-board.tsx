'use client';
import * as React from 'react';
import { Badge } from '../components/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../components/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/select';

export type KanbanColumn = {
  id: string;
  title: string;
};

export type KanbanCard = {
  id: string;
  title: string;
  description?: string;
  assignee?: string;
  priority?: 'low' | 'medium' | 'high';
  columnId: string;
};

export type KanbanBoardProps = {
  columns: KanbanColumn[];
  cards: KanbanCard[];
  onCardsChange?: (cards: KanbanCard[]) => void;
};

export function KanbanBoard({ columns, cards, onCardsChange }: KanbanBoardProps) {
  const [internalCards, setInternalCards] = React.useState(cards);

  React.useEffect(() => {
    setInternalCards(cards);
  }, [cards]);

  function moveCard(cardId: string, columnId: string) {
    const next = internalCards.map((card) => (card.id === cardId ? { ...card, columnId } : card));
    setInternalCards(next);
    onCardsChange?.(next);
  }

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {columns.map((column) => {
        const columnCards = internalCards.filter((card) => card.columnId === column.id);
        return (
          <div key={column.id} className="rounded-lg border border-[hsl(var(--ds-border))] bg-[hsl(var(--ds-surface))] p-3">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold">{column.title}</h3>
              <Badge>{columnCards.length}</Badge>
            </div>
            <div className="space-y-3">
              {columnCards.map((card) => (
                <Card key={card.id}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">{card.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-xs text-[hsl(var(--ds-text-muted))]">
                    {card.description ? <p>{card.description}</p> : null}
                    <div className="flex items-center justify-between">
                      <span>{card.assignee ?? 'Unassigned'}</span>
                      {card.priority ? <Badge variant={card.priority === 'high' ? 'danger' : card.priority === 'medium' ? 'warning' : 'default'}>{card.priority}</Badge> : null}
                    </div>
                    <Select value={card.columnId} onValueChange={(value) => moveCard(card.id, value)}>
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue placeholder="Move to" />
                      </SelectTrigger>
                      <SelectContent>
                        {columns.map((option) => (
                          <SelectItem key={option.id} value={option.id}>
                            {option.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
