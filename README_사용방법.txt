# HADES STOCK PRO V4 OPERATIONS READY

## 목적
HADES STOCK PRO V4는 한국주식 추천 서비스를 모바일에서 운영할 수 있도록 만든 실전 운영판입니다.

## 핵심 기능
- FREE / PRO / VIP 등급별 추천종목 공개
- 2026년 5월 황금주 TOP10 데모 데이터
- 관리자 추천종목 JSON 입력 화면
- 모바일 PWA 설치 구조
- Vercel 배포 준비
- 수익화 문구와 면책 고지 포함

## 실행 방법
1. 압축 해제
2. 터미널에서 폴더 이동
3. npm install
4. npm run dev
5. 브라우저에서 http://localhost:5173 접속

## 배포 방법
1. GitHub 새 저장소 생성
2. 압축 푼 파일 전체 업로드
3. Vercel에서 Import Project
4. Framework: Vite
5. Build Command: npm run build
6. Output Directory: dist
7. Deploy 클릭

## 다음 V5 권장 작업
- 실제 주식 데이터 API 연결
- 로그인/회원 DB 연결
- 결제 시스템 연결
- 관리자 입력 데이터를 서버 DB에 저장
- 카카오톡/텔레그램 알림 연결
