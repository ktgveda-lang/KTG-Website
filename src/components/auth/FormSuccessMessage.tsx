export function FormSuccessMessage({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <div
      role="status"
      className="rounded-xl border border-[#397A50]/30 bg-[#E9F1E5] px-4 py-3 text-sm font-medium text-[#174D32]"
    >
      {message}
    </div>
  );
}
