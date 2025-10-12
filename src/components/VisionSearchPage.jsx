import React, { useState } from "react";
import axios from "axios";

export default function VisionSearchPage() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // 파일 선택 핸들러
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  // 이미지 업로드 요청
  const handleUpload = async () => {
    if (!selectedFile) {
      alert("이미지를 선택하세요!");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("file", selectedFile);

      const res = await axios.post("http://localhost:8080/api/vision/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("AI 분석 결과:", res.data);
      setProducts(res.data);
    } catch (error) {
      console.error("업로드 실패:", error);
      alert("이미지 분석 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🧠 AI 이미지 상품 검색</h1>

      {/* 이미지 업로드 */}
      <input type="file" accept="image/*" onChange={handleFileChange} style={styles.input} />
      <button onClick={handleUpload} disabled={loading} style={styles.button}>
        {loading ? "분석 중..." : "이미지 분석하기"}
      </button>

      {/* 결과 */}
      <div style={styles.resultBox}>
        {products.length > 0 && <h2 style={styles.resultTitle}>검색 결과:</h2>}
        <div style={styles.grid}>
          {products.map((product) => (
            <div key={product.id} style={styles.card}>
              <img
                src={product.imageUrl || "/no-image.png"}
                alt={product.name}
                style={styles.image}
              />
              <h3 style={styles.name}>{product.name}</h3>
              <p style={styles.category}>{product.category}</p>
              <p style={styles.price}>{product.price?.toLocaleString()}원</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 간단한 인라인 스타일
const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "flex-start",
    backgroundColor: "#f9fafb",
    padding: "40px",
  },
  title: {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "20px",
  },
  input: {
    marginBottom: "10px",
  },
  button: {
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    marginBottom: "30px",
  },
  resultBox: {
    width: "100%",
    maxWidth: "700px",
  },
  resultTitle: {
    fontSize: "22px",
    marginBottom: "10px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "16px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    padding: "16px",
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px",
  },
  name: {
    fontWeight: "600",
    marginTop: "10px",
  },
  category: {
    color: "#6b7280",
  },
  price: {
    color: "#2563eb",
    fontWeight: "bold",
    marginTop: "4px",
  },
};

