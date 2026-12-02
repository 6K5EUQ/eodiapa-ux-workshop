# 어디아파 디자인 시스템

어디아파의 모든 화면이 따라야 하는 규칙이에요. 새로 만들거나 고칠 때 이 문서를 기준으로 판단하세요.

## 1. 색상 토큰

값은 `src/index.css`의 `:root`에 CSS 변수로 정의되어 있어요. 코드에서는 **Tailwind 클래스 이름으로만** 쓰고, hex 값을 직접 쓰지 않아요.

| 토큰 | 값 | Tailwind 예시 | 용도 |
|---|---|---|---|
| `--primary` | `#0f766e` | `bg-primary` `text-primary` | 브랜드 색. 주요 버튼, 선택 상태, 링크 |
| `--primary-foreground` | `#ffffff` | `text-primary-foreground` | primary 배경 위 글자 |
| `--secondary` | `#f0fdfa` | `bg-secondary` | 옅은 브랜드 배경. 보조 버튼, 강조 영역 |
| `--secondary-foreground` | `#134e4a` | `text-secondary-foreground` | secondary 배경 위 글자 |
| `--accent` | `#ccfbf1` | `bg-accent` | hover, 선택된 항목 배경 |
| `--foreground` | `#0f172a` | `text-foreground` | 본문 글자 |
| `--muted` | `#f4f4f5` | `bg-muted` | 비활성 배경, 칩 |
| `--muted-foreground` | `#52525b` | `text-muted-foreground` | 보조 글자, 설명, 힌트 (흰 배경 대비 7.7:1) |
| `--destructive` | `#b91c1c` | `text-destructive` | 오류, 삭제, 응급 |
| `--success` | `#15803d` | `text-success` | 완료, 가능 |
| `--warning` | `#b45309` | `text-warning` | 주의 |
| `--border` | `#e4e4e7` | `border-border` | 구분선, 카드 테두리 |
| `--input` | `#d4d4d8` | `border-input` | 입력창 테두리 |
| `--ring` | `#0f766e` | `ring-ring` | 키보드 포커스 표시 |

**규칙**
- 글자는 배경과 **4.5:1 이상** 대비가 나야 해요. 보조 글자도 `text-muted-foreground`보다 옅게 쓰지 않아요.
- 색만으로 의미를 전달하지 않아요. 상태에는 글자나 아이콘을 같이 붙여요.
- 새 색이 필요하면 토큰부터 추가하고, 이 표를 업데이트해요.

## 2. 글자 크기

Tailwind 기본 스케일만 써요. `text-[13px]` 같은 임의 값은 쓰지 않아요.

| 클래스 | 크기 | 용도 |
|---|---|---|
| `text-2xl font-bold` | 24px | 화면 제목 (`<h1>`) |
| `text-lg font-semibold` | 18px | 섹션 제목 (`<h2>`) |
| `text-base` | 16px | 본문, 입력창 |
| `text-sm` | 14px | 보조 설명, 라벨 |
| `text-xs` | 12px | 최소 크기. 이보다 작게 쓰지 않아요 |

화면마다 `<h1>`은 하나만 있어야 해요.

## 3. 간격

**4px 단위**로만 써요. Tailwind 기본 스케일이 4px 단위예요.

| 클래스 | 값 | 주로 쓰는 곳 |
|---|---|---|
| `1` | 4px | 아이콘과 글자 사이 |
| `2` | 8px | 칩 사이, 작은 묶음 |
| `3` | 12px | 카드 목록 사이 |
| `4` | 16px | 카드 안쪽 여백 |
| `5` | 20px | 화면 좌우 여백 |
| `6` | 24px | 섹션 사이 |
| `8` | 32px | 큰 블록 사이 |

## 4. 모서리 반경

| 클래스 | 값 | 용도 |
|---|---|---|
| `rounded-lg` | 12px | 버튼, 입력창, 카드 (기본값) |
| `rounded-xl` | 약 17px | 큰 카드, 다이얼로그 |
| `rounded-full` | — | 칩, 아바타, 배지 |

## 5. 레이아웃과 터치

- 모바일 우선. 화면은 가운데 정렬된 한 줄 레이아웃(`max-w-md`)이고, **390px 너비에서 가로 스크롤이 생기면 안 돼요.** 고정 너비(`w-[440px]` 등) 대신 `w-full`, `grid-cols-*`를 써요.
- 누를 수 있는 요소는 **최소 44×44px**. 버튼은 `h-11` 이상을 써요.
- 누를 수 있는 건 `<button>`(또는 `<a>`)으로 만들어요. `<div onClick>`은 키보드와 스크린리더에서 동작하지 않아요.
- 키보드 포커스 표시를 지우지 않아요.

## 6. 버튼

- **한 화면에 주요(primary) 버튼은 하나.** 사용자가 다음에 해야 할 일 하나만 강조해요.
- 되돌릴 수 없는 동작(취소, 삭제)은 primary로 만들지 않고, 확인을 받거나 되돌리기를 제공해요.
- 같은 동작에는 화면이 달라도 같은 이름을 써요.

| variant | 언제 |
|---|---|
| `default` | 화면의 주요 동작 하나 |
| `outline` / `secondary` | 보조 동작 |
| `ghost` | 덜 중요한 동작, 아이콘 버튼 |
| `destructive` | 삭제, 예약 취소 |
| `link` | 글자 링크처럼 보이는 동작 |

아이콘만 있는 버튼에는 `aria-label`을 꼭 넣어요.

## 7. 사용할 수 있는 컴포넌트

`src/components/ui/`에 들어 있어요. 새로 만들기 전에 여기서 먼저 찾아보세요. 문서는 [ui.shadcn.com](https://ui.shadcn.com/docs/components)에 있어요.

| 컴포넌트 | 언제 쓰나요 |
|---|---|
| `Button` | 모든 누르는 동작 |
| `Card` | 의료진, 예약 내역처럼 묶음 정보 |
| `Input` | 한 줄 입력 |
| `Textarea` | 여러 줄 입력 |
| `Label` | 모든 입력창의 이름. `htmlFor`로 입력창과 연결 |
| `Badge` | 상태 표시 (예약 확정, 응급 등) |
| `Alert` | 화면 안에 띄우는 안내·경고·오류 메시지 |
| `AlertDialog` | 되돌릴 수 없는 동작 전에 확인 받기 |
| `Dialog` | 화면을 벗어나지 않고 내용 보여주기 |
| `Skeleton` | 불러오는 동안 자리 표시 |

브라우저 기본 `alert()`은 쓰지 않아요.

## 8. 글쓰기

- 해요체로, 사용자가 쓰는 말로 써요. 전문용어는 풀어 쓰거나 설명을 붙여요.
- 오류 메시지는 **무엇이 잘못됐고 어떻게 고치면 되는지** 알려줘요. 오류 코드만 보여주지 않아요.
- 날짜와 시간은 `12월 2일 (수) 오전 10:00`처럼 한국어로 보여줘요.
