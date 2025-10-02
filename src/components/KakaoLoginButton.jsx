function KakaoLoginButton() {
    const loginWithKakao = () => {
        window.Kakao.Auth.authorize({
            redirectUri: 'http://localhost:3000/oauth/callback/kakao',
            scope: 'profile_nickname'
        });
    };

    return (
        <>
            <h1>카카오 로그인 테스트</h1>
        <button
            onClick={loginWithKakao}
            style={{ backgroundColor: "#FEE500", border: "none", padding: "10px" }}
        >
            카카오로 로그인
        </button>
        </>
    );
}

export default KakaoLoginButton;
