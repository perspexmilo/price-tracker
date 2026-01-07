'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { addProduct, addVariant, deleteProduct, deleteVariant } from '@/app/actions/admin';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trash2, Plus } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: string | null;
}

interface Variant {
  id: number;
  productId: number;
  name: string;
}

interface AdminPanelProps {
  products: Product[];
  variants: Variant[];
}

export function AdminPanel({ products, variants }: AdminPanelProps) {
  const [productName, setProductName] = useState('');
  const [productCategory, setProductCategory] = useState('');
  const [selectedProductId, setSelectedProductId] = useState('');
  const [variantName, setVariantName] = useState('');

  const handleAddProduct = async () => {
    if (!productName.trim()) {
      alert('Please enter a product name');
      return;
    }

    const result = await addProduct(productName, productCategory);
    if (result.success) {
      setProductName('');
      setProductCategory('');
      alert('Product added successfully!');
    } else {
      alert(`Error: ${result.error}`);
    }
  };

  const handleAddVariant = async () => {
    if (!selectedProductId || !variantName.trim()) {
      alert('Please select a product and enter a variant name');
      return;
    }

    const result = await addVariant(parseInt(selectedProductId), variantName);
    if (result.success) {
      setVariantName('');
      alert('Variant added successfully!');
    } else {
      alert(`Error: ${result.error}`);
    }
  };

  const handleDeleteProduct = async (id: number) => {
    if (!confirm('Are you sure? This will also delete all variants and price history for this product.')) {
      return;
    }

    const result = await deleteProduct(id);
    if (result.success) {
      alert('Product deleted successfully!');
    } else {
      alert(`Error: ${result.error}`);
    }
  };

  const handleDeleteVariant = async (id: number) => {
    if (!confirm('Are you sure? This will also delete all price history for this variant.')) {
      return;
    }

    const result = await deleteVariant(id);
    if (result.success) {
      alert('Variant deleted successfully!');
    } else {
      alert(`Error: ${result.error}`);
    }
  };

  const getVariantsForProduct = (productId: number) => {
    return variants.filter((v) => v.productId === productId);
  };

  return (
    <div className="space-y-6">
      {/* Add Product */}
      <Card>
        <CardHeader>
          <CardTitle>Add New Product</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Input
              placeholder="Product Name (e.g., Clear Perspex)"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="flex-1"
            />
            <Input
              placeholder="Category (optional, e.g., Acrylic)"
              value={productCategory}
              onChange={(e) => setProductCategory(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handleAddProduct}>
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Add Variant */}
      <Card>
        <CardHeader>
          <CardTitle>Add New Variant</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Select value={selectedProductId} onValueChange={setSelectedProductId}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Select Product" />
              </SelectTrigger>
              <SelectContent>
                {products.map((product) => (
                  <SelectItem key={product.id} value={product.id.toString()}>
                    {product.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              placeholder="Variant Name (e.g., 3mm thickness)"
              value={variantName}
              onChange={(e) => setVariantName(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handleAddVariant}>
              <Plus className="mr-2 h-4 w-4" />
              Add Variant
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Products List */}
      <Card>
        <CardHeader>
          <CardTitle>Existing Products & Variants</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {products.map((product) => (
              <div key={product.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="font-semibold">{product.name}</h3>
                    {product.category && (
                      <p className="text-sm text-muted-foreground">{product.category}</p>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteProduct(product.id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
                <div className="ml-4 space-y-1">
                  {getVariantsForProduct(product.id).map((variant) => (
                    <div
                      key={variant.id}
                      className="flex items-center justify-between text-sm py-1"
                    >
                      <span className="text-muted-foreground">• {variant.name}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => handleDeleteVariant(variant.id)}
                      >
                        <Trash2 className="h-3 w-3 text-destructive" />
                      </Button>
                    </div>
                  ))}
                  {getVariantsForProduct(product.id).length === 0 && (
                    <p className="text-sm text-muted-foreground italic">No variants yet</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
