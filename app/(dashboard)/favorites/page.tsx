export default function FavoritesPage() {
  return (
    <div className="min-h-screen p-6 bg-slate-100">
      <h1 className="text-3xl font-bold mb-6">
        ❤️ รายการโปรด
      </h1>

      <div className="space-y-4">
        <div className="bg-white p-4 rounded-xl shadow">
          ดอยอินทนนท์
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          เกาะล้าน
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          เชียงคาน
        </div>
      </div>
    </div>
  );
}