import type { SensitiveItem } from "../../types/document";

interface Props {
  items: SensitiveItem[];
}

export default function SensitiveItemList({ items }: Props) {
  return (
    <div className="card">
      <h3>민감정보 탐지 항목</h3>

      <div className="item-list">
        {items.map((item) => (
          <div key={item.id} className="item-box">
            <strong>{item.label}</strong>
            <p>원문: {item.original}</p>
            <p>L1: {item.l1}</p>
            <p>L2: {item.l2}</p>
            <p>L3: {item.l3}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
