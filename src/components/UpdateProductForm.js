"use client";
import { useState } from "react";
import "../styles/ProductForm.css";
import UpdateproductServes from "@/serveses/updateProductServese";
import ProductSchema from "@/serveses/productSchema";

export default function UpdateProductForm({ product, onSuccess, onCancel }) {
  const [formData, setFormData] = useState({
    product_name: product.product_name || "",
    product_description: product.product_description || "",
    product_price: product.product_price || "",
    product_category_name: product.product_category_name || "",
    product_stock_quantity: product.product_stock_quantity || "",
    product_image_path: product.product_image_path || "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [imagePreview, setImagePreview] = useState(product.product_image_path || "");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setErrors({ ...errors, product_image_path: 'Please select a valid image file' });
        return;
      }
      
      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setErrors({ ...errors, product_image_path: 'Image size must be less than 5MB' });
        return;
      }

      // Convert to base64
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setImagePreview(base64String);
        setFormData((prev) => ({ ...prev, product_image_path: base64String }));
        setErrors({ ...errors, product_image_path: undefined });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    setSuccessMsg("");

    try {
      const schema = ProductSchema();
      const parsed = schema.safeParse({
        ...formData,
        product_price: Number(formData.product_price),
        product_stock_quantity: Number(formData.product_stock_quantity),
      });

      if (!parsed.success) {
        const formattedErrors = {};
        for (const key in parsed.error.flatten().fieldErrors) {
          formattedErrors[key] = parsed.error.flatten().fieldErrors[key][0];
        }
        setErrors(formattedErrors);
        setLoading(false);
        return;
      }

      const body = {
        product_id: product.product_id,
        new_product: parsed.data,
      };

      await UpdateproductServes(body);
      setSuccessMsg("✅ Product updated successfully!");

      setTimeout(() => {
        setSuccessMsg("");
        if (onSuccess) onSuccess(parsed.data);
      }, 1000);
    } catch (error) {
      console.error("Error updating product:", error);
      setErrors({ general: "Failed to update product. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Product Name</label>
        <input
          type="text"
          name="product_name"
          value={formData.product_name}
          onChange={handleChange}
        />
        {errors.product_name && (
          <p className="error-text">{errors.product_name}</p>
        )}
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          name="product_description"
          value={formData.product_description}
          onChange={handleChange}
        />
        {errors.product_description && (
          <p className="error-text">{errors.product_description}</p>
        )}
      </div>

      <div className="form-group">
        <label>Price ($)</label>
        <input
          type="number"
          name="product_price"
          value={formData.product_price}
          onChange={handleChange}
        />
        {errors.product_price && (
          <p className="error-text">{errors.product_price}</p>
        )}
      </div>

      <div className="form-group">
        <label>Category</label>
        <input
          type="text"
          name="product_category_name"
          value={formData.product_category_name}
          onChange={handleChange}
        />
        {errors.product_category_name && (
          <p className="error-text">{errors.product_category_name}</p>
        )}
      </div>

      <div className="form-group">
        <label>Stock Quantity</label>
        <input
          type="number"
          name="product_stock_quantity"
          value={formData.product_stock_quantity}
          onChange={handleChange}
        />
        {errors.product_stock_quantity && (
          <p className="error-text">{errors.product_stock_quantity}</p>
        )}
      </div>

      <div className="form-group">
        <label>Product Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="file-input"
        />
        {imagePreview && (
          <div className="image-preview">
            <img src={imagePreview} alt="Product preview" style={{ maxWidth: '200px', maxHeight: '200px', marginTop: '10px' }} />
          </div>
        )}
        {errors.product_image_path && (
          <p className="error-text">{errors.product_image_path}</p>
        )}
        <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>Leave empty to keep current image</p>
      </div>

      {errors.general && <p className="error-text">{errors.general}</p>}
      {successMsg && <p className="success-text">{successMsg}</p>}

      <div className="form-actions">
        <button 
          type="button" 
          className="cancel-btn" 
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Updating..." : "Update Product"}
        </button>
      </div>
    </form>
  );
}
