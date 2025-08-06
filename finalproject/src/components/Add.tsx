import React, { useEffect, useState } from 'react'; 
import '../css_style/Add.css'; 
 
interface AddOnItem { 
  id: number; 
  name: string; 
  price: number; 
  image: string; 
} 
 
interface ItemDetail { 
  name: string; 
  unitCost: number; 
  quantity: number; 
  totalCost: number; 
} 
 
interface AddOnsProps { 
  onSelectionChange: (items: ItemDetail[]) => void; 
} 

const addOns: AddOnItem[] = [ 
  { 
    id: 1, 
    name: 'Projectors', 
    price: 7000, 
    image: 'https://cdn.thewirecutter.com/wp-content/media/2022/05/4k-projector-2048px-5033.jpg', 
  }, 
  { 
    id: 2, 
    name: 'Speaker', 
    price: 9000, 
    image: 'https://ca.yamaha.com/en/files/Image-Index_DHR_900x900px_0ab09294e809d57559eadf7c13b0dff7.jpg?impolicy=resize&imwid=396&imhei=396', 
  }, 
  { 
    id: 3, 
    name: 'Microphones', 
    price: 550, 
    image: 'https://www.nagrit.com/image/2028-vocal-microphone-1-lightgrey-bg.jpg', 
  }, 
  { 
    id: 4, 
    name: 'Whiteboards', 
    price: 400, 
    image: 'https://cdn02.plentymarkets.com/mrt54q44tptl/item/images/15282/full/Whiteboard-90-x-60-cm-Anzeigebild-1.jpg', 
  }, 
  { 
    id: 6, 
    name: 'Signage', 
    price: 800, 
    image: 'https://readesigns.com/wp-content/uploads/2022/07/wayfinding-signage-new-development.jpeg', 
  }, 
]; 
 
const AddOns: React.FC<AddOnsProps> = ({ onSelectionChange }) => { 
  const [quantities, setQuantities] = useState<number[]>(Array(addOns.length).fill(0)); 
 
  const increment = (index: number) => { 
    const newQuantities = [...quantities]; 
    newQuantities[index]++; 
    setQuantities(newQuantities); 
  }; 
 
  const decrement = (index: number) => { 
    const newQuantities = [...quantities]; 
    if (newQuantities[index] > 0) newQuantities[index]--; 
    setQuantities(newQuantities); 
  }; 
 
  const totalCost = quantities.reduce((total, qty, i) => total + qty * addOns[i].price, 0); 
 
  useEffect(() => { 
    const selectedItems: ItemDetail[] = addOns 
      .map((item, i) => ({ 
        name: item.name, 
        unitCost: item.price, 
        quantity: quantities[i], 
        totalCost: quantities[i] * item.price, 
      })) 
      .filter(item => item.quantity > 0); 
 
    onSelectionChange(selectedItems); 
  }, [quantities, onSelectionChange]); 
 
  return ( 
    <div className="addons-container"> 
      <h2 className="section-title">Add-ons Selection</h2> 
      <div className="addons-grid"> 
        {addOns.map((item, index) => ( 
          <div key={item.id} className="addon-card"> 
            <img 
              src={item.image} 
              alt={item.name} 
              className="addon-image" 
              onError={(e) => { 
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150'; 
              }} 
            /> 
            <h3>{item.name}</h3> 
            <p>${item.price}</p> 
            <div className="quantity-controls"> 
              <button onClick={() => decrement(index)}>-</button> 
              <span>{quantities[index]}</span> 
              <button onClick={() => increment(index)}>+</button> 
            </div> 
          </div> 
        ))} 
      </div> 
      <div className="total-cost">Total Cos t: ${totalCost}</div> 
    </div> 
  ); 
}; 
 
export default AddOns;