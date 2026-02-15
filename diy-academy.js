

// رقم الواتساب بصيغة دولية صحيحة بدون + أو مسافات
// مثال لمصر: 2015XXXXXXX  (20 كود الدولة + الرقم بدون 0 في البداية)
const WHATSAPP_NUMBER = "01020034332";

function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

function buildWhatsAppUrl(message) {
    const base = "https://wa.me/";
    const encodedText = encodeURIComponent(message);
    return `${base}${WHATSAPP_NUMBER}?text=${encodedText}`;
}

function initStaticWhatsAppLinks() {
    const staticLink = document.getElementById("staticWhatsApp");
    const heroLink = document.getElementById("heroWhatsApp");
    const footerLink = document.getElementById("footerWhatsApp");

    const defaultText = "مرحباً، أود الحجز/الاستفسار عن دروس في أكاديمية DIY.";
    const url = buildWhatsAppUrl(defaultText);

    [staticLink, heroLink, footerLink].forEach((el) => {
        if (el) {
            el.href = url;
            el.target = "_blank";
            el.rel = "noopener noreferrer";
        }
    });
}

// تنظيف المدخلات لمنع حقن نصوص خطرة (XSS / اختراق)
function sanitizeInput(str, maxLen) {
    if (typeof str !== "string") return "";
    let s = str
        .trim()
        .replace(/<[^>]*>/g, "")
        .replace(/javascript:/gi, "")
        .replace(/vbscript:/gi, "")
        .replace(/data:/gi, "")
        .replace(/\bon\w+\s*=/gi, "")
        .replace(/expression\s*\(/gi, "")
        .replace(/url\s*\(/gi, "")
        .replace(/[\u0000-\u001F\u007F-\u009F]/g, "");
    if (maxLen && s.length > maxLen) s = s.slice(0, maxLen);
    return s;
}

function handleBookingSubmit(e) {
    e.preventDefault();

    const studentName = sanitizeInput(document.getElementById("studentName")?.value ?? "", 80);
    const parentPhone = sanitizeInput(document.getElementById("parentPhone")?.value ?? "", 20);
    const stageRaw = document.getElementById("stage")?.value || "";
    const stage = sanitizeInput(stageRaw, 60);
    const subjectsChecked = document.querySelectorAll('input[name="subjects"]:checked');
    const subjectsArr = Array.from(subjectsChecked).map((el) => el.value);
    const subjects = subjectsArr.join("، ");
    const preferredTime = sanitizeInput(document.getElementById("preferredTime")?.value ?? "", 150);
    const notes = sanitizeInput(document.getElementById("notes")?.value ?? "", 500);

    if (!studentName || !parentPhone || !stage || subjectsArr.length === 0) {
        alert("من فضلك أكمل البيانات الأساسية (الاسم، رقم ولي الأمر، المرحلة، واختر مادة أو أكثر).");
        return;
    }

    const lines = [
        "طلب حجز / استفسار من موقع أكاديمية DIY:",
        "-----------------------------------",
        `اسم الطالب: ${studentName}`,
        `رقم ولي الأمر: ${parentPhone}`,
        `المرحلة الدراسية: ${stage}`,
        `المواد المطلوبة: ${subjects}`,
        preferredTime ? `الأوقات المناسبة: ${preferredTime}` : "",
        notes ? `ملاحظات إضافية: ${notes}` : "",
        "-----------------------------------",
        "من فضلك تواصل معي لتأكيد التفاصيل."
    ].filter(Boolean);

    const message = lines.join("\n");
    const url = buildWhatsAppUrl(message);

    window.open(url, "_blank", "noopener,noreferrer");
}

function initNavToggle() {
    const toggle = document.getElementById("navToggle");
    const links = document.getElementById("navLinks");
    if (!toggle || !links) return;

    toggle.addEventListener("click", () => {
        links.classList.toggle("open");
    });

    links.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
            links.classList.remove("open");
        });
    });
}

function initYear() {
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear().toString();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    initStaticWhatsAppLinks();
    initNavToggle();
    initYear();
});


