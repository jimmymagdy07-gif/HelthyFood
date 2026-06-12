interface StatusBadgeProps {
  status: string;
}

const statusMap: Record<string, { label: string; cls: string }> = {
  pending:   { label: 'معلق',          cls: 'badge-pending' },
  confirmed: { label: 'مؤكد',         cls: 'badge-confirmed' },
  preparing: { label: 'قيد التحضير',  cls: 'badge-preparing' },
  shipped:   { label: 'تم الشحن',     cls: 'badge-shipped' },
  delivered: { label: 'تم التسليم',   cls: 'badge-delivered' },
  cancelled: { label: 'ملغي',         cls: 'badge-cancelled' },
  paid:      { label: 'مدفوع',        cls: 'badge-paid' },
  unpaid:    { label: 'غير مدفوع',    cls: 'badge-unpaid' },
  refunded:  { label: 'مسترد',        cls: 'badge-refunded' },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const info = statusMap[status] ?? { label: status, cls: 'badge-pending' };
  return <span className={`badge ${info.cls}`}>{info.label}</span>;
}
