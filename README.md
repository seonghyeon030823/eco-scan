# ECO SCAN

Teachable Machine을 활용한 AI 쓰레기 이미지 분류 및 분리배출 안내 웹앱입니다.

## 프로젝트 소개

쓰레기 사진을 업로드하면 AI가 종류를 분류하고, 해당 종류에 맞는 분리배출 방법을 안내합니다. 올바른 분리배출을 돕고 머신러닝 기술을 실생활에 적용하는 것을 목적으로 합니다.

## 주요 기능

- 이미지 업로드 및 미리보기
- AI 기반 쓰레기 이미지 분류 및 예측 확률 표시
- 분류 결과에 따른 분리배출 방법 안내
- 예측 확률이 낮을 경우 재촬영 안내
- 다시 분석하기 및 초기화
- 모바일 반응형 화면

## 학습 클래스

| 레이블 | 분류 대상 |
| --- | --- |
| Plastic | 플라스틱 |
| Paper | 종이 |
| Metal | 캔·고철 |
| Glass | 유리 |
| Cardboard | 골판지 |
| Trash | 일반쓰레기 |

## 개발 환경

HTML, CSS, JavaScript, Teachable Machine, TensorFlow.js, Visual Studio Code, GitHub Pages

## 실행 방법

1. 제출된 ZIP 파일을 다운로드하고 압축을 해제합니다.
2. 압축을 해제한 폴더의 `index.html` 파일을 Chrome으로 엽니다.
3. AI 모델이 로딩되면 쓰레기 이미지를 업로드합니다.
4. 분류 결과와 예측 확률, 분리배출 방법을 확인합니다.

별도의 프로그램 설치는 필요하지 않습니다. 외부 AI 모델 및 라이브러리를 불러오기 위해 인터넷 연결이 필요합니다. 브라우저 보안 정책으로 로컬 실행이 제한되는 경우 아래 GitHub Pages 주소로 접속합니다.

## 웹앱 실행 주소

- GitHub 저장소: https://github.com/seonghyeon030823/eco-scan
- GitHub Pages: https://seonghyeon030823.github.io/eco-scan/

## 파일 구성

```text
eco-scan/
├── index.html  # 화면 구조
├── style.css   # 화면 디자인
├── script.js   # AI 모델 연동 및 기능 구현
└── README.md   # 프로젝트 설명
```

## 생성형 AI 활용 내용

ChatGPT를 활용하여 서비스 아이디어를 구체화하고 HTML, CSS, JavaScript 코드 초안을 작성했습니다. 이미지 업로드, AI 모델 연동, 예측 결과 처리 및 분리배출 안내 기능 구현에 생성형 AI를 활용했습니다. 이미지 분류 모델은 Teachable Machine에서 학습했습니다.

## 학습 데이터 출처

- https://www.kaggle.com/datasets/sumn2u/garbage-classification-v2

## 유의사항

AI 예측 결과는 참고용입니다. 예측 확률 75% 미만에서는 재촬영을 안내하며, 높은 예측 확률도 정확한 분류를 보장하지 않습니다. 실제 분리배출 방법은 재질, 오염 상태 및 지역별 지침에 따라 달라질 수 있습니다.
