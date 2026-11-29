import { APP_STORE_URL, GOOGLE_PLAY_URL } from "../constants";

export default function AppDownload() {
  return (
    <section className="wrap" id="app">
      <div className="closer">
        <div className="mesh mesh-closer" />
        <h2>모바일 앱으로도 만나보세요</h2>
        <p>앱에서 문장을 입력하면 3D 아바타가 수어로 보여줘요. 재생 속도도 조절할 수 있어요.</p>
        <div className="store-row">
          <a
            className="btn-primary store-btn"
            href={GOOGLE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img className="btn-icon" src="/badges/google-play.svg" alt="" />
            Google Play
          </a>
          <a
            className="btn-primary store-btn"
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img className="btn-icon" src="/badges/app-store.svg" alt="" />
            App Store
          </a>
        </div>
      </div>
    </section>
  );
}
