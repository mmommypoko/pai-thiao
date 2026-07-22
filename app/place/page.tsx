export default function PlaceDetail() {
  return (
    <div className="min-h-screen bg-slate-100">
      <img
        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
        className="w-full h-96 object-cover"
      />

      <div className="p-6">
        <h1 className="text-4xl font-bold">
          ดอยอินทนนท์
        </h1>

        <p className="text-gray-600 mt-2">
          เชียงใหม่ ประเทศไทย
        </p>

        <div className="mt-6">
          <h2 className="font-bold text-xl mb-2">
            รายละเอียด
          </h2>

          <p>
            ดอยอินทนนท์เป็นยอดเขาที่สูงที่สุดในประเทศไทย
            มีอากาศเย็นตลอดทั้งปี
          </p>
        </div>

        <button className="mt-6 bg-red-500 text-white px-5 py-3 rounded-xl">
          ❤️ เพิ่มรายการโปรด
        </button>
      </div>
    </div>
  );
}