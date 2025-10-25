'use client';
import '../styles/DeleteConfirmation.css';
import Modal from './Modal';

export default function DeleteConfirmation({ productName, product, onConfirm, onCancel, isLoading }) {
  // Use the product name from either the product object or the direct prop
  const displayName = product ? product.product_name : productName;

  return (
    <Modal isOpen={true} onClose={onCancel} title="Confirm Deletion">
      <div className="delete-confirmation-content">
        <p>
          Are you sure you want to delete <strong>{displayName}</strong>?
          This action cannot be undone.
        </p>
        <div className="delete-actions">
          <button 
            className="btn-cancel" 
            onClick={onCancel}
            disabled={isLoading}
          >
            Cancel
          </button>
          <button 
            className="btn-delete" 
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </Modal>
  );
}
