"use client";
import { useEffect, useState } from "react";
import GetAllProductsServese from "@/serveses/getAllProductsServese";

import UpdateproductServes from "@/serveses/updateProductServese";
import deleteProductServese from "@/serveses/deleteProductServese";
import AddProductForm from "@/components/AddProductForm";
import ProductCard from "@/components/ProductCard"; // ✅ we'll use your component
import Modal from "@/components/Modal";
import "../styles/AdminDashboard.css";
import "../styles/ProductForm.css";
import "../styles/general.css";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [processingProductId, setProcessingProductId] = useState(null); // ✅ for loading state per product

  // Fetch products
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await GetAllProductsServese({ products_number_in_page: 50 });
      console.log("Products response:", res);

      // Handle different response formats
      if (res.products) {
        console.log("Products loaded successfully:", res.products.length);
        setProducts(res.products);
      } else if (Array.isArray(res)) {
        console.log("Products loaded successfully:", res.length);
        setProducts(res);
      } else if (res.data && Array.isArray(res.data)) {
        console.log("Products loaded successfully:", res.data.length);
        setProducts(res.data);
      } else if (res.error) {
        console.error("API returned error:", res.error);
        setError(`Failed to fetch products: ${res.error}`);
      } else {
        console.log("No products found or empty response");
        setProducts([]);
      }
    } catch (err) {
      console.error("Error fetching products:", err);
      setError(`Failed to fetch products: ${err.message || "Unknown error"}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Add Product success handler
  const handleAddSuccess = (newProduct) => {
    setShowAddModal(false);
    console.log(
      "Product added successfully, updating local state:",
      newProduct
    );
    // Clear any previous errors
    setError(null);
    // Update local state with the new product
    setProducts((prevProducts) => [...prevProducts, newProduct]);
  };

  // Update Product handler
  const handleUpdate = async (productId, updatedData) => {
    try {
      setProcessingProductId(productId);
      const body = {
        product_id: productId,
        new_product: updatedData,
      };
      const res = await UpdateproductServes(body);
      console.log("Product updated:", res);

      // Update product in local state with the updated data, preserving product_id
      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product.product_id === productId
            ? { ...product, ...updatedData, product_id: productId }
            : product
        )
      );
    } catch (err) {
      console.error("Error updating product:", err);
      alert("Failed to update product");
    } finally {
      setProcessingProductId(null);
    }
  };

  // Delete Product handler
  const handleDelete = async (productId) => {
    try {
      setProcessingProductId(productId);
      // Optimistically update UI first
      setProducts((prev) => prev.filter((p) => p.product_id !== productId));

      const res = await deleteProductServese({ product_id: productId });
      console.log("Product deleted:", res);

      // If deletion failed, revert the change
      if (!res.is_delete_success) {
        alert(
          "Failed to delete product on the server. UI has been updated but you may need to refresh."
        );
        // Could add logic here to revert the UI change if needed
      }
    } catch (err) {
      console.error("Error deleting product:", err);
      alert(
        "Failed to delete product. The product may still appear after refresh."
      );
      // Fetch products to ensure consistency
      fetchProducts();
    } finally {
      setProcessingProductId(null);
    }
  };

  // Handler for manual refresh
  const handleRefresh = () => {
    console.log("Manually refreshing products from server...");
    fetchProducts();
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <div className="dashboard-actions">
          <button
            className="refresh-btn desktop-only"
            onClick={handleRefresh}
            disabled={loading}
          >
            {loading ? "Refreshing..." : "↻ Refresh"}
          </button>
          <button
            className="add-product-btn desktop-only"
            onClick={() => setShowAddModal(true)}
          >
            + Add Product
          </button>
        </div>
      </div>

      {loading && <p>Loading products...</p>}
      {error && <p className="error-text">{error}</p>}

      {!loading && products.length > 0 ? (
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.product_id}
              product={product}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
              isLoading={processingProductId === product.product_id}
            />
          ))}
        </div>
      ) : (
        !loading && (
          <div className="no-products">
            <p>No products found. Add your first product!</p>
          </div>
        )
      )}

      {/* Floating Add Button for Mobile */}
      <button
        className="floating-add-btn"
        onClick={() => setShowAddModal(true)}
        aria-label="Add Product"
      >
        +
      </button>

      {/* ✅ Add Product Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Product"
      >
        <AddProductForm
          onSuccess={handleAddSuccess}
          onCancel={() => setShowAddModal(false)}
        />
      </Modal>
    </div>
  );
}
