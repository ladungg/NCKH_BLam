import React, { useState } from 'react';
import { Search, Filter, Eye, ChevronLeft, ChevronRight, FileText, User, List } from 'lucide-react';
import PoliceRecord from './PoliceRecord';

// ===== MOCK DATA GENERATOR (Giữ nguyên) =====
const FIRST_NAMES = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Võ', 'Đỗ', 'Bùi', 'Phan'];
const LAST_NAMES = ['An', 'Bình', 'Cường', 'Dung', 'Giang', 'Hoa', 'Linh', 'Minh', 'Nguyên', 'Phương'];

const randomFrom = arr => arr[Math.floor(Math.random() * arr.length)];
const randomDate = () => {
  const year = 1985 + Math.floor(Math.random() * 15);
  const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
  return `${day}/${month}/${year}`;
};

const generateMockData = (count = 50) =>
  Array.from({ length: count }, (_, i) => {
    const gioiTinh = Math.random() > 0.5 ? 'Nam' : 'Nữ';
    return {
      id: i + 1,
      soAGN: `3037${String(1000 + i)}R`,
      hoTen: `${randomFrom(FIRST_NAMES)} ${randomFrom(LAST_NAMES)}`,
      soCCCD: `${210000000 + Math.floor(Math.random() * 999999)}`,
      ngaySinh: randomDate(),
      gioiTinh
    };
  });

const MOCK_LIST_DATA = generateMockData(87);

// ===== CẤU HÌNH LAYOUT =====
// Class này dùng chung cho Header và Main để đảm bảo thẳng hàng tuyệt đối
// w-full max-w-6xl: Giới hạn chiều rộng tối đa khoảng 1150px
// mx-auto: Căn giữa màn hình
// px-4: Padding trái phải một chút để không dính sát lề trên mobile
const LAYOUT_CONTAINER = "max-w-5xl mx-auto px-4";

const PoliceDashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [selectedItemId, setSelectedItemId] = useState(null);

  const filteredData = MOCK_LIST_DATA.filter(item =>
    item.hoTen.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.soAGN.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.soCCCD.includes(searchTerm)
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      
      {/* ===== HEADER ===== */}
      <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md border-b border-slate-200 z-40 h-20 shadow-sm">
        <div className={`${LAYOUT_CONTAINER} h-full flex items-center justify-between`}>
          
          {/* Căn Trái: Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-700 text-white rounded-lg shadow-lg shadow-blue-900/20 flex items-center justify-center">
              <FileText size={20} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="font-bold text-lg text-slate-800 leading-tight">QUẢN LÝ THÔNG TIN HỒ SƠ ĐỐI TƯỢNG</h1>
            </div>
          </div>

          {/* Căn Phải: User Profile */}
          <div className="flex items-center gap-3">
             <div className="hidden md:flex flex-col items-end">
                <span className="text-sm font-semibold text-slate-700">Hoàng Bảo Lâm</span>
             </div>
             <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center border border-slate-200 text-slate-600">
                <User size={18} />
             </div>
          </div>
        </div>
      </header>

      {/* ===== MAIN CONTENT ===== */}
      <main className="pt-20 pb-12">
        <div className={LAYOUT_CONTAINER}>
          
          {/* Toolbar: Search & Filter */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="flex items-baseline gap-2">
              <h2 className="text-xl font-bold text-slate-800">Danh sách hồ sơ</h2>
            </div>

            <div className="flex gap-3">
              <div className="relative group w-full md:w-72">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                <input
                  value={searchTerm}
                  onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                  placeholder="Tìm CCCD, Họ tên..."
                  className="w-full pl-10 pr-4 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-md hover:bg-slate-50 transition-all shadow-sm text-sm font-medium">
                <Filter size={16} /> <span className="hidden sm:inline">Bộ lọc</span>
              </button>
            </div>
          </div>

          {/* ===== BẢNG DỮ LIỆU CỐ ĐỊNH ===== */}
          <div className="bg-white rounded-md border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left table-fixed">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 font-bold">
                    <th className="w-[5%] px-4 py-4 text-center">STT</th>
                    <th className="w-[15%] px-4 py-4">Số AGN</th>
                    <th className="w-[25%] px-4 py-4">Họ và tên</th>
                    <th className="w-[15%] px-4 py-4">Số CCCD</th>
                    <th className="w-[15%] px-4 py-4">Ngày sinh</th>
                    <th className="w-[10%] px-4 py-4 text-center">Giới tính</th>
                    <th className="w-[15%] px-4 py-4 text-center">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {currentData.map((item, index) => (
                    <tr
                      key={item.id}
                      onClick={() => setSelectedItemId(item.id)}
                      className="group hover:bg-blue-50/40 transition-colors cursor-pointer"
                    >
                      <td className="px-4 py-3 text-center text-slate-400 font-medium truncate">
                        {startIndex + index + 1}
                      </td>
                      <td className="px-4 py-3 truncate">
                        <span className="font-mono text-blue-700 bg-blue-50 px-2 py-1 rounded text-xs font-semibold">
                          {item.soAGN}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-700 truncate" title={item.hoTen}>
                        {item.hoTen}
                      </td>
                      <td className="px-4 py-3 text-slate-600 font-mono truncate">
                        {item.soCCCD}
                      </td>
                      <td className="px-4 py-3 text-slate-600 truncate">
                        {item.ngaySinh}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold border ${
                          item.gioiTinh === 'Nam' 
                            ? 'bg-blue-50 text-blue-700 border-blue-100' 
                            : 'bg-rose-50 text-rose-700 border-rose-100'
                        }`}>
                          {item.gioiTinh}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={(e) => {
                              e.stopPropagation();
                              setSelectedItemId(item.id);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-blue-600 border border-blue-200 hover:bg-blue-600 hover:text-white hover:border-blue-600 rounded-md transition-all shadow-sm active:scale-95 text-xs font-medium"
                        >
                          <Eye size={14} /> Chi tiết
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {/* Empty State */}
              {currentData.length === 0 && (
                <div className="p-8 text-center text-slate-400">
                  <p>Không tìm thấy dữ liệu phù hợp.</p>
                </div>
              )}
            </div>

            {/* Pagination Footer */}
            <div className="flex justify-between items-center px-4 py-3 border-t border-slate-200 bg-slate-50/50">
              <div className="text-xs text-slate-500">
                Hiển thị <span className="font-semibold text-slate-700">{startIndex + 1}</span> đến <span className="font-semibold text-slate-700">{Math.min(startIndex + itemsPerPage, filteredData.length)}</span> trong <span className="font-semibold text-slate-700">{filteredData.length}</span> bản ghi
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="w-8 h-8 flex items-center justify-center rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-slate-600 transition-all"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="w-8 h-8 flex items-center justify-center rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-slate-600 transition-all"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* DIALOG */}
      {selectedItemId && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
           <div 
             className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
             onClick={() => setSelectedItemId(null)}
           ></div>
           <div className="relative z-10 w-full max-w-5xl bg-white rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
              <div className="flex-1 overflow-y-auto">
                <PoliceRecord itemId={selectedItemId} onClose={() => setSelectedItemId(null)} />
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default PoliceDashboard;
