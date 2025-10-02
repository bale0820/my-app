import logo from './logo.svg';
import './App.css';
import Map from "./components/Map.jsx";
import Map1 from "./components/Map.jsx";
import { useEffect } from 'react';
import KakaoLoginButton from './components/KakaoLoginButton.jsx';
import { KakaoLogoutButton } from './components/KakaoLogoutButton.jsx';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import KakaoCallback from './oauth/callback/kakao.jsx';
function App() {
  useEffect(() => {
    // 카카오 SDK 초기화 (한번만 실행)
    if (!window.Kakao.isInitialized()) {
      window.Kakao.init("217fcf3151ca4922f670954462e84226");
      console.log("Kakao SDK initialized:", window.Kakao.isInitialized());
    }
    console.log(window.Kakao.isInitialized()); 
  }, []);

  return (


    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Map1 />} />
        <Route path="/login" element={<KakaoLoginButton />} />
          <Route path="/logout" element={<KakaoLogoutButton/>} />
         <Route path="/oauth/callback/kakao" element={<KakaoCallback />} />
        <Route/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
