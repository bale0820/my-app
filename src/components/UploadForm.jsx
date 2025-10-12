import React, { useState } from "react";

export default function UploadForm() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [file, setFile] = useState(null);
  const [category, setCategory] = useState("");
const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("file", file);
     formData.append("category", category);
    formData.append("description", description);

    const response = await fetch("http://localhost:8080/api/products/upload", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();
    alert("✅ 업로드 완료: " + result.imageUrl);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", width: "300px" }}>
      <input type="text" placeholder="상품명" value={name} onChange={(e) => setName(e.target.value)} />
      <input type="number" placeholder="가격" value={price} onChange={(e) => setPrice(e.target.value)} />
      {/* ✅ 카테고리 입력 */}
  <input
    type="text"
    placeholder="카테고리"
    value={category}
    onChange={(e) => setCategory(e.target.value)}
  />

  {/* ✅ 설명 입력 */}
  <textarea
    placeholder="상품 설명을 입력하세요"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    rows="3"
  />
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button type="submit">업로드</button>
    </form>
  );
}
