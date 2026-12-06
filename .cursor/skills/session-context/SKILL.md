---
name: session-context
description: >-
  Runs /compact and /context for this workspace. /compact summarizes the chat
  and writes locked UI/UX into the matching web-clone context and skill.
  /context reports per-source context usage. Use when the user sends /compact,
  /context, or asks to compress the chat, update locked context, or see how
  full the context is. Each web clone has its own context.
---

# /compact và /context

Khi user message là một trong hai lệnh này, chỉ làm lệnh đó. Không sửa code sản phẩm, không mở trình duyệt, không commit.

**Mục đích:** Đào tạo (train) chính AI trong workspace này, xây dựng bộ "UI/UX Skills" chuẩn để các lần prompt sau AI tự động nhận diện, kế thừa và áp dụng chính xác 100% mà tôi không cần phải nhắc lại chi tiết.

## Source

Đọc `.cursor/context/sources.json`. Mỗi web clone một context. Không ghi quyết định của clone này vào file của clone khác.

| Việc | File |
| --- | --- |
| Tóm tắt phiên | `.cursor/session/compact-latest.md` |
| Đã chốt của source | `<source.context>` trong registry |
| Luật áp lần sau | `<source.skill>` trong registry |
| Bản đồ | `docs/ui-ux-skills-context.md` |

Source active: đối số lệnh nếu trùng `id`, không thì thư mục `*-clone` nào được sửa hoặc nhắc trong hội thoại. Nhiều source thì cập nhật từng source một, chỉ với phần thuộc source đó. Không có source nào: chỉ ghi file tóm tắt phiên và nói chưa chốt source.

## /compact [trọng tâm]

Đối số là phần cần giữ chi tiết. Phần còn lại viết ngắn.

1. Viết `.cursor/session/compact-latest.md` theo dàn ý dưới. Tạo thư mục nếu chưa có.
2. Với mỗi source active, merge phần đã chốt vào `CONTEXT.md` và, nếu đó là luật UI/UX standing, một bullet vào `SKILL.md` của source. Sửa câu cũ khi quyết định mới thay thế. Không thêm bullet trùng.
3. Giữ `CONTEXT.md` ≤ `budget.contextLines` và ≤ `budget.contextBytes`. Giữ `SKILL.md` ≤ `budget.skillLines`. Vượt trần thì gộp trong cùng lượt; chi tiết dài để trong CONTEXT, skill chỉ còn luật áp.
4. Source mới (`<tên>-clone/` chưa có trong registry): thêm dòng registry, `CONTEXT.md`, skill, và `.cursor/rules/<tên>-clone.mdc` (glob `<tên>-clone/**`, `alwaysApply: false`, nội dung chỉ bảo đọc CONTEXT của chính nó). Thêm một hàng vào `docs/ui-ux-skills-context.md`.
5. Từ reply này, các lượt sau chỉ dùng file vừa ghi và rule trên đĩa. Hội thoại cũ là archive.
6. Trả lời bằng bản tóm tắt ngắn, path đã ghi, và một dòng: cửa sổ token của chat này không tự co; chat mới đọc file compact thì mới giảm token.

Dàn ý file compact:

1. Mục tiêu và ràng buộc user đặt.
2. Quyết định và phương án đã loại.
3. File đã tạo hoặc sửa, và vì sao.
4. Lệnh đã chạy và kết quả (đạt/không), không dán log.
5. Trạng thái hiện tại và bước kế.
6. Câu hỏi còn mở.
7. Trọng tâm user yêu cầu giữ.
8. Context đã chốt — bullet theo từng source id.
9. Skills chuẩn — path `SKILL.md` của từng source vừa cập nhật.

Không ghi secret, nội dung `.env`, hay dump file.

## /context [source]

Không ghi file.

Chạy:

```bash
node .cursor/skills/session-context/scripts/context-usage.mjs [source-id]
```

Dán bảng script in ra. Nêu source active, source nào vượt trần, và một dòng: đây là ngân sách file workspace (context + skill từng clone), không phải thanh token sống của cửa sổ chat vì Cursor không đưa số đó cho agent.

Không có đối số thì in mọi source.

## Reply

Tiếng Việt, ngắn. Path trong backtick. Không đề nghị làm feature khác.
