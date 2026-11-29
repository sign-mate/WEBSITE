import { useReveal } from "../hooks/useReveal";

const STEPS = [
  {
    src: "/app/step1.png",
    alt: "문장을 입력하면 3D 아바타가 수어로 보여주는 앱 화면",
    title: "문장을 입력하면 수어로",
    body: "입력한 문장을 3D 아바타가 한국수어로 보여줘요. 재생 속도도 0.5배에서 2배까지 조절할 수 있어요.",
  },
  {
    src: "/app/step2.png",
    alt: "크롬 익스텐션과 같은 계정으로 로그인하는 앱 화면",
    title: "같은 계정으로 이어서",
    body: "크롬 익스텐션과 같은 계정으로 로그인해요. 로그인하지 않아도 무료 변환은 쓸 수 있어요.",
  },
  {
    src: "/app/step3.png",
    alt: "설정에서 남은 변환 횟수를 확인하는 앱 화면",
    title: "하루 30문장은 무료",
    body: "남은 변환 횟수를 설정에서 확인하고, Pro로 올리면 제한 없이 쓸 수 있어요.",
  },
] as const;

export default function AppIntro() {
  const head = useReveal<HTMLDivElement>();

  return (
    <section className="wrap" id="app-intro">
      <div className={`section-head ${head.className}`} ref={head.ref}>
        <span className="mono">APP</span>
        <h2>앱에서도 똑같이</h2>
        <p>크롬 익스텐션과 같은 계정으로 어디서든 이어서 쓸 수 있어요.</p>
      </div>

      <div className="features">
        {STEPS.map(({ src, alt, title, body }) => (
          <div className="feature glass-rim" key={src}>
            <div className="phone-frame">
              <img src={src} alt={alt} width={600} height={1097} loading="lazy" />
            </div>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
