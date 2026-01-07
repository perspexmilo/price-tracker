'use client';

import { useState } from 'react';
import { PriceEntryForm, StagedEntry } from '@/components/price-entry-form';
import { StagingTable } from '@/components/staging-table';
import { Button } from '@/components/ui/button';
import { savePriceChanges } from '@/app/actions/price-changes';
import { Save } from 'lucide-react';

export default function Home() {
  const [stagedEntries, setStagedEntries] = useState<StagedEntry[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const handleAddEntry = (entry: StagedEntry) => {
    setStagedEntries((prev) => [...prev, entry]);
  };

  const handleRemoveEntry = (id: string) => {
    setStagedEntries((prev) => prev.filter((entry) => entry.id !== id));
  };

  const handleSaveAll = async () => {
    if (stagedEntries.length === 0) return;

    setIsSaving(true);
    const result = await savePriceChanges(
      stagedEntries.map((entry) => ({
        productId: entry.productId,
        variantId: entry.variantId,
        oldPrice: entry.oldPrice,
        percentageChange: entry.percentageChange,
        newPrice: entry.newPrice,
        effectiveDate: entry.effectiveDate,
        supplier: entry.supplier,
        notes: entry.notes,
      }))
    );

    if (result.success) {
      setStagedEntries([]);
      alert(`Successfully saved ${result.insertedCount} price changes!`);
    } else {
      alert(`Error: ${result.error}`);
    }
    setIsSaving(false);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Entry Zone */}
      <section className="mb-8 rounded-lg border bg-card p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Add Price Changes</h2>
        <PriceEntryForm onAddEntry={handleAddEntry} />

        {stagedEntries.length > 0 && (
          <div className="mt-6 space-y-4">
            <StagingTable entries={stagedEntries} onRemove={handleRemoveEntry} />
            <Button
              onClick={handleSaveAll}
              disabled={isSaving}
              className="w-full"
              size="lg"
            >
              <Save className="mr-2 h-4 w-4" />
              {isSaving ? 'Saving...' : `Save All Changes (${stagedEntries.length} entries)`}
            </Button>
          </div>
        )}
      </section>

      {/* Recent Activity Zone */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Recent Activity (Last 30 Days)</h2>
        <div className="rounded-lg border bg-card p-6">
          <p className="text-muted-foreground">No price changes recorded yet. Add your first entry above.</p>
        </div>
      </section>
    </div>
  );
}
