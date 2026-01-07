'use client';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { StagedEntry } from './price-entry-form';

interface StagingTableProps {
    entries: StagedEntry[];
    onRemove: (id: string) => void;
}

export function StagingTable({ entries, onRemove }: StagingTableProps) {
    if (entries.length === 0) {
        return null;
    }

    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Product</TableHead>
                        <TableHead>Variant</TableHead>
                        <TableHead className="text-right">Old Price</TableHead>
                        <TableHead className="text-right">% Change</TableHead>
                        <TableHead className="text-right">New Price</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Supplier</TableHead>
                        <TableHead>Notes</TableHead>
                        <TableHead className="w-[80px]">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {entries.map((entry) => {
                        const priceChangeColor =
                            entry.percentageChange > 0
                                ? 'text-red-600 font-semibold'
                                : entry.percentageChange < 0
                                    ? 'text-green-600 font-semibold'
                                    : 'text-foreground';

                        return (
                            <TableRow key={entry.id}>
                                <TableCell className="font-medium">{entry.productName}</TableCell>
                                <TableCell>{entry.variantName}</TableCell>
                                <TableCell className="text-right text-muted-foreground">
                                    £{entry.oldPrice.toFixed(2)}
                                </TableCell>
                                <TableCell className={`text-right ${priceChangeColor}`}>
                                    {entry.percentageChange > 0 ? '+' : ''}
                                    {entry.percentageChange}%
                                </TableCell>
                                <TableCell className={`text-right ${priceChangeColor}`}>
                                    £{entry.newPrice.toFixed(2)}
                                </TableCell>
                                <TableCell>{new Date(entry.effectiveDate).toLocaleDateString()}</TableCell>
                                <TableCell className="text-muted-foreground">{entry.supplier || '—'}</TableCell>
                                <TableCell className="text-muted-foreground max-w-[200px] truncate">
                                    {entry.notes || '—'}
                                </TableCell>
                                <TableCell>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => onRemove(entry.id)}
                                        className="h-8 w-8"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </div>
    );
}
