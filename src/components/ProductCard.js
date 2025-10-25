"use client";
import { useState } from "react";
import "../styles/ProductCard.css";
import DeleteConfirmation from "./DeleteConfirmation";
import UpdateProductForm from "./UpdateProductForm";
import Modal from "./Modal";

export default function ProductCard({
  product,
  onUpdate,
  onDelete,
  isLoading,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const handleUpdate = (updatedProduct) => {
    // Pass the updated data to parent component
    onUpdate(product.product_id, updatedProduct);
    setIsEditing(false);
  };

  const handleDeleteClick = () => {
    setShowDeleteConfirmation(true);
  };

  const handleConfirmDelete = () => {
    onDelete(product.product_id);
    setShowDeleteConfirmation(false);
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirmation(false);
  };

  // console.log(product.product_image_path);

  return (
    <>
      <div className={`product-card ${isLoading ? "loading" : ""}`}>
        <div className="product-image">
          {product.product_image_path ? (
            <img
              src={product.product_image_path}
              alt={product.product_name}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://via.placeholder.com/150?text=No+Image";
              }}
            />
          ) : (
            <div className="no-image">No Image</div>
          )}
        </div>
        <div className="product-details">
          <h3 className="product-name">
            {product.product_name || "Unnamed Product"}
          </h3>
          <p className="product-description">
            {product.product_description || "No description available"}
          </p>
          <div className="product-meta">
            <span className="product-price">
              ${parseFloat(product.product_price).toFixed(2) || "0.00"}
            </span>
            <span className="product-category">
              {product.product_category_name || "Uncategorized"}
            </span>
            <span className="product-stock">
              Stock: {product.product_stock_quantity || 0}
            </span>
            <span className="product-stock">
              Sales: {product.product_sales || 0}
            </span>
          </div>
          <div className="product-actions">
            <button
              className="edit-btn"
              onClick={handleEditClick}
              disabled={isLoading}
            >
              {isLoading ? "Processing..." : "Edit"}
            </button>
            <button
              className="delete-btn"
              onClick={handleDeleteClick}
              disabled={isLoading}
            >
              {isLoading ? "Processing..." : "Delete"}
            </button>
          </div>
        </div>
      </div>

      {/* Edit Product Modal */}
      <Modal isOpen={isEditing} onClose={handleCancelEdit} title="Edit Product">
        <UpdateProductForm
          product={product}
          onSuccess={(updatedData) => handleUpdate(updatedData)}
          onCancel={handleCancelEdit}
          isLoading={isLoading}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirmation && (
        <DeleteConfirmation
          product={product}
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
          isLoading={isLoading}
        />
      )}
    </>
  );
}
