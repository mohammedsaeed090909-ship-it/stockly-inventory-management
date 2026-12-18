import '../../../styles/components/ProductsPage.css';
import { useEffect, useState } from 'react';
import {
useGetProductsQuery,
useSearchProductsQuery,
useGetCategoriesQuery,
useGetProductsByCategoryQuery,
useAddProductMutation,
} from '../../../services/productsApi';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Product } from '../../../types/product';


const productSchema = z.object({
title: z.string().min(1, 'Product name is required'),
sku: z.string().min(1, 'SKU is required'),
category: z.string().min(1, 'Category is required'),
price: z.number().positive('Price must be greater than 0'),
stock: z.number().int().min(0, 'Stock cannot be negative'),
});


type ProductFormData = z.infer<typeof productSchema>;

const LOW_STOCK_THRESHOLD = 10;
function ProductsPage() {
    const [currentPage, setCurrentPage] = useState(1);
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedStockStatus, setSelectedStockStatus] = useState('all');
    const [isAddProductOpen, setIsAddProductOpen] = useState(false);
    const [createdProducts, setCreatedProducts] = useState<Product[]>([]);

    const [addProduct, { isLoading: isAddingProduct }] =
    useAddProductMutation();

    const {
    data: categories,
    isLoading: isCategoriesLoading,
    } = useGetCategoriesQuery();
    
    useEffect(() => {
    const timer = setTimeout(() => {
        setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
    }, [search]);
const isSearching = debouncedSearch.trim().length > 0;
const isFilteringByCategory = selectedCategory !== 'all';

const productsQuery = useGetProductsQuery(currentPage, {
skip: isSearching || isFilteringByCategory,
});

const searchQuery = useSearchProductsQuery(
{ search: debouncedSearch.trim(), page: currentPage },
{ skip: !isSearching },
);
const categoryQuery = useGetProductsByCategoryQuery(
{
    category: selectedCategory,
    page: currentPage,
},
{
    skip: !isFilteringByCategory || isSearching,
},
);

const activeQuery = isSearching
? searchQuery
: isFilteringByCategory
    ? categoryQuery
    : productsQuery;

const { data, isLoading, isError, isFetching } = activeQuery;



    const totalPages = data ? Math.ceil(data.total / 10) : 0;

const allProducts = [
  ...createdProducts,
  ...(data?.products ?? []),
];

const filteredProducts = allProducts.filter((product) => {
  if (selectedStockStatus === 'all') return true;

  if (selectedStockStatus === 'in-stock') {
    return product.stock > LOW_STOCK_THRESHOLD;
  }

  if (selectedStockStatus === 'low-stock') {
    return product.stock > 0 && product.stock <= LOW_STOCK_THRESHOLD;
  }

  if (selectedStockStatus === 'out-of-stock') {
    return product.stock === 0;
  }

  return true;
});

const {
register,
handleSubmit,
reset,
formState: { errors },
} = useForm<ProductFormData>({
resolver: zodResolver(productSchema),
defaultValues: {
    title: '',
    sku: '',
    category: '',
    price: 0,
    stock: 0,
},
});

const onSubmit = async (formData: ProductFormData) => {
  try {
    const newProduct = await addProduct(formData).unwrap();

const createdProduct: Product = {
  ...formData,
  id: newProduct.id,
  description: '',
  thumbnail: '',
};

setCreatedProducts((prev) => [createdProduct, ...prev]);

setCurrentPage(1);
setSearch('');
setDebouncedSearch('');
setSelectedCategory('all');
setSelectedStockStatus('all');
    console.log('Product added:', newProduct);
    setIsAddProductOpen(false);
    reset();
  } catch (error) {
    console.error('Failed to add product:', error);
  }
};

    if (isLoading) {
    return <p>Loading products...</p>;
    }

    if (isError) {
    return <p>Failed to load products.</p>;
    }

    return (
        <div className="products-page">
        <div className="products-header">
            <div>
            <h1>Products</h1>
            <p>Manage your products and inventory.</p>
            </div>

            <button
            className="add-product-button"
            onClick={() => setIsAddProductOpen(true)}
            >
            + Add Product
            </button>
        </div>

        {isAddProductOpen && (
        <div className="modal-overlay">
            <div className="product-modal">
            <div className="product-modal-header">
                <h2>Add Product</h2>

                <button
                type="button"
                onClick={() => setIsAddProductOpen(false)}
                >
                ×
                </button>
            </div>
<div className="product-modal-body">
<form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
    <label htmlFor="title">Product Name</label>
<input
    type="text"
    id="title"
    placeholder="Enter product name"
    {...register('title')}
/>

{errors.title && (
    <span className="form-error">{errors.title.message}</span>
)}

    </div>

    <div className="form-group">
    <label htmlFor="sku">SKU</label>
<input
type="text"
id="sku"
placeholder="Enter product SKU"
{...register('sku')}
/>
{errors.sku && (
<span className="form-error">{errors.sku.message}</span>
)}
    </div>

    <div className="form-group">
    <label htmlFor="category">Category</label>
<input
type="text"
id="category"
placeholder="Enter category"
{...register('category')}
/>
{errors.category && (
<span className="form-error">{errors.category.message}</span>
)}
    </div>

    <div className="form-row">
    <div className="form-group">
        <label htmlFor="price">Price</label>
        <input
type="number"
id="price"
placeholder="0.00"
step="0.01"
{...register('price', { valueAsNumber: true })}
/>
{errors.price && (
<span className="form-error">{errors.price.message}</span>
)}
    </div>
    <div className="form-group">
        <label htmlFor="stock">Stock</label>
<input
type="number"
id="stock"
placeholder="0"
step="1"
{...register('stock', { valueAsNumber: true })}
/>
{errors.stock && (
<span className="form-error">{errors.stock.message}</span>
)}
    </div>
    <div className="product-modal-actions">
<button
    type="button"
    className="cancel-button"
    onClick={() => setIsAddProductOpen(false)}
>
    Cancel
</button>

<button
  type="submit"
  className="submit-button"
  disabled={isAddingProduct}
>
  {isAddingProduct ? 'Adding...' : 'Add Product'}
</button>
</div>
    </div>
</form>
</div>
            </div>
        </div>
        )}

        <div className="products-toolbar">
        <input
        type="text"
        placeholder="Search products..."
        className="products-search"
        value={search}
        onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
        }}
        />

        <select
        className="products-filter"
        value={selectedCategory}
        onChange={(e) => {
            setSelectedCategory(e.target.value);
            setCurrentPage(1);
        }}
        >
        <option value="all">All Categories</option>

        {!isCategoriesLoading &&
            categories?.map((category) => (
            <option key={category} value={category}>
                {category}
            </option>
            ))}
        </select>

        <select
        className="products-filter"
        value={selectedStockStatus}
        onChange={(e) => {
            setSelectedStockStatus(e.target.value);
            setCurrentPage(1);
        }}
        >
        <option value="all">All Stock Status</option>
        <option value="in-stock">In Stock</option>
        <option value="low-stock">Low Stock</option>
        <option value="out-of-stock">Out of Stock</option>
        </select>
        </div>

        <div className="products-table-container">
        <table className="products-table">
            <thead>
            <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
            </tr>
            </thead>
            <tbody>
            {filteredProducts?.length === 0 && (
                <tr>
                    <td colSpan={7} className="empty-products">
                    No products found.
                    </td>
                </tr>
            )}
            {filteredProducts?.map((product) => {
            const status =
                product.stock === 0
                ? 'Out of Stock'
                : product.stock <= LOW_STOCK_THRESHOLD
                    ? 'Low Stock'
                    : 'In Stock';

            const stockStatus =
                product.stock === 0
                ? 'out-of-stock'
                : product.stock <= LOW_STOCK_THRESHOLD
                    ? 'low-stock'
                    : 'in-stock';

            return (
                <tr key={product.id}>
                <td>{product.title}</td>
                <td>{product.sku}</td>
                <td>{product.category}</td>
                <td>{product.stock}</td>
                <td>${product.price.toFixed(2)}</td>
                <td>
                    <span className={`product-status ${stockStatus}`}>
                        {status}
                    </span>
                </td>
                <td>
                    <button className="product-action-button">Edit</button>
                </td>
                </tr>
                );
            })}
            {filteredProducts?.length === 0 && (
            <tr>
                <td colSpan={7} className="empty-products">
                No products found.
                </td>
            </tr>
            )}
            </tbody>
        </table>
        <div className="pagination">
        {isFetching && <span>Loading...</span>}
        <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
        >
            Previous
        </button>

        <span>
            Page {currentPage} of {totalPages}
        </span>

        <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
        >
            Next
        </button>
        </div>

        </div>
        </div>
    );
}

export default ProductsPage;