import { RoadmapPhase } from '../types';

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 'phase-1',
    order: 1,
    title: 'Nền tảng Thuật toán, Độ phức tạp & Sắp xếp',
    standardDuration: 'Tuần 1',
    sprintDuration: 'Ngày 1–2',
    summary:
      'Làm chủ tư duy cải tiến thuật toán (O(n³) → O(n)), ký hiệu tiệm cận O/Θ/Ω, Định lý thợ (Master Theorem) và các thuật toán sắp xếp O(n log n) cùng cấu trúc dữ liệu C++ cơ bản.',
    topicIds: ['foundation'],
    sourceFiles: ['File_LyThuyet/Bai 01 Thuat toan va cau truc du lieu.pdf'],
    tasks: [
      {
        id: 'p1-t1',
        label: 'Đọc lý thuyết Chương 1: Độ phức tạp, Định lý thợ & Sắp xếp O(n log n)',
        targetTab: 'theory',
        targetId: 'foundation',
      },
      {
        id: 'p1-t2',
        label: 'Thực hành bài quản lý Học sinh bằng vector & sắp xếp O(n log n)',
        targetTab: 'practice',
        targetId: 'bt-c1-hocsinh',
      },
      {
        id: 'p1-t3',
        label: 'Làm câu hỏi trắc nghiệm phần Độ phức tạp & Định lý thợ',
        targetTab: 'exam',
      },
    ],
  },
  {
    id: 'phase-2',
    order: 2,
    title: 'Phương pháp Sinh, Đệ quy, Khử đệ quy & Quay lui',
    standardDuration: 'Tuần 2',
    sprintDuration: 'Ngày 3–5',
    summary:
      'Thuộc lòng khung code 3 bài Sinh (nhị phân, tổ hợp, hoán vị), thành thạo Đệ quy / Đệ quy có nhớ, Khử đệ quy bằng Stack (Tháp Hà Nội) và chiến lược Quay lui (Hoán vị, Tổ hợp, Tám hậu, Mã đi tuần).',
    topicIds: ['generation', 'recursion-backtrack'],
    sourceFiles: [
      'File_LyThuyet/Bai 02 De quy Quay lui Chia de trị p01.pdf',
      'ontapUDTT.docx (Dạng 1–3)',
      'File_BTTH/BTTH 1 & BTTH 2',
      'BTT1_DeQuy_QuayLui/*.cpp',
    ],
    tasks: [
      {
        id: 'p2-t1',
        label: 'Học Chương 2 (Phương pháp Sinh) & Chương 3 (Đệ quy – Quay lui)',
        targetTab: 'theory',
        targetId: 'generation',
      },
      {
        id: 'p2-t2',
        label: 'Chạy mô phỏng trực quan Sinh nhị phân, Tổ hợp & Hoán vị',
        targetTab: 'visualizer',
        targetId: 'generation',
      },
      {
        id: 'p2-t3',
        label: 'Tự code BTTH 1 (Liệt kê 4/6 SV, Xếp 6 SV vào 6 ghế) & BTTH 2 (Tháp HN, Tám hậu)',
        targetTab: 'practice',
        targetId: 'btth1-sv',
      },
    ],
  },
  {
    id: 'phase-3',
    order: 3,
    title: 'Chiến lược Chia để trị & Cột mốc Thi thử TX1',
    standardDuration: 'Tuần 3',
    sprintDuration: 'Ngày 6–7',
    examBadge: 'TX1',
    summary:
      'Nắm vững mô hình Chia – Trị – Tổng hợp, Tìm kiếm nhị phân & tìm vị trí chèn, Merge Sort, lũy thừa nhanh aⁿ, xử lý mảng struct với điều kiện dừng chuẩn l == r. Luyện 3 đề TX1 thật.',
    topicIds: ['divide-conquer'],
    sourceFiles: [
      'File_LyThuyet/Bai 02 De quy Quay lui Chia de trị p04.pdf',
      'File_BTTH/BTTH 3 & BTTH 4',
      'Tx1.docx & dề.jpg',
      'BTT3_ChiaDeTri/*.cpp & BTTH4_OnTapTX1/*.cpp',
    ],
    tasks: [
      {
        id: 'p3-t1',
        label: 'Học Chương 4: Chia để trị & lưu ý điều kiện dừng l == r của HaUI',
        targetTab: 'theory',
        targetId: 'divide-conquer',
      },
      {
        id: 'p3-t2',
        label: 'Làm BTTH 3 (Tìm kiếm nhị phân, Tổng số dương, Số chẵn nhỏ nhất) & BTTH 4 (Chuyến bay)',
        targetTab: 'practice',
        targetId: 'btth4-chuyenbay',
      },
      {
        id: 'p3-t3',
        label: 'Bấm giờ 45–60 phút giải Đề TX1 thật (Máy in — dề.jpg & Công việc — Tx1.docx)',
        targetTab: 'exam',
        targetId: 'exam-tx1-mayin',
      },
    ],
  },
  {
    id: 'phase-4',
    order: 4,
    title: 'Chiến lược Tham lam (Greedy)',
    standardDuration: 'Tuần 4',
    sprintDuration: 'Ngày 8–9',
    summary:
      'Nhận diện 5 mẫu bài Tham lam kinh điển trong đề HaUI: Chiết nước (mua nhiều nhất ≤ C), Vận tải (chọn ít nhất > C hoặc = C), Coin Changing, Interval Scheduling (xếp lịch hội thảo) và Ba lô tham lam.',
    topicIds: ['greedy'],
    sourceFiles: [
      'File_LyThuyet/Bai 03 Chien luoc tham lam.pdf',
      'File_BTTH/BTTH 5 & BTTH 8 (Bài 1–3, 8)',
      'ontapUDTT.docx (Dạng 4)',
    ],
    tasks: [
      {
        id: 'p4-t1',
        label: 'Học Chương 5: 5 mẫu bài Tham lam & bảng tra tiêu chí sắp xếp',
        targetTab: 'theory',
        targetId: 'greedy',
      },
      {
        id: 'p4-t2',
        label: 'Chạy mô phỏng trực quan Xếp lịch (Interval Scheduling) & Chiết nước',
        targetTab: 'visualizer',
        targetId: 'greedy',
      },
      {
        id: 'p4-t3',
        label: 'Code BTTH 5 & BTTH 8 (3 biến thể Quạt bàn + Xếp lịch hội thảo)',
        targetTab: 'practice',
        targetId: 'btth8-quatban',
      },
    ],
  },
  {
    id: 'phase-5',
    order: 5,
    title: 'Quy hoạch động, Xử lý xâu & Cột mốc Thi thử TX2',
    standardDuration: 'Tuần 5',
    sprintDuration: 'Ngày 10–12',
    examBadge: 'TX2',
    summary:
      'Chinh phục 2 mảng ăn điểm lớn nhất: QHĐ Cái túi 0/1 (in bảng phương án + truy vết), Phân tích số, LIS, LCS và Xử lý xâu (Boyer-Moore-Horspool bản chuẩn, Thuật toán Z). Luyện 2 đề TX2 thật.',
    topicIds: ['dp', 'string'],
    sourceFiles: [
      'File_LyThuyet/Bai 04 (QHĐ) & Bai 05 (Xâu)',
      'File_BTTH/BTTH 7 & BTTH 8 (Bài 4–7)',
      'de1.jpg & de2.jpg',
      'BTTH8_OnTapTX2/*.cpp',
    ],
    tasks: [
      {
        id: 'p5-t1',
        label: 'Học Chương 6 (QHĐ Cái túi, LIS, Phân tích số) & Chương 7 (BMH, Z, LCS)',
        targetTab: 'theory',
        targetId: 'dp',
      },
      {
        id: 'p5-t2',
        label: 'Tương tác mô phỏng Bảng phương án Cái túi 0/1 & Stepper BMH / Thuật toán Z',
        targetTab: 'visualizer',
        targetId: 'knapsack',
      },
      {
        id: 'p5-t3',
        label: 'Làm BTTH 7 & BTTH 8 (Điện thoại Cái túi, Laptop BMH/Z)',
        targetTab: 'practice',
        targetId: 'btth8-dienthoai',
      },
      {
        id: 'p5-t4',
        label: 'Bấm giờ 60 phút giải Đề TX2 thật (Can rượu — de1.jpg & Giáo trình — de2.jpg)',
        targetTab: 'exam',
        targetId: 'exam-tx2-canruou',
      },
    ],
  },
  {
    id: 'phase-6',
    order: 6,
    title: 'Tổng ôn & Luyện đề Kết thúc học phần',
    standardDuration: 'Tuần 6',
    sprintDuration: 'Ngày 13–14',
    examBadge: 'Cuối kỳ',
    summary:
      'Luyện tốc độ ghép 2–3 chiến lược trong một bài thi C++ hoàn chỉnh theo cấu trúc Câu 1 (2đ: ĐQ/CĐT/QL) + Câu 2 (8đ: Tham lam + QHĐ/Xâu). Soát sạch lỗi code mẫu & quy chuẩn tránh trừ điểm.',
    topicIds: ['divide-conquer', 'greedy', 'dp', 'string'],
    sourceFiles: [
      'Ôn tập ket thuc hoc phan.pdf',
      'Ôn tập thi kết thúc học phần.docx',
      'OnTap_CuoiKy/*.cpp',
    ],
    tasks: [
      {
        id: 'p6-t1',
        label: 'Đọc kỹ Báo cáo 5 lỗi sai trong Slide & Code mẫu HaUI để không chép nhầm',
        targetTab: 'resources',
      },
      {
        id: 'p6-t2',
        label: 'Luyện Đề Cuối kỳ #1 (Mảng số thực + Gói hàng: CĐT + Tham lam + QHĐ/BMH)',
        targetTab: 'exam',
        targetId: 'exam-ck-1',
      },
      {
        id: 'p6-t3',
        label: 'Luyện Đề Cuối kỳ #2 (Lớp học phần & Sản phẩm: Tham lam + QHĐ + Z + LCS)',
        targetTab: 'exam',
        targetId: 'exam-ck-2',
      },
    ],
  },
];

export const HAUI_EXAM_RULES = [
  {
    rule: 'Chia để trị trên mảng: dùng if (l == r)',
    penalty: '-0.5 điểm nếu viết l >= r',
    detail: 'Thuật toán phải dừng đúng lúc mảng còn 1 phần tử (l == r), không để suy biến l >= r.',
  },
  {
    rule: 'Khởi tạo dữ liệu có tính thực tiễn',
    penalty: '-0.5 điểm nếu đặt SP01, MT001...',
    detail: 'Dùng tên có nghĩa thực tế (VD: "Dell XPS 15", "Vang Phap", "Canon LBP 2900", "VN005").',
  },
  {
    rule: 'Có ít nhất 1 trường kiểu double trong struct',
    penalty: '-0.5 điểm ở đề TX1 nếu thiếu',
    detail: 'Các trường như giá bán, trọng lượng, dung tích, thời gian thực hiện nên dùng double.',
  },
  {
    rule: 'Không dùng cin khi đề bảo khởi tạo sẵn',
    penalty: 'Sai yêu cầu khởi tạo',
    detail: 'Đề HaUI thường ghi rõ "(không nhập từ bàn phím, 6 <= n <= 10)" — phải khai báo mảng khởi tạo sẵn.',
  },
  {
    rule: 'Xử lý đủ nhánh "nếu có" & in bảng phương án',
    penalty: 'Mất điểm kiểm thử biên',
    detail: 'Luôn kiểm tra trường hợp không tìm được phương án và viết hàm in bảng F[0..n][0..s] khi đề yêu cầu.',
  },
];
