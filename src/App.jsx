import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addNewDoor, removeDoor } from './store/slice/DoorSlice';
import { PlusCircle, DoorOpen, Image as ImageIcon, Tag, Trash2, FileText } from 'lucide-react';

const App = () => {
  const { items } = useSelector((state) => state.door);
  const dispatch = useDispatch();
  
  const [door, setDoor] = useState({
    name: "",
    price: "",
    image: "",
    description: "" // Новое поле
  });

  const onChange = ({ target }) => {
    setDoor({
      ...door,
      [target.name]: target.value
    });
  };

  const handleAddDoor = () => {
    if (!door.name || !door.price) return alert("Заполните название и цену!");
    
    dispatch(addNewDoor({ 
      ...door, 
      id: Date.now(), // Генерируем ID для корректного удаления
      price: Number(door.price) 
    }));
    
    setDoor({ name: "", price: "", image: "", description: "" });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      {/* Sidebar с формой */}
      <aside className="w-80 bg-white border-r border-gray-200 p-6 shadow-sm sticky top-0 h-screen overflow-y-auto">
        <div className="flex items-center gap-2 text-blue-600 font-bold text-xl mb-8">
          <DoorOpen size={28} />
          <span>Doors Admin</span>
        </div>

        <div className="space-y-4">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Новая позиция</h2>
          
          <div className="relative">
            <Tag className="absolute left-3 top-3 text-gray-400" size={18} />
            <input 
              onChange={onChange} value={door.name} name='name'
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition bg-gray-50"
              type="text" placeholder="Название" 
            />
          </div>

          <div className="relative">
            <span className="absolute left-3 top-2 text-gray-400 font-bold">S</span>
            <input 
              onChange={onChange} value={door.price} name='price'
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition bg-gray-50"
              type="number" placeholder="Цена" 
            />
          </div>

          <div className="relative">
            <FileText className="absolute left-3 top-3 text-gray-400" size={18} />
            <textarea 
              onChange={onChange} value={door.description} name='description'
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition bg-gray-50 min-h-[100px]"
              placeholder="Описание двери..." 
            />
          </div>

          <div className="relative">
            <ImageIcon className="absolute left-3 top-3 text-gray-400" size={18} />
            <input 
              onChange={onChange} value={door.image} name='image'
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition bg-gray-50"
              type="url" placeholder="URL фото" 
            />
          </div>

          <button 
            onClick={handleAddDoor}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition shadow-lg shadow-blue-200 active:scale-95"
          >
            <PlusCircle size={20} />
            Добавить товар
          </button>
        </div>
      </aside>

      {/* Main Grid */}
      <main className="flex-grow p-10 bg-[#F8FAFC]">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Каталог дверей</h1>
            <p className="text-slate-500 mt-2 font-medium">Активных моделей: {items.length}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {items.map(el => (
            <div key={el.id} className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col group transition-all hover:shadow-xl hover:-translate-y-1">
              <div className="h-64 overflow-hidden relative bg-slate-200">
                <img 
                  src={el.image || 'https://via.placeholder.com/400x500'} 
                  alt={el.name} 
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                />
                <button 
                  onClick={() => dispatch(removeDoor(el.id))}
                  className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all shadow-sm"
                  title="Удалить товар"
                >
                  <Trash2 size={20} />
                </button>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-bold text-xl text-slate-800 mb-2 leading-tight">{el.name}</h3>
                <p className="text-slate-500 text-sm line-clamp-3 mb-4 flex-grow italic">
                  {el.description || "Описание отсутствует"}
                </p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                  <span className="text-2xl font-black text-blue-600">{el.price.toLocaleString()} <small className="text-sm font-normal text-slate-400 font-sans">сом</small></span>
                  <div className="px-3 py-1 bg-green-50 text-green-600 text-xs font-bold rounded-full uppercase">В наличии</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default App;