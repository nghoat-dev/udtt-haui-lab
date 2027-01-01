import { TheoryChapter } from '../types';

export const THEORY_CHAPTERS: TheoryChapter[] = [
  {
    id: 'foundation',
    number: 'Chương 1',
    title: 'Thuật toán, Độ phức tạp & Sắp xếp cơ bản',
    shortTitle: 'Độ phức tạp & Sắp xếp',
    sourceLabel: 'Bai 01 Thuat toan va cau truc du lieu.pdf',
    examWeight: 'Nền tảng bắt buộc (10%)',
    overview:
      'Làm quen với cách đánh giá thời gian chạy thuật toán bằng ký hiệu tiệm cận (O, Θ, Ω), Định lý thợ (Master Theorem) và so sánh 6 thuật toán sắp xếp cốt lõi cùng các cấu trúc dữ liệu C++ (struct, vector, stack, queue).',
    sections: [
      {
        heading: '1.1. Tiến hóa độ phức tạp qua Bài toán Dãy con có tổng lớn nhất',
        points: [
          'Duyệt trực tiếp 3 vòng lặp (algo1): kiểm tra mọi cặp (i, j) và cộng dồn k = i..j → O(n³).',
          'Cải tiến tích lũy tổng (algo2): tận dụng tổng s(i, j) = s(i, j-1) + a[j] → O(n²).',
          'Chia để trị (algo3): chia đôi dãy, lấy max(nửa trái, nửa phải, vắt ngang giữa) → O(n log n).',
          'Quy hoạch động / Kadane (algo4): s[i] = max(s[i-1] + a[i], a[i]) → O(n) — tối ưu nhất.',
        ],
        formula: 's[0] = a[0];  s[i] = max(s[i - 1] + a[i], a[i])',
        complexity: 'O(n³) → O(n²) → O(n log n) → O(n)',
      },
      {
        heading: '1.2. Ký hiệu tiệm cận & Định lý thợ (Master Theorem)',
        points: [
          'O(g(n)): cận trên tiệm cận — thời gian xấu nhất không vượt quá c·g(n).',
          'Ω(g(n)): cận dưới tiệm cận — thời gian ít nhất bằng c·g(n).',
          'Θ(g(n)): cận chặt — vừa là O(g(n)) vừa là Ω(g(n)).',
          'Định lý thợ cho hệ thức T(n) = a·T(n/b) + c·n^k (a ≥ 1, b > 1, c > 0):',
          '• Nếu a > b^k ⇒ T(n) = Θ(n^(log_b a))',
          '• Nếu a = b^k ⇒ T(n) = Θ(n^k · log n)',
          '• Nếu a < b^k ⇒ T(n) = Θ(n^k)',
        ],
        formula: 'T(n) = aT(n/b) + c·n^k',
        complexity: 'Ví dụ: 2T(n/2) + n → Θ(n log n); T(n/2) + 1 → Θ(log n)',
      },
      {
        heading: '1.3. So sánh các thuật toán sắp xếp',
        points: [
          'Nhóm O(n²): Insertion Sort (ổn định, tại chỗ), Selection Sort (không ổn định, tại chỗ), Bubble Sort (ổn định, tại chỗ).',
          'Nhóm O(n log n): Merge Sort (ổn định, cần O(n) bộ nhớ phụ), Quick Sort (trung bình O(n log n), xấu nhất O(n²)), Heap Sort (luôn O(n log n), tại chỗ O(1)).',
          'Trong đề HaUI, khi yêu cầu sắp xếp O(n log n) cho danh sách struct, Merge Sort hoặc Quick Sort là lựa chọn chuẩn nhất.',
        ],
        complexity: 'O(n²) vs O(n log n)',
      },
    ],
    templates: [
      {
        title: 'Quick Sort (Sắp xếp phân đoạn — Slide Bài 01)',
        description: 'Chọn chốt giữa mid = (left + right)/2, phân hoạch và gọi đệ quy 2 đoạn.',
        code: `void quickSort(int a[], int left, int right) {
    if (left < right) {
        int mid = (left + right) / 2;
        int pivot = a[mid];
        int i = left, j = right;
        do {
            while (a[i] < pivot) i++;
            while (a[j] > pivot) j--;
            if (i <= j) {
                swap(a[i], a[j]);
                i++; j--;
            }
        } while (i <= j);
        quickSort(a, left, j);
        quickSort(a, i, right);
    }
}`,
      },
      {
        title: 'Kadane — Tổng dãy con liên tiếp lớn nhất O(n)',
        description: 'Thuật toán tối ưu nhất trong 4 cách giải ở Slide Bài 01.',
        code: `long long maxSubarraySum(long long a[], int n) {
    long long best = a[0], cur = a[0];
    for (int i = 1; i < n; i++) {
        cur = (cur > 0) ? (cur + a[i]) : a[i];
        best = max(best, cur);
    }
    return best;
}`,
      },
    ],
    pitfalls: [
      'Không nhầm O (cận trên) với Θ (cận chặt): 10n² - 3n = Θ(n²) = O(n³) = Ω(n).',
      'Khi dùng Quick Sort cho mảng struct, nhớ so sánh đúng trường khóa (ví dụ a[i].diemTK > pivot để sắp giảm dần).',
    ],
  },
  {
    id: 'generation',
    number: 'Chương 2',
    title: 'Bài toán Liệt kê & Phương pháp Sinh',
    shortTitle: 'Phương pháp Sinh',
    sourceLabel: 'Bai 02 De quy Quay lui Chia de trị p01.pdf',
    examWeight: 'Rất hay ra ở TX1 (30%)',
    overview:
      'Phương pháp sinh liệt kê mọi cấu hình tổ hợp theo thứ tự từ điển mà không dùng đệ quy: khởi tạo cấu hình đầu tiên, lặp lại việc in cấu hình hiện tại và sinh cấu hình kế tiếp "vừa đủ lớn hơn" cho tới cấu hình cuối.',
    sections: [
      {
        heading: '2.1. Công thức Đại số Tổ hợp cần nhớ',
        points: [
          'Chỉnh hợp lặp chập k của n phần tử: n^k (VD: dãy nhị phân độ dài n có 2^n cấu hình).',
          'Chỉnh hợp không lặp chập k của n phần tử: P(n, k) = n! / (n - k)!',
          'Hoán vị n phần tử (k = n): n! (VD: xếp 6 sinh viên vào 6 ghế có 6! = 720 cách).',
          'Tổ hợp chập k của n phần tử: C(n, k) = n! / [k!(n - k)!] (VD: chọn 4 từ 6 SV có C(6,4) = 15 cách).',
        ],
      },
      {
        heading: '2.2. Quy tắc sinh kế tiếp cho 3 dạng chuẩn',
        points: [
          'Sinh nhị phân: Đầu = 00..0, Cuối = 11..1. Duyệt từ n về 1 tìm x[i] == 0 → đặt x[i] = 1 và gán x[i+1..n] = 0.',
          'Sinh tổ hợp chập k: Đầu = {1, 2, .., k}, Cuối = {n-k+1, .., n}. Duyệt từ k về 1 tìm x[i] < n - k + i → tăng x[i]++ và đặt x[j] = x[j-1] + 1 cho j = i+1..k.',
          'Sinh hoán vị n phần tử: Đầu = {1, 2, .., n}, Cuối = {n, .., 1}. Tìm i lớn nhất có x[i] < x[i+1]; tìm k cuối cùng có x[k] > x[i]; đổi chỗ x[i] ↔ x[k]; đảo ngược đoạn x[i+1..n].',
        ],
        complexity: 'O(n · số cấu hình)',
      },
    ],
    templates: [
      {
        title: 'Sinh Tổ hợp chập k của n (Áp dụng chọn k phần tử từ struct)',
        description: 'Thay cout << x[i] bằng cout << ds[x[i] - 1].ten khi áp dụng cho mảng struct 0-indexed.',
        code: `void sinhToHop(int n, int k) {
    vector<int> x(k + 1);
    for (int i = 1; i <= k; i++) x[i] = i;
    int i;
    do {
        for (int j = 1; j <= k; j++) cout << x[j] << " ";
        cout << "\\n";
        i = k;
        while (i > 0 && x[i] == n - k + i) i--;
        if (i > 0) {
            x[i]++;
            for (int j = i + 1; j <= k; j++)
                x[j] = x[j - 1] + 1;
        }
    } while (i > 0);
}`,
      },
      {
        title: 'Sinh Hoán vị n phần tử (Xếp n đối tượng vào n vị trí)',
        description: 'Chuẩn theo Slide Bài 02 p01 — dùng cho bài xếp máy tính, xếp ghế, giao công việc.',
        code: `void sinhHoanVi(int n) {
    vector<int> x(n + 1);
    for (int i = 1; i <= n; i++) x[i] = i;
    int i;
    do {
        for (int j = 1; j <= n; j++) cout << x[j] << " ";
        cout << "\\n";
        i = n - 1;
        while (i > 0 && x[i] > x[i + 1]) i--;
        if (i > 0) {
            int k = n;
            while (x[k] < x[i]) k--;
            swap(x[i], x[k]);
            int l = i + 1, r = n;
            while (l < r) swap(x[l++], x[r--]);
        }
    } while (i > 0);
}`,
      },
    ],
    pitfalls: [
      'Cẩn thận chỉ số 1-based của mảng cấu hình x[1..k] khi ánh xạ sang mảng struct 0-based: luôn lấy ds[x[j] - 1]!',
      'Đừng quên kiểm tra i > 0 trước khi gọi next_config, tránh ghi đè x[0].',
    ],
  },
  {
    id: 'recursion-backtrack',
    number: 'Chương 3',
    title: 'Đệ quy, Khử đệ quy & Chiến lược Quay lui',
    shortTitle: 'Đệ quy & Quay lui',
    sourceLabel: 'ontapUDTT.docx (Dạng 2–3) & BTTH 1, 2',
    examWeight: 'Trọng tâm TX1 + Câu 1 Cuối kỳ',
    overview:
      'Bao phủ toàn bộ phần Đệ quy (cơ bản, có nhớ, loang miền liên thông), Khử đệ quy bằng vòng lặp / Stack (Tháp Hà Nội, QuickSort) và Chiến lược Quay lui (Backtracking) cho bài toán liệt kê tổ hợp, hoán vị, Tám hậu, Mã đi tuần.',
    sections: [
      {
        heading: '3.1. Đệ quy, Đệ quy có nhớ & Khử đệ quy',
        points: [
          'Mọi hàm đệ quy gồm 2 phần: Phần neo (điều kiện dừng) và Phần đệ quy (gọi lại với kích thước nhỏ hơn).',
          'Đệ quy có nhớ (Memoization): lưu kết quả đã tính vào mảng memo[] (VD: Fibonacci, C(k, n)) để hạ từ O(2^n) xuống O(n) hoặc O(n·k).',
          'Thuật toán Loang (DFS trên ma trận 2D): đánh dấu ô đã thăm flag[i][j] = true và loang 4 hướng lên/xuống/trái/phải cùng giá trị để đếm miền liên thông.',
          'Khử đệ quy Tháp Hà Nội: dùng Stack lưu cấu trúc Call{n, a, b, c}, đẩy 3 lời gọi theo THỨ TỰ NGƯỢC lại (do LIFO).',
        ],
      },
      {
        heading: '3.2. Chiến lược Quay lui (Backtracking)',
        points: [
          'Xây dựng từng thành phần x[k] của nghiệm từ k = 1..m; nếu nhánh hiện tại hợp lệ thì đi sâu Try(k + 1), khi quay về phải HOÀN TRẢ trạng thái đánh dấu.',
          'Quay lui Hoán vị: dùng mảng đánh dấu dd[1..n] (đặt dd[i] = 1 trước khi gọi Try(k+1), trả dd[i] = 0 sau khi quay về).',
          'Quay lui Tổ hợp chập k: không cần mảng dd[], chỉ cần cho ứng viên i chạy từ x[k - 1] + 1 đến n - m + k (với x[0] = 0).',
          'Tám hậu (N-Queens): kiểm tra an toàn cột và 2 đường chéo bằng a[j] == i || abs(j - k) == abs(a[j] - i).',
        ],
      },
    ],
    templates: [
      {
        title: 'Quay lui Liệt kê Tổ hợp chập k của n (Chuẩn TX1 — Chuyến bay / Công việc)',
        description: 'Gọn, sạch, không trùng lặp và giữ đúng thứ tự tăng dần.',
        code: `int x[100], n = 6, k = 4, dem = 0;

void TryToHop(int i) {
    for (int j = x[i - 1] + 1; j <= n - k + i; j++) {
        x[i] = j;
        if (i == k) {
            dem++;
            for (int t = 1; t <= k; t++) cout << x[t] << " ";
            cout << "\\n";
        } else {
            TryToHop(i + 1);
        }
    }
}
// Trong main(): x[0] = 0; TryToHop(1);`,
      },
      {
        title: 'Quay lui Liệt kê Hoán vị (Chuẩn TX1 — Xếp n máy in lên n bàn)',
        description: 'Nhớ trả trạng thái dd[j] = 0 sau lệnh gọi đệ quy.',
        code: `int x[100], dd[100] = {0}, n = 5, dem = 0;

void TryHoanVi(int i) {
    for (int j = 1; j <= n; j++) {
        if (!dd[j]) {
            x[i] = j;
            if (i == n) {
                dem++;
                for (int t = 1; t <= n; t++) cout << x[t] << " ";
                cout << "\\n";
            } else {
                dd[j] = 1;
                TryHoanVi(i + 1);
                dd[j] = 0;
            }
        }
    }
}`,
      },
    ],
    pitfalls: [
      'Trong Quay lui Hoán vị, quên dòng dd[j] = 0 sẽ chỉ in ra đúng 1 cấu hình duy nhất!',
      'Trong Khử đệ quy Tháp Hà Nội dùng Stack, phải push bước 3 (B→C) trước, rồi bước 2 (1 đĩa A→C), rồi bước 1 (A→B) sau cùng để bước 1 được pop ra chạy đầu tiên.',
    ],
  },
  {
    id: 'divide-conquer',
    number: 'Chương 4',
    title: 'Chiến lược Chia để trị (Divide & Conquer)',
    shortTitle: 'Chia để trị',
    sourceLabel: 'Bai 02 p04.pdf & BTTH 3, BTTH 4',
    examWeight: 'Chắc chắn có ở TX1 + Câu 1 Cuối kỳ',
    overview:
      'Chiến lược top-down gồm 3 bước: Chia bài toán thành các bài toán con cùng dạng kích thước nhỏ hơn → Trị đệ quy các bài toán con → Tổng hợp kết quả.',
    sections: [
      {
        heading: '4.1. Quy tắc 3 bước & Điều kiện dừng chuẩn HaUI',
        points: [
          'Bước 1 (Chia): Tính chỉ số giữa m = (l + r) / 2 để tách mảng [l..r] thành [l..m] và [m+1..r].',
          'Bước 2 (Trị): Gọi đệ quy xử lý nửa trái [l..m] và nửa phải [m+1..r].',
          'Bước 3 (Tổng hợp): Cộng tổng, cộng đếm, lấy min/max hoặc trộn (Merge) kết quả 2 nửa.',
          'QUAN TRỌNG Ở HaUI: Trường hợp cơ sở trên mảng PHẢI viết if (l == r) (dừng khi mảng còn 1 phần tử). Viết if (l >= r) có thể bị trừ 0.5 điểm ở bài TX1!',
        ],
        complexity: 'Tìm kiếm nhị phân & aⁿ: O(log n) | Merge Sort: O(n log n) | Tổng/Max/Đếm: O(n)',
      },
      {
        heading: '4.2. Các dạng bài Chia để trị hay ra thi',
        points: [
          'Tính tổng tất cả phần tử / tổng số dương / đếm đối tượng thỏa điều kiện (VD: máy in màu giảm giá, công việc ≤ 30 phút).',
          'Tìm giá trị lớn nhất / nhỏ nhất / số chẵn nhỏ nhất / số nhỏ nhất m > k.',
          'Tìm kiếm nhị phân & Tìm vị trí chèn đối tượng mới vào danh sách đã sắp xếp.',
          'Tính lũy thừa nhanh a^n: chia đôi số mũ n/2.',
          'Sắp xếp trộn (Merge Sort).',
        ],
      },
    ],
    templates: [
      {
        title: 'Khung Chia để trị chuẩn HaUI (Tổng / Đếm / Tìm Min)',
        description: 'Dùng đúng điều kiện dừng l == r để đạt tối đa điểm TX1 & Cuối kỳ.',
        code: `// 1. Tính tổng số dương trong mảng thực [l..r]
double tongDuong(double a[], int l, int r) {
    if (l == r) return (a[l] > 0) ? a[l] : 0.0;
    int m = (l + r) / 2;
    return tongDuong(a, l, m) + tongDuong(a, m + 1, r);
}

// 2. Tìm số nhỏ nhất > k bằng Chia để trị (Bài 1 Ôn tập cuối kỳ)
int minGreaterThanK(int a[], int l, int r, int k) {
    if (l == r) return (a[l] > k) ? a[l] : INT_MAX;
    int m = (l + r) / 2;
    return min(minGreaterThanK(a, l, m, k),
               minGreaterThanK(a, m + 1, r, k));
}`,
        warning: 'Lưu ý HaUI: Luôn kiểm tra kết quả trả về khác INT_MAX (có tồn tại số > k) trước khi in!',
      },
      {
        title: 'Tìm kiếm nhị phân & Vị trí chèn vào danh sách đã sắp tăng',
        description: 'Trả về chỉ số đầu tiên có a[pos] >= x (0-indexed), không thiếu từ khóa return.',
        code: `int findInsertPos(const string a[], int l, int r, const string &target) {
    if (l > r) return l;
    int m = l + (r - l) / 2;
    if (a[m] <= target)
        return findInsertPos(a, m + 1, r, target);
    return findInsertPos(a, l, m - 1, target);
}`,
      },
    ],
    pitfalls: [
      'Tuyệt đối không quên từ khóa return ở nhánh đệ quy bên trái (lỗi thật trong file OnTap_CuoiKy/bai3.cpp!).',
      'Khi tìm số chẵn nhỏ nhất hoặc min > k, nếu phần tử ở lá l == r không thỏa điều kiện phải trả về giá trị lính canh (INT_MAX) chứ không trả về 0!',
    ],
  },
  {
    id: 'greedy',
    number: 'Chương 5',
    title: 'Chiến lược Tham lam (Greedy Algorithm)',
    shortTitle: 'Chiến lược Tham lam',
    sourceLabel: 'Bai 03 Chien luoc tham lam.pdf & BTTH 5, 8',
    examWeight: 'Gần như 100% có ở TX2 & Cuối kỳ',
    overview:
      'Tại mỗi bước chọn ứng viên tốt nhất theo tiêu chuẩn cục bộ mà không xét lại quyết định trước đó. Cho nghiệm tối ưu toàn cục khi bài toán có tính chất chọn tham lam (Greedy-choice) và cấu trúc con tối ưu (Optimal substructure).',
    sections: [
      {
        heading: '5.1. Bảng nhận diện nhanh 4 dạng Tham lam HaUI',
        points: [
          'Dạng A — Mua / lấy NHIỀU NHẤT không vượt quá C (Chiết nước, Mua quạt bàn, Mua giáo trình): Sắp TĂNG DẦN theo giá/dung tích → lấy dần khi sum + a[i] ≤ C.',
          'Dạng B — Lấy ÍT NHẤT để tổng > C (hoặc ≥ C) (Vận tải 1, Lớp học phần, Quạt bàn): Sắp GIẢM DẦN theo giá/tải trọng/số HS → lấy dần khi sum ≤ C.',
          'Dạng C — Lấy ÍT NHẤT (hoặc NHIỀU NHẤT) để tổng ĐÚNG BẰNG C (Coin Changing, Bán máy tính, Mua can rượu vừa hết tiền m): Sắp giảm dần (ít nhất) hoặc tăng dần (nhiều nhất), cuối vòng lặp PHẢI kiểm tra remaining == 0 để báo "không có phương án" nếu không khớp!',
          'Dạng D — Interval Scheduling (Xếp lịch công việc / hội thảo nhiều nhất): BẮT BUỘC sắp TĂNG DẦN theo thời gian kết thúc f[i], chọn công việc có s[i] ≥ last_finish.',
        ],
        complexity: 'O(n log n) cho bước sắp xếp + O(n) duyệt chọn',
      },
    ],
    templates: [
      {
        title: 'Tham lam: Chọn NHIỀU NHẤT không vượt quá C (Chiết nước / Mua giáo trình)',
        description: 'Trả về số lượng và danh sách các phần tử đã chọn (đã sắp tăng dần).',
        code: `// Giả sử mảng a[] đã được sắp xếp tăng dần theo giá trị
int greedyMaxCount(double a[], int n, double C, vector<double> &chosen, double &total) {
    total = 0;
    chosen.clear();
    for (int i = 0; i < n; i++) {
        if (total + a[i] <= C) {
            total += a[i];
            chosen.push_back(a[i]);
        } else break;
    }
    return (int)chosen.size();
}`,
      },
      {
        title: 'Tham lam: Interval Scheduling (Xếp lịch nhiều hội thảo/công việc nhất)',
        description: 'Sắp xếp tăng dần theo thời gian kết thúc f trước khi duyệt.',
        code: `struct HoiThao {
    string chuDe;
    double batDau, ketThuc;
};

vector<HoiThao> xepLich(vector<HoiThao> ds) {
    sort(ds.begin(), ds.end(), [](const HoiThao &a, const HoiThao &b) {
        return a.ketThuc < b.ketThuc;
    });
    vector<HoiThao> res;
    double lastEnd = -1e9;
    for (const auto &ht : ds) {
        if (ht.batDau >= lastEnd) {
            res.push_back(ht);
            lastEnd = ht.ketThuc;
        }
    }
    return res;
}`,
      },
    ],
    pitfalls: [
      'Với bài "lớn hơn C" (strictly > C), điều kiện tiếp tục lấy là sum <= C (khi sum == C vẫn chưa đủ, phải lấy thêm 1 phần tử!). Nếu duyệt hết mảng mà sum <= C thì báo KHÔNG CÓ PHƯƠNG ÁN.',
      'Với Interval Scheduling, lỗi phổ biến nhất là sắp theo thời gian bắt đầu s[i] hoặc độ dài f[i] - s[i] — cả hai đều SAI! Bắt buộc sắp theo thời gian KẾT THÚC f[i] tăng dần.',
    ],
  },
  {
    id: 'dp',
    number: 'Chương 6',
    title: 'Chiến lược Quy hoạch động (Dynamic Programming)',
    shortTitle: 'Quy hoạch động',
    sourceLabel: 'Bai 04 Chien luoc quy hoach dong.pdf & BTTH 8',
    examWeight: 'Trọng tâm 4–5đ ở TX2 & Cuối kỳ',
    overview:
      'Thay mô hình top-down bằng bottom-up: giải bài toán cơ sở nhỏ nhất, lưu kết quả vào bảng phương án để tính dần lên bài toán lớn bằng công thức truy hồi, sau đó truy vết ngược để tìm tập nghiệm.',
    sections: [
      {
        heading: '6.1. Quy trình 5 bước giải mọi bài QHĐ',
        points: [
          'Bước 1: Xác định hàm mục tiêu / ý nghĩa ô trong bảng phương án (VD: F[i][j]).',
          'Bước 2: Xác định bài toán cơ sở (hàng 0, cột 0).',
          'Bước 3: Thiết lập công thức truy hồi (chọn hay không chọn đối tượng thứ i).',
          'Bước 4: Tính bảng phương án từ nhỏ đến lớn (và viết hàm in bảng nếu đề TX2 yêu cầu!).',
          'Bước 5: Truy vết ngược từ ô kết quả F[n][s] để lấy chính xác danh sách đối tượng được chọn.',
        ],
      },
      {
        heading: '6.2. 4 bài toán tủ của HaUI',
        points: [
          'Bài toán Cái túi 0/1 (QUAN TRỌNG NHẤT): F[i][j] = max(F[i-1][j], F[i-1][j - w[i]] + v[i]) nếu w[i] ≤ j. Truy vết: nếu F[i][j] != F[i-1][j] thì chọn đồ i và giảm j -= w[i].',
          'Phân tích số n thành tổng các số ≤ m: f[i][j] = f[i-1][j] + (i ≤ j ? f[i][j-i] : 0).',
          'Dãy con đơn điệu tăng dài nhất (LIS): thêm a[0] = -INF, a[n+1] = +INF; L[i] = max(L[j]) + 1 với j > i và a[j] > a[i]; lưu T[i] = jmax để truy vết.',
          'Bài toán cắm hoa: L[i][j] = max(L[i][j-1], L[i-1][j-1] + v[i][j]) với i < j.',
        ],
        formula: 'F[i][j] = max(F[i-1][j], F[i-1][j - w[i]] + v[i])',
        complexity: 'Cái túi 0/1: O(n · s) thời gian & bộ nhớ',
      },
    ],
    templates: [
      {
        title: 'Bài toán Cái túi 0/1 Đầy đủ (Tính bảng + In bảng phương án + Truy vết)',
        description: 'Áp dụng trực tiếp cho Can rượu (TX2), Điện thoại (BTTH 8), Lớp học phần & Gói hàng (Cuối kỳ).',
        code: `struct Item {
    string ten;
    int w;      // dung tích / kích thước / số học sinh (số nguyên!)
    double v;   // giá trị / giá bán / số HS nữ
};

// F có kích thước (n+1) x (S+1), mảng items 0-indexed -> món thứ i là items[i-1]
double knapsack01(const vector<Item> &items, int S,
                  vector<vector<double>> &F, vector<Item> &chosen) {
    int n = (int)items.size();
    F.assign(n + 1, vector<double>(S + 1, 0.0));

    for (int i = 1; i <= n; i++) {
        for (int j = 0; j <= S; j++) {
            F[i][j] = F[i - 1][j];
            if (items[i - 1].w <= j) {
                double take = F[i - 1][j - items[i - 1].w] + items[i - 1].v;
                if (take > F[i][j]) F[i][j] = take;
            }
        }
    }

    // Truy vết ngược từ F[n][S]
    chosen.clear();
    int i = n, j = S;
    while (i > 0) {
        if (F[i][j] != F[i - 1][j]) {
            chosen.push_back(items[i - 1]);
            j -= items[i - 1].w;
        }
        i--;
    }
    return F[n][S];
}`,
        warning: 'Trọng lượng / dung tích w dùng làm chỉ số cột j nên phải là số nguyên không âm.',
      },
    ],
    pitfalls: [
      'Đừng chép mục "Bài toán cái túi" trong ontapUDTT.docx (trang 28–29) vì file đó dán nhầm code Tham lam!',
      'Khi mảng struct là 0-indexed (0..n-1) còn bảng DP là 1-indexed (1..n), nhớ dùng items[i - 1] ở cả vòng tính bảng lẫn vòng truy vết!',
    ],
  },
  {
    id: 'string',
    number: 'Chương 7',
    title: 'Các thuật toán Xử lý Xâu ký tự',
    shortTitle: 'Xử lý Xâu (BMH, Z, LCS)',
    sourceLabel: 'Bai 05 Thuat toan xư ly xau ky tu.pdf & BTTH 7, 8',
    examWeight: 'Trọng tâm 4đ ở TX2 & Cuối kỳ',
    overview:
      'Giải quyết bài toán tìm kiếm xâu con hiệu quả bằng Boyer-Moore-Horspool (BMH), Thuật toán Z (tuyến tính O(n+m)) và bài toán Xâu con chung dài nhất (LCS bằng Quy hoạch động).',
    sections: [
      {
        heading: '7.1. Thuật toán Boyer-Moore-Horspool (BMH)',
        points: [
          'Đặt mẫu P độ dài m khớp từ vị trí cuối khung i = m - 1 trên văn bản T độ dài n.',
          'So sánh ngược từ phải sang trái: T[k] với P[j] (k giảm từ i, j giảm từ m - 1).',
          'Nếu j < 0 → tìm thấy P tại vị trí k + 1.',
          'Nếu lệch → xét ký tự T[i] (ký tự cuối khung trên T), tìm vị trí xuất hiện cuối cùng pos của T[i] trong P[0..m-2]: nếu không có thì nhảy i += m, ngược lại nhảy i += m - pos - 1.',
        ],
        complexity: 'Trung bình nhanh hơn O(n) (nhảy cóc), xấu nhất O(n·m)',
      },
      {
        heading: '7.2. Thuật toán Z (Z-Algorithm)',
        points: [
          'Tạo xâu ghép S = P + "$" + T (với "$" không xuất hiện trong P và T).',
          'Mảng Z[i] là độ dài tiền tố dài nhất bắt đầu tại i trùng với phần đầu của S.',
          'Duy trì đoạn [l, r] có r lớn nhất thỏa S[l..r] == S[0..r-l] để tận dụng lại giá trị Z[i - l].',
          'Tại mọi vị trí i > |P| mà Z[i] == |P| → P xuất hiện trong T tại vị trí i - |P| - 1.',
        ],
        complexity: 'O(|P| + |T|) tuyến tính trong mọi trường hợp',
      },
      {
        heading: '7.3. Xâu con chung dài nhất (LCS — Quy hoạch động)',
        points: [
          'Khác với xâu con liên tiếp, xâu con trong LCS chỉ cần giữ nguyên thứ tự (có thể xóa bớt ký tự).',
          'Công thức: L[i][j] = L[i-1][j-1] + 1 nếu A[i-1] == B[j-1]; ngược lại max(L[i-1][j], L[i][j-1]).',
          'Truy vết ngược từ (len(A), len(B)) để dựng lại xâu con chung dài nhất.',
        ],
        formula: 'L[i][j] = (A[i-1] == B[j-1]) ? L[i-1][j-1] + 1 : max(L[i-1][j], L[i][j-1])',
        complexity: 'O(|A| · |B|)',
      },
    ],
    templates: [
      {
        title: 'Boyer-Moore-Horspool (Bản chuẩn ĐÃ SỬA LỖI lặp vô hạn)',
        description: 'Tìm trong P[0..m-2] và luôn dựa vào T[i] cuối khung để bảo đảm bước nhảy ≥ 1.',
        code: `int char_in_string(char c, const string &P) {
    for (int i = (int)P.size() - 2; i >= 0; i--)
        if (P[i] == c) return i;
    return -1;
}

int BMH_findFirst(const string &T, const string &P) {
    int n = (int)T.size(), m = (int)P.size();
    if (m == 0 || m > n) return -1;
    int i = m - 1;
    while (i < n) {
        int k = i, j = m - 1;
        while (j >= 0 && T[k] == P[j]) { k--; j--; }
        if (j < 0) return k + 1;
        int pos = char_in_string(T[i], P);
        i += (pos < 0) ? m : (m - pos - 1);
    }
    return -1;
}`,
        warning: 'Slide Bài 05 & file boyremoorehospool.cpp có lỗi dễ treo vòng lặp vô hạn — hãy dùng bản chuẩn này!',
      },
      {
        title: 'Thuật toán Z chuẩn O(n + m) — Đếm & kiểm tra xâu con',
        description: 'Chú ý kỹ z[i - l] (chữ l, KHÔNG phải số 1) và vòng for i < n.',
        code: `vector<int> z_algo(const string &s) {
    int n = (int)s.size();
    vector<int> z(n, 0);
    int l = 0, r = 0;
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
    }
    return z;
}

int countOccurZ(const string &T, const string &P) {
    string s = P + "$" + T;
    vector<int> z = z_algo(s);
    int cnt = 0, m = (int)P.size();
    for (int i = m + 1; i < (int)s.size(); i++)
        if (z[i] == m) cnt++;
    return cnt;
}`,
      },
      {
        title: 'Xâu con chung dài nhất (LCS) có truy vết',
        description: 'Áp dụng cho BTTH 8 Bài 7 và Bài 3 Ôn tập cuối kỳ (kiểm tra 2 tên sản phẩm có ≥ 10 ký tự chung).',
        code: `string LCS(const string &A, const string &B) {
    int m = (int)A.size(), n = (int)B.size();
    vector<vector<int>> L(m + 1, vector<int>(n + 1, 0));
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            L[i][j] = (A[i - 1] == B[j - 1])
                ? L[i - 1][j - 1] + 1
                : max(L[i - 1][j], L[i][j - 1]);

    string res;
    int i = m, j = n;
    while (i > 0 && j > 0) {
        if (A[i - 1] == B[j - 1]) {
            res.push_back(A[i - 1]);
            i--; j--;
        } else if (L[i - 1][j] > L[i][j - 1]) i--;
        else j--;
    }
    reverse(res.begin(), res.end());
    return res;
}`,
      },
    ],
    pitfalls: [
      'Trong Thuật toán Z, lỗi gõ nhầm z[i - 1] thay vì z[i - l] xuất hiện ở tận 2 file code mẫu cuối kỳ (Bai2.cpp & bai3.cpp)!',
      'Khi tìm không phân biệt hoa/thường (ví dụ "it" vs "IT 6041" hoặc "ti vi" vs "Tivi"), hãy chuyển cả P và T về chữ thường trước khi gọi BMH/Z.',
    ],
  },
];
