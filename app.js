(function () {
  const D = window.GUIDE_DATA;
  let currentAgeId = "6m";
  let searchIndex = [];

  // Chuẩn hóa tiếng Việt không dấu để tìm kiếm dễ dàng trên điện thoại
  function normalizeVi(str) {
    if (!str) return "";
    return str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Chuyển Tab
  function switchTab(tabId, optionalAgeId) {
    document.querySelectorAll(".tab-panel").forEach((el) => {
      el.classList.toggle("active", el.id === tabId);
    });
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.target === tabId);
    });
    if (optionalAgeId) {
      renderAgeStage(optionalAgeId);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 1. RENDER TAB THEO ĐỘ TUỔI
  function initAgeSelector() {
    const wrap = document.getElementById("ageSelector");
    wrap.innerHTML = D.ageStages
      .map(
        (s) => `
      <button type="button" class="age-pill ${s.id === currentAgeId ? "active" : ""}" data-age="${s.id}" role="tab">
        <span class="age-num">${escapeHtml(s.label)}</span>
        <span class="age-sub">${escapeHtml(s.subLabel)}</span>
      </button>`
      )
      .join("");

    wrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".age-pill");
      if (!btn) return;
      renderAgeStage(btn.dataset.age);
    });
  }

  function renderAgeStage(ageId) {
    currentAgeId = ageId;
    document.querySelectorAll(".age-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.age === ageId);
    });

    const s = D.ageStages.find((x) => x.id === ageId) || D.ageStages[0];
    const p = s.portionPerMeal;
    const container = document.getElementById("ageDetailContainer");

    container.innerHTML = `
      <div class="age-hero">
        <div class="age-hero-top">
          <h3>Bé ${escapeHtml(s.label)} (${escapeHtml(s.subLabel)})</h3>
          <span class="stage-tag">${escapeHtml(s.stageGroup)}</span>
        </div>
        <div class="hero-metrics">
          <div class="metric-box">
            <span class="metric-label">Số bữa ăn/ngày</span>
            <span class="metric-val">${escapeHtml(s.mealsPerDay)}</span>
          </div>
          <div class="metric-box">
            <span class="metric-label">Bữa phụ</span>
            <span class="metric-val">${escapeHtml(s.snacksPerDay)}</span>
          </div>
          <div class="metric-box">
            <span class="metric-label">Lượng mỗi bữa</span>
            <span class="metric-val">${escapeHtml(p.totalVolume)}</span>
          </div>
          <div class="metric-box">
            <span class="metric-label">Nước uống thêm</span>
            <span class="metric-val">${escapeHtml(s.waterExtra.split("(")[0].trim())}</span>
          </div>
        </div>
      </div>

      <article class="card">
        <h3>⚖️ Định lượng thực phẩm sống, sạch / 1 bữa ăn</h3>
        <div class="portion-grid">
          <div class="portion-item">
            <span class="p-label">🌾 Ngũ cốc (gạo/bột)</span>
            <span class="p-val">${escapeHtml(p.cereal)}</span>
          </div>
          <div class="portion-item">
            <span class="p-label">🥬 Rau / củ</span>
            <span class="p-val">${escapeHtml(p.veggie)}</span>
          </div>
          <div class="portion-item">
            <span class="p-label">🥩 Thịt hoặc cá</span>
            <span class="p-val">${escapeHtml(p.meatFish)}</span>
          </div>
          <div class="portion-item">
            <span class="p-label">🫒 Dầu ăn / mỡ</span>
            <span class="p-val">${escapeHtml(p.oilFat)}</span>
          </div>
          <div class="portion-item">
            <span class="p-label">🥚 Đạm thay thế (Trứng)</span>
            <span class="p-val">${escapeHtml(p.eggAlt)}</span>
          </div>
          <div class="portion-item">
            <span class="p-label">🫘 Đạm thay thế (Đậu phụ)</span>
            <span class="p-val">${escapeHtml(p.tofuAlt)}</span>
          </div>
          <div class="portion-item full-span">
            <span class="p-label">🤱 Lượng sữa mẹ / sữa công thức cả ngày</span>
            <span class="p-val">${escapeHtml(s.milkNote)}</span>
          </div>
        </div>
      </article>

      <article class="card">
        <h3>🥣 Độ đặc, độ thô & Loại thức ăn</h3>
        <p><strong>Hình thức chế biến:</strong> ${escapeHtml(s.texture)}</p>
        <p><strong>Món ăn phù hợp:</strong> ${escapeHtml(s.foodTypes)}</p>
        <div class="tip-callout">${escapeHtml(s.textureTip)}</div>
      </article>

      <article class="card">
        <h3>🦷 Kỹ năng nhai nuốt & Tâm vận động</h3>
        <p><strong>Răng miệng & Tiêu hóa:</strong> ${escapeHtml(s.oralSkill)}</p>
        <p><strong>Vận động & Tâm lý:</strong> ${escapeHtml(s.motorPsych)}</p>
        <h4>Lưu ý thực hành giai đoạn ${escapeHtml(s.label)}:</h4>
        <ul class="check-bullet-list">
          ${s.feedingTips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
        </ul>
      </article>
    `;
  }

  // 2. RENDER TAB CÔNG CỤ TƯƠNG TÁC
  function initTools() {
    // MDD & MAD Checker
    const checklistWrap = document.getElementById("mddChecklist");
    checklistWrap.innerHTML = D.mddGroups
      .map(
        (g) => `
      <label class="check-card" data-group="${g.id}">
        <input type="checkbox" class="mdd-cb" value="${g.id}" ${g.id === 1 ? "checked" : ""} />
        <div>
          <span class="check-card-title">${g.icon} Nhóm ${g.id}: ${escapeHtml(g.name)}</span>
          <span class="check-card-sub">${escapeHtml(g.detail)}</span>
        </div>
      </label>`
      )
      .join("");

    const ageSel = document.getElementById("madAgeSelect");
    const bfSel = document.getElementById("madBreastfedSelect");
    const mealsInput = document.getElementById("madMealsInput");
    const milkInput = document.getElementById("madMilkFeedsInput");
    const nonBmWrap = document.getElementById("nonBmMilkWrap");

    function updateMadResult() {
      const isBf = bfSel.value === "yes";
      nonBmWrap.classList.toggle("hidden", isBf);

      // Đồng bộ checkbox Nhóm 1 (Sữa mẹ) khi đổi trạng thái bú mẹ
      const cb1 = checklistWrap.querySelector('input[value="1"]');
      if (!isBf && cb1.checked) {
        cb1.checked = false;
      }

      checklistWrap.querySelectorAll(".check-card").forEach((card) => {
        const cb = card.querySelector("input");
        card.classList.toggle("checked", cb.checked);
      });

      const checkedIds = Array.from(checklistWrap.querySelectorAll(".mdd-cb:checked")).map((el) =>
        Number(el.value)
      );
      const groupCount = checkedIds.length;
      const mddPass = groupCount >= 5;

      const meals = Number(mealsInput.value) || 0;
      const milkFeeds = Number(milkInput.value) || 0;
      let minMealsRequired = 3;
      let mmfPass = false;

      if (isBf) {
        minMealsRequired = ageSel.value === "6-8" ? 2 : 3;
        mmfPass = meals >= minMealsRequired;
      } else {
        minMealsRequired = 4;
        mmfPass = meals + milkFeeds >= 4;
      }

      const madPass = isBf ? mddPass && mmfPass : mddPass && mmfPass && milkFeeds >= 2;
      const hasAnimalFood = checkedIds.includes(5) || checkedIds.includes(6);
      const hasVegFruit = checkedIds.includes(7) || checkedIds.includes(8);

      const box = document.getElementById("madResultBox");
      box.className = `result-banner ${madPass ? "pass" : "warn"}`;

      let tips = [];
      if (!mddPass) tips.push(`Cần thêm <strong>${5 - groupCount} nhóm thực phẩm</strong> nữa để đạt Đa dạng tối thiểu (≥ 5/8 nhóm).`);
      if (!mmfPass) {
        tips.push(
          isBf
            ? `Số bữa đặc/mềm tối thiểu cho bé bú mẹ (${ageSel.value} tháng) là <strong>≥ ${minMealsRequired} bữa/ngày</strong>.`
            : `Trẻ không bú mẹ cần tổng số bữa ăn + bữa sữa <strong>≥ 4 lần/ngày</strong>.`
        );
      }
      if (!isBf && milkFeeds < 2) tips.push("Trẻ không bú mẹ cần ít nhất <strong>2 lần uống sữa ngoài/ngày</strong>.");
      if (!hasAnimalFood) tips.push("Khuyến nghị bổ sung <strong>thịt/cá/tôm/gan hoặc trứng</strong> hàng ngày để đủ Sắt & Kẽm (chỉ số EFF).");
      if (!hasVegFruit) tips.push("Bé chưa có <strong>rau củ hoặc trái cây</strong> hôm qua — hãy thêm rau lá xanh/quả chín (tránh chỉ số ZVF).");

      box.innerHTML = `
        <div><strong>Kết quả: ${groupCount}/8 nhóm thực phẩm</strong> • ${
        madPass
          ? "✅ ĐẠT Chế độ ăn chấp nhận tối thiểu (MAD)"
          : "⚠️ CHƯA ĐẠT chuẩn tối thiểu (MAD)"
      }</div>
        <div style="margin-top:4px;font-size:0.85rem;">
          • Đa dạng thực phẩm (MDD ≥ 5 nhóm): <strong>${mddPass ? "Đạt" : "Chưa đạt"}</strong><br/>
          • Tần suất bữa tối thiểu (MMF): <strong>${mmfPass ? "Đạt" : "Chưa đạt"}</strong>
        </div>
        ${tips.length ? `<ul class="check-bullet-list">${tips.map((t) => `<li>${t}</li>`).join("")}</ul>` : ""}
      `;
    }

    checklistWrap.addEventListener("change", updateMadResult);
    ageSel.addEventListener("change", updateMadResult);
    bfSel.addEventListener("change", () => {
      const cb1 = checklistWrap.querySelector('input[value="1"]');
      cb1.checked = bfSel.value === "yes";
      updateMadResult();
    });
    mealsInput.addEventListener("input", updateMadResult);
    milkInput.addEventListener("input", updateMadResult);

    document.getElementById("resetMddBtn").addEventListener("click", () => {
      checklistWrap.querySelectorAll(".mdd-cb").forEach((cb) => {
        cb.checked = bfSel.value === "yes" && cb.value === "1";
      });
      updateMadResult();
    });
    updateMadResult();

    // Công cụ tính Nước (Mục 3.1.9)
    const wInput = document.getElementById("waterWeightInput");
    const wAge = document.getElementById("waterAgeSelect");
    function updateWaterCalc() {
      const kg = Math.max(1, parseFloat(wInput.value) || 0);
      let totalFluid = 0;
      if (kg <= 10) {
        totalFluid = Math.round(kg * 100);
      } else {
        totalFluid = Math.round(1000 + (kg - 10) * 50);
      }

      const extraMap = {
        "6-8": "50 – 100 ml/ngày",
        "9-11": "120 – 180 ml/ngày",
        "12-23": "250 – 350 ml/ngày"
      };

      document.getElementById("waterResultBox").innerHTML = `
        <div>💧 <strong>Tổng nhu cầu nước (gồm cả sữa & canh/cháo): ~${totalFluid} ml/ngày</strong></div>
        <div style="margin-top:6px;">🥤 <strong>Lượng nước đun sôi để nguội uống thêm tham khảo (${wAge.options[wAge.selectedIndex].text}):</strong> <strong>${extraMap[wAge.value]}</strong> (chia nhiều ngụm nhỏ sau bữa ăn hoặc khi trời nóng, không ép uống).</div>
      `;
    }
    wInput.addEventListener("input", updateWaterCalc);
    wAge.addEventListener("change", updateWaterCalc);
    updateWaterCalc();

    // Checklist sẵn sàng ăn dặm
    const readyWrap = document.getElementById("readinessChecklist");
    readyWrap.innerHTML = D.readinessSigns
      .map(
        (sign, idx) => `
      <label class="check-card">
        <input type="checkbox" class="ready-cb" data-idx="${idx}" />
        <span class="check-card-title">${escapeHtml(sign)}</span>
      </label>`
      )
      .join("");

    function updateReadiness() {
      readyWrap.querySelectorAll(".check-card").forEach((c) => {
        c.classList.toggle("checked", c.querySelector("input").checked);
      });
      const count = readyWrap.querySelectorAll(".ready-cb:checked").length;
      const ageChecked = readyWrap.querySelector('input[data-idx="0"]').checked;
      const res = document.getElementById("readinessResult");

      if (ageChecked && count >= 5) {
        res.className = "result-banner pass";
        res.innerHTML = `✅ <strong>Bé đã sẵn sàng bắt đầu ăn bổ sung! (${count}/6 dấu hiệu)</strong><br/>Bắt đầu với 1 bữa/ngày, 2–3 thìa bột/cháo nghiền mịn và tiếp tục bú mẹ.`;
      } else {
        res.className = "result-banner info";
        res.innerHTML = `ℹ️ <strong>Đã chọn ${count}/6 dấu hiệu.</strong> Thời điểm tối ưu là khi bé <strong>tròn 6 tháng tuổi (180 ngày)</strong> kèm giữ đầu vững, ngồi có hỗ trợ. Không tự ý ăn dặm sớm trước 6 tháng nếu không có chỉ định y tế.`;
      }
    }
    readyWrap.addEventListener("change", updateReadiness);
    updateReadiness();
  }

  // 3. RENDER TAB CHẾ BIẾN & ATTP
  function initCookingTab() {
    document.getElementById("cookingStepsList").innerHTML = D.cookingSteps
      .map(
        (s) => `
      <div class="timeline-step">
        <strong>${escapeHtml(s.step)}</strong>
        <p>${escapeHtml(s.detail)}</p>
      </div>`
      )
      .join("");

    document.getElementById("avoidFoodsList").innerHTML = D.foodSafety.avoidFoods
      .map(
        (a) => `
      <div class="stack-item">
        <strong>⛔ ${escapeHtml(a.food)}</strong>
        <p>${escapeHtml(a.reason)}</p>
      </div>`
      )
      .join("");

    document.getElementById("storageRulesList").innerHTML = D.foodSafety.storageRules
      .map(
        (r) => `
      <div class="storage-item">
        <div class="storage-top">
          <strong>${escapeHtml(r.title)}</strong>
          <span class="storage-limit">${escapeHtml(r.limit)}</span>
        </div>
        <p class="muted">${escapeHtml(r.note)}</p>
      </div>`
      )
      .join("");

    document.getElementById("fiveKeysList").innerHTML = `
      <ul class="check-bullet-list">
        ${D.foodSafety.fiveKeys.map((k) => `<li>${escapeHtml(k)}</li>`).join("")}
      </ul>`;

    document.getElementById("freshSelectionList").innerHTML = D.foodSafety.freshSelection
      .map(
        (f) => `
      <div style="margin-bottom:10px;">
        <strong>• ${escapeHtml(f.group)}:</strong> <span>${escapeHtml(f.tip)}</span>
      </div>`
      )
      .join("");
  }

  // 4. RENDER TAB XỬ TRÍ KHÓ KHĂN
  function initCareTab() {
    const al = D.troubleshooting.allergy;
    document.getElementById("allergyCard").innerHTML = `
      <h3>🚨 ${escapeHtml(al.title)}</h3>
      <div class="emergency-banner">${escapeHtml(al.emergency)}</div>
      <p><strong>Nhóm dễ gây dị ứng phổ biến:</strong></p>
      <div class="pill-list">
        ${al.commonAllergens.map((x) => `<span class="mini-pill">${escapeHtml(x)}</span>`).join("")}
      </div>
      <ul class="check-bullet-list">
        ${al.symptoms.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
      </ul>
      <p class="small-note"><strong>Dự phòng:</strong> ${escapeHtml(al.prevention)}</p>
    `;

    const sk = D.troubleshooting.sickChild;
    document.getElementById("sickChildCard").innerHTML = `
      <h3>🤒 ${escapeHtml(sk.title)}</h3>
      <p><strong>1. Trong khi trẻ đang bị bệnh:</strong></p>
      <ul class="check-bullet-list">
        ${sk.duringIllness.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
      </ul>
      <p style="margin-top:10px;"><strong>2. Sau khi khỏi bệnh (Tăng trưởng bù):</strong></p>
      <ul class="check-bullet-list">
        ${sk.afterIllness.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
      </ul>
    `;

    const pk = D.troubleshooting.pickyEating;
    document.getElementById("pickyEatingCard").innerHTML = `
      <h3>🍽️ ${escapeHtml(pk.title)}</h3>
      <p class="muted">${escapeHtml(pk.definition)}</p>
      <p><strong>Nguyên nhân:</strong> ${escapeHtml(pk.causes)}</p>
      <p><strong>Giải pháp dinh dưỡng:</strong></p>
      <ul class="check-bullet-list">
        ${pk.nutritionCare.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
      </ul>
      <p style="margin-top:10px;"><strong>Giải pháp tâm lý - hành vi:</strong></p>
      <ul class="check-bullet-list">
        ${pk.psychCare.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
      </ul>
    `;

    document.getElementById("growthRedFlagsList").innerHTML = D.troubleshooting.growthRedFlags
      .map((g) => `<li>${escapeHtml(g)}</li>`)
      .join("");

    document.getElementById("mistakesList").innerHTML = D.commonMistakes
      .map(
        (m) => `
      <div class="timeline-step" style="margin-bottom:8px;">
        <strong>${escapeHtml(m.title)}</strong>
        <p>${escapeHtml(m.fix)}</p>
      </div>`
      )
      .join("");
  }

  // 5. RENDER TAB CẨM NANG & BẢNG BIỂU
  function initReferenceTab() {
    document.getElementById("principlesList").innerHTML = D.principles
      .map(
        (p) => `
      <div class="principle-item">
        <span class="p-num">${p.num}</span>
        <div>
          <strong>${escapeHtml(p.title)}</strong>
          <p class="muted">${escapeHtml(p.desc)}</p>
        </div>
      </div>`
      )
      .join("");

    document.getElementById("energyTableWrap").innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>Nhóm tuổi</th>
            <th>Tổng năng lượng (kcal/ngày)</th>
            <th>Cần từ Ăn bổ sung (Sữa mẹ TB)</th>
            <th>Chi tiết theo lượng sữa mẹ</th>
          </tr>
        </thead>
        <tbody>
          ${D.nutritionTables.energy
            .map(
              (r) => `
            <tr>
              <td><strong>${escapeHtml(r.age)}</strong></td>
              <td>${escapeHtml(r.total)}</td>
              <td><strong>${escapeHtml(r.absAvg)}</strong></td>
              <td>${escapeHtml(r.bmLow)}<br/>${escapeHtml(r.bmAvg)}<br/>${escapeHtml(r.bmHigh)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>`;

    document.getElementById("macroTableWrap").innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>Nhóm tuổi</th>
            <th>Protein tổng</th>
            <th>Protein từ ABS</th>
            <th>Lipid tổng (35%)</th>
            <th>Lipid từ ABS (25% / 30%)</th>
          </tr>
        </thead>
        <tbody>
          ${D.nutritionTables.proteinLipid
            .map(
              (r) => `
            <tr>
              <td><strong>${escapeHtml(r.age)}</strong></td>
              <td>${escapeHtml(r.proteinTotal)}</td>
              <td><strong>${escapeHtml(r.proteinAbs)}</strong></td>
              <td>${escapeHtml(r.lipidTotal)}</td>
              <td>${escapeHtml(r.lipidAbs25)} (bú mẹ) / ${escapeHtml(r.lipidAbs30)} (không sữa)</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>`;

    document.getElementById("microTableWrap").innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>Vi chất / ngày</th>
            <th>6–11m (Trai)</th>
            <th>6–11m (Gái)</th>
            <th>12–23m (Trai)</th>
            <th>12–23m (Gái)</th>
          </tr>
        </thead>
        <tbody>
          ${D.nutritionTables.micronutrients
            .map(
              (m) => `
            <tr>
              <td><strong>${escapeHtml(m.name)}</strong></td>
              <td>${escapeHtml(m.m6_11_boy)}</td>
              <td>${escapeHtml(m.m6_11_girl)}</td>
              <td>${escapeHtml(m.m12_23_boy)}</td>
              <td>${escapeHtml(m.m12_23_girl)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
      <p class="small-note">*Khẩu phần giá trị sinh học sắt trung bình (~10% hấp thu). **Giá trị sinh học kẽm trung bình (30%).</p>`;

    document.getElementById("whoIndicatorsWrap").innerHTML = D.whoIndicators
      .map(
        (ind) => `
      <div style="margin-bottom:10px;padding-bottom:8px;border-bottom:1px dashed #e2e8f0;">
        <strong>[${escapeHtml(ind.code)}] ${escapeHtml(ind.name)}</strong>
        <p class="muted">${escapeHtml(ind.rule)}</p>
      </div>`
      )
      .join("");

    document.getElementById("glossaryWrap").innerHTML = D.glossary
      .map(
        (g) => `
      <div style="margin-bottom:10px;">
        <strong>• ${escapeHtml(g.term)}:</strong> <span>${escapeHtml(g.def)}</span>
      </div>`
      )
      .join("");
  }

  // 6. XÂY DỰNG CHỈ MỤC TÌM KIẾM TỨC THÌ (CÓ DẤU & KHÔNG DẤU)
  function buildSearchIndex() {
    const items = [];
    const add = (badge, title, body, tab, ageId) => {
      const raw = `${title} ${body}`;
      items.push({
        badge,
        title,
        body,
        tab,
        ageId: ageId || null,
        norm: normalizeVi(raw)
      });
    };

    D.ageStages.forEach((s) => {
      const p = s.portionPerMeal;
      add(
        `Theo tuổi • ${s.label}`,
        `Thực đơn & Định lượng bé ${s.label} (${s.subLabel})`,
        `${s.mealsPerDay}, mỗi bữa ${p.totalVolume}: Ngũ cốc ${p.cereal}, Thịt/cá ${p.meatFish}, Rau ${p.veggie}, Dầu mỡ ${p.oilFat}. Nước: ${s.waterExtra}. ${s.texture}. ${s.feedingTips.join(" ")}`,
        "tab-age",
        s.id
      );
    });

    D.principles.forEach((p) =>
      add("Nguyên tắc", `Nguyên tắc ${p.num}: ${p.title}`, p.desc, "tab-ref")
    );

    D.cookingSteps.forEach((c) =>
      add("Chế biến", c.step, c.detail, "tab-cook")
    );

    D.foodSafety.avoidFoods.forEach((a) =>
      add("Thực phẩm cần tránh", `Không dùng: ${a.food}`, a.reason, "tab-cook")
    );

    D.foodSafety.storageRules.forEach((r) =>
      add("Bảo quản", `${r.title} (${r.limit})`, r.note, "tab-cook")
    );

    D.foodSafety.freshSelection.forEach((f) =>
      add("Chọn thực phẩm tươi", `Cách chọn ${f.group}`, f.tip, "tab-cook")
    );

    D.commonMistakes.forEach((m) =>
      add("Sai lầm thường gặp", m.title, m.fix, "tab-care")
    );

    add(
      "Xử trí",
      D.troubleshooting.pickyEating.title,
      `${D.troubleshooting.pickyEating.definition} ${D.troubleshooting.pickyEating.nutritionCare.join(" ")} ${D.troubleshooting.pickyEating.psychCare.join(" ")}`,
      "tab-care"
    );

    add(
      "Cấp cứu & Dị ứng",
      D.troubleshooting.allergy.title,
      `${D.troubleshooting.allergy.emergency} ${D.troubleshooting.allergy.commonAllergens.join(", ")}. ${D.troubleshooting.allergy.symptoms.join(" ")}`,
      "tab-care"
    );

    add(
      "Chăm sóc khi ốm",
      D.troubleshooting.sickChild.title,
      `${D.troubleshooting.sickChild.duringIllness.join(" ")} ${D.troubleshooting.sickChild.afterIllness.join(" ")}`,
      "tab-care"
    );

    add(
      "Công cụ tính",
      "Tính lượng nước uống cho trẻ theo cân nặng",
      "Trẻ dưới 10kg: 100ml/kg/ngày. Trẻ 10-20kg: 1000ml + 50ml/kg tăng thêm. 6-8 tháng 50-100ml, 9-11 tháng 120-180ml, 12-23 tháng 250-350ml.",
      "tab-tools"
    );

    D.whoIndicators.forEach((w) =>
      add("Chỉ số CBYT", `Chỉ số ${w.code} - ${w.name}`, w.rule, "tab-ref")
    );

    D.glossary.forEach((g) =>
      add("Thuật ngữ", g.term, g.def, "tab-ref")
    );

    searchIndex = items;
  }

  function initSearch() {
    const input = document.getElementById("globalSearch");
    const clearBtn = document.getElementById("clearSearchBtn");
    const panel = document.getElementById("searchResultsPanel");
    const list = document.getElementById("searchResultsList");
    const countText = document.getElementById("searchCountText");
    const closeBtn = document.getElementById("closeSearchPanel");

    function runSearch(rawQuery) {
      const q = normalizeVi(rawQuery);
      clearBtn.classList.toggle("hidden", !rawQuery.trim());

      if (!q) {
        panel.classList.add("hidden");
        return;
      }

      const tokens = q.split(" ").filter(Boolean);
      const matches = searchIndex.filter((item) =>
        tokens.every((tk) => item.norm.includes(tk))
      );

      panel.classList.remove("hidden");
      countText.textContent = `Tìm thấy ${matches.length} mục phù hợp cho "${rawQuery.trim()}"`;

      if (!matches.length) {
        list.innerHTML = `<div class="card"><p class="muted">Không tìm thấy kết quả. Hãy thử từ khóa ngắn hơn như: <strong>6 tháng</strong>, <strong>mật ong</strong>, <strong>trứng</strong>, <strong>trữ đông</strong>, <strong>biếng ăn</strong>.</p></div>`;
        return;
      }

      list.innerHTML = matches
        .slice(0, 15)
        .map(
          (m, idx) => `
        <div class="result-item" data-idx="${idx}" data-tab="${m.tab}" data-age="${m.ageId || ""}">
          <span class="result-badge">${escapeHtml(m.badge)}</span>
          <h4>${escapeHtml(m.title)}</h4>
          <p>${escapeHtml(m.body.length > 180 ? m.body.slice(0, 180) + "..." : m.body)}</p>
        </div>`
        )
        .join("");
    }

    input.addEventListener("input", (e) => runSearch(e.target.value));

    clearBtn.addEventListener("click", () => {
      input.value = "";
      runSearch("");
      input.focus();
    });

    closeBtn.addEventListener("click", () => {
      panel.classList.add("hidden");
    });

    list.addEventListener("click", (e) => {
      const item = e.target.closest(".result-item");
      if (!item) return;
      panel.classList.add("hidden");
      switchTab(item.dataset.tab, item.dataset.age || null);
    });

    document.getElementById("quickTags").addEventListener("click", (e) => {
      const chip = e.target.closest(".tag-chip");
      if (!chip) return;
      input.value = chip.dataset.query;
      runSearch(chip.dataset.query);
    });
  }

  function initBottomNav() {
    document.querySelector(".bottom-nav").addEventListener("click", (e) => {
      const btn = e.target.closest(".nav-item");
      if (!btn) return;
      document.getElementById("searchResultsPanel").classList.add("hidden");
      switchTab(btn.dataset.target);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initAgeSelector();
    renderAgeStage(currentAgeId);
    initTools();
    initCookingTab();
    initCareTab();
    initReferenceTab();
    buildSearchIndex();
    initSearch();
    initBottomNav();
  });
})();
