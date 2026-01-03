import React, { useState } from "react";
import {
  Search,
  Camera,
  Upload,
  Image as ImageIcon,
  Trash2,
  ChevronDown,
  Save,
} from "lucide-react";

const PoliceRecord = ({ onClose }) => {
  // State quản lý tab
  const [activeTab, setActiveTab] = useState("ly-lich");

  // --- MOCK DATA 1: Dữ liệu chi tiết của đối tượng (Value) ---
  const item = {
    // 1. Thông tin định danh
    soLAGN: "CTH05515",
    soAGN: "30370091R",
    soCCCD: "210986356",

    // 2. Tab: Đặc điểm nhận dạngF
    khuonMat: "trai-xoan",
    tamCao: "1.67",
    songMui: "doc-dua",
    nepTaiDuoi: "trung-binh",
    daiTai: "chuc",
    soHoChieu: "",
    dauVetRieng: "Nốt ruồi cách 2cm trên mép trái",
    diHinh: "",
    congThucVanTay: "14Uioo16/10 - 20W00M I",

    // 3. Tab: Lai lịch đối tượng
    hoTen: "Lữ Thảo Nguyên",
    tenGoiKhac: "",
    gioiTinh: "nu",
    sinhNgay: "01/01/1993",
    danToc: "Kinh",
    noiSinh: "TP. Cà Mau, Tỉnh Cà Mau",
    nguyenQuan: "Xã Hòa Tân, TP. Cà Mau, Tỉnh Cà Mau",
    hktt: "Ấp Bông Súng, Xã H.Năm Căn, Tỉnh Cà Mau",
    hoTenCha: "Lữ Minh...",
    hoTenMe: "Nguyễn Thị...",
    hoTenVoChong: "",
  };

  // --- MOCK DATA 2: Danh sách lựa chọn cho Dropdown (Options) ---
  // Bạn có thể dễ dàng thêm/sửa/xóa các mục tại đây
  const optionsData = {
    khuonMat: [
      { value: "trai-xoan", label: "Trái xoan" },
      { value: "dai", label: "Dài" },
      { value: "tron", label: "Tròn" },
      { value: "vuong", label: "Vuông" },
      { value: "chu-dien", label: "Chữ điền" },
      { value: "nhon", label: "Nhọn" },
      { value: "oval", label: "Bầu dục" },
    ],
    songMui: [
      { value: "thang", label: "Thẳng" },
      { value: "cao", label: "Cao" },
      { value: "doc-dua", label: "Dọc dừa" },
      { value: "tet", label: "Tẹt" },
      { value: "gay", label: "Gãy" },
      { value: "khum", label: "Khum" },
    ],
    nepTaiDuoi: [
      { value: "day", label: "Dày" },
      { value: "mong", label: "Mỏng" },
      { value: "trung-binh", label: "Trung bình" },
      { value: "khong-ro", label: "Không rõ" },
    ],
    daiTai: [
      { value: "chuc", label: "Chúc" },
      { value: "vuong", label: "Vuông" },
      { value: "trung-binh", label: "Trung bình" },
      { value: "dinh", label: "Dính" },
      { value: "phat", label: "Tai phật" },
    ],
    gioiTinh: [
      { value: "nu", label: "Nữ" },
      { value: "nam", label: "Nam" },
      { value: "khac", label: "Khác" },
    ],
  };

  // Hàm xử lý khi bấm Lưu (Giả lập gọi API)
  const handleSave = () => {
    console.log("Đang gọi API lưu thông tin...", item);
    alert("Đã lưu thông tin thành công!");
  };

  return (
    <div className="min-h-screen bg-white p-8 flex items-center justify-center font-sans text-sm">
      {/* Container chính */}
      <div className="w-[1000px] bg-[#f3f4f6] rounded-xl shadow-2xl flex flex-col select-none relative overflow-hidden">
        {/* 1. Header / Title Bar */}
        <div className="bg-gray-200 border-b border-gray-300 flex items-center justify-between px-4 py-3 h-11">
          {/* Title (Left) */}
          <div className="flex items-center gap-2 opacity-80">
            <span className="text-[16px]">👮</span>
            <span className="font-semibold text-gray-700 text-sm tracking-wide">
              Thông tin đối tượng
            </span>
          </div>

          {/* Traffic Lights (Right) */}
          <button
            onClick={onClose}
            className="flex items-center gap-1 px-3 py-1 rounded-md 
                        bg-red-500 hover:bg-red-600 
                        text-white text-xs font-bold
                        shadow-sm active:scale-95 transition-all"
            title="Đóng hồ sơ"
          >
            ✕ Đóng
          </button>
        </div>

        {/* 2. Top Search Bar */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-300 bg-white/50 backdrop-blur-sm h-14">
          <div className="flex items-center gap-2 mr-2">
            <span className="text-gray-600 font-bold whitespace-nowrap text-xs uppercase">
              Tìm nhanh:
            </span>
            <div className="relative group">
              <input
                type="text"
                placeholder="Số AGN..."
                className="border border-gray-300 rounded-md pl-2 pr-6 h-9 w-28 text-xs focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white"
              />
              <Search
                size={14}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-blue-500"
              />
            </div>
          </div>

          <input
            type="text"
            placeholder="Số CCCD"
            className="border border-gray-300 rounded-md px-3 h-9 w-36 text-xs focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white placeholder-gray-500"
          />

          <input
            type="text"
            placeholder="Họ tên đối tượng"
            className="border border-gray-300 rounded-md px-3 h-9 flex-grow text-xs focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white placeholder-gray-500"
          />

          <input
            type="text"
            placeholder="Năm sinh"
            className="border border-gray-300 rounded-md px-3 h-9 w-24 text-xs focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white placeholder-gray-500"
          />

          <button className="flex items-center gap-1.5 ml-2 px-4 h-9 bg-[#007AFF] hover:bg-[#0062CC] text-white rounded shadow-sm active:scale-95 transition-all border border-blue-600">
            <Search size={14} strokeWidth={2.5} />
            <span className="text-xs font-semibold">Tìm kiếm</span>
          </button>
        </div>

        {/* 3. Main Content Grid */}
        <div className="flex p-2 gap-2 items-stretch">
          {/* Cột Trái: Thông tin định danh */}
          <div className="w-1/4 flex flex-col gap-2">
            <div className="bg-white border border-gray-200 rounded-lg p-3 h-full relative shadow-sm flex flex-col justify-start pt-4">
              <div className="grid grid-cols-[70px_1fr] gap-y-3 items-center text-xs">
                <span className="text-blue-600 font-bold text-right pr-3">
                  Số LAGN
                </span>
                <input
                  type="text"
                  defaultValue={item.soLAGN}
                  className="text-blue-700 font-bold border border-gray-200 rounded px-2 py-1 w-full bg-blue-50/30"
                  readOnly
                />

                <span className="text-red-600 font-bold text-right pr-3">
                  Số AGN
                </span>
                <input
                  type="text"
                  defaultValue={item.soAGN}
                  className="text-red-700 font-bold border border-gray-200 rounded px-2 py-1 w-full bg-red-50/30"
                  readOnly
                />

                <span className="text-gray-500 text-right pr-3">Số CCCD</span>
                <input
                  type="text"
                  defaultValue={item.soCCCD}
                  className="border border-gray-200 rounded px-2 py-1 w-full bg-gray-50"
                  readOnly
                />
              </div>
            </div>
          </div>

          {/* Cột Phải: Hình ảnh đối tượng */}
          <div className="w-3/4 flex gap-2 items-stretch">
            {/* Ảnh 1: Nghiêng Trái */}
            <div className="flex-1 aspect-[2/3] bg-white rounded-lg shadow-md overflow-hidden relative group border border-gray-300">
              <div className="w-full h-full bg-white flex items-center justify-center text-gray-400 text-xs italic">
                Chưa có dữ liệu
              </div>
            </div>

            {/* Ảnh 2: Chính diện */}
            <div className="flex-1 aspect-[2/3] bg-white rounded-lg shadow-md overflow-hidden relative group border border-gray-300">
              <div className="w-full h-full bg-white flex items-center justify-center text-gray-400 text-xs italic">
                Chưa có dữ liệu
              </div>
            </div>

            {/* Ảnh 3: Nghiêng Phải */}
            <div className="flex-1 aspect-[2/3] bg-white rounded-lg shadow-md overflow-hidden relative border border-gray-300">
              <div className="w-full h-full bg-white flex items-center justify-center text-gray-400 text-xs italic">
                Chưa có dữ liệu
              </div>
            </div>

            {/* Vân tay */}
            <div className="flex-1 aspect-[2/3] bg-white border border-gray-300 rounded-lg flex flex-col shadow-md overflow-hidden">
              <div className="border-b border-gray-200 text-center text-[10px] py-1.5 bg-gray-50 font-bold text-gray-600 uppercase tracking-wide">
                Vân tay
              </div>
              <div className="flex-grow p-1 flex items-center justify-center bg-white">
                <div className="w-full h-full bg-white flex items-center justify-center text-gray-400 text-[10px] italic">
                  Chưa có dữ liệu
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Tab Section */}
        <div className="px-2 mt-1 flex items-end border-b border-gray-300 bg-transparent pt-1 gap-1">
          <div
            className={`px-5 py-2 rounded-t-lg font-medium text-xs cursor-pointer relative top-[1px] z-10 transition-all duration-200 ${
              activeTab === "nhan-dang"
                ? "bg-[#f9fafb] text-blue-700 shadow-[0_-2px_4px_rgba(0,0,0,0.05)] border border-gray-300 border-b-transparent font-bold"
                : "bg-transparent text-gray-500 hover:bg-gray-200/50 hover:text-gray-700"
            }`}
            onClick={() => setActiveTab("nhan-dang")}
          >
            Đặc điểm nhận dạng
          </div>
          <div
            className={`px-5 py-2 rounded-t-lg font-medium text-xs cursor-pointer relative top-[1px] z-10 transition-all duration-200 ${
              activeTab === "ly-lich"
                ? "bg-[#f9fafb] text-blue-700 shadow-[0_-2px_4px_rgba(0,0,0,0.05)] border border-gray-300 border-b-transparent font-bold"
                : "bg-transparent text-gray-500 hover:bg-gray-200/50 hover:text-gray-700"
            }`}
            onClick={() => setActiveTab("ly-lich")}
          >
            Lai lịch đối tượng
          </div>
          <div className="flex-grow"></div>
        </div>

        {/* 5. Details Form */}
        <div className="px-6 py-4 bg-[#f9fafb] border-b border-gray-300 min-h-[360px] flex flex-col justify-between">
          <div>
            {activeTab === "nhan-dang" ? (
              // --- Tab 1: Đặc điểm nhận dạng ---
              <div className="grid grid-cols-12 gap-x-4 gap-y-3 text-xs items-center">
                {/* Row 1: Khuôn mặt */}
                <div className="col-span-2 text-right text-gray-500 font-medium">
                  Khuôn mặt
                </div>
                <div className="col-span-10 relative">
                  <select
                    defaultValue={item.khuonMat}
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white shadow-sm appearance-none cursor-pointer"
                  >
                    {optionsData.khuonMat.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>

                {/* Row 2: Tầm cao & Sống mũi */}
                <div className="col-span-2 text-right text-gray-500 font-medium">
                  Tầm cao
                </div>
                <div className="col-span-4">
                  <div className="flex items-center bg-white border border-gray-300 rounded-md px-3 py-1.5 shadow-sm focus-within:ring-2 focus-within:ring-blue-100 focus-within:border-blue-500">
                    <input
                      className="w-full outline-none font-bold text-gray-800"
                      defaultValue={item.tamCao}
                    />
                    <span className="ml-1 text-gray-400 text-[10px] select-none">
                      cm
                    </span>
                  </div>
                </div>

                <div className="col-span-2 text-right text-gray-500 font-medium">
                  Sống mũi
                </div>
                <div className="col-span-4 relative">
                  <select
                    defaultValue={item.songMui}
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white shadow-sm appearance-none cursor-pointer"
                  >
                    {optionsData.songMui.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>

                {/* Row 3: Nếp tai dưới & Dái tai */}
                <div className="col-span-2 text-right text-gray-500 font-medium">
                  Nếp tai dưới
                </div>
                <div className="col-span-4 relative">
                  <select
                    defaultValue={item.nepTaiDuoi}
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white shadow-sm appearance-none cursor-pointer"
                  >
                    {optionsData.nepTaiDuoi.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>

                <div className="col-span-2 text-right text-gray-500 font-medium">
                  Dái tai
                </div>
                <div className="col-span-4 relative">
                  <select
                    defaultValue={item.daiTai}
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white shadow-sm appearance-none cursor-pointer"
                  >
                    {optionsData.daiTai.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>

                {/* Row 4: Số hộ chiếu */}
                <div className="col-span-2 text-right text-gray-500 font-medium">
                  Số hộ chiếu
                </div>
                <div className="col-span-10">
                  <input
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white shadow-sm"
                    defaultValue={item.soHoChieu}
                  />
                </div>

                {/* Row 5: Dấu vết riêng */}
                <div className="col-span-2 text-right text-gray-500 font-medium self-start pt-2">
                  Dấu vết riêng
                </div>
                <div className="col-span-10">
                  <textarea
                    defaultValue={item.dauVetRieng}
                    rows={2}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all font-medium text-gray-700 bg-white shadow-sm resize-none"
                  ></textarea>
                </div>

                {/* Row 6: Dị hình */}
                <div className="col-span-2 text-right text-gray-500 font-medium">
                  Dị hình
                </div>
                <div className="col-span-10">
                  <input
                    defaultValue={item.diHinh}
                    placeholder="Không có"
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white shadow-sm"
                  />
                </div>

                {/* Row 7: Công thức vân tay */}
                <div className="col-span-2 text-right text-gray-500 font-medium self-start pt-2">
                  Công thức vân tay
                </div>
                <div className="col-span-10">
                  <input
                    className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all font-mono text-gray-700 bg-white shadow-sm"
                    defaultValue={item.congThucVanTay}
                  />
                </div>
              </div>
            ) : (
              // --- Tab 2: Lai lịch đối tượng ---
              <div className="grid grid-cols-12 gap-x-4 gap-y-3 text-xs items-center">
                {/* Row 1: Họ tên */}
                <div className="col-span-2 text-right text-gray-500 font-medium">
                  Họ tên
                </div>
                <div className="col-span-10">
                  <input
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white shadow-sm font-bold text-gray-800 uppercase"
                    defaultValue={item.hoTen}
                  />
                </div>

                {/* Row 2: Tên khác */}
                <div className="col-span-2 text-right text-gray-500 font-medium">
                  Tên gọi khác
                </div>
                <div className="col-span-10">
                  <input
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white shadow-sm"
                    defaultValue={item.tenGoiKhac}
                    placeholder="Không có"
                  />
                </div>

                {/* Row 3: Giới tính, Sinh ngày, Dân tộc */}
                <div className="col-span-2 text-right text-gray-500 font-medium">
                  Giới tính
                </div>
                <div className="col-span-2 relative">
                  <select
                    defaultValue={item.gioiTinh}
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white shadow-sm appearance-none cursor-pointer"
                  >
                    {optionsData.gioiTinh.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>

                <div className="col-span-1 text-right text-gray-500 font-medium">
                  Sinh ngày
                </div>
                <div className="col-span-3">
                  <input
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white shadow-sm"
                    defaultValue={item.sinhNgay}
                  />
                </div>

                <div className="col-span-1 text-right text-gray-500 font-medium">
                  Dân tộc
                </div>
                <div className="col-span-3">
                  <input
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white shadow-sm"
                    defaultValue={item.danToc}
                  />
                </div>

                {/* Row 3: Nơi sinh */}
                <div className="col-span-2 text-right text-gray-500 font-medium">
                  Nơi sinh
                </div>
                <div className="col-span-10">
                  <input
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white shadow-sm"
                    defaultValue={item.noiSinh}
                  />
                </div>

                {/* Row 4: Nguyên quán */}
                <div className="col-span-2 text-right text-gray-500 font-medium">
                  Nguyên quán
                </div>
                <div className="col-span-10">
                  <input
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white shadow-sm"
                    defaultValue={item.nguyenQuan}
                  />
                </div>

                {/* Row 5: HKTT */}
                <div className="col-span-2 text-right text-gray-500 font-medium">
                  HK thường trú
                </div>
                <div className="col-span-10">
                  <input
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white shadow-sm"
                    defaultValue={item.hktt}
                  />
                </div>

                {/* Row 6: Cha, Mẹ */}
                <div className="col-span-2 text-right text-gray-500 font-medium">
                  Họ tên Cha
                </div>
                <div className="col-span-4">
                  <input
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white shadow-sm"
                    defaultValue={item.hoTenCha}
                  />
                </div>
                <div className="col-span-2 text-right text-gray-500 font-medium">
                  Họ tên Mẹ
                </div>
                <div className="col-span-4">
                  <input
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white shadow-sm"
                    defaultValue={item.hoTenMe}
                  />
                </div>

                {/* Row 7: Họ tên Vợ/Chồng */}
                <div className="col-span-2 text-right text-gray-500 font-medium">
                  Họ tên Vợ/Chồng
                </div>
                <div className="col-span-10">
                  <input
                    className="w-full border border-gray-300 rounded-md px-3 py-1.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white shadow-sm"
                    defaultValue={item.hoTenVoChong}
                    placeholder="Chưa có thông tin"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Button Lưu thông tin */}
          <div className="flex justify-end mt-2 pt-2">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-6 py-2 bg-[#007AFF] hover:bg-[#0062CC] text-white rounded-md shadow-sm transition-all text-xs font-bold uppercase tracking-wide active:scale-95"
            >
              <Save size={14} /> Lưu thông tin
            </button>
          </div>
        </div>

        {/* 6. Footer Data Grid */}
        <div className="flex-grow bg-white m-0 overflow-hidden flex flex-col h-[150px]">
          <div className="overflow-auto custom-scrollbar h-full">
            <table className="w-full text-xs border-collapse">
              <thead className="bg-gray-100 sticky top-0 z-20 shadow-sm border-b border-gray-200">
                <tr>
                  {[
                    "Số danh bản",
                    "Ngày lập",
                    "Đơn vị lập DB",
                    "Họ tên",
                    "Giới tính",
                    "Năm sinh",
                    "Địa chỉ thường trú",
                    "Họ tên cha",
                  ].map((head) => (
                    <th
                      key={head}
                      className="px-3 py-2 text-left font-semibold text-gray-600 whitespace-nowrap first:pl-4"
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr className="hover:bg-blue-50 cursor-pointer transition-colors group text-left">
                  <td className="px-3 py-2 font-bold text-blue-600 pl-4">
                    000378/14
                  </td>
                  <td className="px-3 py-2 text-gray-600">31/07/2014</td>
                  <td className="px-3 py-2 font-medium text-gray-700 truncate max-w-[150px]">
                    Công an Q.Ninh Kiều...
                  </td>
                  <td className="px-3 py-2 font-bold text-gray-800 uppercase group-hover:text-blue-700">
                    Lữ Thảo Nguyên
                  </td>
                  <td className="px-3 py-2 text-gray-600">Nữ</td>
                  <td className="px-3 py-2 font-bold text-gray-700">1993</td>
                  <td className="px-3 py-2 text-gray-600 truncate max-w-[200px]">
                    Ấp Bông Súng...
                  </td>
                  <td className="px-3 py-2 font-medium text-gray-500">
                    Lữ Minh...
                  </td>
                </tr>

                {/* Empty rows filler */}
                {[...Array(2)].map((_, i) => (
                  <tr
                    key={i}
                    className="hover:bg-gray-50 transition-colors"
                  ></tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mac-style Status Bar */}
          <div className="bg-gray-50 border-t border-gray-200 px-4 py-1.5 text-[10px] text-gray-400 flex justify-between items-center font-medium">
            <div className="flex gap-3">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{" "}
                Online
              </span>
              <span>Last synced: 10:42 AM</span>
            </div>
            <span>Records: 1/1450</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PoliceRecord;
