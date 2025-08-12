import React, { useEffect, useState } from "react";
import env from "../../env.json"

interface Item {
  id: string;
  category: string;
  title: string;
  description: string;
  stone_count?: number;
  signedUrl?: string;
}

export default function ItemList() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    
   const  getImagesData =async ()=>{
    let options ={
        method: "get"
    }
    let url = `${env.BACKEND_URL}/user/images`
    console.log("urlll", url)
    const result = await fetch(url, options)
    const imageData =await  result.json()
    console.log(imageData)
    setItems(imageData?.value)
    }

    
    getImagesData()
  }, []);

  return (
    <div className="list-container">
      <h1 className="title">Jewellery Items</h1>
      {items.length === 0 ? (
        <div className="empty-state">
          <p>No items found. Please upload some jewellery items first.</p>
        </div>
      ) : (
        <div className="list-grid">
          {items.map((item) => (
            <div className="list-card" key={item.id}>
              <p><strong>Title:</strong> {item.title}</p>
              <p><strong>Category:</strong> {item.category}</p>
              <p><strong>Description:</strong> {item.description}</p>
              <p><strong>Stone Count:</strong> {item?.stone_count}</p>
              <img src={item?.signedUrl} alt={item.title + " image"} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
