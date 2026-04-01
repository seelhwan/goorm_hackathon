interface Props {
  title: string;
  content: string;
}

export default function DocumentViewer({ title, content }: Props) {
  return (
    <div className="card viewer">
      <h3>{title}</h3>
      <div className="viewer-content">{content}</div>
    </div>
  );
}
