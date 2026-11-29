<div align="center">
  <img alt="Signmate 배너" src="docs/banner.png" width="1000" />

  <h3><b>Signmate를 소개하고 가입과 구독을 맡는 공식 웹사이트</b></h3>

  <img alt="version" src="https://img.shields.io/badge/version-0.0.1-lightgrey?style=flat-square" />
  <img alt="React" src="https://img.shields.io/badge/React-18.3.1-61DAFB?style=flat-square&logo=react&logoColor=black" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.5.3-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-5.4.0-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img alt="React Router" src="https://img.shields.io/badge/React_Router-7.18.4-CA4245?style=flat-square&logo=reactrouter&logoColor=white" />
  <img alt="Vercel" src="https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" />
</div>

<br />

---

## 🧭 프로젝트 개요

Signmate는 웹에 있는 한국어 텍스트를 3D 아바타가 한국수어로 보여주는 서비스입니다.
청각장애인이 글로 된 정보를 수어로도 이해할 수 있도록 돕습니다.

이 레포(`WEBSITE`)는 서비스 소개와 가입, 구독을 담당하는 웹사이트입니다.
방문자는 서비스를 알아보고 크롬 웹스토어에서 확장 프로그램을, Google Play와 App Store에서 모바일 앱을 설치할 수 있습니다.
계정을 만들고 요금제를 구독하며 결제 내역을 확인하는 일도 이 사이트에서 처리합니다.
<br />

<div align="center">
  <img alt="Signmate 랜딩 페이지 PC 화면" src="docs/landing.png" width="560" />
  &nbsp;&nbsp;
  <img alt="Signmate 모바일 화면" src="docs/mobile.png" width="200" />
  <br />
  <sub>PC와 모바일 화면</sub>
</div>

<br />

---

## ✨ 주요 기능

### 페이지

| 경로 | 설명 |
| --- | --- |
| **`/`** | 서비스 소개 랜딩 페이지입니다. 크롬 확장 프로그램과 모바일 앱의 소개와 설치 안내를 담고 있습니다. |
| **`/pricing`** | 요금제와 구독 시작 화면입니다. |
| **`/terms`** | 이용약관 페이지입니다. |
| **`/privacy`** | 개인정보 처리방침 페이지입니다. |
| **`/refund-policy`** | 환불 정책 페이지입니다. |
| **`/account-deletion`** | 계정 삭제 방법 안내 페이지입니다. |

### 계정과 구독

| 기능 | 설명 |
| --- | --- |
| **로그인** | 이메일, 구글, 카카오로 로그인합니다. |
| **회원가입** | 문자 인증을 거쳐 가입합니다. |
| **계정 관리** | 내 정보 확인과 비밀번호 변경을 합니다. |
| **이메일 찾기와 재설정** | 문자 인증으로 이메일과 비밀번호를 되찾습니다. |
| **구독과 카드 등록** | 카드 정보를 등록하고 구독을 시작합니다. |
| **결제 내역** | 지난 결제 기록을 목록으로 봅니다. |
| **결제 수단 변경** | 등록한 카드를 바꿉니다. |
| **해지와 철회** | 구독 해지를 예약하고 철회할 수 있습니다. |
| **탈퇴** | 모달에서 회원 탈퇴를 진행합니다. |

### 모바일 대응

| 기준 | 설명 |
| --- | --- |
| **880px 이하** | 소개 화면이 한 열로 정리되어 보기 편해집니다. |
| **680px 이하** | 푸터 메뉴가 세로로 정리됩니다. |
| **620px 이하** | 화면 여백이 줄고 상단 설치 버튼이 숨겨집니다. |
| **480px 이하** | 로그인 창이 화면 폭에 맞춰지고 입력창이 커집니다. |

<br />

---

## 🧰 기술 스택

| 구분 | 기술 |
| --- | --- |
| UI | ![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=flat-square&logo=react&logoColor=black) |
| 라우팅 | ![React Router](https://img.shields.io/badge/react--router--dom-7.18.4-CA4245?style=flat-square&logo=reactrouter&logoColor=white) |
| 언어 | ![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-3178C6?style=flat-square&logo=typescript&logoColor=white) |
| 번들러 | ![Vite](https://img.shields.io/badge/Vite-5.4.0-646CFF?style=flat-square&logo=vite&logoColor=white) |
| 배포 | ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white) |

<br />

---

## 🚀 시작하기

`package.json`에는 Node 버전이 지정되어 있지 않습니다.
Vite 5 기준으로 Node 18 이상을 권장합니다.

```bash
npm install
npm run dev       # 개발 서버 실행
npm run build     # tsc 타입 검사 후 vite build
npm run preview   # 빌드 결과를 로컬에서 미리보기
```

<br />

---

## 🗂️ 관련 레포지토리

| 레포 | 역할 |
| --- | --- |
| **SERVER** | 서비스의 백엔드입니다. |
| **AI_AGENT** | 수어 변환을 돕는 AI 에이전트입니다. |
| **AVATAR** | 3D 아바타와 수어 동작을 담당합니다. |
| **APP** | Signmate 모바일 앱입니다. |
| **FRONTEND** | 크롬 확장 프로그램입니다. |
| **WEBSITE** | 서비스 소개와 가입, 구독을 안내하는 웹사이트입니다. 이 레포입니다. |