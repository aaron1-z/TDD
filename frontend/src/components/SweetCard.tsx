import { Sweet } from '../types';
import '../styles/SweetCard.css';

interface SweetCardProps {
  sweet: Sweet;
  onPurchase: (id: number, quantity: number) => void;
  isAdmin?: boolean;
  onEdit?: (sweet: Sweet) => void;
  onDelete?: (id: number) => void;
}

const SweetCard = ({ sweet, onPurchase, isAdmin, onEdit, onDelete }: SweetCardProps) => {
  const handlePurchase = () => {
    const quantity = prompt('Enter quantity to purchase:', '1');
    if (quantity && parseInt(quantity) > 0) {
      onPurchase(sweet.id, parseInt(quantity));
    }
  };

  return (
    <div className="sweet-card">
      <div className="sweet-card-header">
        <h3 className="sweet-name">{sweet.name}</h3>
        <span className="sweet-category">{sweet.category}</span>
      </div>
      <div className="sweet-card-body">
        <p className="sweet-price">${sweet.price.toFixed(2)}</p>
        <p className="sweet-quantity">
          Stock: <span className={sweet.quantity === 0 ? 'out-of-stock' : ''}>{sweet.quantity}</span>
        </p>
      </div>
      <div className="sweet-card-actions">
        <button
          onClick={handlePurchase}
          disabled={sweet.quantity === 0}
          className="btn btn-primary"
        >
          {sweet.quantity === 0 ? 'Out of Stock' : 'Purchase'}
        </button>
        {isAdmin && (
          <>
            <button onClick={() => onEdit?.(sweet)} className="btn btn-secondary">
              Edit
            </button>
            <button onClick={() => onDelete?.(sweet.id)} className="btn btn-danger">
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default SweetCard;

