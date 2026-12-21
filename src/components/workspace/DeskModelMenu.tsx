'use client';

import { useEffect, useState } from 'react';
import {
  DESK_MODEL_TIERS,
  formatTierMultiplier,
  readDeskModelTier,
  writeDeskModelTier,
  type DeskModelTierId,
} from '@/lib/llm/model-tier';

export default function DeskModelMenu() {
  const [tier, setTier] = useState<DeskModelTierId>('auto');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setTier(readDeskModelTier());
  }, []);

  const current = DESK_MODEL_TIERS.find((item) => item.id === tier) ?? DESK_MODEL_TIERS[0];

  return (
    <div className="desk-model-menu">
      <button
        type="button"
        className="desk-model-menu-btn"
        aria-expanded={open}
        aria-label="Model tier"
        onClick={() => setOpen((value) => !value)}
      >
        <span>{current.label}</span>
        <span className="desk-model-menu-x">{formatTierMultiplier(current.multiplier)}</span>
      </button>
      {open ? (
        <div className="desk-model-menu-list" role="listbox" aria-label="Model tier">
          {DESK_MODEL_TIERS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="option"
              aria-selected={item.id === tier}
              className={`desk-model-menu-row ${item.id === tier ? 'is-on' : ''}`}
              onClick={() => {
                writeDeskModelTier(item.id);
                setTier(item.id);
                setOpen(false);
              }}
            >
              <span>{item.label}</span>
              <span className="desk-model-menu-x">{formatTierMultiplier(item.multiplier)}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
