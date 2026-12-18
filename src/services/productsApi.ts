
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Product } from '../types/product';

interface ProductsResponse {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
    }

    export const productsApi = createApi({
    reducerPath: 'productsApi',

    baseQuery: fetchBaseQuery({
        baseUrl: 'https://dummyjson.com/',
    }),

    endpoints: (builder) => ({
        getProducts: builder.query<ProductsResponse, number>({
        query: (page) => {
        const limit = 10;
        const skip = (page - 1) * limit;

        return `products?limit=${limit}&skip=${skip}`;
        },
        }),
        searchProducts: builder.query<
        ProductsResponse,
        { search: string; page: number } 
        >({
        query: ({ search, page }) => {
            const limit = 10;
            const skip = (page - 1) * limit;

            return `products/search?q=${search}&limit=${limit}&skip=${skip}`;
        },
        }),
        getCategories: builder.query<string[], void>({
        query: () => 'products/category-list',
        }),
getProductsByCategory: builder.query<
  ProductsResponse,
  { category: string; page: number }
>({
  query: ({ category, page }) => {
    const limit = 10;
    const skip = (page - 1) * limit;

    return `products/category/${category}?limit=${limit}&skip=${skip}`;
  },
}),

addProduct: builder.mutation<
  Product,
  Pick<Product, 'title' | 'sku' | 'category' | 'price' | 'stock'>
>({
  query: (newProduct) => ({
    url: 'products/add',
    method: 'POST',
    body: newProduct,
  }),
}),

    }),
});

export const {
  useGetProductsQuery,
  useSearchProductsQuery,
  useGetCategoriesQuery,
  useGetProductsByCategoryQuery,
  useAddProductMutation,
} = productsApi;