import type { SensitiveItem } from "../../types/document";

interface Props {
  items: SensitiveItem[];
  onChange?: (items: SensitiveItem[]) => void;
}

export default function SensitiveItemList({ items, onChange }: Props) {
  const handleChange = (index: number, field: keyof SensitiveItem, value: string) => {
    if (!onChange) return;
    const nextItems = items.map((item, itemIndex) =>
      itemIndex === index ? { ...item, [field]: value } : item,
    );
    onChange(nextItems);
  };

  return (
    <div className="card">
      <h3>민감정보 탐지 항목</h3>

      <div className="item-list">
        {items.map((item, index) => (
          <div key={item.id} className="item-box">
            <div className="form-group">
              <label>항목명</label>
              <input value={item.label} onChange={(event) => handleChange(index, "label", event.target.value)} />
            </div>
            <div className="form-group">
              <label>원문</label>
              <input value={item.original} onChange={(event) => handleChange(index, "original", event.target.value)} />
            </div>
            <div className="form-group">
              <label>L1</label>
              <input value={item.l1} onChange={(event) => handleChange(index, "l1", event.target.value)} />
            </div>
            <div className="form-group">
              <label>L2</label>
              <input value={item.l2} onChange={(event) => handleChange(index, "l2", event.target.value)} />
            </div>
            <div className="form-group">
              <label>L3</label>
              <input value={item.l3} onChange={(event) => handleChange(index, "l3", event.target.value)} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
