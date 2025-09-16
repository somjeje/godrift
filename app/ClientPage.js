'use client';

import React, { useState, useMemo, useEffect } from 'react';

// --- SVG Icons ---
const HomeIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>;
const ShoppingCartIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.16"></path></svg>;
const UserIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
const SearchIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const PlusCircleIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>;
const MinusCircleIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><line x1="8" y1="12" x2="16" y2="12"></line></svg>;
const ChevronLeftIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="15 18 9 12 15 6"></polyline></svg>;

//แวนด้า
const VanIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 512 512"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="13.24"
    transform="matrix(-1, 0, 0, 1, 0, 0)"
    className={className}
  >
    <g>
      <g>
        <path d="M123.733,298.667c-21.171,0-38.4,17.229-38.4,38.4s17.229,38.4,38.4,38.4s38.4-17.229,38.4-38.4
          S144.905,298.667,123.733,298.667z M123.733,358.4c-11.767,0-21.333-9.566-21.333-21.333s9.566-21.333,21.333-21.333
          s21.333,9.566,21.333,21.333S135.501,358.4,123.733,358.4z"
        />
      </g>
    </g>
    <g>
      <g>
        <path d="M503.467,324.267c0-187.733-38.536-187.733-51.2-187.733h-256c-61.15,0-122.47,15.795-142.549,36.617
          c-0.009,0.009-0.017,0.017-0.026,0.034C22.46,204.416,8.533,251.008,8.533,324.267C3.814,324.267,0,328.081,0,332.8
          s3.814,8.533,8.533,8.533H51.2c2.756,0,5.342-1.331,6.938-3.575L98.261,281.6h50.953l40.115,56.158
          c1.596,2.244,4.181,3.575,6.938,3.575H332.8c3.234,0,6.187-1.826,7.637-4.719l6.17-12.348h14.225
          c-1.468,4.113-2.432,8.371-2.432,12.8c0,21.171,17.229,38.4,38.4,38.4c21.171,0,38.4-17.229,38.4-38.4
          c0-4.446-0.964-8.695-2.432-12.8h14.225l6.178,12.348c1.442,2.893,4.395,4.719,7.629,4.719h42.667
          c4.719,0,8.533-3.814,8.533-8.533S508.186,324.267,503.467,324.267z M474.163,187.733c2.978,11.119,5.606,25.148,7.654,42.667
          H451.14l-6.093-42.667H474.163z M196.267,153.6h256c5.35,0,10.991,5.325,16.12,17.067H91.034
          C117.444,160.546,157.645,153.6,196.267,153.6z M433.886,230.4H315.733v-42.667h112.06L433.886,230.4z M298.667,187.733V230.4
          H187.733v-42.667H298.667z M100.309,187.733h70.357V230.4H88.115L100.309,187.733z M63.437,187.733h19.106L70.349,230.4H38.221
          C44.279,213.265,52.634,199.279,63.437,187.733z M396.8,358.4c-11.768,0-21.333-9.566-21.333-21.333
          c0-3.2,0.691-6.272,2.048-9.139l1.741-3.661h35.089l1.749,3.686c1.357,2.842,2.039,5.914,2.039,9.114
          C418.133,348.834,408.568,358.4,396.8,358.4z M466.074,324.267l-6.178-12.348c-1.442-2.893-4.395-4.719-7.629-4.719H341.333
          c-3.234,0-6.187,1.826-7.637,4.719l-6.17,12.348H200.661l-40.115-56.158c-1.604-2.244-4.19-3.576-6.946-3.576H93.867
          c-2.756,0-5.342,1.331-6.938,3.576l-40.124,56.158H25.6c0-5.897,0.128-11.537,0.316-17.067h8.218
          c4.719,0,8.533-3.814,8.533-8.533s-3.814-8.533-8.533-8.533H26.82c1.203-15.889,3.319-30.114,6.426-42.846
          c0.299,0.034,0.572,0.179,0.888,0.179h449.374c1.084,12.689,1.86,26.94,2.347,42.667h-7.987c-4.719,0-8.533,3.814-8.533,8.533
          s3.814,8.533,8.533,8.533h8.371c0.085,5.572,0.162,11.145,0.162,17.067H466.074z"
        />
      </g>
    </g>
  </svg>
);
//มอเต้อไซ
const MotercycleIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="18.5" cy="17.5" r="3.5" />
    <circle cx="5.5" cy="17.5" r="3.5" />
    <circle cx="15" cy="5" r="1" />
    <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
  </svg>
);
//carrr
const CarIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
    <circle cx="7" cy="17" r="2" />
    <path d="M9 17h6" />
    <circle cx="17" cy="17" r="2" />
  </svg>
);
//พิกอัพ 
const PickuptruckIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 403.256 403.256"
    fill="none"
    stroke="currentColor"
    strokeWidth="6.855352"
    className={className}
  >
    <g>
      <path
        style={{ fill: 'currentColor' }}
        d="M403.199,262.416l-5.651-52.739c-2.235-20.858-19.739-36.587-40.716-36.587h-39.109l-51.999-55.058
        c-9.461-10.018-22.791-15.764-36.571-15.764H174.82c-16.428,0-29.793,13.365-29.793,29.793v41.028H16.7
        c-5.523,0-10,4.478-10,10v70.961c-3.899,1.365-6.7,5.066-6.7,9.431c0,5.522,4.477,10,10,10h26.843
        c5.656,16.004,20.929,27.506,38.845,27.506s33.19-11.501,38.846-27.506h180.519c5.656,16.004,20.929,27.506,38.846,27.506
        s33.19-11.501,38.846-27.506h20.512c2.837,0,5.542-1.205,7.438-3.316C402.591,268.055,403.501,265.237,403.199,262.416z
        M251.184,131.765l39.029,41.325h-81.935v-50.821h20.875C237.455,122.269,245.484,125.729,251.184,131.765z
        M165.027,132.062c0-5.399,4.393-9.793,9.793-9.793h13.458v50.821h-23.251V132.062z
        M96.88,259.795c0,11.686-9.507,21.192-21.192,21.192c-11.685,0-21.192-9.507-21.192-21.192
        c0-11.685,9.507-21.191,21.192-21.191C87.374,238.604,96.88,248.11,96.88,259.795z
        M75.688,218.604c-20.567,0-37.66,15.151-40.708,34.878H26.7V193.09h100.953v60.392h-11.256
        C113.349,233.755,96.255,218.604,75.688,218.604z
        M355.091,259.795c0,11.686-9.507,21.192-21.192,21.192s-21.192-9.507-21.192-21.192
        c0-11.685,9.507-21.191,21.192-21.191S355.091,248.11,355.091,259.795z
        M374.607,253.481c-3.047-19.727-20.141-34.878-40.708-34.878s-37.661,15.151-40.708,34.878H147.652V193.09h209.18
        c10.731,0,19.687,8.047,20.83,18.718l4.465,41.674H374.607z"
      />
    </g>
  </svg>
);

//โกดริฟฟฟ
const GoDriftLogo = () => (
  <div className="flex items-center space-x-2">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-zap-icon lucide-zap"
    >
      <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
    </svg>
    <span className="text-2xl font-bold tracking-wider">GoDrift</span>
  </div>
);

const categories = [
    { name: 'Motercycle', thaiName: 'รถจักรยานยนต์', icon: MotercycleIcon, color: 'bg-pink-100' },
    { name: 'Car', thaiName: 'รถยนต์', icon: CarIcon, color: 'bg-sky-100' },
    { name: 'Pickup truck', thaiName: 'รถกระบะ', icon: PickuptruckIcon, color: 'bg-green-100' },
    { name: 'Van', thaiName: 'รถตู้', icon: VanIcon, color: 'bg-yellow-100' },
];

// --- Components ---

// ===== [START] NEW TOAST COMPONENT =====
const Toast = ({ message }) => {
    // This component will only render if there is a message.
    if (!message) {
        return null;
    }

    return (
        <div className="fixed bottom-24 md:bottom-10 right-1/2 translate-x-1/2 md:right-10 md:translate-x-0 bg-gray-800 text-white py-3 px-6 rounded-full shadow-lg z-50 animate-bounce">
            <span>✅ {message}</span>
        </div>
    );
};
// ===== [END] NEW TOAST COMPONENT =====

//const Header = () => (<header className="sticky top-0 z-20 bg-gradient-to-r from-purple-500 to-cyan-400 text-white p-4 flex justify-between items-center shadow-lg"><GoDriftLogo /><div className="flex items-center space-x-4"><SearchIcon className="h-6 w-6 cursor-pointer hover:opacity-80 transition-opacity" /><UserIcon className="h-6 w-6 cursor-pointer hover:opacity-80 transition-opacity" /></div></header>);
const Header = ({ onLogoClick }) => (
    <header className="sticky top-0 z-20 bg-gradient-to-r from-purple-400 to-orange-400 text-white p-4 flex justify-between items-center shadow-lg">
        <button onClick={onLogoClick} className="cursor-pointer transition-transform duration-200 hover:scale-105">
            <GoDriftLogo />
        </button>
        <div className="flex items-center space-x-4">
            <SearchIcon className="h-6 w-6 cursor-pointer hover:opacity-80 transition-opacity" />
            <UserIcon className="h-6 w-6 cursor-pointer hover:opacity-80 transition-opacity" />
        </div>
    </header>
);
const WelcomeBanner = () => (<div className="p-6 sm:p-8 bg-gradient-to-r from-pink-300 to-yellow-200 text-gray-800 rounded-xl mb-8 shadow-lg"><h2 className="text-3xl font-bold mb-2">เช่ารถที่นี่!</h2><p className="text-lg opacity-90">ถ้าพร้อมแล้ว มาแง้นไปด้วยกัน!</p></div>);
const CategoryNav = ({ onSelectCategory }) => (<div className="mb-8"><h3 className="text-2xl font-bold text-gray-800 mb-4">หมวดหมู่</h3><div className="grid grid-cols-2 sm:grid-cols-4 gap-4">{categories.map((cat) => (<div key={cat.name} onClick={() => onSelectCategory(cat.name)} className={`${cat.color} p-4 rounded-xl text-center shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer`}><cat.icon className="h-8 w-8 mx-auto mb-2 text-purple-600" /><span className="font-semibold text-gray-700">{cat.thaiName}</span></div>))}</div></div>);
const ProductCard = ({ product, onAddToCart }) => (<div className="bg-white rounded-xl shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out group flex flex-col"><img src={product.image} alt={product.name} className="w-full h-48 object-cover" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x300/e2e8f0/64748b?text=Image+Not+Found'; }} /><div className="p-4 flex flex-col flex-grow"><h4 className="text-lg font-bold text-gray-800">{product.name}</h4><p className="text-sm text-gray-500 mb-3">{product.thaiName}</p><p className="text-gray-600 text-sm flex-grow">{product.description}</p><div className="mt-4 flex justify-between items-center"><span className="text-xl font-extrabold text-purple-600">฿{product.price} / day</span><button onClick={() => onAddToCart(product)} className="bg-purple-500 text-white rounded-full p-2 group-hover:bg-purple-600 group-hover:scale-110 transition-all duration-200"><PlusCircleIcon className="w-6 h-6" /></button></div></div></div>);
//const BottomNav = ({ activeView, setActiveView }) => { const navItems = [{ name: 'Home', thaiName: 'หน้าหลัก', icon: HomeIcon, view: 'home' }, { name: 'Menu', thaiName: 'เมนู', icon: MotercycleIcon, view: 'menu' }, { name: 'Cart', thaiName: 'ตะกร้า', icon: ShoppingCartIcon, view: 'cart' }, { name: 'Profile', thaiName: 'โปรไฟล์', icon: UserIcon, view: 'profile' },]; return (<nav className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-sm shadow-[0_-2px_10px_rgba(0,0,0,0.05)] md:hidden z-20"><div className="flex justify-around items-center h-16">{navItems.map(item => (<button key={item.name} onClick={() => setActiveView(item.view)} className={`flex flex-col items-center justify-center space-y-1 transition-colors ${activeView === item.view ? 'text-purple-600' : 'text-gray-500'}`}><item.icon className="w-6 h-6" /><span className="text-xs font-medium">{item.thaiName}</span></button>))}</div></nav>); };
const BottomNav = ({ activeView, setActiveView, onHomeClick }) => {
    const navItems = [
        { name: 'Home', thaiName: 'หน้าหลัก', icon: HomeIcon, view: 'home' },
        { name: 'Menu', thaiName: 'เมนู', icon: MotercycleIcon, view: 'menu' },
        { name: 'Cart', thaiName: 'ตะกร้า', icon: ShoppingCartIcon, view: 'cart' },
        { name: 'Profile', thaiName: 'โปรไฟล์', icon: UserIcon, view: 'profile' },
    ];
    return (
        <nav className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-sm shadow-[0_-2px_10px_rgba(0,0,0,0.05)] md:hidden z-20">
            <div className="flex justify-around items-center h-16">
                {navItems.map(item => {
                    // This logic ensures the correct handler is called for each button.
                    const clickHandler = () => {
                        if (item.view === 'home') {
                            onHomeClick();
                        } else {
                            setActiveView(item.view);
                        }
                    };
                    
                    return (
                        <button key={item.name} onClick={clickHandler} className={`flex flex-col items-center justify-center space-y-1 transition-colors ${activeView === item.view ? 'text-blue-600' : 'text-gray-500'}`}>
                            <item.icon className="w-6 h-6" />
                            <span className="text-xs font-medium">{item.thaiName}</span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};
const CartView = ({ cart, onUpdateCart, onBack }) => {
    const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);
    const handleQuantityChange = (product, change) => {
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            const newQuantity = existingItem.quantity + change;
            if (newQuantity > 0) { onUpdateCart(product, newQuantity); }
            else { onUpdateCart(product, 0); }
        }
    };
    return (<div className="p-4 bg-gray-50 min-h-screen">
        <div className="flex items-center mb-6"><button onClick={onBack} className="p-2 mr-2 rounded-full hover:bg-gray-200">
            <ChevronLeftIcon className="w-6 h-6 text-gray-700" /></button>
            <h2 className="text-3xl font-bold text-gray-800">ตะกร้าของคุณ</h2></div>{cart.length === 0 ? 
            (<div className="text-center py-20"><ShoppingCartIcon className="w-16 h-16 mx-auto text-gray-300 mb-4" /><p className="text-gray-500 text-lg">ตะกร้าของคุณว่างเปล่า</p><button onClick={onBack} className="mt-6 bg-purple-500 text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:bg-purple-600 transition-colors">เลือกซื้อสินค้าต่อ</button></div>) : (<div className="space-y-4">{cart.map(item => (<div key={item.id} className="bg-white p-4 rounded-xl shadow-sm flex items-center"><img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover mr-4" /><div className="flex-grow"><h3 className="font-bold text-gray-800">{item.name}</h3><p className="text-purple-600 font-semibold">฿{item.price}</p></div><div className="flex items-center space-x-3"><button onClick={() => handleQuantityChange(item, -1)} className="text-purple-500 rounded-full hover:bg-purple-100 p-1"><MinusCircleIcon className="w-6 h-6" /></button><span className="font-bold text-lg w-8 text-center">{item.quantity}</span><button onClick={() => handleQuantityChange(item, 1)} className="text-purple-500 rounded-full hover:bg-purple-100 p-1"><PlusCircleIcon className="w-6 h-6" /></button></div></div>))}{<div className="mt-8 pt-6 border-t-2 border-gray-200 border-dashed"><h3 className="text-xl font-bold mb-4">สรุปรายการสั่งซื้อ</h3><div className="space-y-2 text-gray-700"><div className="flex justify-between"><span>ราคาสินค้า</span><span>฿{total.toFixed(2)}</span></div><div className="flex justify-between">
        {/* <span>ค่าจัดส่ง</span><span>ฟรี</span> */}
        </div><div className="flex justify-between font-bold text-xl text-gray-800 pt-2 border-t mt-2">
        <span>ยอดรวมทั้งหมด</span><span>฿{total.toFixed(2)}</span></div></div><button className="w-full mt-6 bg-purple-600 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-purple-700 transition-colors text-lg">ชำระเงิน</button></div>}</div>)}</div>);
};

// --- Main App Component ---
export default function ClientPage({ initialProducts }) {
    const [activeView, setActiveView] = useState('home');
    const [cart, setCart] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    // ===== [START] NEW STATE FOR TOAST =====
    const [toastMessage, setToastMessage] = useState('');
    // ===== [END] NEW STATE FOR TOAST =====

    const products = initialProducts;
    // ===== [START] NEW FUNCTION TO HANDLE GOING HOME =====
    const handleGoHome = () => {
        setActiveView('home');
        setSelectedCategory(null); // Also reset the category filter
    };
    // ===== [END] NEW FUNCTION TO HANDLE GOING HOME =====
    // ===== [START] UPDATED FUNCTION =====
    const handleAddToCart = (productToAdd) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === productToAdd.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === productToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...productToAdd, quantity: 1 }];
        });

        // Show toast notification
        setToastMessage(`เพิ่ม "${productToAdd.thaiName}" ลงตะกร้าแล้ว`);
        // Hide toast after 3 seconds
        setTimeout(() => {
            setToastMessage('');
        }, 3000);
    };
    // ===== [END] UPDATED FUNCTION =====

    const handleUpdateCart = (productToUpdate, newQuantity) => { if (newQuantity <= 0) { setCart(prevCart => prevCart.filter(item => item.id !== productToUpdate.id)); } else { setCart(prevCart => prevCart.map(item => item.id === productToUpdate.id ? { ...item, quantity: newQuantity } : item)); } };
    const filteredProducts = useMemo(() => { if (!products) return []; if (!selectedCategory) return products; return products.filter(p => p.category === selectedCategory); }, [selectedCategory, products]);
    const handleSelectCategory = (categoryName) => { setSelectedCategory(categoryName); setActiveView('menu'); }

    // const renderView = () => {
    //     switch (activeView) {
    //         case 'cart': return <CartView cart={cart} onUpdateCart={handleUpdateCart} onBack={handleGoHome} />;
    //         case 'menu':
    //         case 'home':
    //         default: return (<div className="p-4 sm:p-6"><WelcomeBanner /><CategoryNav onSelectCategory={handleSelectCategory} /><div><div className="flex justify-between items-center mb-4"><h3 className="text-2xl font-bold text-gray-800">{selectedCategory ? `${selectedCategory} Drinks` : 'รายการยอดนิยม'}</h3>{selectedCategory && (<button onClick={() => setSelectedCategory(null)} className="text-sm font-semibold text-purple-600 hover:underline">แสดงทั้งหมด</button>)}</div><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">{filteredProducts.map(product => (<ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />))}</div></div></div>);
    //     }
    // };

    const renderView = () => {
        switch (activeView) {
            case 'cart': 
                return <CartView cart={cart} onUpdateCart={handleUpdateCart} onBack={handleGoHome} />;
            
            case 'menu':
            case 'home':
            default:
                const productsToShow = selectedCategory ? filteredProducts : (products ? products.slice(0, 3) : []);

                return (
                    <div className="p-4 sm:p-6">
                        <WelcomeBanner />
                        <CategoryNav onSelectCategory={handleSelectCategory} />
                        <div>
                            <div className="flex justify-between items-center mb-4">
                               <h3 className="text-2xl font-bold text-gray-800">{selectedCategory ? `${selectedCategory} Hire` : 'รายการยอดนิยม'}</h3>
                               {selectedCategory && (
                                   <button onClick={() => setSelectedCategory(null)} className="text-sm font-semibold text-blue-600 hover:underline">แสดงทั้งหมด</button>
                               )}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {productsToShow.map(product => (
                                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                                ))}
                            </div>
                        </div>
                    </div>
                );
        }
    };


    return (
        <div className="bg-gray-50 min-h-screen font-sans pb-20 md:pb-0">
            <Header onLogoClick={handleGoHome} />
            <main>
                {renderView()}
            </main>
            <BottomNav 
                activeView={activeView} 
                setActiveView={setActiveView} 
                onHomeClick={handleGoHome}
            />
            {/* ===== [START] ADDED TOAST COMPONENT TO LAYOUT ===== */}
            <Toast message={toastMessage} />
            {/* ===== [END] ADDED TOAST COMPONENT TO LAYOUT ===== */}
        </div>
    );
}
