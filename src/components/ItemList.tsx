import React, { useEffect, useState } from "react";

export default function ItemList() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    
   const  getImagesData =async ()=>{
    let options ={
        method: "get"
    }
    let url ="http://localhost:3003/user/images"

    const result = await fetch(url, options)
    const imageData =await  result.json()
    setItems(imageData?.value)
    }

    
    getImagesData()
  }, []);

  return (
    <div className="list-container">
      <h1 className="title">Jewellery Items</h1>
      <div className="list-grid">
        {items.map((item) => (
          <div className="list-card" key={item.id}>
            <p><strong>Category:</strong> {item.category}</p>
            <p><strong>Title:</strong> {item.title}</p>
            <p><strong>Description:</strong> {item.description}</p>
            <p><strong>Stone Count:</strong> {item?.stone_count}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
