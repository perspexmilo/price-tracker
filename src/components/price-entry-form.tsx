'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getProducts, getVariants, getOldPrice } from '@/app/actions/products';
import { Plus } from 'lucide-react';

export interface StagedEntry {
    id: string;
    productId: number;
    productName: string;
    variantId: number;
    variantName: string;
    oldPrice: number;
    percentageChange: number;
    newPrice: number;
    effectiveDate: string;
    supplier: string;
    notes: string;
}

interface PriceEntryFormProps {
    onAddEntry: (entry: StagedEntry) => void;
}

export function PriceEntryForm({ onAddEntry }: PriceEntryFormProps) {
    const [products, setProducts] = useState<any[]>([]);
    const [variants, setVariants] = useState<any[]>([]);

    const [selectedProductId, setSelectedProductId] = useState<string>('');
    const [selectedVariantId, setSelectedVariantId] = useState<string>('');
    const [oldPrice, setOldPrice] = useState<number | null>(null);
    const [percentageChange, setPercentageChange] = useState<string>('');
    const [newPrice, setNewPrice] = useState<number | null>(null);
    const [effectiveDate, setEffectiveDate] = useState<string>(
        new Date().toISOString().split('T')[0]
    );
    const [supplier, setSupplier] = useState<string>('');
    const [notes, setNotes] = useState<string>('');

    // Load products on mount
    useEffect(() => {
        getProducts().then((result) => {
            if (result.success && result.data) {
                setProducts(result.data);
            }
        });
    }, []);

    // Load variants when product changes
    useEffect(() => {
        if (selectedProductId) {
            getVariants(parseInt(selectedProductId)).then((result) => {
                if (result.success && result.data) {
                    setVariants(result.data);
                }
            });
            setSelectedVariantId('');
            setOldPrice(null);
            setNewPrice(null);
        } else {
            setVariants([]);
        }
    }, [selectedProductId]);

    // Fetch old price when variant changes
    useEffect(() => {
        if (selectedProductId && selectedVariantId) {
            getOldPrice(parseInt(selectedProductId), parseInt(selectedVariantId)).then((result) => {
                if (result.success && result.data) {
                    setOldPrice(result.data.price);
                } else {
                    setOldPrice(null);
                }
            });
        }
    }, [selectedProductId, selectedVariantId]);

    // Auto-calculate new price
    useEffect(() => {
        if (oldPrice !== null && percentageChange) {
            const percentage = parseFloat(percentageChange);
            if (!isNaN(percentage)) {
                const calculated = oldPrice * (1 + percentage / 100);
                setNewPrice(Math.round(calculated * 100) / 100);
            }
        } else {
            setNewPrice(null);
        }
    }, [oldPrice, percentageChange]);

    const handleAddToList = () => {
        if (!selectedProductId || !selectedVariantId || !percentageChange || oldPrice === null) {
            alert('Please fill in Product, Variant, and Percentage Change');
            return;
        }

        const product = products.find((p) => p.id === parseInt(selectedProductId));
        const variant = variants.find((v) => v.id === parseInt(selectedVariantId));

        const entry: StagedEntry = {
            id: Date.now().toString(),
            productId: parseInt(selectedProductId),
            productName: product?.name || '',
            variantId: parseInt(selectedVariantId),
            variantName: variant?.name || '',
            oldPrice,
            percentageChange: parseFloat(percentageChange),
            newPrice: newPrice || 0,
            effectiveDate,
            supplier,
            notes,
        };

        onAddEntry(entry);

        // Clear form except date
        setSelectedProductId('');
        setSelectedVariantId('');
        setOldPrice(null);
        setPercentageChange('');
        setNewPrice(null);
        setSupplier('');
        setNotes('');
    };

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
                <Select value={selectedProductId} onValueChange={setSelectedProductId}>
                    <SelectTrigger className="md:col-span-1">
                        <SelectValue placeholder="Product" />
                    </SelectTrigger>
                    <SelectContent>
                        {products.map((product) => (
                            <SelectItem key={product.id} value={product.id.toString()}>
                                {product.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select value={selectedVariantId} onValueChange={setSelectedVariantId} disabled={!selectedProductId}>
                    <SelectTrigger className="md:col-span-1">
                        <SelectValue placeholder="Variant" />
                    </SelectTrigger>
                    <SelectContent>
                        {variants.map((variant) => (
                            <SelectItem key={variant.id} value={variant.id.toString()}>
                                {variant.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Input
                    type="text"
                    placeholder="% Change"
                    value={percentageChange}
                    onChange={(e) => setPercentageChange(e.target.value)}
                    className="md:col-span-1"
                />

                <Input
                    type="date"
                    value={effectiveDate}
                    onChange={(e) => setEffectiveDate(e.target.value)}
                    className="md:col-span-1"
                />

                <Input
                    type="text"
                    placeholder="Supplier (optional)"
                    value={supplier}
                    onChange={(e) => setSupplier(e.target.value)}
                    className="md:col-span-1"
                />

                <Input
                    type="text"
                    placeholder="Notes (optional)"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="md:col-span-1"
                />

                <Button onClick={handleAddToList} className="md:col-span-1">
                    <Plus className="mr-2 h-4 w-4" />
                    Add to List
                </Button>
            </div>

            {oldPrice !== null && (
                <div className="text-sm text-muted-foreground">
                    Old Price: £{oldPrice.toFixed(2)} → New Price: £{newPrice?.toFixed(2) || '—'}
                </div>
            )}
        </div>
    );
}
