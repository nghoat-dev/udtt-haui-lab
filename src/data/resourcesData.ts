import { BugReport, ResourceItem } from '../types';

const BASE =
  'https://tiktik.id.vn/exams/%E1%BB%A8ng%20d%E1%BB%A5ng%20thu%E1%BA%ADt%20to%C3%A1n/';

export const ALL_RESOURCES: ResourceItem[] = [
  // Đề thi thật & Tổng hợp (Root - 8)
  { id: 1, name: 'BÀI 8 - ÔN TẬP BÀI 6-7.pdf', folder: 'Đề thi & Ôn tập', type: 'PDF', size: '135.6 KB', url: BASE + 'B%C3%80I%208%20-%20%C3%94N%20T%E1%BA%ACP%20B%C3%80I%206-7.pdf', phase: 'GĐ 3 (TX1)' },
  { id: 2, name: 'Tx1.docx', folder: 'Đề thi & Ôn tập', type: 'DOCX', size: '15.2 KB', url: BASE + 'Tx1.docx', phase: 'GĐ 3 (TX1)' },
  { id: 3, name: 'de1.jpg (Đề TX2 - Đề 1: Can rượu)', folder: 'Đề thi & Ôn tập', type: 'JPG', size: '172.8 KB', url: BASE + 'de1.jpg', localImage: '/exams/de-tx2-1.jpg', phase: 'GĐ 5 (TX2)' },
  { id: 4, name: 'de2.jpg (Đề TX2 - Đề 2: Giáo trình)', folder: 'Đề thi & Ôn tập', type: 'JPG', size: '175.1 KB', url: BASE + 'de2.jpg', localImage: '/exams/de-tx2-2.jpg', phase: 'GĐ 5 (TX2)' },
  { id: 5, name: 'dề.jpg (Đề TX1 - Đề 1: Máy in)', folder: 'Đề thi & Ôn tập', type: 'JPG', size: '182.7 KB', url: BASE + 'd%E1%BB%81.jpg', localImage: '/exams/de-tx1-1.jpg', phase: 'GĐ 3 (TX1)' },
  { id: 6, name: 'ontapUDTT.docx (Tổng hợp 7 dạng bài)', folder: 'Đề thi & Ôn tập', type: 'DOCX', size: '177.2 KB', url: BASE + 'ontapUDTT.docx', phase: 'Tất cả GĐ' },
  { id: 7, name: 'Ôn tập ket thuc hoc phan.pdf', folder: 'Đề thi & Ôn tập', type: 'PDF', size: '209.3 KB', url: BASE + '%C3%94n%20t%E1%BA%ADp%20ket%20thuc%20hoc%20phan.pdf', phase: 'GĐ 6 (Cuối kỳ)' },
  { id: 8, name: 'Ôn tập thi kết thúc học phần.docx', folder: 'Đề thi & Ôn tập', type: 'DOCX', size: '12.6 KB', url: BASE + '%C3%94n%20t%E1%BA%ADp%20thi%20k%E1%BA%BFt%20th%C3%BAc%20h%E1%BB%8Dc%20ph%E1%BA%A7n.docx', phase: 'GĐ 6 (Cuối kỳ)' },

  // File_LyThuyet (6)
  { id: 42, name: 'Bai 01 Thuat toan va cau truc du lieu.pdf', folder: 'File_LyThuyet', type: 'PDF', size: '590.5 KB', url: BASE + 'File_LyThuyet/Bai%2001%20Thuat%20toan%20va%20cau%20truc%20du%20lieu.pdf', phase: 'GĐ 1' },
  { id: 43, name: 'Bai 02 De quy Quay lui Chia de trị p01.pdf', folder: 'File_LyThuyet', type: 'PDF', size: '522.0 KB', url: BASE + 'File_LyThuyet/Bai%2002%20De%20quy%20Quay%20lui%20Chia%20de%20tr%E1%BB%8B%20p01.pdf', phase: 'GĐ 2' },
  { id: 44, name: 'Bai 02 De quy Quay lui Chia de trị p04.pdf', folder: 'File_LyThuyet', type: 'PDF', size: '583.7 KB', url: BASE + 'File_LyThuyet/Bai%2002%20De%20quy%20Quay%20lui%20Chia%20de%20tr%E1%BB%8B%20p04.pdf', phase: 'GĐ 3' },
  { id: 45, name: 'Bai 03 Chien luoc tham lam.pdf', folder: 'File_LyThuyet', type: 'PDF', size: '743.9 KB', url: BASE + 'File_LyThuyet/Bai%2003%20Chien%20luoc%20tham%20lam.pdf', phase: 'GĐ 4' },
  { id: 46, name: 'Bai 04 Chien luoc quy hoach dong.pdf', folder: 'File_LyThuyet', type: 'PDF', size: '727.9 KB', url: BASE + 'File_LyThuyet/Bai%2004%20Chien%20luoc%20quy%20hoach%20dong.pdf', phase: 'GĐ 5' },
  { id: 47, name: 'Bai 05 Thuat toan xư ly xau ky tu.pdf', folder: 'File_LyThuyet', type: 'PDF', size: '435.6 KB', url: BASE + 'File_LyThuyet/Bai%2005%20Thuat%20toan%20x%C6%B0%20ly%20xau%20ky%20tu.pdf', phase: 'GĐ 5' },

  // File_BTTH (8)
  { id: 37, name: 'BÀI THỰC HÀNH SỐ 1 ĐẸ QUY - QUAY LUI.pdf', folder: 'File_BTTH', type: 'PDF', size: '95.3 KB', url: BASE + 'File_BTTH/B%C3%80I%20TH%E1%BB%B0C%20H%C3%80NH%20S%E1%BB%90%201%20%C4%90%E1%BA%B8%20QUY%20-%20QUAY%20LUI.pdf', phase: 'GĐ 2' },
  { id: 38, name: 'BÀI THỰC HÀNH SỐ 2 ĐỆ QUY - QUAY LUI.pdf', folder: 'File_BTTH', type: 'PDF', size: '86.4 KB', url: BASE + 'File_BTTH/B%C3%80I%20TH%E1%BB%B0C%20H%C3%80NH%20S%E1%BB%90%202%20%C4%90%E1%BB%86%20QUY%20-%20QUAY%20LUI.pdf', phase: 'GĐ 2' },
  { id: 34, name: 'BAI THUC HANH SO 3 - CHIEN LUOC CHIA DE TRỊ.pdf', folder: 'File_BTTH', type: 'PDF', size: '112.9 KB', url: BASE + 'File_BTTH/BAI%20THUC%20HANH%20SO%203%20-%20CHIEN%20LUOC%20CHIA%20DE%20TR%E1%BB%8A.pdf', phase: 'GĐ 3' },
  { id: 39, name: 'BÀI THỰC HÀNH SỐ 4 - ÔN TẬP.pdf', folder: 'File_BTTH', type: 'PDF', size: '131.8 KB', url: BASE + 'File_BTTH/B%C3%80I%20TH%E1%BB%B0C%20H%C3%80NH%20S%E1%BB%90%204%20-%20%C3%94N%20T%E1%BA%ACP.pdf', phase: 'GĐ 3 (TX1)' },
  { id: 40, name: 'BÀI THỰC HÀNH SỐ 5 CHIẾN LƯỢC THAM LAM.pdf', folder: 'File_BTTH', type: 'PDF', size: '192.6 KB', url: BASE + 'File_BTTH/B%C3%80I%20TH%E1%BB%B0C%20H%C3%80NH%20S%E1%BB%90%205%20CHI%E1%BA%BEN%20L%C6%AF%E1%BB%A2C%20THAM%20LAM.pdf', phase: 'GĐ 4' },
  { id: 35, name: 'BAI THUC HANH SO 7 - CAC THUAT TOAN XU LY XAU KY TU.pdf', folder: 'File_BTTH', type: 'PDF', size: '166.0 KB', url: BASE + 'File_BTTH/BAI%20THUC%20HANH%20SO%207%20-%20CAC%20THUAT%20TOAN%20XU%20LY%20XAU%20KY%20TU.pdf', phase: 'GĐ 5' },
  { id: 36, name: 'Bai thuc hanh so 8 - ÔN TẬP BÀI 6 VÀ 7.pdf', folder: 'File_BTTH', type: 'PDF', size: '175.3 KB', url: BASE + 'File_BTTH/Bai%20thuc%20hanh%20so%208%20-%20%C3%94N%20T%E1%BA%ACP%20B%C3%80I%206%20V%C3%80%207.pdf', phase: 'GĐ 5 (TX2)' },
  { id: 41, name: 'Ôn tập ket thuc hoc phan.pdf', folder: 'File_BTTH', type: 'PDF', size: '140.7 KB', url: BASE + 'File_BTTH/%C3%94n%20t%E1%BA%ADp%20ket%20thuc%20hoc%20phan.pdf', phase: 'GĐ 6 (Cuối kỳ)' },

  // BTT1_DeQuy_QuayLui (5)
  { id: 9, name: 'Bai1_SinhDayNhiPhan.cpp', folder: 'BTT1_DeQuy_QuayLui', type: 'CPP', size: '1.6 KB', url: BASE + 'BTT1_DeQuy_QuayLui/Bai1_SinhDayNhiPhan.cpp', phase: 'GĐ 2' },
  { id: 13, name: 'bai2_SinhDayAB.cpp', folder: 'BTT1_DeQuy_QuayLui', type: 'CPP', size: '1.0 KB', url: BASE + 'BTT1_DeQuy_QuayLui/bai2_SinhDayAB.cpp', phase: 'GĐ 2' },
  { id: 10, name: 'Bai3_SinhToHop.cpp', folder: 'BTT1_DeQuy_QuayLui', type: 'CPP', size: '651 B', url: BASE + 'BTT1_DeQuy_QuayLui/Bai3_SinhToHop.cpp', phase: 'GĐ 2' },
  { id: 11, name: 'Bai4_LietKeSinhVien.cpp', folder: 'BTT1_DeQuy_QuayLui', type: 'CPP', size: '169 B', url: BASE + 'BTT1_DeQuy_QuayLui/Bai4_LietKeSinhVien.cpp', phase: 'GĐ 2' },
  { id: 12, name: 'Bai9_TongChuSo.cpp', folder: 'BTT1_DeQuy_QuayLui', type: 'CPP', size: '274 B', url: BASE + 'BTT1_DeQuy_QuayLui/Bai9_TongChuSo.cpp', phase: 'GĐ 2' },

  // BTT3_ChiaDeTri (6)
  { id: 14, name: 'Bai1.cpp', folder: 'BTT3_ChiaDeTri', type: 'CPP', size: '3.2 KB', url: BASE + 'BTT3_ChiaDeTri/Bai1.cpp', phase: 'GĐ 3' },
  { id: 15, name: 'Bai2.cpp', folder: 'BTT3_ChiaDeTri', type: 'CPP', size: '1.1 KB', url: BASE + 'BTT3_ChiaDeTri/Bai2.cpp', phase: 'GĐ 3' },
  { id: 16, name: 'Bai3.cpp', folder: 'BTT3_ChiaDeTri', type: 'CPP', size: '473 B', url: BASE + 'BTT3_ChiaDeTri/Bai3.cpp', phase: 'GĐ 3' },
  { id: 17, name: 'Bai4.cpp', folder: 'BTT3_ChiaDeTri', type: 'CPP', size: '443 B', url: BASE + 'BTT3_ChiaDeTri/Bai4.cpp', phase: 'GĐ 3' },
  { id: 18, name: 'Bai5.cpp', folder: 'BTT3_ChiaDeTri', type: 'CPP', size: '607 B', url: BASE + 'BTT3_ChiaDeTri/Bai5.cpp', phase: 'GĐ 3' },
  { id: 19, name: 'Bai6.cpp', folder: 'BTT3_ChiaDeTri', type: 'CPP', size: '528 B', url: BASE + 'BTT3_ChiaDeTri/Bai6.cpp', phase: 'GĐ 3' },

  // BTTH4_OnTapTX1 (7)
  { id: 20, name: 'Bai1.cpp', folder: 'BTTH4_OnTapTX1', type: 'CPP', size: '1.6 KB', url: BASE + 'BTTH4_OnTapTX1/Bai1.cpp', phase: 'GĐ 3 (TX1)' },
  { id: 21, name: 'Bai2.cpp', folder: 'BTTH4_OnTapTX1', type: 'CPP', size: '1.0 KB', url: BASE + 'BTTH4_OnTapTX1/Bai2.cpp', phase: 'GĐ 3 (TX1)' },
  { id: 22, name: 'Bai4.cpp', folder: 'BTTH4_OnTapTX1', type: 'CPP', size: '1.6 KB', url: BASE + 'BTTH4_OnTapTX1/Bai4.cpp', phase: 'GĐ 3 (TX1)' },
  { id: 23, name: 'Bai5.cpp', folder: 'BTTH4_OnTapTX1', type: 'CPP', size: '1.5 KB', url: BASE + 'BTTH4_OnTapTX1/Bai5.cpp', phase: 'GĐ 3 (TX1)' },
  { id: 24, name: 'De1.cpp', folder: 'BTTH4_OnTapTX1', type: 'CPP', size: '1.6 KB', url: BASE + 'BTTH4_OnTapTX1/De1.cpp', phase: 'GĐ 3 (TX1)' },
  { id: 25, name: 'On_Sinh_QuayLui.cpp', folder: 'BTTH4_OnTapTX1', type: 'CPP', size: '1.7 KB', url: BASE + 'BTTH4_OnTapTX1/On_Sinh_QuayLui.cpp', phase: 'GĐ 3 (TX1)' },
  { id: 26, name: 'test.cpp', folder: 'BTTH4_OnTapTX1', type: 'CPP', size: '404 B', url: BASE + 'BTTH4_OnTapTX1/test.cpp', phase: 'GĐ 3 (TX1)' },

  // BTTH8_OnTapTX2 (7)
  { id: 27, name: 'Untitled1.cpp', folder: 'BTTH8_OnTapTX2', type: 'CPP', size: '358 B', url: BASE + 'BTTH8_OnTapTX2/Untitled1.cpp', phase: 'GĐ 5 (TX2)' },
  { id: 28, name: 'bai1.cpp', folder: 'BTTH8_OnTapTX2', type: 'CPP', size: '1.1 KB', url: BASE + 'BTTH8_OnTapTX2/bai1.cpp', phase: 'GĐ 5 (TX2)' },
  { id: 29, name: 'bai4.cpp', folder: 'BTTH8_OnTapTX2', type: 'CPP', size: '1.5 KB', url: BASE + 'BTTH8_OnTapTX2/bai4.cpp', phase: 'GĐ 5 (TX2)' },
  { id: 30, name: 'boyremoorehospool.cpp', folder: 'BTTH8_OnTapTX2', type: 'CPP', size: '1.2 KB', url: BASE + 'BTTH8_OnTapTX2/boyremoorehospool.cpp', phase: 'GĐ 5 (TX2)' },
  { id: 31, name: 'test3.cpp', folder: 'BTTH8_OnTapTX2', type: 'CPP', size: '1.7 KB', url: BASE + 'BTTH8_OnTapTX2/test3.cpp', phase: 'GĐ 5 (TX2)' },
  { id: 32, name: 'testbai8.cpp', folder: 'BTTH8_OnTapTX2', type: 'CPP', size: '1.5 KB', url: BASE + 'BTTH8_OnTapTX2/testbai8.cpp', phase: 'GĐ 5 (TX2)' },
  { id: 33, name: 'testz_algo.cpp', folder: 'BTTH8_OnTapTX2', type: 'CPP', size: '597 B', url: BASE + 'BTTH8_OnTapTX2/testz_algo.cpp', phase: 'GĐ 5 (TX2)' },

  // OnTap_CuoiKy (4)
  { id: 48, name: 'Bai1,1.cpp', folder: 'OnTap_CuoiKy', type: 'CPP', size: '448 B', url: BASE + 'OnTap_CuoiKy/Bai1%2C1.cpp', phase: 'GĐ 6 (Cuối kỳ)' },
  { id: 49, name: 'Bai1.cpp', folder: 'OnTap_CuoiKy', type: 'CPP', size: '479 B', url: BASE + 'OnTap_CuoiKy/Bai1.cpp', phase: 'GĐ 6 (Cuối kỳ)' },
  { id: 50, name: 'Bai2.cpp', folder: 'OnTap_CuoiKy', type: 'CPP', size: '2.3 KB', url: BASE + 'OnTap_CuoiKy/Bai2.cpp', phase: 'GĐ 6 (Cuối kỳ)' },
  { id: 51, name: 'bai3.cpp', folder: 'OnTap_CuoiKy', type: 'CPP', size: '2.0 KB', url: BASE + 'OnTap_CuoiKy/bai3.cpp', phase: 'GĐ 6 (Cuối kỳ)' },
];

export const BUG_REPORTS: BugReport[] = [
  {
    id: 'bug-z-algo',
    file: 'OnTap_CuoiKy/Bai2.cpp, bai3.cpp & BTTH8_OnTapTX2/boyremoorehospool.cpp',
    algorithm: 'Thuật toán Z (Z-Algorithm)',
    buggyCode: `for(int i = 1; i <= n; i++) { // Tràn mảng!\n  ...\n  else if(z[i - l] < r - i + 1)\n    z[i] = z[i - 1]; // Gõ nhầm số 1 thay vì chữ l!\n}`,
    whyWrong:
      'Gõ nhầm z[i - 1] (số 1) thay vì z[i - l] (chữ l) và điều kiện vòng lặp i <= n truy cập ngoài biên chuỗi. File boyremoorehospool.cpp còn nhầm điều kiện thành z[r - l].',
    fixedCode: `for (int i = 1; i < n; i++) {\n  if (i > r) {\n    l = r = i;\n    while (r < n && s[r - l] == s[r]) r++;\n    z[i] = r - l; r--;\n  } else if (z[i - l] < r - i + 1) {\n    z[i] = z[i - l];\n  } else {\n    l = i;\n    while (r < n && s[r - l] == s[r]) r++;\n    z[i] = r - l; r--;\n  }\n}`,
  },
  {
    id: 'bug-bmh',
    file: 'File_LyThuyet/Bai 05 (trang 6) & BTTH8_OnTapTX2/boyremoorehospool.cpp',
    algorithm: 'Boyer-Moore-Horspool (BMH)',
    buggyCode: `if (x < 0) { dem++; i = i + v; } // i đã giảm v bước -> lặp vô hạn!\nelse {\n  k = char_in_string(T[i], P);\n  if (k < 0) i = i + v;\n  else i = i + v - x - 1; // Slide nhầm biến x thay vì k!\n}`,
    whyWrong:
      'Slide dùng nhầm biến x thay vì k và nhảy sai sau khi khớp hết. Code mẫu tìm T[i] trên cả ký tự cuối P[m-1], nên nếu khớp k = m - 1 thì bước nhảy = 0 gây treo vô hạn!',
    fixedCode: `int char_in_string(char c, const string &P) {\n  for (int i = (int)P.size() - 2; i >= 0; i--)\n    if (P[i] == c) return i;\n  return -1;\n}\nint BMH(const string &T, const string &P) {\n  int n = T.size(), m = P.size(), i = m - 1;\n  while (i < n) {\n    int k = i, j = m - 1;\n    while (j >= 0 && T[k] == P[j]) { k--; j--; }\n    if (j < 0) return k + 1;\n    int pos = char_in_string(T[i], P);\n    i += (pos < 0) ? m : (m - pos - 1);\n  }\n  return -1;\n}`,
  },
  {
    id: 'bug-lowerbound',
    file: 'OnTap_CuoiKy/bai3.cpp (dòng 24)',
    algorithm: 'Tìm vị trí chèn bằng Chia để trị',
    buggyCode: `int lower_bound(product sp[], int l, int r, string tenSp) {\n  if (l > r) return l;\n  int m = l + (r - l) / 2;\n  if (sp[m].tenSP <= tenSp) return lower_bound(sp, m + 1, r, tenSp);\n  lower_bound(sp, l, m - 1, tenSp); // THIẾU TỪ KHÓA return!\n}`,
    whyWrong:
      'Thiếu từ khóa return ở nhánh đệ quy bên trái dẫn tới Undefined Behavior (trả về giá trị rác khi chèn vào nửa đầu danh sách).',
    fixedCode: `int findInsertPos(product sp[], int l, int r, const string &tenSp) {\n  if (l > r) return l;\n  int m = l + (r - l) / 2;\n  if (sp[m].tenSP <= tenSp)\n    return findInsertPos(sp, m + 1, r, tenSp);\n  return findInsertPos(sp, l, m - 1, tenSp);\n}`,
  },
  {
    id: 'bug-analys03',
    file: 'File_LyThuyet/Bai 04 (trang 6) — Phân tích số thành tổng',
    algorithm: 'Quy hoạch động (mảng 1 chiều)',
    buggyCode: `for (int i = 1; i <= m; i++) {\n  for (int j = i; j <= n; j++) {\n    if (i > j) { // Không bao giờ đúng vì j >= i!\n      f[j] = f[j] + f[j - i];\n    }\n  }\n}`,
    whyWrong:
      'Vòng lặp trong chạy từ j = i đến n nên điều kiện if (i > j) luôn sai và mảng f không bao giờ được cập nhật.',
    fixedCode: `f[0] = 1;\nfor (int i = 1; i <= n; i++)\n  for (int j = i; j <= n; j++)\n    f[j] += f[j - i];`,
  },
  {
    id: 'bug-knapsack-ontap',
    file: 'ontapUDTT.docx (trang 28–29) & BTTH4_OnTapTX1/De1.cpp',
    algorithm: 'Bài toán Cái túi 0/1 & Quy chuẩn TX1',
    buggyCode: `// ontapUDTT.docx dán nhầm thuật toán Tham lam vào mục Cái túi QHĐ!\n// De1.cpp dùng if (l >= r) và đặt tên "MT001", "MT002"`,
    whyWrong:
      'Cái túi 0/1 bắt buộc dùng bảng phương án 2 chiều F[i][j] + truy vết (xem Slide Bài 04). Ngoài ra De1.cpp vi phạm 2 lỗi bị trừ mỗi lỗi -0.5đ theo ghi chú trong Tx1.docx.',
    fixedCode: `// Cái túi 0/1 chuẩn:\nfor (int i = 1; i <= n; i++)\n  for (int j = 0; j <= s; j++) {\n    F[i][j] = F[i - 1][j];\n    if (w[i] <= j)\n      F[i][j] = max(F[i][j], F[i - 1][j - w[i]] + v[i]);\n  }\n// Chia để trị trên mảng luôn dùng: if (l == r) { ... }`,
  },
];
