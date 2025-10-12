import { useEffect, useState } from "react";
import { getWeatherData } from "../api/getWeatherData";

function Weather() {
  const [weather, setWeather] = useState([]);

  useEffect(() => {
    (async () => {
      const data = await getWeatherData();
      if (data?.response?.body?.items?.item) {
        setWeather(data.response.body.items.item);
      }
    })();
  }, []);
  console.log("weather", weather);
  
  return (
    <div style={{ padding: "20px" }}>
      <h1>🌾 농업기상 일통계 데이터</h1>
      {weather.length > 0 ? (
        <table border="1" cellPadding="8" style={{ marginTop: "10px" }}>
          <thead>
            <tr>
              <th>날짜</th>
              <th>지역</th>
              <th>작물</th>
              <th>평균기온(℃)</th>
              <th>강수량(mm)</th>
              <th>일조시간(h)</th>
              <th>습도(%)</th>
            </tr>
          </thead>
          <tbody>
            {weather.map((item, idx) => (
              <tr key={idx}>
                <td>{item.tm}</td>
                <td>{item.areaName}</td>
                <td>{item.paCropName}</td>
                <td>{item.avgTa}</td>
                <td>{item.sumRn}</td>
                <td>{item.sumSs}</td>
                <td>{item.avgRhm}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>데이터를 불러오는 중...</p>
      )}
    </div>
  );
}

export default Weather;
