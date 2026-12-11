// Cơ sở dữ liệu chuẩn hóa từ Tài liệu chuyên môn:
// "Hướng dẫn ăn bổ sung cho trẻ em từ 6 tháng tuổi đến 23 tháng tuổi"
// Ban hành kèm theo Quyết định số 318/QĐ-BYT ngày 30 tháng 01 năm 2026 của Bộ Y tế.

window.GUIDE_DATA = {
  meta: {
    title: "Hướng dẫn Ăn bổ sung cho trẻ 6–23 tháng tuổi",
    decision: "Quyết định số 318/QĐ-BYT",
    date: "30/01/2026",
    issuer: "Bộ Y tế - Viện Dinh dưỡng",
    targetAge: "Tròn 6 tháng (180 ngày) đến 23 tháng 29 ngày"
  },

  // Bảng 8 + Bảng 5, 6, 7 + Mục 2.2, 3.1.9, 3.2.2, 3.2.3, 4.3, 5.2
  ageStages: [
    {
      id: "6m",
      label: "6 tháng",
      subLabel: "Tập ăn dặm",
      stageGroup: "Giai đoạn đầu",
      mealsPerDay: "1 bữa chính/ngày",
      snacksPerDay: "Chưa cần bữa phụ",
      milkNote: "Bú mẹ theo nhu cầu (khoảng 760–800 ml/ngày). Sữa mẹ vẫn cung cấp >70% năng lượng.",
      waterExtra: "50–100 ml/ngày (chia vài lần nhỏ sau ăn, không ép)",
      volumePerMeal: "Bắt đầu 2–3 thìa nhỏ → tăng dần ~100 ml (½ bát con)",
      texture: "Dạng sệt lỏng hoặc nghiền mịn",
      textureTip: "Khi nghiêng thìa, bột nằm trên thìa, không chảy thành dòng loãng.",
      foodTypes: "Bột loãng → đặc dần, cháo nghiền/xay nhuyễn, rau củ nghiền mịn, lòng đỏ trứng, thịt/cá xay mịn.",
      portionPerMeal: {
        totalVolume: "100 ml",
        cereal: "10 g bột/gạo",
        veggie: "5 g rau/củ",
        meatFish: "7–10 g thịt hoặc cá",
        eggAlt: "Hoặc 1 lòng đỏ trứng gà",
        tofuAlt: "— (tập dần đậu phụ nghiền mịn)",
        oilFat: "2–3 ml dầu/mỡ",
        dailyMilk: "760–800 ml sữa mẹ (hoặc sữa công thức)"
      },
      oralSkill: "Ngậm miệng lấy thức ăn từ thìa, đưa vào sau lưỡi và nuốt. Bắt đầu mọc răng cửa, cử động hàm nhai lên - xuống.",
      motorPsych: "Biết giữ đầu vững, ngồi có hỗ trợ, bắt đầu lẫy/trườn. Thích khám phá bằng miệng; phản ứng rõ với mùi vị lạ.",
      feedingTips: [
        "Mục tiêu chính là tập làm quen cảm giác & kết cấu thức ăn, không đặt nặng lượng ăn.",
        "Áp dụng quy tắc '1 thực phẩm mới trong 3–5 ngày' để theo dõi dị ứng.",
        "Không nêm muối, nước mắm, đường; tận dụng vị ngọt tự nhiên của nguyên liệu.",
        "Trứng gà: dưới 12 tháng tách bỏ lòng trắng, chỉ lấy lòng đỏ quấy tan."
      ]
    },
    {
      id: "7-8m",
      label: "7–8 tháng",
      subLabel: "Nhai trệu trạo",
      stageGroup: "Giai đoạn đầu",
      mealsPerDay: "2 bữa chính/ngày",
      snacksPerDay: "Có thể tập ăn bốc mềm",
      milkNote: "Tiếp tục bú mẹ theo nhu cầu (650–700 ml/ngày). Ưu tiên bú mẹ trước, cách bữa ăn hợp lý.",
      waterExtra: "50–100 ml/ngày (nước đun sôi để nguội)",
      volumePerMeal: "100–120 ml (khoảng ½ bát con)",
      texture: "Thức ăn mềm, nghiền nát được bằng lưỡi và khẩu cái",
      textureTip: "Cháo nấu kỹ, cháo rây, bột đặc, rau củ hấp nghiền (chuối, bí đỏ...).",
      foodTypes: "Cháo rây, bột đặc, thịt/cá/tôm/gan băm nhuyễn, lòng đỏ trứng, đậu phụ, rau lá xanh sẫm nghiền.",
      portionPerMeal: {
        totalVolume: "100–120 ml",
        cereal: "10–15 g gạo/bột",
        veggie: "10 g rau/củ",
        meatFish: "10–15 g thịt hoặc cá",
        eggAlt: "Hoặc 1 lòng đỏ trứng",
        tofuAlt: "Đậu phụ mềm nghiền",
        oilFat: "2–3 ml dầu/mỡ",
        dailyMilk: "650–700 ml/ngày"
      },
      oralSkill: "Dùng lưỡi và khẩu cái (vòm miệng) nghiền nát thức ăn mềm. Tăng trưởng TB: 300–400 g/tháng, dài thêm 1,4–1,6 cm/tháng.",
      motorPsych: "Với đồ vật, chuyền tay này sang tay kia. Bắt đầu tập bốc thức ăn mềm (finger food) để luyện ngón tay.",
      feedingTips: [
        "Tạo nhịp ăn đều đặn 2 bữa/ngày, các bữa chính cách nhau 3–4 giờ.",
        "Khuyến khích tập ăn riêng từng loại thực phẩm hoặc tô màu bát bột tự nhiên để trẻ nhận biết hương vị nguyên bản.",
        "Không thêm muối/nước mắm/đường vào đồ ăn của trẻ."
      ]
    },
    {
      id: "9-11m",
      label: "9–11 tháng",
      subLabel: "Nhai tóp tép",
      stageGroup: "Giai đoạn giữa",
      mealsPerDay: "3 bữa chính/ngày",
      snacksPerDay: "Thêm 1 bữa phụ",
      milkNote: "Tiếp tục bú mẹ ít nhất 3–4 lần/ngày (600–650 ml/ngày). Ăn bổ sung bắt đầu đóng vai trò chính.",
      waterExtra: "120–180 ml/ngày (chia nhiều ngụm nhỏ sau ăn)",
      volumePerMeal: "150–170 ml (½ đến ¾ bát con)",
      texture: "Độ cứng có thể nghiền nát bằng nướu (cháo nguyên hạt, băm nhỏ)",
      textureTip: "Thái miếng nhỏ 5–6 mm hoặc thanh mềm vừa tay cầm để trẻ tập cắn bằng răng cửa & lợi.",
      foodTypes: "Cháo nguyên hạt, thịt/cá băm hoặc xay thô, rau củ thái nhỏ, trái cây mềm cắt miếng cầm tay.",
      portionPerMeal: {
        totalVolume: "150–170 ml",
        cereal: "15–20 g gạo",
        veggie: "10–15 g rau/củ",
        meatFish: "15–20 g thịt hoặc cá",
        eggAlt: "Hoặc 1 lòng đỏ trứng",
        tofuAlt: "Hoặc 30 g đậu phụ",
        oilFat: "2–4 ml dầu/mỡ",
        dailyMilk: "600–650 ml/ngày"
      },
      oralSkill: "Có 4–8 răng; cử động lưỡi sang ngang đưa thức ăn tới nướu răng; biết cong môi quanh cốc.",
      motorPsych: "Tự ngồi vững, bò nhanh, đứng vịn; biết bốc bằng ngón trỏ - cái, tập cầm thìa. Thích bắt chước người lớn ăn.",
      feedingTips: [
        "Giai đoạn rất dễ thiếu Sắt và Kẽm: cần ăn thịt, cá, trứng, gan hàng ngày.",
        "Cho trẻ ngồi ăn cùng thời gian với bữa cơm gia đình để quan sát và học hỏi.",
        "Cho trẻ tập bốc trái cây chín mềm, khoai hấp và tập cầm thìa.",
        "Vẫn hạn chế tối đa muối, mắm, gia vị mặn cho trẻ dưới 1 tuổi."
      ]
    },
    {
      id: "12-18m",
      label: "12–18 tháng",
      subLabel: "Tập nhai răng hàm",
      stageGroup: "Giai đoạn sau",
      mealsPerDay: "3 bữa chính/ngày",
      snacksPerDay: "Thêm 2 bữa phụ",
      milkNote: "Tiếp tục bú mẹ (550–600 ml/ngày, đáp ứng 35–40% năng lượng). Có thể dùng thêm sữa chua, phô mai mềm, sữa tươi tiệt trùng.",
      waterExtra: "250–350 ml/ngày (tăng khi trời nóng, vận động nhiều)",
      volumePerMeal: "170–200 ml (¾ đến gần 1 bát con)",
      texture: "Độ cứng nhai nghiền bằng răng/nướu (cháo hạt, cơm nát, mì/nui mềm)",
      textureTip: "Cắt sợi mì/bún dài 2–3 cm; cơm người lớn hơi cứng có thể thêm chút nước nóng làm mềm.",
      foodTypes: "Cháo hạt, cơm nát, mì/nui/phở mềm, cả quả trứng (lòng đỏ + trắng), thịt cá thái nhỏ, rau củ mềm.",
      portionPerMeal: {
        totalVolume: "170–200 ml",
        cereal: "20–25 g gạo",
        veggie: "20–25 g rau/củ",
        meatFish: "20–25 g thịt hoặc cá",
        eggAlt: "Hoặc 1 quả trứng (cả lòng trắng)",
        tofuAlt: "Hoặc 50–55 g đậu phụ",
        oilFat: "3–5 ml dầu/mỡ",
        dailyMilk: "550–600 ml/ngày"
      },
      oralSkill: "Mọc răng hàm đầu tiên (13–19 tháng); xuất hiện cử động nhai xoay tròn xử lý thịt và rau quả.",
      motorPsych: "Đi độc lập, tự xúc ăn (còn vụng). Xuất hiện tính tự lập & 'khủng hoảng tuổi lên 2' sớm, phản kháng mạnh nếu bị ép ăn.",
      feedingTips: [
        "Trẻ từ 12 tháng đã ăn được nguyên quả trứng và sữa tươi tiệt trùng không đường.",
        "Khuyến khích trẻ có ghế ngồi riêng cùng bàn ăn gia đình, tự cầm thìa và uống cốc.",
        "Nêm nhạt hơn khẩu vị người lớn; tuyệt đối tránh đồ chiên rán công nghiệp, nước ngọt."
      ]
    },
    {
      id: "19-23m",
      label: "19–23 tháng",
      subLabel: "Nhai thành thạo",
      stageGroup: "Giai đoạn sau",
      mealsPerDay: "3 bữa chính/ngày",
      snacksPerDay: "Thêm 2 bữa phụ lành mạnh",
      milkNote: "Tiếp tục duy trì bú mẹ đến 24 tháng hoặc lâu hơn (550–600 ml sữa/ngày). Trẻ không bú mẹ: thêm 2–3 cốc sữa + 1–2 bữa.",
      waterExtra: "250–350 ml/ngày (hoặc tính theo cân nặng: 100ml/kg cho 10kg đầu + 50ml/kg tiếp theo)",
      volumePerMeal: "180–220 ml (¾ đến 1 bát con)",
      texture: "Thức ăn gia đình thái nhỏ, nấu mềm",
      textureTip: "Tránh món cứng, tròn trơn (hạt, nho nguyên quả, cà chua bi) hoặc quá dẻo dính (bột nếp) gây hóc nghẹn.",
      foodTypes: "Cơm nát/cơm mềm, mì, bánh mì cắt bỏ viền cứng, đa dạng thịt, cá, hải sản, trứng, đậu, rau xanh và quả chín.",
      portionPerMeal: {
        totalVolume: "180–220 ml",
        cereal: "25–30 g gạo",
        veggie: "20–30 g rau/củ",
        meatFish: "20–25 g thịt hoặc cá",
        eggAlt: "Hoặc 1 quả trứng",
        tofuAlt: "Hoặc 50–55 g đậu phụ",
        oilFat: "3–5 ml dầu/mỡ",
        dailyMilk: "550–600 ml/ngày"
      },
      oralSkill: "Có đủ răng cửa, răng nanh, răng hàm nhỏ (12–16 răng khi 23–24 tháng). Nhai, cắn, nghiền, nuốt thành thục.",
      motorPsych: "Chạy, leo trèo, dùng thìa và cốc thành thạo. Hình thành 'cái tôi' mạnh, hay xuất hiện sợ món lạ nhất thời (neophobia).",
      feedingTips: [
        "Giám sát trẻ trong suốt bữa ăn để phòng hóc sặc.",
        "Kiên nhẫn giới thiệu món mới 8–15 lần nếu trẻ từ chối ban đầu, không bỏ cuộc sớm và không ép ăn.",
        "Bữa ăn kéo dài không quá 30 phút; không xem tivi, điện thoại khi ăn."
      ]
    }
  ],

  // 9 Nguyên tắc ăn bổ sung (Mục II.1 - Trang 3-4)
  principles: [
    {
      num: 1,
      title: "Đúng thời điểm & tiếp tục bú mẹ",
      desc: "Bắt đầu khi trẻ tròn 6 tháng tuổi (180 ngày) và tiếp tục bú mẹ đến 24 tháng hoặc lâu hơn."
    },
    {
      num: 2,
      title: "Đủ số bữa, lượng ăn & đậm độ năng lượng",
      desc: "Tăng dần tần suất, lượng và độ đặc theo tuổi. Đạt đậm độ năng lượng 0,8–1 kcal/g, tránh pha loãng."
    },
    {
      num: 3,
      title: "Đa dạng thực phẩm, giàu dinh dưỡng",
      desc: "Đủ 4 nhóm thực phẩm mỗi bữa (bột đường, đạm, béo, rau quả); ăn thịt/cá/trứng và rau quả hàng ngày."
    },
    {
      num: 4,
      title: "Ưu tiên thực phẩm tươi, ít chế biến",
      desc: "Tự nấu từ thực phẩm tươi sẵn có tại địa phương; hạn chế đồ chế biến sẵn nhiều đường, muối, trans-fat."
    },
    {
      num: 5,
      title: "Tránh thực phẩm & đồ uống có hại",
      desc: "Không dùng nước ngọt, bánh kẹo, snack, trà, mật ong (<1 tuổi), thực phẩm siêu chế biến (UPFs)."
    },
    {
      num: 6,
      title: "Thực hành nuôi dưỡng đáp ứng",
      desc: "Quan sát tín hiệu đói - no của trẻ, tương tác vui vẻ, khuyến khích tự ăn, tuyệt đối không ép ăn."
    },
    {
      num: 7,
      title: "Đảm bảo an toàn thực phẩm & vệ sinh",
      desc: "Rửa tay xà phòng, tách sống - chín, nấu chín kỹ, ăn ngay sau nấu, dụng cụ ăn uống sạch riêng biệt."
    },
    {
      num: 8,
      title: "Tăng cường vi chất khi cần thiết",
      desc: "Sử dụng đa vi chất (MNP) hoặc thực phẩm tăng cường sắt, kẽm theo hướng dẫn chuyên môn tại vùng nguy cơ."
    },
    {
      num: 9,
      title: "Theo dõi tăng trưởng hằng tháng",
      desc: "Cân và đo chiều dài mỗi tháng trên biểu đồ WHO để phát hiện sớm nguy cơ suy dinh dưỡng hoặc thừa cân."
    }
  ],

  // 8 nhóm thực phẩm đánh giá MDD (Mục 6.2.2 - Trang 39)
  mddGroups: [
    { id: 1, name: "Sữa mẹ", detail: "Bú mẹ trực tiếp hoặc sữa mẹ vắt ra", icon: "🤱" },
    { id: 2, name: "Ngũ cốc & các loại củ", detail: "Gạo, cháo, bột, mì, bún, phở, ngô, khoai, sắn...", icon: "🌾" },
    { id: 3, name: "Các loại đậu và hạt", detail: "Đậu phụ, đậu xanh, đậu đỏ, đậu nành, đậu lăng, lạc, vừng...", icon: "🫘" },
    { id: 4, name: "Sản phẩm từ sữa", detail: "Sữa công thức, sữa tươi tiệt trùng (≥12m), sữa chua, phô mai...", icon: "🥛" },
    { id: 5, name: "Thịt, cá, hải sản, nội tạng", detail: "Thịt lợn, bò, gà, cá, tôm, cua, gan, tim...", icon: "🥩" },
    { id: 6, name: "Trứng các loại", detail: "Lòng đỏ trứng (<12m) hoặc nguyên quả trứng (≥12m)", icon: "🥚" },
    { id: 7, name: "Rau quả giàu Vitamin A", detail: "Bí đỏ, cà rốt, khoai lang nghệ, đu đủ, xoài chín, rau ngót, cải bó xôi, rau muống, rau dền...", icon: "🥕" },
    { id: 8, name: "Rau củ & trái cây khác", detail: "Chuối, bơ, táo, lê, bầu, bí xanh, su hào, bắp cải...", icon: "🍌" }
  ],

  // Dấu hiệu trẻ sẵn sàng ăn bổ sung (Mục 3.2.1 - Trang 15)
  readinessSigns: [
    "Trẻ tròn 6 tháng tuổi (180 ngày sau sinh)",
    "Trẻ biết giữ đầu vững",
    "Trẻ có thể ngồi khi có hỗ trợ",
    "Trẻ đưa tay ra cầm nắm thức ăn hoặc đưa đồ vật vào miệng",
    "Trẻ tỏ ra quan tâm, hào hứng khi thấy người lớn ăn",
    "Trẻ biết mở miệng và ít dùng lưỡi đẩy ra khi được đút thìa"
  ],

  // Các bảng nhu cầu dinh dưỡng (Bảng 1, 2, 3, 4 - Trang 4-6)
  nutritionTables: {
    energy: [
      {
        age: "6–8 tháng",
        total: "643 (518–776)",
        bmLow: "SM ít (356ml): cần 426 kcal từ ABS",
        bmAvg: "SM TB (677ml): cần 230 kcal từ ABS",
        bmHigh: "SM nhiều (998ml): cần 34 kcal từ ABS",
        absAvg: "230 kcal/ngày"
      },
      {
        age: "9–11 tháng",
        total: "723 (598–848)",
        bmLow: "SM ít (257ml): cần 566 kcal từ ABS",
        bmAvg: "SM TB (621ml): cần 344 kcal từ ABS",
        bmHigh: "SM nhiều (985ml): cần 122 kcal từ ABS",
        absAvg: "344 kcal/ngày"
      },
      {
        age: "12–23 tháng",
        total: "863 (650–1086)",
        bmLow: "SM ít (147ml): cần 773 kcal từ ABS",
        bmAvg: "SM TB (567ml): cần 517 kcal từ ABS",
        bmHigh: "SM nhiều (987ml): cần 261 kcal từ ABS",
        absAvg: "517 kcal/ngày"
      }
    ],
    proteinLipid: [
      { age: "6–8 tháng", proteinTotal: "15 g/ngày (AI)", proteinAbs: "5 g/ngày", lipidTotal: "25,0 g/ngày", lipidAbs25: "6,4 g", lipidAbs30: "7,7 g" },
      { age: "9–11 tháng", proteinTotal: "25 g/ngày (AI)", proteinAbs: "15,5 g/ngày", lipidTotal: "28,1 g/ngày", lipidAbs25: "9,6 g", lipidAbs30: "11,5 g" },
      { age: "12–23 tháng", proteinTotal: "20 g/ngày (RDA)", proteinAbs: "11,5 g/ngày", lipidTotal: "33,6 g/ngày", lipidAbs25: "14,4 g", lipidAbs30: "17,2 g" }
    ],
    micronutrients: [
      { name: "Vitamin A (µg RAE)", m6_11_boy: "400", m6_11_girl: "400", m12_23_boy: "400", m12_23_girl: "350" },
      { name: "Thiamin - B1 (mg)", m6_11_boy: "0,2", m6_11_girl: "0,2", m12_23_boy: "0,5", m12_23_girl: "0,5" },
      { name: "Riboflavin - B2 (mg)", m6_11_boy: "0,4", m6_11_girl: "0,4", m12_23_boy: "0,6", m12_23_girl: "0,5" },
      { name: "Vitamin B6 (mg)", m6_11_boy: "0,3", m6_11_girl: "0,3", m12_23_boy: "0,5", m12_23_girl: "0,5" },
      { name: "Folate (µg)", m6_11_boy: "60", m6_11_girl: "60", m12_23_boy: "90", m12_23_girl: "90" },
      { name: "Vitamin B12 (µg)", m6_11_boy: "0,5", m6_11_girl: "0,5", m12_23_boy: "0,9", m12_23_girl: "0,9" },
      { name: "Vitamin C (mg)", m6_11_boy: "40", m6_11_girl: "40", m12_23_boy: "40", m12_23_girl: "40" },
      { name: "Canxi (mg)", m6_11_boy: "400", m6_11_girl: "400", m12_23_boy: "500", m12_23_girl: "500" },
      { name: "Sắt (mg)*", m6_11_boy: "9,0", m6_11_girl: "8,3", m12_23_boy: "5,4", m12_23_girl: "5,1" },
      { name: "Kẽm (mg)**", m6_11_boy: "4,1", m6_11_girl: "4,1", m12_23_boy: "4,1", m12_23_girl: "4,1" },
      { name: "Natri (mg)", m6_11_boy: "600", m6_11_girl: "600", m12_23_boy: "600", m12_23_girl: "600" },
      { name: "Kali (mg)", m6_11_boy: "700", m6_11_girl: "700", m12_23_boy: "900", m12_23_girl: "900" }
    ]
  },

  // Chế biến, An toàn thực phẩm & Bảo quản (Mục 4 - Trang 19-29)
  cookingSteps: [
    {
      step: "Bước 1: Sơ chế sạch",
      detail: "Thịt cá lọc bỏ gân, xương, băm/nghiền nhỏ (hòa chút nước đánh tan). Trứng gà (<12 tháng) chỉ lấy lòng đỏ. Tôm bóc vỏ, bỏ chỉ đen. Đậu khô ngâm 4–8 giờ. Rau rửa dưới vòi nước chảy (nên hấp chín rồi nghiền để giữ vitamin). Bột có thể ngâm nước 15–30 phút trước khi nấu."
    },
    {
      step: "Bước 2: Nấu chín bột / cháo",
      detail: "Nấu bột: hòa tan bột với nước lạnh, đặt lên bếp khuấy đều tay đến khi sôi, đậy vung đun nhỏ lửa 5 phút. Nấu cháo từ cơm: đun sôi rồi hạ nhỏ lửa 15–20 phút, tắt bếp ủ hơi 7–8 phút."
    },
    {
      step: "Bước 3: Cho đạm và dầu/mỡ",
      detail: "Cho thịt/cá/tôm/gan vào quấy đều, đun nhỏ lửa 5–7 phút cho chín hoàn toàn. Với bột trứng: nhấc nồi ra để hơi nguội rồi đổ lòng đỏ đánh tan vào khuấy nhanh tay tránh vón, sau đó đun sôi lại. Thêm đủ lượng dầu ăn/mỡ (2–5 ml) giúp hấp thu vitamin A, D, E, K và tăng đậm độ năng lượng."
    },
    {
      step: "Bước 4: Cho rau củ",
      detail: "Cho rau củ đã hấp nghiền hoặc rau tươi băm nhỏ vào, khuấy đều, đậy vung đun nhỏ lửa thêm 2 phút."
    },
    {
      step: "Bước 5: Kiểm tra độ chín & độ đặc (Không nêm mặn)",
      detail: "Trẻ dưới 1 tuổi hạn chế nêm nước mắm, muối. Bột chuẩn: chín trong, róc nồi, nghiêng thìa bột KHÔNG chảy thành dòng loãng. Mẹo: Nếu bột quá đặc khó nuốt, có thể dùng nước ép thân trắng giá đỗ (chứa men amylase tự nhiên) cho vào đun sôi lại để làm loãng mà không giảm đậm độ năng lượng."
    }
  ],

  foodSafety: {
    fiveKeys: [
      "1. Giữ vệ sinh sạch sẽ: Rửa tay xà phòng trước khi nấu & cho ăn; bát thìa riêng rửa sạch phơi khô; tuyệt đối KHÔNG nhai mớm hoặc dùng miệng thử thìa của trẻ.",
      "2. Tách riêng sống - chín: Dao, thớt thái đồ sống và đồ chín phải tách riêng để tránh nhiễm chéo.",
      "3. Nấu chín kỹ hoàn toàn: Thịt, gia cầm, trứng, hải sản phải chín hoàn toàn bên trong, không còn màu hồng.",
      "4. Giữ nhiệt độ an toàn: Ăn ngay sau nấu. Không để thức ăn thừa ở nhiệt độ phòng quá 2 giờ. Bảo quản lạnh dưới 5°C và hâm nóng lại trên 70°C trước khi ăn.",
      "5. Nước & nguyên liệu an toàn: Dùng nước đun sôi để nguội/nước lọc chuẩn. Không đựng đồ nóng, dầu mỡ trong túi/ca nhựa kém chất lượng hoặc gói giấy báo (nhiễm chì). Không dùng đồ hộp phồng, gỉ."
    ],
    storageRules: [
      { title: "Nhiệt độ phòng (5–60°C)", limit: "Tối đa 2 giờ", note: "Quá 2 giờ phải bỏ, không dùng lại cho trẻ nhỏ." },
      { title: "Thức ăn pha sẵn / nghiền sẵn mở nắp", limit: "2 giờ (phòng) / 24 giờ (tủ mát)", note: "Không hâm đi hâm lại nhiều lần." },
      { title: "Ngăn mát tủ lạnh (2–5°C)", limit: "Tối đa 4 ngày", note: "Để nguội hoàn toàn mới đậy kín cho vào tủ lạnh, tách biệt đồ sống." },
      { title: "Trữ đông ngăn đá (dưới -18°C)", limit: "Nên dùng trong 7 ngày", note: "Nấu chín → để nguội hẳn → chia khẩu phần vừa 1 bữa vào khay silicon/hộp kín → ghi nhãn ngày. Rã đông ở ngăn mát hoặc ngâm nước lạnh; KHÔNG cấp đông lại sau khi đã rã đông." }
    ],
    avoidFoods: [
      { food: "Mật ong (trẻ dưới 12 tháng)", reason: "Nguy cơ ngộ độc Clostridium botulinum rất nguy hiểm." },
      { food: "Thực phẩm tròn, trơn, cứng, dính", reason: "Các loại hạt nguyên, nho nguyên quả, cà chua bi, cà rốt sống, bánh bột nếp dẻo dính → nguy cơ hóc, sặc đường thở." },
      { food: "Sữa tươi chưa tiệt trùng, phô mai mốc/chưa tiệt trùng", reason: "Tránh sữa 'nhà làm' không kiểm soát vi sinh; tránh phô mai camembert, brie cho trẻ <2 tuổi." },
      { food: "Thực phẩm siêu chế biến (UPFs) & đồ ngọt", reason: "Nước ngọt, nước trái cây đóng hộp, trà, bim bim, xúc xích, mì ăn liền người lớn, bánh kẹo → nghèo vi chất, thừa đường/muối/trans-fat." },
      { food: "Thực phẩm đóng gói hàm lượng muối cao", reason: "Theo CODEX: Natri phải <200 mg/100g (đồ đóng gói) và <100 mg/100 kcal (ngũ cốc thương mại)." }
    ],
    freshSelection: [
      { group: "Đậu đỗ", tip: "Hạt chắc, khô, không mọt hay ẩm mốc (tránh độc tố aflatoxin gây hại gan). Ưu tiên đậu mới thu hoạch <6 tháng. Ngâm 4–8 giờ trước khi nấu." },
      { group: "Thịt lợn, bò, gà", tip: "Màu tươi sáng tự nhiên, ấn tay đàn hồi nhanh, không rỉ dịch nhớt, không mùi lạ." },
      { group: "Cá, tôm", tip: "Cá mang đỏ khép kín, mắt trong hơi lồi, vảy bám chắc. Tôm đầu dính chặt vào thân, vỏ căng đàn hồi." },
      { group: "Trứng tươi", tip: "Vỏ có lớp phấn trắng mỏng (không quá nhẵn bóng), lắc nhẹ không kêu, thả vào nước trứng tươi sẽ chìm." },
      { group: "Rau củ quả", tip: "Tươi sáng, nguyên cuống, cầm chắc tay. Ưu tiên lá xanh thẫm (rau ngót, mồng tơi, rau dền, bó xôi) và củ quả vàng/đỏ (bí đỏ, cà rốt, đu đủ, xoài)." }
    ]
  },

  // 10 Sai lầm & Xử trí vấn đề thường gặp (Mục 3.2.6, 5.3, 5.4 - Trang 18, 31-34)
  commonMistakes: [
    { title: "1. Ăn uống thiếu đa dạng", fix: "Không lặp lại 1 món nhiều ngày; đổi món thường xuyên đủ 4 nhóm và đủ rau, trái cây để tránh táo bón, thiếu vi chất." },
    { title: "2. Nêm gia vị quá sớm hoặc quá nhiều", fix: "Dưới 1 tuổi không cần muối/mắm/đường (sữa mẹ & thực phẩm đã đủ Natri). Trên 1 tuổi vẫn nêm nhạt hơn người lớn để bảo vệ thận và phòng cao huyết áp." },
    { title: "3. Ưu tiên số lượng hơn chất lượng", fix: "Bát cháo chỉ toàn nước hầm xương + gạo sẽ thiếu đạm và sắt. Phải cho trẻ ăn cả phần xác thịt/cá/tôm và dầu mỡ." },
    { title: "4. Ép trẻ ăn khi trẻ không muốn", fix: "Gây sợ ăn, biếng ăn tâm lý và mất phản xạ đói - no tự nhiên. Khi trẻ quay đầu, ngậm chặt miệng thì nên dừng." },
    { title: "5. Cho ăn vặt quá nhiều", fix: "Bánh kẹo, bim bim, nước ngọt gây 'no giả', bỏ bữa chính. Bữa phụ phải là thực phẩm giàu dinh dưỡng (sữa chua, trái cây, khoai củ)." },
    { title: "6. Không có giờ ăn cố định", fix: "Sắp xếp các bữa chính cách nhau 3–4 giờ để dạ dày kịp tiêu hóa và tạo phản xạ đói đúng bữa." },
    { title: "7. Vừa ăn vừa xem tivi, điện thoại, ăn rong", fix: "Khiến trẻ ăn thụ động, không cảm nhận mùi vị. Cần ngồi ghế ăn tại bàn cùng gia đình, không thiết bị điện tử." },
    { title: "8. Bỏ cuộc sớm khi giới thiệu món mới", fix: "Trẻ cần thử 1 món mới từ 8–15 lần mới quen vị. Hãy kiên trì giới thiệu lại nhẹ nhàng vào dịp khác." },
    { title: "9. Không lắng nghe tín hiệu đói - no", fix: "Đừng bắt trẻ ăn hết sạch bát bằng mọi giá. Hãy theo dõi biểu đồ tăng trưởng thay vì đếm từng thìa mỗi bữa." },
    { title: "10. Dùng thức ăn để thưởng/phạt & cha mẹ không làm gương", fix: "Không thưởng kẹo bánh; cha mẹ cần ăn rau quả, ăn đúng bữa làm tấm gương tích cực cho con." }
  ],

  troubleshooting: {
    pickyEating: {
      title: "Biếng ăn ở trẻ nhỏ",
      definition: "Trẻ từ chối ăn, ăn <60% nhu cầu khuyến nghị, bữa ăn kéo dài >30 phút, diễn ra ≥1 tháng kèm chậm tăng trưởng.",
      causes: "Do bệnh lý (tiêu hóa, mọc răng, tai mũi họng, thiếu sắt/kẽm), chế độ ăn sai độ thô/xay nhuyễn quá lâu, hoặc phổ biến nhất là BIẾNG ĂN TÂM LÝ do bị ép ăn.",
      nutritionCare: [
        "Tăng số lần bú mẹ (hoặc vắt sữa cho uống bằng cốc/thìa).",
        "Chia nhiều bữa nhỏ, chế biến mềm, đa dạng màu sắc và ưu tiên món trẻ hứng thú.",
        "Không xay nhuyễn kéo dài: tách riêng từng món trên khay, tập ăn thô/cầm nắm sớm để kích thích vị giác.",
        "Tăng đậm độ dinh dưỡng bằng sữa chua, phô mai mềm hoặc trộn thêm sữa bột/dầu mỡ vào cháo."
      ],
      psychCare: [
        "Giới hạn bữa ăn TỐI ĐA 30 PHÚT: hết 30 phút dù chưa hết cũng dừng, bù vào bữa kế tiếp.",
        "Bày lượng ít một trong khay đẹp mắt để trẻ thấy dễ hoàn thành, ăn hết mới lấy thêm.",
        "Tuyệt đối không ép, không dọa nạt, không ăn rong, không tivi/điện thoại.",
        "Tăng vận động thể lực ngoài trời để trẻ tiêu hao năng lượng và nhanh đói tự nhiên."
      ]
    },
    allergy: {
      title: "Dị ứng thức ăn & Sốc phản vệ",
      commonAllergens: ["Sữa bò / chế phẩm sữa", "Trứng (đặc biệt lòng trắng)", "Lạc (đậu phộng)", "Đậu nành", "Lúa mì", "Cá biển", "Tôm, cua, động vật có vỏ"],
      symptoms: [
        "Trên da: Nổi mẩn đỏ, phát ban, mề đay, bọng nước, ngứa (vài phút đến vài giờ sau ăn).",
        "Tiêu hóa: Đau bụng, buồn nôn, nôn, tiêu chảy hoặc phân lỏng.",
        "Hô hấp: Chảy/nghẹt mũi, thở khò khè, khó thở."
      ],
      emergency: "CẤP CỨU NGAY (Dấu hiệu Sốc phản vệ): Sưng mặt, môi hoặc họng; khó thở, thở rít; nhịp tim nhanh bất thường; choáng váng, lờ đờ hoặc ngất xỉu.",
      prevention: "Thử từng món mới riêng lẻ trong 3–5 ngày với lượng nhỏ tăng dần; ghi nhật ký ăn uống để xác định chính xác tác nhân."
    },
    sickChild: {
      title: "Chăm sóc ăn uống khi trẻ bị ốm & sau ốm",
      duringIllness: [
        "Khi sốt, ho, tiêu chảy, viêm phổi...: nhu cầu năng lượng TĂNG dù trẻ chán ăn.",
        "Cho bú mẹ thường xuyên hơn và lâu hơn bình thường (vừa cấp dinh dưỡng vừa bù dịch).",
        "Uống thêm nước sạch, dung dịch bù điện giải (Oresol) đúng hướng dẫn khi sốt/tiêu chảy.",
        "Chế biến thức ăn lỏng, mềm, dễ tiêu hơn; chia thành nhiều bữa nhỏ trong ngày, kiên nhẫn động viên."
      ],
      afterIllness: [
        "Giai đoạn VÀNG tăng trưởng bù: Trong ít nhất 2 TUẦN sau khi khỏi bệnh, cho trẻ ăn tăng thêm bữa (ví dụ thêm 1 bữa/ngày) và tăng lượng mỗi bữa.",
        "Ưu tiên thực phẩm giàu đạm động vật (thịt, cá, trứng, gan), dầu mỡ và rau quả giàu vitamin cho đến khi trẻ lấy lại cân nặng đã sút."
      ]
    },
    growthRedFlags: [
      "Cân nặng KHÔNG TĂNG liên tiếp trong 2–3 tháng → Cảnh báo nguy cơ SDD nhẹ cân / gầy còm.",
      "Chiều dài tăng RẤT CHẬM (< 0,5 cm/tháng) → Cảnh báo nguy cơ SDD thấp còi.",
      "Đường biểu diễn nằm dưới -1SD (chuẩn WHO) → Nguy cơ SDD cần can thiệp sớm; dưới -2SD → Suy dinh dưỡng.",
      "Lưu ý: Giai đoạn 6–23 tháng trẻ tăng trung bình tổng cộng 4–5 kg và 18–20 cm ('cửa sổ cơ hội' trước 2 tuổi)."
    ]
  },

  // Chỉ số đánh giá cộng đồng cho Cán bộ y tế (Mục 6.2.2 - Trang 39-41)
  whoIndicators: [
    { code: "CBF", name: "Tiếp tục bú sữa mẹ (12–23 tháng)", rule: "% trẻ 12–23 tháng được bú sữa mẹ trong ngày hôm qua." },
    { code: "MDD", name: "Đa dạng thực phẩm tối thiểu (6–23 tháng)", rule: "% trẻ 6–23 tháng ăn ≥ 5 trên 8 nhóm thực phẩm (tính cả sữa mẹ) trong ngày hôm qua." },
    { code: "MMF", name: "Tần suất bữa ăn tối thiểu (6–23 tháng)", rule: "Trẻ bú mẹ: ≥ 2 bữa (6–8 tháng), ≥ 3 bữa (9–23 tháng). Trẻ không bú mẹ: ≥ 4 bữa/lần ăn (gồm cả bữa sữa ngoài)." },
    { code: "MAD", name: "Chế độ ăn chấp nhận tối thiểu (6–23 tháng)", rule: "Trẻ bú mẹ: đạt MDD + MMF. Trẻ không bú mẹ: đạt MDD + MMF + ít nhất 2 lần uống sữa ngoài." },
    { code: "EFF", name: "Tiêu thụ thịt, cá, trứng (6–23 tháng)", rule: "% trẻ ăn ít nhất 1 thực phẩm thuộc Nhóm 5 (thịt/cá/hải sản/nội tạng) hoặc Nhóm 6 (trứng) hôm qua." },
    { code: "SwB", name: "Tiêu thụ đồ uống có đường (cần giảm)", rule: "% trẻ uống bất kỳ đồ uống thêm đường, sữa có đường, nước ngọt, nước ép trái cây đóng hộp/nguyên chất hôm qua." },
    { code: "UFC", name: "Tiêu thụ thực phẩm không lành mạnh (cần giảm)", rule: "% trẻ ăn bánh kẹo ngọt, kem, sô-cô-la, snack/bim bim mặn hôm qua." },
    { code: "ZVF", name: "Không ăn rau quả (cần giảm về 0%)", rule: "% trẻ không ăn bất kỳ loại rau củ hay trái cây nào trong 24 giờ qua." }
  ],

  // Phụ lục 2: Khái niệm chuyên môn (Trang 43-45)
  glossary: [
    { term: "Ăn bổ sung (ABS)", def: "Quá trình cho trẻ ăn thêm thức ăn khác ngoài sữa mẹ khi chỉ sữa mẹ (hoặc sữa công thức) không đáp ứng đủ nhu cầu, từ tròn 6 tháng (180 ngày) đến 23 tháng 29 ngày." },
    { term: "Cho ăn theo đáp ứng", def: "Phương pháp người chăm sóc tương tác, nhận biết và phản hồi kịp thời tín hiệu đói - no của trẻ, khuyến khích trẻ tự ăn, không ép buộc." },
    { term: "Đậm độ năng lượng", def: "Lượng kcal trong 1 đơn vị khối lượng thực phẩm. Thức ăn bổ sung cần đạt 0,8–1,0 kcal/g (cao hơn sữa mẹ ~0,67 kcal/ml)." },
    { term: "Đa vi chất dạng bột (MNPs)", def: "Gói bột vi chất trộn trực tiếp vào thức ăn chín mà không đổi mùi vị. WHO khuyến nghị bổ sung 90 gói/đợt, 2 đợt/năm cách nhau 3 tháng ở vùng thiếu máu cao." },
    { term: "Thực phẩm siêu chế biến (UPFs)", def: "Thực phẩm công nghiệp qua nhiều công đoạn, chứa chất tạo màu, hương liệu, bảo quản, nhiều đường/muối/chất béo xấu, nghèo vi chất (nước ngọt, bim bim, xúc xích, mì liền...)." },
    { term: "Đường tự do", def: "Đường đơn/đôi thêm vào đồ ăn thức uống hoặc đường tự nhiên có trong mật ong, xi-rô, nước ép trái cây và nước trái cây cô đặc." },
    { term: "Bộ luật Code (và NĐ 100/2014/NĐ-CP)", def: "Quy định cấm quảng cáo các sản phẩm thay thế sữa mẹ (sữa công thức cho trẻ nhỏ, bình bú và vú ngậm nhân tạo)." }
  ]
};
