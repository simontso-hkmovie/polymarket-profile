"use client";

import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { formatDate, formatCurrency } from "@/components/shared/format";
import { X } from "lucide-react";
import type { Trade, TradeJournalEntry } from "@/lib/types";

const STORAGE_KEY = "polymarket-journal";

function loadJournal(): Record<string, TradeJournalEntry> {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

function saveJournal(journal: Record<string, TradeJournalEntry>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(journal));
  } catch {}
}

interface TradeJournalEntrySheetProps {
  trade: Trade | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TradeJournalEntrySheet({
  trade,
  open,
  onOpenChange,
}: TradeJournalEntrySheetProps) {
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [reasoning, setReasoning] = useState("");

  useEffect(() => {
    if (trade) {
      const journal = loadJournal();
      const id = `${trade.transactionHash}-${trade.asset}`;
      const existing = journal[id];
      if (existing) {
        setTags(existing.tags);
        setReasoning(existing.reasoning);
      } else {
        setTags([]);
        setReasoning("");
      }
      setTagInput("");
    }
  }, [trade]);

  if (!trade) return null;

  const tradeId = `${trade.transactionHash}-${trade.asset}`;

  const handleSave = () => {
    const journal = loadJournal();
    journal[tradeId] = {
      tradeId,
      tags,
      reasoning,
      createdAt: journal[tradeId]?.createdAt || new Date().toISOString(),
    };
    saveJournal(journal);
    onOpenChange(false);
  };

  const addTag = () => {
    const tag = tagInput.trim();
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag]);
    }
    setTagInput("");
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Trade Details</SheetTitle>
        </SheetHeader>
        <div className="space-y-4 mt-4">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Market</p>
            <p className="font-medium text-sm">{trade.title}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Date</p>
              <p>{formatDate(trade.timestamp)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Side</p>
              <p>{trade.side}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Price</p>
              <p>{trade.price.toFixed(3)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Total</p>
              <p>{formatCurrency(trade.size * trade.price)}</p>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <p className="text-sm font-medium">Tags</p>
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="gap-1">
                  {tag}
                  <button onClick={() => removeTag(tag)}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Add tag..."
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                className="h-8 text-sm"
              />
              <Button size="sm" variant="outline" onClick={addTag}>
                Add
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium">Reasoning</p>
            <textarea
              className="w-full rounded-md border bg-background px-3 py-2 text-sm min-h-[100px] resize-y"
              placeholder="Why did you take this trade?"
              value={reasoning}
              onChange={(e) => setReasoning(e.target.value)}
            />
          </div>

          <Button onClick={handleSave} className="w-full">
            Save Journal Entry
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
