import axios from "axios";

export const getWeatherData = async () => {
//   const serviceKey = import.meta.env.VITE_KMA_API_KEY; // 환경변수에서 키 불러오기

  try {
    const response = await axios.get(
     "http://localhost:8080/api/weather/daily"
    );
    console.log("✅ API 응답:", response.data);
    return response.data;
  } catch (error) {
    console.error("❌ API 호출 실패:", error);
    return null;
  }
};
