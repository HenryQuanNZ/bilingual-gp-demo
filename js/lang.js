/* lang.js — Bilingual (EN ↔ 中文) text system for Lotus Health / 莲花诊所
 * Usage in HTML:
 *   <span data-i18n="nav_home"></span>          → text content
 *   <input data-i18n-attr="placeholder" data-i18n="ph_name">  → attribute
 * Language preference is saved to localStorage and the <html lang> attribute
 * is switched between "en" and "zh-Hans" for accessibility.
 */

const I18N = {
  /* ---------- Global / Navbar / Footer ---------- */
  brand:            { en: "Lotus Health",            zh: "莲花诊所" },
  nav_home:         { en: "Home",                    zh: "首页" },
  nav_about:        { en: "About",                   zh: "关于我们" },
  nav_services:     { en: "Services",                zh: "诊疗服务" },
  nav_booking:      { en: "Book Now",                zh: "在线预约" },
  nav_intake:       { en: "Intake Form",             zh: "登记表" },

  footer_addr_label:{ en: "Address",                 zh: "地址" },
  footer_addr:      { en: "Level 2, 123 Example Street, Te Aro, Wellington 6011 (demo address)", zh: "惠灵顿蒂阿罗区示例街123号2楼，6011（演示地址）" },
  footer_phone_label:{ en: "Phone",                  zh: "电话" },
  footer_email_label:{ en: "Email",                  zh: "电子邮件" },
  footer_hours_label:{ en: "Hours",                  zh: "诊所时间" },
  footer_hours:     { en: "Mon–Fri 8:30–17:30 · Sat 9:00–13:00", zh: "周一至周五 8:30–17:30 · 周六 9:00–13:00" },
  footer_copy:      { en: "© 2026 Lotus Health. A MakeBusinessShine.com demo.", zh: "© 2026 莲花诊所。MakeBusinessShine.com 演示站点。" },

  /* ---------- Home ---------- */
  hero_title:       { en: "Your Health, Our Priority", zh: "您的健康，我们的使命" },
  hero_subtitle:    { en: "Bilingual GP care for the Vietnamese and Chinese community in Wellington.", zh: "为惠灵顿越南及华人社区提供双语全科医疗服务。" },
  hero_cta_book:    { en: "Book an Appointment",      zh: "立即预约" },
  hero_cta_learn:   { en: "Learn More",              zh: "了解更多" },

  why_title:        { en: "Why Choose Us",            zh: "为何选择我们" },
  why_1_title:      { en: "Bilingual Doctors",        zh: "多语言医生" },
  why_1_body:       { en: "Our team speaks English, Vietnamese and Mandarin — no interpreter needed.", zh: "我们的团队可使用英语、越南语及普通话，无需另请翻译。" },
  why_2_title:      { en: "Online Booking",           zh: "支持在线预约" },
  why_2_body:       { en: "Book your appointment any time, day or night — no phone queue.", zh: "全天候在线预约，无需电话排队。" },
  why_3_title:      { en: "Culturally Sensitive Care",zh: "文化包容的医疗服务" },
  why_3_body:       { en: "Care that respects your background, values and family.", zh: "尊重您的文化背景、价值观与家庭的贴心医疗。" },

  hours_title:      { en: "Opening Hours",            zh: "诊所时间" },
  hours_day:        { en: "Day",                      zh: "日期" },
  hours_time:       { en: "Hours",                    zh: "时间" },
  hours_monfri:     { en: "Monday – Friday",          zh: "周一至周五" },
  hours_monfri_t:   { en: "8:30 – 17:30",             zh: "8:30 – 17:30" },
  hours_sat:        { en: "Saturday",                 zh: "周六" },
  hours_sat_t:      { en: "9:00 – 13:00",             zh: "9:00 – 13:00" },
  hours_sun:        { en: "Sunday & Public Holidays", zh: "周日及公共假期" },
  hours_sun_t:      { en: "Closed",                   zh: "休息" },

  map_title:        { en: "Find Us",                  zh: "诊所位置" },

  /* ---------- About ---------- */
  about_title:      { en: "About Us",                 zh: "关于我们" },
  story_title:      { en: "Our Story",                zh: "诊所故事" },
  story_body:       { en: "Lotus Health was founded to give Wellington's Vietnamese and Chinese families a place where they can talk about their health in their own language. We combine modern New Zealand general practice with cultural understanding, so every patient feels heard, respected and cared for.", zh: "莲花诊所的成立，是为了让惠灵顿的越南与华人家庭能用自己的母语谈论健康。我们将新西兰现代全科医疗与文化理解相结合，让每一位患者都感到被倾听、被尊重、被关怀。" },

  doctors_title:    { en: "Meet the Doctors",         zh: "认识我们的医生" },
  doc1_name:        { en: "Dr. Linh Nguyen",          zh: "阮玲 医生" },
  doc1_lang:        { en: "Speaks: English · Vietnamese · Mandarin", zh: "语言：英语 · 越南语 · 普通话" },
  doc1_qual:        { en: "MBChB, FRNZCGP — 12 years in NZ general practice", zh: "MBChB，FRNZCGP — 12年新西兰全科行医经验" },
  doc2_name:        { en: "Dr. Mei Chen",             zh: "陈梅 医生" },
  doc2_lang:        { en: "Speaks: English · Mandarin · Cantonese", zh: "语言：英语 · 普通话 · 粤语" },
  doc2_qual:        { en: "MBChB, Dip Paeds — special interest in child & women's health", zh: "MBChB，儿科文凭 — 专长于儿童及女性健康" },
  doc3_name:        { en: "Dr. James Tan",            zh: "陈志明 医生" },
  doc3_lang:        { en: "Speaks: English · Mandarin", zh: "语言：英语 · 普通话" },
  doc3_qual:        { en: "MBChB, FRNZCGP — chronic disease & mental health", zh: "MBChB，FRNZCGP — 慢性病及心理健康" },

  values_title:     { en: "Our Values",               zh: "我们的理念" },
  value_1_t:        { en: "Respect",                  zh: "尊重" },
  value_1_b:        { en: "We honour every patient's culture, language and choices.", zh: "我们尊重每位患者的文化、语言与选择。" },
  value_2_t:        { en: "Accessibility",            zh: "可及性" },
  value_2_b:        { en: "Care that is easy to reach — bilingual, online and affordable.", zh: "便于获得的医疗 — 双语、在线、价格合理。" },
  value_3_t:        { en: "Continuity of Care",       zh: "持续照护" },
  value_3_b:        { en: "We build long-term relationships with you and your family.", zh: "我们与您和您的家人建立长期的信任关系。" },

  accred_title:     { en: "Accreditations",           zh: "资质认证" },
  accred_body:      { en: "Lotus Health is a registered general practice with the Royal New Zealand College of General Practitioners (RNZCGP) and Health New Zealand.", zh: "莲花诊所为新西兰皇家全科医学院（RNZCGP）及新西兰卫生部注册的全科诊所。" },

  /* ---------- Services ---------- */
  services_title:   { en: "Our Services",             zh: "诊疗服务" },
  gp_title:         { en: "General GP Services",       zh: "全科医疗服务" },
  svc_1:            { en: "Consultations (standard & long)", zh: "普通及长时问诊" },
  svc_2:            { en: "Chronic disease management", zh: "慢性病管理" },
  svc_3:            { en: "Mental health support",     zh: "心理健康支持" },
  svc_4:            { en: "Women's health",            zh: "女性健康" },
  svc_5:            { en: "Child health",              zh: "儿童健康" },
  svc_6:            { en: "Immigration medicals",      zh: "移民体检" },
  svc_7:            { en: "Cervical smears",           zh: "宫颈涂片检查" },

  fees_title:       { en: "Fees",                      zh: "诊费说明" },
  fees_col_type:    { en: "Patient Type",              zh: "患者类别" },
  fees_col_fee:     { en: "Standard Consult",          zh: "普通问诊费" },
  fees_row1:        { en: "Enrolled adult (18+)",       zh: "已登记成人（18岁以上）" },
  fees_row1_v:      { en: "$45",                        zh: "$45" },
  fees_row2:        { en: "Community Services Card holder", zh: "持社区服务卡者" },
  fees_row2_v:      { en: "$19.50",                     zh: "$19.50" },
  fees_row3:        { en: "Child under 14",             zh: "14岁以下儿童" },
  fees_row3_v:      { en: "Free",                       zh: "免费" },
  fees_note:        { en: "Long consults and procedures may incur additional fees. Please ask reception.", zh: "长时问诊及操作类项目可能产生额外费用，详情请咨询前台。" },

  afterhours_title: { en: "After Hours",               zh: "下班后就医" },
  afterhours_body:  { en: "If you need health advice when we are closed, call Healthline free on 0800 611 116 (interpreters available), or visit your nearest after-hours clinic. In an emergency, dial 111.", zh: "若在诊所休息时段需要医疗建议，请免费拨打 Healthline 健康热线 0800 611 116（提供翻译服务），或前往最近的下班后诊所。紧急情况请拨打 111。" },

  acc_title:        { en: "ACC",                        zh: "意外伤害保险（ACC）" },
  acc_body:         { en: "Lotus Health is an ACC-registered practice. We can treat accident-related injuries and lodge ACC claims on your behalf.", zh: "莲花诊所为 ACC 注册诊所。我们可处理意外相关伤害，并代您提交 ACC 理赔申请。" },

  /* ---------- Booking ---------- */
  booking_title:    { en: "Book an Appointment",       zh: "在线预约" },
  booking_intro:    { en: "New and returning patients welcome. Complete the form below and our staff will confirm your appointment by phone or email within 24 hours.", zh: "欢迎新患者及复诊患者。请填写以下表单，我们的工作人员将在24小时内通过电话或电子邮件与您确认预约。" },
  booking_disclaimer:{ en: "Note: This is a request form, not a live calendar. Your appointment is not confirmed until our staff contact you.", zh: "注意：本表单为预约申请，并非实时排期系统。预约须经本诊所工作人员联系确认后方为成立。" },

  f_name:           { en: "Full Name",                 zh: "姓名" },
  f_dob:            { en: "Date of Birth",             zh: "出生日期" },
  f_phone:          { en: "Phone Number",              zh: "联系电话" },
  f_email:          { en: "Email",                     zh: "电子邮件" },
  f_doctor:         { en: "Preferred Doctor",          zh: "首选医生" },
  f_appt_type:      { en: "Appointment Type",          zh: "预约类型" },
  f_pref_date:      { en: "Preferred Date",            zh: "首选日期" },
  f_pref_time:      { en: "Preferred Time",            zh: "首选时间" },
  f_reason:         { en: "Brief reason for visit",    zh: "就诊原因（简述）" },
  f_lang_pref:      { en: "Language preference during consult", zh: "问诊语言偏好" },

  opt_any:          { en: "No preference",             zh: "无特别要求" },
  opt_standard:     { en: "Standard (15 min)",         zh: "普通（15分钟）" },
  opt_long:         { en: "Long (30 min)",             zh: "长时（30分钟）" },
  opt_phone:        { en: "Phone consult",             zh: "电话问诊" },
  opt_morning:      { en: "Morning",                   zh: "上午" },
  opt_afternoon:    { en: "Afternoon",                 zh: "下午" },
  opt_english:      { en: "English",                   zh: "英语" },
  opt_mandarin:     { en: "Mandarin / 普通话",         zh: "普通话" },
  opt_viet:         { en: "Vietnamese / Tiếng Việt",   zh: "越南语" },

  btn_submit:       { en: "Submit",                    zh: "提交" },
  booking_success:  { en: "Thank you! Your booking request has been received. Our staff will contact you within 24 hours to confirm.", zh: "谢谢！我们已收到您的预约申请。工作人员将在24小时内与您联系确认。" },

  /* ---------- Intake ---------- */
  intake_title:     { en: "New Patient Intake Form",   zh: "新患者登记表" },
  intake_intro:     { en: "Please complete this form before your first visit. It helps us care for you safely.", zh: "请在首次就诊前填写本表单，以便我们为您提供安全的医疗服务。" },

  partA:            { en: "Part A — Personal Details",  zh: "第一部分 — 个人信息" },
  i_pref_name:      { en: "Preferred Name",            zh: "常用名" },
  i_gender:         { en: "Gender",                    zh: "性别" },
  i_nhi:            { en: "NHI Number (if known)",     zh: "NHI 编号（如已知）" },
  i_address:        { en: "Address",                   zh: "地址" },
  i_emergency:      { en: "Emergency Contact (name & phone)", zh: "紧急联系人（姓名及电话）" },
  opt_male:         { en: "Male",                      zh: "男" },
  opt_female:       { en: "Female",                    zh: "女" },
  opt_nonbinary:    { en: "Non-binary",               zh: "非二元性别" },
  opt_noanswer:     { en: "Prefer not to say",         zh: "不愿透露" },

  partB:            { en: "Part B — Health History",    zh: "第二部分 — 健康史" },
  i_meds:           { en: "Current medications",        zh: "目前用药情况" },
  i_allergies:      { en: "Known allergies",            zh: "已知过敏" },
  i_surgeries:      { en: "Previous surgeries",         zh: "既往手术" },
  i_chronic:        { en: "Chronic conditions (tick all that apply)", zh: "慢性疾病（请勾选所有适用项）" },
  chk_diabetes:     { en: "Diabetes",                   zh: "糖尿病" },
  chk_hyper:        { en: "Hypertension",               zh: "高血压" },
  chk_asthma:       { en: "Asthma",                     zh: "哮喘" },
  chk_heart:        { en: "Heart disease",              zh: "心脏病" },
  chk_other:        { en: "Other",                      zh: "其他" },
  i_family:         { en: "Family history",             zh: "家族病史" },

  partC:            { en: "Part C — Lifestyle",          zh: "第三部分 — 生活方式" },
  i_smoking:        { en: "Smoking status",             zh: "吸烟状况" },
  opt_never:        { en: "Never",                      zh: "从不" },
  opt_former:       { en: "Former",                     zh: "曾经" },
  opt_current:      { en: "Current",                    zh: "目前吸烟" },
  i_alcohol:        { en: "Alcohol use",                zh: "饮酒情况" },
  i_exercise:       { en: "Exercise frequency",         zh: "运动频率" },

  partD:            { en: "Part D — Consult Preferences", zh: "第四部分 — 问诊偏好" },
  i_lang_pref:      { en: "Language preference",        zh: "语言偏好" },
  i_interpreter:    { en: "Interpreter needed?",        zh: "是否需要翻译服务？" },
  opt_yes:          { en: "Yes",                        zh: "是" },
  opt_no:           { en: "No",                         zh: "否" },
  i_hear:           { en: "How did you hear about us?", zh: "您如何得知本诊所？" },

  privacy_title:    { en: "Privacy Statement",          zh: "隐私声明" },
  privacy_body:     { en: "The information you provide is used only to deliver your medical care and is stored securely in line with the Health Information Privacy Code and NZ Privacy Act. We never share it without your consent, except where required by law.", zh: "您所提供的信息仅用于为您提供医疗服务，并依据《健康信息隐私守则》及新西兰《隐私法》安全存储。除法律要求外，未经您的同意，我们绝不外泄。" },
  intake_success:   { en: "Thank you! Your intake form has been submitted securely. We look forward to seeing you.", zh: "谢谢！您的登记表已安全提交。期待与您见面。" },

  select_placeholder:{ en: "— Please select —",         zh: "— 请选择 —" }
};

/* ---------- Engine ---------- */
function getLang() {
  let saved = localStorage.getItem("lh_lang");
  if (saved) return saved;
  const browser = (navigator.language || "en").toLowerCase();
  return browser.startsWith("zh") ? "zh" : "en";
}

function applyLang(lang) {
  document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";

  // text content
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const attr = el.getAttribute("data-i18n-attr");
    if (!I18N[key]) return;
    const text = I18N[key][lang] || I18N[key].en;
    if (attr) {
      el.setAttribute(attr, text);
    } else {
      el.textContent = text;
    }
  });

  // toggle button label shows the OTHER language
  const toggle = document.getElementById("langToggle");
  if (toggle) toggle.textContent = lang === "zh" ? "English" : "中文";

  localStorage.setItem("lh_lang", lang);
}

function toggleLang() {
  const next = getLang() === "zh" ? "en" : "zh";
  applyLang(next);
}

document.addEventListener("DOMContentLoaded", () => {
  applyLang(getLang());
  const toggle = document.getElementById("langToggle");
  if (toggle) toggle.addEventListener("click", toggleLang);

  // mobile nav
  const burger = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  if (burger && menu) {
    burger.addEventListener("click", () => menu.classList.toggle("open"));
  }
});
