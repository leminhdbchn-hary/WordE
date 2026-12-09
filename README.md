# Word Duel – Đấu trí từ vựng tiếng Anh

Game 1 đấu 1 trên web: trả lời câu hỏi từ vựng tiếng Anh thật nhanh để tấn công đối thủ. Hiện chơi với máy (3 mức dễ / vừa / khó), sân đấu 3D.

- Khoảng 1.550 từ và cụm từ từ A1 đến C1 (gồm ~950 từ A1–A2 theo danh sách CEFR-J và 120 cụm từ thông dụng), 4 dạng câu: Anh → Việt, Việt → Anh, điền chỗ trống, nghe chọn từ
- 4 nhân vật: Hiệp sĩ Lá Chắn, Chiến binh Rìu, Ninja Bóng Đêm, Pháp sư Tinh Tú
- 100 HP, 15 câu, mỗi câu 10 giây; trả lời càng nhanh đòn càng mạnh, chuỗi đúng ≥ 3 nhân 1,5; đúng 5 câu liên tiếp mở chiêu đặc biệt

## Chạy trên máy

Cần Node.js 20 trở lên.

```bash
npm install
npm run dev        # mở http://localhost:5173
```

Các lệnh khác:

```bash
npm run build      # tạo bản chạy thật trong thư mục dist/
npm run preview    # xem thử bản dist/
npx tsx --test tests/*.test.ts     # chạy kiểm thử luật chơi, cân bằng, tiến độ
```

## Cấu trúc thư mục

| Đường dẫn | Nội dung |
|---|---|
| `src/game/` | Luật chơi, tính sát thương, máy đối thủ, tạo câu hỏi, danh sách từ vựng (`words.ts`) |
| `src/Battle.tsx`, `src/screens.tsx` | Màn hình trận đấu, chọn cấp độ, chọn nhân vật, kết quả |
| `src/arena3d/` | Sân đấu 3D (Three.js); `characters.ts` là nơi cấu hình mô hình nhân vật |
| `public/models/` | Mô hình 3D (.glb) |
| `tests/` | Kiểm thử |
| `tools/mage/` | Script Blender đã dùng để tô màu và ghép chuyển động cho Pháp sư |

## Thay nhân vật 3D

1. Chép file `.glb` (có sẵn các chuyển động) vào `public/models/`.
2. Mở `src/arena3d/characters.ts`, đổi `url`, `clips` (tên chuyển động), `scale` cho nhân vật đó.
3. `npm run build` sẽ tự tạo bản `.glb.txt` (trang Claude không phục vụ đuôi `.glb`).

Robot tạm thời: "RobotExpressive" của Quaternius, giấy phép CC0. Pháp sư: mô hình của Minh (Meshy + Mixamo).

## Từ vựng

Bảng từ vựng gốc nằm trên Google Sheet của dự án. Danh sách trong game ở `src/game/words.ts`.

Từ bổ sung ở `src/game/wordsExtra.ts` (ghép chung trong `src/game/vocab.ts`): các từ A1–A2 chọn theo **CEFR-J Vocabulary Profile 1.5** (© Tono Laboratory, Tokyo University of Foreign Studies, phát hành qua openlanguageprofiles.org, được phép dùng kèm trích dẫn nguồn), cùng khoảng 120 cụm từ thông dụng (make a decision, take a break...). Nghĩa tiếng Việt, chủ đề và câu ví dụ do Claude soạn, nên nhờ giáo viên duyệt.

Thêm từ mới thì phải tạo giọng đọc: `npx tsx tools/tts_list.ts` rồi chạy `tools/tts_build.py` cho các câu còn thiếu.
