import '../../../styles/components/ProductsPage.css';
import { useEffect, useState } from 'react';
import { useGetProductsQuery, useSearchProductsQuery } from '../../../services/productsApi';



const LOW_STOCK_THRESHOLD = 10;
function ProductsPage() {
    const [currentPage, setCurrentPage] = useState(1);
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    useEffect(() => {
    const timer = setTimeout(() => {
        setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
    }, [search]);
const isSearching = debouncedSearch.trim().length > 0;
const productsQuery = useGetProductsQuery(currentPage, {
  skip: isSearching,
});

const searchQuery = useSearchProductsQuery(
  { search: debouncedSearch.trim(), page: currentPage },
  { skip: !isSearching },
);

const { data, isLoading, isError, isFetching } = isSearching
  ? searchQuery
  : productsQuery;
    const totalPages = data ? Math.ceil(data.total / 10) : 0;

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

            <button className="add-product-button">
            + Add Product
            </button>
        </div>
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

        <select className="products-filter">
            <option value="all">All Categories</option>
        </select>

        <select className="products-filter">
            <option value="all">All Stock Status</option>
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
            {data?.products.map((product) =>{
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