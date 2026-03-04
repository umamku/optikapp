import React, { useState } from 'react';
import { 
  Home, 
  Users, 
  ShoppingCart, 
  ClipboardList, 
  Search, 
  Plus, 
  Eye, 
  Settings, 
  Bell, 
  ChevronRight, 
  UserCircle,
  Glasses,
  CheckCircle2,
  Clock,
  CreditCard
} from 'lucide-react';
import './index.css'

// --- MOCK DATA ---
const MOCK_CUSTOMERS = [
  { id: 1, name: 'Budi Santoso', phone: '081234567890', lastVisit: '2023-10-15', status: 'Active' },
  { id: 2, name: 'Siti Aminah', phone: '089876543210', lastVisit: '2023-11-02', status: 'Active' },
  { id: 3, name: 'Andi Wijaya', phone: '081122334455', lastVisit: '2024-01-20', status: 'Follow-up' },
];

const MOCK_PRODUCTS = [
  { id: 1, type: 'Frame', name: 'Ray-Ban Wayfarer Classic', price: 1500000, stock: 5 },
  { id: 2, type: 'Frame', name: 'Korean Style Cat Eye', price: 350000, stock: 12 },
  { id: 3, type: 'Lens', name: 'Essilor Single Vision Anti-Radiation', price: 450000, stock: 50 },
  { id: 4, type: 'Lens', name: 'Kryptok Bifocal Standard', price: 200000, stock: 30 },
  { id: 5, type: 'Softlens', name: 'Acuvue Oasys 1-Day', price: 480000, stock: 15 },
];

const MOCK_ORDERS = [
  { id: 'ORD-001', customer: 'Budi Santoso', total: 1950000, dp: 1000000, status: 'Proses Lab', date: '2024-03-01' },
  { id: 'ORD-002', customer: 'Siti Aminah', total: 550000, dp: 550000, status: 'Selesai', date: '2024-02-28' },
  { id: 'ORD-003', customer: 'Andi Wijaya', total: 830000, dp: 400000, status: 'Menunggu DP', date: '2024-03-02' },
];

export default function OptikApp() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // --- GLOBAL STATE ---
  const [customers, setCustomers] = useState(MOCK_CUSTOMERS);
  const [orders, setOrders] = useState(MOCK_ORDERS);
  const [products, setProducts] = useState(MOCK_PRODUCTS);

  const addOrder = (newOrder) => setOrders([newOrder, ...orders]);
  const addCustomer = (newCust) => setCustomers([newCust, ...customers]);

  // Layout Wrapper
  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-800 overflow-hidden">
      
      {/* SIDEBAR (Desktop Only) */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 shadow-sm z-10">
        <div className="p-4 flex items-center space-x-3 border-b border-slate-100">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <Glasses size={24} />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight text-indigo-900">Optik Sejahtera</h1>
            <p className="text-xs text-slate-500">Cabang Sudirman</p>
          </div>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1">
          <NavItem icon={<Home size={20} />} label="Dashboard" isActive={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <NavItem icon={<Users size={20} />} label="Data Pasien" isActive={activeTab === 'customers'} onClick={() => setActiveTab('customers')} />
          <NavItem icon={<ShoppingCart size={20} />} label="Kasir (POS)" isActive={activeTab === 'pos'} onClick={() => setActiveTab('pos')} />
          <NavItem icon={<ClipboardList size={20} />} label="Status Pesanan" isActive={activeTab === 'orders'} onClick={() => setActiveTab('orders')} />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <NavItem icon={<Settings size={20} />} label="Pengaturan Toko" isActive={false} onClick={() => {}} />
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col h-screen relative">
        {/* HEADER (Mobile & Desktop) */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-6 shadow-sm z-10 shrink-0">
          <div className="md:hidden flex items-center space-x-2">
            <Glasses className="text-indigo-600" size={24} />
            <span className="font-bold text-indigo-900">Optik Sejahtera</span>
          </div>
          <div className="hidden md:block">
            <h2 className="text-xl font-semibold text-slate-800 capitalize">
              {activeTab === 'pos' ? 'Kasir & Transaksi' : activeTab === 'customers' ? 'Manajemen Pasien' : activeTab === 'orders' ? 'Pelacakan Pesanan' : 'Dashboard Utama'}
            </h2>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="text-slate-500 hover:text-indigo-600 relative">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center space-x-2">
              <UserCircle className="text-slate-400" size={28} />
              <div className="hidden md:block text-sm">
                <p className="font-medium text-slate-700">Admin Rina</p>
                <p className="text-xs text-slate-500">Kasir</p>
              </div>
            </div>
          </div>
        </header>

        {/* SCROLLABLE CONTENT */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 pb-24 md:pb-6">
          {activeTab === 'dashboard' && <DashboardView orders={orders} customers={customers} />}
          {activeTab === 'customers' && <CustomersView customers={customers} addCustomer={addCustomer} />}
          {activeTab === 'pos' && <POSView products={products} customers={customers} addOrder={addOrder} setActiveTab={setActiveTab} />}
          {activeTab === 'orders' && <OrdersView orders={orders} />}
        </div>

        {/* BOTTOM NAVIGATION (Mobile Only) */}
        <nav className="md:hidden absolute bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around items-center h-16 px-2 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20 pb-safe">
          <BottomNavItem icon={<Home size={24} />} label="Home" isActive={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <BottomNavItem icon={<Users size={24} />} label="Pasien" isActive={activeTab === 'customers'} onClick={() => setActiveTab('customers')} />
          {/* Main FAB for POS */}
          <div className="relative -top-5">
            <button 
              onClick={() => setActiveTab('pos')}
              className={`flex items-center justify-center w-14 h-14 rounded-full shadow-lg text-white transition-transform ${activeTab === 'pos' ? 'bg-indigo-700 scale-105' : 'bg-indigo-600 hover:bg-indigo-700'}`}
            >
              <ShoppingCart size={24} />
            </button>
          </div>
          <BottomNavItem icon={<ClipboardList size={24} />} label="Pesanan" isActive={activeTab === 'orders'} onClick={() => setActiveTab('orders')} />
          <BottomNavItem icon={<Settings size={24} />} label="Setelan" isActive={false} onClick={() => {}} />
        </nav>
      </main>
    </div>
  );
}

// ==========================================
// VIEW COMPONENTS
// ==========================================

function DashboardView({ orders, customers }) {
  const omzet = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const pesananAktif = orders.filter(o => ['Proses Lab', 'Menunggu DP'].includes(o.status)).length;
  const siapAmbil = orders.filter(o => o.status === 'Ready' || o.status === 'Siap Ambil').length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="Total Omzet" value={`Rp ${(omzet/1000).toLocaleString('id-ID')}k`} icon={<CreditCard size={20} />} color="bg-emerald-50 text-emerald-600" />
        <StatCard title="Pesanan Aktif" value={pesananAktif} icon={<ClipboardList size={20} />} color="bg-blue-50 text-blue-600" />
        <StatCard title="Siap Ambil" value={siapAmbil} icon={<CheckCircle2 size={20} />} color="bg-amber-50 text-amber-600" />
        <StatCard title="Total Pasien" value={customers.length} icon={<Users size={20} />} color="bg-indigo-50 text-indigo-600" />
      </div>

      {/* Main Grid for Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pesanan Terbaru */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-slate-800">Pesanan Sedang Diproses (Lab)</h3>
            <button className="text-sm text-indigo-600 hover:underline font-medium">Lihat Semua</button>
          </div>
          <div className="space-y-3">
            {orders.filter(o => o.status === 'Proses Lab' || o.status === 'Menunggu DP').slice(0, 5).map((order, i) => (
              <div key={i} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg border border-slate-100 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${order.status === 'Proses Lab' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'}`}>
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="font-medium text-sm text-slate-800">{order.customer}</p>
                    <p className="text-xs text-slate-500">{order.id} • {order.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${order.status === 'Proses Lab' ? 'bg-blue-50 text-blue-700' : 'bg-orange-50 text-orange-700'}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Follow Up Pasien */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-slate-800">Jadwal Periksa Ulang</h3>
          </div>
          <p className="text-sm text-slate-500 mb-4">Pasien yang sudah {'>'} 6 bulan sejak pemeriksaan terakhir.</p>
          <div className="space-y-3">
            {customers.filter(c => c.status === 'Follow-up').map((cust, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-indigo-50/50 rounded-lg border border-indigo-100">
                <div>
                  <p className="font-medium text-sm text-indigo-900">{cust.name}</p>
                  <p className="text-xs text-indigo-700/70">Terkahir: {cust.lastVisit}</p>
                </div>
                <button className="px-3 py-1.5 bg-white text-indigo-600 text-xs font-semibold rounded shadow-sm border border-indigo-200 hover:bg-indigo-50">
                  Kirim WA
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CustomersView({ customers, addCustomer }) {
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [newCust, setNewCust] = useState({ name: '', phone: '' });

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phone.includes(searchTerm)
  );

  const handleAdd = () => {
    if (!newCust.name || !newCust.phone) return;
    addCustomer({
      id: Date.now(),
      name: newCust.name,
      phone: newCust.phone,
      lastVisit: new Date().toISOString().split('T')[0],
      status: 'Active'
    });
    setIsAdding(false);
    setNewCust({ name: '', phone: '' });
  };

  return (
    <div className="max-w-7xl mx-auto flex flex-col h-full space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Cari nama atau no. telepon pasien..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          />
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          <Plus size={18} />
          <span>Pasien Baru</span>
        </button>
      </div>

      <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
        {/* Desktop Table Header */}
        <div className="hidden md:grid grid-cols-5 bg-slate-50 p-4 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          <div className="col-span-2">Nama Pasien</div>
          <div>No. Telepon</div>
          <div>Kunjungan Terakhir</div>
          <div className="text-right">Aksi</div>
        </div>
        
        {/* List */}
        <div className="overflow-y-auto p-2 md:p-0">
          {filteredCustomers.length === 0 && (
            <div className="p-8 text-center text-slate-500 text-sm">Pasien tidak ditemukan.</div>
          )}
          {filteredCustomers.map((cust) => (
            <div 
              key={cust.id} 
              className="flex flex-col md:grid md:grid-cols-5 p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors gap-2 md:gap-0 items-start md:items-center cursor-pointer"
              onClick={() => setSelectedPatient(cust)}
            >
              <div className="col-span-2 flex items-center space-x-3 w-full">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold shrink-0">
                  {cust.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-slate-800 text-sm md:text-base">{cust.name}</p>
                  <p className="text-xs text-slate-500 md:hidden">{cust.phone}</p>
                </div>
              </div>
              <div className="hidden md:block text-sm text-slate-600">{cust.phone}</div>
              <div className="hidden md:block text-sm text-slate-600">{cust.lastVisit}</div>
              <div className="w-full md:w-auto flex justify-end md:text-right mt-2 md:mt-0">
                <button 
                  className="flex items-center space-x-1 text-xs font-medium text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-md hover:bg-indigo-100"
                  onClick={(e) => { e.stopPropagation(); setSelectedPatient(cust); }}
                >
                  <Eye size={14} />
                  <span>Rekam Medis</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Rekam Medis (Simplified inline version for prototype) */}
      {selectedPatient && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-4 md:p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div>
                <h3 className="text-lg font-bold text-slate-800">Rekam Medis / Kartu Status</h3>
                <p className="text-sm text-slate-500">Pasien: <span className="font-semibold text-slate-700">{selectedPatient.name}</span></p>
              </div>
              <button 
                onClick={() => setSelectedPatient(null)}
                className="text-slate-400 hover:text-slate-600 p-2"
              >
                ✕
              </button>
            </div>
            
            <div className="p-4 md:p-6 overflow-y-auto">
              <h4 className="font-semibold text-indigo-900 mb-4 flex items-center border-b pb-2">
                <Eye size={18} className="mr-2" /> Hasil Refraksi (Visus)
              </h4>
              
              {/* Prescription Grid */}
              <div className="overflow-x-auto pb-4">
                <table className="w-full text-sm text-left border-collapse min-w-[500px]">
                  <thead className="bg-slate-100 text-slate-600">
                    <tr>
                      <th className="p-3 border border-slate-200 w-24">Mata</th>
                      <th className="p-3 border border-slate-200">SPH</th>
                      <th className="p-3 border border-slate-200">CYL</th>
                      <th className="p-3 border border-slate-200">AXIS</th>
                      <th className="p-3 border border-slate-200">ADD</th>
                      <th className="p-3 border border-slate-200">PD</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-3 border border-slate-200 font-bold bg-slate-50">R (OD)</td>
                      <td className="p-2 border border-slate-200"><input type="text" className="w-full p-1 border rounded" defaultValue="-1.50" /></td>
                      <td className="p-2 border border-slate-200"><input type="text" className="w-full p-1 border rounded" defaultValue="-0.50" /></td>
                      <td className="p-2 border border-slate-200"><input type="text" className="w-full p-1 border rounded" defaultValue="180" /></td>
                      <td className="p-2 border border-slate-200"><input type="text" className="w-full p-1 border rounded" defaultValue="+1.00" /></td>
                      <td className="p-2 border border-slate-200" rowSpan={2}><input type="text" className="w-full p-1 border rounded text-center" defaultValue="62/60" /></td>
                    </tr>
                    <tr>
                      <td className="p-3 border border-slate-200 font-bold bg-slate-50">L (OS)</td>
                      <td className="p-2 border border-slate-200"><input type="text" className="w-full p-1 border rounded" defaultValue="-2.00" /></td>
                      <td className="p-2 border border-slate-200"><input type="text" className="w-full p-1 border rounded" defaultValue="" /></td>
                      <td className="p-2 border border-slate-200"><input type="text" className="w-full p-1 border rounded" defaultValue="" /></td>
                      <td className="p-2 border border-slate-200"><input type="text" className="w-full p-1 border rounded" defaultValue="+1.00" /></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <div className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Catatan/Anamnesa</label>
                  <textarea className="w-full p-3 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500" rows={3} defaultValue="Pasien mengeluh silau saat berkendara malam hari. Disarankan lensa Anti-Glare/Drive."></textarea>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end space-x-3">
              <button className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 text-sm font-medium hover:bg-slate-100" onClick={() => setSelectedPatient(null)}>Tutup</button>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm flex items-center">
                <ShoppingCart size={16} className="mr-2" />
                Buat Transaksi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Tambah Pasien */}
      {isAdding && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="text-lg font-bold text-slate-800">Tambah Pasien Baru</h3>
              <button onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap</label>
                <input type="text" value={newCust.name} onChange={e => setNewCust({...newCust, name: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg text-sm" placeholder="Cth: Budi Santoso" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">No. Telepon / WA</label>
                <input type="tel" value={newCust.phone} onChange={e => setNewCust({...newCust, phone: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg text-sm" placeholder="Cth: 08123456789" />
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end space-x-3">
              <button className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 text-sm" onClick={() => setIsAdding(false)}>Batal</button>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm" onClick={handleAdd}>Simpan Data</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function POSView({ products, customers, addOrder, setActiveTab }) {
  const [cart, setCart] = useState([]);
  const [dpAmount, setDpAmount] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCat, setActiveCat] = useState('Semua');
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers.length > 0 ? customers[0].id : '');
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const dpValue = parseInt(dpAmount) || 0;
  const sisa = subtotal - dpValue;

  const filteredProducts = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCat = activeCat === 'Semua' || p.type === activeCat;
    return matchSearch && matchCat;
  });

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateQty = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : item;
      }
      return item;
    }).filter(item => item.qty > 0));
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const selectedCust = customers.find(c => c.id.toString() === selectedCustomerId.toString());
    const newOrder = {
      id: `ORD-${Math.floor(Math.random() * 10000)}`,
      customer: selectedCust ? selectedCust.name : 'Walk-in Customer',
      total: subtotal,
      dp: dpValue,
      status: sisa > 0 ? 'Menunggu DP' : 'Proses Lab',
      date: new Date().toISOString().split('T')[0]
    };
    addOrder(newOrder);
    setCart([]);
    setDpAmount('');
    setActiveTab('orders'); // Langsung arahkan ke halaman pesanan
  };

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6 max-w-[1400px] mx-auto">
      {/* KIRI: Katalog Produk */}
      <div className="flex-1 flex flex-col h-full bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 flex space-x-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari Frame, Lensa, Aksesoris..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500" 
            />
          </div>
          <button className="px-4 py-2 bg-slate-800 text-white rounded-lg text-sm font-medium hover:bg-slate-700">Scan</button>
        </div>
        
        {/* Kategori Tab */}
        <div className="flex px-4 py-2 space-x-2 border-b border-slate-100 overflow-x-auto hide-scrollbar">
          {['Semua', 'Frame', 'Lens', 'Softlens', 'Aksesoris'].map((cat, i) => (
            <button 
              key={i} 
              onClick={() => setActiveCat(cat)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-medium ${activeCat === cat ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              {cat === 'Lens' ? 'Lensa' : cat}
            </button>
          ))}
        </div>

        <div className="flex-1 p-4 overflow-y-auto grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
          {filteredProducts.map(product => (
            <div 
              key={product.id} 
              onClick={() => addToCart(product)}
              className="border border-slate-200 rounded-xl p-3 hover:border-indigo-400 hover:shadow-md transition-all cursor-pointer flex flex-col h-full bg-white group"
            >
              <div className="h-20 md:h-24 bg-slate-50 rounded-lg mb-3 flex items-center justify-center text-slate-300 group-hover:bg-indigo-50 transition-colors">
                <Glasses size={32} className={product.type === 'Lens' ? 'opacity-50' : ''} />
              </div>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">{product.type === 'Lens' ? 'Lensa' : product.type}</span>
              <h4 className="text-sm font-semibold text-slate-800 leading-tight mb-2 flex-1 line-clamp-2">{product.name}</h4>
              <div className="flex justify-between items-center mt-auto">
                <span className="text-indigo-600 font-bold text-sm">Rp {(product.price / 1000).toLocaleString('id-ID')}k</span>
                <button className="w-7 h-7 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Plus size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* KANAN: Keranjang & Checkout (Struktur Mobile: Muncul di bawah atau via Drawer, di sini disusun flex-col untuk simple responsive) */}
      <div className="w-full lg:w-96 flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden shrink-0">
        <div className="p-4 bg-indigo-900 text-white flex justify-between items-center">
          <h3 className="font-semibold flex items-center">
            <ShoppingCart size={18} className="mr-2" /> Keranjang
          </h3>
          <span className="bg-indigo-800 px-2 py-1 rounded text-xs">{cart.length} Item</span>
        </div>

        {/* Info Pasien */}
        <div className="p-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center space-x-2 w-full">
            <UserCircle size={20} className="text-slate-400" />
            <select 
              className="bg-transparent text-sm font-medium text-slate-700 focus:outline-none cursor-pointer w-full"
              value={selectedCustomerId}
              onChange={(e) => setSelectedCustomerId(e.target.value)}
            >
              {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 && <p className="text-center text-slate-400 text-sm mt-10">Silakan pilih produk</p>}
          {cart.map((item, index) => (
            <div key={index} className="flex justify-between items-start">
              <div className="flex-1 pr-3">
                <h5 className="text-sm font-semibold text-slate-800 leading-tight">{item.name}</h5>
                <p className="text-xs text-slate-500 mt-1">Rp {item.price.toLocaleString('id-ID')}</p>
              </div>
              <div className="flex items-center space-x-2 bg-slate-50 rounded-lg border border-slate-200 p-1">
                <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 flex items-center justify-center text-slate-500 hover:bg-white rounded shadow-sm">-</button>
                <span className="text-sm font-medium w-4 text-center">{item.qty}</span>
                <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 flex items-center justify-center text-slate-500 hover:bg-white rounded shadow-sm">+</button>
              </div>
            </div>
          ))}
        </div>

        {/* Payment Summary */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-3">
          <div className="flex justify-between text-sm text-slate-600">
            <span>Subtotal</span>
            <span className="font-semibold text-slate-800">Rp {subtotal.toLocaleString('id-ID')}</span>
          </div>
          
          <div className="pt-3 border-t border-slate-200 space-y-2">
            <label className="text-xs font-semibold text-slate-600 block">Uang Muka (DP) / Dibayar</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 text-sm font-medium">Rp</span>
              <input 
                type="number" 
                value={dpAmount} 
                onChange={(e) => setDpAmount(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-right font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="flex justify-between text-sm items-center bg-orange-50 p-2 rounded-lg border border-orange-100">
            <span className="text-orange-800 font-medium">Sisa Tagihan</span>
            <span className="font-bold text-orange-700 text-base">Rp {Math.max(0, sisa).toLocaleString('id-ID')}</span>
          </div>

          <button 
            onClick={handleCheckout}
            disabled={cart.length === 0}
            className={`w-full py-3 rounded-xl font-bold shadow-md transition-all mt-4 flex justify-center items-center ${cart.length === 0 ? 'bg-slate-300 text-slate-500 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200'}`}
          >
            Simpan & Cetak Struk
            <ChevronRight size={18} className="ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
}

function OrdersView({ orders }) {
  const [activeTab, setActiveTab] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = orders.filter(o => {
    const matchSearch = o.id.toLowerCase().includes(searchTerm.toLowerCase()) || o.customer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchTab = activeTab === 'Semua' || 
                     (activeTab === 'Proses Lab' && o.status === 'Proses Lab') ||
                     (activeTab === 'Menunggu Diambil' && (o.status === 'Ready' || o.status === 'Siap Ambil')) ||
                     (activeTab === 'Selesai' && o.status === 'Selesai');
    return matchSearch && matchTab;
  });

  const getStatusColor = (status) => {
    switch(status) {
      case 'Selesai': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Proses Lab': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Menunggu DP': return 'bg-orange-100 text-orange-700 border-orange-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div className="flex space-x-2 overflow-x-auto hide-scrollbar pb-1">
          {['Semua', 'Proses Lab', 'Menunggu Diambil', 'Selesai'].map((tab, i) => (
            <button 
              key={i} 
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium border ${activeTab === tab ? 'bg-white border-slate-300 text-slate-800 shadow-sm' : 'bg-transparent border-transparent text-slate-500 hover:bg-slate-100'}`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64 shrink-0">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Cari No. Order / Pelanggan..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm" 
          />
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex-1">
        {/* Desktop Header */}
        <div className="hidden md:grid grid-cols-6 bg-slate-50 p-4 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          <div>No. Order</div>
          <div className="col-span-2">Pelanggan</div>
          <div>Tanggal</div>
          <div>Status</div>
          <div className="text-right">Total</div>
        </div>

        {/* Order List */}
        <div className="divide-y divide-slate-100">
          {filteredOrders.length === 0 && (
            <div className="p-8 text-center text-slate-500 text-sm">Tidak ada pesanan ditemukan.</div>
          )}
          {filteredOrders.map((order, i) => (
            <div key={i} className="flex flex-col md:grid md:grid-cols-6 p-4 hover:bg-slate-50 gap-3 md:gap-0 items-start md:items-center cursor-pointer">
              <div className="flex items-center justify-between w-full md:w-auto">
                <span className="font-bold text-sm text-indigo-600">{order.id}</span>
                <span className={`md:hidden text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-wide border ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>
              <div className="col-span-2">
                <p className="font-medium text-slate-800 text-sm">{order.customer}</p>
              </div>
              <div className="text-sm text-slate-500 flex items-center">
                <Clock size={14} className="mr-1 md:hidden" /> {order.date}
              </div>
              <div className="hidden md:block">
                <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wide border ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>
              <div className="w-full md:w-auto flex justify-between md:justify-end items-center text-sm">
                <span className="md:hidden text-slate-500">Total:</span>
                <span className="font-semibold text-slate-800">Rp {(order.total / 1000).toLocaleString('id-ID')}k</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// UTILITY COMPONENTS
// ==========================================

function NavItem({ icon, label, isActive, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium ${
        isActive 
          ? 'bg-indigo-50 text-indigo-700' 
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      <span className={isActive ? 'text-indigo-600' : 'text-slate-400'}>{icon}</span>
      <span>{label}</span>
    </button>
  );
}

function BottomNavItem({ icon, label, isActive, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-16 space-y-1 transition-colors ${
        isActive ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'
      }`}
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col justify-between">
      <div className="flex justify-between items-start mb-2">
        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{title}</h4>
        <div className={`p-1.5 rounded-lg ${color}`}>
          {icon}
        </div>
      </div>
      <p className="text-lg md:text-xl font-bold text-slate-800">{value}</p>
    </div>
  );
}