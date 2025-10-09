// PaymentButton.jsx
import React from "react";

function PaymentButton() {
  const handlePay = async () => {
    const res = await fetch("http://localhost:8080/api/pay", { method: "POST" });
    const data = await res.json();
    window.location.href = data.next_redirect_pc_url; // 카카오 결제창으로 이동
  };

  return (
    <button
      onClick={handlePay}
      style={{
        backgroundColor: "#fee500",
        border: "none",
        padding: "10px 20px",
        borderRadius: "8px",
        fontWeight: "bold",
        cursor: "pointer",
      }}
    >
      💳 카카오페이 결제
    </button>
  );
}

export default PaymentButton;
