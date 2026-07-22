export default function LoadingCard() {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm animate-pulse">

      <div className="h-48 rounded-2xl bg-slate-200" />

      <div className="mt-5 space-y-4">

        <div className="h-6 bg-slate-200 rounded w-2/3" />

        <div className="h-4 bg-slate-200 rounded w-1/2" />

        <div className="h-4 bg-slate-200 rounded w-3/4" />

        <div className="h-4 bg-slate-200 rounded w-1/3" />

      </div>

    </div>
  );
}