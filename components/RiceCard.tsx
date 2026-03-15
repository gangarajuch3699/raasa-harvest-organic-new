'use client';
import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/data/rice';
import styles from './RiceCard.module.css';

export default function RiceCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const totalSelected = Object.values(quantities).reduce((s, q) => s + q, 0);

  const updateQty = (code: string, delta: number) => {
    setQuantities(prev => {
      const current = prev[code] || 0;
      const next = Math.max(0, current + delta);
      if (next === 0) {
        const { [code]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [code]: next };
    });
  };

  const handleAddToCart = () => {
    product.sizes.forEach(s => {
      const qty = quantities[s.code] || 0;
      if (qty > 0) {
        for (let i = 0; i < qty; i++) {
          addItem({
            id: s.code,
            name: product.name,
            size: s.size,
            price: s.price,
            emoji: product.emoji,
            code: s.code,
          });
        }
      }
    });
    setQuantities({});
  };

  const isGreen = product.dotType === 'green';

  return (
    <div className="rc-card">
      {/* Image Area */}
      <div className="rc-img-wrap" style={{ position: 'relative', overflow: 'hidden' }}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          style={{ objectFit: 'cover' }}
        />
        {product.badge && (
          <span
            className={`badge ${product.badge.type}`}
            style={{ position: 'absolute', top: '12px', right: '12px', zIndex: 1 }}
          >
            {product.badge.label}
          </span>
        )}
      </div>

      <div className="rc-body">
        {/* Header row */}
        <div className="rc-variety">{product.variety}</div>

        <div className="rc-name">
          {product.name}
          {product.subtitle && (
            <em style={{ fontSize: '0.8em', fontWeight: 400, color: 'var(--tl)' }}> ({product.subtitle})</em>
          )}
        </div>
        <div className="rc-desc">{product.description}</div>
        <div className="rc-origin">
          <span className={`dot ${product.dotType}`}></span>
          {product.origin}
        </div>

        {/* Size options with quantity controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {product.sizes.map(s => {
            const qty = quantities[s.code] || 0;
            return (
              <div
                key={s.code}
                className={`${styles.sizeRow} ${isGreen ? styles.sizeRowGreen : ''} ${qty > 0 ? styles.sizeRowActive : ''}`}
              >
                <div className={styles.sizeInfo}>
                  <div className={styles.sizeLabel}>{s.size}</div>
                  <div className={styles.sizeCode}>{s.code}</div>
                </div>
                <div className={styles.sizeRight}>
                  <div className={`${styles.sizePrice} ${isGreen ? styles.sizePriceGreen : ''}`}>
                    ₹{s.price}
                  </div>
                  <div className={styles.qtyStepper}>
                    <button
                      className={`${styles.qtyBtn} ${isGreen ? styles.qtyBtnGreen : ''}`}
                      onClick={() => updateQty(s.code, -1)}
                      aria-label={`Decrease ${s.size} quantity`}
                    >
                      −
                    </button>
                    <span className={styles.qtyCount}>{qty}</span>
                    <button
                      className={`${styles.qtyBtn} ${isGreen ? styles.qtyBtnGreen : ''}`}
                      onClick={() => updateQty(s.code, 1)}
                      aria-label={`Increase ${s.size} quantity`}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer: summary + Add to Cart */}
        <div className={`${styles.cardFooter} ${totalSelected > 0 ? styles.cardFooterVisible : ''}`}>
          <div className={styles.selectedSummary}>
            <span className={styles.selectedCount}>{totalSelected}</span> item{totalSelected !== 1 ? 's' : ''} selected
          </div>
          <button
            className={`${styles.addBtn} ${isGreen ? styles.addBtnGreen : ''}`}
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
