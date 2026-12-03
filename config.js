/**
 * MINH VÂN LOGISTICS — CẤU HÌNH LANDING PAGE BÁO GIÁ MÁY MÓC
 * Chỉnh sửa trực tiếp tại file này mà không cần đụng code giao diện.
 */
window.MINHVAN_CONFIG = {
  brand: {
    name: "MINH VÂN LOGISTICS",
    legalName: "Công ty Cổ phần Giao nhận Vận tải Quốc tế Minh Vân (MINH VAN ITL JSC)",
    taxId: "0109694701",
    // Lưu ý: Anh Nam chốt 1 số hotline chuẩn nhất tại đây (hiện để hotline HN chính thức trên web)
    hotlineDisplay: "0904 958 210",
    hotlineTel: "+84904958210",
    hcmHotlineDisplay: "0934 588 008",
    zaloUrl: "https://zalo.me/0904958210",
    email: "minhvan@minhvanlogistics.com",
    slaText: "2 giờ làm việc",
    hnAddress: "Số 9Q39, Ngõ 160 Nguyễn An Ninh, P. Tương Mai, Q. Hoàng Mai, Hà Nội",
    hcmAddress: "Số 385B Đường Cộng Hòa, P. Tân Bình, TP. Hồ Chí Minh",
    certifications: ["VLA Member", "FIATA", "FMC NVOCC #031260", "JCtrans Premium"]
  },

  // Dán URL Webhook của n8n hoặc Zoho Flow để tự động đẩy Lead + UTM + Packing List vào Zoho CRM
  // Để rỗng ("") sẽ chạy chế độ Demo nội bộ + lưu lịch sử cục bộ & hiển thị JSON payload chuẩn.
  webhookUrl: "",

  // Danh sách cảng cho chế độ Nhập khẩu vs Xuất khẩu (tự động đảo chiều khi đổi tab)
  ports: {
    importOrigin: [
      { value: "CNSHA", label: "Thượng Hải, Trung Quốc (CNSHA)" },
      { value: "CNTXG", label: "Thiên Tân, Trung Quốc (CNTXG)" },
      { value: "CNNGB", label: "Ninh Ba, Trung Quốc (CNNGB)" },
      { value: "CNSZX", label: "Thâm Quyến, Trung Quốc (CNSZX)" },
      { value: "CNTAO", label: "Thanh Đảo, Trung Quốc (CNTAO)" },
      { value: "CNGZU", label: "Quảng Châu, Trung Quốc (CNGZU)" },
      { value: "KRPUS", label: "Busan, Hàn Quốc (KRPUS)" },
      { value: "OTHER", label: "Cảng / Xưởng khác (ghi ở tên hàng)" }
    ],
    importDest: [
      { value: "VNHPH", label: "Hải Phòng (VNHPH) — Miền Bắc" },
      { value: "VNSGN", label: "Cát Lái, TP.HCM (VNSGN) — Miền Nam" },
      { value: "VNDAD", label: "Đà Nẵng (VNDAD) — Miền Trung" },
      { value: "VNHAN", label: "Sân bay Nội Bài (VNHAN) — AIR" },
      { value: "VNSGN_AIR", label: "Sân bay Tân Sơn Nhất (VNSGN) — AIR" }
    ],
    exportOrigin: [
      { value: "VNHPH", label: "Hải Phòng, Việt Nam (VNHPH)" },
      { value: "VNSGN", label: "Cát Lái, TP.HCM (VNSGN)" },
      { value: "VNDAD", label: "Đà Nẵng, Việt Nam (VNDAD)" },
      { value: "VNHAN", label: "Sân bay Nội Bài (VNHAN) — AIR" },
      { value: "VNSGN_AIR", label: "Sân bay Tân Sơn Nhất (VNSGN) — AIR" }
    ],
    exportDest: [
      { value: "CNSHA", label: "Thượng Hải, Trung Quốc (CNSHA)" },
      { value: "CNSZX", label: "Thâm Quyến / Quảng Châu (CNSZX)" },
      { value: "CNTXG", label: "Thiên Tân, Trung Quốc (CNTXG)" },
      { value: "USLAX", label: "Los Angeles / Long Beach, Mỹ (USLAX)" },
      { value: "DEHAM", label: "Hamburg / Rotterdam, Châu Âu" },
      { value: "OTHER", label: "Cảng / Sân bay đích khác (ghi ở tên hàng)" }
    ]
  },

  // Tuyến phổ biến (đã chuẩn hóa theo transit thực tế tuyến Trung Quốc -> Việt Nam)
  popularRoutes: [
    {
      id: "sha-hph",
      direction: "import",
      pol: "CNSHA",
      polLabel: "Thượng Hải",
      pod: "VNHPH",
      podLabel: "Hải Phòng",
      mode: "sea_fcl",
      modeLabel: "Sea FCL",
      transit: "4 – 6 ngày",
      scale: "40HQ",
      image: "assets/route-shanghai.jpg",
      tag: "Phổ biến nhất miền Bắc"
    },
    {
      id: "txg-dad",
      direction: "import",
      pol: "CNTXG",
      polLabel: "Thiên Tân",
      pod: "VNSGN",
      podLabel: "Cát Lái / Đà Nẵng",
      mode: "sea_fcl",
      modeLabel: "Sea FCL",
      transit: "5 – 8 ngày",
      scale: "20DC",
      image: "assets/route-tianjin.jpg",
      tag: "Máy công nghiệp miền Bắc TQ"
    },
    {
      id: "szx-han",
      direction: "import",
      pol: "CNSZX",
      polLabel: "Thâm Quyến",
      pod: "VNHAN",
      podLabel: "Nội Bài (AIR)",
      mode: "air",
      modeLabel: "Air Freight",
      transit: "1 – 3 ngày",
      scale: "AIR_STD",
      image: "assets/route-shenzhen.jpg",
      tag: "Linh kiện / Thiết bị gấp"
    }
  ],

  /**
   * Khung giá tham khảo (Cấu trúc 2 khối tách biệt chuẩn báo giá thật Minh Vân):
   * - freightUsd: Cước chính quốc tế (VAT 0%)
   * - destUsd: Phí đầu đến tại cảng/sân bay VN (VAT 8%) — thường chiếm ~25%–35% tổng
   * - validityDays: Hiệu lực báo giá (ngày kể từ hôm nay)
   * Ghi chú: Số liệu dưới đây là KHUNG THAM KHẢO tiêu chuẩn; Pricing cập nhật định kỳ theo Rate Card.
   */
  referenceRates: {
    "CNSHA-VNHPH-20DC": {
      laneName: "Thượng Hải (CNSHA) → Hải Phòng (VNHPH)",
      unit: "1 × 20'DC",
      options: [
        {
          tier: "Tiết kiệm",
          badge: "Ưu tiên chi phí ổn định",
          highlight: false,
          carrierGroup: "Nhóm hãng tàu Nội Á (Tuyến thẳng)",
          transit: "5 – 6 ngày",
          schedule: "2 chuyến/tuần (T4, T7)",
          freeTime: "7 ngày DEM / 7 ngày DET",
          freightUsd: 380,
          destItems: [
            { name: "D/O Fee (Phí lệnh giao hàng)", usd: 45, payer: "Minh Vân xuất HĐ" },
            { name: "THC Đầu đến (Terminal Handling Charge)", usd: 120, payer: "Chi hộ / Thu theo HĐ hãng tàu" },
            { name: "CIC / EBS (Phụ phí mất cân đối vỏ)", usd: 45, payer: "Thu theo hãng tàu" },
            { name: "Handling & Chứng từ thông quan cơ bản", usd: 50, payer: "Minh Vân xuất HĐ" }
          ]
        },
        {
          tier: "Đề xuất tối ưu",
          badge: "Cân bằng lịch tàu & Free time",
          highlight: true,
          carrierGroup: "Nhóm hãng tàu Chính tuyến (Lịch ổn định)",
          transit: "4 – 5 ngày",
          schedule: "3 chuyến/tuần (T2, T4, T6)",
          freeTime: "10 ngày DEM / 10 ngày DET (Rất lợi cho máy móc kiểm tra chuyên ngành)",
          freightUsd: 425,
          destItems: [
            { name: "D/O Fee (Phí lệnh giao hàng)", usd: 45, payer: "Minh Vân xuất HĐ" },
            { name: "THC Đầu đến (Terminal Handling Charge)", usd: 125, payer: "Chi hộ / Thu theo HĐ hãng tàu" },
            { name: "CIC / Cleaning / Seal Fee", usd: 40, payer: "Thu theo hãng tàu" },
            { name: "Handling & Chứng từ thông quan cơ bản", usd: 50, payer: "Minh Vân xuất HĐ" }
          ]
        },
        {
          tier: "Nhanh nhất",
          badge: "Ưu tiên cắt máng & tiến độ nhà máy",
          highlight: false,
          carrierGroup: "Nhóm hãng tàu Express Direct",
          transit: "3 – 4 ngày",
          schedule: "Hàng tuần (Cut-off linh hoạt)",
          freeTime: "7 ngày DEM / 7 ngày DET",
          freightUsd: 480,
          destItems: [
            { name: "D/O Fee (Phí lệnh giao hàng)", usd: 45, payer: "Minh Vân xuất HĐ" },
            { name: "THC Đầu đến (Terminal Handling Charge)", usd: 130, payer: "Chi hộ / Thu theo HĐ hãng tàu" },
            { name: "CIC / Documentation Fee", usd: 45, payer: "Thu theo hãng tàu" },
            { name: "Handling & Ưu tiên làm thủ tục nhanh", usd: 55, payer: "Minh Vân xuất HĐ" }
          ]
        }
      ]
    },
    "CNSHA-VNHPH-40HQ": {
      laneName: "Thượng Hải (CNSHA) → Hải Phòng (VNHPH)",
      unit: "1 × 40'HQ",
      options: [
        {
          tier: "Tiết kiệm",
          badge: "Ưu tiên chi phí ổn định",
          highlight: false,
          carrierGroup: "Nhóm hãng tàu Nội Á (Tuyến thẳng)",
          transit: "5 – 6 ngày",
          schedule: "2 chuyến/tuần",
          freeTime: "7 ngày DEM / 7 ngày DET",
          freightUsd: 540,
          destItems: [
            { name: "D/O Fee (Phí lệnh giao hàng)", usd: 45, payer: "Minh Vân xuất HĐ" },
            { name: "THC Đầu đến (40'HQ)", usd: 185, payer: "Chi hộ / Thu theo HĐ hãng tàu" },
            { name: "CIC / Cleaning / Seal", usd: 75, payer: "Thu theo hãng tàu" },
            { name: "Handling & Chứng từ cơ bản", usd: 60, payer: "Minh Vân xuất HĐ" }
          ]
        },
        {
          tier: "Đề xuất tối ưu",
          badge: "Cân bằng lịch tàu & Free time dài",
          highlight: true,
          carrierGroup: "Nhóm hãng tàu Chính tuyến (Lịch ổn định)",
          transit: "4 – 5 ngày",
          schedule: "3 chuyến/tuần",
          freeTime: "10 ngày DEM / 10 ngày DET (Giảm rủi ro lưu cont khi giám định)",
          freightUsd: 595,
          destItems: [
            { name: "D/O Fee (Phí lệnh giao hàng)", usd: 45, payer: "Minh Vân xuất HĐ" },
            { name: "THC Đầu đến (40'HQ)", usd: 190, payer: "Chi hộ / Thu theo HĐ hãng tàu" },
            { name: "CIC / Cleaning / Seal", usd: 70, payer: "Thu theo hãng tàu" },
            { name: "Handling & Chứng từ cơ bản", usd: 60, payer: "Minh Vân xuất HĐ" }
          ]
        },
        {
          tier: "Nhanh nhất",
          badge: "Ưu tiên tiến độ lắp máy",
          highlight: false,
          carrierGroup: "Nhóm hãng tàu Express Direct",
          transit: "3 – 4 ngày",
          schedule: "Chuyến thẳng cuối tuần",
          freeTime: "7 ngày DEM / 7 ngày DET",
          freightUsd: 660,
          destItems: [
            { name: "D/O Fee (Phí lệnh giao hàng)", usd: 45, payer: "Minh Vân xuất HĐ" },
            { name: "THC Đầu đến (40'HQ)", usd: 195, payer: "Chi hộ / Thu theo HĐ hãng tàu" },
            { name: "CIC / Cleaning / Seal", usd: 75, payer: "Thu theo hãng tàu" },
            { name: "Handling & Ưu tiên thông quan", usd: 65, payer: "Minh Vân xuất HĐ" }
          ]
        }
      ]
    },
    "CNTXG-VNSGN-20DC": {
      laneName: "Thiên Tân (CNTXG) → Cát Lái (VNSGN)",
      unit: "1 × 20'DC",
      options: [
        {
          tier: "Tiết kiệm",
          badge: "Tuyến phổ thông từ Bắc Trung Quốc",
          highlight: false,
          carrierGroup: "Nhóm hãng tàu Nội Á",
          transit: "7 – 9 ngày",
          schedule: "1–2 chuyến/tuần",
          freeTime: "7 ngày DEM / 7 ngày DET",
          freightUsd: 470,
          destItems: [
            { name: "D/O Fee", usd: 45, payer: "Minh Vân xuất HĐ" },
            { name: "THC Đầu đến Cát Lái (20'DC)", usd: 120, payer: "Chi hộ theo HĐ hãng tàu" },
            { name: "CIC / Cleaning / CFS-Port Admin", usd: 45, payer: "Thu theo hãng tàu" },
            { name: "Handling & Chứng từ", usd: 40, payer: "Minh Vân xuất HĐ" }
          ]
        },
        {
          tier: "Đề xuất tối ưu",
          badge: "Lịch thẳng ổn định, hạn chế chuyển tải",
          highlight: true,
          carrierGroup: "Nhóm hãng tàu Direct Service",
          transit: "6 – 7 ngày",
          schedule: "2 chuyến/tuần",
          freeTime: "10 ngày DEM / 7 ngày DET",
          freightUsd: 520,
          destItems: [
            { name: "D/O Fee", usd: 45, payer: "Minh Vân xuất HĐ" },
            { name: "THC Đầu đến Cát Lái (20'DC)", usd: 125, payer: "Chi hộ theo HĐ hãng tàu" },
            { name: "CIC / Cleaning", usd: 40, payer: "Thu theo hãng tàu" },
            { name: "Handling & Chứng từ", usd: 45, payer: "Minh Vân xuất HĐ" }
          ]
        },
        {
          tier: "Nhanh nhất",
          badge: "Ưu tiên lấy cont & giao nhanh",
          highlight: false,
          carrierGroup: "Nhóm hãng tàu Express",
          transit: "5 – 6 ngày",
          schedule: "Chuyến cố định thứ 5",
          freeTime: "7 ngày DEM / 7 ngày DET",
          freightUsd: 585,
          destItems: [
            { name: "D/O Fee", usd: 45, payer: "Minh Vân xuất HĐ" },
            { name: "THC Đầu đến Cát Lái (20'DC)", usd: 130, payer: "Chi hộ theo HĐ hãng tàu" },
            { name: "CIC / Cleaning", usd: 45, payer: "Thu theo hãng tàu" },
            { name: "Handling & Ưu tiên chứng từ", usd: 50, payer: "Minh Vân xuất HĐ" }
          ]
        }
      ]
    },
    "CNTXG-VNSGN-40HQ": {
      laneName: "Thiên Tân (CNTXG) → Cát Lái (VNSGN)",
      unit: "1 × 40'HQ",
      options: [
        {
          tier: "Tiết kiệm",
          badge: "Tuyến phổ thông từ Bắc Trung Quốc",
          highlight: false,
          carrierGroup: "Nhóm hãng tàu Nội Á",
          transit: "7 – 9 ngày",
          schedule: "1–2 chuyến/tuần",
          freeTime: "7 ngày DEM / 7 ngày DET",
          freightUsd: 690,
          destItems: [
            { name: "D/O Fee", usd: 45, payer: "Minh Vân xuất HĐ" },
            { name: "THC Đầu đến Cát Lái (40'HQ)", usd: 185, payer: "Chi hộ theo HĐ hãng tàu" },
            { name: "CIC / Cleaning / Seal", usd: 75, payer: "Thu theo hãng tàu" },
            { name: "Handling & Chứng từ", usd: 55, payer: "Minh Vân xuất HĐ" }
          ]
        },
        {
          tier: "Đề xuất tối ưu",
          badge: "Lịch thẳng ổn định, Free time dài",
          highlight: true,
          carrierGroup: "Nhóm hãng tàu Direct Service",
          transit: "6 – 7 ngày",
          schedule: "2 chuyến/tuần",
          freeTime: "10 ngày DEM / 10 ngày DET (An toàn cho kiểm tra chuyên ngành)",
          freightUsd: 760,
          destItems: [
            { name: "D/O Fee", usd: 45, payer: "Minh Vân xuất HĐ" },
            { name: "THC Đầu đến Cát Lái (40'HQ)", usd: 190, payer: "Chi hộ theo HĐ hãng tàu" },
            { name: "CIC / Cleaning / Seal", usd: 70, payer: "Thu theo hãng tàu" },
            { name: "Handling & Chứng từ", usd: 60, payer: "Minh Vân xuất HĐ" }
          ]
        },
        {
          tier: "Nhanh nhất",
          badge: "Ưu tiên lịch lắp đặt nhà máy",
          highlight: false,
          carrierGroup: "Nhóm hãng tàu Express",
          transit: "5 – 6 ngày",
          schedule: "Chuyến cố định thứ 5",
          freeTime: "7 ngày DEM / 7 ngày DET",
          freightUsd: 840,
          destItems: [
            { name: "D/O Fee", usd: 45, payer: "Minh Vân xuất HĐ" },
            { name: "THC Đầu đến Cát Lái (40'HQ)", usd: 195, payer: "Chi hộ theo HĐ hãng tàu" },
            { name: "CIC / Cleaning / Seal", usd: 75, payer: "Thu theo hãng tàu" },
            { name: "Handling & Ưu tiên chứng từ", usd: 65, payer: "Minh Vân xuất HĐ" }
          ]
        }
      ]
    },
    "CN-VN-LCL": {
      laneName: "Trung Quốc → Việt Nam (Hàng lẻ LCL)",
      unit: "Hàng lẻ đóng kiện gỗ (ước tính 3 CBM)",
      pricingType: "lcl",
      defaultCbm: 3,
      options: [
        {
          tier: "Tiết kiệm",
          badge: "Gom cont LCL phổ thông (tối ưu kiện 1–5 CBM)",
          highlight: false,
          carrierGroup: "Kho gom LCL trực tiếp (Direct Consol)",
          transit: "6 – 8 ngày",
          schedule: "2 chuyến/tuần",
          freeTime: "5 ngày miễn lưu kho CFS",
          freightUsd: 105,
          perCbmUsd: 35,
          destItems: [
            { name: "D/O Fee (Phí lệnh giao hàng lẻ)", usd: 40, payer: "Minh Vân xuất HĐ" },
            { name: "CFS & THC hàng lẻ đầu đến (ước tính theo CBM)", usd: 115, payer: "Chi hộ / Thu theo kho CFS" },
            { name: "CIC / Handling & Chứng từ hàng lẻ", usd: 55, payer: "Minh Vân xuất HĐ" }
          ]
        },
        {
          tier: "Đề xuất tối ưu",
          badge: "Kho CFS uy tín, hạn chế hư hỏng kiện máy",
          highlight: true,
          carrierGroup: "Kho gom LCL Chính tuyến (Ưu tiên kiện máy)",
          transit: "5 – 6 ngày",
          schedule: "3 chuyến/tuần",
          freeTime: "7 ngày miễn lưu kho CFS",
          freightUsd: 135,
          perCbmUsd: 45,
          destItems: [
            { name: "D/O Fee (Phí lệnh giao hàng lẻ)", usd: 40, payer: "Minh Vân xuất HĐ" },
            { name: "CFS & THC hàng lẻ đầu đến (ước tính theo CBM)", usd: 120, payer: "Chi hộ / Thu theo kho CFS" },
            { name: "Handling, kiểm đếm kiện gỗ & chứng từ", usd: 60, payer: "Minh Vân xuất HĐ" }
          ]
        },
        {
          tier: "Nhanh nhất",
          badge: "Đường bộ/biển nhanh cho kiện cần gấp",
          highlight: false,
          carrierGroup: "Tuyến ghép nhanh (Express Consol)",
          transit: "3 – 5 ngày",
          schedule: "Khởi hành cách ngày",
          freeTime: "5 ngày miễn lưu kho",
          freightUsd: 195,
          perCbmUsd: 65,
          destItems: [
            { name: "D/O Fee & Khai thác ưu tiên", usd: 45, payer: "Minh Vân xuất HĐ" },
            { name: "Phí kho CFS & Bốc xếp xe nâng tại kho", usd: 125, payer: "Chi hộ / Thu theo kho" },
            { name: "Handling & Ưu tiên thông quan nhanh", usd: 65, payer: "Minh Vân xuất HĐ" }
          ]
        }
      ]
    },
    "CNSZX-VNHAN-AIR": {
      laneName: "Thâm Quyến (CNSZX) → Nội Bài (VNHAN)",
      unit: "Air Freight (ước tính theo 300 kg CW)",
      pricingType: "air",
      defaultKg: 300,
      options: [
        {
          tier: "Tiết kiệm",
          badge: "Chuyến gom hàng (Consolidation)",
          highlight: false,
          carrierGroup: "Hàng không thương mại (1 điểm dừng)",
          transit: "2 – 3 ngày",
          schedule: "4 chuyến/tuần",
          freeTime: "Miễn lưu kho 24h theo quy định kho hàng không",
          freightUsd: 690,
          perKgUsd: 2.3,
          destItems: [
            { name: "D/O & Handling sân bay Nội Bài", usd: 55, payer: "Minh Vân xuất HĐ" },
            { name: "Phí lao vụ kho hàng không (ALS/NCTS/ACSV)", usd: 85, payer: "Chi hộ theo hóa đơn kho" },
            { name: "Phí tách vận đơn / Chứng từ", usd: 35, payer: "Minh Vân xuất HĐ" }
          ]
        },
        {
          tier: "Đề xuất tối ưu",
          badge: "Bay thẳng — an toàn cho linh kiện/máy chính xác",
          highlight: true,
          carrierGroup: "Chuyến bay thẳng (Direct Flight)",
          transit: "1 – 2 ngày",
          schedule: "Hàng ngày",
          freeTime: "Miễn lưu kho 24h",
          freightUsd: 810,
          perKgUsd: 2.7,
          destItems: [
            { name: "D/O & Handling sân bay Nội Bài", usd: 55, payer: "Minh Vân xuất HĐ" },
            { name: "Phí lao vụ kho hàng không (ALS/NCTS/ACSV)", usd: 85, payer: "Chi hộ theo hóa đơn kho" },
            { name: "Phí chứng từ & ưu tiên lấy hàng nhanh", usd: 45, payer: "Minh Vân xuất HĐ" }
          ]
        },
        {
          tier: "Hỏa tốc",
          badge: "Ưu tiên lên chuyến sớm nhất (NFO)",
          highlight: false,
          carrierGroup: "Express Priority Cargo",
          transit: "24 giờ",
          schedule: "Chuyến kế tiếp ngay trong ngày",
          freeTime: "Lấy hàng trong ngày",
          freightUsd: 1050,
          perKgUsd: 3.5,
          destItems: [
            { name: "D/O & Handling ưu tiên", usd: 65, payer: "Minh Vân xuất HĐ" },
            { name: "Phí kho & khai thác nhanh sân bay", usd: 95, payer: "Chi hộ theo hóa đơn kho" },
            { name: "Điều phối nhận hàng ngoài giờ", usd: 55, payer: "Minh Vân xuất HĐ" }
          ]
        }
      ]
    }
  }
};
