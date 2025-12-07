// قائمة الفنيين للنجارة 
    const technicians = [
      { id: 1, name: "Ali Carpenter", job: "Door Repair Specialist", availability: ["09:00", "12:00", "15:00"], serviceId: 1 },
      { id: 2, name: "Huda Al-Kabir", job: "Kitchen Cabinet Expert", availability: ["10:00", "13:00", "16:00"], serviceId: 2 },
      { id: 3, name: "Samer Wood", job: "Wood Ceiling Installer", availability: ["09:30", "14:00", "17:00"], serviceId: 3 },
      { id: 4, name: "Layla Plaster", job: "Plastering Expert", availability: ["08:00", "11:00", "14:00"], serviceId: 4 },
      { id: 5, name: "Omar Painter", job: "Exterior Painting Specialist", availability: ["09:00", "12:00", "15:00"], serviceId: 5 }
    ];

    // عناصر من الصفحة ( لتخزين مراجع من ال html)
    const techList = document.getElementById("techGrid");
    const serviceItems = document.querySelectorAll(".service-item");
    const backdrop = document.getElementById("modal");
    const techInfo = document.getElementById("techInfo");
    const bookingForm = document.getElementById("bookingForm");
    const technicianIdInput = document.getElementById("technician_id");
    const serviceIdInput = document.getElementById("service_id");
    const cancelBtn = document.getElementById("cancelBtn");

    let currentServiceId = 1;

    // دالة تعرض الفنيين حسب الخدمة
    function renderTechnicians(serviceId) {
      techList.innerHTML = "";

      const filteredTechs = technicians.filter(t => t.serviceId === serviceId);

      if (filteredTechs.length === 0) {
        techList.innerHTML = "<p>No technicians available for this service.</p>";
        return;
      }

      filteredTechs.forEach(tech => {
        const card = document.createElement("div");
        card.className = "tech-card";

        card.innerHTML = `
          <div class="tech-head">
            <div class="tech-avatar">${tech.name.charAt(0)}</div>
            <div>
              <h4 class="tech-name">${tech.name}</h4>
              <p class="tech-job">${tech.job}</p>
            </div>
          </div>
          <div class="availability">
            ${tech.availability.map(time => `<span class="slot">${time}</span>`).join("")}
          </div>
          <div class="tech-actions">
            <button class="btn-confirm">Confirm</button>
          </div>
        `;

        // زر التأكيد يفتح المودال
        const confirmBtn = card.querySelector(".btn-confirm");
        confirmBtn.addEventListener("click", () => {
          openModal(tech, serviceId);
        });

        techList.appendChild(card);
      });
    }

    // فتح الحجز
    function openModal(tech, serviceId) {
      technicianIdInput.value = tech.id;
      serviceIdInput.value = serviceId;
      techInfo.textContent = `${tech.name} — ${tech.job} (Service: ${getServiceName(serviceId)})`;

      backdrop.classList.add("active");
      backdrop.setAttribute("aria-hidden", "false");
    }

    // إغلاق الحجز
    function closeModal() {
      backdrop.classList.remove("active");
      backdrop.setAttribute("aria-hidden", "true");
      bookingForm.reset();
    }

    // دالة تجيب اسم الخدمة حسب الـ ID
    function getServiceName(id) {
      const item = document.querySelector(`.service-item[data-id="${id}"]`);
      return item ? item.textContent : "Unknown Service";
    }

    // تغيير الخدمة عند الضغط
    serviceItems.forEach(item => {
      item.addEventListener("click", () => {
        serviceItems.forEach(i => i.classList.remove("active"));
        item.classList.add("active");
        currentServiceId = Number(item.dataset.id);
        renderTechnicians(currentServiceId);
      });
    });

    // زر الإلغاء في الحجز
    cancelBtn.addEventListener("click", closeModal);

    // تأكيد الحجز
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Booking confirmed! Thank you.");
      closeModal();
    });

    // أول عرض في الصفحة يعني الاشي الافتراضي 
    renderTechnicians(currentServiceId);