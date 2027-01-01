import { MockExam, QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'foundation',
    question: 'Theo Định lý thợ (Master Theorem), hệ thức truy hồi T(n) = 16T(n/4) + n có độ phức tạp là gì?',
    options: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(n² log n)'],
    correctIndex: 2,
    explanation: 'Ta có a = 16, b = 4, k = 1. Vì a = 16 > b^k = 4^1 = 4 nên T(n) = Θ(n^(log_4 16)) = Θ(n²). (Slide Bài 01, trang 10).',
  },
  {
    id: 'q2',
    topic: 'foundation',
    question: 'Trong 4 thuật toán tìm dãy con liên tiếp có tổng lớn nhất ở Slide Bài 01, độ phức tạp của thuật toán Quy hoạch động (algo4) là:',
    options: ['O(n³)', 'O(n²)', 'O(n log n)', 'O(n)'],
    correctIndex: 3,
    explanation: 'Quy hoạch động (Kadane) tính s[i] = max(s[i-1] + a[i], a[i]) trong đúng 1 vòng lặp → O(n).',
  },
  {
    id: 'q3',
    topic: 'foundation',
    question: 'Thuật toán sắp xếp nào vừa có độ phức tạp O(n log n) trong trường hợp xấu nhất vừa là thuật toán sắp xếp ổn định (stable)?',
    options: ['Quick Sort', 'Heap Sort', 'Merge Sort', 'Selection Sort'],
    correctIndex: 2,
    explanation: 'Merge Sort luôn đạt O(n log n) và bảo toàn thứ tự tương đối của các phần tử bằng nhau (ổn định).',
  },
  {
    id: 'q4',
    topic: 'generation',
    question: 'Với bài toán sinh tổ hợp chập k = 6 của n = 9 phần tử, cấu hình kế tiếp ngay sau x = {1, 2, 6, 7, 8, 9} là:',
    options: ['{1, 3, 6, 7, 8, 9}', '{1, 3, 4, 5, 6, 7}', '{2, 3, 4, 5, 6, 7}', '{1, 2, 7, 8, 9, 10}'],
    correctIndex: 1,
    explanation: 'Các phần tử x[3..6] đều đạt cận trên n - k + i. Tăng x[2] từ 2 lên 3, sau đó gán x[3..6] bằng cận dưới lần lượt 4, 5, 6, 7. (Slide Bài 02 p01, trang 10).',
  },
  {
    id: 'q5',
    topic: 'generation',
    question: 'Trong thuật toán sinh hoán vị, cấu hình kế tiếp ngay sau x = {3, 2, 6, 5, 4, 1} là:',
    options: ['{3, 4, 6, 5, 2, 1}', '{3, 4, 1, 2, 5, 6}', '{3, 5, 1, 2, 4, 6}', '{4, 1, 2, 3, 5, 6}'],
    correctIndex: 1,
    explanation: 'Đoạn cuối giảm dần là 6,5,4,1 → x[2] = 2. Đổi chỗ với phần tử nhỏ nhất lớn hơn 2 ở cuối là 4 → {3, 4, 6, 5, 2, 1}, rồi đảo ngược đoạn cuối → {3, 4, 1, 2, 5, 6}.',
  },
  {
    id: 'q6',
    topic: 'recursion-backtrack',
    question: 'Khi khử đệ quy Tháp Hà Nội dùng Stack, lời gọi chuyen(n, A, B, C) cần đẩy 3 lệnh vào Stack theo thứ tự nào để thực thi đúng?',
    options: [
      '(n-1, A, C, B) → (1, A, B, C) → (n-1, B, A, C)',
      '(n-1, B, A, C) → (1, A, B, C) → (n-1, A, C, B)',
      '(1, A, B, C) → (n-1, A, C, B) → (n-1, B, A, C)',
      'Thứ tự nào cũng cho kết quả giống nhau',
    ],
    correctIndex: 1,
    explanation: 'Stack hoạt động theo nguyên tắc LIFO (vào sau ra trước), nên bước chạy cuối cùng (n-1, B, A, C) phải được push vào đầu tiên.',
  },
  {
    id: 'q7',
    topic: 'recursion-backtrack',
    question: 'Trong thuật toán Quay lui liệt kê hoán vị dùng mảng đánh dấu dd[], điều gì xảy ra nếu bạn QUÊN dòng dd[i] = 0 sau khi gọi đệ quy Try(k + 1)?',
    options: [
      'Chương trình chạy lặp vô hạn',
      'Chỉ in ra đúng 1 cấu hình đầu tiên rồi dừng',
      'In dư cấu hình bị trùng lặp',
      'Chương trình vẫn chạy đúng bình thường',
    ],
    correctIndex: 1,
    explanation: 'Vì không trả trạng thái dd[i] = 0 khi quay lui, mọi giá trị đều giữ trạng thái đã dùng (1) nên không thể thử nhánh khác.',
  },
  {
    id: 'q8',
    topic: 'divide-conquer',
    question: 'Theo ghi chú chấm điểm thực tế TX1 ở HaUI (Tx1.docx), điều kiện suy biến (base case) nào là chuẩn cho bài Chia để trị trên mảng [l..r]?',
    options: ['if (l >= r)', 'if (l == r)', 'if (l > r)', 'if (l == 0)'],
    correctIndex: 1,
    explanation: 'Trong Chia để trị trên mảng (tính tổng, đếm, tìm min/max), mảng dừng đúng lúc còn 1 phần tử (l == r). Viết l >= r bị trừ 0.5 điểm ở TX1!',
  },
  {
    id: 'q9',
    topic: 'divide-conquer',
    question: 'Độ phức tạp của thuật toán tính lũy thừa a^n bằng chiến lược Chia để trị (tính tmp = pow(a, n/2) một lần) là:',
    options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(1)'],
    correctIndex: 2,
    explanation: 'Mỗi bước giảm số mũ đi một nửa: T(n) = T(n/2) + O(1) ⇒ T(n) = Θ(log n). Chú ý phải lưu biến tmp, nếu gọi pow(a, n/2) * pow(a, n/2) 2 lần sẽ thành O(n)!',
  },
  {
    id: 'q10',
    topic: 'greedy',
    question: 'Trong bài toán Interval Scheduling (chọn nhiều công việc/hội thảo nhất không giao nhau), tiêu chí sắp xếp Tham lam cho nghiệm tối ưu toàn cục là:',
    options: [
      'Tăng dần theo thời gian bắt đầu s[i]',
      'Tăng dần theo độ dài thực hiện f[i] - s[i]',
      'Tăng dần theo thời gian kết thúc f[i]',
      'Giảm dần theo thời gian kết thúc f[i]',
    ],
    correctIndex: 2,
    explanation: 'Luôn ưu tiên chọn công việc kết thúc sớm nhất (f[i] nhỏ nhất) để nhường tối đa quỹ thời gian còn lại cho các công việc sau.',
  },
  {
    id: 'q11',
    topic: 'greedy',
    question: 'Để chọn số lượng phần tử ÍT NHẤT sao cho tổng giá trị LỚN HƠN C bằng Tham lam, ta cần sắp xếp mảng theo chiều nào?',
    options: [
      'Tăng dần và cộng khi sum < C',
      'Giảm dần và cộng khi sum <= C',
      'Tăng dần và cộng khi sum <= C',
      'Không cần sắp xếp',
    ],
    correctIndex: 1,
    explanation: 'Để số phần tử ít nhất, phải lấy các phần tử lớn nhất trước (sắp giảm dần). Vì yêu cầu tổng > C nên khi sum == C vẫn phải lấy tiếp (điều kiện sum <= C).',
  },
  {
    id: 'q12',
    topic: 'dp',
    question: 'Trong bài toán Cái túi 0/1 (bảng phương án F[i][j]), khi truy vết ngược tại ô (i, j), dấu hiệu nào chứng tỏ gói hàng thứ i ĐƯỢC CHỌN?',
    options: [
      'F[i][j] == F[i - 1][j]',
      'F[i][j] != F[i - 1][j]',
      'F[i][j] > 0',
      'w[i] <= j',
    ],
    correctIndex: 1,
    explanation: 'Nếu F[i][j] == F[i-1][j] thì không lấy gói i vẫn đạt giá trị đó; ngược lại F[i][j] != F[i-1][j] chứng tỏ đã lấy gói i và ta phải giảm sức chứa j -= w[i].',
  },
  {
    id: 'q13',
    topic: 'dp',
    question: 'Số cách phân tích số n = 5 thành tổng các số nguyên dương (không tính thứ tự hoán vị) trong Slide Bài 04 là bao nhiêu?',
    options: ['5 cách', '6 cách', '7 cách', '8 cách'],
    correctIndex: 2,
    explanation: 'Có 7 cách: 1+1+1+1+1, 1+1+1+2, 1+1+3, 1+2+2, 1+4, 2+3, 5. Công thức f(m, n) = f(m-1, n) + f(m, n-m).',
  },
  {
    id: 'q14',
    topic: 'string',
    question: 'Trong Thuật toán Z với xâu ghép S = P + "$" + T, nếu P có độ dài m = 4 và Z[16] = 4 thì P xuất hiện trong T tại vị trí (0-based) nào?',
    options: ['Vị trí 16', 'Vị trí 12', 'Vị trí 11', 'Vị trí 15'],
    correctIndex: 2,
    explanation: 'P chiếm 4 vị trí (0..3), ký tự "$" ở vị trí 4, nên T bắt đầu từ vị trí m + 1 = 5. Do đó chỉ số trên T là 16 - 4 - 1 = 11.',
  },
  {
    id: 'q15',
    topic: 'string',
    question: 'Vì sao trong Boyer-Moore-Horspool (BMH), hàm char_in_string(T[i], P) chỉ nên tìm ký tự T[i] trong đoạn P[0..m-2] (bỏ qua ký tự cuối P[m-1])?',
    options: [
      'Để tiết kiệm 1 phép so sánh',
      'Vì ký tự cuối không bao giờ xuất hiện trong T',
      'Để đảm bảo bước nhảy m - pos - 1 luôn >= 1, tránh lặp vô hạn',
      'Vì BMH chỉ hỗ trợ mẫu dài tối đa m - 1',
    ],
    correctIndex: 2,
    explanation: 'Nếu tìm cả ở pos = m - 1 thì bước nhảy m - (m - 1) - 1 = 0, làm con trỏ i đứng yên mãi mãi (lỗi trong file mẫu boyremoorehospool.cpp!).',
  },
  {
    id: 'q16',
    topic: 'string',
    question: 'Đoạn code Thuật toán Z trong file OnTap_CuoiKy/Bai2.cpp bị lỗi ở dòng nào sau đây?',
    codeSnippet: `else if (z[i - l] < r - i + 1) {\n    z[i] = z[i - 1];\n}`,
    options: [
      'Sai điều kiện r - i + 1',
      'Gõ nhầm z[i - 1] (số 1) thay vì z[i - l] (chữ l)',
      'Thiếu dấu chấm phẩy',
      'Không có lỗi nào',
    ],
    correctIndex: 1,
    explanation: 'Do chữ l và số 1 nhìn giống nhau nên code mẫu sinh viên gõ nhầm z[i - 1]. Phải sửa thành z[i] = z[i - l] và vòng lặp i < n.',
  },
];

export const MOCK_EXAMS: MockExam[] = [
  {
    id: 'exam-tx1-mayin',
    title: 'Đề TX1 Thật #1 — Quản lý Máy in (dề.jpg)',
    type: 'TX1',
    source: 'Ảnh đề thi thật tại phòng máy HaUI (TaiLieu/dề.jpg)',
    durationMinutes: 45,
    imageUrl: '/exams/de-tx1-1.jpg',
    context:
      'Cho một danh sách d gồm n máy in của n hãng sản xuất khác nhau, thông tin về mỗi máy in gồm: tên hãng sản xuất, loại máy in (màu/đen trắng), giá bán, tỷ lệ phần trăm giảm giá (0% nếu không giảm giá). Cho n chiếc bàn ghi số thứ tự từ 1 đến n. Lưu file HoVaTen_MSV.cpp trong ổ D:/.',
    parts: [
      {
        heading: 'Khởi tạo dữ liệu',
        points: '2.0 điểm',
        items: [
          'Khai báo cấu trúc dữ liệu MayIn (có trường double cho giá bán / tỷ lệ giảm giá).',
          'Khởi tạo n (n >= 5) và danh sách d có tính thực tiễn, KHÔNG nhập từ bàn phím.',
        ],
      },
      {
        heading: 'Thuật toán A1 (Đệ quy)',
        points: '2.5 điểm',
        items: [
          'Cài đặt hàm A1 hiển thị đầy đủ thông tin tất cả máy in trong d bằng chiến lược ĐỆ QUY sao cho mỗi máy in trên 1 dòng. Ứng dụng A1.',
        ],
      },
      {
        heading: 'Thuật toán A2 (Chia để trị) & A3 (Quay lui)',
        points: '5.5 điểm',
        items: [
          'A2 (Chia để trị — dừng chuẩn l == r): Đếm và trả về số máy in màu được giảm giá (loai == "Mau" và tyLeGiam > 0) trong d.',
          'A3 (Quay lui): Đếm và hiển thị tất cả các phương án xếp n máy in lên n chiếc bàn (mỗi phương án in tên hãng máy in và số thứ tự bàn).',
        ],
      },
    ],
    rubric: [
      { id: 'r1', label: 'Struct đầy đủ có trường double & khởi tạo n >= 5 thực tiễn (không cin)', points: 2 },
      { id: 'r2', label: 'A1: Đệ quy in danh sách máy in, mỗi máy 1 dòng rõ ràng', points: 2.5 },
      { id: 'r3', label: 'A2: Chia để trị đếm máy in màu giảm giá, dùng đúng điều kiện l == r', points: 2.5 },
      { id: 'r4', label: 'A3: Quay lui hoán vị có trả dd[j] = 0, in rõ tên hãng + số bàn & tổng số PA', points: 3 },
      { id: 'p1', label: 'TRỪ ĐIỂM: Viết l >= r thay vì l == r trong Chia để trị', points: -0.5, isPenalty: true },
      { id: 'p2', label: 'TRỪ ĐIỂM: Đặt tên qua loa (MI01, Hang1...) hoặc thiếu kiểu double', points: -0.5, isPenalty: true },
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

struct MayIn {
    string hangSX;
    string loai;       // "Mau" hoac "Den trang"
    double giaBan;
    double giamGia;    // % (0 neu khong giam)
};

int main() {
    MayIn d[5] = {
        {"Canon Pixma G2010", "Mau", 3450000, 10},
        {"HP LaserJet 107w", "Den trang", 2900000, 0},
        {"Epson EcoTank L3210", "Mau", 4200000, 5},
        {"Brother HL-L2321D", "Den trang", 3100000, 8},
        {"Samsung Xpress C430", "Mau", 5100000, 0}
    };
    return 0;
}`,
    solutionCode: `#include <bits/stdc++.h>
using namespace std;

struct MayIn {
    string hangSX, loai;
    double giaBan, giamGia;
};

void A1_HienThi(MayIn d[], int n, int idx = 0) {
    if (idx == n) return;
    cout << left << setw(24) << d[idx].hangSX
         << setw(14) << d[idx].loai
         << setw(12) << fixed << setprecision(0) << d[idx].giaBan
         << d[idx].giamGia << "%\\n";
    A1_HienThi(d, n, idx + 1);
}

int A2_DemMayInMauGiamGia(MayIn d[], int l, int r) {
    if (l == r) {
        return (d[l].loai == "Mau" && d[l].giamGia > 0) ? 1 : 0;
    }
    int m = (l + r) / 2;
    return A2_DemMayInMauGiamGia(d, l, m) + A2_DemMayInMauGiamGia(d, m + 1, r);
}

int x[20], dd[20] = {0}, demPA = 0;
void A3_QuayLui(MayIn d[], int n, int i) {
    for (int j = 1; j <= n; j++) {
        if (!dd[j]) {
            x[i] = j;
            if (i == n) {
                demPA++;
                cout << "PA " << setw(3) << demPA << ": ";
                for (int t = 1; t <= n; t++)
                    cout << "Ban " << t << "-" << d[x[t] - 1].hangSX << (t < n ? " | " : "\\n");
            } else {
                dd[j] = 1;
                A3_QuayLui(d, n, i + 1);
                dd[j] = 0;
            }
        }
    }
}

int main() {
    int n = 5;
    MayIn d[5] = {
        {"Canon Pixma G2010", "Mau", 3450000, 10},
        {"HP LaserJet 107w", "Den trang", 2900000, 0},
        {"Epson EcoTank L3210", "Mau", 4200000, 5},
        {"Brother HL-L2321D", "Den trang", 3100000, 8},
        {"Samsung Xpress C430", "Mau", 5100000, 0}
    };
    cout << "=== A1: Danh sach may in (De quy) ===\\n";
    A1_HienThi(d, n);
    cout << "\\n=== A2: So may in mau giam gia (Chia de tri) ===\\n";
    cout << "Ket qua: " << A2_DemMayInMauGiamGia(d, 0, n - 1) << "\\n";
    cout << "\\n=== A3: Xep " << n << " may in len " << n << " ban (Quay lui) ===\\n";
    A3_QuayLui(d, n, 1);
    cout << "Tong so phuong an: " << demPA << "\\n";
    return 0;
}`,
  },
  {
    id: 'exam-tx2-canruou',
    title: 'Đề TX2 Thật #1 — Can rượu: Tham lam + Cái túi 0/1 (de1.jpg)',
    type: 'TX2',
    source: 'Ảnh đề thi thật TX2 số 1 HaUI (TaiLieu/de1.jpg)',
    durationMinutes: 60,
    imageUrl: '/exams/de-tx2-1.jpg',
    context:
      'Cho danh sách d gồm n can rượu có dung tích và nhãn hiệu khác nhau (nhãn hiệu, dung tích - lít số nguyên, giá trị - VND). Ví dụ: ("Vang Phap", 2, 1200000). Cho một số s = 100 (hoặc sức chứa túi phù hợp để in bảng).',
    parts: [
      {
        heading: 'Câu 1 — Chiến lược Tham lam',
        points: '5.0 điểm',
        items: [
          'Cài đặt thuật toán A theo chiến lược Tham lam: nếu sử dụng VỪA HẾT số tiền m thì có thể mua được nhiều nhất bao nhiêu can rượu trong d, gồm những can nào?',
          'Khởi tạo m, n (6 ≤ n) và danh sách d thực tiễn. Hiển thị kết quả (nhãn hiệu, giá bán) và xử lý trường hợp không có phương án.',
        ],
      },
      {
        heading: 'Câu 2 — Chiến lược Quy hoạch động (Cái túi 0/1)',
        points: '5.0 điểm',
        items: [
          'Cài đặt thuật toán B (QHĐ Cái túi 0/1): chọn những can rượu sao cho tổng giá trị lớn nhất và tổng dung tích ≤ s.',
          'Khởi tạo s. Hiển thị BẢNG PHƯƠNG ÁN, số lượng can rượu và thông tin đầy đủ các can rượu cần mua.',
        ],
      },
    ],
    rubric: [
      { id: 'r1', label: 'Khởi tạo n >= 6 can rượu có tính thực tiễn', points: 1.5 },
      { id: 'r2', label: 'Câu 1 (Tham lam): Sắp tăng dần theo giá, kiểm tra điều kiện vừa hết tiền m', points: 3.5 },
      { id: 'r3', label: 'Câu 2 (QHĐ): Bảng phương án F[i][j] tính đúng công thức Cái túi 0/1', points: 2.5 },
      { id: 'r4', label: 'Câu 2: Hiển thị Bảng phương án + Truy vết chính xác danh sách can rượu', points: 2.5 },
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

struct CanRuou {
    string nhanHieu;
    int dungTich;     // lit (so nguyen)
    double giaTri;    // VND
};

int main() {
    vector<CanRuou> d = {
        {"Vang Phap Bordeaux", 2, 1200000},
        {"Vang Chile Reserva", 3, 900000},
        {"Vang Y Primitivo", 4, 1500000},
        {"Ruou Mo Yen Tu", 5, 600000},
        {"Chivas Regal 18", 1, 1800000},
        {"Macallan Double Cask", 2, 2400000}
    };
    double m = 2700000;
    int s = 10;
    return 0;
}`,
    solutionCode: `#include <bits/stdc++.h>
using namespace std;

struct CanRuou {
    string nhanHieu;
    int dungTich;
    double giaTri;
};

// Cau 1: Tham lam mua nhieu nhat dung vua het tien m
bool thuatToanA(vector<CanRuou> d, double m, vector<CanRuou> &chon) {
    sort(d.begin(), d.end(), [](const CanRuou &a, const CanRuou &b) {
        return a.giaTri < b.giaTri;
    });
    chon.clear();
    double rem = m;
    for (const auto &c : d) {
        if (c.giaTri <= rem) {
            rem -= c.giaTri;
            chon.push_back(c);
        }
    }
    if (rem != 0) {
        chon.clear();
        return false;
    }
    return true;
}

// Cau 2: QHD Cai tui 0/1 + luu bang phuong an + truy vet
double thuatToanB(const vector<CanRuou> &d, int s,
                  vector<vector<double>> &F, vector<CanRuou> &chon) {
    int n = (int)d.size();
    F.assign(n + 1, vector<double>(s + 1, 0.0));
    for (int i = 1; i <= n; i++) {
        for (int j = 0; j <= s; j++) {
            F[i][j] = F[i - 1][j];
            if (d[i - 1].dungTich <= j) {
                double cand = F[i - 1][j - d[i - 1].dungTich] + d[i - 1].giaTri;
                if (cand > F[i][j]) F[i][j] = cand;
            }
        }
    }
    chon.clear();
    int i = n, j = s;
    while (i > 0) {
        if (F[i][j] != F[i - 1][j]) {
            chon.push_back(d[i - 1]);
            j -= d[i - 1].dungTich;
        }
        i--;
    }
    return F[n][s];
}

int main() {
    vector<CanRuou> d = {
        {"Vang Phap Bordeaux", 2, 1200000},
        {"Vang Chile Reserva", 3, 900000},
        {"Vang Y Primitivo", 4, 1500000},
        {"Ruou Mo Yen Tu", 5, 600000},
        {"Chivas Regal 18", 1, 1800000},
        {"Macallan Double Cask", 2, 2400000}
    };

    double m = 2700000;
    vector<CanRuou> chonA;
    cout << "=== CAU 1: THAM LAM (Vua het m = " << fixed << setprecision(0) << m << ") ===\\n";
    if (thuatToanA(d, m, chonA)) {
        cout << "Mua duoc nhieu nhat " << chonA.size() << " can:\\n";
        for (const auto &c : chonA)
            cout << "- " << c.nhanHieu << " | Gia: " << c.giaTri << "\\n";
    } else {
        cout << "Khong co phuong an dung vua het so tien m!\\n";
    }

    int s = 8;
    vector<vector<double>> F;
    vector<CanRuou> chonB;
    double maxVal = thuatToanB(d, s, F, chonB);
    cout << "\\n=== CAU 2: QHD CAI TUI (s = " << s << " lit) ===\\n";
    cout << "Bang phuong an (don vi nghin VND):\\n";
    for (int i = 0; i <= (int)d.size(); i++) {
        for (int j = 0; j <= s; j++)
            cout << setw(7) << (long long)(F[i][j] / 1000);
        cout << "\\n";
    }
    cout << "Gia tri max: " << maxVal << " VND | So can: " << chonB.size() << "\\n";
    for (const auto &c : chonB)
        cout << "- " << c.nhanHieu << " | " << c.dungTich << "L | " << c.giaTri << " VND\\n";
    return 0;
}`,
  },
  {
    id: 'exam-tx2-giaotrinh',
    title: 'Đề TX2 Thật #2 — Giáo trình: Tham lam + BMH (de2.jpg)',
    type: 'TX2',
    source: 'Ảnh đề thi thật TX2 số 2 HaUI (TaiLieu/de2.jpg)',
    durationMinutes: 60,
    imageUrl: '/exams/de-tx2-2.jpg',
    context:
      'Cho danh sách d gồm n quyển giáo trình của n học phần khác nhau, thông tin gồm: tên giáo trình (VD: "Ngon ngu lap trinh Python", "Lap trinh co so du lieu"...), tên tác giả, giá bìa.',
    parts: [
      {
        heading: 'Câu 1 — Chiến lược Tham lam',
        points: '5.0 điểm',
        items: [
          'Cài đặt thuật toán C (Tham lam): mua được nhiều nhất bao nhiêu giáo trình với số tiền không vượt quá p, gồm những giáo trình nào?',
          'Khởi tạo p, n (5 ≤ n) và danh sách d thực tiễn. Hiển thị kết quả đầy đủ (nếu có).',
        ],
      },
      {
        heading: 'Câu 2 — Boyer-Moore-Horspool (BMH)',
        points: '5.0 điểm',
        items: [
          'Cài đặt thuật toán BMH trả về vị trí xuất hiện đầu tiên của xâu P trong xâu T.',
          'Sử dụng BMH đếm và hiển thị đầy đủ các giáo trình thuộc học phần "lap trinh" (nếu có).',
        ],
      },
    ],
    rubric: [
      { id: 'r1', label: 'Khởi tạo n >= 5 giáo trình thực tiễn có trường giá bìa double', points: 1.5 },
      { id: 'r2', label: 'Câu 1: Tham lam sắp tăng dần giá bìa, trả về đúng số lượng & danh sách <= p', points: 3.5 },
      { id: 'r3', label: 'Câu 2: Cài BMH chuẩn (không lặp vô hạn) trả về vị trí đầu tiên', points: 3 },
      { id: 'r4', label: 'Câu 2: Ứng dụng BMH lọc chuẩn hoa/thường từ "lap trinh" và xử lý nếu không có', points: 2 },
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

struct GiaoTrinh {
    string tenGT;
    string tacGia;
    double giaBia;
};

int main() {
    vector<GiaoTrinh> d = {
        {"Ngon ngu lap trinh Python", "Nguyen Van An", 85000},
        {"Lap trinh co so du lieu", "Tran Thi Binh", 92000},
        {"Cau truc du lieu va giai thuat", "Le Minh Chau", 110000},
        {"Ung dung thuat toan", "An Van Minh", 78000},
        {"Lap trinh huong doi tuong C++", "Pham Quoc Dat", 95000},
        {"Mang may tinh co ban", "Do Thanh Hai", 70000}
    };
    double p = 260000;
    return 0;
}`,
    solutionCode: `#include <bits/stdc++.h>
using namespace std;

struct GiaoTrinh {
    string tenGT, tacGia;
    double giaBia;
};

vector<GiaoTrinh> thuatToanC(vector<GiaoTrinh> d, double p) {
    sort(d.begin(), d.end(), [](const GiaoTrinh &a, const GiaoTrinh &b) {
        return a.giaBia < b.giaBia;
    });
    vector<GiaoTrinh> res;
    double sum = 0;
    for (const auto &gt : d) {
        if (sum + gt.giaBia <= p) {
            sum += gt.giaBia;
            res.push_back(gt);
        } else break;
    }
    return res;
}

string toLowerStr(string s) {
    for (char &c : s) c = (char)tolower((unsigned char)c);
    return s;
}

int charInPat(char c, const string &P) {
    for (int i = (int)P.size() - 2; i >= 0; i--)
        if (P[i] == c) return i;
    return -1;
}

int BMH(const string &T, const string &P) {
    string t = toLowerStr(T), p = toLowerStr(P);
    int n = (int)t.size(), m = (int)p.size();
    if (m == 0 || m > n) return -1;
    int i = m - 1;
    while (i < n) {
        int k = i, j = m - 1;
        while (j >= 0 && t[k] == p[j]) { k--; j--; }
        if (j < 0) return k + 1;
        int pos = charInPat(t[i], p);
        i += (pos < 0) ? m : (m - pos - 1);
    }
    return -1;
}

int main() {
    vector<GiaoTrinh> d = {
        {"Ngon ngu lap trinh Python", "Nguyen Van An", 85000},
        {"Lap trinh co so du lieu", "Tran Thi Binh", 92000},
        {"Cau truc du lieu va giai thuat", "Le Minh Chau", 110000},
        {"Ung dung thuat toan", "An Van Minh", 78000},
        {"Lap trinh huong doi tuong C++", "Pham Quoc Dat", 95000},
        {"Mang may tinh co ban", "Do Thanh Hai", 70000}
    };
    double p = 260000;
    auto chon = thuatToanC(d, p);
    cout << "=== CAU 1: Mua nhieu nhat <= " << fixed << setprecision(0) << p << " ===\\n";
    cout << "So luong: " << chon.size() << "\\n";
    for (const auto &gt : chon)
        cout << "- " << gt.tenGT << " | " << gt.tacGia << " | " << gt.giaBia << "\\n";

    cout << "\\n=== CAU 2: Giao trinh 'lap trinh' (BMH) ===\\n";
    int cnt = 0;
    for (const auto &gt : d) {
        int pos = BMH(gt.tenGT, "lap trinh");
        if (pos != -1) {
            cnt++;
            cout << "- " << gt.tenGT << " (vi tri " << pos << ") | " << gt.tacGia << "\\n";
        }
    }
    cout << "Tong so giao trinh lap trinh: " << cnt << "\\n";
    return 0;
}`,
  },
  {
    id: 'exam-ck-1',
    title: 'Đề Cuối kỳ Mẫu #1 — Chia để trị (2đ) + Tham lam & QHĐ Cái túi (8đ)',
    type: 'Cuối kỳ',
    source: 'Ôn tập ket thuc hoc phan.pdf (Câu 1.3 + Câu 2.3)',
    durationMinutes: 75,
    context:
      'Đề kết thúc học phần theo đúng ma trận 2đ + 8đ của HaUI: Câu 1 kiểm tra Chia để trị trên mảng số thực; Câu 2 kết hợp Tham lam và Quy hoạch động Cái túi 0/1 trên danh sách n >= 8 gói hàng.',
    parts: [
      {
        heading: 'Câu 1 (2.0 điểm) — Chia để trị',
        points: '2.0 điểm',
        items: [
          'Khởi tạo n >= 10 và mảng a gồm n số thực.',
          'Tính tổng tất cả các số dương trong mảng a theo chiến lược Chia để trị (dừng l == r) và hiển thị kết quả.',
        ],
      },
      {
        heading: 'Câu 2 (8.0 điểm) — Tham lam + Quy hoạch động',
        points: '8.0 điểm',
        items: [
          'Khởi tạo n >= 8 gói hàng (khối lượng mi nguyên dương, giá trị vi), số C và giới hạn khối lượng M.',
          'Tham lam: Tính D là số lượng gói hàng nhiều nhất có thể lấy để tổng giá trị ĐÚNG BẰNG C, liệt kê số thứ tự gói đã lấy (nếu có).',
          'Quy hoạch động: Tìm tổng giá trị lớn nhất P mà tổng khối lượng không vượt quá M, hiển thị P và các gói hàng đã lấy.',
        ],
      },
    ],
    rubric: [
      { id: 'r1', label: 'Câu 1: Mảng thực n >= 10 + Chia để trị tổng số dương chuẩn l == r', points: 2 },
      { id: 'r2', label: 'Câu 2a: Tham lam đúng bằng C, xử lý rõ nhánh không có phương án', points: 3.5 },
      { id: 'r3', label: 'Câu 2b: QHĐ Cái túi 0/1 chuẩn + truy vết chính xác gói hàng đạt P', points: 4.5 },
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

struct GoiHang {
    int stt;
    int khoiLuong;
    double giaTri;
};

int main() {
    // Câu 1: mảng thực n >= 10
    // Câu 2: danh sách >= 8 gói hàng
    return 0;
}`,
    solutionCode: `#include <bits/stdc++.h>
using namespace std;

// Cau 1: Chia de tri tinh tong so duong
double tongDuong(double a[], int l, int r) {
    if (l == r) return (a[l] > 0) ? a[l] : 0.0;
    int m = (l + r) / 2;
    return tongDuong(a, l, m) + tongDuong(a, m + 1, r);
}

struct GoiHang {
    int stt;
    int khoiLuong;
    double giaTri;
};

// Cau 2a: Tham lam lay nhieu goi nhat de tong gia tri == C
bool thamLamBangC(vector<GoiHang> ds, double C, vector<GoiHang> &chon) {
    sort(ds.begin(), ds.end(), [](const GoiHang &a, const GoiHang &b) {
        return a.giaTri < b.giaTri;
    });
    chon.clear();
    double rem = C;
    for (const auto &g : ds) {
        if (g.giaTri <= rem) {
            rem -= g.giaTri;
            chon.push_back(g);
        }
    }
    if (rem != 0) { chon.clear(); return false; }
    return true;
}

// Cau 2b: QHD Cai tui 0/1
double qhdCaiTui(const vector<GoiHang> &ds, int M, vector<GoiHang> &chon) {
    int n = (int)ds.size();
    vector<vector<double>> F(n + 1, vector<double>(M + 1, 0.0));
    for (int i = 1; i <= n; i++) {
        for (int j = 0; j <= M; j++) {
            F[i][j] = F[i - 1][j];
            if (ds[i - 1].khoiLuong <= j) {
                double cand = F[i - 1][j - ds[i - 1].khoiLuong] + ds[i - 1].giaTri;
                if (cand > F[i][j]) F[i][j] = cand;
            }
        }
    }
    chon.clear();
    int i = n, j = M;
    while (i > 0) {
        if (F[i][j] != F[i - 1][j]) {
            chon.push_back(ds[i - 1]);
            j -= ds[i - 1].khoiLuong;
        }
        i--;
    }
    return F[n][M];
}

int main() {
    double a[10] = {-2.5, 3.5, 4.0, -1.2, 6.5, 0.0, -8.1, 2.0, 5.5, -0.5};
    cout << "Cau 1 - Tong so duong: " << tongDuong(a, 0, 9) << "\\n\\n";

    vector<GoiHang> ds = {
        {1, 3, 100}, {2, 4, 150}, {3, 2, 80}, {4, 5, 200},
        {5, 6, 260}, {6, 1, 50},  {7, 3, 120}, {8, 4, 170}
    };
    double C = 230;
    int M = 10;

    vector<GoiHang> chonTL;
    cout << "Cau 2a - Tham lam bang C = " << C << ":\\n";
    if (thamLamBangC(ds, C, chonTL)) {
        cout << "D = " << chonTL.size() << " goi: ";
        for (const auto &g : chonTL) cout << "#" << g.stt << "(" << g.giaTri << ") ";
        cout << "\\n";
    } else cout << "Khong co phuong an!\\n";

    vector<GoiHang> chonDP;
    double P = qhdCaiTui(ds, M, chonDP);
    cout << "\\nCau 2b - QHD (M = " << M << ") -> P max = " << P << ":\\n";
    for (const auto &g : chonDP)
        cout << "- Goi #" << g.stt << " | KL: " << g.khoiLuong << " | Gia tri: " << g.giaTri << "\\n";
    return 0;
}`,
  },
  {
    id: 'exam-ck-2',
    title: 'Đề Cuối kỳ Mẫu #2 — Lớp học phần (Tham lam + QHĐ + Z-Algo)',
    type: 'Cuối kỳ',
    source: 'Ôn tập thi kết thúc học phần.docx (Bài 1 + Bài 2)',
    durationMinutes: 75,
    context:
      'Kết hợp 4 chiến lược trọng tâm nhất học phần: Chia để trị tìm min > k, Tham lam chọn ít lớp nhất > n, Quy hoạch động ghép lớp tối ưu số học sinh nữ vào phòng k chỗ, và Thuật toán Z lọc lớp ngành CNTT ("it").',
    parts: [
      {
        heading: 'Bài 1 (2.0 điểm) — Chia để trị',
        points: '2.0 điểm',
        items: [
          'Khởi tạo k và mảng gồm ít nhất 15 số nguyên. Tìm số nhỏ nhất m trong mảng sao cho m > k bằng Chia để trị.',
        ],
      },
      {
        heading: 'Bài 2 (8.0 điểm) — Danh sách Lớp học phần',
        points: '8.0 điểm',
        items: [
          'Khởi tạo 7–10 lớp học phần (mã lớp, số HS, số HS nữ) sắp giảm dần theo số học sinh.',
          'Tham lam: Cần lấy ít nhất bao nhiêu lớp để tổng số học sinh LỚN HƠN m.',
          'Quy hoạch động: Ghép lớp vào phòng k chỗ ngồi để tổng số HS ≤ k mà tổng số HS nữ lớn nhất.',
          'Thuật toán Z: Hiển thị các lớp ngành CNTT (mã lớp chứa "it", không phân biệt hoa/thường).',
        ],
      },
    ],
    rubric: [
      { id: 'r1', label: 'Bài 1: Chia để trị chuẩn l == r, xử lý nhánh không có số > k', points: 2 },
      { id: 'r2', label: 'Bài 2a (Tham lam): Lấy ít lớp nhất tổng > m (điều kiện sum <= m)', points: 2.5 },
      { id: 'r3', label: 'Bài 2b (QHĐ): Cái túi 0/1 tối ưu số HS nữ + truy vết', points: 3 },
      { id: 'r4', label: 'Bài 2c (Z-algo): Không bị lỗi z[i - 1], lọc chuẩn mã "IT"/"it"', points: 2.5 },
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

struct LopHP {
    string maLop;
    int soHS;
    int soHSNu;
};

int main() {
    vector<LopHP> d = {
        {"IT6041", 60, 12},
        {"IT6082", 52, 10},
        {"KT6055", 45, 28},
        {"TDH615", 43, 7},
        {"DL4421", 40, 26},
        {"TM1234", 32, 18},
        {"IT6789", 25, 6}
    };
    return 0;
}`,
    solutionCode: `#include <bits/stdc++.h>
using namespace std;

int minGreaterK(int a[], int l, int r, int k) {
    if (l == r) return (a[l] > k) ? a[l] : INT_MAX;
    int m = (l + r) / 2;
    return min(minGreaterK(a, l, m, k), minGreaterK(a, m + 1, r, k));
}

struct LopHP {
    string maLop;
    int soHS, soHSNu;
};

int thamLamItLopNhat(const vector<LopHP> &d, int target) {
    int sum = 0, cnt = 0;
    for (const auto &lop : d) {
        if (sum <= target) {
            sum += lop.soHS;
            cnt++;
        } else break;
    }
    return (sum > target) ? cnt : -1;
}

int qhdGhepLop(const vector<LopHP> &d, int k, vector<LopHP> &chon) {
    int n = (int)d.size();
    vector<vector<int>> F(n + 1, vector<int>(k + 1, 0));
    for (int i = 1; i <= n; i++) {
        for (int j = 0; j <= k; j++) {
            F[i][j] = F[i - 1][j];
            if (d[i - 1].soHS <= j)
                F[i][j] = max(F[i][j], F[i - 1][j - d[i - 1].soHS] + d[i - 1].soHSNu);
        }
    }
    chon.clear();
    int i = n, j = k;
    while (i > 0) {
        if (F[i][j] != F[i - 1][j]) {
            chon.push_back(d[i - 1]);
            j -= d[i - 1].soHS;
        }
        i--;
    }
    return F[n][k];
}

string toLowerStr(string s) {
    for (char &c : s) c = (char)tolower((unsigned char)c);
    return s;
}

bool zContains(const string &T, const string &P) {
    string s = toLowerStr(P) + "$" + toLowerStr(T);
    int n = (int)s.size(), m = (int)P.size(), l = 0, r = 0;
    vector<int> z(n, 0);
    for (int i = 1; i < n; i++) {
        if (i > r) {
            l = r = i;
            while (r < n && s[r - l] == s[r]) r++;
            z[i] = r - l; r--;
        } else if (z[i - l] < r - i + 1) {
            z[i] = z[i - l];
        } else {
            l = i;
            while (r < n && s[r - l] == s[r]) r++;
            z[i] = r - l; r--;
        }
        if (i > m && z[i] == m) return true;
    }
    return false;
}

int main() {
    int a[15] = {12, 4, 25, 8, 19, 3, 15, 22, 9, 31, 6, 14, 18, 2, 27};
    int kVal = 15;
    int ans1 = minGreaterK(a, 0, 14, kVal);
    cout << "Bai 1 - So nho nhat > " << kVal << ": " << (ans1 == INT_MAX ? -1 : ans1) << "\\n\\n";

    vector<LopHP> d = {
        {"IT6041", 60, 12}, {"IT6082", 52, 10}, {"KT6055", 45, 28},
        {"TDH615", 43, 7},  {"DL4421", 40, 26}, {"TM1234", 32, 18}, {"IT6789", 25, 6}
    };
    cout << "Bai 2a - So lop it nhat > 110 HS: " << thamLamItLopNhat(d, 110) << "\\n";

    vector<LopHP> chon;
    int maxNu = qhdGhepLop(d, 120, chon);
    cout << "Bai 2b - Phong 120 cho -> Max HS nu = " << maxNu << ":\\n";
    for (const auto &l : chon) cout << "- " << l.maLop << " (" << l.soHS << " HS, " << l.soHSNu << " nu)\\n";

    cout << "Bai 2c - Cac lop CNTT (chua 'it'):\\n";
    for (const auto &l : d)
        if (zContains(l.maLop, "it")) cout << "- " << l.maLop << "\\n";
    return 0;
}`,
  },
];
