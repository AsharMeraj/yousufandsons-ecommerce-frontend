const statusColors: Record<string, { bg: string; text: string }> = {
  pending: { bg: '#fdf3d9', text: '#b8860b' },
  confirmed: { bg: '#dce5da', text: '#4c6b52' },
  shipped: { bg: '#dce8f5', text: '#2c5282' },
  delivered: { bg: '#dcecdc', text: '#276749' },
  cancelled: { bg: '#fbe4e4', text: '#c0392b' },
};

export default function OrderStatusBadge({ status }: { status: string }) {
  const colors = statusColors[status] || statusColors.pending;
  return (
    <span
      className="text-xs px-3 py-1 rounded-full capitalize font-medium"
      style={{ background: colors.bg, color: colors.text }}
    >
      {status}
    </span>
  );
}