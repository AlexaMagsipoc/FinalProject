import React, { useEffect, useState } from 'react'; 
import '../css_style/Venue.css'; 
 
interface Room { 
  name: string; 
  capacity: number; 
  price: number; 
  image: string; 
} 
 
interface ItemDetail { 
  name: string; 
  unitCost: number; 
  quantity: number; 
  totalCost: number; 
} 
 
interface ProductSelectionProps { 
  onSelectionChange: (items: ItemDetail[]) => void; 
} 
 
const rooms: Room[] = [ 
  { 
    name: 'Conference Room', 
    capacity: 15, 
    price: 1500, 
    image: 
'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2tEkhxH-06ftyKb6dBDY3z0j15GJ_TF5shA&s', 
  }, 
  { 
    name: 'Auditorium Hall', 
    capacity: 200, 
    price: 5500, 
    image: 
'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHHmZggBvjeoirh3apFTRyiDPA33AsOcE4Pg&s', 
  }, 
  { 
    name: 'Presentation Room', 
    capacity: 50, 
    price: 3500, 
    image: 
'https://tascam.jp/images/products/_tmp/applications/vs-r264_vs-r265/paddle_room_259138829.jpg', 
  }, 
  { 
    name: 'Large Meeting Room', 
    capacity: 10, 
    price: 1000, 
    image: 
'https://www.wework.com/ideas/wp-content/uploads/sites/4/2021/08/20201008-199WaterSt-2_v1-scaled.jpg?fit=2048%2C1152', 
  }, 
  { 
    name: 'Small Meeting Room', 
    capacity: 5, 
    price: 800, 
    image: 
'https://www.uctoday.com/wp-content/uploads/2024/02/How-to-Adapt-Your-Small-Meeting-Room-for-Hybrid-Work.jpeg', 
  }, 
]; 
 
const ProductSelection: React.FC<ProductSelectionProps> = ({ onSelectionChange }) => { 
  const [quantities, setQuantities] = useState<number[]>(new Array(rooms.length).fill(0)); 
 
  const handleIncrement = (index: number) => { 
    const newQuantities = [...quantities]; 
    newQuantities[index]++; 
    setQuantities(newQuantities); 
  }; 
 
  const handleDecrement = (index: number) => { 
    const newQuantities = [...quantities]; 
    if (newQuantities[index] > 0) newQuantities[index]--; 
    setQuantities(newQuantities); 
  }; 
 
  const totalCost = quantities.reduce((total, qty, i) => total + qty * rooms[i].price, 0); 
 
  useEffect(() => { 
    const selectedItems: ItemDetail[] = rooms 
      .map((room, i) => ({ 
        name: room.name, 
        unitCost: room.price, 
        quantity: quantities[i], 
        totalCost: quantities[i] * room.price, 
      })) 
      .filter(item => item.quantity > 0); 
 
    onSelectionChange(selectedItems); 
  }, [quantities, onSelectionChange]); 
 
  return ( 
    <div className="product-selection-container"> 
      <section className="venue-section" id="venue"> 
        <h2>Venue Room Selection</h2> 
        <div className="room-grid"> 
          {rooms.map((room, index) => ( 
            <div key={index} className="room-card"> 
              <img src={room.image} alt={room.name} /> 
              <h3>{room.name} (Capacity: {room.capacity})</h3> 
              <p>${room.price}</p> 
              <div className="quantity-controls"> 
                <button onClick={() => handleDecrement(index)}>-</button> 
                <span>{quantities[index]}</span> 
                <button onClick={() => handleIncrement(index)}>+</button> 
              </div> 
            </div> 
          ))} 
        </div> 
        <div className="total-cost">Total Cost: ${totalCost}</div> 
      </section> 
    </div> 
  ); 
}; 
 
export default ProductSelection;