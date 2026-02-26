// ================= ĐĂNG NHẬP HỆ THỐNG =================

const correctPassword = "admin123";
let attempt = 0;
let isLoggedIn = false;

while (attempt < 3) {
    let inputPassword = prompt("Nhập mật khẩu:");

    if (inputPassword === correctPassword) {
        console.log("Đăng nhập thành công");
        isLoggedIn = true;
        break;
    } else {
        attempt++;
        console.log(`Sai mật khẩu! Còn ${3 - attempt} lần thử.`);
    }
}

if (!isLoggedIn) {
    console.log("Hệ thống bị khóa");
    return; // dừng toàn bộ chương trình
}

// ================= MENU CHÍNH =================

while (true) {

    let choice = prompt(`
======== MENU THƯ VIỆN ========

1. Nhập lô sách mới
2. Vẽ sơ đồ kệ sách
3. Thoát

Chọn chức năng (1-3):
`);

    // ================= CHỨC NĂNG 1 =================
    if (choice === "1") {

        let quantity = Number(prompt("Bạn muốn nhập bao nhiêu cuốn sách?"));
        let totalValue = 0;

        for (let i = 1; i <= quantity; i++) {

            let price = Number(prompt(`Nhập giá tiền sách thứ ${i}:`));

            if (price <= 0 || isNaN(price)) {
                console.log("Giá không hợp lệ, bỏ qua!");
                continue; // bỏ qua vòng lặp này
            }

            totalValue += price;
        }

        console.log(`Tổng giá trị nhập kho đợt này là: ${totalValue.toLocaleString()} VNĐ`);
    }

    // ================= CHỨC NĂNG 2 =================
    else if (choice === "2") {

        for (let khu = 1; khu <= 3; khu++) {
            for (let ke = 1; ke <= 5; ke++) {

                if (khu === 2 && ke === 3) {
                    console.log("Khu vực 2 - Kệ 3 (Đang sửa chữa)");
                    continue; // bỏ qua in chuẩn
                }

                console.log(`Khu vực ${khu} - Kệ ${ke}`);
            }
        }

    }

    // ================= CHỨC NĂNG 3 =================
    else if (choice === "3") {
        console.log("Hẹn gặp lại!");
        break; // thoát vòng lặp menu
    }

    else {
        console.log("Lựa chọn không hợp lệ!");
    }
}