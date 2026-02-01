# Mars Language Extension for VS Code

Extension hỗ trợ ngôn ngữ lập trình Mars cho Visual Studio Code.

## Tính năng

- Syntax highlighting cho file `.mars` và `.m3`
- Chạy file Mars trực tiếp từ VS Code
- Auto-completion cho brackets và quotes
- Comment support với `#`
- Indentation rules

## Cấu trúc thư mục

```
mars-lang-extension/
├── src/
│   └── extension.ts          # Main extension code
├── syntaxes/
│   └── mars.tmLanguage.json  # Syntax highlighting rules
├── language-configuration.json
├── package.json
├── tsconfig.json
└── logo.png (optional)
```

## Cài đặt

1. **Cài đặt dependencies:**
```bash
npm install
```

2. **Compile TypeScript:**
```bash
npm run compile
```

3. **Chạy extension trong VS Code:**
- Nhấn `F5` để mở Extension Development Host
- Hoặc chạy: `npm run watch` để auto-compile khi có thay đổi

## Cấu hình

Bạn có thể cấu hình đường dẫn tới Mars interpreter trong VS Code settings:

```json
{
  "mars.interpreterPath": "C:\\mars\\mars\\mars.exe"
}
```

## Sử dụng

1. Mở file `.mars` trong VS Code
2. Click nút ▶️ (Play) trên thanh title bar
3. Hoặc dùng Command Palette: `Mars: Run File`

## Phát triển

- `npm run compile` - Compile extension
- `npm run watch` - Watch mode cho development
- `F5` - Chạy extension trong debug mode

## Các thay đổi chính đã sửa:

1. ✅ Thống nhất tên command: `mars.runFile`
2. ✅ Thống nhất language ID: `mars`
3. ✅ Di chuyển extension.ts vào thư mục `src/`
4. ✅ Loại bỏ cấu hình trùng lặp trong package.json và package-lock.json
5. ✅ Cải thiện error messages
6. ✅ Thêm kiểm tra file extension
7. ✅ Cleanup code và comments

## License

MIT