import React, { useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";
import env from "../../env.json"

interface Item {
  id: string;
  category: string;
  title: string;
  description: string;
  stone_count?: number;
  signedUrl?: string;
}

export default function UploadExtractor() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imageData, setImageData] = useState<Item | null>(null)

  const uploadImage = async(event:any)=>{
    console.log("eeee", event.target.files)
    setFile(event.target.files[0])
  }

  const handelFile = async()=>{
    if(!file){
      alert("Please select file")
      return 
    }

    const formData = new FormData()
    console.log("formData", formData)
    formData.append("image", file)
    try{
      setLoading(true)
      let options = {
        method: "POST",
        body: formData
      }

      let url = `${env.BACKEND_URL}/user/upload`

      let res = await fetch(url, options)
      console.log("res", res)
      if(!res.ok){
        alert("Something went wrong")
        return
      }
      let parseImageData =  await res.json()
      console.log("res", parseImageData)
      setImageData(parseImageData?.value)
      handleClearFile()

    }catch(error){
      alert("Upload fails")
    }finally{
      setLoading(false)
    }
  }

  const handleClearFile = () => {
    const input = document.getElementById("fileInput") as HTMLInputElement | null;
    if (input) {
      input.value = "";
    }
  };

  return (
    <div className="upload-container">
      <h1 className="title">Starla Gold Jewellery AI Extractor</h1>

      <div className="form-section">
        <input
        id="fileInput"
          type="file"
          onChange={uploadImage}
        />
        <div className="button-group">
          <button className="btn-gold" onClick={handelFile}>
            Upload & Extract
          </button>
          <button
            className="btn-red"
            onClick={handleClearFile}
          >
            Clear Image
          </button>
        </div>
      </div>

      <div className="result-section">
        {loading && <ClipLoader color="#FFD700" loading={loading} size={50} />}
        {imageData && !loading && (
          <div className="result-card">
            <p><strong>Category:</strong> {imageData.category}</p>
            <p><strong>Title:</strong> {imageData.title}</p>
            <p><strong>Description:</strong> {imageData.description}</p>
            <p><strong>Stone Count:</strong> {imageData.stone_count}</p>
            <p><strong>imgurl:</strong> <a href={imageData.signedUrl}>image link</a></p>
          </div>
        )}
      </div>
    </div>
  );
}
