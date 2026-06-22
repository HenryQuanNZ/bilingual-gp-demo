# plan.md — Vietnamese-Chinese GP Practice Bilingual Website
# 越南裔华人全科诊所双语网站开发计划

**Project:** MakeBusinessShine.com Demo Site  
**Client Type:** Vietnamese-Chinese GP Practice (fictional demo)  
**Languages:** English + 中文 (Simplified)  
**Pages:** 5  
**Key Features:** Online booking, bilingual intake form  
**Stack:** HTML + CSS + vanilla JS (Cursor-friendly, no framework required)  
**Folder:** `~/vibe_coding/viet-chinese-gp/`

---

## 🎯 Project Goals / 项目目标

- Serve both English-speaking and Chinese-speaking patients in Wellington
- Reduce phone call burden with online booking
- Replace paper intake forms with a bilingual digital form
- Demonstrate MakeBusinessShine.com capabilities to Chinese business community

---

## 📁 File Structure / 文件结构

```
viet-chinese-gp/
├── index.html              # Page 1: Home / 首页
├── about.html              # Page 2: About Us / 关于我们
├── services.html           # Page 3: Services / 诊疗服务
├── booking.html            # Page 4: Online Booking / 在线预约
├── intake.html             # Page 5: Intake Form / 登记表
├── css/
│   └── style.css           # Global styles
├── js/
│   ├── lang.js             # Language switcher (EN ↔ 中文)
│   └── booking.js          # Booking form logic
├── images/
│   ├── hero-clinic.jpg
│   ├── dr-nguyen.jpg
│   └── logo.svg
└── plan.md                 # This file
```

---

## 🌐 Language System / 语言切换系统

- Single HTML file per page (not separate EN/ZH versions)
- All text stored in `js/lang.js` as a JSON object with `en` and `zh` keys
- Toggle button in navbar: `English | 中文`
- Language preference saved to `localStorage`
- Default: detect browser language; fallback to English

```js
// lang.js structure
const content = {
  home: {
    hero_title: {
      en: "Your Health, Our Priority",
      zh: "您的健康，我们的使命"
    },
    hero_subtitle: {
      en: "Bilingual GP care for our Vietnamese and Chinese community in Wellington",
      zh: "为惠灵顿越南及华人社区提供双语全科医疗服务"
    }
    // ... all page strings
  }
}
```

---

## 📄 Page Details / 页面详情

---

### Page 1 — Home / 首页 (`index.html`)

**Purpose:** First impression, trust-building, quick navigation

**Sections:**
1. **Navbar** — Logo | Home | About | Services | Book Now | `EN | 中文`
2. **Hero** — Full-width image, headline, subtitle, two CTA buttons:  
   - `Book an Appointment / 立即预约` → booking.html  
   - `Learn More / 了解更多` → about.html
3. **Why Choose Us / 为何选择我们** — 3 icon cards:
   - 🌏 Bilingual doctors (English, Vietnamese, Mandarin) / 多语言医生
   - 📅 Online booking available / 支持在线预约
   - ❤️ Culturally sensitive care / 文化包容的医疗服务
4. **Opening Hours / 诊所时间** — Simple table, Mon–Sat
5. **Location Map** — Embedded Google Map (Wellington CBD area)
6. **Footer** — Address, phone, email, copyright

---

### Page 2 — About Us / 关于我们 (`about.html`)

**Purpose:** Build trust with the community

**Sections:**
1. **Practice Story / 诊所故事** — Short paragraph about the practice's mission serving Vietnamese-Chinese community in Wellington
2. **Meet the Doctors / 认识我们的医生** — 2–3 doctor cards:
   - Photo, name, languages spoken, qualifications
   - e.g. Dr. Linh Nguyen — English, Vietnamese, Mandarin
3. **Our Values / 我们的理念** — 3 values: Respect, Accessibility, Continuity of Care
4. **Accreditations** — RNZCGP logo, Health NZ logo

---

### Page 3 — Services / 诊疗服务 (`services.html`)

**Purpose:** Clear service list, reduce reception enquiries

**Sections:**
1. **General GP Services / 全科医疗服务**
   - Consultations (standard & long) / 普通及长时问诊
   - Chronic disease management / 慢性病管理
   - Mental health support / 心理健康支持
   - Women's health / 女性健康
   - Child health / 儿童健康
   - Immigration medicals / 移民体检
   - Cervical smears / 宫颈涂片检查
2. **Fees / 诊费说明** — Table with CSC, Community Services Card, standard fees
3. **After Hours / 下班后就医** — Link to Healthline 0800 611 116, nearest after-hours clinic
4. **ACC** — Note on ACC-registered practice

---

### Page 4 — Online Booking / 在线预约 (`booking.html`)

**Purpose:** Self-service appointment booking, reduce phone load

**Sections:**
1. **Booking Instructions / 预约说明** — Brief bilingual note (new vs. returning patients)
2. **Booking Form / 预约表单:**

| Field | EN Label | ZH Label | Type |
|-------|----------|----------|------|
| Full Name | Full Name | 姓名 | text |
| Date of Birth | Date of Birth | 出生日期 | date |
| Phone | Phone Number | 联系电话 | tel |
| Email | Email | 电子邮件 | email |
| Preferred Doctor | Preferred Doctor | 首选医生 | select |
| Appointment Type | Appointment Type | 预约类型 | select (Standard/Long/Phone) |
| Preferred Date | Preferred Date | 首选日期 | date |
| Preferred Time | Preferred Time | 首选时间 | select (Morning/Afternoon) |
| Reason | Brief reason for visit | 就诊原因（简述） | textarea |
| Language Preference | Language preference during consult | 问诊语言偏好 | select (English/普通话/Vietnamese) |

3. **Submit / 提交** → Formspree endpoint (same setup as QuickCheck)
4. **Confirmation message** — bilingual success message after submission

**Note:** Not a live calendar system — practice staff confirm via phone/email within 24h. Add disclaimer in both languages.

---

### Page 5 — Intake Form / 登记表 (`intake.html`)

**Purpose:** Replace paper intake form for new patients; collect health history bilingually

**Sections:**

#### Part A — Personal Details / 个人信息
- Full name / 姓名
- Preferred name / 常用名
- Date of birth / 出生日期
- Gender / 性别 (select: Male/Female/Non-binary/Prefer not to say + ZH equivalents)
- NHI number (if known) / NHI编号（如已知）
- Address / 地址
- Phone / 电话
- Email / 电子邮件
- Emergency contact name + phone / 紧急联系人

#### Part B — Health History / 健康史
- Current medications (textarea) / 目前用药情况
- Known allergies / 已知过敏
- Previous surgeries / 既往手术
- Chronic conditions (checkboxes) / 慢性疾病（多选）:  
  Diabetes / 糖尿病, Hypertension / 高血压, Asthma / 哮喘, Heart disease / 心脏病, Other / 其他
- Family history (textarea) / 家族病史

#### Part C — Lifestyle / 生活方式
- Smoking status / 吸烟状况 (Never/Former/Current + ZH)
- Alcohol use / 饮酒情况
- Exercise frequency / 运动频率

#### Part D — Consult Preferences / 问诊偏好
- Language preference / 语言偏好 (English / 普通话 / Vietnamese)
- Interpreter needed? / 是否需要翻译服务? (Yes/No)
- How did you hear about us? / 您如何得知本诊所?

#### Submission
- Formspree endpoint
- Privacy statement (bilingual) — data used only for medical care
- Submit button: `Submit / 提交`

---

## 🎨 Design Direction / 设计风格

| Element | Choice |
|---------|--------|
| Color palette | Teal (#0D9488) + White + Warm grey — professional, calm, medical |
| Font (EN) | Inter or Lato |
| Font (ZH) | Noto Sans SC (Google Fonts) |
| Style | Clean, modern, approachable — not clinical/cold |
| Logo | Simple wordmark — clinic name in both EN + ZH |
| Images | Stock: diverse Asian patients and doctors (Unsplash) |

---

## ⚙️ Technical Notes / 技术说明

- **No framework** — plain HTML/CSS/JS for easy Cursor editing
- **Formspree** — same approach as QuickCheck for form submissions
- **localStorage** — language preference persisted across pages
- **Mobile-first** — responsive CSS grid/flexbox
- **Accessibility** — `lang` attribute switches between `en` and `zh-Hans` on toggle
- **No backend** — static site deployable to GitHub Pages

---

## 🚀 Build Order / 开发顺序

1. `css/style.css` + `js/lang.js` (foundation)
2. `index.html` (home — first impression)
3. `about.html`
4. `services.html`
5. `booking.html` + `js/booking.js`
6. `intake.html` (most complex — do last)
7. Cross-page language toggle testing
8. Mobile responsiveness check
9. Formspree integration test
10. Deploy to GitHub Pages as MakeBusinessShine portfolio demo

---

## 📋 Content Checklist / 内容清单

- [ ] Fictional clinic name (e.g. "Lotus Health / 莲花诊所")
- [ ] Fictional doctor names (Vietnamese + Chinese)
- [ ] Placeholder address (Wellington CBD)
- [ ] Placeholder phone/email
- [ ] All EN strings drafted
- [ ] All ZH strings translated
- [ ] Hero image selected (Unsplash)
- [ ] Doctor photos (Unsplash diverse medical)
- [ ] Google Map embed code

---

## 💡 MakeBusinessShine Pitch Notes / 商业卖点

当向华人商业客户展示时可以说：

- 这个网站展示了我们如何帮助本地华人/亚裔商家服务双语客户群体
- 在线预约减少诊所前台工作量
- 双语登记表取代纸质表格，提升患者体验
- 同样的双语架构适用于：律师事务所、会计师、地产中介、餐厅

---

*Generated by MakeBusinessShine.com | Plan version 1.0*
