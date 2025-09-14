# Ryokou - AI Travel Planner

This is a web application for Ryokou, a bespoke travel agency. It features an AI-powered recommendation tool to help users discover personalized travel packages. The entire application is built with Next.js, Firebase, and Google's Genkit.

---

## Features

- **AI-Powered Recommendations**: A custom AI assistant that suggests travel packages based on user preferences like destination, budget, and travel style.
- **Multi-Language Support**: The interface is available in English, Japanese, Mongolian, and Chinese.
- **Browse Packages**: Users can explore a curated list of travel packages with detailed itineraries.
- **User Authentication**: Secure sign-in with Google via Firebase Authentication.
- **Trip Planner**: Authenticated users can add flights, hotels, and packages to a personal "My Trip" page.
- **Contact Form**: A functional contact form that saves messages directly to a Firestore database.
- **Responsive Design**: A modern and fully responsive UI built with Tailwind CSS and ShadCN UI.

---

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **AI/Generative**: [Genkit (Google)](https://firebase.google.com/docs/genkit)
- **Backend & Auth**: [Firebase](https://firebase.google.com/) (Authentication, Firestore)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- An active [Firebase Project](https://console.firebase.google.com/) with:
    - **Authentication** enabled, with **Google** as a sign-in provider.
    - **Firestore** database created.
- A Google AI API Key for Genkit.

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd <your-repository-name>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Environment Variables

Create a file named `.env.local` in the root of your project and add your Firebase and Genkit configuration.

```plaintext
# Firebase Configuration
# Get these from your Firebase project settings
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-storage-bucket
NEXT_PUBLIC_FIREBASE_API_KEY=your-web-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-auth-domain
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id

# Genkit (Google AI) API Key
# Get this from Google AI Studio
GEMINI_API_KEY=your-google-ai-api-key
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

---

## Deployment

This application is ready to be deployed on platforms like Vercel.

When deploying, ensure you add the same environment variables from your `.env.local` file to your hosting provider's project settings. Do not commit the `.env.local` file to your public repository.

---
---
---

# (日本語) Ryokou - AI旅行プランナー

これは、オーダーメイドの旅行代理店Ryokouのウェブアプリケーションです。ユーザーがパーソナライズされた旅行パッケージを発見するのを助けるAI搭載の推薦ツールを備えています。アプリケーション全体はNext.js、Firebase、およびGoogleのGenkitで構築されています。

---

## 特徴

- **AIによる推薦**: 目的地、予算、旅行スタイルなどのユーザーの好みに基づいて旅行パッケージを提案するカスタムAIアシスタント。
- **多言語対応**: インターフェースは英語、日本語、モンゴル語、中国語で利用可能です。
- **パッケージ閲覧**: ユーザーは詳細な旅程付きの厳選された旅行パッケージのリストを探索できます。
- **ユーザー認証**: Firebase Authenticationを介したGoogleでの安全なサインイン。
- **旅行プランナー**: 認証されたユーザーは、フライト、ホテル、パッケージを個人の「マイトリップ」ページに追加できます。
- **お問い合わせフォーム**: Firestoreデータベースに直接メッセージを保存する機能的なお問い合わせフォーム。
- **レスポンシブデザイン**: Tailwind CSSとShadCN UIで構築されたモダンで完全レスポンシブなUI。

---

## 技術スタック

- **フレームワーク**: [Next.js](https://nextjs.org/) (App Router)
- **スタイリング**: [Tailwind CSS](https://tailwindcss.com/)
- **UIコンポーネント**: [ShadCN UI](https://ui.shadcn.com/)
- **AI/生成**: [Genkit (Google)](https://firebase.google.com/docs/genkit)
- **バックエンド & 認証**: [Firebase](https://firebase.google.com/) (Authentication, Firestore)
- **言語**: [TypeScript](https://www.typescriptlang.org/)

---

## 使用方法

### 前提条件

- [Node.js](https://nodejs.org/) (v18以降)
- アクティブな[Firebaseプロジェクト](https://console.firebase.google.com/)で以下を設定済み:
    - **Authentication**が有効で、**Google**がサインインプロバイダーとして設定されていること。
    - **Firestore**データベースが作成されていること。
- Genkit用のGoogle AI APIキー。

### 1. リポジトリをクローンする

```bash
git clone <your-repository-url>
cd <your-repository-name>
```

### 2. 依存関係をインストールする

```bash
npm install
```

### 3. 環境変数を設定する

プロジェクトのルートに`.env.local`という名前のファイルを作成し、FirebaseとGenkitの設定を追加します。

```plaintext
# Firebase Configuration
# Firebaseプロジェクト設定から取得
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-storage-bucket
NEXT_PUBLIC_FIREBASE_API_KEY=your-web-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-auth-domain
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id

# Genkit (Google AI) API Key
# Google AI Studioから取得
GEMINI_API_KEY=your-google-ai-api-key
```

### 4. 開発サーバーを実行する

```bash
npm run dev
```

ブラウザで[http://localhost:9002](http://localhost:9002)を開いて結果を確認してください。

---

## デプロイ

このアプリケーションはVercelなどのプラットフォームにデプロイする準備ができています。

デプロイする際は、`.env.local`ファイルと同じ環境変数をホスティングプロバイダーのプロジェクト設定に追加してください。`.env.local`ファイルを公開リポジトリにコミットしないでください。

---
---
---

# (Монгол) Ryokou - AI Аялал Төлөвлөгч

Энэ бол захиалгат аялал жуулчлалын агентлаг болох Ryokou-д зориулсан вэб програм юм. Энэ нь хэрэглэгчдэд хувийн аяллын багцыг олоход туслах хиймэл оюунд суурилсан зөвлөмжийн хэрэгсэлтэй. Програмыг бүхэлд нь Next.js, Firebase болон Google-ийн Genkit ашиглан бүтээсэн.

---

## Онцлог шинж чанарууд

- **Хиймэл оюунд суурилсан зөвлөмж**: Хэрэглэгчийн очих газар, төсөв, аяллын хэв маяг зэрэг сонголтод үндэслэн аяллын багц санал болгодог тусгай AI туслах.
- **Олон хэлний дэмжлэг**: Интерфэйсийг Англи, Япон, Монгол, Хятад хэлээр ашиглах боломжтой.
- **Багц харах**: Хэрэглэгчид дэлгэрэнгүй хөтөлбөртэй, сонгогдсон аяллын багцын жагсаалтыг үзэх боломжтой.
- **Хэрэглэгчийн нэвтрэлт**: Firebase Authentication-ээр дамжуулан Google-ээр аюулгүй нэвтрэх.
- **Аялал төлөвлөгч**: Нэвтэрсэн хэрэглэгчид нислэг, зочид буудал, багцыг хувийн "Миний аялал" хуудсандаа нэмэх боломжтой.
- **Холбоо барих маягт**: Мессежийг Firestore мэдээллийн санд шууд хадгалдаг, ажиллагаатай холбоо барих маягт.
- **Респонсив дизайн**: Tailwind CSS болон ShadCN UI-г ашиглан бүтээсэн орчин үеийн, бүрэн респонсив UI.

---

## Технологийн стак

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **AI/Generative**: [Genkit (Google)](https://firebase.google.com/docs/genkit)
- **Backend & Auth**: [Firebase](https://firebase.google.com/) (Authentication, Firestore)
- **Хэл**: [TypeScript](https://www.typescriptlang.org/)

---

## Эхлүүлэх

### Урьдчилсан шаардлага

- [Node.js](https://nodejs.org/) (v18 ба түүнээс дээш)
- Идэвхтэй [Firebase Төсөл](https://console.firebase.google.com/) бөгөөд дараахыг идэвхжүүлсэн байх:
    - **Authentication** идэвхжүүлж, **Google**-г нэвтрэх үйлчилгээ үзүүлэгчээр тохируулсан байх.
    - **Firestore** мэдээллийн сан үүсгэсэн байх.
- Genkit-д зориулсан Google AI API түлхүүр.

### 1. Репозиторыг хуулбарлах

```bash
git clone <your-repository-url>
cd <your-repository-name>
```

### 2. Шаардлагатай сангуудыг суулгах

```bash
npm install
```

### 3. Орчны хувьсагчдыг тохируулах

Төслийн үндсэн хавтсанд `.env.local` нэртэй файл үүсгэж, Firebase болон Genkit-ийн тохиргоогоо нэмнэ үү.

```plaintext
# Firebase Configuration
# Эдгээрийг Firebase төслийн тохиргооноосоо авна уу
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-storage-bucket
NEXT_PUBLIC_FIREBASE_API_KEY=your-web-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-auth-domain
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id

# Genkit (Google AI) API Key
# Үүнийг Google AI Studio-оос авна уу
GEMINI_API_KEY=your-google-ai-api-key
```

### 4. Хөгжүүлэлтийн серверийг ажиллуулах

```bash
npm run dev
```

Үр дүнг харахын тулд хөтөч дээрээ [http://localhost:9002](http://localhost:9002)-г нээнэ үү.

---

## Байршуулалт (Deployment)

Энэхүү програм нь Vercel зэрэг платформ дээр байршуулахад бэлэн болсон.

Байршуулахдаа `.env.local` файлд буй орчны хувьсагчдыг хостинг үйлчилгээ үзүүлэгчийнхээ төслийн тохиргоонд нэмж өгөхөө мартуузай. `.env.local` файлыг олон нийтийн репозиторид commit хийж болохгүй.
