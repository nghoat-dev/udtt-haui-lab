import { PracticeProblem } from '../types';

export const PRACTICE_PROBLEMS: PracticeProblem[] = [
  {
    id: 'bt-c1-hocsinh',
    code: 'B01-04',
    title: 'Quản lý danh sách Học sinh bằng vector & Sắp xếp O(n log n)',
    source: 'Slide Bài 01 — Bài tập 4',
    topic: 'foundation',
    difficulty: 'Cơ bản',
    statement:
      'Cho danh sách 7–10 học sinh gồm: mã học sinh, họ và tên, năm sinh và điểm tổng kết (double). Cài đặt bằng vector: hiển thị danh sách, tìm học sinh theo tên đệm, sắp xếp giảm dần theo điểm tổng kết bằng thuật toán O(n log n) và tìm những học sinh xếp hạng 2.',
    requirements: [
      'Khởi tạo sẵn 7 đến 10 học sinh có họ tên thực tế.',
      'Viết Quick Sort hoặc Merge Sort sắp xếp giảm dần theo điểm tổng kết.',
      'Tìm và hiển thị các học sinh có điểm đứng thứ 2 (xử lý cả trường hợp đồng hạng 1).',
    ],
    hints: [
      'Để tìm hạng 2 sau khi đã sắp giảm dần: bỏ qua mọi phần tử bằng ds[0].diemTK, phần tử đầu tiên nhỏ hơn ds[0].diemTK chính là mức điểm hạng 2.',
      'Kiểm tra tên đệm có thể dùng hoTen.find(tenDem) != string::npos.',
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

struct HocSinh {
    string maHS;
    string hoTen;
    int namSinh;
    double diemTK;
};

// Viết hàm quickSort giảm dần theo diemTK ở đây

int main() {
    vector<HocSinh> ds = {
        {"HS202501", "Nguyen Thi Lan", 2005, 8.6},
        {"HS202502", "Tran Van Hung", 2005, 9.2}
        // Bổ sung đủ 7-10 học sinh...
    };
    return 0;
}`,
    solutionCode: `#include <bits/stdc++.h>
using namespace std;

struct HocSinh {
    string maHS, hoTen;
    int namSinh;
    double diemTK;
};

void hienThi(const vector<HocSinh> &ds) {
    cout << left << setw(12) << "Ma HS" << setw(24) << "Ho ten"
         << setw(10) << "Nam sinh" << setw(10) << "Diem TK" << "\\n";
    for (const auto &hs : ds) {
        cout << left << setw(12) << hs.maHS << setw(24) << hs.hoTen
             << setw(10) << hs.namSinh << fixed << setprecision(2) << hs.diemTK << "\\n";
    }
}

void quickSortDesc(vector<HocSinh> &a, int l, int r) {
    if (l < r) {
        double pivot = a[(l + r) / 2].diemTK;
        int i = l, j = r;
        do {
            while (a[i].diemTK > pivot) i++;
            while (a[j].diemTK < pivot) j--;
            if (i <= j) swap(a[i++], a[j--]);
        } while (i <= j);
        quickSortDesc(a, l, j);
        quickSortDesc(a, i, r);
    }
}

int main() {
    vector<HocSinh> ds = {
        {"HS202501", "Nguyen Thi Lan", 2005, 8.6},
        {"HS202502", "Tran Van Hung", 2005, 9.2},
        {"HS202503", "Le Thi Mai", 2005, 9.2},
        {"HS202504", "Pham Quang Minh", 2005, 8.8},
        {"HS202505", "Do Thi Huong", 2005, 7.9},
        {"HS202506", "Vu Minh Tuan", 2005, 8.8},
        {"HS202507", "Hoang Gia Bao", 2005, 8.1}
    };

    quickSortDesc(ds, 0, (int)ds.size() - 1);
    cout << "Danh sach sau sap xep giam dan:\\n";
    hienThi(ds);

    double top1 = ds[0].diemTK, top2 = -1;
    for (const auto &hs : ds) {
        if (hs.diemTK < top1) { top2 = hs.diemTK; break; }
    }
    cout << "\\nHoc sinh xep hang 2:\\n";
    if (top2 < 0) cout << "Khong co hoc sinh hang 2!\\n";
    else for (const auto &hs : ds) if (hs.diemTK == top2) cout << "- " << hs.hoTen << " (" << hs.diemTK << ")\\n";
    return 0;
}`,
    checkRules: { requireRealisticNames: true, requireDoubleField: true },
  },
  {
    id: 'btth1-sv',
    code: 'BTTH1-4&6',
    title: 'Chọn 4/6 Sinh viên (Tổ hợp) & Xếp 6 Sinh viên vào 6 ghế (Hoán vị)',
    source: 'BTTH Số 1 — Bài 4 & Bài 6',
    topic: 'generation',
    difficulty: 'Cơ bản',
    examTag: 'TX1',
    statement:
      'Cho 6 sinh viên: {Trang, Cong, Trung, Binh, Hoan, Mai}. (1) Liệt kê tất cả các cách chọn ra 4 sinh viên bằng phương pháp sinh tổ hợp. (2) Liệt kê tất cả các cách xếp 6 sinh viên vào 6 chiếc ghế 1..6 bằng phương pháp sinh hoán vị.',
    requirements: [
      'Cài đặt hàm sinh tổ hợp C(6, 4) = 15 cấu hình và ánh xạ chỉ số sang tên sinh viên.',
      'Cài đặt hàm sinh hoán vị 6! = 720 cấu hình kèm số thứ tự ghế 1..6.',
    ],
    hints: [
      'Dùng mảng cấu hình x[1..k] (1-indexed), khi in ra lấy tenSV[x[j] - 1].',
      'Với tổ hợp: tìm từ cuối x[i] < n - k + i, tăng x[i]++ và đặt phần tử sau x[j] = x[j - 1] + 1.',
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

string sv[6] = {"Trang", "Cong", "Trung", "Binh", "Hoan", "Mai"};

void sinhToHop(int n, int k) {
    // Cài đặt sinh tổ hợp C(n, k)
}

int main() {
    sinhToHop(6, 4);
    return 0;
}`,
    solutionCode: `#include <bits/stdc++.h>
using namespace std;

string sv[6] = {"Trang", "Cong", "Trung", "Binh", "Hoan", "Mai"};

void sinhToHop(int n, int k) {
    vector<int> x(k + 1);
    for (int i = 1; i <= k; i++) x[i] = i;
    int i, dem = 0;
    do {
        dem++;
        cout << "Cach " << setw(2) << dem << ": ";
        for (int j = 1; j <= k; j++) cout << sv[x[j] - 1] << (j < k ? ", " : "\\n");
        i = k;
        while (i > 0 && x[i] == n - k + i) i--;
        if (i > 0) {
            x[i]++;
            for (int j = i + 1; j <= k; j++) x[j] = x[j - 1] + 1;
        }
    } while (i > 0);
    cout << "Tong so cach chon 4 SV: " << dem << "\\n";
}

void sinhHoanVi(int n) {
    vector<int> x(n + 1);
    for (int i = 1; i <= n; i++) x[i] = i;
    int i, dem = 0;
    do {
        dem++;
        if (dem <= 10) { // In mau 10 cach dau cho gon
            cout << "Cach " << dem << ": ";
            for (int j = 1; j <= n; j++)
                cout << "Ghe " << j << "-" << sv[x[j] - 1] << (j < n ? " | " : "\\n");
        }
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
    cout << "Tong so cach xep 6 ghe: " << dem << "\\n";
}

int main() {
    sinhToHop(6, 4);
    sinhHoanVi(6);
    return 0;
}`,
    solutionNote: 'File gốc BTT1_DeQuy_QuayLui/Bai4_LietKeSinhVien.cpp chưa hoàn thiện phần code — bản này đã cài đầy đủ cả Bài 4 và Bài 6.',
    checkRules: { forbidCin: true },
  },
  {
    id: 'btth2-thaphn-tamhau',
    code: 'BTTH2-4&8',
    title: 'Khử đệ quy Tháp Hà Nội bằng Stack & Quay lui Tám hậu',
    source: 'BTTH Số 2 — Bài 4 & Bài 8',
    topic: 'recursion-backtrack',
    difficulty: 'Trung bình',
    statement:
      '(1) Cài đặt bài toán Tháp Hà Nội bằng kỹ thuật khử đệ quy dùng ngăn xếp (Stack). (2) Cài đặt bài toán xếp 8 quân hậu lên bàn cờ 8x8 sao cho không có 2 quân nào ăn nhau bằng chiến lược quay lui.',
    requirements: [
      'Dùng std::stack<Call> để mô phỏng ngăn xếp lời gọi hàm cho Tháp Hà Nội.',
      'Viết hàm kiểm tra an toàn Safety(k, col) và đếm đủ 92 nghiệm của bài toán 8 hậu.',
    ],
    hints: [
      'Khi khử đệ quy Tháp Hà Nội, push lời gọi theo thứ tự ngược: (n-1, B, A, C) → (1, A, B, C) → (n-1, A, C, B).',
      'Hai quân hậu ở (j, a[j]) và (k, i) ăn nhau khi cùng cột a[j] == i hoặc cùng đường chéo abs(j - k) == abs(a[j] - i).',
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

struct Call { int n; char a, b, c; };

void thapHaNoiStack(int n) {
    // Khử đệ quy bằng stack<Call>
}

int main() {
    thapHaNoiStack(3);
    return 0;
}`,
    solutionCode: `#include <bits/stdc++.h>
using namespace std;

struct Call { int n; char a, b, c; };

void thapHaNoiStack(int n) {
    stack<Call> st;
    st.push({n, 'A', 'B', 'C'});
    while (!st.empty()) {
        Call cur = st.top(); st.pop();
        if (cur.n == 1) {
            cout << "Chuyen 1 dia tu " << cur.a << " -> " << cur.c << "\\n";
        } else {
            st.push({cur.n - 1, cur.b, cur.a, cur.c});
            st.push({1, cur.a, cur.b, cur.c});
            st.push({cur.n - 1, cur.a, cur.c, cur.b});
        }
    }
}

int q[20], demHau = 0;
bool safety(int k, int col) {
    for (int j = 1; j < k; j++)
        if (q[j] == col || abs(j - k) == abs(q[j] - col)) return false;
    return true;
}

void tryQueens(int k, int n) {
    for (int col = 1; col <= n; col++) {
        if (safety(k, col)) {
            q[k] = col;
            if (k == n) demHau++;
            else tryQueens(k + 1, n);
        }
    }
}

int main() {
    cout << "=== Thap Ha Noi (n=3) ===\\n";
    thapHaNoiStack(3);
    tryQueens(1, 8);
    cout << "Tong so nghiem 8 hau: " << demHau << "\\n";
    return 0;
}`,
    checkRules: {},
  },
  {
    id: 'btth3-chiadetri',
    code: 'BTTH3-3..6',
    title: 'Bộ 4 bài Chia để trị: Max, aⁿ, Tổng số dương & Số chẵn nhỏ nhất',
    source: 'BTTH Số 3 — Bài 3, 4, 5, 6',
    topic: 'divide-conquer',
    difficulty: 'Cơ bản',
    examTag: 'Cuối kỳ',
    statement:
      'Áp dụng chiến lược Chia để trị (với trường hợp cơ sở chuẩn l == r) để: (1) Tìm max mảng 15 số thực, (2) Tính lũy thừa a^n trong O(log n), (3) Tính tổng số dương trong 20 số thực, (4) Tìm số chẵn nhỏ nhất trong 20 số nguyên.',
    requirements: [
      'Mọi hàm Chia để trị trên mảng phải dùng điều kiện dừng if (l == r).',
      'Xử lý trường hợp mảng không có số chẵn nào (so sánh với INT_MAX).',
    ],
    hints: [
      'Với bài số chẵn nhỏ nhất: tại l == r, nếu a[l] % 2 == 0 trả về a[l], ngược lại trả về INT_MAX.',
      'Với lũy thừa nhanh a^n: double half = power(a, n/2); nếu n lẻ trả về half * half * a.',
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

double tongDuong(double a[], int l, int r) {
    if (l == r) return a[l] > 0 ? a[l] : 0;
    // Hoàn thiện bước chia và tổng hợp
    return 0;
}

int main() {
    double a[10] = {-2.5, 4.0, 1.5, -3.2, 6.5, 0.0, 2.5, -1.0, 8.0, 3.5};
    cout << tongDuong(a, 0, 9) << "\\n";
    return 0;
}`,
    solutionCode: `#include <bits/stdc++.h>
using namespace std;

double findMax(double a[], int l, int r) {
    if (l == r) return a[l];
    int m = (l + r) / 2;
    return max(findMax(a, l, m), findMax(a, m + 1, r));
}

double fastPow(double a, int n) {
    if (n == 0) return 1.0;
    if (n == 1) return a;
    double half = fastPow(a, n / 2);
    return (n % 2 == 0) ? (half * half) : (half * half * a);
}

double sumPositive(double a[], int l, int r) {
    if (l == r) return (a[l] > 0) ? a[l] : 0.0;
    int m = (l + r) / 2;
    return sumPositive(a, l, m) + sumPositive(a, m + 1, r);
}

int minEven(int a[], int l, int r) {
    if (l == r) return (a[l] % 2 == 0) ? a[l] : INT_MAX;
    int m = (l + r) / 2;
    return min(minEven(a, l, m), minEven(a, m + 1, r));
}

int main() {
    double arr[15] = {-4.5, 2.3, 8.1, -1.2, 5.5, 0.0, 9.4, -3.0, 1.2, 6.8, -7.1, 3.4, 2.0, -0.5, 4.7};
    int nums[20] = {11, 7, 14, 9, -6, 3, 8, 21, 4, 15, 2, 19, 10, 5, 18, 13, 6, 17, 12, 1};

    cout << "Max = " << findMax(arr, 0, 14) << "\\n";
    cout << "2.5^4 = " << fastPow(2.5, 4) << "\\n";
    cout << "Tong so duong = " << sumPositive(arr, 0, 14) << "\\n";
    int me = minEven(nums, 0, 19);
    if (me == INT_MAX) cout << "Khong co so chan!\\n";
    else cout << "So chan nho nhat = " << me << "\\n";
    return 0;
}`,
    checkRules: { requireDivideConquerStrictBase: true, forbidCin: true },
  },
  {
    id: 'btth4-chuyenbay',
    code: 'BTTH4-04',
    title: 'Quản lý Chuyến bay: Đệ quy + Chia để trị + Quay lui chọn 4 chuyến',
    source: 'BTTH Số 4 (Ôn tập TX1) — Bài 4',
    topic: 'divide-conquer',
    difficulty: 'Đề thi',
    examTag: 'TX1',
    statement:
      'Cho danh sách b gồm n chuyến bay (6 ≤ n ≤ 10, khởi tạo sẵn, giá vé đôi một khác nhau), mỗi chuyến bay gồm: số hiệu (VD: VN005), giá vé (double), số ghế ngồi. Thực hiện: A1 (Đệ quy) hiển thị các chuyến có giá vé > 700000; A2 (Chia để trị) tìm chuyến có giá vé thấp nhất; A3 (Quay lui) liệt kê mọi phương án chọn 4 chuyến bay.',
    requirements: [
      'Khởi tạo sẵn 6–10 chuyến bay thực tế (VN005, VJ124, QH201...), không nhập từ bàn phím.',
      'A1: Đệ quy lọc giá vé > 700000.',
      'A2: Chia để trị với điều kiện dừng if (l == r) trả về ChuyenBay giá thấp nhất.',
      'A3: Quay lui tổ hợp chập 4 in số hiệu và số ghế ngồi.',
    ],
    hints: [
      'A2 trả về đối tượng ChuyenBay (hoặc chỉ số của nó): tại l == r trả về b[l], rồi so sánh b_left.giaVe < b_right.giaVe.',
      'A3 là tổ hợp chập 4 của n: dùng biến x[1..4], x[0] = 0, duyệt j từ x[k-1] + 1 đến n - 4 + k.',
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

struct ChuyenBay {
    string soHieu;
    double giaVe;
    int soGhe;
};

// Viết A1 (Đệ quy), A2 (Chia để trị l == r), A3 (Quay lui)

int main() {
    ChuyenBay b[6] = {
        {"VN005", 1250000, 180},
        {"VJ124", 650000, 150},
        {"QH201", 980000, 160},
        {"VN218", 1450000, 220},
        {"VJ309", 590000, 140},
        {"BL412", 820000, 155}
    };
    return 0;
}`,
    solutionCode: `#include <bits/stdc++.h>
using namespace std;

struct ChuyenBay {
    string soHieu;
    double giaVe;
    int soGhe;
};

void inChuyenBay(const ChuyenBay &cb) {
    cout << left << setw(10) << cb.soHieu
         << setw(14) << fixed << setprecision(0) << cb.giaVe
         << setw(8) << cb.soGhe << "\\n";
}

// A1: Đệ quy hiển thị chuyến bay giá > 700000
void A1(ChuyenBay b[], int n, int idx = 0) {
    if (idx == n) return;
    if (b[idx].giaVe > 700000) inChuyenBay(b[idx]);
    A1(b, n, idx + 1);
}

// A2: Chia để trị tìm chuyến bay giá thấp nhất (chuẩn l == r)
ChuyenBay A2(ChuyenBay b[], int l, int r) {
    if (l == r) return b[l];
    int m = (l + r) / 2;
    ChuyenBay leftMin = A2(b, l, m);
    ChuyenBay rightMin = A2(b, m + 1, r);
    return (leftMin.giaVe < rightMin.giaVe) ? leftMin : rightMin;
}

// A3: Quay lui chọn 4 chuyến bay
int x[10], demPA = 0;
void A3(ChuyenBay b[], int n, int k, int i) {
    for (int j = x[i - 1] + 1; j <= n - k + i; j++) {
        x[i] = j;
        if (i == k) {
            demPA++;
            cout << "PA " << setw(2) << demPA << ": ";
            for (int t = 1; t <= k; t++) {
                cout << b[x[t] - 1].soHieu << "(" << b[x[t] - 1].soGhe << " ghe)"
                     << (t < k ? ", " : "\\n");
            }
        } else {
            A3(b, n, k, i + 1);
        }
    }
}

int main() {
    int n = 6;
    ChuyenBay b[6] = {
        {"VN005", 1250000, 180},
        {"VJ124", 650000, 150},
        {"QH201", 980000, 160},
        {"VN218", 1450000, 220},
        {"VJ309", 590000, 140},
        {"BL412", 820000, 155}
    };
    cout << "=== A1: Gia ve > 700000 ===\\n";
    A1(b, n);
    cout << "\\n=== A2: Gia ve thap nhat ===\\n";
    inChuyenBay(A2(b, 0, n - 1));
    cout << "\\n=== A3: Chon 4 chuyen bay ===\\n";
    x[0] = 0;
    A3(b, n, 4, 1);
    cout << "Tong so phuong an: " << demPA << "\\n";
    return 0;
}`,
    checkRules: {
      forbidCin: true,
      requireDivideConquerStrictBase: true,
      requireRealisticNames: true,
      requireDoubleField: true,
    },
  },
  {
    id: 'btth8-quatban',
    code: 'BTTH8-1..3',
    title: 'Quạt bàn — 3 Biến thể Chiến lược Tham lam (≤ p, = p, > p)',
    source: 'BTTH Số 8 (Ôn tập TX2) — Bài 1, 2, 3',
    topic: 'greedy',
    difficulty: 'Đề thi',
    examTag: 'TX2',
    statement:
      'Cho số tiền p (0 < p < 1200000) và danh sách d gồm n chiếc quạt bàn (5 < n < 12, tên hãng, màu sắc, giá bán). Viết 3 hàm Tham lam: (G1) mua nhiều quạt nhất không vượt quá p; (G2) bán ít quạt nhất để tổng đúng bằng p; (G3) bán ít quạt nhất để tổng lớn hơn p.',
    requirements: [
      'G1: Sắp xếp tăng dần theo giá bán, chọn tối đa với tổng ≤ p.',
      'G2: Sắp xếp giảm dần theo giá bán, chọn sao cho tổng == p (nếu không khớp báo không có phương án).',
      'G3: Sắp xếp giảm dần theo giá bán, chọn tối thiểu để tổng > p (xử lý khi tổng cả mảng vẫn ≤ p).',
    ],
    hints: [
      'Không làm thay đổi mảng gốc khi chạy 3 hàm liên tiếp: truyền vector theo giá trị (copy) rồi sort.',
      'Với G3 (tổng > p): điều kiện lặp là sum <= p, sau vòng lặp kiểm tra if (sum <= p) → không có phương án.',
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

struct QuatBan {
    string hangSX;
    string mauSac;
    double giaBan;
};

// Viết G1 (mua nhiều nhất <= p), G2 (bán ít nhất == p), G3 (bán ít nhất > p)

int main() {
    vector<QuatBan> d = {
        {"Senko B1216", "Trang", 320000},
        {"Asia B16001", "Xanh", 450000},
        {"Mitsubishi D16", "Xam", 950000},
        {"Panasonic F400", "Trang", 780000},
        {"Vinawind QB300", "Den", 280000},
        {"Toshiba F-LSA10", "Trang", 620000}
    };
    double p = 900000;
    return 0;
}`,
    solutionCode: `#include <bits/stdc++.h>
using namespace std;

struct QuatBan {
    string hangSX, mauSac;
    double giaBan;
};

// G1: Mua nhiều nhất với tổng <= p
vector<QuatBan> G1_MuaNhieuNhat(vector<QuatBan> d, double p) {
    sort(d.begin(), d.end(), [](const QuatBan &a, const QuatBan &b) { return a.giaBan < b.giaBan; });
    vector<QuatBan> res;
    double sum = 0;
    for (const auto &q : d) {
        if (sum + q.giaBan <= p) {
            sum += q.giaBan;
            res.push_back(q);
        } else break;
    }
    return res;
}

// G2: Bán ít nhất để đúng bằng p (tham lam)
vector<QuatBan> G2_BanDungBang(vector<QuatBan> d, double p) {
    sort(d.begin(), d.end(), [](const QuatBan &a, const QuatBan &b) { return a.giaBan > b.giaBan; });
    vector<QuatBan> res;
    double rem = p;
    for (const auto &q : d) {
        if (q.giaBan <= rem) {
            rem -= q.giaBan;
            res.push_back(q);
        }
    }
    if (rem != 0) res.clear(); // Khong khop dung bang p
    return res;
}

// G3: Bán ít nhất để tổng > p
vector<QuatBan> G3_BanLonHon(vector<QuatBan> d, double p) {
    sort(d.begin(), d.end(), [](const QuatBan &a, const QuatBan &b) { return a.giaBan > b.giaBan; });
    vector<QuatBan> res;
    double sum = 0;
    for (const auto &q : d) {
        if (sum <= p) {
            sum += q.giaBan;
            res.push_back(q);
        } else break;
    }
    if (sum <= p) res.clear();
    return res;
}

int main() {
    vector<QuatBan> d = {
        {"Senko B1216", "Trang", 320000},
        {"Asia B16001", "Xanh", 450000},
        {"Mitsubishi D16", "Xam", 950000},
        {"Panasonic F400", "Trang", 780000},
        {"Vinawind QB300", "Den", 280000},
        {"Toshiba F-LSA10", "Trang", 620000}
    };
    double p = 900000;
    auto r1 = G1_MuaNhieuNhat(d, p);
    cout << "G1 (nhieu nhat <= p): " << r1.size() << " quat\\n";
    auto r2 = G2_BanDungBang(d, p);
    cout << "G2 (it nhat == p): " << (r2.empty() ? "Khong co PA" : to_string(r2.size()) + " quat") << "\\n";
    auto r3 = G3_BanLonHon(d, p);
    cout << "G3 (it nhat > p): " << r3.size() << " quat\\n";
    return 0;
}`,
    checkRules: { forbidCin: true, requireRealisticNames: true, requireDoubleField: true },
  },
  {
    id: 'btth8-dienthoai',
    code: 'BTTH8-04',
    title: 'Chiếc túi đựng Điện thoại — Quy hoạch động Cái túi 0/1 & Truy vết',
    source: 'BTTH Số 8 (Ôn tập TX2) — Bài 4',
    topic: 'dp',
    difficulty: 'Đề thi',
    examTag: 'TX2',
    statement:
      'Cho một chiếc túi kích thước s (số nguyên) và danh sách d gồm n chiếc điện thoại (5 ≤ n ≤ 10), mỗi chiếc gồm: nhãn hiệu, kích thước (số nguyên), giá bán (double). Dùng Quy hoạch động tìm số lượng và danh sách điện thoại đưa vào túi để tổng giá bán lớn nhất mà tổng kích thước ≤ s.',
    requirements: [
      'Xây dựng bảng phương án F[n+1][s+1].',
      'In bảng phương án (rèn thói quen cho đề TX2 thật).',
      'Truy vết ngược in nhãn hiệu và giá bán các điện thoại được chọn.',
    ],
    hints: [
      'Khởi tạo F[0][j] = 0 với mọi j = 0..s.',
      'Tại hàng i (ứng với d[i-1]): F[i][j] = F[i-1][j]; nếu d[i-1].kichThuoc <= j thì cập nhật max với F[i-1][j - w] + v.',
      'Truy vết: while (i > 0) { if (F[i][j] != F[i-1][j]) { chọn d[i-1]; j -= d[i-1].kichThuoc; } i--; }.',
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

struct DienThoai {
    string nhanHieu;
    int kichThuoc;
    double giaBan;
};

int main() {
    vector<DienThoai> d = {
        {"iPhone 15 Pro", 6, 28000000},
        {"Samsung S24", 5, 22000000},
        {"Xiaomi 14", 4, 16000000},
        {"OPPO Reno11", 3, 11000000},
        {"Vivo V30", 4, 13000000},
        {"Nokia G22", 2, 4500000}
    };
    int s = 12;
    return 0;
}`,
    solutionCode: `#include <bits/stdc++.h>
using namespace std;

struct DienThoai {
    string nhanHieu;
    int kichThuoc;
    double giaBan;
};

double Q1_CaiTui(const vector<DienThoai> &d, int s, vector<DienThoai> &chon) {
    int n = (int)d.size();
    vector<vector<double>> F(n + 1, vector<double>(s + 1, 0.0));

    for (int i = 1; i <= n; i++) {
        for (int j = 0; j <= s; j++) {
            F[i][j] = F[i - 1][j];
            if (d[i - 1].kichThuoc <= j) {
                double cand = F[i - 1][j - d[i - 1].kichThuoc] + d[i - 1].giaBan;
                if (cand > F[i][j]) F[i][j] = cand;
            }
        }
    }

    chon.clear();
    int i = n, j = s;
    while (i > 0) {
        if (F[i][j] != F[i - 1][j]) {
            chon.push_back(d[i - 1]);
            j -= d[i - 1].kichThuoc;
        }
        i--;
    }
    return F[n][s];
}

int main() {
    vector<DienThoai> d = {
        {"iPhone 15 Pro", 6, 28000000},
        {"Samsung S24", 5, 22000000},
        {"Xiaomi 14", 4, 16000000},
        {"OPPO Reno11", 3, 11000000},
        {"Vivo V30", 4, 13000000},
        {"Nokia G22", 2, 4500000}
    };
    int s = 12;
    vector<DienThoai> chon;
    double maxVal = Q1_CaiTui(d, s, chon);
    cout << "Tong gia ban lon nhat: " << fixed << setprecision(0) << maxVal << " VND\\n";
    cout << "So luong dien thoai duoc chon: " << chon.size() << "\\n";
    for (const auto &dt : chon)
        cout << "- " << dt.nhanHieu << " | KT: " << dt.kichThuoc << " | Gia: " << dt.giaBan << "\\n";
    return 0;
}`,
    checkRules: { forbidCin: true, requireRealisticNames: true, requireDoubleField: true },
  },
  {
    id: 'btth8-laptop',
    code: 'BTTH8-05',
    title: 'Lọc cấu hình Laptop — Boyer-Moore-Horspool & Thuật toán Z',
    source: 'BTTH Số 8 (Ôn tập TX2) — Bài 5',
    topic: 'string',
    difficulty: 'Đề thi',
    examTag: 'TX2',
    statement:
      'Cho danh sách n laptop gồm: hãng sản xuất, cấu hình (VD: "CPU 2.5GHz upto 3.5GHz-RAM 16GB-SSD 512GB"), giá bán. (1) Cài BMH đếm số máy có "RAM 16GB". (2) Cài Thuật toán Z tìm số lượng và danh sách máy sử dụng ổ cứng "SSD".',
    requirements: [
      'Cài hàm F1 (BMH chuẩn không lặp vô hạn) trả về vị trí xuất hiện đầu tiên.',
      'Cài hàm F2 (Thuật toán Z chuẩn dùng z[i - l]) kiểm tra xâu con.',
      'Ứng dụng F1, F2 để đếm và liệt kê laptop tương ứng.',
    ],
    hints: [
      'BMH: char_in_string chỉ duyệt từ P.size() - 2 về 0 để bước nhảy luôn >= 1.',
      'Z-algo: ghép s = P + "$" + T, nhớ duyệt i = 1..n-1 và gán z[i] = z[i - l] (chữ l!).',
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

struct Laptop {
    string hangSX;
    string cauHinh;
    double giaBan;
};

int BMH(const string &T, const string &P) {
    // Cài Boyer-Moore-Horspool chuẩn
    return -1;
}

bool Z_contains(const string &T, const string &P) {
    // Cài Thuật toán Z chuẩn
    return false;
}

int main() {
    vector<Laptop> d = {
        {"HP Envy 13", "CPU 2.5GHz upto 3.5GHz-RAM 16GB-SSD 512GB", 18500000},
        {"Acer Aspire 5", "CPU 2.4GHz-RAM 8GB-HDD 2TB", 12000000},
        {"Dell XPS 15", "CPU 3.0GHz-RAM 16GB-SSD 1TB", 32000000},
        {"Lenovo IdeaPad", "CPU 2.2GHz-RAM 8GB-SSD 256GB", 13500000},
        {"Asus ROG", "CPU 3.2GHz-RAM 16GB-HDD 1TB", 25000000}
    };
    return 0;
}`,
    solutionCode: `#include <bits/stdc++.h>
using namespace std;

struct Laptop {
    string hangSX, cauHinh;
    double giaBan;
};

int charInPattern(char c, const string &P) {
    for (int i = (int)P.size() - 2; i >= 0; i--)
        if (P[i] == c) return i;
    return -1;
}

int BMH(const string &T, const string &P) {
    int n = (int)T.size(), m = (int)P.size();
    if (m == 0 || m > n) return -1;
    int i = m - 1;
    while (i < n) {
        int k = i, j = m - 1;
        while (j >= 0 && T[k] == P[j]) { k--; j--; }
        if (j < 0) return k + 1;
        int pos = charInPattern(T[i], P);
        i += (pos < 0) ? m : (m - pos - 1);
    }
    return -1;
}

bool Z_contains(const string &T, const string &P) {
    string s = P + "$" + T;
    int n = (int)s.size(), m = (int)P.size();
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
        if (i > m && z[i] == m) return true;
    }
    return false;
}

int main() {
    vector<Laptop> d = {
        {"HP Envy 13", "CPU 2.5GHz upto 3.5GHz-RAM 16GB-SSD 512GB", 18500000},
        {"Acer Aspire 5", "CPU 2.4GHz-RAM 8GB-HDD 2TB", 12000000},
        {"Dell XPS 15", "CPU 3.0GHz-RAM 16GB-SSD 1TB", 32000000},
        {"Lenovo IdeaPad", "CPU 2.2GHz-RAM 8GB-SSD 256GB", 13500000},
        {"Asus ROG", "CPU 3.2GHz-RAM 16GB-HDD 1TB", 25000000}
    };

    int cntRam16 = 0;
    for (const auto &lt : d)
        if (BMH(lt.cauHinh, "RAM 16GB") != -1) cntRam16++;
    cout << "So laptop RAM 16GB (BMH): " << cntRam16 << "\\n";

    cout << "Danh sach laptop dung SSD (Z-algo):\\n";
    int cntSSD = 0;
    for (const auto &lt : d) {
        if (Z_contains(lt.cauHinh, "SSD")) {
            cntSSD++;
            cout << "- " << lt.hangSX << " | " << lt.cauHinh << "\\n";
        }
    }
    cout << "Tong so laptop SSD: " << cntSSD << "\\n";
    return 0;
}`,
    solutionNote: 'Đã sửa toàn bộ lỗi bước nhảy BMH và lỗi z[r - l] trong file gốc BTTH8_OnTapTX2/boyremoorehospool.cpp.',
    checkRules: { forbidCin: true, requireRealisticNames: true, requireDoubleField: true },
  },
  {
    id: 'ck-sanpham',
    code: 'CK-B3',
    title: 'Sản phẩm Tổng hợp: Chèn Chia để trị + LCS giống nhau + Tìm "tivi"',
    source: 'Ôn tập thi kết thúc học phần.docx — Bài 3',
    topic: 'string',
    difficulty: 'Đề thi',
    examTag: 'Cuối kỳ',
    statement:
      'Cho danh sách 7–10 sản phẩm (mã SP, tên SP sắp theo thứ tự từ điển, khối lượng, giá trị). (1) Dùng Chia để trị tìm vị trí chèn sản phẩm mới không làm mất trật tự tên. (2) Hai sản phẩm gọi là giống nhau nếu tên có ≥ 10 ký tự chung (LCS): tìm các sản phẩm giống SP0088. (3) Dùng BMH/Z kiểm tra danh sách có sản phẩm là tivi không.',
    requirements: [
      'Hàm tìm vị trí chèn đệ quy Chia để trị phải có return đầy đủ ở cả 2 nhánh.',
      'Hàm LCS tính chính xác độ dài xâu con chung dài nhất giữa 2 tên sản phẩm.',
      'Hàm tìm kiếm xâu con xử lý chuẩn chữ hoa/thường khi tìm từ "ti vi" / "tivi".',
    ],
    hints: [
      'File gốc OnTap_CuoiKy/bai3.cpp thiếu cả hàm LCS lẫn từ khóa return ở lower_bound — hãy hoàn thiện đủ cả 3 yêu cầu!',
      'Đặt tên sản phẩm có độ dài phong phú (VD: "Tivi Sony Bravia 55 inch", "Tivi Samsung Crystal 55 inch") để test được điều kiện LCS >= 10.',
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

struct SanPham {
    string maSP;
    string tenSP;
    int khoiLuong;
    double giaTri;
};

// 1. findInsertPos (Chia để trị)
// 2. lcsLength (Quy hoạch động)
// 3. Z_contains (Xử lý xâu)

int main() {
    vector<SanPham> d = {
        {"SP0082", "Ao khoac gio nam", 1, 450000},
        {"SP0083", "Ban la hoi nuoc Philips", 2, 1200000},
        {"SP0084", "Ghe cong thai hoc", 12, 3500000},
        {"SP0085", "May giat LG Inverter", 45, 8900000},
        {"SP0086", "Noi com dien Cuckoo", 4, 2100000},
        {"SP0087", "Tivi Samsung Crystal 55 inch", 16, 11500000},
        {"SP0088", "Tivi Sony Bravia 55 inch", 18, 14900000}
    };
    return 0;
}`,
    solutionCode: `#include <bits/stdc++.h>
using namespace std;

struct SanPham {
    string maSP, tenSP;
    int khoiLuong;
    double giaTri;
};

int findInsertPos(const vector<SanPham> &d, int l, int r, const string &tenMoi) {
    if (l > r) return l;
    int m = l + (r - l) / 2;
    if (d[m].tenSP <= tenMoi)
        return findInsertPos(d, m + 1, r, tenMoi);
    return findInsertPos(d, l, m - 1, tenMoi);
}

int lcsLength(const string &A, const string &B) {
    int m = (int)A.size(), n = (int)B.size();
    vector<vector<int>> L(m + 1, vector<int>(n + 1, 0));
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            L[i][j] = (A[i - 1] == B[j - 1]) ? L[i - 1][j - 1] + 1 : max(L[i - 1][j], L[i][j - 1]);
    return L[m][n];
}

string toLowerStr(string s) {
    for (char &c : s) c = (char)tolower((unsigned char)c);
    return s;
}

bool Z_contains(const string &T, const string &P) {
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
    vector<SanPham> d = {
        {"SP0082", "Ao khoac gio nam", 1, 450000},
        {"SP0083", "Ban la hoi nuoc Philips", 2, 1200000},
        {"SP0084", "Ghe cong thai hoc", 12, 3500000},
        {"SP0085", "May giat LG Inverter", 45, 8900000},
        {"SP0086", "Noi com dien Cuckoo", 4, 2100000},
        {"SP0087", "Tivi Samsung Crystal 55 inch", 16, 11500000},
        {"SP0088", "Tivi Sony Bravia 55 inch", 18, 14900000}
    };

    SanPham moi = {"SP0090", "Lo vi song Sharp", 9, 2400000};
    int pos = findInsertPos(d, 0, (int)d.size() - 1, moi.tenSP);
    cout << "Vi tri chen (1-based): " << pos + 1 << "\\n";

    cout << "\\nSan pham giong SP0088 (LCS >= 10):\\n";
    string ten88 = d[6].tenSP;
    for (int i = 0; i < (int)d.size(); i++) {
        if (d[i].maSP != "SP0088" && lcsLength(ten88, d[i].tenSP) >= 10)
            cout << "- " << d[i].maSP << ": " << d[i].tenSP << "\\n";
    }

    cout << "\\nSan pham la tivi:\\n";
    for (const auto &sp : d)
        if (Z_contains(sp.tenSP, "tivi") || Z_contains(sp.tenSP, "ti vi"))
            cout << "- " << sp.maSP << ": " << sp.tenSP << "\\n";
    return 0;
}`,
    solutionNote: 'Đã sửa lỗi thiếu return ở lower_bound, sửa lỗi z[i - 1] và bổ sung đầy đủ hàm LCS mà file gốc OnTap_CuoiKy/bai3.cpp bỏ sót.',
    checkRules: { forbidCin: true, requireRealisticNames: true, requireDoubleField: true },
  },
];
