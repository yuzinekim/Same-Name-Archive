# Same Name Archive 웹사이트

## 폴더 구조
```
index.html          페이지 틀 (손댈 필요 없음)
css/style.css       레이아웃·서체 (Figma 수치)
js/app.js           화면 그리기·챕터 전환
data/               ← 텍스트는 여기만 고치면 됩니다
  chapters.js       챕터 번호·국문·영문 제목
  people/K.js …     인물별 인터뷰 (K, A, O, J1, J2, C)
  workshop.js       워크숍 다이얼로그
  site.js           소개글, 워크숍 소개, 하단 표기, 설정
fonts/              Times New Roman, Noto Serif KR (사용 글자만 담은 웹폰트)
images/             피그마에서 뽑아 자른 사진
CHECKLIST.md        텍스트 확인 목록
```

## 텍스트 고치는 법
`data/people/K.js`를 메모장이나 VS Code로 열어서 고치면 됩니다.
```js
"03": [
  {
    q: "질문",
    a: [
      "첫 번째 문단",
      "두 번째 문단"
    ]
  },
]
```
- 질문을 추가하면 Q 번호가 자동으로 다시 매겨집니다.
- 문단마다 첫 줄 들여쓰기가 자동으로 들어갑니다.
- 따옴표(")와 쉼표 위치만 지켜 주세요.
- 새 글자를 넣어도 됩니다. 사이트에 넣은 폰트에 없는 한글 글자는 온라인 Noto Serif KR로 표시됩니다.

## 주소
- `#about` 소개, `#index` 목차, `#workshop` Process Archive, `#dialogue` Workshop Dialogue
- `#k-03`: 김유진 03 챕터 (k, a, o, j1, j2, c / 01–06)

## 무료 호스팅
폴더째 GitHub Pages, Netlify(드래그 앤 드롭), Vercel 등에 올리면 됩니다. 별도 빌드 과정은 없습니다.
`index.html`을 더블클릭해서 컴퓨터에서 바로 열어 볼 수도 있습니다.

## 폰트 라이선스
- Noto Serif KR: SIL Open Font License
- Times New Roman: Monotype 상용 폰트입니다. 받은 폰트 파일을 그대로 웹폰트로 변환했습니다. 웹 공개용 라이선스는 따로 확인하세요. 라이선스가 없으면 `css/style.css`의 `SNA Times` 블록 4줄을 지우세요. 그러면 방문자 컴퓨터의 Times New Roman이 대신 쓰입니다.
