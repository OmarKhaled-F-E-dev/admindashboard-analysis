"use client";
import { useState } from "react";
import "../styles/ProductForm.css";
import AddproductServes from "@/serveses/addProductServese";
import ProductSchema from "@/serveses/productSchema";

export default function AddProductForm({ onSuccess, onCancel }) {
  const [formData, setFormData] = useState({
    product_name: "",
    product_description: "",
    product_price: "",
    product_category_name: "",
    product_stock_quantity: "",
    product_image_path: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [imagePreview, setImagePreview] = useState("");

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

      const response = await AddproductServes(parsed.data);
      setSuccessMsg("✅ Product added successfully!");

      // Reset form
      setFormData({
        product_name: "",
        product_description: "",
        product_price: "",
        product_category_name: "",
        product_stock_quantity: "",
        product_image_path: "",
      });
      setImagePreview("");

      setTimeout(() => {
        setSuccessMsg("");
        // Pass the new product data to parent component
        if (onSuccess) {
          const newProduct = {
            ...parsed.data,
            product_id: response.product_id || response.id || Date.now().toString(),
            created_at: new Date().toISOString()
          };
          onSuccess(newProduct);
        }
      }, 1000);
    } catch (error) {
      console.error("Error adding product:", error);
      setErrors({ general: "Failed to add product. Please try again." });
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
          placeholder="Enter product name"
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
          placeholder="Enter product description"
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
          placeholder="Enter price"
        />
        {errors.product_price && (
          <p className="error-text">{errors.product_price}</p>
        )}
      </div>

      <div className="form-group">
        <label>Category</label>
        <select name="product_category_name"
          value={formData.product_category_name}
          onChange={handleChange}
          placeholder="Choose category">
          {/* type="text"
          name="product_category_name"
          value={formData.product_category_name}
          onChange={handleChange}
          placeholder="Enter category" */}
          <option value={null}>Choose a category</option>
          <option value="volvo">Volvo</option>
          <option value="saab">Saab</option>
          <option value="fiat">Fiat</option>
          <option value="audi">Audi</option>
        </select>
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
          placeholder="Enter quantity"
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
      </div>

      {errors.general && <p className="error-text">{errors.general}</p>}
      {successMsg && <p className="success-text">{successMsg}</p>}

      <div className="form-actions">
        {onCancel && (
          <button
            type="button"
            className="cancel-btn"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-success" disabled={loading}>
          {loading ? "Adding..." : "Add Product"}
        </button>
      </div>
    </form>
  );
}
