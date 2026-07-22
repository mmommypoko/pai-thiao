export default function ExplorePage() {
  const places = [
    "ดอยอินทนนท์",
    "เกาะล้าน",
    "เชียงคาน",
    "ภูชี้ฟ้า",
    "อ่าวมาหยา",
  ];

  return (
    <div className="min-h-screen p-6 bg-slate-100">
      <h1 className="text-3xl font-bold mb-6">
        🔍 ค้นหาสถานที่
      </h1>

      <input
        placeholder="ค้นหาสถานที่..."
        className="w-full p-4 rounded-xl border mb-6"
      />

      <div className="grid md:grid-cols-3 gap-4">
        {places.map((place) => (
          <div
            key={place}
            className="bg-white p-6 rounded-2xl shadow"
          >
            <h2 className="font-bold text-xl">{place}</h2>

            <button className="mt-3 bg-blue-500 text-white px-4 py-2 rounded-xl">
              ดูรายละเอียด
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}