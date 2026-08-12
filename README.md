# PyStruct

자료구조·알고리즘과 Python 코딩테스트를 함께 학습하는 정적 웹사이트입니다. 별도 빌드 없이 GitHub Pages에 배포할 수 있습니다.

## 구성

- `index.html`: 학습 대시보드
- `summary.html`: 복잡도, 선형 자료구조, 스택·큐, 해시, 트리·힙, 그래프, 정렬·탐색, DP 요약
- `quiz.html`: 랜덤 문제, 주제별 테스트, 오답노트
- `data/questions.json`: 직접 작성한 문제·정답·해설 데이터
- `css/style.css`, `js/`: 공통 디자인과 학습 기능

오답과 테스트 응시 기록은 브라우저의 `localStorage`에만 저장됩니다.

## 로컬에서 보기

`fetch`로 문제 JSON을 읽기 때문에 파일을 직접 열지 말고 간단한 로컬 서버를 사용하세요.

```bash
python -m http.server 8000
```

그다음 `http://localhost:8000`으로 접속합니다.

## GitHub Pages 배포

1. 이 폴더의 파일을 GitHub 저장소 기본 브랜치에 push합니다.
2. 저장소 **Settings → Pages**에서 배포 소스를 **Deploy from a branch**로 설정합니다.
3. 기본 브랜치와 `/ (root)`를 선택해 저장합니다.

## 콘텐츠 원칙

`resources/`의 교재는 개인 학습을 위한 참고 자료입니다. 사이트에는 원문 PDF나 긴 원문 인용을 노출하지 않고, 개념을 새로 요약한 노트와 직접 작성한 문제·해설만 제공합니다. PDF의 배포 권한을 보유하지 않았다면 `resources/` 폴더는 공개 저장소에 올리지 마세요.
