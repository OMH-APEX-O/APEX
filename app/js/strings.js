/* ============================================================
   APEX - strings
   ------------------------------------------------------------
   One table per language. Nothing user-visible is hard-coded in
   the HTML or in the other scripts: they all read keys from here.
   Adding a language = add a table + an entry in META and ORDER.
   {name} style placeholders are filled by OMHI18N.t().
   ============================================================ */
(function (global) {
  'use strict';

  var T = {};

  /* ---------------- Arabic ---------------- */
  T.ar = {
    rem_screen_title: "ميعاد قياس الأسبوع",
    rem_trail: "بروفايلك ← إعدادات اللغة ← ميعاد قياس الأسبوع",
    rem_col_day: "اليوم",
    rem_col_hour: "الساعة",
    rem_col_min: "الدقيقة",
    rem_label: "الميعاد",
    rem_note: "الإشعار بيطلع كل أسبوع في الميعاد ده، وتقدر تغيّره من هنا في أي وقت.",
    rem_save: "حفظ الميعاد",
    rem_saved: "اتحفظ الميعاد",
    rem_none: "لسه مظبوط",
    del_password_why: "اكتب كلمة السر الأول عشان نتأكد إنه حسابك، وبعدين الحذف بيكمل.",
    google_signin_error: "الدخول بجوجل ماكملش. جرّب تاني أو ادخل بالإيميل وكلمة السر.",
    cloud_reset_failed: "مش قادرين نطلب اللينك دلوقتي. جرّب تاني.",
    cloud_login_invalid: "الإيميل أو كلمة السر مش صح. جرّب تاني أو استخدم «نسيت كلمة السر؟».",
    cloud_rate: "محاولات كتير. استنى شوية وجرّب تاني.",
    cloud_network: "اتأكد من النت وجرّب تاني.",
    cloud_sending: "جاري طلب اللينك…",
    forgot_sent: "لو الإيميل مرتبط بحساب، هيوصلك لينك تغيير كلمة السر.",
    tabs_aria: "تسجيل الدخول أو إنشاء حساب",
    login_tab: "تسجيل الدخول",
    signup_tab: "إنشاء حساب",
    email_label: "البريد الإلكتروني",
    password_label: "كلمة السر",
    name_label: "الاسم",
    google_finish_title: "كمّل بياناتك",
    google_finish_sub: "محتاجين اسمك ونوعك قبل ما نبدأ.",
    google_finish_btn: "كمّل الحساب",
    name_placeholder: "اسمك",
    pw_hint_min: "(٨ حروف على الأقل)",
    confirm_password_label: "تأكيد كلمة السر",
    new_password_label: "كلمة السر الجديدة",
    confirm_new_password_label: "تأكيد كلمة السر الجديدة",
    show_password: "إظهار كلمة السر",
    hide_password: "إخفاء كلمة السر",
    login_submit: "تسجيل الدخول",
    signup_submit: "إنشاء الحساب",
    forgot_link: "نسيت كلمة السر؟",
    or_continue: "أو تابع باستخدام",
    social_aria: "المتابعة عبر {provider}",

    forgot_title: "نسيت كلمة السر",
    forgot_sub: "اكتب إيميل الحساب عشان نطلب لينك تغيير كلمة السر.",
    forgot_submit: "ابعت لينك الاستعادة",
    forgot_back_login: "رجوع لتسجيل الدخول",
    forgot_found: "لقينا الحساب: {email} — اكتب كلمة سر جديدة.",
    forgot_save: "احفظ كلمة السر",
    back: "رجوع",
    forgot_legal: "استخدم اللينك اللي هيوصلك في بريدك. لو مش لاقيه، بص في الرسائل غير المرغوب فيها.",

    home_hi: "أهلاً بيك",
    hero_eyebrow: "حسابك",
    hero_ok: "الحساب جاهز",
    hero_wait: "فعّل حسابك",
    home_profile_sub: "الاسم وكلمة السر",
    home_lang_label: "اللغة",
    gender_label: "النوع",
    gender_male: "ذكر",
    gender_female: "أنثى",
    gender_hint: "النوع بيحدد شكل التطبيق والكلام اللي بيخاطبك.",
    err_gender_required: "اختار النوع الأول.",
    err_consent_first: "وافق على الشروط الأول.",
    profile_gender_saved: "اتحفظ النوع.",
    save_btn: "احفظ",
    home_hi_f: "أهلاً بيكِ",
    hero_wait_f: "فعّلي حسابك",
    verify_title_f: "فعّلي بريدك",
    verify_body_f: "بعتنا لينك تفعيل على {email}. افتحي اللينك من بريدك، وبعدها ارجعي هنا واضغطي «دخلت بالفعل».",
    verify_still_f: "لسه مش مفعّل. افتحي اللينك اللي في بريدك الأول.",
    verify_resend_f: "ابعتي اللينك تاني",
    verify_check_f: "دخلتي بالفعل",
    verify_pw_needed_f: "اكتبي كلمة السر عشان نأكد الحساب.",
    verify_banner_f: "بريدك لسه مش مفعّل — افتحي اللينك اللي بعتناه.",
    profile_save_name_f: "احفظي الاسم",
    profile_change_pw_f: "غيّري كلمة السر",
    err_name_short_f: "اكتبي اسمك (حرفين على الأقل).",
    home_eyebrow: "المرحلة الأولى",
    home_title: "الحساب جاهز",
    home_text: "حسابك بالبريد وكلمة السر، وبروفايلك على الجهاز.",
    home_working: "إيه اللي شغال دلوقتي",
    home_coming: "اللي جاي",
    home_item_1: "دخول بالبريد وكلمة السر",
    home_item_2: "الجلسة بتفضل مفتوحة بعد ما تقفل التطبيق",
    home_item_3: "استعادة كلمة السر بالإيميل",
    home_item_4: "شاشة خطأ عامة بكود ونسخ",
    home_coming_1: "ربط حساب Google",
    home_coming_4: "خطة التمارين والتقدّم",
    home_coming_5: "حساب على السيرفر بدل الجهاز",
    complaint_btn: "الإبلاغ عن مشكلة",
    logout_btn: "تسجيل الخروج",

    version_chip: "الإصدار {v}",
    intro_version: "نسخة التطبيق v{v}",

    loading: "لحظة…",
    loading_login: "بيدخل…",
    loading_signup: "بيعمل الحساب…",
    loading_search: "بيدور…",
    loading_save: "بيحفظ…",

    err_email_invalid: "اكتب بريد إلكتروني صحيح.",
    err_password_required: "اكتب كلمة السر.",
    err_no_account: "مفيش حساب بالبريد ده على الجهاز. اعمل حساب جديد.",
    err_wrong_password: "كلمة السر غلط. جرّب تاني أو اضغط نسيت كلمة السر.",
    err_login_failed: "حصلت مشكلة في تسجيل الدخول. جرّب تاني.",
    toast_welcome: "أهلاً بيك يا {name}",
    toast_welcome_f: "أهلاً بيكِ يا {name}",
    err_name_short: "اكتب اسمك (حرفين على الأقل).",
    err_password_short: "كلمة السر لازم ٨ حروف أو أكتر.",
    err_password_mismatch: "كلمتين السر مش متطابقين.",
    err_email_taken: "فيه حساب مسجل بالبريد ده. سجّل دخول بدل ما تعمل حساب جديد.",
    err_email_taken_short: "فيه حساب مسجل بالبريد ده بالفعل.",
    err_signup_failed: "مش قادر أعمل الحساب دلوقتي. جرّب تاني.",
    toast_account_created: "تم إنشاء الحساب. أهلاً يا {name}",
    social_not_connected: "تسجيل الدخول عبر {provider} لسه مش متفعّل: مزود الخدمة مش مربوط بالتطبيق. استخدم البريد وكلمة السر دلوقتي.",
    err_no_account_forgot: "مفيش حساب بالبريد ده على الجهاز. اتأكد من البريد أو اعمل حساب جديد.",
    err_generic: "حصلت مشكلة. جرّب تاني.",
    err_start_over: "ابدأ من الأول: اكتب بريدك.",
    err_save_password_failed: "مش قادر أحفظ كلمة السر. جرّب تاني.",
    toast_password_changed: "اتغيرت كلمة السر. سجّل دخول بالكلمة الجديدة.",
    toast_logged_out: "تم تسجيل الخروج.",

    complaint_intro: "مرحباً، عندي مشكلة في تطبيق APEX",
    complaint_version: "الإصدار",
    complaint_device: "الجهاز",
    complaint_android: "أندرويد",
    complaint_browser: "المتصفح",
    complaint_screen: "الشاشة",
    complaint_lang: "اللغة",
    complaint_status: "الحالة",
    complaint_current_screen: "الشاشة الحالية",
    complaint_time: "الوقت",
    complaint_desc: "وصف المشكلة:",
    device_unknown: "غير معروف",
    status_online: "متصل",
    status_offline: "غير متصل",

    err_title: "خطأ في التطبيق",
    err_heading: "حصلت مشكلة غير متوقعة",
    err_body: "حصلت مشكلة غير متوقعة في التطبيق. جرّب ترجع أو تعيد التحميل، ولو اتكررت ابعتلنا المشكلة من الزرار اللي تحت.",
    err_copy_code: "نسخ الكود",
    err_copied: "تم النسخ ✓",
    err_copy_failed: "منسخوش لوحده",
    err_hint: "مقدرتش أنسخ لوحدي — الكود متحدد فوق، اضغط عليه مطولاً وانسخه.",
    err_report_email: "الإبلاغ بالبريد",
    err_copy_all: "نسخ كل التفاصيل",
    err_reload: "إعادة تحميل التطبيق",
    err_unknown: "خطأ غير معروف",
    err_mail_prefix: "مرحباً، التطبيق طلع شاشة خطأ.",
    err_test: "خطأ تجريبي متعمد",
    err_test_chip: "خطأ تجريبي من شاشة الإصدار",
    err_code_label: "كود الخطأ",
    err_message_label: "الرسالة",

    noscript: "التطبيق محتاج JavaScript. فعّله وأعد تحميل الصفحة.",

    lang_title: "اختار لغتك",
    lang_sub: "التطبيق هيتكلم لغتك من هنا ورايح. تقدر تغيّرها في أي وقت.",
    lang_change: "اللغة",
    lang_screen: "اختيار اللغة",
    toast_lang: "اتغيرت اللغة.",
    toast_back_exit: "اضغط رجوع مرتين للخروج",
    screen_intro: "المقدمة",
    screen_auth: "تسجيل الدخول",
    screen_forgot: "استعادة كلمة السر",
    screen_home: "الرئيسية",
    update_title: "نسخة أحسن جاهزة ليك",
    update_page_kicker: "فيه تحديث جديد",
    update_page_title: "نسخة أحدث جاهزة للتثبيت",
    update_notif_line: "فعّل الإشعارات عشان تعرف بكل تحديث",
    update_notif_line_f: "فعّلي الإشعارات عشان تعرفي بكل تحديث",
    update_body: "نسخة {v} نزلت. نزّلها وبتتثبت فوق النسخة اللي عندك على طول.",
    update_note: "التحديث بيتثبت فوق النسخة الحالية، وحسابك وبياناتك بيفضلوا زي ما هما.",
    update_btn: "نزّل التحديث",
    update_later: "تخطى",
    update_downloading: "بيتنزّل…",
    update_need_perm: "فعّل «تثبيت تطبيقات غير معروفة» لـ APEX من الشاشة اللي فتحت، وبعدين دوس نزّل التحديث تاني.",
    update_failed: "التنزيل ماقدرش يكمّل. اتأكد من النت وجرّب تاني.",
    notice_dismiss: "إخفاء",
    verify_title: "فعّل بريدك",
    verify_body: "بعتنا لينك تفعيل على {email}. افتح اللينك من بريدك، وبعدها ارجع هنا واضغط «دخلت بالفعل».",
    verify_note: "التفعيل مش شرط عشان تستخدم التطبيق دلوقتي، بس بيحمي حسابك وبيخلي استعادة كلمة السر تشتغل.",
    verify_resend: "ابعت اللينك تاني",
    verify_check: "دخلت بالفعل",
    verify_later: "بعدين",
    verify_sent: "بعتنا لينك جديد. بص في بريدك، وشوف كمان مجلد الرسائل غير المرغوب فيها.",
    verify_wait: "استنى {s} ثانية قبل ما تبعت تاني.",
    verify_still: "لسه مش مفعّل. افتح اللينك اللي في بريدك الأول.",
    verify_done: "تم تفعيل بريدك.",
    verify_failed: "مش قادرين نتأكد دلوقتي. اتأكد من النت وجرّب تاني.",
    verify_pw_needed: "اكتب كلمة السر عشان نأكد الحساب.",
    verify_banner: "بريدك لسه مش مفعّل — افتح اللينك اللي بعتناه.",
    verify_chip_ok: "مفعّل",
    verify_chip_google: "مفعّل بحساب جوجل",
    verify_chip_no: "مش مفعّل",
    profile_title: "البروفايل",
    profile_name_section: "الاسم",
    profile_save_name: "احفظ الاسم",
    profile_name_saved: "تم حفظ الاسم.",
    profile_pw_section: "تغيير كلمة السر",
    profile_current_pw: "كلمة السر الحالية",
    profile_change_pw: "غيّر كلمة السر",
    profile_pw_changed: "تم تغيير كلمة السر.",
    profile_pw_wrong: "كلمة السر الحالية مش صح.",
    profile_pw_google: "الحساب ده بيدخل بجوجل، فمفيش كلمة سر نغيّرها.",
    profile_legal_section: "الشروط والخصوصية",
    settings_section: "الإعدادات",
    settings_lang: "اللغة",
    settings_skip_intro: "تخطّي المقدمة",
    settings_skip_intro_sub: "التطبيق يبدأ من غير فيديو",
    terms_title: "شروط الاستخدام",
    privacy_title: "سياسة الخصوصية",
    legal_updated: "آخر تحديث: {d}",
    legal_agree: "بإنشاء حسابك، أنت موافق على {terms} و{privacy}.",
    legal_continue: "بالمتابعة أنت موافق على {terms} و{privacy}.",
    err_note: "التفاصيل التقنية بتتسجل في اللوج وبتتبعت مع التقرير، مش بتتعرض على الشاشة.",
    screen_verify: "تفعيل البريد",
    screen_profile: "البروفايل",
    screen_terms: "شروط الاستخدام",
    screen_privacy: "سياسة الخصوصية",
  };

  /* ---------------- English ---------------- */
  T.en = {
    rem_screen_title: "Weekly measurement time",
    rem_trail: "Your profile → Language settings → Weekly measurement time",
    rem_col_day: "Day",
    rem_col_hour: "Hour",
    rem_col_min: "Minute",
    rem_label: "Time",
    rem_note: "The reminder comes every week at this time, and you can change it here any time.",
    rem_save: "Save the time",
    rem_saved: "Time saved",
    rem_none: "Not set yet",
    del_password_why: "Enter your password first so we know it is your account, then the deletion goes through.",
    google_signin_error: "Google sign-in didn’t finish. Try again or sign in with email and password.",
    cloud_reset_failed: "Could not request a reset link right now. Try again.",
    cloud_login_invalid: "The email or password is incorrect. Try again or use Forgot password.",
    cloud_rate: "Too many attempts. Wait a bit and try again.",
    cloud_network: "Check your connection and try again.",
    cloud_sending: "Requesting link…",
    forgot_sent: "If this email is linked to an account, you’ll receive a password reset link.",
    tabs_aria: "Sign in or create an account",
    login_tab: "Sign in",
    signup_tab: "Create account",
    email_label: "Email",
    password_label: "Password",
    name_label: "Name",
    google_finish_title: "Finish your profile",
    google_finish_sub: "We need your name and gender before we start.",
    google_finish_btn: "Finish account",
    name_placeholder: "Your name",
    pw_hint_min: "(at least 8 characters)",
    confirm_password_label: "Confirm password",
    new_password_label: "New password",
    confirm_new_password_label: "Confirm new password",
    show_password: "Show password",
    hide_password: "Hide password",
    login_submit: "Sign in",
    signup_submit: "Create account",
    forgot_link: "Forgot your password?",
    or_continue: "Or continue with",
    social_aria: "Continue with {provider}",

    forgot_title: "Forgot password",
    forgot_sub: "Enter your account email to request a password reset link.",
    forgot_submit: "Send reset link",
    forgot_back_login: "Back to sign in",
    forgot_found: "Account found: {email} — choose a new password.",
    forgot_save: "Save password",
    back: "Back",
    forgot_legal: "Use the link in your inbox. Check spam if you don’t see it.",

    home_hi: "Welcome back",
    hero_eyebrow: "Your account",
    hero_ok: "Your account is ready",
    hero_wait: "Activate your account",
    home_profile_sub: "Name and password",
    home_lang_label: "Language",
    gender_label: "Gender",
    gender_male: "Male",
    gender_female: "Female",
    gender_hint: "This sets how the app looks and how it talks to you.",
    err_gender_required: "Choose a gender first.",
    err_consent_first: "Please accept the terms first.",
    profile_gender_saved: "Gender saved.",
    save_btn: "Save",
    home_eyebrow: "Stage one",
    home_title: "Your account is ready",
    home_text: "Sign in with email and password. Your profile stays on this device.",
    home_working: "What works now",
    home_coming: "Coming next",
    home_item_1: "Email and password sign-in",
    home_item_2: "You stay signed in after closing the app",
    home_item_3: "Password reset by email",
    home_item_4: "A global error screen with a code and copy",
    home_coming_1: "Google sign-in",
    home_coming_4: "Workout plan and progress",
    home_coming_5: "A server account instead of the device",
    complaint_btn: "Report a problem",
    logout_btn: "Sign out",

    version_chip: "Version {v}",
    intro_version: "App version v{v}",

    loading: "One moment…",
    loading_login: "Signing in…",
    loading_signup: "Creating account…",
    loading_search: "Checking…",
    loading_save: "Saving…",

    err_email_invalid: "Enter a valid email address.",
    err_password_required: "Enter your password.",
    err_no_account: "No account with that email on this device. Create one first.",
    err_wrong_password: "Wrong password. Try again or tap Forgot your password.",
    err_login_failed: "Something went wrong while signing in. Try again.",
    toast_welcome: "Welcome, {name}",
    err_name_short: "Enter your name (at least 2 characters).",
    err_password_short: "The password must be at least 8 characters.",
    err_password_mismatch: "The two passwords do not match.",
    err_email_taken: "An account with that email already exists. Sign in instead.",
    err_email_taken_short: "An account with that email already exists.",
    err_signup_failed: "Cannot create the account right now. Try again.",
    toast_account_created: "Account created. Welcome, {name}",
    social_not_connected: "{provider} sign-in is not active yet: the provider is not connected to the app. Use email and password for now.",
    err_no_account_forgot: "No account with that email on this device. Check the address or create a new account.",
    err_generic: "Something went wrong. Try again.",
    err_start_over: "Start again: enter your email.",
    err_save_password_failed: "Cannot save the password. Try again.",
    toast_password_changed: "Password changed. Sign in with the new one.",
    toast_logged_out: "Signed out.",

    complaint_intro: "Hello, I have a problem with the APEX app",
    complaint_version: "Version",
    complaint_device: "Device",
    complaint_android: "Android",
    complaint_browser: "Browser",
    complaint_screen: "Screen",
    complaint_lang: "Language",
    complaint_status: "Status",
    complaint_current_screen: "Current screen",
    complaint_time: "Time",
    complaint_desc: "What happened:",
    device_unknown: "unknown",
    status_online: "online",
    status_offline: "offline",

    err_title: "App error",
    err_heading: "Something unexpected happened",
    err_body: "Something unexpected went wrong. Try going back or reloading; if it keeps happening, send us the problem with the button below.",
    err_copy_code: "Copy code",
    err_copied: "Copied ✓",
    err_copy_failed: "Could not copy",
    err_hint: "Could not copy automatically. The code above is selected, press and hold it to copy.",
    err_report_email: "Report by email",
    err_copy_all: "Copy all details",
    err_reload: "Reload the app",
    err_unknown: "Unknown error",
    err_mail_prefix: "Hello, the app showed an error screen.",
    err_test: "Deliberate test error",
    err_test_chip: "Test error from the version chip",
    err_code_label: "Error code",
    err_message_label: "Message",

    noscript: "This app needs JavaScript. Enable it and reload the page.",

    lang_title: "Choose your language",
    lang_sub: "The app will speak your language from now on. You can change it any time.",
    lang_change: "Language",
    lang_screen: "Language",
    toast_lang: "Language changed.",
    toast_back_exit: "Double back to exit",
    screen_intro: "Intro",
    screen_auth: "Sign in",
    screen_forgot: "Password reset",
    screen_home: "Home",
    update_title: "A better version is ready",
    update_page_kicker: "A new update is here",
    update_page_title: "A newer version is ready to install",
    update_notif_line: "Turn on notifications to hear about every update",
    update_body: "Version {v} is out. Download it and it installs straight over the version you have.",
    update_note: "It installs over the current version. Your account and data stay as they are.",
    update_btn: "Download update",
    update_later: "Skip",
    update_downloading: "Downloading…",
    update_need_perm: "Turn on \"Install unknown apps\" for APEX on the screen that just opened, then tap Download update again.",
    update_failed: "The download didn't finish. Check your connection and try again.",
    notice_dismiss: "Dismiss",
    verify_title: "Verify your email",
    verify_body: "We sent a verification link to {email}. Open it in your inbox, then come back and tap “I've done it”.",
    verify_note: "Verifying is not required to use the app right now, but it protects your account and makes password recovery work.",
    verify_resend: "Resend the link",
    verify_check: "I've done it",
    verify_later: "Later",
    verify_sent: "We sent a new link. Check your inbox, and the spam folder too.",
    verify_wait: "Wait {s} seconds before sending again.",
    verify_still: "Still not verified. Open the link in your inbox first.",
    verify_done: "Your email is verified.",
    verify_failed: "We can't check right now. Check your connection and try again.",
    verify_pw_needed: "Enter your password so we can confirm the account.",
    verify_banner: "Your email isn't verified yet — open the link we sent.",
    verify_chip_ok: "Verified",
    verify_chip_google: "Verified with Google",
    verify_chip_no: "Not verified",
    profile_title: "Profile",
    profile_name_section: "Name",
    profile_save_name: "Save name",
    profile_name_saved: "Name saved.",
    profile_pw_section: "Change password",
    profile_current_pw: "Current password",
    profile_change_pw: "Change password",
    profile_pw_changed: "Password changed.",
    profile_pw_wrong: "The current password isn't correct.",
    profile_pw_google: "This account signs in with Google, so there is no password to change.",
    profile_legal_section: "Terms and privacy",
    settings_section: "Settings",
    settings_lang: "Language",
    settings_skip_intro: "Skip the intro",
    settings_skip_intro_sub: "The app starts without the video",
    terms_title: "Terms of Use",
    privacy_title: "Privacy Policy",
    legal_updated: "Last updated: {d}",
    legal_agree: "By creating an account you agree to the {terms} and the {privacy}.",
    legal_continue: "By continuing you agree to the {terms} and the {privacy}.",
    err_note: "The technical details go to the log and into the report; they are not shown on screen.",
    screen_verify: "Email verification",
    screen_profile: "Profile",
    screen_terms: "Terms of Use",
    screen_privacy: "Privacy Policy",
  };

  /* ---------------- German ---------------- */
  T.de = {
    rem_screen_title: "Wöchentliche Messzeit",
    rem_trail: "Dein Profil → Spracheinstellungen → Wöchentliche Messzeit",
    rem_col_day: "Tag",
    rem_col_hour: "Stunde",
    rem_col_min: "Minute",
    rem_label: "Termin",
    rem_note: "Die Erinnerung kommt jede Woche zu dieser Zeit, du kannst sie hier jederzeit ändern.",
    rem_save: "Zeit speichern",
    rem_saved: "Zeit gespeichert",
    rem_none: "Noch nicht gesetzt",
    del_password_why: "Gib zuerst dein Passwort ein, damit wir wissen, dass es dein Konto ist; danach läuft die Löschung durch.",
    google_signin_error: "Die Google-Anmeldung wurde nicht abgeschlossen. Versuche es erneut oder melde dich mit E-Mail und Passwort an.",
    cloud_reset_failed: "Der Link konnte nicht angefordert werden. Versuche es erneut.",
    cloud_login_invalid: "E-Mail-Adresse oder Passwort ist falsch. Versuche es erneut oder tippe auf „Passwort vergessen“.",
    cloud_rate: "Zu viele Versuche. Warte kurz und versuche es erneut.",
    cloud_network: "Prüfe die Internetverbindung und versuche es erneut.",
    cloud_sending: "Link wird angefordert…",
    forgot_sent: "Wenn es zu dieser E-Mail-Adresse ein Konto gibt, erhältst du einen Link zum Zurücksetzen.",
    tabs_aria: "Anmelden oder Konto erstellen",
    login_tab: "Anmelden",
    signup_tab: "Konto erstellen",
    email_label: "E-Mail",
    password_label: "Passwort",
    name_label: "Name",
    google_finish_title: "Profil vervollständigen",
    google_finish_sub: "Wir brauchen deinen Namen und dein Geschlecht.",
    google_finish_btn: "Konto fertigstellen",
    name_placeholder: "Dein Name",
    pw_hint_min: "(mindestens 8 Zeichen)",
    confirm_password_label: "Passwort bestätigen",
    new_password_label: "Neues Passwort",
    confirm_new_password_label: "Neues Passwort bestätigen",
    show_password: "Passwort anzeigen",
    hide_password: "Passwort verbergen",
    login_submit: "Anmelden",
    signup_submit: "Konto erstellen",
    forgot_link: "Passwort vergessen?",
    or_continue: "Oder weiter mit",
    social_aria: "Weiter mit {provider}",

    forgot_title: "Passwort vergessen",
    forgot_sub: "Gib die E-Mail-Adresse deines Kontos ein, um einen Link zum Zurücksetzen anzufordern.",
    forgot_submit: "Link senden",
    forgot_back_login: "Zurück zur Anmeldung",
    forgot_found: "Konto gefunden: {email} — wähle ein neues Passwort.",
    forgot_save: "Passwort speichern",
    back: "Zurück",
    forgot_legal: "Öffne den Link in deinem Postfach. Schau sonst im Spamordner nach.",

    home_hi: "Willkommen zurück",
    hero_eyebrow: "Dein Konto",
    hero_ok: "Dein Konto ist bereit",
    hero_wait: "Konto aktivieren",
    home_profile_sub: "Name und Passwort",
    home_lang_label: "Sprache",
    gender_label: "Geschlecht",
    gender_male: "Männlich",
    gender_female: "Weiblich",
    gender_hint: "Das legt das Aussehen der App und die Anrede fest.",
    err_gender_required: "Bitte zuerst das Geschlecht wählen.",
    err_consent_first: "Bitte akzeptiere zuerst die Bedingungen.",
    profile_gender_saved: "Geschlecht gespeichert.",
    save_btn: "Speichern",
    home_eyebrow: "Erste Stufe",
    home_title: "Dein Konto ist bereit",
    home_text: "Melde dich mit E-Mail-Adresse und Passwort an. Dein Profil bleibt auf diesem Gerät.",
    home_working: "Das läuft schon",
    home_coming: "Das kommt als Nächstes",
    home_item_1: "Anmeldung mit E-Mail und Passwort",
    home_item_2: "Du bleibst angemeldet, wenn du die App schließt",
    home_item_3: "Passwort per E-Mail zurücksetzen",
    home_item_4: "Zentraler Fehlerbildschirm mit Code und Kopieren",
    home_coming_1: "Anmeldung über Google",
    home_coming_4: "Trainingsplan und Fortschritt",
    home_coming_5: "Konto auf dem Server statt auf dem Gerät",
    complaint_btn: "Problem melden",
    logout_btn: "Abmelden",

    version_chip: "Version {v}",
    intro_version: "App-Version v{v}",

    loading: "Einen Moment…",
    loading_login: "Anmeldung läuft…",
    loading_signup: "Konto wird erstellt…",
    loading_search: "Wird geprüft…",
    loading_save: "Wird gespeichert…",

    err_email_invalid: "Gib eine gültige E-Mail-Adresse ein.",
    err_password_required: "Gib dein Passwort ein.",
    err_no_account: "Auf diesem Gerät gibt es kein Konto mit dieser E-Mail. Erstelle zuerst eins.",
    err_wrong_password: "Falsches Passwort. Versuch es noch einmal oder tippe auf Passwort vergessen.",
    err_login_failed: "Bei der Anmeldung ist etwas schiefgelaufen. Versuch es noch einmal.",
    toast_welcome: "Willkommen, {name}",
    err_name_short: "Gib deinen Namen ein (mindestens 2 Zeichen).",
    err_password_short: "Das Passwort muss mindestens 8 Zeichen haben.",
    err_password_mismatch: "Die beiden Passwörter stimmen nicht überein.",
    err_email_taken: "Mit dieser E-Mail gibt es schon ein Konto. Melde dich stattdessen an.",
    err_email_taken_short: "Mit dieser E-Mail gibt es bereits ein Konto.",
    err_signup_failed: "Das Konto lässt sich gerade nicht erstellen. Versuch es noch einmal.",
    toast_account_created: "Konto erstellt. Willkommen, {name}",
    social_not_connected: "Die Anmeldung über {provider} ist noch nicht aktiv: der Anbieter ist nicht mit der App verbunden. Nutze vorerst E-Mail und Passwort.",
    err_no_account_forgot: "Auf diesem Gerät gibt es kein Konto mit dieser E-Mail. Prüfe die Adresse oder erstelle ein neues Konto.",
    err_generic: "Etwas ist schiefgelaufen. Versuch es noch einmal.",
    err_start_over: "Noch einmal von vorn: gib deine E-Mail ein.",
    err_save_password_failed: "Das Passwort lässt sich nicht speichern. Versuch es noch einmal.",
    toast_password_changed: "Passwort geändert. Melde dich mit dem neuen an.",
    toast_logged_out: "Abgemeldet.",

    complaint_intro: "Hallo, ich habe ein Problem mit der APEX-App",
    complaint_version: "Version",
    complaint_device: "Gerät",
    complaint_android: "Android",
    complaint_browser: "Browser",
    complaint_screen: "Bildschirm",
    complaint_lang: "Sprache",
    complaint_status: "Status",
    complaint_current_screen: "Aktueller Bildschirm",
    complaint_time: "Zeit",
    complaint_desc: "Was passiert ist:",
    device_unknown: "unbekannt",
    status_online: "online",
    status_offline: "offline",

    err_title: "App-Fehler",
    err_heading: "Etwas Unerwartetes ist passiert",
    err_body: "Etwas Unerwartetes ist schiefgelaufen. Geh zurück oder lade neu; wenn es bleibt, schick uns das Problem über die Schaltfläche unten.",
    err_copy_code: "Code kopieren",
    err_copied: "Kopiert ✓",
    err_copy_failed: "Kopieren fehlgeschlagen",
    err_hint: "Kopieren ging nicht automatisch. Der Code oben ist markiert, halte ihn gedrückt und kopiere ihn.",
    err_report_email: "Per E-Mail melden",
    err_copy_all: "Alle Details kopieren",
    err_reload: "App neu laden",
    err_unknown: "Unbekannter Fehler",
    err_mail_prefix: "Hallo, die App hat einen Fehlerbildschirm gezeigt.",
    err_test: "Absichtlicher Testfehler",
    err_test_chip: "Testfehler über die Versionsanzeige",
    err_code_label: "Fehlercode",
    err_message_label: "Meldung",

    noscript: "Diese App braucht JavaScript. Aktiviere es und lade die Seite neu.",

    lang_title: "Sprache wählen",
    lang_sub: "Die App spricht ab jetzt deine Sprache. Du kannst sie jederzeit ändern.",
    lang_change: "Sprache",
    lang_screen: "Sprache",
    toast_lang: "Sprache geändert.",
    toast_back_exit: "Zweimal zurück zum Beenden",
    screen_intro: "Intro",
    screen_auth: "Anmeldung",
    screen_forgot: "Passwort zurücksetzen",
    screen_home: "Start",
    update_title: "Eine bessere Version ist da",
    update_page_kicker: "Ein neues Update ist da",
    update_page_title: "Eine neuere Version ist bereit zur Installation",
    update_notif_line: "Benachrichtigungen einschalten, um jedes Update zu erfahren",
    update_body: "Version {v} ist da. Lade sie herunter, sie installiert sich direkt über deine aktuelle Version.",
    update_note: "Die Installation erfolgt über die aktuelle Version. Konto und Daten bleiben erhalten.",
    update_btn: "Update herunterladen",
    update_later: "Überspringen",
    update_downloading: "Wird heruntergeladen…",
    update_need_perm: "Erlaube APEX auf dem eben geöffneten Bildschirm „Unbekannte Apps installieren“ und tippe dann erneut auf Update herunterladen.",
    update_failed: "Der Download wurde nicht fertig. Prüfe deine Verbindung und versuch es erneut.",
    notice_dismiss: "Schließen",
    verify_title: "E-Mail bestätigen",
    verify_body: "Wir haben einen Bestätigungslink an {email} geschickt. Öffne ihn in deinem Postfach und tippe danach hier auf „Ich habe es erledigt“.",
    verify_note: "Zum Nutzen der App ist die Bestätigung jetzt nicht nötig, sie schützt aber dein Konto und lässt die Passwort-Wiederherstellung funktionieren.",
    verify_resend: "Link erneut senden",
    verify_check: "Ich habe es erledigt",
    verify_later: "Später",
    verify_sent: "Wir haben einen neuen Link geschickt. Schau in dein Postfach und auch in den Spam-Ordner.",
    verify_wait: "Warte {s} Sekunden, bevor du erneut sendest.",
    verify_still: "Noch nicht bestätigt. Öffne zuerst den Link in deinem Postfach.",
    verify_done: "Deine E-Mail ist bestätigt.",
    verify_failed: "Wir können es gerade nicht prüfen. Prüfe die Verbindung und versuch es erneut.",
    verify_pw_needed: "Gib dein Passwort ein, damit wir das Konto prüfen können.",
    verify_banner: "Deine E-Mail ist noch nicht bestätigt — öffne den Link, den wir geschickt haben.",
    verify_chip_ok: "Bestätigt",
    verify_chip_google: "Mit Google bestätigt",
    verify_chip_no: "Nicht bestätigt",
    profile_title: "Profil",
    profile_name_section: "Name",
    profile_save_name: "Namen speichern",
    profile_name_saved: "Name gespeichert.",
    profile_pw_section: "Passwort ändern",
    profile_current_pw: "Aktuelles Passwort",
    profile_change_pw: "Passwort ändern",
    profile_pw_changed: "Passwort geändert.",
    profile_pw_wrong: "Das aktuelle Passwort ist nicht richtig.",
    profile_pw_google: "Dieses Konto meldet sich mit Google an, es gibt also kein Passwort zu ändern.",
    profile_legal_section: "Bedingungen und Datenschutz",
    settings_section: "Einstellungen",
    settings_lang: "Sprache",
    settings_skip_intro: "Intro überspringen",
    settings_skip_intro_sub: "Die App startet ohne Video",
    terms_title: "Nutzungsbedingungen",
    privacy_title: "Datenschutzerklärung",
    legal_updated: "Zuletzt aktualisiert: {d}",
    legal_agree: "Mit dem Erstellen eines Kontos akzeptierst du die {terms} und die {privacy}.",
    legal_continue: "Mit dem Fortfahren stimmst du den {terms} und der {privacy} zu.",
    err_note: "Die technischen Details landen im Log und im Bericht, nicht auf dem Bildschirm.",
    screen_verify: "E-Mail-Bestätigung",
    screen_profile: "Profil",
    screen_terms: "Nutzungsbedingungen",
    screen_privacy: "Datenschutzerklärung",
  };

  /* ---------------- French ---------------- */
  T.fr = {
    rem_screen_title: "Heure de mesure hebdomadaire",
    rem_trail: "Ton profil → Réglages de langue → Heure de mesure hebdomadaire",
    rem_col_day: "Jour",
    rem_col_hour: "Heure",
    rem_col_min: "Minute",
    rem_label: "Rendez-vous",
    rem_note: "Le rappel arrive chaque semaine à cette heure, et tu peux le changer ici à tout moment.",
    rem_save: "Enregistrer l'heure",
    rem_saved: "Heure enregistrée",
    rem_none: "Pas encore réglée",
    del_password_why: "Saisis d'abord ton mot de passe pour qu'on sache que c'est bien ton compte, puis la suppression se fait.",
    google_signin_error: "La connexion Google n’a pas abouti. Réessayez ou connectez-vous par e-mail et mot de passe.",
    cloud_reset_failed: "Impossible de demander le lien pour le moment. Réessayez.",
    cloud_login_invalid: "Adresse ou mot de passe incorrect. Réessayez ou utilisez « Mot de passe oublié ».",
    cloud_rate: "Trop de tentatives. Attendez un peu avant de réessayer.",
    cloud_network: "Vérifiez la connexion et réessayez.",
    cloud_sending: "Demande en cours…",
    forgot_sent: "Si un compte est associé à cette adresse, vous recevrez un lien de réinitialisation.",
    tabs_aria: "Se connecter ou créer un compte",
    login_tab: "Se connecter",
    signup_tab: "Créer un compte",
    email_label: "E-mail",
    password_label: "Mot de passe",
    name_label: "Nom",
    google_finish_title: "Complétez votre profil",
    google_finish_sub: "Il nous faut votre nom et votre genre.",
    google_finish_btn: "Terminer le compte",
    name_placeholder: "Votre nom",
    pw_hint_min: "(8 caractères minimum)",
    confirm_password_label: "Confirmer le mot de passe",
    new_password_label: "Nouveau mot de passe",
    confirm_new_password_label: "Confirmer le nouveau mot de passe",
    show_password: "Afficher le mot de passe",
    hide_password: "Masquer le mot de passe",
    login_submit: "Se connecter",
    signup_submit: "Créer le compte",
    forgot_link: "Mot de passe oublié ?",
    or_continue: "Ou continuer avec",
    social_aria: "Continuer avec {provider}",

    forgot_title: "Mot de passe oublié",
    forgot_sub: "Saisissez l’adresse de votre compte pour demander un lien de réinitialisation.",
    forgot_submit: "Envoyer le lien",
    forgot_back_login: "Retour à la connexion",
    forgot_found: "Compte trouvé : {email} — choisissez un nouveau mot de passe.",
    forgot_save: "Enregistrer le mot de passe",
    back: "Retour",
    forgot_legal: "Ouvrez le lien reçu par e-mail. Vérifiez les courriers indésirables au besoin.",

    home_hi: "Bon retour",
    hero_eyebrow: "Votre compte",
    hero_ok: "Votre compte est prêt",
    hero_wait: "Activez votre compte",
    home_profile_sub: "Nom et mot de passe",
    home_lang_label: "Langue",
    gender_label: "Sexe",
    gender_male: "Homme",
    gender_female: "Femme",
    gender_hint: "Cela définit l'apparence de l'app et la façon dont elle s'adresse à vous.",
    err_gender_required: "Choisissez d'abord le sexe.",
    err_consent_first: "Veuillez d'abord accepter les conditions.",
    profile_gender_saved: "Sexe enregistré.",
    save_btn: "Enregistrer",
    home_eyebrow: "Première étape",
    home_title: "Votre compte est prêt",
    home_text: "Connectez-vous par e-mail et mot de passe. Votre profil reste sur cet appareil.",
    home_working: "Ce qui marche déjà",
    home_coming: "La suite",
    home_item_1: "Connexion par e-mail et mot de passe",
    home_item_2: "Vous restez connecté après avoir fermé l'app",
    home_item_3: "Réinitialisation du mot de passe par e-mail",
    home_item_4: "Écran d'erreur global avec code et copie",
    home_coming_1: "Connexion avec Google",
    home_coming_4: "Programme d'entraînement et progrès",
    home_coming_5: "Un compte sur serveur au lieu de l'appareil",
    complaint_btn: "Signaler un problème",
    logout_btn: "Se déconnecter",

    version_chip: "Version {v}",
    intro_version: "Version de l'app v{v}",

    loading: "Un instant…",
    loading_login: "Connexion…",
    loading_signup: "Création du compte…",
    loading_search: "Vérification…",
    loading_save: "Enregistrement…",

    err_email_invalid: "Entrez une adresse e-mail valide.",
    err_password_required: "Entrez votre mot de passe.",
    err_no_account: "Aucun compte avec cet e-mail sur cet appareil. Créez-en un d'abord.",
    err_wrong_password: "Mot de passe incorrect. Réessayez ou touchez Mot de passe oublié.",
    err_login_failed: "Un problème est survenu pendant la connexion. Réessayez.",
    toast_welcome: "Bienvenue, {name}",
    err_name_short: "Entrez votre nom (2 caractères minimum).",
    err_password_short: "Le mot de passe doit contenir au moins 8 caractères.",
    err_password_mismatch: "Les deux mots de passe ne correspondent pas.",
    err_email_taken: "Un compte existe déjà avec cet e-mail. Connectez-vous plutôt.",
    err_email_taken_short: "Un compte existe déjà avec cet e-mail.",
    err_signup_failed: "Impossible de créer le compte pour le moment. Réessayez.",
    toast_account_created: "Compte créé. Bienvenue, {name}",
    social_not_connected: "La connexion via {provider} n'est pas encore active : le fournisseur n'est pas relié à l'app. Utilisez l'e-mail et le mot de passe pour l'instant.",
    err_no_account_forgot: "Aucun compte avec cet e-mail sur cet appareil. Vérifiez l'adresse ou créez un nouveau compte.",
    err_generic: "Un problème est survenu. Réessayez.",
    err_start_over: "Reprenez au début : entrez votre e-mail.",
    err_save_password_failed: "Impossible d'enregistrer le mot de passe. Réessayez.",
    toast_password_changed: "Mot de passe modifié. Connectez-vous avec le nouveau.",
    toast_logged_out: "Déconnecté.",

    complaint_intro: "Bonjour, j'ai un problème avec l'app APEX",
    complaint_version: "Version",
    complaint_device: "Appareil",
    complaint_android: "Android",
    complaint_browser: "Navigateur",
    complaint_screen: "Écran",
    complaint_lang: "Langue",
    complaint_status: "État",
    complaint_current_screen: "Écran actuel",
    complaint_time: "Heure",
    complaint_desc: "Ce qui s'est passé :",
    device_unknown: "inconnu",
    status_online: "en ligne",
    status_offline: "hors ligne",

    err_title: "Erreur de l'app",
    err_heading: "Quelque chose d'inattendu est arrivé",
    err_body: "Quelque chose d’inattendu s’est produit. Revenez en arrière ou rechargez ; si cela continue, envoyez-nous le problème avec le bouton ci-dessous.",
    err_copy_code: "Copier le code",
    err_copied: "Copié ✓",
    err_copy_failed: "Copie impossible",
    err_hint: "La copie automatique a échoué. Le code ci-dessus est sélectionné, appuyez longuement dessus pour le copier.",
    err_report_email: "Signaler par e-mail",
    err_copy_all: "Copier tous les détails",
    err_reload: "Recharger l'app",
    err_unknown: "Erreur inconnue",
    err_mail_prefix: "Bonjour, l'app a affiché un écran d'erreur.",
    err_test: "Erreur de test volontaire",
    err_test_chip: "Erreur de test depuis la version",
    err_code_label: "Code d'erreur",
    err_message_label: "Message",

    noscript: "Cette app a besoin de JavaScript. Activez-le et rechargez la page.",

    lang_title: "Choisissez votre langue",
    lang_sub: "L'app parlera votre langue désormais. Vous pouvez la changer à tout moment.",
    lang_change: "Langue",
    lang_screen: "Langue",
    toast_lang: "Langue changée.",
    toast_back_exit: "Appuyez deux fois sur retour pour quitter",
    screen_intro: "Intro",
    screen_auth: "Connexion",
    screen_forgot: "Réinitialisation",
    screen_home: "Accueil",
    update_title: "Une meilleure version est prête",
    update_page_kicker: "Une nouvelle mise à jour est là",
    update_page_title: "Une version plus récente est prête à installer",
    update_notif_line: "Active les notifications pour être au courant des mises à jour",
    update_body: "La version {v} est sortie. Téléchargez-la, elle s'installe par-dessus votre version actuelle.",
    update_note: "Elle s'installe par-dessus la version actuelle. Votre compte et vos données restent intacts.",
    update_btn: "Télécharger la mise à jour",
    update_later: "Passer",
    update_downloading: "Téléchargement…",
    update_need_perm: "Autorisez APEX à installer des applications inconnues sur l'écran qui vient de s'ouvrir, puis appuyez de nouveau sur Télécharger la mise à jour.",
    update_failed: "Le téléchargement n'a pas abouti. Vérifiez votre connexion et réessayez.",
    notice_dismiss: "Fermer",
    verify_title: "Confirmez votre e-mail",
    verify_body: "Nous avons envoyé un lien de confirmation à {email}. Ouvrez-le dans votre boîte mail, puis revenez ici et appuyez sur « Je l’ai fait ».",
    verify_note: "La confirmation n’est pas obligatoire pour utiliser l’app maintenant, mais elle protège votre compte et permet la récupération du mot de passe.",
    verify_resend: "Renvoyer le lien",
    verify_check: "Je l’ai fait",
    verify_later: "Plus tard",
    verify_sent: "Nous avons envoyé un nouveau lien. Vérifiez votre boîte mail et aussi le dossier spam.",
    verify_wait: "Attendez {s} secondes avant de renvoyer.",
    verify_still: "Toujours pas confirmé. Ouvrez d’abord le lien dans votre boîte mail.",
    verify_done: "Votre e-mail est confirmé.",
    verify_failed: "Impossible de vérifier maintenant. Vérifiez la connexion et réessayez.",
    verify_pw_needed: "Saisissez votre mot de passe pour que nous puissions confirmer le compte.",
    verify_banner: "Votre e-mail n’est pas encore confirmé — ouvrez le lien envoyé.",
    verify_chip_ok: "Confirmé",
    verify_chip_google: "Vérifié via Google",
    verify_chip_no: "Non confirmé",
    profile_title: "Profil",
    profile_name_section: "Nom",
    profile_save_name: "Enregistrer le nom",
    profile_name_saved: "Nom enregistré.",
    profile_pw_section: "Changer le mot de passe",
    profile_current_pw: "Mot de passe actuel",
    profile_change_pw: "Changer le mot de passe",
    profile_pw_changed: "Mot de passe modifié.",
    profile_pw_wrong: "Le mot de passe actuel est incorrect.",
    profile_pw_google: "Ce compte se connecte avec Google, il n’y a donc pas de mot de passe à changer.",
    profile_legal_section: "Conditions et confidentialité",
    settings_section: "Réglages",
    settings_lang: "Langue",
    settings_skip_intro: "Passer l'intro",
    settings_skip_intro_sub: "L'app démarre sans la vidéo",
    terms_title: "Conditions d’utilisation",
    privacy_title: "Politique de confidentialité",
    legal_updated: "Dernière mise à jour : {d}",
    legal_agree: "En créant un compte, vous acceptez les {terms} et la {privacy}.",
    legal_continue: "En continuant, vous acceptez les {terms} et la {privacy}.",
    err_note: "Les détails techniques vont dans le journal et dans le rapport, pas à l’écran.",
    screen_verify: "Confirmation de l’e-mail",
    screen_profile: "Profil",
    screen_terms: "Conditions d’utilisation",
    screen_privacy: "Politique de confidentialité",
  };

  /* ---------------- Italian ---------------- */
  T.it = {
    rem_screen_title: "Orario della misura settimanale",
    rem_trail: "Il tuo profilo → Impostazioni lingua → Orario della misura settimanale",
    rem_col_day: "Giorno",
    rem_col_hour: "Ora",
    rem_col_min: "Minuto",
    rem_label: "Orario",
    rem_note: "Il promemoria arriva ogni settimana a quest'ora e puoi cambiarlo qui quando vuoi.",
    rem_save: "Salva l'orario",
    rem_saved: "Orario salvato",
    rem_none: "Non ancora impostato",
    del_password_why: "Inserisci prima la password per confermare che è il tuo account, poi la cancellazione va a termine.",
    google_signin_error: "L’accesso con Google non è riuscito. Riprova o accedi con email e password.",
    cloud_reset_failed: "Impossibile richiedere il link. Riprova.",
    cloud_login_invalid: "Email o password errata. Riprova o seleziona «Password dimenticata».",
    cloud_rate: "Troppi tentativi. Attendi un po’ e riprova.",
    cloud_network: "Controlla la connessione e riprova.",
    cloud_sending: "Richiesta in corso…",
    forgot_sent: "Se l’indirizzo è associato a un account, riceverai un link di ripristino.",
    tabs_aria: "Accedi o crea un account",
    login_tab: "Accedi",
    signup_tab: "Crea account",
    email_label: "Email",
    password_label: "Password",
    name_label: "Nome",
    google_finish_title: "Completa il profilo",
    google_finish_sub: "Ci servono nome e genere.",
    google_finish_btn: "Completa l'account",
    name_placeholder: "Il tuo nome",
    pw_hint_min: "(almeno 8 caratteri)",
    confirm_password_label: "Conferma password",
    new_password_label: "Nuova password",
    confirm_new_password_label: "Conferma nuova password",
    show_password: "Mostra password",
    hide_password: "Nascondi password",
    login_submit: "Accedi",
    signup_submit: "Crea account",
    forgot_link: "Password dimenticata?",
    or_continue: "Oppure continua con",
    social_aria: "Continua con {provider}",

    forgot_title: "Password dimenticata",
    forgot_sub: "Inserisci l’indirizzo del tuo account per richiedere il link di ripristino.",
    forgot_submit: "Invia il link",
    forgot_back_login: "Torna all'accesso",
    forgot_found: "Account trovato: {email} — scegli una nuova password.",
    forgot_save: "Salva password",
    back: "Indietro",
    forgot_legal: "Apri il link ricevuto via email. Se non lo trovi, controlla lo spam.",

    home_hi: "Bentornato",
    hero_eyebrow: "Il tuo account",
    hero_ok: "Il tuo account è pronto",
    hero_wait: "Attiva il tuo account",
    home_profile_sub: "Nome e password",
    home_lang_label: "Lingua",
    gender_label: "Sesso",
    gender_male: "Uomo",
    gender_female: "Donna",
    gender_hint: "Imposta l'aspetto dell'app e come si rivolge a te.",
    err_gender_required: "Scegli prima il sesso.",
    err_consent_first: "Accetta prima i termini.",
    profile_gender_saved: "Sesso salvato.",
    save_btn: "Salva",
    home_eyebrow: "Prima fase",
    home_title: "Il tuo account è pronto",
    home_text: "Accedi con email e password. Il profilo rimane su questo dispositivo.",
    home_working: "Cosa funziona già",
    home_coming: "In arrivo",
    home_item_1: "Accesso con email e password",
    home_item_2: "Resti connesso dopo aver chiuso l'app",
    home_item_3: "Ripristino della password via email",
    home_item_4: "Schermata di errore generale con codice e copia",
    home_coming_1: "Accesso con Google",
    home_coming_4: "Programma di allenamento e progressi",
    home_coming_5: "Account sul server invece che sul dispositivo",
    complaint_btn: "Segnala un problema",
    logout_btn: "Esci",

    version_chip: "Versione {v}",
    intro_version: "Versione app v{v}",

    loading: "Un attimo…",
    loading_login: "Accesso in corso…",
    loading_signup: "Creazione account…",
    loading_search: "Verifica…",
    loading_save: "Salvataggio…",

    err_email_invalid: "Inserisci un indirizzo email valido.",
    err_password_required: "Inserisci la password.",
    err_no_account: "Su questo dispositivo non c'è un account con questa email. Creane uno prima.",
    err_wrong_password: "Password errata. Riprova o tocca Password dimenticata.",
    err_login_failed: "Si è verificato un problema durante l'accesso. Riprova.",
    toast_welcome: "Benvenuto, {name}",
    err_name_short: "Inserisci il tuo nome (almeno 2 caratteri).",
    err_password_short: "La password deve avere almeno 8 caratteri.",
    err_password_mismatch: "Le due password non coincidono.",
    err_email_taken: "Esiste già un account con questa email. Accedi invece.",
    err_email_taken_short: "Esiste già un account con questa email.",
    err_signup_failed: "Ora non riesco a creare l'account. Riprova.",
    toast_account_created: "Account creato. Benvenuto, {name}",
    social_not_connected: "L'accesso con {provider} non è ancora attivo: il provider non è collegato all'app. Per ora usa email e password.",
    err_no_account_forgot: "Su questo dispositivo non c'è un account con questa email. Controlla l'indirizzo o crea un nuovo account.",
    err_generic: "Si è verificato un problema. Riprova.",
    err_start_over: "Ricomincia: inserisci la tua email.",
    err_save_password_failed: "Non riesco a salvare la password. Riprova.",
    toast_password_changed: "Password cambiata. Accedi con quella nuova.",
    toast_logged_out: "Uscita effettuata.",

    complaint_intro: "Ciao, ho un problema con l'app APEX",
    complaint_version: "Versione",
    complaint_device: "Dispositivo",
    complaint_android: "Android",
    complaint_browser: "Browser",
    complaint_screen: "Schermo",
    complaint_lang: "Lingua",
    complaint_status: "Stato",
    complaint_current_screen: "Schermata attuale",
    complaint_time: "Ora",
    complaint_desc: "Cosa è successo:",
    device_unknown: "sconosciuto",
    status_online: "online",
    status_offline: "offline",

    err_title: "Errore dell'app",
    err_heading: "È successo qualcosa di imprevisto",
    err_body: "Qualcosa è andato storto. Torna indietro o ricarica; se continua, inviaci il problema con il pulsante qui sotto.",
    err_copy_code: "Copia codice",
    err_copied: "Copiato ✓",
    err_copy_failed: "Copia non riuscita",
    err_hint: "La copia automatica non è riuscita. Il codice qui sopra è selezionato, tienilo premuto per copiarlo.",
    err_report_email: "Segnala via email",
    err_copy_all: "Copia tutti i dettagli",
    err_reload: "Ricarica l'app",
    err_unknown: "Errore sconosciuto",
    err_mail_prefix: "Ciao, l'app ha mostrato una schermata di errore.",
    err_test: "Errore di prova volontario",
    err_test_chip: "Errore di prova dalla versione",
    err_code_label: "Codice errore",
    err_message_label: "Messaggio",

    noscript: "Questa app richiede JavaScript. Attivalo e ricarica la pagina.",

    lang_title: "Scegli la lingua",
    lang_sub: "Da ora l'app parlerà la tua lingua. Puoi cambiarla quando vuoi.",
    lang_change: "Lingua",
    lang_screen: "Lingua",
    toast_lang: "Lingua cambiata.",
    toast_back_exit: "Due volte indietro per uscire",
    screen_intro: "Intro",
    screen_auth: "Accesso",
    screen_forgot: "Ripristino password",
    screen_home: "Home",
    update_title: "Una versione migliore è pronta",
    update_page_kicker: "Un nuovo aggiornamento è disponibile",
    update_page_title: "Una versione più recente è pronta da installare",
    update_notif_line: "Attiva le notifiche per sapere di ogni aggiornamento",
    update_body: "La versione {v} è disponibile. Scaricala e si installa sopra quella che hai già.",
    update_note: "Si installa sopra la versione attuale. Account e dati restano com'erano.",
    update_btn: "Scarica l'aggiornamento",
    update_later: "Salta",
    update_downloading: "Download in corso…",
    update_need_perm: "Consenti ad APEX di installare app sconosciute nella schermata appena aperta, poi tocca di nuovo Scarica l'aggiornamento.",
    update_failed: "Il download non è andato a termine. Controlla la connessione e riprova.",
    notice_dismiss: "Chiudi",
    verify_title: "Conferma la tua email",
    verify_body: "Abbiamo inviato un link di conferma a {email}. Aprilo nella tua casella, poi torna qui e tocca «L’ho fatto».",
    verify_note: "La conferma non è obbligatoria per usare l’app adesso, ma protegge l’account e fa funzionare il recupero della password.",
    verify_resend: "Invia di nuovo il link",
    verify_check: "L’ho fatto",
    verify_later: "Più tardi",
    verify_sent: "Abbiamo inviato un nuovo link. Controlla la casella e anche la cartella spam.",
    verify_wait: "Aspetta {s} secondi prima di inviare di nuovo.",
    verify_still: "Non ancora confermata. Apri prima il link nella tua casella.",
    verify_done: "La tua email è confermata.",
    verify_failed: "Non riusciamo a verificare adesso. Controlla la connessione e riprova.",
    verify_pw_needed: "Inserisci la password così possiamo confermare l’account.",
    verify_banner: "La tua email non è ancora confermata — apri il link che abbiamo inviato.",
    verify_chip_ok: "Confermata",
    verify_chip_google: "Verificato con Google",
    verify_chip_no: "Non confermata",
    profile_title: "Profilo",
    profile_name_section: "Nome",
    profile_save_name: "Salva il nome",
    profile_name_saved: "Nome salvato.",
    profile_pw_section: "Cambia password",
    profile_current_pw: "Password attuale",
    profile_change_pw: "Cambia password",
    profile_pw_changed: "Password cambiata.",
    profile_pw_wrong: "La password attuale non è corretta.",
    profile_pw_google: "Questo account accede con Google, quindi non c’è una password da cambiare.",
    profile_legal_section: "Termini e privacy",
    settings_section: "Impostazioni",
    settings_lang: "Lingua",
    settings_skip_intro: "Salta l'intro",
    settings_skip_intro_sub: "L'app parte senza il video",
    terms_title: "Termini di utilizzo",
    privacy_title: "Informativa sulla privacy",
    legal_updated: "Ultimo aggiornamento: {d}",
    legal_agree: "Creando un account accetti i {terms} e la {privacy}.",
    legal_continue: "Continuando accetti i {terms} e la {privacy}.",
    err_note: "I dettagli tecnici finiscono nel log e nel report, non sullo schermo.",
    screen_verify: "Conferma email",
    screen_profile: "Profilo",
    screen_terms: "Termini di utilizzo",
    screen_privacy: "Informativa sulla privacy",
  };

  /* ---------------- Spanish ---------------- */
  T.es = {
    rem_screen_title: "Hora de la medición semanal",
    rem_trail: "Tu perfil → Ajustes de idioma → Hora de la medición semanal",
    rem_col_day: "Día",
    rem_col_hour: "Hora",
    rem_col_min: "Minuto",
    rem_label: "Hora",
    rem_note: "El aviso llega cada semana a esta hora y puedes cambiarlo aquí cuando quieras.",
    rem_save: "Guardar la hora",
    rem_saved: "Hora guardada",
    rem_none: "Aún sin fijar",
    del_password_why: "Escribe primero tu contraseña para confirmar que es tu cuenta y luego se completa la eliminación.",
    google_signin_error: "No se completó el acceso con Google. Vuelve a intentarlo o accede con correo y contraseña.",
    cloud_reset_failed: "No se pudo solicitar el enlace. Vuelve a intentarlo.",
    cloud_login_invalid: "El correo o la contraseña no son correctos. Inténtalo de nuevo o usa «Olvidé la contraseña».",
    cloud_rate: "Demasiados intentos. Espera un poco y vuelve a intentarlo.",
    cloud_network: "Comprueba la conexión y vuelve a intentarlo.",
    cloud_sending: "Solicitando enlace…",
    forgot_sent: "Si hay una cuenta asociada a ese correo, recibirás un enlace de restablecimiento.",
    tabs_aria: "Iniciar sesión o crear una cuenta",
    login_tab: "Iniciar sesión",
    signup_tab: "Crear cuenta",
    email_label: "Correo electrónico",
    password_label: "Contraseña",
    name_label: "Nombre",
    google_finish_title: "Completa tu perfil",
    google_finish_sub: "Necesitamos tu nombre y tu género.",
    google_finish_btn: "Completar cuenta",
    name_placeholder: "Tu nombre",
    pw_hint_min: "(mínimo 8 caracteres)",
    confirm_password_label: "Confirmar contraseña",
    new_password_label: "Nueva contraseña",
    confirm_new_password_label: "Confirmar nueva contraseña",
    show_password: "Mostrar contraseña",
    hide_password: "Ocultar contraseña",
    login_submit: "Iniciar sesión",
    signup_submit: "Crear cuenta",
    forgot_link: "¿Olvidaste la contraseña?",
    or_continue: "O continúa con",
    social_aria: "Continuar con {provider}",

    forgot_title: "Olvidé mi contraseña",
    forgot_sub: "Escribe el correo de tu cuenta para solicitar un enlace de restablecimiento.",
    forgot_submit: "Enviar enlace",
    forgot_back_login: "Volver al inicio de sesión",
    forgot_found: "Cuenta encontrada: {email} — elige una contraseña nueva.",
    forgot_save: "Guardar contraseña",
    back: "Volver",
    forgot_legal: "Abre el enlace de tu bandeja de entrada. Si no aparece, revisa el correo no deseado.",

    home_hi: "Bienvenido de nuevo",
    hero_eyebrow: "Tu cuenta",
    hero_ok: "Tu cuenta está lista",
    hero_wait: "Activa tu cuenta",
    home_profile_sub: "Nombre y contraseña",
    home_lang_label: "Idioma",
    gender_label: "Sexo",
    gender_male: "Hombre",
    gender_female: "Mujer",
    gender_hint: "Define el aspecto de la app y cómo se dirige a ti.",
    err_gender_required: "Elige el sexo primero.",
    err_consent_first: "Acepta primero los términos.",
    profile_gender_saved: "Sexo guardado.",
    save_btn: "Guardar",
    home_eyebrow: "Primera etapa",
    home_title: "Tu cuenta está lista",
    home_text: "Inicia sesión con correo y contraseña. Tu perfil se queda en este dispositivo.",
    home_working: "Lo que ya funciona",
    home_coming: "Lo que viene",
    home_item_1: "Inicio de sesión con correo y contraseña",
    home_item_2: "La sesión sigue abierta al cerrar la app",
    home_item_3: "Restablecimiento por correo",
    home_item_4: "Pantalla de error general con código y copia",
    home_coming_1: "Inicio de sesión con Google",
    home_coming_4: "Plan de entrenamiento y progreso",
    home_coming_5: "Cuenta en el servidor en vez del dispositivo",
    complaint_btn: "Informar de un problema",
    logout_btn: "Cerrar sesión",

    version_chip: "Versión {v}",
    intro_version: "Versión de la app v{v}",

    loading: "Un momento…",
    loading_login: "Entrando…",
    loading_signup: "Creando la cuenta…",
    loading_search: "Comprobando…",
    loading_save: "Guardando…",

    err_email_invalid: "Escribe un correo electrónico válido.",
    err_password_required: "Escribe tu contraseña.",
    err_no_account: "No hay ninguna cuenta con ese correo en este dispositivo. Crea una primero.",
    err_wrong_password: "Contraseña incorrecta. Inténtalo otra vez o toca Olvidé mi contraseña.",
    err_login_failed: "Algo falló al iniciar sesión. Inténtalo otra vez.",
    toast_welcome: "Bienvenido, {name}",
    err_name_short: "Escribe tu nombre (mínimo 2 caracteres).",
    err_password_short: "La contraseña debe tener al menos 8 caracteres.",
    err_password_mismatch: "Las dos contraseñas no coinciden.",
    err_email_taken: "Ya existe una cuenta con ese correo. Inicia sesión.",
    err_email_taken_short: "Ya existe una cuenta con ese correo.",
    err_signup_failed: "Ahora no puedo crear la cuenta. Inténtalo otra vez.",
    toast_account_created: "Cuenta creada. Bienvenido, {name}",
    social_not_connected: "El inicio de sesión con {provider} todavía no está activo: el proveedor no está conectado a la app. Por ahora usa correo y contraseña.",
    err_no_account_forgot: "No hay ninguna cuenta con ese correo en este dispositivo. Revisa la dirección o crea una cuenta nueva.",
    err_generic: "Algo falló. Inténtalo otra vez.",
    err_start_over: "Empieza de nuevo: escribe tu correo.",
    err_save_password_failed: "No puedo guardar la contraseña. Inténtalo otra vez.",
    toast_password_changed: "Contraseña cambiada. Inicia sesión con la nueva.",
    toast_logged_out: "Sesión cerrada.",

    complaint_intro: "Hola, tengo un problema con la app APEX",
    complaint_version: "Versión",
    complaint_device: "Dispositivo",
    complaint_android: "Android",
    complaint_browser: "Navegador",
    complaint_screen: "Pantalla",
    complaint_lang: "Idioma",
    complaint_status: "Estado",
    complaint_current_screen: "Pantalla actual",
    complaint_time: "Hora",
    complaint_desc: "Qué ha pasado:",
    device_unknown: "desconocido",
    status_online: "en línea",
    status_offline: "sin conexión",

    err_title: "Error de la app",
    err_heading: "Ha pasado algo inesperado",
    err_body: "Algo inesperado ha fallado. Vuelve atrás o recarga; si sigue pasando, envíanos el problema con el botón de abajo.",
    err_copy_code: "Copiar código",
    err_copied: "Copiado ✓",
    err_copy_failed: "No se pudo copiar",
    err_hint: "No se pudo copiar automáticamente. El código de arriba está seleccionado, mantén pulsado para copiarlo.",
    err_report_email: "Informar por correo",
    err_copy_all: "Copiar todos los detalles",
    err_reload: "Recargar la app",
    err_unknown: "Error desconocido",
    err_mail_prefix: "Hola, la app mostró una pantalla de error.",
    err_test: "Error de prueba deliberado",
    err_test_chip: "Error de prueba desde la versión",
    err_code_label: "Código de error",
    err_message_label: "Mensaje",

    noscript: "Esta app necesita JavaScript. Actívalo y recarga la página.",

    lang_title: "Elige tu idioma",
    lang_sub: "La app hablará tu idioma a partir de ahora. Puedes cambiarlo cuando quieras.",
    lang_change: "Idioma",
    lang_screen: "Idioma",
    toast_lang: "Idioma cambiado.",
    toast_back_exit: "Dos veces atrás para salir",
    screen_intro: "Intro",
    screen_auth: "Inicio de sesión",
    screen_forgot: "Restablecer contraseña",
    screen_home: "Inicio",
    update_title: "Una versión mejor está lista",
    update_page_kicker: "Hay una actualización nueva",
    update_page_title: "Una versión más reciente está lista para instalar",
    update_notif_line: "Activa las notificaciones para enterarte de cada actualización",
    update_body: "Ya está la versión {v}. Descárgala y se instala encima de la que tienes.",
    update_note: "Se instala sobre la versión actual. Tu cuenta y tus datos se quedan igual.",
    update_btn: "Descargar actualización",
    update_later: "Omitir",
    update_downloading: "Descargando…",
    update_need_perm: "Permite que APEX instale apps desconocidas en la pantalla que se acaba de abrir y vuelve a tocar Descargar actualización.",
    update_failed: "La descarga no terminó. Revisa tu conexión e inténtalo otra vez.",
    notice_dismiss: "Cerrar",
    verify_title: "Confirma tu correo",
    verify_body: "Enviamos un enlace de confirmación a {email}. Ábrelo en tu correo, vuelve aquí y pulsa «Ya lo hice».",
    verify_note: "Confirmar no es obligatorio para usar la app ahora, pero protege tu cuenta y hace que la recuperación de contraseña funcione.",
    verify_resend: "Reenviar el enlace",
    verify_check: "Ya lo hice",
    verify_later: "Más tarde",
    verify_sent: "Enviamos un enlace nuevo. Revisa tu correo y también la carpeta de spam.",
    verify_wait: "Espera {s} segundos antes de reenviar.",
    verify_still: "Todavía sin confirmar. Abre primero el enlace de tu correo.",
    verify_done: "Tu correo está confirmado.",
    verify_failed: "No podemos comprobarlo ahora. Revisa la conexión e inténtalo de nuevo.",
    verify_pw_needed: "Escribe tu contraseña para que podamos confirmar la cuenta.",
    verify_banner: "Tu correo aún no está confirmado: abre el enlace que enviamos.",
    verify_chip_ok: "Confirmado",
    verify_chip_google: "Verificado con Google",
    verify_chip_no: "Sin confirmar",
    profile_title: "Perfil",
    profile_name_section: "Nombre",
    profile_save_name: "Guardar el nombre",
    profile_name_saved: "Nombre guardado.",
    profile_pw_section: "Cambiar contraseña",
    profile_current_pw: "Contraseña actual",
    profile_change_pw: "Cambiar contraseña",
    profile_pw_changed: "Contraseña cambiada.",
    profile_pw_wrong: "La contraseña actual no es correcta.",
    profile_pw_google: "Esta cuenta entra con Google, así que no hay contraseña que cambiar.",
    profile_legal_section: "Términos y privacidad",
    settings_section: "Ajustes",
    settings_lang: "Idioma",
    settings_skip_intro: "Saltar la intro",
    settings_skip_intro_sub: "La app empieza sin el vídeo",
    terms_title: "Términos de uso",
    privacy_title: "Política de privacidad",
    legal_updated: "Última actualización: {d}",
    legal_agree: "Al crear una cuenta aceptas los {terms} y la {privacy}.",
    legal_continue: "Al continuar aceptas los {terms} y la {privacy}.",
    err_note: "Los detalles técnicos van al registro y al informe, no a la pantalla.",
    screen_verify: "Confirmación de correo",
    screen_profile: "Perfil",
    screen_terms: "Términos de uso",
    screen_privacy: "Política de privacidad",
  };
  /* ---------------- Dutch ---------------- */
  T.nl = {
    rem_screen_title: "Tijd van de wekelijkse meting",
    rem_trail: "Je profiel → Taalinstellingen → Tijd van de wekelijkse meting",
    rem_col_day: "Dag",
    rem_col_hour: "Uur",
    rem_col_min: "Minuut",
    rem_label: "Tijd",
    rem_note: "De herinnering komt elke week op dit tijdstip, je kunt het hier altijd wijzigen.",
    rem_save: "Tijd opslaan",
    rem_saved: "Tijd opgeslagen",
    rem_none: "Nog niet ingesteld",
    del_password_why: "Vul eerst je wachtwoord in zodat we weten dat het jouw account is, daarna gaat het verwijderen door.",
    google_signin_error: "Inloggen met Google is niet gelukt. Probeer opnieuw of log in met e-mailadres en wachtwoord.",
    cloud_reset_failed: "De link kon niet worden aangevraagd. Probeer het opnieuw.",
    cloud_login_invalid: "Het e-mailadres of wachtwoord klopt niet. Probeer opnieuw of kies ‘Wachtwoord vergeten’.",
    cloud_rate: "Te veel pogingen. Wacht even en probeer het opnieuw.",
    cloud_network: "Controleer je internetverbinding en probeer het opnieuw.",
    cloud_sending: "Link aanvragen…",
    forgot_sent: "Als er een account aan dit adres is gekoppeld, krijg je een herstellink.",
    tabs_aria: "Inloggen of een account aanmaken",
    login_tab: "Inloggen",
    signup_tab: "Account aanmaken",
    email_label: "E-mailadres",
    password_label: "Wachtwoord",
    name_label: "Naam",
    google_finish_title: "Maak je profiel af",
    google_finish_sub: "We hebben je naam en geslacht nodig.",
    google_finish_btn: "Account afronden",
    name_placeholder: "Je naam",
    pw_hint_min: "(minimaal 8 tekens)",
    confirm_password_label: "Wachtwoord bevestigen",
    new_password_label: "Nieuw wachtwoord",
    confirm_new_password_label: "Nieuw wachtwoord bevestigen",
    show_password: "Wachtwoord tonen",
    hide_password: "Wachtwoord verbergen",
    login_submit: "Inloggen",
    signup_submit: "Account aanmaken",
    forgot_link: "Wachtwoord vergeten?",
    or_continue: "Of ga verder met",
    social_aria: "Doorgaan met {provider}",

    forgot_title: "Wachtwoord vergeten",
    forgot_sub: "Vul het e-mailadres van je account in om een herstellink aan te vragen.",
    forgot_submit: "Link versturen",
    forgot_back_login: "Terug naar inloggen",
    forgot_found: "Account gevonden: {email} — kies een nieuw wachtwoord.",
    forgot_save: "Wachtwoord opslaan",
    back: "Terug",
    forgot_legal: "Open de link in je inbox. Kijk ook in je spammap.",

    home_hi: "Welkom terug",
    hero_eyebrow: "Je account",
    hero_ok: "Je account is klaar",
    hero_wait: "Activeer je account",
    home_profile_sub: "Naam en wachtwoord",
    home_lang_label: "Taal",
    gender_label: "Geslacht",
    gender_male: "Man",
    gender_female: "Vrouw",
    gender_hint: "Dit bepaalt hoe de app eruitziet en je aanspreekt.",
    err_gender_required: "Kies eerst je geslacht.",
    err_consent_first: "Accepteer eerst de voorwaarden.",
    profile_gender_saved: "Geslacht opgeslagen.",
    save_btn: "Opslaan",
    home_eyebrow: "Eerste fase",
    home_title: "Je account is klaar",
    home_text: "Log in met je e-mailadres en wachtwoord. Je profiel blijft op dit apparaat.",
    home_working: "Wat al werkt",
    home_coming: "Wat er komt",
    home_item_1: "Inloggen met e-mailadres en wachtwoord",
    home_item_2: "Je blijft ingelogd nadat je de app sluit",
    home_item_3: "Wachtwoord herstellen per e-mail",
    home_item_4: "Algemeen foutscherm met code en kopiëren",
    home_coming_1: "Inloggen met Google",
    home_coming_4: "Trainingsschema en voortgang",
    home_coming_5: "Account op de server in plaats van het apparaat",
    complaint_btn: "Probleem melden",
    logout_btn: "Uitloggen",

    version_chip: "Versie {v}",
    intro_version: "App-versie v{v}",

    loading: "Een moment…",
    loading_login: "Bezig met inloggen…",
    loading_signup: "Account wordt aangemaakt…",
    loading_search: "Bezig met controleren…",
    loading_save: "Bezig met opslaan…",

    err_email_invalid: "Vul een geldig e-mailadres in.",
    err_password_required: "Vul je wachtwoord in.",
    err_no_account: "Er staat geen account met dit e-mailadres op dit apparaat. Maak er eerst een aan.",
    err_wrong_password: "Verkeerd wachtwoord. Probeer opnieuw of tik op Wachtwoord vergeten.",
    err_login_failed: "Er ging iets mis bij het inloggen. Probeer het opnieuw.",
    toast_welcome: "Welkom, {name}",
    err_name_short: "Vul je naam in (minimaal 2 tekens).",
    err_password_short: "Het wachtwoord moet minimaal 8 tekens hebben.",
    err_password_mismatch: "De twee wachtwoorden zijn niet gelijk.",
    err_email_taken: "Er bestaat al een account met dit e-mailadres. Log in.",
    err_email_taken_short: "Er bestaat al een account met dit e-mailadres.",
    err_signup_failed: "Ik kan het account nu niet aanmaken. Probeer het opnieuw.",
    toast_account_created: "Account aangemaakt. Welkom, {name}",
    social_not_connected: "Inloggen met {provider} is nog niet actief: de provider is niet aan de app gekoppeld. Gebruik voorlopig e-mail en wachtwoord.",
    err_no_account_forgot: "Er staat geen account met dit e-mailadres op dit apparaat. Controleer het adres of maak een nieuw account.",
    err_generic: "Er ging iets mis. Probeer het opnieuw.",
    err_start_over: "Begin opnieuw: vul je e-mailadres in.",
    err_save_password_failed: "Ik kan het wachtwoord niet opslaan. Probeer het opnieuw.",
    toast_password_changed: "Wachtwoord gewijzigd. Log in met het nieuwe.",
    toast_logged_out: "Uitgelogd.",

    complaint_intro: "Hallo, ik heb een probleem met de APEX-app",
    complaint_version: "Versie",
    complaint_device: "Apparaat",
    complaint_android: "Android",
    complaint_browser: "Browser",
    complaint_screen: "Scherm",
    complaint_lang: "Taal",
    complaint_status: "Status",
    complaint_current_screen: "Huidig scherm",
    complaint_time: "Tijd",
    complaint_desc: "Wat er gebeurde:",
    device_unknown: "onbekend",
    status_online: "online",
    status_offline: "offline",

    err_title: "App-fout",
    err_heading: "Er is iets onverwachts gebeurd",
    err_body: "Er ging iets onverwachts mis. Ga terug of herlaad; blijft het gebeuren, stuur ons het probleem met de knop hieronder.",
    err_copy_code: "Code kopiëren",
    err_copied: "Gekopieerd ✓",
    err_copy_failed: "Kopiëren mislukt",
    err_hint: "Kopiëren ging niet automatisch. De code hierboven is geselecteerd, houd hem ingedrukt om te kopiëren.",
    err_report_email: "Melden via e-mail",
    err_copy_all: "Alle details kopiëren",
    err_reload: "App opnieuw laden",
    err_unknown: "Onbekende fout",
    err_mail_prefix: "Hallo, de app toonde een foutscherm.",
    err_test: "Opzettelijke testfout",
    err_test_chip: "Testfout vanaf de versie",
    err_code_label: "Foutcode",
    err_message_label: "Bericht",

    noscript: "Deze app heeft JavaScript nodig. Zet het aan en herlaad de pagina.",

    lang_title: "Kies je taal",
    lang_sub: "De app spreekt vanaf nu jouw taal. Je kunt die altijd wijzigen.",
    lang_change: "Taal",
    lang_screen: "Taal",
    toast_lang: "Taal gewijzigd.",
    toast_back_exit: "Twee keer terug om af te sluiten",
    screen_intro: "Intro",
    screen_auth: "Inloggen",
    screen_forgot: "Wachtwoord resetten",
    screen_home: "Start",
    update_title: "Een betere versie staat klaar",
    update_page_kicker: "Er is een nieuwe update",
    update_page_title: "Een nieuwere versie staat klaar om te installeren",
    update_notif_line: "Zet meldingen aan om elk update te horen",
    update_body: "Versie {v} is er. Download hem, hij installeert over de versie die je hebt.",
    update_note: "Hij installeert over de huidige versie. Je account en gegevens blijven zoals ze zijn.",
    update_btn: "Update downloaden",
    update_later: "Overslaan",
    update_downloading: "Bezig met downloaden…",
    update_need_perm: "Sta APEX toe om onbekende apps te installeren op het scherm dat net opende, en tik daarna opnieuw op Update downloaden.",
    update_failed: "De download is niet afgerond. Controleer je verbinding en probeer het opnieuw.",
    notice_dismiss: "Sluiten",
    verify_title: "Bevestig je e-mail",
    verify_body: "We hebben een bevestigingslink naar {email} gestuurd. Open hem in je inbox, kom terug en tik op ‘Ik heb het gedaan’.",
    verify_note: "Bevestigen is nu niet verplicht om de app te gebruiken, maar het beschermt je account en laat wachtwoordherstel werken.",
    verify_resend: "Link opnieuw sturen",
    verify_check: "Ik heb het gedaan",
    verify_later: "Later",
    verify_sent: "We hebben een nieuwe link gestuurd. Kijk in je inbox en ook in de spammap.",
    verify_wait: "Wacht {s} seconden voordat je opnieuw stuurt.",
    verify_still: "Nog niet bevestigd. Open eerst de link in je inbox.",
    verify_done: "Je e-mail is bevestigd.",
    verify_failed: "We kunnen het nu niet controleren. Check je verbinding en probeer opnieuw.",
    verify_pw_needed: "Voer je wachtwoord in zodat we het account kunnen controleren.",
    verify_banner: "Je e-mail is nog niet bevestigd — open de link die we stuurden.",
    verify_chip_ok: "Bevestigd",
    verify_chip_google: "Bevestigd via Google",
    verify_chip_no: "Niet bevestigd",
    profile_title: "Profiel",
    profile_name_section: "Naam",
    profile_save_name: "Naam opslaan",
    profile_name_saved: "Naam opgeslagen.",
    profile_pw_section: "Wachtwoord wijzigen",
    profile_current_pw: "Huidig wachtwoord",
    profile_change_pw: "Wachtwoord wijzigen",
    profile_pw_changed: "Wachtwoord gewijzigd.",
    profile_pw_wrong: "Het huidige wachtwoord is niet juist.",
    profile_pw_google: "Dit account logt in met Google, dus er is geen wachtwoord om te wijzigen.",
    profile_legal_section: "Voorwaarden en privacy",
    settings_section: "Instellingen",
    settings_lang: "Taal",
    settings_skip_intro: "Intro overslaan",
    settings_skip_intro_sub: "De app start zonder video",
    terms_title: "Gebruiksvoorwaarden",
    privacy_title: "Privacybeleid",
    legal_updated: "Laatst bijgewerkt: {d}",
    legal_agree: "Door een account aan te maken ga je akkoord met de {terms} en de {privacy}.",
    legal_continue: "Door verder te gaan accepteer je de {terms} en de {privacy}.",
    err_note: "De technische details gaan naar het log en het rapport, niet naar het scherm.",
    screen_verify: "E-mailbevestiging",
    screen_profile: "Profiel",
    screen_terms: "Gebruiksvoorwaarden",
    screen_privacy: "Privacybeleid",
  };

  /* ---------------- Turkish ---------------- */
  T.tr = {
    rem_screen_title: "Haftalık ölçüm saati",
    rem_trail: "Profilin → Dil ayarları → Haftalık ölçüm saati",
    rem_col_day: "Gün",
    rem_col_hour: "Saat",
    rem_col_min: "Dakika",
    rem_label: "Zaman",
    rem_note: "Hatırlatma her hafta bu saatte gelir, buradan istediğin zaman değiştirebilirsin.",
    rem_save: "Saati kaydet",
    rem_saved: "Saat kaydedildi",
    rem_none: "Henüz ayarlanmadı",
    del_password_why: "Bunun senin hesabın olduğunu doğrulamak için önce şifreni gir, sonra silme işlemi tamamlanır.",
    google_signin_error: "Google ile giriş tamamlanmadı. Tekrar dene veya e-posta ve şifrenle giriş yap.",
    cloud_reset_failed: "Bağlantı istenemedi. Tekrar dene.",
    cloud_login_invalid: "E-posta veya şifre yanlış. Tekrar dene ya da Şifremi unuttum seçeneğini kullan.",
    cloud_rate: "Çok fazla deneme. Biraz bekleyip tekrar dene.",
    cloud_network: "İnternet bağlantını kontrol et ve tekrar dene.",
    cloud_sending: "Bağlantı isteniyor…",
    forgot_sent: "Bu adrese bağlı bir hesap varsa sıfırlama bağlantısı alırsın.",
    tabs_aria: "Giriş yap veya hesap oluştur",
    login_tab: "Giriş yap",
    signup_tab: "Hesap oluştur",
    email_label: "E-posta",
    password_label: "Şifre",
    name_label: "Ad",
    google_finish_title: "Profilini tamamla",
    google_finish_sub: "Başlamadan önce adın ve cinsiyetin gerekli.",
    google_finish_btn: "Hesabı tamamla",
    name_placeholder: "Adın",
    pw_hint_min: "(en az 8 karakter)",
    confirm_password_label: "Şifreyi doğrula",
    new_password_label: "Yeni şifre",
    confirm_new_password_label: "Yeni şifreyi doğrula",
    show_password: "Şifreyi göster",
    hide_password: "Şifreyi gizle",
    login_submit: "Giriş yap",
    signup_submit: "Hesap oluştur",
    forgot_link: "Şifreni mi unuttun?",
    or_continue: "Ya da şununla devam et",
    social_aria: "{provider} ile devam et",

    forgot_title: "Şifremi unuttum",
    forgot_sub: "Sıfırlama bağlantısı istemek için hesabının e-posta adresini gir.",
    forgot_submit: "Sıfırlama bağlantısı gönder",
    forgot_back_login: "Girişe dön",
    forgot_found: "Hesap bulundu: {email} — yeni bir şifre seç.",
    forgot_save: "Şifreyi kaydet",
    back: "Geri",
    forgot_legal: "Gelen kutundaki bağlantıyı aç. Göremiyorsan spam klasörünü kontrol et.",

    home_hi: "Tekrar hoş geldin",
    hero_eyebrow: "Hesabın",
    hero_ok: "Hesabın hazır",
    hero_wait: "Hesabını etkinleştir",
    home_profile_sub: "Ad ve şifre",
    home_lang_label: "Dil",
    gender_label: "Cinsiyet",
    gender_male: "Erkek",
    gender_female: "Kadın",
    gender_hint: "Uygulamanın görünümünü ve sana hitabını belirler.",
    err_gender_required: "Önce cinsiyet seç.",
    err_consent_first: "Önce şartları kabul et.",
    profile_gender_saved: "Cinsiyet kaydedildi.",
    save_btn: "Kaydet",
    home_eyebrow: "Birinci aşama",
    home_title: "Hesabın hazır",
    home_text: "E-posta ve şifreyle giriş yap. Profilin bu cihazda kalır.",
    home_working: "Şu an çalışanlar",
    home_coming: "Sıradakiler",
    home_item_1: "E-posta ve şifreyle giriş",
    home_item_2: "Uygulamayı kapatsan da oturum açık kalır",
    home_item_3: "E-postayla şifre sıfırlama",
    home_item_4: "Kodlu ve kopyalamalı genel hata ekranı",
    home_coming_1: "Google ile giriş",
    home_coming_4: "Antrenman planı ve ilerleme",
    home_coming_5: "Cihaz yerine sunucuda hesap",
    complaint_btn: "Sorun bildir",
    logout_btn: "Çıkış yap",

    version_chip: "Sürüm {v}",
    intro_version: "Uygulama sürümü v{v}",

    loading: "Bir saniye…",
    loading_login: "Giriş yapılıyor…",
    loading_signup: "Hesap oluşturuluyor…",
    loading_search: "Kontrol ediliyor…",
    loading_save: "Kaydediliyor…",

    err_email_invalid: "Geçerli bir e-posta adresi yaz.",
    err_password_required: "Şifreni yaz.",
    err_no_account: "Bu cihazda bu e-postayla bir hesap yok. Önce hesap oluştur.",
    err_wrong_password: "Şifre yanlış. Tekrar dene ya da Şifremi unuttum'a dokun.",
    err_login_failed: "Giriş sırasında bir sorun oldu. Tekrar dene.",
    toast_welcome: "Hoş geldin, {name}",
    err_name_short: "Adını yaz (en az 2 karakter).",
    err_password_short: "Şifre en az 8 karakter olmalı.",
    err_password_mismatch: "İki şifre birbirini tutmuyor.",
    err_email_taken: "Bu e-postayla zaten bir hesap var. Giriş yap.",
    err_email_taken_short: "Bu e-postayla zaten bir hesap var.",
    err_signup_failed: "Şu anda hesabı oluşturamıyorum. Tekrar dene.",
    toast_account_created: "Hesap oluşturuldu. Hoş geldin, {name}",
    social_not_connected: "{provider} ile giriş henüz etkin değil: sağlayıcı uygulamaya bağlı değil. Şimdilik e-posta ve şifre kullan.",
    err_no_account_forgot: "Bu cihazda bu e-postayla bir hesap yok. Adresi kontrol et ya da yeni hesap oluştur.",
    err_generic: "Bir sorun oldu. Tekrar dene.",
    err_start_over: "Baştan başla: e-postanı yaz.",
    err_save_password_failed: "Şifreyi kaydedemiyorum. Tekrar dene.",
    toast_password_changed: "Şifre değişti. Yeni şifreyle giriş yap.",
    toast_logged_out: "Çıkış yapıldı.",

    complaint_intro: "Merhaba, APEX uygulamasında bir sorun var",
    complaint_version: "Sürüm",
    complaint_device: "Cihaz",
    complaint_android: "Android",
    complaint_browser: "Tarayıcı",
    complaint_screen: "Ekran",
    complaint_lang: "Dil",
    complaint_status: "Durum",
    complaint_current_screen: "Geçerli ekran",
    complaint_time: "Saat",
    complaint_desc: "Ne oldu:",
    device_unknown: "bilinmiyor",
    status_online: "çevrimiçi",
    status_offline: "çevrimdışı",

    err_title: "Uygulama hatası",
    err_heading: "Beklenmedik bir şey oldu",
    err_body: "Beklenmedik bir şeyler ters gitti. Geri dön veya yeniden yükle; devam ederse aşağıdaki düğmeyle sorunu bize gönder.",
    err_copy_code: "Kodu kopyala",
    err_copied: "Kopyalandı ✓",
    err_copy_failed: "Kopyalanamadı",
    err_hint: "Otomatik kopyalanamadı. Yukarıdaki kod seçili, kopyalamak için basılı tut.",
    err_report_email: "E-posta ile bildir",
    err_copy_all: "Tüm ayrıntıları kopyala",
    err_reload: "Uygulamayı yeniden yükle",
    err_unknown: "Bilinmeyen hata",
    err_mail_prefix: "Merhaba, uygulama hata ekranı gösterdi.",
    err_test: "Bilinçli test hatası",
    err_test_chip: "Sürüm yazısından test hatası",
    err_code_label: "Hata kodu",
    err_message_label: "Mesaj",

    noscript: "Bu uygulama JavaScript gerektiriyor. Aç ve sayfayı yenile.",

    lang_title: "Dilini seç",
    lang_sub: "Uygulama bundan sonra senin dilinde konuşacak. İstediğin zaman değiştirebilirsin.",
    lang_change: "Dil",
    lang_screen: "Dil",
    toast_lang: "Dil değişti.",
    toast_back_exit: "Çıkmak için iki kez geri bas",
    screen_intro: "Açılış",
    screen_auth: "Giriş",
    screen_forgot: "Şifre sıfırlama",
    screen_home: "Ana sayfa",
    update_title: "Daha iyi bir sürüm hazır",
    update_page_kicker: "Yeni bir güncelleme var",
    update_page_title: "Daha yeni bir sürüm kurulmaya hazır",
    update_notif_line: "Her güncellemeden haberdar olmak için bildirimleri aç",
    update_body: "{v} sürümü çıktı. İndir, elindeki sürümün üzerine kurulur.",
    update_note: "Mevcut sürümün üzerine kurulur. Hesabın ve verilerin olduğu gibi kalır.",
    update_btn: "Güncellemeyi indir",
    update_later: "Atla",
    update_downloading: "İndiriliyor…",
    update_need_perm: "Açılan ekranda APEX için bilinmeyen uygulamalara izin ver, sonra Güncellemeyi indir'e tekrar dokun.",
    update_failed: "İndirme tamamlanmadı. Bağlantını kontrol edip tekrar dene.",
    notice_dismiss: "Kapat",
    verify_title: "E-postanı doğrula",
    verify_body: "Doğrulama bağlantısını {email} adresine gönderdik. Gelen kutundan aç, sonra buraya dönüp «Yaptım» seçeneğine dokun.",
    verify_note: "Doğrulama şu an uygulamayı kullanmak için gerekli değil, ama hesabını korur ve parola kurtarmayı çalıştırır.",
    verify_resend: "Bağlantıyı yeniden gönder",
    verify_check: "Yaptım",
    verify_later: "Daha sonra",
    verify_sent: "Yeni bir bağlantı gönderdik. Gelen kutuna ve spam klasörüne de bak.",
    verify_wait: "Tekrar göndermeden önce {s} saniye bekle.",
    verify_still: "Henüz doğrulanmadı. Önce gelen kutundaki bağlantıyı aç.",
    verify_done: "E-postan doğrulandı.",
    verify_failed: "Şu an kontrol edemiyoruz. Bağlantını kontrol edip tekrar dene.",
    verify_pw_needed: "Hesabı doğrulayabilmemiz için parolanı yaz.",
    verify_banner: "E-postan henüz doğrulanmadı — gönderdiğimiz bağlantıyı aç.",
    verify_chip_ok: "Doğrulandı",
    verify_chip_google: "Google ile doğrulandı",
    verify_chip_no: "Doğrulanmadı",
    profile_title: "Profil",
    profile_name_section: "Ad",
    profile_save_name: "Adı kaydet",
    profile_name_saved: "Ad kaydedildi.",
    profile_pw_section: "Parolayı değiştir",
    profile_current_pw: "Mevcut parola",
    profile_change_pw: "Parolayı değiştir",
    profile_pw_changed: "Parola değiştirildi.",
    profile_pw_wrong: "Mevcut parola doğru değil.",
    profile_pw_google: "Bu hesap Google ile giriyor, değiştirilecek bir parola yok.",
    profile_legal_section: "Koşullar ve gizlilik",
    settings_section: "Ayarlar",
    settings_lang: "Dil",
    settings_skip_intro: "Girişi atla",
    settings_skip_intro_sub: "Uygulama video olmadan başlar",
    terms_title: "Kullanım Koşulları",
    privacy_title: "Gizlilik Politikası",
    legal_updated: "Son güncelleme: {d}",
    legal_agree: "Hesap oluşturarak {terms} ve {privacy} kabul etmiş olursun.",
    legal_continue: "Devam ederek {terms} ve {privacy} kabul etmiş olursun.",
    err_note: "Teknik ayrıntılar günlüğe ve rapora gider, ekranda görünmez.",
    screen_verify: "E-posta doğrulama",
    screen_profile: "Profil",
    screen_terms: "Kullanım Koşulları",
    screen_privacy: "Gizlilik Politikası",
  };
  /* ---------------- Russian ---------------- */
  T.ru = {
    rem_screen_title: "Время еженедельного замера",
    rem_trail: "Твой профиль → Языковые настройки → Время еженедельного замера",
    rem_col_day: "День",
    rem_col_hour: "Час",
    rem_col_min: "Минута",
    rem_label: "Время",
    rem_note: "Напоминание приходит каждую неделю в это время, и его можно поменять здесь в любой момент.",
    rem_save: "Сохранить время",
    rem_saved: "Время сохранено",
    rem_none: "Пока не задано",
    del_password_why: "Сначала введи пароль, чтобы мы убедились, что это твой аккаунт, потом удаление пройдёт.",
    google_signin_error: "Вход через Google не завершён. Повторите попытку или войдите с почтой и паролем.",
    cloud_reset_failed: "Не удалось запросить ссылку. Повторите попытку.",
    cloud_login_invalid: "Неверная почта или пароль. Попробуйте снова или нажмите «Забыли пароль?».",
    cloud_rate: "Слишком много попыток. Подождите немного и попробуйте снова.",
    cloud_network: "Проверьте подключение и повторите попытку.",
    cloud_sending: "Запрашиваем ссылку…",
    forgot_sent: "Если к этой почте привязан аккаунт, вы получите ссылку для сброса пароля.",
    tabs_aria: "Войти или создать аккаунт",
    login_tab: "Войти",
    signup_tab: "Создать аккаунт",
    email_label: "Эл. почта",
    password_label: "Пароль",
    name_label: "Имя",
    google_finish_title: "Завершите профиль",
    google_finish_sub: "Нам нужны ваше имя и пол.",
    google_finish_btn: "Завершить",
    name_placeholder: "Ваше имя",
    pw_hint_min: "(не меньше 8 символов)",
    confirm_password_label: "Повторите пароль",
    new_password_label: "Новый пароль",
    confirm_new_password_label: "Повторите новый пароль",
    show_password: "Показать пароль",
    hide_password: "Скрыть пароль",
    login_submit: "Войти",
    signup_submit: "Создать аккаунт",
    forgot_link: "Забыли пароль?",
    or_continue: "Или продолжите с",
    social_aria: "Продолжить с {provider}",

    forgot_title: "Забыли пароль",
    forgot_sub: "Введите электронную почту аккаунта, чтобы запросить ссылку для сброса пароля.",
    forgot_submit: "Отправить ссылку",
    forgot_back_login: "Назад ко входу",
    forgot_found: "Аккаунт найден: {email} — придумайте новый пароль.",
    forgot_save: "Сохранить пароль",
    back: "Назад",
    forgot_legal: "Откройте ссылку в письме. Если письма нет, проверьте папку «Спам».",

    home_hi: "С возвращением",
    hero_eyebrow: "Ваш аккаунт",
    hero_ok: "Аккаунт готов",
    hero_wait: "Подтвердите аккаунт",
    home_profile_sub: "Имя и пароль",
    home_lang_label: "Язык",
    gender_label: "Пол",
    gender_male: "Мужской",
    gender_female: "Женский",
    gender_hint: "Это задаёт вид приложения и обращение к вам.",
    err_gender_required: "Сначала выберите пол.",
    err_consent_first: "Сначала примите условия.",
    profile_gender_saved: "Пол сохранён.",
    save_btn: "Сохранить",
    home_eyebrow: "Первый этап",
    home_title: "Аккаунт готов",
    home_text: "Войдите с почтой и паролем. Профиль останется на этом устройстве.",
    home_working: "Что уже работает",
    home_coming: "Что дальше",
    home_item_1: "Вход с почтой и паролем",
    home_item_2: "Сеанс сохраняется после закрытия приложения",
    home_item_3: "Сброс пароля по почте",
    home_item_4: "Общий экран ошибки с кодом и копированием",
    home_coming_1: "Вход через Google",
    home_coming_4: "План тренировок и прогресс",
    home_coming_5: "Аккаунт на сервере вместо устройства",
    complaint_btn: "Сообщить о проблеме",
    logout_btn: "Выйти",

    version_chip: "Версия {v}",
    intro_version: "Версия приложения v{v}",

    loading: "Минуту…",
    loading_login: "Входим…",
    loading_signup: "Создаём аккаунт…",
    loading_search: "Проверяем…",
    loading_save: "Сохраняем…",

    err_email_invalid: "Введите правильный адрес почты.",
    err_password_required: "Введите пароль.",
    err_no_account: "На этом устройстве нет аккаунта с такой почтой. Сначала создайте его.",
    err_wrong_password: "Неверный пароль. Попробуйте снова или нажмите «Забыли пароль».",
    err_login_failed: "При входе что-то пошло не так. Попробуйте снова.",
    toast_welcome: "Здравствуйте, {name}",
    err_name_short: "Введите имя (не меньше 2 символов).",
    err_password_short: "Пароль должен быть не короче 8 символов.",
    err_password_mismatch: "Пароли не совпадают.",
    err_email_taken: "Аккаунт с такой почтой уже есть. Войдите в него.",
    err_email_taken_short: "Аккаунт с такой почтой уже есть.",
    err_signup_failed: "Сейчас не получается создать аккаунт. Попробуйте снова.",
    toast_account_created: "Аккаунт создан. Здравствуйте, {name}",
    social_not_connected: "Вход через {provider} пока не работает: провайдер не подключён к приложению. Пока используйте почту и пароль.",
    err_no_account_forgot: "На этом устройстве нет аккаунта с такой почтой. Проверьте адрес или создайте новый аккаунт.",
    err_generic: "Что-то пошло не так. Попробуйте снова.",
    err_start_over: "Начните сначала: введите почту.",
    err_save_password_failed: "Не получается сохранить пароль. Попробуйте снова.",
    toast_password_changed: "Пароль изменён. Войдите с новым.",
    toast_logged_out: "Вы вышли из аккаунта.",

    complaint_intro: "Здравствуйте, у меня проблема с приложением APEX",
    complaint_version: "Версия",
    complaint_device: "Устройство",
    complaint_android: "Android",
    complaint_browser: "Браузер",
    complaint_screen: "Экран",
    complaint_lang: "Язык",
    complaint_status: "Состояние",
    complaint_current_screen: "Текущий экран",
    complaint_time: "Время",
    complaint_desc: "Что произошло:",
    device_unknown: "неизвестно",
    status_online: "в сети",
    status_offline: "не в сети",

    err_title: "Ошибка приложения",
    err_heading: "Произошло что-то неожиданное",
    err_body: "Что-то пошло не так. Вернитесь назад или перезагрузите; если повторяется, отправьте нам проблему кнопкой ниже.",
    err_copy_code: "Скопировать код",
    err_copied: "Скопировано ✓",
    err_copy_failed: "Не удалось скопировать",
    err_hint: "Скопировать автоматически не вышло. Код выше выделен, нажмите на него и удерживайте, чтобы скопировать.",
    err_report_email: "Сообщить по почте",
    err_copy_all: "Скопировать все детали",
    err_reload: "Перезагрузить приложение",
    err_unknown: "Неизвестная ошибка",
    err_mail_prefix: "Здравствуйте, приложение показало экран ошибки.",
    err_test: "Намеренная тестовая ошибка",
    err_test_chip: "Тестовая ошибка из плашки версии",
    err_code_label: "Код ошибки",
    err_message_label: "Сообщение",

    noscript: "Этому приложению нужен JavaScript. Включите его и перезагрузите страницу.",

    lang_title: "Выберите язык",
    lang_sub: "Приложение будет говорить на вашем языке. Язык можно сменить в любой момент.",
    lang_change: "Язык",
    lang_screen: "Язык",
    toast_lang: "Язык изменён.",
    toast_back_exit: "Нажмите «Назад» дважды, чтобы выйти",
    screen_intro: "Заставка",
    screen_auth: "Вход",
    screen_forgot: "Сброс пароля",
    screen_home: "Главная",
    update_title: "Готова версия получше",
    update_page_kicker: "Есть новое обновление",
    update_page_title: "Более новая версия готова к установке",
    update_notif_line: "Включите уведомления, чтобы узнавать об обновлениях",
    update_body: "Вышла версия {v}. Скачайте её, она установится поверх текущей.",
    update_note: "Установка идёт поверх текущей версии. Аккаунт и данные остаются на месте.",
    update_btn: "Скачать обновление",
    update_later: "Пропустить",
    update_downloading: "Загрузка…",
    update_need_perm: "Разрешите APEX устанавливать неизвестные приложения на открывшемся экране и нажмите «Скачать обновление» ещё раз.",
    update_failed: "Загрузка не завершилась. Проверьте соединение и попробуйте снова.",
    notice_dismiss: "Закрыть",
    verify_title: "Подтвердите почту",
    verify_body: "Мы отправили ссылку для подтверждения на {email}. Откройте её в почте, затем вернитесь сюда и нажмите «Я подтвердил».",
    verify_note: "Подтверждение сейчас не обязательно для работы в приложении, но оно защищает аккаунт и включает восстановление пароля.",
    verify_resend: "Отправить ссылку снова",
    verify_check: "Я подтвердил",
    verify_later: "Позже",
    verify_sent: "Мы отправили новую ссылку. Проверьте почту и папку «Спам».",
    verify_wait: "Подождите {s} секунд перед повторной отправкой.",
    verify_still: "Пока не подтверждено. Сначала откройте ссылку из письма.",
    verify_done: "Почта подтверждена.",
    verify_failed: "Сейчас не удаётся проверить. Проверьте соединение и попробуйте снова.",
    verify_pw_needed: "Введите пароль, чтобы мы могли подтвердить аккаунт.",
    verify_banner: "Почта ещё не подтверждена — откройте отправленную нами ссылку.",
    verify_chip_ok: "Подтверждена",
    verify_chip_google: "Подтверждено через Google",
    verify_chip_no: "Не подтверждена",
    profile_title: "Профиль",
    profile_name_section: "Имя",
    profile_save_name: "Сохранить имя",
    profile_name_saved: "Имя сохранено.",
    profile_pw_section: "Смена пароля",
    profile_current_pw: "Текущий пароль",
    profile_change_pw: "Сменить пароль",
    profile_pw_changed: "Пароль изменён.",
    profile_pw_wrong: "Текущий пароль неверный.",
    profile_pw_google: "Этот аккаунт входит через Google, пароля для смены нет.",
    profile_legal_section: "Условия и конфиденциальность",
    settings_section: "Настройки",
    settings_lang: "Язык",
    settings_skip_intro: "Пропустить вступление",
    settings_skip_intro_sub: "Приложение запускается без видео",
    terms_title: "Условия использования",
    privacy_title: "Политика конфиденциальности",
    legal_updated: "Обновлено: {d}",
    legal_agree: "Создавая аккаунт, вы принимаете {terms} и {privacy}.",
    legal_continue: "Продолжая, вы принимаете {terms} и {privacy}.",
    err_note: "Технические подробности попадают в лог и в отчёт, а не на экран.",
    screen_verify: "Подтверждение почты",
    screen_profile: "Профиль",
    screen_terms: "Условия использования",
    screen_privacy: "Политика конфиденциальности",
  };

  /* ---------------- Persian ---------------- */
  T.fa = {
    rem_screen_title: "زمان اندازه‌گیری هفتگی",
    rem_trail: "پروفایل تو ← تنظیمات زبان ← زمان اندازه‌گیری هفتگی",
    rem_col_day: "روز",
    rem_col_hour: "ساعت",
    rem_col_min: "دقیقه",
    rem_label: "زمان",
    rem_note: "یادآور هر هفته در این زمان می‌آید و هر وقت بخواهی از همین‌جا عوضش کن.",
    rem_save: "ذخیره زمان",
    rem_saved: "زمان ذخیره شد",
    rem_none: "هنوز تنظیم نشده",
    del_password_why: "اول رمز عبور را بنویس تا مطمئن شویم حساب خودت است، بعد حذف انجام می‌شود.",
    google_signin_error: "ورود با گوگل کامل نشد. دوباره تلاش کنید یا با ایمیل و گذرواژه وارد شوید.",
    cloud_reset_failed: "درخواست پیوند ممکن نبود. دوباره تلاش کنید.",
    cloud_login_invalid: "ایمیل یا گذرواژه اشتباه است. دوباره تلاش کنید یا «گذرواژه را فراموش کرده‌ام» را بزنید.",
    cloud_rate: "تلاش‌های زیادی انجام شده است. کمی صبر کنید و دوباره تلاش کنید.",
    cloud_network: "اینترنت را بررسی کرده و دوباره تلاش کنید.",
    cloud_sending: "در حال درخواست پیوند…",
    forgot_sent: "اگر حسابی به این ایمیل وصل باشد، پیوند بازنشانی برایتان ارسال می‌شود.",
    tabs_aria: "ورود یا ساخت حساب",
    login_tab: "ورود",
    signup_tab: "ساخت حساب",
    email_label: "ایمیل",
    password_label: "گذرواژه",
    name_label: "نام",
    google_finish_title: "پروفایلت را کامل کن",
    google_finish_sub: "قبل از شروع نام و جنسیتت را لازم داریم.",
    google_finish_btn: "تکمیل حساب",
    name_placeholder: "نام شما",
    pw_hint_min: "(حداقل ۸ نویسه)",
    confirm_password_label: "تکرار گذرواژه",
    new_password_label: "گذرواژهٔ جدید",
    confirm_new_password_label: "تکرار گذرواژهٔ جدید",
    show_password: "نمایش گذرواژه",
    hide_password: "پنهان کردن گذرواژه",
    login_submit: "ورود",
    signup_submit: "ساخت حساب",
    forgot_link: "گذرواژه را فراموش کردید؟",
    or_continue: "یا ادامه با",
    social_aria: "ادامه با {provider}",

    forgot_title: "فراموشی گذرواژه",
    forgot_sub: "ایمیل حساب خود را وارد کنید تا پیوند بازنشانی را درخواست کنید.",
    forgot_submit: "ارسال پیوند بازنشانی",
    forgot_back_login: "بازگشت به ورود",
    forgot_found: "حساب پیدا شد: {email} — یک گذرواژهٔ تازه انتخاب کنید.",
    forgot_save: "ذخیرهٔ گذرواژه",
    back: "بازگشت",
    forgot_legal: "پیوند را در ایمیل باز کنید. اگر آن را ندیدید، هرزنامه را بررسی کنید.",

    home_hi: "خوش آمدید",
    hero_eyebrow: "حساب شما",
    hero_ok: "حساب شما آماده است",
    hero_wait: "حساب خود را فعال کنید",
    home_profile_sub: "نام و رمز عبور",
    home_lang_label: "زبان",
    gender_label: "جنسیت",
    gender_male: "مرد",
    gender_female: "زن",
    gender_hint: "ظاهر برنامه و نحوه خطاب به شما را تعیین می‌کند.",
    err_gender_required: "اول جنسیت را انتخاب کنید.",
    err_consent_first: "اول شروط را بپذیر.",
    profile_gender_saved: "جنسیت ذخیره شد.",
    save_btn: "ذخیره",
    home_eyebrow: "مرحلهٔ اول",
    home_title: "حساب شما آماده است",
    home_text: "با ایمیل و گذرواژه وارد شوید. نمایه روی این دستگاه می‌ماند.",
    home_working: "چیزهایی که کار می‌کند",
    home_coming: "در ادامه",
    home_item_1: "ورود با ایمیل و گذرواژه",
    home_item_2: "بعد از بستن برنامه، نشست باز می‌ماند",
    home_item_3: "بازنشانی گذرواژه با ایمیل",
    home_item_4: "صفحهٔ خطای عمومی با کد و کپی",
    home_coming_1: "ورود با گوگل",
    home_coming_4: "برنامهٔ تمرین و پیشرفت",
    home_coming_5: "حساب روی سرور به‌جای دستگاه",
    complaint_btn: "گزارش مشکل",
    logout_btn: "خروج",

    version_chip: "نسخه {v}",
    intro_version: "نسخهٔ برنامه v{v}",

    loading: "یک لحظه…",
    loading_login: "در حال ورود…",
    loading_signup: "در حال ساخت حساب…",
    loading_search: "در حال بررسی…",
    loading_save: "در حال ذخیره…",

    err_email_invalid: "یک ایمیل درست بنویسید.",
    err_password_required: "گذرواژه را بنویسید.",
    err_no_account: "روی این دستگاه حسابی با این ایمیل نیست. اول یکی بسازید.",
    err_wrong_password: "گذرواژه نادرست است. دوباره تلاش کنید یا گذرواژه را فراموش کردید را بزنید.",
    err_login_failed: "هنگام ورود مشکلی پیش آمد. دوباره تلاش کنید.",
    toast_welcome: "خوش آمدید {name}",
    err_name_short: "نام خود را بنویسید (حداقل ۲ نویسه).",
    err_password_short: "گذرواژه باید حداقل ۸ نویسه باشد.",
    err_password_mismatch: "دو گذرواژه یکسان نیستند.",
    err_email_taken: "با این ایمیل از قبل حسابی هست. به‌جایش وارد شوید.",
    err_email_taken_short: "با این ایمیل از قبل حسابی هست.",
    err_signup_failed: "الان نمی‌توانم حساب بسازم. دوباره تلاش کنید.",
    toast_account_created: "حساب ساخته شد. خوش آمدید {name}",
    social_not_connected: "ورود با {provider} هنوز فعال نیست: این سرویس به برنامه وصل نشده. فعلاً از ایمیل و گذرواژه استفاده کنید.",
    err_no_account_forgot: "روی این دستگاه حسابی با این ایمیل نیست. ایمیل را بررسی کنید یا حساب تازه بسازید.",
    err_generic: "مشکلی پیش آمد. دوباره تلاش کنید.",
    err_start_over: "از اول شروع کنید: ایمیل خود را بنویسید.",
    err_save_password_failed: "نمی‌توانم گذرواژه را ذخیره کنم. دوباره تلاش کنید.",
    toast_password_changed: "گذرواژه عوض شد. با گذرواژهٔ تازه وارد شوید.",
    toast_logged_out: "از حساب خارج شدید.",

    complaint_intro: "سلام، با برنامهٔ APEX مشکل دارم",
    complaint_version: "نسخه",
    complaint_device: "دستگاه",
    complaint_android: "اندروید",
    complaint_browser: "مرورگر",
    complaint_screen: "صفحه‌نمایش",
    complaint_lang: "زبان",
    complaint_status: "وضعیت",
    complaint_current_screen: "صفحهٔ کنونی",
    complaint_time: "زمان",
    complaint_desc: "چه شد:",
    device_unknown: "نامشخص",
    status_online: "متصل",
    status_offline: "قطع",

    err_title: "خطای برنامه",
    err_heading: "اتفاقی غیرمنتظره افتاد",
    err_body: "چیزی غیرمنتظره پیش آمد. برگردید یا صفحه را دوباره بارگذاری کنید؛ اگر ادامه داشت، با دکمهٔ پایین مشکل را برایمان بفرستید.",
    err_copy_code: "کپی کد",
    err_copied: "کپی شد ✓",
    err_copy_failed: "کپی نشد",
    err_hint: "کپی خودکار نشد. کد بالا انتخاب شده است، انگشتتان را روی آن نگه دارید و کپی کنید.",
    err_report_email: "گزارش با ایمیل",
    err_copy_all: "کپی همهٔ جزئیات",
    err_reload: "بارگذاری دوبارهٔ برنامه",
    err_unknown: "خطای نامشخص",
    err_mail_prefix: "سلام، برنامه صفحهٔ خطا نشان داد.",
    err_test: "خطای آزمایشی عمدی",
    err_test_chip: "خطای آزمایشی از نشان نسخه",
    err_code_label: "کد خطا",
    err_message_label: "پیام",

    noscript: "این برنامه به جاوااسکریپت نیاز دارد. آن را روشن کنید و صفحه را دوباره بارگذاری کنید.",

    lang_title: "زبان خود را انتخاب کنید",
    lang_sub: "از این پس برنامه به زبان شما حرف می‌زند. هر وقت خواستید می‌توانید عوضش کنید.",
    lang_change: "زبان",
    lang_screen: "زبان",
    toast_lang: "زبان عوض شد.",
    toast_back_exit: "برای خروج دو بار برگشت را بزنید",
    screen_intro: "آغاز",
    screen_auth: "ورود",
    screen_forgot: "بازنشانی گذرواژه",
    screen_home: "خانه",
    update_title: "یک نسخه بهتر آماده است",
    update_page_kicker: "یک به‌روزرسانی تازه هست",
    update_page_title: "نسخه‌ای تازه‌تر برای نصب آماده است",
    update_notif_line: "برای باخبر شدن از هر به‌روزرسانی، اعلان‌ها را روشن کن",
    update_body: "نسخهٔ {v} آمده است. دانلودش کن؛ روی همین نسخه‌ای که داری نصب می‌شود.",
    update_note: "روی نسخهٔ فعلی نصب می‌شود. حساب و داده‌هایت سر جایشان می‌مانند.",
    update_btn: "دانلود به‌روزرسانی",
    update_later: "رد شدن",
    update_downloading: "در حال دانلود…",
    update_need_perm: "در صفحه‌ای که باز شد به APEX اجازهٔ نصب برنامه‌های ناشناس را بده، بعد دوباره «دانلود به‌روزرسانی» را بزن.",
    update_failed: "دانلود کامل نشد. اتصالت را چک کن و دوباره امتحان کن.",
    notice_dismiss: "بستن",
    verify_title: "ایمیل خود را تأیید کنید",
    verify_body: "پیوند تأیید را به {email} فرستادیم. آن را در ایمیل خود باز کنید، سپس به اینجا برگردید و «انجام دادم» را بزنید.",
    verify_note: "تأیید کردن الان برای استفاده از برنامه لازم نیست، اما از حسابتان محافظت می‌کند و بازیابی رمز را کار می‌اندازد.",
    verify_resend: "ارسال دوبارهٔ پیوند",
    verify_check: "انجام دادم",
    verify_later: "بعداً",
    verify_sent: "پیوند تازه‌ای فرستادیم. ایمیل و پوشهٔ هرزنامه را هم ببینید.",
    verify_wait: "{s} ثانیه صبر کنید و بعد دوباره بفرستید.",
    verify_still: "هنوز تأیید نشده. اول پیوند داخل ایمیل را باز کنید.",
    verify_done: "ایمیل شما تأیید شد.",
    verify_failed: "الان نمی‌توانیم بررسی کنیم. اتصال را بررسی کنید و دوباره امتحان کنید.",
    verify_pw_needed: "رمز خود را بنویسید تا بتوانیم حساب را تأیید کنیم.",
    verify_banner: "ایمیل شما هنوز تأیید نشده — پیوندی که فرستادیم را باز کنید.",
    verify_chip_ok: "تأیید شده",
    verify_chip_google: "با گوگل تأیید شده",
    verify_chip_no: "تأیید نشده",
    profile_title: "نمایه",
    profile_name_section: "نام",
    profile_save_name: "ذخیرهٔ نام",
    profile_name_saved: "نام ذخیره شد.",
    profile_pw_section: "تغییر رمز",
    profile_current_pw: "رمز کنونی",
    profile_change_pw: "رمز را عوض کن",
    profile_pw_changed: "رمز عوض شد.",
    profile_pw_wrong: "رمز کنونی درست نیست.",
    profile_pw_google: "این حساب با گوگل وارد می‌شود، پس رمزی برای تغییر نیست.",
    profile_legal_section: "شرایط و حریم خصوصی",
    settings_section: "تنظیمات",
    settings_lang: "زبان",
    settings_skip_intro: "رد کردن مقدمه",
    settings_skip_intro_sub: "برنامه بدون ویدیو شروع می‌شود",
    terms_title: "شرایط استفاده",
    privacy_title: "سیاست حریم خصوصی",
    legal_updated: "آخرین به‌روزرسانی: {d}",
    legal_agree: "با ساختن حساب، {terms} و {privacy} را می‌پذیرید.",
    legal_continue: "با ادامه، {terms} و {privacy} را می‌پذیری.",
    err_note: "جزئیات فنی در لاگ و گزارش می‌رود، نه روی صفحه.",
    screen_verify: "تأیید ایمیل",
    screen_profile: "نمایه",
    screen_terms: "شرایط استفاده",
    screen_privacy: "سیاست حریم خصوصی",
  };
  /* ---------------- Chinese (Simplified) ---------------- */
  T.zh = {
    rem_screen_title: "每周测量时间",
    rem_trail: "你的资料 → 语言设置 → 每周测量时间",
    rem_col_day: "日",
    rem_col_hour: "时",
    rem_col_min: "分",
    rem_label: "时间",
    rem_note: "提醒每周在这个时间到来，你可以随时在这里修改。",
    rem_save: "保存时间",
    rem_saved: "时间已保存",
    rem_none: "还没设置",
    del_password_why: "先输入你的密码确认这是你的账号，然后删除就会完成。",
    google_signin_error: "未完成 Google 登录。请重试，或使用邮箱和密码登录。",
    cloud_reset_failed: "暂时无法申请链接，请重试。",
    cloud_login_invalid: "邮箱或密码不正确。请重试或选择“忘记密码”。",
    cloud_rate: "尝试次数过多，请稍后重试。",
    cloud_network: "请检查网络后重试。",
    cloud_sending: "正在申请链接…",
    forgot_sent: "如果该邮箱关联了账户，你会收到密码重置链接。",
    tabs_aria: "登录或创建账号",
    login_tab: "登录",
    signup_tab: "创建账号",
    email_label: "邮箱",
    password_label: "密码",
    name_label: "姓名",
    google_finish_title: "完善你的资料",
    google_finish_sub: "开始前需要你的名字和性别。",
    google_finish_btn: "完成账户",
    name_placeholder: "你的名字",
    pw_hint_min: "（至少 8 位）",
    confirm_password_label: "确认密码",
    new_password_label: "新密码",
    confirm_new_password_label: "确认新密码",
    show_password: "显示密码",
    hide_password: "隐藏密码",
    login_submit: "登录",
    signup_submit: "创建账号",
    forgot_link: "忘记密码？",
    or_continue: "或使用以下方式继续",
    social_aria: "使用 {provider} 继续",

    forgot_title: "忘记密码",
    forgot_sub: "输入账户邮箱以申请密码重置链接。",
    forgot_submit: "发送重置链接",
    forgot_back_login: "返回登录",
    forgot_found: "找到账号：{email} — 请设置新密码。",
    forgot_save: "保存密码",
    back: "返回",
    forgot_legal: "打开邮件中的链接。如果没收到，请检查垃圾邮件。",

    home_hi: "欢迎回来",
    hero_eyebrow: "你的账号",
    hero_ok: "账号已就绪",
    hero_wait: "激活你的账号",
    home_profile_sub: "姓名和密码",
    home_lang_label: "语言",
    gender_label: "性别",
    gender_male: "男",
    gender_female: "女",
    gender_hint: "这决定应用的外观和称呼方式。",
    err_gender_required: "请先选择性别。",
    err_consent_first: "请先同意条款。",
    profile_gender_saved: "性别已保存。",
    save_btn: "保存",
    home_eyebrow: "第一阶段",
    home_title: "账号已就绪",
    home_text: "用邮箱和密码登录。个人资料保存在此设备上。",
    home_working: "现在可用的功能",
    home_coming: "接下来",
    home_item_1: "邮箱和密码登录",
    home_item_2: "关闭应用后仍保持登录",
    home_item_3: "通过邮件重置密码",
    home_item_4: "带代码和复制的全局错误页面",
    home_coming_1: "使用 Google 登录",
    home_coming_4: "训练计划和进度",
    home_coming_5: "服务器账号，不再只存在设备上",
    complaint_btn: "报告问题",
    logout_btn: "退出登录",

    version_chip: "版本 {v}",
    intro_version: "应用版本 v{v}",

    loading: "稍等…",
    loading_login: "正在登录…",
    loading_signup: "正在创建账号…",
    loading_search: "正在查找…",
    loading_save: "正在保存…",

    err_email_invalid: "请输入有效的邮箱地址。",
    err_password_required: "请输入密码。",
    err_no_account: "这台设备上没有这个邮箱的账号，请先创建账号。",
    err_wrong_password: "密码不正确。请重试，或点击忘记密码。",
    err_login_failed: "登录时出现问题，请重试。",
    toast_welcome: "欢迎，{name}",
    err_name_short: "请输入你的名字（至少 2 个字符）。",
    err_password_short: "密码至少需要 8 位。",
    err_password_mismatch: "两次输入的密码不一致。",
    err_email_taken: "这个邮箱已经有账号了，请直接登录。",
    err_email_taken_short: "这个邮箱已经有账号了。",
    err_signup_failed: "现在无法创建账号，请重试。",
    toast_account_created: "账号已创建。欢迎，{name}",
    social_not_connected: "{provider} 登录尚未启用：该服务还没有接入应用。请先用邮箱和密码。",
    err_no_account_forgot: "这台设备上没有这个邮箱的账号。请检查地址或创建新账号。",
    err_generic: "出现问题，请重试。",
    err_start_over: "请从头开始：输入你的邮箱。",
    err_save_password_failed: "无法保存密码，请重试。",
    toast_password_changed: "密码已修改，请用新密码登录。",
    toast_logged_out: "已退出登录。",

    complaint_intro: "你好，我在使用 APEX 应用时遇到问题",
    complaint_version: "版本",
    complaint_device: "设备",
    complaint_android: "Android",
    complaint_browser: "浏览器",
    complaint_screen: "屏幕",
    complaint_lang: "语言",
    complaint_status: "状态",
    complaint_current_screen: "当前页面",
    complaint_time: "时间",
    complaint_desc: "发生了什么：",
    device_unknown: "未知",
    status_online: "在线",
    status_offline: "离线",

    err_title: "应用错误",
    err_heading: "发生了意外错误",
    err_body: "应用出了意外问题。可以返回或重新加载；如果反复出现，请用下面的按钮把问题发给我们。",
    err_copy_code: "复制代码",
    err_copied: "已复制 ✓",
    err_copy_failed: "复制失败",
    err_hint: "无法自动复制。上面的代码已选中，长按即可复制。",
    err_report_email: "通过邮件报告",
    err_copy_all: "复制全部信息",
    err_reload: "重新加载应用",
    err_unknown: "未知错误",
    err_mail_prefix: "你好，应用显示了错误页面。",
    err_test: "故意的测试错误",
    err_test_chip: "来自版本号的测试错误",
    err_code_label: "错误代码",
    err_message_label: "信息",

    noscript: "这个应用需要 JavaScript。请开启后重新加载页面。",

    lang_title: "选择你的语言",
    lang_sub: "应用从现在开始使用你的语言，随时可以更改。",
    lang_change: "语言",
    lang_screen: "语言",
    toast_lang: "语言已更改。",
    toast_back_exit: "连按两次返回键退出",
    screen_intro: "开场",
    screen_auth: "登录",
    screen_forgot: "重置密码",
    screen_home: "首页",
    update_title: "更好的版本已经就绪",
    update_page_kicker: "有新更新了",
    update_page_title: "新版本已经可以安装",
    update_notif_line: "打开通知，及时知道每次更新",
    update_body: "版本 {v} 已发布。下载后会直接覆盖安装当前版本。",
    update_note: "会覆盖安装当前版本，账号和数据都会保留。",
    update_btn: "下载更新",
    update_later: "跳过",
    update_downloading: "正在下载…",
    update_need_perm: "在刚打开的页面上允许 APEX 安装未知应用，然后再次点按“下载更新”。",
    update_failed: "下载没有完成。检查网络后再试一次。",
    notice_dismiss: "关闭",
    verify_title: "验证你的邮箱",
    verify_body: "我们已向 {email} 发送验证链接。请在邮箱中打开，然后回到这里点「我已经验证了」。",
    verify_note: "现在验证不是使用应用的前提，但它能保护你的账号，并让找回密码功能生效。",
    verify_resend: "重新发送链接",
    verify_check: "我已经验证了",
    verify_later: "稍后",
    verify_sent: "我们发送了新链接。请查看收件箱和垃圾邮件文件夹。",
    verify_wait: "请等 {s} 秒后再发送。",
    verify_still: "还没有验证。请先打开邮箱里的链接。",
    verify_done: "你的邮箱已验证。",
    verify_failed: "现在无法检查。请检查网络后重试。",
    verify_pw_needed: "请输入密码，以便我们确认账号。",
    verify_banner: "邮箱还没验证——请打开我们发送的链接。",
    verify_chip_ok: "已验证",
    verify_chip_google: "已通过 Google 验证",
    verify_chip_no: "未验证",
    profile_title: "个人资料",
    profile_name_section: "姓名",
    profile_save_name: "保存姓名",
    profile_name_saved: "姓名已保存。",
    profile_pw_section: "修改密码",
    profile_current_pw: "当前密码",
    profile_change_pw: "修改密码",
    profile_pw_changed: "密码已修改。",
    profile_pw_wrong: "当前密码不正确。",
    profile_pw_google: "这个账号用 Google 登录，没有可修改的密码。",
    profile_legal_section: "条款与隐私",
    settings_section: "设置",
    settings_lang: "语言",
    settings_skip_intro: "跳过片头",
    settings_skip_intro_sub: "应用启动时不播放视频",
    terms_title: "使用条款",
    privacy_title: "隐私政策",
    legal_updated: "最后更新：{d}",
    legal_agree: "创建账号即表示你同意{terms}和{privacy}。",
    legal_continue: "继续即表示你同意{terms}和{privacy}。",
    err_note: "技术细节会写入日志和报告，不会显示在屏幕上。",
    screen_verify: "邮箱验证",
    screen_profile: "个人资料",
    screen_terms: "使用条款",
    screen_privacy: "隐私政策",
  };

  /* ---------------- Japanese ---------------- */
  T.ja = {
    rem_screen_title: "毎週の測定時間",
    rem_trail: "プロフィール → 言語設定 → 毎週の測定時間",
    rem_col_day: "日",
    rem_col_hour: "時",
    rem_col_min: "分",
    rem_label: "時間",
    rem_note: "リマインダーは毎週この時間に届きます。ここでいつでも変更できます。",
    rem_save: "時間を保存",
    rem_saved: "時間を保存しました",
    rem_none: "まだ設定していません",
    del_password_why: "本人のアカウントであることを確認するため、先にパスワードを入力してください。その後、削除が完了します。",
    google_signin_error: "Google ログインが完了しませんでした。再試行するか、メールアドレスとパスワードでログインしてください。",
    cloud_reset_failed: "リンクを申請できませんでした。もう一度お試しください。",
    cloud_login_invalid: "メールアドレスかパスワードが正しくありません。再試行するか「パスワードを忘れた」を選択してください。",
    cloud_rate: "試行回数が多すぎます。しばらく待ってからお試しください。",
    cloud_network: "接続を確認して、もう一度お試しください。",
    cloud_sending: "リンクを申請中…",
    forgot_sent: "このメールアドレスにアカウントがある場合、パスワードの再設定リンクが届きます。",
    tabs_aria: "ログインまたはアカウント作成",
    login_tab: "ログイン",
    signup_tab: "アカウント作成",
    email_label: "メールアドレス",
    password_label: "パスワード",
    name_label: "名前",
    google_finish_title: "プロフィールを完成",
    google_finish_sub: "始める前に名前と性別が必要です。",
    google_finish_btn: "アカウントを完成",
    name_placeholder: "あなたの名前",
    pw_hint_min: "（8文字以上）",
    confirm_password_label: "パスワード（確認）",
    new_password_label: "新しいパスワード",
    confirm_new_password_label: "新しいパスワード（確認）",
    show_password: "パスワードを表示",
    hide_password: "パスワードを隠す",
    login_submit: "ログイン",
    signup_submit: "アカウントを作成",
    forgot_link: "パスワードをお忘れですか？",
    or_continue: "または次で続ける",
    social_aria: "{provider} で続ける",

    forgot_title: "パスワードをお忘れですか",
    forgot_sub: "アカウントのメールアドレスを入力して再設定リンクを申請してください。",
    forgot_submit: "再設定リンクを送る",
    forgot_back_login: "ログインに戻る",
    forgot_found: "アカウントが見つかりました：{email} — 新しいパスワードを入力してください。",
    forgot_save: "パスワードを保存",
    back: "戻る",
    forgot_legal: "メールのリンクを開いてください。届かない場合は迷惑メールも確認してください。",

    home_hi: "おかえりなさい",
    hero_eyebrow: "アカウント",
    hero_ok: "アカウントの準備ができました",
    hero_wait: "アカウントを有効にしましょう",
    home_profile_sub: "名前とパスワード",
    home_lang_label: "言語",
    gender_label: "性別",
    gender_male: "男性",
    gender_female: "女性",
    gender_hint: "アプリの見た目と呼びかけ方が変わります。",
    err_gender_required: "先に性別を選んでください。",
    err_consent_first: "先に規約に同意してください。",
    profile_gender_saved: "性別を保存しました。",
    save_btn: "保存",
    home_eyebrow: "第一段階",
    home_title: "アカウントの準備ができました",
    home_text: "メールアドレスとパスワードでログインできます。プロフィールはこの端末に保存されます。",
    home_working: "いま使える機能",
    home_coming: "これから",
    home_item_1: "メールアドレスとパスワードでログイン",
    home_item_2: "アプリを閉じてもログインが続く",
    home_item_3: "メールでパスワードを再設定",
    home_item_4: "コードとコピー付きの共通エラー画面",
    home_coming_1: "Google でログイン",
    home_coming_4: "トレーニング計画と進捗",
    home_coming_5: "端末ではなくサーバーのアカウント",
    complaint_btn: "問題を報告",
    logout_btn: "ログアウト",

    version_chip: "バージョン {v}",
    intro_version: "アプリのバージョン v{v}",

    loading: "少々お待ちください…",
    loading_login: "ログイン中…",
    loading_signup: "アカウントを作成中…",
    loading_search: "確認中…",
    loading_save: "保存中…",

    err_email_invalid: "有効なメールアドレスを入力してください。",
    err_password_required: "パスワードを入力してください。",
    err_no_account: "この端末にこのメールアドレスのアカウントはありません。先に作成してください。",
    err_wrong_password: "パスワードが違います。もう一度お試しいただくか、パスワードをお忘れですか をタップしてください。",
    err_login_failed: "ログイン中に問題が発生しました。もう一度お試しください。",
    toast_welcome: "ようこそ、{name} さん",
    err_name_short: "名前を入力してください（2文字以上）。",
    err_password_short: "パスワードは8文字以上にしてください。",
    err_password_mismatch: "2つのパスワードが一致しません。",
    err_email_taken: "このメールアドレスのアカウントはすでにあります。ログインしてください。",
    err_email_taken_short: "このメールアドレスのアカウントはすでにあります。",
    err_signup_failed: "いまはアカウントを作成できません。もう一度お試しください。",
    toast_account_created: "アカウントを作成しました。ようこそ、{name} さん",
    social_not_connected: "{provider} でのログインはまだ使えません。このサービスはアプリに接続されていません。いまはメールとパスワードをご利用ください。",
    err_no_account_forgot: "この端末にこのメールアドレスのアカウントはありません。アドレスを確認するか、新しいアカウントを作成してください。",
    err_generic: "問題が発生しました。もう一度お試しください。",
    err_start_over: "最初からやり直してください：メールアドレスを入力します。",
    err_save_password_failed: "パスワードを保存できません。もう一度お試しください。",
    toast_password_changed: "パスワードを変更しました。新しいパスワードでログインしてください。",
    toast_logged_out: "ログアウトしました。",

    complaint_intro: "こんにちは。APEX アプリで問題が起きています",
    complaint_version: "バージョン",
    complaint_device: "端末",
    complaint_android: "Android",
    complaint_browser: "ブラウザ",
    complaint_screen: "画面",
    complaint_lang: "言語",
    complaint_status: "状態",
    complaint_current_screen: "現在の画面",
    complaint_time: "時刻",
    complaint_desc: "起きたこと：",
    device_unknown: "不明",
    status_online: "オンライン",
    status_offline: "オフライン",

    err_title: "アプリのエラー",
    err_heading: "予期しない問題が発生しました",
    err_body: "予期しない問題が起きました。戻るか再読み込みしてください。続く場合は下のボタンで問題を送ってください。",
    err_copy_code: "コードをコピー",
    err_copied: "コピーしました ✓",
    err_copy_failed: "コピーできません",
    err_hint: "自動でコピーできませんでした。上のコードは選択されています。長押ししてコピーしてください。",
    err_report_email: "メールで報告",
    err_copy_all: "すべての詳細をコピー",
    err_reload: "アプリを再読み込み",
    err_unknown: "不明なエラー",
    err_mail_prefix: "こんにちは。アプリにエラー画面が出ました。",
    err_test: "意図的なテストエラー",
    err_test_chip: "バージョン表示からのテストエラー",
    err_code_label: "エラーコード",
    err_message_label: "メッセージ",

    noscript: "このアプリには JavaScript が必要です。有効にしてページを再読み込みしてください。",

    lang_title: "言語を選んでください",
    lang_sub: "これからアプリはあなたの言語で表示されます。いつでも変更できます。",
    lang_change: "言語",
    lang_screen: "言語",
    toast_lang: "言語を変更しました。",
    toast_back_exit: "戻るを2回押すと終了します",
    screen_intro: "オープニング",
    screen_auth: "ログイン",
    screen_forgot: "パスワード再設定",
    screen_home: "ホーム",
    update_title: "もっといいバージョンができました",
    update_page_kicker: "新しいアップデートがあります",
    update_page_title: "新しいバージョンをインストールできます",
    update_notif_line: "通知をオンにすると更新をお知らせします",
    update_body: "バージョン {v} が出ました。ダウンロードすると、今のバージョンの上にそのままインストールされます。",
    update_note: "今のバージョンの上にインストールされます。アカウントとデータはそのまま残ります。",
    update_btn: "アップデートをダウンロード",
    update_later: "スキップ",
    update_downloading: "ダウンロード中…",
    update_need_perm: "開いた画面で APEX に「提供元不明のアプリ」のインストールを許可してから、もう一度「アップデートをダウンロード」を押してください。",
    update_failed: "ダウンロードが完了しませんでした。通信状態を確認して、もう一度お試しください。",
    notice_dismiss: "閉じる",
    verify_title: "メールアドレスを確認",
    verify_body: "{email} に確認リンクを送りました。メールで開いたあと、ここに戻って「確認しました」を押してください。",
    verify_note: "今すぐアプリを使うのに確認は必須ではありませんが、アカウントを守り、パスワード再設定が機能するようになります。",
    verify_resend: "リンクを再送する",
    verify_check: "確認しました",
    verify_later: "あとで",
    verify_sent: "新しいリンクを送りました。受信トレイと迷惑メールフォルダも確認してください。",
    verify_wait: "再送するまで {s} 秒お待ちください。",
    verify_still: "まだ確認されていません。先にメールのリンクを開いてください。",
    verify_done: "メールアドレスを確認しました。",
    verify_failed: "今は確認できません。通信状況を確認して、もう一度お試しください。",
    verify_pw_needed: "アカウントを確認するためパスワードを入力してください。",
    verify_banner: "メールがまだ確認されていません。送ったリンクを開いてください。",
    verify_chip_ok: "確認済み",
    verify_chip_google: "Google で確認済み",
    verify_chip_no: "未確認",
    profile_title: "プロフィール",
    profile_name_section: "名前",
    profile_save_name: "名前を保存",
    profile_name_saved: "名前を保存しました。",
    profile_pw_section: "パスワードを変更",
    profile_current_pw: "現在のパスワード",
    profile_change_pw: "パスワードを変更する",
    profile_pw_changed: "パスワードを変更しました。",
    profile_pw_wrong: "現在のパスワードが正しくありません。",
    profile_pw_google: "このアカウントは Google でログインするため、変更できるパスワードはありません。",
    profile_legal_section: "規約とプライバシー",
    settings_section: "設定",
    settings_lang: "言語",
    settings_skip_intro: "イントロをスキップ",
    settings_skip_intro_sub: "アプリは動画なしで起動します",
    terms_title: "利用規約",
    privacy_title: "プライバシーポリシー",
    legal_updated: "最終更新：{d}",
    legal_agree: "アカウントを作成すると、{terms}と{privacy}に同意したことになります。",
    legal_continue: "続行すると{terms}と{privacy}に同意したことになります。",
    err_note: "技術的な詳細はログとレポートに残り、画面には表示されません。",
    screen_verify: "メール確認",
    screen_profile: "プロフィール",
    screen_terms: "利用規約",
    screen_privacy: "プライバシーポリシー",
  };

  /* ---------------- Korean ---------------- */
  T.ko = {
    google_signin_error: "Google 로그인이 완료되지 않았습니다. 다시 시도하거나 이메일과 비밀번호로 로그인하세요.",
    cloud_reset_failed: "링크를 요청할 수 없습니다. 다시 시도하세요.",
    cloud_login_invalid: "이메일 또는 비밀번호가 틀렸습니다. 다시 시도하거나 비밀번호 찾기를 이용하세요.",
    cloud_rate: "시도 횟수가 너무 많습니다. 잠시 후 다시 시도하세요.",
    cloud_network: "인터넷 연결을 확인하고 다시 시도하세요.",
    cloud_sending: "링크 요청 중…",
    forgot_sent: "이 이메일에 연결된 계정이 있으면 비밀번호 재설정 링크가 전송됩니다.",
    tabs_aria: "로그인 또는 계정 만들기",
    login_tab: "로그인",
    signup_tab: "계정 만들기",
    email_label: "이메일",
    password_label: "비밀번호",
    name_label: "이름",
    google_finish_title: "프로필 완성",
    google_finish_sub: "시작하기 전에 이름과 성별이 필요해요.",
    google_finish_btn: "계정 완성",
    name_placeholder: "이름",
    pw_hint_min: "(8자 이상)",
    confirm_password_label: "비밀번호 확인",
    new_password_label: "새 비밀번호",
    confirm_new_password_label: "새 비밀번호 확인",
    show_password: "비밀번호 보기",
    hide_password: "비밀번호 가리기",
    login_submit: "로그인",
    signup_submit: "계정 만들기",
    forgot_link: "비밀번호를 잊으셨나요?",
    or_continue: "또는 다음으로 계속",
    social_aria: "{provider}로 계속",

    forgot_title: "비밀번호 찾기",
    forgot_sub: "계정 이메일을 입력해 비밀번호 재설정 링크를 요청하세요.",
    forgot_submit: "재설정 링크 보내기",
    forgot_back_login: "로그인으로 돌아가기",
    forgot_found: "계정을 찾았습니다: {email} — 새 비밀번호를 정해 주세요.",
    forgot_save: "비밀번호 저장",
    back: "뒤로",
    forgot_legal: "받은편지함에서 링크를 여세요. 보이지 않으면 스팸함을 확인하세요.",

    home_hi: "다시 오셨네요",
    hero_eyebrow: "계정",
    hero_ok: "계정이 준비되었습니다",
    hero_wait: "계정을 활성화하세요",
    home_profile_sub: "이름 및 비밀번호",
    home_lang_label: "언어",
    gender_label: "성별",
    gender_male: "남성",
    gender_female: "여성",
    gender_hint: "앱의 모습과 호칭이 달라집니다.",
    err_gender_required: "먼저 성별을 선택하세요.",
    err_consent_first: "먼저 약관에 동의해 주세요.",
    profile_gender_saved: "성별이 저장되었습니다.",
    save_btn: "저장",
    home_eyebrow: "1단계",
    home_title: "계정이 준비됐습니다",
    home_text: "이메일과 비밀번호로 로그인하세요. 프로필은 이 기기에 남습니다.",
    home_working: "지금 되는 것",
    home_coming: "다음에 올 것",
    home_item_1: "이메일과 비밀번호로 로그인",
    home_item_2: "앱을 닫아도 로그인이 유지됨",
    home_item_3: "이메일로 비밀번호 재설정",
    home_item_4: "코드와 복사 기능이 있는 공통 오류 화면",
    home_coming_1: "Google 로그인",
    home_coming_4: "운동 계획과 기록",
    home_coming_5: "기기 대신 서버 계정",
    complaint_btn: "문제 신고",
    logout_btn: "로그아웃",

    version_chip: "버전 {v}",
    intro_version: "앱 버전 v{v}",

    loading: "잠시만요…",
    loading_login: "로그인 중…",
    loading_signup: "계정 만드는 중…",
    loading_search: "확인 중…",
    loading_save: "저장 중…",

    err_email_invalid: "올바른 이메일 주소를 입력하세요.",
    err_password_required: "비밀번호를 입력하세요.",
    err_no_account: "이 기기에 이 이메일의 계정이 없습니다. 먼저 계정을 만드세요.",
    err_wrong_password: "비밀번호가 틀렸습니다. 다시 시도하거나 비밀번호를 잊으셨나요? 를 누르세요.",
    err_login_failed: "로그인 중 문제가 생겼습니다. 다시 시도하세요.",
    toast_welcome: "{name}님, 환영합니다",
    err_name_short: "이름을 입력하세요 (2자 이상).",
    err_password_short: "비밀번호는 8자 이상이어야 합니다.",
    err_password_mismatch: "두 비밀번호가 일치하지 않습니다.",
    err_email_taken: "이 이메일로 만든 계정이 이미 있습니다. 로그인하세요.",
    err_email_taken_short: "이 이메일로 만든 계정이 이미 있습니다.",
    err_signup_failed: "지금은 계정을 만들 수 없습니다. 다시 시도하세요.",
    toast_account_created: "계정을 만들었습니다. {name}님, 환영합니다",
    social_not_connected: "{provider} 로그인은 아직 사용할 수 없습니다. 이 서비스가 앱에 연결되지 않았습니다. 지금은 이메일과 비밀번호를 사용하세요.",
    err_no_account_forgot: "이 기기에 이 이메일의 계정이 없습니다. 주소를 확인하거나 새 계정을 만드세요.",
    err_generic: "문제가 생겼습니다. 다시 시도하세요.",
    err_start_over: "처음부터 다시 하세요: 이메일을 입력합니다.",
    err_save_password_failed: "비밀번호를 저장할 수 없습니다. 다시 시도하세요.",
    toast_password_changed: "비밀번호를 바꿨습니다. 새 비밀번호로 로그인하세요.",
    toast_logged_out: "로그아웃했습니다.",

    complaint_intro: "안녕하세요, APEX 앱에서 문제가 있습니다",
    complaint_version: "버전",
    complaint_device: "기기",
    complaint_android: "Android",
    complaint_browser: "브라우저",
    complaint_screen: "화면",
    complaint_lang: "언어",
    complaint_status: "상태",
    complaint_current_screen: "현재 화면",
    complaint_time: "시간",
    complaint_desc: "무슨 일이 있었나요:",
    device_unknown: "알 수 없음",
    status_online: "온라인",
    status_offline: "오프라인",

    err_title: "앱 오류",
    err_heading: "예상치 못한 문제가 생겼습니다",
    err_body: "예상치 못한 문제가 생겼습니다. 돌아가거나 새로고침해 보세요. 계속되면 아래 버튼으로 문제를 보내 주세요.",
    err_copy_code: "코드 복사",
    err_copied: "복사됨 ✓",
    err_copy_failed: "복사하지 못했습니다",
    err_hint: "자동으로 복사하지 못했습니다. 위 코드가 선택되어 있으니 길게 눌러 복사하세요.",
    err_report_email: "이메일로 신고",
    err_copy_all: "모든 정보 복사",
    err_reload: "앱 다시 불러오기",
    err_unknown: "알 수 없는 오류",
    err_mail_prefix: "안녕하세요, 앱에 오류 화면이 떴습니다.",
    err_test: "일부러 낸 테스트 오류",
    err_test_chip: "버전 표시에서 낸 테스트 오류",
    err_code_label: "오류 코드",
    err_message_label: "메시지",

    noscript: "이 앱은 JavaScript가 필요합니다. 켜고 페이지를 다시 불러오세요.",

    lang_title: "언어를 선택하세요",
    lang_sub: "이제 앱이 선택한 언어로 표시됩니다. 언제든 바꿀 수 있습니다.",
    lang_change: "언어",
    lang_screen: "언어",
    toast_lang: "언어를 바꿨습니다.",
    toast_back_exit: "뒤로 두 번 눌러 종료",
    screen_intro: "오프닝",
    screen_auth: "로그인",
    screen_forgot: "비밀번호 재설정",
    screen_home: "홈",
    update_title: "더 좋은 버전이 준비됐어요",
    update_page_kicker: "새 업데이트가 있습니다",
    update_page_title: "새 버전을 설치할 수 있습니다",
    update_notif_line: "알림을 켜면 새 업데이트를 알려드려요",
    update_body: "버전 {v}이 나왔습니다. 내려받으면 지금 버전 위에 그대로 설치됩니다.",
    update_note: "지금 버전 위에 설치되며, 계정과 데이터는 그대로 남습니다.",
    update_btn: "업데이트 다운로드",
    update_later: "건너뛰기",
    update_downloading: "내려받는 중…",
    update_need_perm: "열린 화면에서 APEX의 알 수 없는 앱 설치를 허용한 뒤, 업데이트 다운로드를 다시 누르세요.",
    update_failed: "다운로드가 끝나지 않았습니다. 연결을 확인하고 다시 시도하세요.",
    notice_dismiss: "닫기",
    verify_title: "이메일 인증",
    verify_body: "{email}로 인증 링크를 보냈습니다. 메일에서 링크를 연 뒤 여기로 돌아와 «확인했어요»를 눌러 주세요.",
    verify_note: "지금 앱을 쓰는 데 인증이 꼭 필요한 건 아니지만, 계정을 보호하고 비밀번호 재설정이 작동하게 해 줍니다.",
    verify_resend: "링크 다시 보내기",
    verify_check: "확인했어요",
    verify_later: "나중에",
    verify_sent: "새 링크를 보냈습니다. 받은편지함과 스팸함도 확인해 주세요.",
    verify_wait: "{s}초 뒤에 다시 보낼 수 있습니다.",
    verify_still: "아직 인증되지 않았습니다. 먼저 메일의 링크를 열어 주세요.",
    verify_done: "이메일 인증이 완료됐습니다.",
    verify_failed: "지금은 확인할 수 없습니다. 연결을 확인하고 다시 시도해 주세요.",
    verify_pw_needed: "계정을 확인할 수 있도록 비밀번호를 입력해 주세요.",
    verify_banner: "이메일이 아직 인증되지 않았습니다. 보낸 링크를 열어 주세요.",
    verify_chip_ok: "인증됨",
    verify_chip_google: "Google로 확인됨",
    verify_chip_no: "미인증",
    profile_title: "프로필",
    profile_name_section: "이름",
    profile_save_name: "이름 저장",
    profile_name_saved: "이름을 저장했습니다.",
    profile_pw_section: "비밀번호 변경",
    profile_current_pw: "현재 비밀번호",
    profile_change_pw: "비밀번호 변경하기",
    profile_pw_changed: "비밀번호를 변경했습니다.",
    profile_pw_wrong: "현재 비밀번호가 올바르지 않습니다.",
    profile_pw_google: "이 계정은 Google로 로그인하므로 바꿀 비밀번호가 없습니다.",
    profile_legal_section: "약관과 개인정보",
    settings_section: "설정",
    settings_lang: "언어",
    settings_skip_intro: "인트로 건너뛰기",
    settings_skip_intro_sub: "앱이 영상 없이 시작됩니다",
    terms_title: "이용약관",
    privacy_title: "개인정보 처리방침",
    legal_updated: "최종 업데이트: {d}",
    legal_agree: "계정을 만들면 {terms}와 {privacy}에 동의하게 됩니다.",
    legal_continue: "계속하면 {terms} 및 {privacy}에 동의하게 됩니다.",
    err_note: "기술 정보는 로그와 리포트로 가고 화면에는 표시되지 않습니다.",
    screen_verify: "이메일 인증",
    screen_profile: "프로필",
    screen_terms: "이용약관",
    screen_privacy: "개인정보 처리방침",
  };

  /* ---------------- registry ---------------- */
  /* ============================================================
     0.3.22 additions: delete account, its notes, the update notification
     ------------------------------------------------------------
     The Arabic wording is the approved wording. The other twelve
     languages were written by the agent and are waiting for his review.
     Keys ending _f are the feminine form; the translator picks them.
     ============================================================ */
  var ADD = {
    ar: {
      del_btn: "حذف الحساب", del_btn_f: "احذفي الحساب",
      del_confirm_title: "هتحذف حسابك؟", del_confirm_title_f: "هتحذفي حسابك؟",
      del_confirm_sub: "هيتم حذف حسابك وبياناتك كلها.",
      del_yes: "نعم", del_no: "لا",
      del_reason_title: "ليه هتحذف حسابك؟", del_reason_sub: "اختار سبب، وساعدنا نحسن التطبيق.",
      del_r1: "مش محتاجه دلوقتي", del_r2: "التطبيق مش زي ما توقعت", del_r3: "بستخدم تطبيق تاني",
      del_r4: "التمارين مش مناسبة ليا", del_r5: "التطبيق بطيء أو فيه مشاكل",
      del_r6: "مش عايز بياناتي محفوظة", del_r6_f: "مش عايزة بياناتي محفوظة", del_r7: "سبب تاني",
      del_note1: "هيتشال من الموبايل، ولو بالإيميل هيتشال من الخدمة، وتقدر ترجع بنفس الإيميل.",
      del_note1_f: "هيتشال من الموبايل، ولو بالإيميل هيتشال من الخدمة، وتقدري ترجعي بنفس الإيميل.",
      del_note2: "مفيش حاجة عن تمرينك متخزنة؛ اللي عندنا اسمك وإيميلك ولغتك بس.",
      del_note3: "مفيش أي ربط بين حسابك وأي تطبيق تاني، والحذف مش بيأثر على أي حساب تاني.",
      del_note4: "مفيش بيانات عن جسمك أو إصاباتك متخزنة، والحذف مش بيغيّر حاجة في التطبيق.",
      del_note5: "الحذف مش بيصلّح المشكلة؛ زر الإبلاغ هو اللي بيوصلنا وصفها.",
      del_google_line: "لو داخل بحساب جوجل، الحساب هيتشال من الخدمة كمان، وجوجل هيسألك تأكيد قبل الحذف.",
      del_submit: "احذف الحساب", del_submit_f: "احذفي الحساب",
      del_done_title: "تم حذف حسابك", del_done_sub: "نتمنى رجوعك مرة تانية.", del_done_ok: "تمام",
      del_free_label: "اكتب السبب…", del_failed: "الحذف مكملش. جرّب تاني.",
      del_pick_reason: "اختار سبب الأول.", del_write_reason: "اكتب السبب الأول.",
      notif_title: "التحديث جاهز",
      notif_body: "نزّل التحديث الجديد وافتح التطبيق تشوف اللي اتغير.",
      notif_action: "افتح التطبيق"
    },
    en: {
      del_btn: "Delete account",
      del_confirm_title: "Delete your account?", del_confirm_sub: "Your account and all your data will be deleted.",
      del_yes: "Yes", del_no: "No",
      del_reason_title: "Why are you deleting your account?", del_reason_sub: "Pick a reason, and help us improve the app.",
      del_r1: "I don't need it right now", del_r2: "The app wasn't what I expected", del_r3: "I use another app",
      del_r4: "The workouts don't suit me", del_r5: "The app is slow or has problems",
      del_r6: "I don't want my data stored", del_r7: "Another reason",
      del_note1: "It is removed from the phone, and with an email account it is removed from the service too; you can come back with the same email.",
      del_note2: "Nothing about your training is stored; we only have your name, email and language.",
      del_note3: "Your account is not linked to any other app, and deleting it affects no other account.",
      del_note4: "No data about your body or injuries is stored, and deleting changes nothing in the app.",
      del_note5: "Deleting does not fix the problem; the report button is what brings us a description.",
      del_google_line: "With a Google sign-in the account is deleted from the service too; Google asks you to confirm first.",
      del_submit: "Delete account",
      del_done_title: "Your account has been deleted", del_done_sub: "We hope to see you again.", del_done_ok: "Done",
      del_free_label: "Write the reason…", del_failed: "The deletion did not go through. Try again.",
      del_pick_reason: "Pick a reason first.", del_write_reason: "Write the reason first.",
      notif_title: "Update ready",
      notif_body: "Download the new version and open the app to see what changed.",
      notif_action: "Open the app"
    },
    de: {
      del_btn: "Konto löschen",
      del_confirm_title: "Konto wirklich löschen?", del_confirm_sub: "Dein Konto und alle deine Daten werden gelöscht.",
      del_yes: "Ja", del_no: "Nein",
      del_reason_title: "Warum löschst du dein Konto?", del_reason_sub: "Wähle einen Grund und hilf uns, die App zu verbessern.",
      del_r1: "Ich brauche es gerade nicht", del_r2: "Die App war anders als erwartet", del_r3: "Ich nutze eine andere App",
      del_r4: "Die Übungen passen nicht zu mir", del_r5: "Die App ist langsam oder hat Fehler",
      del_r6: "Ich möchte meine Daten nicht gespeichert haben", del_r7: "Ein anderer Grund",
      del_note1: "Es wird vom Handy entfernt, und mit E-Mail auch aus dem Dienst; du kannst mit derselben E-Mail zurückkommen.",
      del_note2: "Nichts über dein Training wird gespeichert; wir haben nur deinen Namen, deine E-Mail und deine Sprache.",
      del_note3: "Dein Konto ist mit keiner anderen App verbunden, und das Löschen betrifft kein anderes Konto.",
      del_note4: "Es sind keine Daten über deinen Körper oder Verletzungen gespeichert, und das Löschen ändert nichts in der App.",
      del_note5: "Löschen behebt das Problem nicht; der Melde-Button bringt uns die Beschreibung.",
      del_google_line: "Bei einer Google-Anmeldung wird das Konto auch aus dem Dienst gelöscht; Google fragt vorher nach.",
      del_submit: "Konto löschen",
      del_done_title: "Dein Konto wurde gelöscht", del_done_sub: "Wir hoffen, dich wiederzusehen.", del_done_ok: "Fertig",
      del_free_label: "Grund schreiben…", del_failed: "Das Löschen hat nicht geklappt. Versuch es erneut.",
      del_pick_reason: "Wähle zuerst einen Grund.", del_write_reason: "Schreib zuerst den Grund.",
      notif_title: "Update bereit",
      notif_body: "Lade die neue Version und öffne die App, um die Änderungen zu sehen.",
      notif_action: "App öffnen"
    },
    fr: {
      del_btn: "Supprimer le compte",
      del_confirm_title: "Supprimer ton compte ?", del_confirm_sub: "Ton compte et toutes tes données seront supprimés.",
      del_yes: "Oui", del_no: "Non",
      del_reason_title: "Pourquoi supprimes-tu ton compte ?", del_reason_sub: "Choisis une raison, et aide-nous à améliorer l'app.",
      del_r1: "Je n'en ai pas besoin maintenant", del_r2: "L'app n'était pas comme prévu", del_r3: "J'utilise une autre app",
      del_r4: "Les exercices ne me conviennent pas", del_r5: "L'app est lente ou a des problèmes",
      del_r6: "Je ne veux pas que mes données soient gardées", del_r7: "Une autre raison",
      del_note1: "Il est retiré du téléphone, et avec un compte e-mail il est retiré du service ; tu peux revenir avec le même e-mail.",
      del_note2: "Rien sur ton entraînement n'est gardé ; nous avons seulement ton nom, ton e-mail et ta langue.",
      del_note3: "Ton compte n'est lié à aucune autre app, et la suppression n'affecte aucun autre compte.",
      del_note4: "Aucune donnée sur ton corps ou tes blessures n'est gardée, et la suppression ne change rien dans l'app.",
      del_note5: "Supprimer ne règle pas le problème ; le bouton de signalement nous apporte la description.",
      del_google_line: "Avec une connexion Google, le compte est aussi supprimé du service ; Google demande une confirmation avant.",
      del_submit: "Supprimer le compte",
      del_done_title: "Ton compte a été supprimé", del_done_sub: "Nous espérons te revoir.", del_done_ok: "D'accord",
      del_free_label: "Écris la raison…", del_failed: "La suppression n'a pas abouti. Réessaie.",
      del_pick_reason: "Choisis d'abord une raison.", del_write_reason: "Écris d'abord la raison.",
      notif_title: "Mise à jour prête",
      notif_body: "Télécharge la nouvelle version et ouvre l'app pour voir ce qui a changé.",
      notif_action: "Ouvrir l'app"
    },
    it: {
      del_btn: "Elimina account",
      del_confirm_title: "Elimini il tuo account?", del_confirm_sub: "Il tuo account e tutti i tuoi dati saranno eliminati.",
      del_yes: "Sì", del_no: "No",
      del_reason_title: "Perché elimini il tuo account?", del_reason_sub: "Scegli un motivo e aiutaci a migliorare l'app.",
      del_r1: "Non mi serve adesso", del_r2: "L'app non era come pensavo", del_r3: "Uso un'altra app",
      del_r4: "Gli esercizi non fanno per me", del_r5: "L'app è lenta o ha problemi",
      del_r6: "Non voglio che i miei dati restino salvati", del_r7: "Un altro motivo",
      del_note1: "Viene rimosso dal telefono e, con un account email, anche dal servizio; puoi tornare con la stessa email.",
      del_note2: "Non è salvato nulla dei tuoi allenamenti; abbiamo solo nome, email e lingua.",
      del_note3: "Il tuo account non è collegato a nessun'altra app e l'eliminazione non tocca altri account.",
      del_note4: "Non sono salvati dati sul tuo corpo o su infortuni, e l'eliminazione non cambia nulla nell'app.",
      del_note5: "Eliminare non risolve il problema; il pulsante di segnalazione è quello che ci porta la descrizione.",
      del_google_line: "Con l'accesso Google l'account viene eliminato anche dal servizio; Google chiede prima conferma.",
      del_submit: "Elimina account",
      del_done_title: "Il tuo account è stato eliminato", del_done_sub: "Speriamo di rivederti.", del_done_ok: "Fatto",
      del_free_label: "Scrivi il motivo…", del_failed: "L'eliminazione non è andata a buon fine. Riprova.",
      del_pick_reason: "Scegli prima un motivo.", del_write_reason: "Scrivi prima il motivo.",
      notif_title: "Aggiornamento pronto",
      notif_body: "Scarica la nuova versione e apri l'app per vedere cosa è cambiato.",
      notif_action: "Apri l'app"
    },
    es: {
      del_btn: "Eliminar cuenta",
      del_confirm_title: "¿Eliminar tu cuenta?", del_confirm_sub: "Tu cuenta y todos tus datos se eliminarán.",
      del_yes: "Sí", del_no: "No",
      del_reason_title: "¿Por qué eliminas tu cuenta?", del_reason_sub: "Elige un motivo y ayúdanos a mejorar la app.",
      del_r1: "No la necesito ahora", del_r2: "La app no era lo que esperaba", del_r3: "Uso otra app",
      del_r4: "Los ejercicios no me van", del_r5: "La app va lenta o tiene problemas",
      del_r6: "No quiero que mis datos se queden guardados", del_r7: "Otro motivo",
      del_note1: "Se quita del móvil y, con cuenta de correo, también del servicio; puedes volver con el mismo correo.",
      del_note2: "No se guarda nada de tu entrenamiento; solo tenemos tu nombre, tu correo y tu idioma.",
      del_note3: "Tu cuenta no está vinculada a ninguna otra app y eliminarla no afecta a ninguna otra cuenta.",
      del_note4: "No se guardan datos de tu cuerpo ni de lesiones, y eliminar no cambia nada en la app.",
      del_note5: "Eliminar no arregla el problema; el botón de reportar es lo que nos trae la descripción.",
      del_google_line: "Con el acceso de Google la cuenta también se elimina del servicio; Google pide confirmación antes.",
      del_submit: "Eliminar cuenta",
      del_done_title: "Tu cuenta se ha eliminado", del_done_sub: "Esperamos verte otra vez.", del_done_ok: "Listo",
      del_free_label: "Escribe el motivo…", del_failed: "La eliminación no se completó. Inténtalo de nuevo.",
      del_pick_reason: "Elige un motivo primero.", del_write_reason: "Escribe el motivo primero.",
      notif_title: "Actualización lista",
      notif_body: "Descarga la nueva versión y abre la app para ver qué cambió.",
      notif_action: "Abrir la app"
    },
    nl: {
      del_btn: "Account verwijderen",
      del_confirm_title: "Je account verwijderen?", del_confirm_sub: "Je account en al je gegevens worden verwijderd.",
      del_yes: "Ja", del_no: "Nee",
      del_reason_title: "Waarom verwijder je je account?", del_reason_sub: "Kies een reden en help ons de app te verbeteren.",
      del_r1: "Ik heb het nu niet nodig", del_r2: "De app was anders dan verwacht", del_r3: "Ik gebruik een andere app",
      del_r4: "De oefeningen passen niet bij mij", del_r5: "De app is traag of heeft problemen",
      del_r6: "Ik wil niet dat mijn gegevens bewaard blijven", del_r7: "Een andere reden",
      del_note1: "Het wordt van de telefoon gehaald en bij een e-mailaccount ook uit de dienst; je kunt met hetzelfde e-mailadres terugkomen.",
      del_note2: "Er wordt niets over je training bewaard; we hebben alleen je naam, e-mail en taal.",
      del_note3: "Je account is aan geen enkele andere app gekoppeld en verwijderen raakt geen ander account.",
      del_note4: "Er worden geen gegevens over je lichaam of blessures bewaard, en verwijderen verandert niets in de app.",
      del_note5: "Verwijderen lost het probleem niet op; de meldknop is wat ons de beschrijving brengt.",
      del_google_line: "Bij inloggen met Google wordt het account ook uit de dienst verwijderd; Google vraagt eerst om bevestiging.",
      del_submit: "Account verwijderen",
      del_done_title: "Je account is verwijderd", del_done_sub: "We hopen je terug te zien.", del_done_ok: "Klaar",
      del_free_label: "Schrijf de reden…", del_failed: "Verwijderen is niet gelukt. Probeer het opnieuw.",
      del_pick_reason: "Kies eerst een reden.", del_write_reason: "Schrijf eerst de reden.",
      notif_title: "Update klaar",
      notif_body: "Download de nieuwe versie en open de app om te zien wat er veranderd is.",
      notif_action: "App openen"
    },
    tr: {
      del_btn: "Hesabı sil",
      del_confirm_title: "Hesabını silmek istiyor musun?", del_confirm_sub: "Hesabın ve tüm verilerin silinecek.",
      del_yes: "Evet", del_no: "Hayır",
      del_reason_title: "Hesabını neden siliyorsun?", del_reason_sub: "Bir sebep seç ve uygulamayı geliştirmemize yardım et.",
      del_r1: "Şu an ihtiyacım yok", del_r2: "Uygulama beklediğim gibi değildi", del_r3: "Başka bir uygulama kullanıyorum",
      del_r4: "Egzersizler bana uygun değil", del_r5: "Uygulama yavaş ya da sorunlu",
      del_r6: "Verilerimin saklanmasını istemiyorum", del_r7: "Başka bir sebep",
      del_note1: "Telefondan kaldırılır, e-posta hesabıysa hizmetten de kaldırılır; aynı e-postayla geri dönebilirsin.",
      del_note2: "Antrenmanınla ilgili hiçbir şey saklanmıyor; sadece adın, e-postan ve dilin var.",
      del_note3: "Hesabın başka bir uygulamaya bağlı değil ve silmek başka bir hesabı etkilemiyor.",
      del_note4: "Vücudun ya da sakatlıkların hakkında veri saklanmıyor ve silmek uygulamada bir şeyi değiştirmiyor.",
      del_note5: "Silmek sorunu çözmez; bize açıklamayı bildir düğmesi ulaştırıyor.",
      del_google_line: "Google ile girişte hesap hizmetten de silinir; Google önce onay ister.",
      del_submit: "Hesabı sil",
      del_done_title: "Hesabın silindi", del_done_sub: "Tekrar görüşmek üzere.", del_done_ok: "Tamam",
      del_free_label: "Sebebi yaz…", del_failed: "Silme tamamlanmadı. Tekrar dene.",
      del_pick_reason: "Önce bir sebep seç.", del_write_reason: "Önce sebebi yaz.",
      notif_title: "Güncelleme hazır",
      notif_body: "Yeni sürümü indir ve ne değiştiğini görmek için uygulamayı aç.",
      notif_action: "Uygulamayı aç"
    },
    zh: {
      del_btn: "删除账号",
      del_confirm_title: "要删除账号吗？", del_confirm_sub: "你的账号和所有数据都会被删除。",
      del_yes: "是", del_no: "否",
      del_reason_title: "为什么要删除账号？", del_reason_sub: "选一个原因，帮助我们改进应用。",
      del_r1: "我现在不需要了", del_r2: "应用和我想的不一样", del_r3: "我在用别的应用",
      del_r4: "训练不适合我", del_r5: "应用很慢或者有问题",
      del_r6: "我不想保留我的数据", del_r7: "其他原因",
      del_note1: "它会从手机上删除，如果是邮箱账号也会从服务中删除；你可以用同一个邮箱回来。",
      del_note2: "你的训练内容不会被保存；我们只有你的名字、邮箱和语言。",
      del_note3: "你的账号没有和任何其他应用关联，删除不会影响其他账号。",
      del_note4: "没有保存关于你身体或伤病的任何数据，删除不会改变应用里的任何东西。",
      del_note5: "删除并不能解决问题；举报按钮才能把描述传达给我们。",
      del_google_line: "用 Google 登录时，账号也会从服务中删除；Google 会先请你确认。",
      del_submit: "删除账号",
      del_done_title: "你的账号已删除", del_done_sub: "希望还能再见到你。", del_done_ok: "好的",
      del_free_label: "写下原因…", del_failed: "删除没有完成，请再试一次。",
      del_pick_reason: "请先选一个原因。", del_write_reason: "请先写下原因。",
      notif_title: "更新已就绪",
      notif_body: "下载新版本并打开应用，看看有什么变化。",
      notif_action: "打开应用"
    },
    ja: {
      del_btn: "アカウントを削除",
      del_confirm_title: "アカウントを削除しますか？", del_confirm_sub: "アカウントとすべてのデータが削除されます。",
      del_yes: "はい", del_no: "いいえ",
      del_reason_title: "アカウントを削除する理由は？", del_reason_sub: "理由を選んで、アプリの改善に協力してください。",
      del_r1: "今は必要ない", del_r2: "思っていたアプリと違った", del_r3: "別のアプリを使っている",
      del_r4: "トレーニングが合わない", del_r5: "アプリが遅い、または不具合がある",
      del_r6: "データを保存してほしくない", del_r7: "その他の理由",
      del_note1: "端末から削除され、メールのアカウントはサービスからも削除されます。同じメールで戻れます。",
      del_note2: "トレーニングの内容は保存していません。名前、メール、言語だけです。",
      del_note3: "アカウントは他のアプリとつながっておらず、削除しても他のアカウントに影響しません。",
      del_note4: "体やけがのデータは保存しておらず、削除してもアプリの中は変わりません。",
      del_note5: "削除しても問題は解決しません。報告ボタンが説明を届けてくれます。",
      del_google_line: "Google でログインしている場合、アカウントはサービスからも削除されます。その前に Google が確認を求めます。",
      del_submit: "アカウントを削除",
      del_done_title: "アカウントを削除しました", del_done_sub: "またお会いできるのを楽しみにしています。", del_done_ok: "了解",
      del_free_label: "理由を書く…", del_failed: "削除できませんでした。もう一度お試しください。",
      del_pick_reason: "先に理由を選んでください。", del_write_reason: "先に理由を書いてください。",
      notif_title: "アップデートの準備ができました",
      notif_body: "新しいバージョンをダウンロードしてアプリを開くと、変更点が見られます。",
      notif_action: "アプリを開く"
    },
    ko: {
      del_btn: "계정 삭제",
      del_confirm_title: "계정을 삭제할까요?", del_confirm_sub: "계정과 모든 데이터가 삭제됩니다.",
      del_yes: "예", del_no: "아니요",
      del_reason_title: "계정을 삭제하는 이유는 무엇인가요?", del_reason_sub: "이유를 골라 주시면 앱을 개선하는 데 도움이 됩니다.",
      del_r1: "지금은 필요 없어요", del_r2: "기대했던 앱이 아니에요", del_r3: "다른 앱을 사용해요",
      del_r4: "운동이 저와 맞지 않아요", del_r5: "앱이 느리거나 문제가 있어요",
      del_r6: "제 데이터가 저장되지 않았으면 해요", del_r7: "다른 이유",
      del_note1: "휴대폰에서 지워지고, 이메일 계정이면 서비스에서도 지워집니다. 같은 이메일로 다시 올 수 있어요.",
      del_note2: "운동에 대한 내용은 저장하지 않습니다. 이름, 이메일, 언어만 있어요.",
      del_note3: "계정은 다른 앱과 연결되어 있지 않고, 삭제해도 다른 계정에는 영향이 없어요.",
      del_note4: "몸이나 부상에 대한 데이터는 저장하지 않으며, 삭제해도 앱 안에서 달라지는 것은 없어요.",
      del_note5: "삭제해도 문제가 해결되지는 않아요. 신고 버튼이 설명을 전달해 줍니다.",
      del_google_line: "Google로 로그인한 경우 계정이 서비스에서도 삭제됩니다. Google이 먼저 확인을 요청합니다.",
      del_submit: "계정 삭제",
      del_done_title: "계정이 삭제되었습니다", del_done_sub: "다시 만나길 바랍니다.", del_done_ok: "확인",
      del_free_label: "이유를 적어 주세요…", del_failed: "삭제가 되지 않았습니다. 다시 시도해 주세요.",
      del_pick_reason: "먼저 이유를 골라 주세요.", del_write_reason: "먼저 이유를 적어 주세요.",
      notif_title: "업데이트 준비 완료",
      notif_body: "새 버전을 내려받고 앱을 열면 무엇이 바뀌었는지 볼 수 있어요.",
      notif_action: "앱 열기"
    },
    fa: {
      del_btn: "حذف حساب",
      del_confirm_title: "حسابت حذف شود؟", del_confirm_sub: "حساب و همه داده‌هایت حذف می‌شود.",
      del_yes: "بله", del_no: "نه",
      del_reason_title: "چرا حسابت را حذف می‌کنی؟", del_reason_sub: "یک دلیل انتخاب کن و به بهتر شدن برنامه کمک کن.",
      del_r1: "الان لازمش ندارم", del_r2: "برنامه آن‌طور که فکر می‌کردم نبود", del_r3: "از برنامه دیگری استفاده می‌کنم",
      del_r4: "تمرین‌ها به من نمی‌خورد", del_r5: "برنامه کند است یا مشکل دارد",
      del_r6: "نمی‌خواهم داده‌هایم ذخیره بماند", del_r7: "دلیل دیگر",
      del_note1: "از گوشی پاک می‌شود و اگر با ایمیل باشی از سرویس هم پاک می‌شود؛ با همان ایمیل می‌توانی برگردی.",
      del_note2: "چیزی از تمرینت ذخیره نمی‌شود؛ فقط نام، ایمیل و زبانت را داریم.",
      del_note3: "حسابت به هیچ برنامه دیگری وصل نیست و حذف روی حساب دیگری اثر ندارد.",
      del_note4: "داده‌ای از بدن یا آسیب‌هایت ذخیره نشده و حذف چیزی را در برنامه تغییر نمی‌دهد.",
      del_note5: "حذف مشکل را حل نمی‌کند؛ دکمه گزارش است که توضیح را به ما می‌رساند.",
      del_google_line: "با ورود گوگل، حساب از سرویس هم حذف می‌شود؛ گوگل اول تأیید می‌خواهد.",
      del_submit: "حذف حساب",
      del_done_title: "حسابت حذف شد", del_done_sub: "امیدواریم دوباره ببینیمت.", del_done_ok: "باشه",
      del_free_label: "دلیل را بنویس…", del_failed: "حذف انجام نشد. دوباره تلاش کن.",
      del_pick_reason: "اول یک دلیل انتخاب کن.", del_write_reason: "اول دلیل را بنویس.",
      notif_title: "به‌روزرسانی آماده است",
      notif_body: "نسخه جدید را دانلود کن و برنامه را باز کن تا تغییرات را ببینی.",
      notif_action: "باز کردن برنامه"
    },
    ru: {
      del_btn: "Удалить аккаунт",
      del_confirm_title: "Удалить аккаунт?", del_confirm_sub: "Аккаунт и все данные будут удалены.",
      del_yes: "Да", del_no: "Нет",
      del_reason_title: "Почему ты удаляешь аккаунт?", del_reason_sub: "Выбери причину и помоги нам улучшить приложение.",
      del_r1: "Мне это сейчас не нужно", del_r2: "Приложение не такое, как я ожидал", del_r3: "Я пользуюсь другим приложением",
      del_r4: "Тренировки мне не подходят", del_r5: "Приложение тормозит или работает с ошибками",
      del_r6: "Я не хочу, чтобы мои данные хранились", del_r7: "Другая причина",
      del_note1: "Он удаляется с телефона, а с аккаунтом на email — и из сервиса; ты можешь вернуться с тем же email.",
      del_note2: "Ничего о твоих тренировках не хранится; у нас только имя, email и язык.",
      del_note3: "Аккаунт не связан с другими приложениями, и удаление не влияет на другие аккаунты.",
      del_note4: "Данные о теле и травмах не хранятся, и удаление ничего не меняет в приложении.",
      del_note5: "Удаление не решает проблему; описание до нас доносит кнопка «сообщить».",
      del_google_line: "При входе через Google аккаунт удаляется и из сервиса; Google сначала попросит подтверждение.",
      del_submit: "Удалить аккаунт",
      del_done_title: "Аккаунт удалён", del_done_sub: "Надеемся увидеть тебя снова.", del_done_ok: "Хорошо",
      del_free_label: "Напиши причину…", del_failed: "Удаление не удалось. Попробуй ещё раз.",
      del_pick_reason: "Сначала выбери причину.", del_write_reason: "Сначала напиши причину.",
      notif_title: "Обновление готово",
      notif_body: "Скачай новую версию и открой приложение, чтобы увидеть, что изменилось.",
      notif_action: "Открыть приложение"
    }
  };
  /* ============================================================
     0.3.49: the weekly measurement reminder in the drawer
     ------------------------------------------------------------
     The Arabic wording is the approved wording. The other languages
     were written by the agent and are waiting for his review.
     ============================================================ */
  var REM = {
    ar: {
      rem_title: "قياس الأسبوع",
      rem_body: "الوزن و InBody والمقاسات — أنجز المهمة.",
      rem_body_f: "الوزن و InBody والمقاسات — أنجزي المهمة.",
      rem_open: "افتح المهمة", rem_open_f: "افتحي المهمة",
      rem_clear: "مسح"
    },
    en: {
      rem_title: "Weekly measurement",
      rem_body: "Weight, InBody and measurements — finish the task.",
      rem_open: "Open task", rem_clear: "Clear"
    },
    de: {
      rem_title: "Wöchentliche Messung",
      rem_body: "Gewicht, InBody und Maße — erledige die Aufgabe.",
      rem_open: "Aufgabe öffnen", rem_clear: "Löschen"
    },
    fr: {
      rem_title: "Mesure hebdomadaire",
      rem_body: "Poids, InBody et mensurations — termine la tâche.",
      rem_open: "Ouvrir la tâche", rem_clear: "Effacer"
    },
    it: {
      rem_title: "Misurazione settimanale",
      rem_body: "Peso, InBody e misure — completa l'attività.",
      rem_open: "Apri attività", rem_clear: "Cancella"
    },
    es: {
      rem_title: "Medición semanal",
      rem_body: "Peso, InBody y medidas — completa la tarea.",
      rem_open: "Abrir tarea", rem_clear: "Borrar"
    },
    nl: {
      rem_title: "Wekelijkse meting",
      rem_body: "Gewicht, InBody en maten — rond de taak af.",
      rem_open: "Taak openen", rem_clear: "Wissen"
    },
    tr: {
      rem_title: "Haftalık ölçüm",
      rem_body: "Kilo, InBody ve ölçüler — görevi tamamla.",
      rem_open: "Görevi aç", rem_clear: "Temizle"
    },
    zh: {
      rem_title: "每周测量",
      rem_body: "体重、InBody 和围度 — 完成任务。",
      rem_open: "打开任务", rem_clear: "清除"
    },
    ja: {
      rem_title: "毎週の測定",
      rem_body: "体重・InBody・サイズ — タスクを完了しましょう。",
      rem_open: "タスクを開く", rem_clear: "消去"
    },
    ko: {
      rem_title: "주간 측정",
      rem_body: "체중, InBody, 둘레 — 과제를 완료하세요.",
      rem_open: "과제 열기", rem_clear: "지우기"
    },
    fa: {
      rem_title: "اندازه‌گیری هفتگی",
      rem_body: "وزن، InBody و اندازه‌ها — کار را انجام بده.",
      rem_open: "باز کردن کار", rem_clear: "پاک کردن"
    },
    ru: {
      rem_title: "Еженедельный замер",
      rem_body: "Вес, InBody и объёмы — выполни задачу.",
      rem_open: "Открыть задачу", rem_clear: "Очистить"
    }
  };
  /* ============================================================
     0.3.52: the body screen (InBody numbers and the tape)
     ------------------------------------------------------------
     The Arabic wording is the approved wording from the mockups. The
     other languages are added before this ships.
     ============================================================ */
  var BODY = {
    ar: {
      body_title: "جسمك",
      body_open: "افتح جسمك وقياساتك",
      body_info: "إرشادات",
      body_fat: "دهون الجسم",
      body_muscle: "الكتلة العضلية",
      body_water: "المياه في الجسم",
      body_visceral: "الدهون الحشوية",
      body_bmr: "معدل الحرق",
      body_no_sheet: "مفيش تحليل InBody؟ **دخل الطول والوزن والسن** والتطبيق يحسب الباقي.",
      body_measures: "المقاسات",
      body_cm: "سم",
      body_chest: "الصدر",
      body_waist: "الوسط",
      body_hips: "الأرداف",
      body_arm: "الذراع",
      body_thigh: "الفخذ",
      body_add: "قراءة جديدة",
      body_new_title: "قراءة جديدة",
      body_new_hint_title: "مفيش ورقة InBody؟ مش مشكلة",
      body_new_hint_body: "هتدخل طولك ووزنك وعمرك ومقاساتك والتطبيق يحسب الباقي. ولو عملت قياس على جهاز InBody، دخل أرقام الورقة في خاناتها.",
      body_date: "التاريخ",
      body_weight: "الوزن",
      body_height: "الطول",
      body_age: "السن",
      body_year: "سنة",
      body_save: "حفظ القراءة",
      body_saved: "تم حفظ القراءة",
      body_err_weight: "اكتب الوزن صح الأول",
      body_err_height: "الطول لازم يكون بين 100 و230 سم",
      body_err_age: "السن لازم يكون بين 10 و100",
      body_last_reading: "آخر قراءة",
      body_no_reading: "لسه مفيش قراءة",
      body_kg: "كجم",
      body_level: "مستوى",
      body_kcal_day: "سعرة / يوم",
      body_up: "طالع",
      body_down: "نازل",
      body_vs_prev: "عن اللي قبلها",
      body_guide_title: "إرشادات",
      body_guide_sub: "كل اللي محتاجه عشان تدخل أرقامك صح.",
      body_guide_770s: "شاشة فوق، وحوامل إيدين، ومنصة فيها بلاستيكتين للرجالين. ده اللي بيطلع الورقة الكاملة.",
      body_guide_same: "ونفس التحليل بيطلع من",
      body_guide_970s: "التحليل الأشمل",
      body_guide_570: "الأشهر في الجيمات",
      body_guide_270s: "بيطبق",
      body_guide_points: "كلم 8 نقط (كفين وقدمين) وبيطلعوا تحليل كامل",
      body_guide_credit: "صور الأجهزة من موقع InBody",
      body_guide_good: "الجهاز اللي تحسب عليه",
      body_guide_good_body: "970S / 770S / 570 / 270S — موجودين في الجيمات ومراكز التحليل، وكلهم بيقيسوا الجسم بترددات متعددة وبيطلعوا ورقة تحليل كاملة.",
      body_guide_bad: "اللي مش دقيق",
      body_guide_bad_body: "الأجهزة اللي في الصيدليات: بتقف عليها بس. قياس قدم في قدم بيردد واحد، بيديك وزن ونسبة تقريبية مش تحليل، والتغيير الصغير مش بيان فيها.",
      body_guide_how: "إزاي تستخدمها",
      body_guide_step1: "اعمل القياس على جهاز InBody",
      body_guide_step2: "دخل الأرقام اللي في الورقة في خاناتها"
    }
  };
  Object.keys(BODY).forEach(function (code) {
    if (!T[code]) return;
    Object.keys(BODY[code]).forEach(function (key) { T[code][key] = BODY[code][key]; });
  });

  Object.keys(REM).forEach(function (code) {
    if (!T[code]) return;
    Object.keys(REM[code]).forEach(function (key) { T[code][key] = REM[code][key]; });
  });

  Object.keys(ADD).forEach(function (code) {
    if (!T[code]) return;
    Object.keys(ADD[code]).forEach(function (key) { T[code][key] = ADD[code][key]; });
  });

  /* the 0.3.22 suite (tests-0315) names these keys its own way: keep both */
  var ALIAS = {
    delete_account: 'del_btn', delete_confirm_title: 'del_confirm_title',
    delete_confirm_body: 'del_confirm_sub', delete_yes: 'del_yes', delete_no: 'del_no',
    delete_reason_title: 'del_reason_title', delete_reason_sub: 'del_reason_sub',
    reason_confirm: 'del_confirm_sub',
    reason_not_needed: 'del_r1', reason_not_expected: 'del_r2', reason_other_app: 'del_r3',
    reason_not_suitable: 'del_r4', reason_slow: 'del_r5', reason_privacy: 'del_r6',
    reason_other: 'del_r7',
    note_not_needed: 'del_note1', note_not_expected: 'del_note2', note_other_app: 'del_note3',
    note_not_suitable: 'del_note4', note_slow: 'del_note5',
    reason_google_note: 'del_google_line', reason_pick: 'del_pick_reason',
    reason_write: 'del_write_reason', delete_done: 'del_done_title',
    delete_done_body: 'del_done_sub', delete_done_ok: 'del_done_ok',
    delete_reason_note: 'del_note5',
    deleted_title: 'del_done_title', deleted_body: 'del_done_sub', deleted_ok: 'del_done_ok'
  };
  var ALIAS_F = { delete_account_f: 'del_btn_f', note_not_needed_f: 'del_note1_f',
                  reason_privacy_f: 'del_r6_f', delete_submit_f: 'del_submit_f' };
  Object.keys(T).forEach(function (code) {
    Object.keys(ALIAS).forEach(function (k) {
      if (T[code][k] === undefined && T[code][ALIAS[k]] !== undefined) T[code][k] = T[code][ALIAS[k]];
    });
    Object.keys(ALIAS_F).forEach(function (k) {
      if (T[code][k] === undefined && T[code][ALIAS_F[k]] !== undefined) T[code][k] = T[code][ALIAS_F[k]];
    });
  });


  /* signup with an existing Google account */
  T.ar.err_account_exists = "الحساب ده بالفعل موجود، سجل دخول بنفس الحساب";
  T.en.err_account_exists = "That account already exists. Sign in with the same account";
  T.de.err_account_exists = "Dieses Konto gibt es schon. Melde dich mit demselben Konto an";
  T.fr.err_account_exists = "Ce compte existe déjà. Connecte-toi avec le même compte";
  T.it.err_account_exists = "Questo account esiste già. Accedi con lo stesso account";
  T.es.err_account_exists = "Esa cuenta ya existe. Inicia sesión con la misma cuenta";
  T.nl.err_account_exists = "Dat account bestaat al. Log in met hetzelfde account";
  T.tr.err_account_exists = "Bu hesap zaten var. Aynı hesapla giriş yap";
  T.zh.err_account_exists = "该账号已存在。请用同一账号登录";
  T.ja.err_account_exists = "このアカウントはすでにあります。同じアカウントでログインしてください";
  T.ko.err_account_exists = "이미 있는 계정입니다. 같은 계정으로 로그인하세요";
  T.fa.err_account_exists = "این حساب از قبل وجود دارد. با همین حساب وارد شو";
  T.ru.err_account_exists = "Этот аккаунт уже существует. Войдите в тот же аккаунт";


  /* deletion needs a live session token */
  T.ar.del_signin_again = "سجّل دخول تاني الأول، عشان نقدر نحذف الحساب من الخدمة.";
  T.en.del_signin_again = "Sign in again first, so we can delete the account from the service.";
  T.de.del_signin_again = "Melde dich zuerst neu an, damit wir das Konto aus dem Dienst löschen können.";
  T.fr.del_signin_again = "Reconnecte-toi d'abord, pour que nous puissions supprimer le compte du service.";
  T.it.del_signin_again = "Accedi di nuovo prima, così possiamo eliminare l'account dal servizio.";
  T.es.del_signin_again = "Vuelve a iniciar sesión primero, para poder eliminar la cuenta del servicio.";
  T.nl.del_signin_again = "Log eerst opnieuw in, zodat we het account uit de dienst kunnen verwijderen.";
  T.tr.del_signin_again = "Önce tekrar giriş yap, hesabı hizmetten silebilmemiz için.";
  T.zh.del_signin_again = "请先重新登录，这样我们才能从服务中删除账号。";
  T.ja.del_signin_again = "先にサインインし直してください。サービスからアカウントを削除するためです。";
  T.ko.del_signin_again = "먼저 다시 로그인해 주세요. 서비스에서 계정을 삭제하려면 필요해요.";
  T.fa.del_signin_again = "اول دوباره وارد شو تا بتوانیم حساب را از سرویس حذف کنیم.";
  T.ru.del_signin_again = "Сначала войди снова, чтобы мы могли удалить аккаунт из сервиса.";

  /* He said "شيل اللغه دي مالهاش لازمه": Korean is not offered any more. Its
     strings stay in the file, unreachable, in case he wants the row back. */
  var ORDER = ['ar', 'en', 'de', 'fr', 'it', 'es', 'nl', 'tr', 'zh', 'ja', 'fa', 'ru'];

  var META = {
    ar: { name: "العربية", dir: "rtl", font: '"Noto Kufi Arabic","Cairo","Tajawal","Segoe UI",Tahoma,system-ui,sans-serif' },
    en: { name: "English", dir: "ltr", font: '"Noto Sans","Segoe UI",Roboto,system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif' },
    de: { name: "Deutsch", dir: "ltr", font: '"Noto Sans","Segoe UI",Roboto,system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif' },
    fr: { name: "Français", dir: "ltr", font: '"Noto Sans","Segoe UI",Roboto,system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif' },
    it: { name: "Italiano", dir: "ltr", font: '"Noto Sans","Segoe UI",Roboto,system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif' },
    es: { name: "Español", dir: "ltr", font: '"Noto Sans","Segoe UI",Roboto,system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif' },
    nl: { name: "Nederlands", dir: "ltr", font: '"Noto Sans","Segoe UI",Roboto,system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif' },
    tr: { name: "Türkçe", dir: "ltr", font: '"Noto Sans","Segoe UI",Roboto,system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif' },
    zh: { name: "简体中文", dir: "ltr", font: '"Noto Sans SC","Noto Sans CJK SC","Source Han Sans SC","PingFang SC","Microsoft YaHei","Heiti SC","Droid Sans Fallback",system-ui,sans-serif' },
    ja: { name: "日本語", dir: "ltr", font: '"Noto Sans JP","Noto Sans CJK JP","Hiragino Sans","Yu Gothic","Meiryo","Droid Sans Fallback",system-ui,sans-serif' },
    ko: { name: "한국어", dir: "ltr", font: '"Noto Sans KR","Noto Sans CJK KR","Malgun Gothic","NanumGothic","Apple SD Gothic Neo","Droid Sans Fallback",system-ui,sans-serif' },
    fa: { name: "فارسی", dir: "rtl", font: '"Vazirmatn","Noto Naskh Arabic","Noto Sans Arabic","Segoe UI",Tahoma,system-ui,sans-serif' },
    ru: { name: "Русский", dir: "ltr", font: '"Noto Sans","Segoe UI",Roboto,system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif' }
  };

  /* language code -> the codes browsers actually report */
  var ALIASES = {
    'ar-eg': 'ar', 'ar-sa': 'ar', 'ar-ae': 'ar', 'ar': 'ar',
    'en-us': 'en', 'en-gb': 'en', 'en': 'en',
    'de-de': 'de', 'de-at': 'de', 'de-ch': 'de', 'de': 'de',
    'fr-fr': 'fr', 'fr-ca': 'fr', 'fr': 'fr',
    'it-it': 'it', 'it': 'it',
    'es-es': 'es', 'es-mx': 'es', 'es-ar': 'es', 'es': 'es',
    'nl-nl': 'nl', 'nl-be': 'nl', 'nl': 'nl',
    'tr-tr': 'tr', 'tr': 'tr',
    'zh-cn': 'zh', 'zh-hans': 'zh', 'zh-sg': 'zh', 'zh': 'zh',
    'ja-jp': 'ja', 'ja': 'ja',
    'ko-kr': 'ko', 'ko': 'ko',
    'fa-ir': 'fa', 'fa': 'fa',
    'ru-ru': 'ru', 'ru': 'ru'
  };

  function normalise(code) {
    if (!code) return '';
    var c = String(code).toLowerCase().replace('_', '-');
    if (ALIASES[c]) return ALIASES[c];
    var base = c.split('-')[0];
    return ALIASES[base] || (offered(base) ? base : '');
  }

  /* a language counts only if it has a table AND a row in the list: a phone
     still set to a language we no longer offer falls back, never lands on a
     screen with no row to change it from */
  function offered(code) { return !!code && ORDER.indexOf(code) >= 0 && !!T[code]; }

  /* the language to use when the device speaks one we ship */
  function detect() {
    var list = [];
    try {
      if (navigator.languages && navigator.languages.length) list = Array.prototype.slice.call(navigator.languages);
      else if (navigator.language) list = [navigator.language];
    } catch (e) {}
    for (var i = 0; i < list.length; i++) {
      var n = normalise(list[i]);
      if (n) return n;
    }
    return '';
  }

  function t(lang, key, vars) {
    var table = T[lang] || T.ar;
    var s = table[key];
    if (s === undefined) s = T.en[key];
    if (s === undefined) s = T.ar[key];
    if (s === undefined) return key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split('{' + k + '}').join(String(vars[k]));
      });
    }
    return s;
  }

  global.OMHI18N = {
    T: T,
    META: META,
    ORDER: ORDER,
    detect: detect,
    normalise: normalise,
    t: t,
    has: function (code) { return offered(code); }
  };
  /* ---- the cover picture (0.3.22, added after his report) ---- */
  T.ar.profile_cover_section = "صورة الغلاف";
  T.ar.profile_cover_pick = "اختار صورة";
  T.ar.profile_cover_clear = "احذف الصورة";
  T.ar.profile_cover_saved = "الغلاف اتغيّر";
  T.ar.profile_cover_cleared = "الغلاف رجع للوجو";
  T.ar.profile_cover_bad = "الملف ده مش صورة. اختار صورة من الاستوديو";
  T.en.profile_cover_section = "Cover photo";
  T.en.profile_cover_pick = "Choose a photo";
  T.en.profile_cover_clear = "Remove the photo";
  T.en.profile_cover_saved = "Cover updated";
  T.en.profile_cover_cleared = "Cover back to the logo";
  T.en.profile_cover_bad = "That file is not an image. Pick a photo from your gallery";
  T.de.profile_cover_section = "Titelbild";
  T.de.profile_cover_pick = "Foto wählen";
  T.de.profile_cover_clear = "Foto entfernen";
  T.de.profile_cover_saved = "Titelbild aktualisiert";
  T.de.profile_cover_cleared = "Titelbild wieder das Logo";
  T.de.profile_cover_bad = "Diese Datei ist kein Bild. Wähle ein Foto aus der Galerie";
  T.fr.profile_cover_section = "Photo de couverture";
  T.fr.profile_cover_pick = "Choisir une photo";
  T.fr.profile_cover_clear = "Retirer la photo";
  T.fr.profile_cover_saved = "Couverture mise à jour";
  T.fr.profile_cover_cleared = "Couverture revenue au logo";
  T.fr.profile_cover_bad = "Ce fichier n'est pas une image. Choisis une photo dans la galerie";
  T.it.profile_cover_section = "Foto di copertina";
  T.it.profile_cover_pick = "Scegli una foto";
  T.it.profile_cover_clear = "Rimuovi la foto";
  T.it.profile_cover_saved = "Copertina aggiornata";
  T.it.profile_cover_cleared = "Copertina di nuovo il logo";
  T.it.profile_cover_bad = "Questo file non è un'immagine. Scegli una foto dalla galleria";
  T.es.profile_cover_section = "Foto de portada";
  T.es.profile_cover_pick = "Elegir una foto";
  T.es.profile_cover_clear = "Quitar la foto";
  T.es.profile_cover_saved = "Portada actualizada";
  T.es.profile_cover_cleared = "Portada de nuevo el logo";
  T.es.profile_cover_bad = "Ese archivo no es una imagen. Elige una foto de la galería";
  T.nl.profile_cover_section = "Omslagfoto";
  T.nl.profile_cover_pick = "Foto kiezen";
  T.nl.profile_cover_clear = "Foto verwijderen";
  T.nl.profile_cover_saved = "Omslag bijgewerkt";
  T.nl.profile_cover_cleared = "Omslag weer het logo";
  T.nl.profile_cover_bad = "Dat bestand is geen afbeelding. Kies een foto uit je galerij";
  T.tr.profile_cover_section = "Kapak fotoğrafı";
  T.tr.profile_cover_pick = "Fotoğraf seç";
  T.tr.profile_cover_clear = "Fotoğrafı kaldır";
  T.tr.profile_cover_saved = "Kapak güncellendi";
  T.tr.profile_cover_cleared = "Kapak yine logo";
  T.tr.profile_cover_bad = "Bu dosya bir görsel değil. Galeriden bir fotoğraf seç";
  T.zh.profile_cover_section = "封面照片";
  T.zh.profile_cover_pick = "选择照片";
  T.zh.profile_cover_clear = "移除照片";
  T.zh.profile_cover_saved = "封面已更新";
  T.zh.profile_cover_cleared = "封面已恢复为标志";
  T.zh.profile_cover_bad = "该文件不是图片。请从相册中选择照片";
  T.ja.profile_cover_section = "カバー写真";
  T.ja.profile_cover_pick = "写真を選ぶ";
  T.ja.profile_cover_clear = "写真を削除";
  T.ja.profile_cover_saved = "カバーを更新しました";
  T.ja.profile_cover_cleared = "カバーをロゴに戻しました";
  T.ja.profile_cover_bad = "このファイルは画像ではありません。ギャラリーから写真を選んでください";
  T.ko.profile_cover_section = "커버 사진";
  T.ko.profile_cover_pick = "사진 선택";
  T.ko.profile_cover_clear = "사진 삭제";
  T.ko.profile_cover_saved = "커버를 바꿨습니다";
  T.ko.profile_cover_cleared = "커버를 로고로 되돌렸습니다";
  T.ko.profile_cover_bad = "이 파일은 이미지가 아닙니다. 갤러리에서 사진을 선택하세요";
  T.fa.profile_cover_section = "عکس کاور";
  T.fa.profile_cover_pick = "انتخاب عکس";
  T.fa.profile_cover_clear = "حذف عکس";
  T.fa.profile_cover_saved = "کاور عوض شد";
  T.fa.profile_cover_cleared = "کاور به لوگو برگشت";
  T.fa.profile_cover_bad = "این فایل عکس نیست. از گالری یک عکس انتخاب کن";
  T.ru.profile_cover_section = "Обложка";
  T.ru.profile_cover_pick = "Выбрать фото";
  T.ru.profile_cover_clear = "Убрать фото";
  T.ru.profile_cover_saved = "Обложка обновлена";
  T.ru.profile_cover_cleared = "Обложка снова логотип";
  T.ru.profile_cover_bad = "Этот файл не изображение. Выберите фото из галереи";
  /* ---- profile picture + the crop step (0.3.22) ---- */
  T.ar.profile_photo_section = "الصورة الشخصية";
  T.ar.profile_photo_pick = "اختار صورة";
  T.ar.profile_photo_clear = "احذف الصورة";
  T.ar.profile_photo_saved = "الصورة اتغيّرت";
  T.ar.profile_photo_cleared = "الصورة اتشالت";
  T.ar.crop_title = "عدّل الصورة";
  T.ar.crop_hint = "اسحب الصورة لتظبيطها، وكبّرها بإصبعين";
  T.ar.crop_use = "استخدم الصورة";
  T.ar.crop_cancel = "إلغاء";
  T.en.profile_photo_section = "Profile photo";
  T.en.profile_photo_pick = "Choose a photo";
  T.en.profile_photo_clear = "Remove the photo";
  T.en.profile_photo_saved = "Photo updated";
  T.en.profile_photo_cleared = "Photo removed";
  T.en.crop_title = "Adjust the photo";
  T.en.crop_hint = "Drag to place it, zoom with the slider";
  T.en.crop_use = "Use this photo";
  T.en.crop_cancel = "Cancel";
  T.de.profile_photo_section = "Profilfoto";
  T.de.profile_photo_pick = "Foto wählen";
  T.de.profile_photo_clear = "Foto entfernen";
  T.de.profile_photo_saved = "Foto aktualisiert";
  T.de.profile_photo_cleared = "Foto entfernt";
  T.de.crop_title = "Foto anpassen";
  T.de.crop_hint = "Ziehen zum Platzieren, zoomen mit dem Regler";
  T.de.crop_use = "Dieses Foto verwenden";
  T.de.crop_cancel = "Abbrechen";
  T.fr.profile_photo_section = "Photo de profil";
  T.fr.profile_photo_pick = "Choisir une photo";
  T.fr.profile_photo_clear = "Retirer la photo";
  T.fr.profile_photo_saved = "Photo mise à jour";
  T.fr.profile_photo_cleared = "Photo retirée";
  T.fr.crop_title = "Ajuster la photo";
  T.fr.crop_hint = "Fais glisser pour placer, zoome avec le curseur";
  T.fr.crop_use = "Utiliser cette photo";
  T.fr.crop_cancel = "Annuler";
  T.it.profile_photo_section = "Foto profilo";
  T.it.profile_photo_pick = "Scegli una foto";
  T.it.profile_photo_clear = "Rimuovi la foto";
  T.it.profile_photo_saved = "Foto aggiornata";
  T.it.profile_photo_cleared = "Foto rimossa";
  T.it.crop_title = "Regola la foto";
  T.it.crop_hint = "Trascina per posizionare, ingrandisci con il cursore";
  T.it.crop_use = "Usa questa foto";
  T.it.crop_cancel = "Annulla";
  T.es.profile_photo_section = "Foto de perfil";
  T.es.profile_photo_pick = "Elegir una foto";
  T.es.profile_photo_clear = "Quitar la foto";
  T.es.profile_photo_saved = "Foto actualizada";
  T.es.profile_photo_cleared = "Foto quitada";
  T.es.crop_title = "Ajustar la foto";
  T.es.crop_hint = "Arrastra para colocarla, acerca con la barra";
  T.es.crop_use = "Usar esta foto";
  T.es.crop_cancel = "Cancelar";
  T.nl.profile_photo_section = "Profielfoto";
  T.nl.profile_photo_pick = "Foto kiezen";
  T.nl.profile_photo_clear = "Foto verwijderen";
  T.nl.profile_photo_saved = "Foto bijgewerkt";
  T.nl.profile_photo_cleared = "Foto verwijderd";
  T.nl.crop_title = "Foto aanpassen";
  T.nl.crop_hint = "Sleep om te plaatsen, zoom met de schuif";
  T.nl.crop_use = "Deze foto gebruiken";
  T.nl.crop_cancel = "Annuleren";
  T.tr.profile_photo_section = "Profil fotoğrafı";
  T.tr.profile_photo_pick = "Fotoğraf seç";
  T.tr.profile_photo_clear = "Fotoğrafı kaldır";
  T.tr.profile_photo_saved = "Fotoğraf güncellendi";
  T.tr.profile_photo_cleared = "Fotoğraf kaldırıldı";
  T.tr.crop_title = "Fotoğrafı ayarla";
  T.tr.crop_hint = "Yerleştirmek için sürükle, kaydırıcıyla büyüt";
  T.tr.crop_use = "Bu fotoğrafı kullan";
  T.tr.crop_cancel = "Vazgeç";
  T.zh.profile_photo_section = "头像";
  T.zh.profile_photo_pick = "选择照片";
  T.zh.profile_photo_clear = "移除照片";
  T.zh.profile_photo_saved = "照片已更新";
  T.zh.profile_photo_cleared = "照片已移除";
  T.zh.crop_title = "调整照片";
  T.zh.crop_hint = "拖动摆放，用滑块缩放";
  T.zh.crop_use = "使用这张照片";
  T.zh.crop_cancel = "取消";
  T.ja.profile_photo_section = "プロフィール写真";
  T.ja.profile_photo_pick = "写真を選ぶ";
  T.ja.profile_photo_clear = "写真を削除";
  T.ja.profile_photo_saved = "写真を更新しました";
  T.ja.profile_photo_cleared = "写真を削除しました";
  T.ja.crop_title = "写真を調整";
  T.ja.crop_hint = "ドラッグで位置、スライダーで拡大";
  T.ja.crop_use = "この写真を使う";
  T.ja.crop_cancel = "キャンセル";
  T.ko.profile_photo_section = "프로필 사진";
  T.ko.profile_photo_pick = "사진 선택";
  T.ko.profile_photo_clear = "사진 삭제";
  T.ko.profile_photo_saved = "사진을 바꿨습니다";
  T.ko.profile_photo_cleared = "사진을 삭제했습니다";
  T.ko.crop_title = "사진 조정";
  T.ko.crop_hint = "끌어서 위치, 슬라이더로 확대";
  T.ko.crop_use = "이 사진 사용";
  T.ko.crop_cancel = "취소";
  T.fa.profile_photo_section = "عکس پروفایل";
  T.fa.profile_photo_pick = "انتخاب عکس";
  T.fa.profile_photo_clear = "حذف عکس";
  T.fa.profile_photo_saved = "عکس عوض شد";
  T.fa.profile_photo_cleared = "عکس حذف شد";
  T.fa.crop_title = "تنظیم عکس";
  T.fa.crop_hint = "برای جابه‌جایی بکش، با نوار بزرگ کن";
  T.fa.crop_use = "از این عکس استفاده کن";
  T.fa.crop_cancel = "لغو";
  T.ru.profile_photo_section = "Фото профиля";
  T.ru.profile_photo_pick = "Выбрать фото";
  T.ru.profile_photo_clear = "Убрать фото";
  T.ru.profile_photo_saved = "Фото обновлено";
  T.ru.profile_photo_cleared = "Фото удалено";
  T.ru.crop_title = "Настроить фото";
  T.ru.crop_hint = "Перетащите, чтобы разместить, масштаб ползунком";
  T.ru.crop_use = "Использовать это фото";
  T.ru.crop_cancel = "Отмена";
  /* ---- picture actions: choose / edit / view, with the feminine forms ---- */
  T.ar.pic_choose = "اختار صورة";
  T.ar.pic_choose_f = "اختاري صورة";
  T.ar.pic_edit = "عدّل الصورة";
  T.ar.pic_edit_f = "عدّلي الصورة";
  T.ar.pic_view = "شوف الصورة";
  T.ar.pic_view_f = "شوفي الصورة";
  T.ar.pic_close = "إغلاق";
  T.en.pic_choose = "Choose a photo";
  T.en.pic_choose_f = "Choose a photo";
  T.en.pic_edit = "Edit the photo";
  T.en.pic_edit_f = "Edit the photo";
  T.en.pic_view = "View the photo";
  T.en.pic_view_f = "View the photo";
  T.en.pic_close = "Close";
  T.de.pic_choose = "Foto wählen";
  T.de.pic_choose_f = "Foto wählen";
  T.de.pic_edit = "Foto bearbeiten";
  T.de.pic_edit_f = "Foto bearbeiten";
  T.de.pic_view = "Foto ansehen";
  T.de.pic_view_f = "Foto ansehen";
  T.de.pic_close = "Schließen";
  T.fr.pic_choose = "Choisir une photo";
  T.fr.pic_choose_f = "Choisis une photo";
  T.fr.pic_edit = "Modifier la photo";
  T.fr.pic_edit_f = "Modifie la photo";
  T.fr.pic_view = "Voir la photo";
  T.fr.pic_view_f = "Vois la photo";
  T.fr.pic_close = "Fermer";
  T.it.pic_choose = "Scegli una foto";
  T.it.pic_choose_f = "Scegli una foto";
  T.it.pic_edit = "Modifica la foto";
  T.it.pic_edit_f = "Modifica la foto";
  T.it.pic_view = "Guarda la foto";
  T.it.pic_view_f = "Guarda la foto";
  T.it.pic_close = "Chiudi";
  T.es.pic_choose = "Elegir una foto";
  T.es.pic_choose_f = "Elige una foto";
  T.es.pic_edit = "Editar la foto";
  T.es.pic_edit_f = "Edita la foto";
  T.es.pic_view = "Ver la foto";
  T.es.pic_view_f = "Mira la foto";
  T.es.pic_close = "Cerrar";
  T.nl.pic_choose = "Foto kiezen";
  T.nl.pic_choose_f = "Kies een foto";
  T.nl.pic_edit = "Foto bewerken";
  T.nl.pic_edit_f = "Bewerk de foto";
  T.nl.pic_view = "Foto bekijken";
  T.nl.pic_view_f = "Bekijk de foto";
  T.nl.pic_close = "Sluiten";
  T.tr.pic_choose = "Fotoğraf seç";
  T.tr.pic_choose_f = "Fotoğraf seç";
  T.tr.pic_edit = "Fotoğrafı düzenle";
  T.tr.pic_edit_f = "Fotoğrafı düzenle";
  T.tr.pic_view = "Fotoğrafa bak";
  T.tr.pic_view_f = "Fotoğrafa bak";
  T.tr.pic_close = "Kapat";
  T.zh.pic_choose = "选择照片";
  T.zh.pic_choose_f = "选择照片";
  T.zh.pic_edit = "编辑照片";
  T.zh.pic_edit_f = "编辑照片";
  T.zh.pic_view = "查看照片";
  T.zh.pic_view_f = "查看照片";
  T.zh.pic_close = "关闭";
  T.ja.pic_choose = "写真を選ぶ";
  T.ja.pic_choose_f = "写真を選んでください";
  T.ja.pic_edit = "写真を編集";
  T.ja.pic_edit_f = "写真を編集してください";
  T.ja.pic_view = "写真を見る";
  T.ja.pic_view_f = "写真を見てください";
  T.ja.pic_close = "閉じる";
  T.ko.pic_choose = "사진 선택";
  T.ko.pic_choose_f = "사진을 선택하세요";
  T.ko.pic_edit = "사진 편집";
  T.ko.pic_edit_f = "사진을 편집하세요";
  T.ko.pic_view = "사진 보기";
  T.ko.pic_view_f = "사진을 보세요";
  T.ko.pic_close = "닫기";
  T.fa.pic_choose = "انتخاب عکس";
  T.fa.pic_choose_f = "عکس انتخاب کن";
  T.fa.pic_edit = "ویرایش عکس";
  T.fa.pic_edit_f = "عکس رو ویرایش کن";
  T.fa.pic_view = "دیدن عکس";
  T.fa.pic_view_f = "عکس رو ببین";
  T.fa.pic_close = "بستن";
  T.ru.pic_choose = "Выбрать фото";
  T.ru.pic_choose_f = "Выберите фото";
  T.ru.pic_edit = "Изменить фото";
  T.ru.pic_edit_f = "Измените фото";
  T.ru.pic_view = "Посмотреть фото";
  T.ru.pic_view_f = "Посмотрите фото";
  T.ru.pic_close = "Закрыть";
  T.ar.pic_clear = "احذف الصورة";
  T.ar.pic_clear_f = "احذفي الصورة";
  T.en.pic_clear = "Remove the photo";
  T.en.pic_clear_f = "Remove the photo";
  T.de.pic_clear = "Foto entfernen";
  T.de.pic_clear_f = "Foto entfernen";
  T.fr.pic_clear = "Retirer la photo";
  T.fr.pic_clear_f = "Retire la photo";
  T.it.pic_clear = "Rimuovi la foto";
  T.it.pic_clear_f = "Rimuovi la foto";
  T.es.pic_clear = "Quitar la foto";
  T.es.pic_clear_f = "Quita la foto";
  T.nl.pic_clear = "Foto verwijderen";
  T.nl.pic_clear_f = "Verwijder de foto";
  T.tr.pic_clear = "Fotoğrafı kaldır";
  T.tr.pic_clear_f = "Fotoğrafı kaldır";
  T.zh.pic_clear = "移除照片";
  T.zh.pic_clear_f = "移除照片";
  T.ja.pic_clear = "写真を削除";
  T.ja.pic_clear_f = "写真を削除してください";
  T.ko.pic_clear = "사진 삭제";
  T.ko.pic_clear_f = "사진을 삭제하세요";
  T.fa.pic_clear = "حذف عکس";
  T.fa.pic_clear_f = "عکس رو حذف کن";
  T.ru.pic_clear = "Убрать фото";
  T.ru.pic_clear_f = "Уберите фото";

  /* ---- a send that failed, told honestly ---- */
  T.ar.verify_send_failed = "مقدرناش نبعت اللينك. جرب تاني";
  T.en.verify_send_failed = "We could not send the link. Try again";
  T.de.verify_send_failed = "Der Link konnte nicht gesendet werden. Versuch es noch einmal";
  T.fr.verify_send_failed = "Le lien n'a pas pu être envoyé. Réessaie";
  T.it.verify_send_failed = "Non siamo riusciti a inviare il link. Riprova";
  T.es.verify_send_failed = "No pudimos enviar el enlace. Inténtalo otra vez";
  T.nl.verify_send_failed = "De link kon niet worden verzonden. Probeer het opnieuw";
  T.tr.verify_send_failed = "Bağlantı gönderilemedi. Tekrar dene";
  T.zh.verify_send_failed = "无法发送链接，请重试";
  T.ja.verify_send_failed = "リンクを送れませんでした。もう一度お試しください";
  T.ko.verify_send_failed = "링크를 보내지 못했습니다. 다시 시도하세요";
  T.fa.verify_send_failed = "نتونستیم لینک رو بفرستیم. دوباره امتحان کن";
  T.ru.verify_send_failed = "Не удалось отправить ссылку. Попробуйте ещё раз";

  /* ---- 0.3.52: the body screen, in every language the app offers ---- */
  T.en.body_title = "Body";
  T.en.body_open = "Open your body and measurements";
  T.en.body_info = "Guide";
  T.en.body_fat = "Body fat";
  T.en.body_muscle = "Skeletal muscle";
  T.en.body_water = "Body water";
  T.en.body_visceral = "Visceral fat";
  T.en.body_bmr = "Burn rate";
  T.en.body_no_sheet = "No InBody scan? **Enter your height, weight and age** and the app works out the rest.";
  T.en.body_measures = "Measurements";
  T.en.body_cm = "cm";
  T.en.body_chest = "Chest";
  T.en.body_waist = "Waist";
  T.en.body_hips = "Hips";
  T.en.body_arm = "Arm";
  T.en.body_thigh = "Thigh";
  T.en.body_add = "New reading";
  T.en.body_last_reading = "Last reading";
  T.en.body_no_reading = "No reading yet";
  T.en.body_kg = "kg";
  T.en.body_level = "level";
  T.en.body_kcal_day = "kcal / day";
  T.en.body_up = "up";
  T.en.body_down = "down";
  T.en.body_vs_prev = "from the one before";
  T.en.body_guide_title = "Guide";
  T.en.body_guide_sub = "Everything you need to enter your numbers right.";
  T.en.body_guide_770s = "Screen on top, hand grips and a platform with two foot plates. This is the one that prints the full sheet.";
  T.en.body_guide_same = "The same analysis comes out of";
  T.en.body_guide_970s = "The fullest analysis";
  T.en.body_guide_570 = "The most common in gyms";
  T.en.body_guide_270s = "Prints too";
  T.en.body_guide_points = "Touches 8 points (two hands, two feet) and prints a full analysis";
  T.en.body_guide_credit = "Device photos from the InBody site";
  T.en.body_guide_good = "The devices to count on";
  T.en.body_guide_good_body = "970S / 770S / 570 / 270S are in gyms and analysis centres, and all of them measure at several frequencies and print a full analysis sheet.";
  T.en.body_guide_bad = "What is not accurate";
  T.en.body_guide_bad_body = "The devices in pharmacies: you only stand on them. One frequency through the feet gives a weight and a rough percentage, not an analysis, and small changes do not show.";
  T.en.body_guide_how = "How to use it";
  T.en.body_guide_step1 = "Get measured on an InBody device";
  T.en.body_guide_step2 = "Enter the numbers from the sheet in their fields";
  T.en.body_new_title = "New reading";
  T.en.body_new_hint_title = "No InBody sheet? No problem";
  T.en.body_new_hint_body = "You enter your height, weight, age and measurements and the app works out the rest. If you were measured on an InBody device, enter the sheet numbers in their fields.";
  T.en.body_date = "Date";
  T.en.body_weight = "Weight";
  T.en.body_height = "Height";
  T.en.body_age = "Age";
  T.en.body_year = "yr";
  T.en.body_save = "Save reading";
  T.en.body_saved = "Reading saved";
  T.en.body_err_weight = "Enter your weight first";
  T.en.body_err_height = "Height must be between 100 and 230 cm";
  T.en.body_err_age = "Age must be between 10 and 100";
  T.en.home_body = "Your body";
  T.en.home_body_sub = "Measurements and the InBody analysis";
  T.de.body_title = "Körper";
  T.de.body_open = "Körper und Maße öffnen";
  T.de.body_info = "Hinweise";
  T.de.body_fat = "Körperfett";
  T.de.body_muscle = "Muskelmasse";
  T.de.body_water = "Körperwasser";
  T.de.body_visceral = "Viszerales Fett";
  T.de.body_bmr = "Kalorienverbrauch";
  T.de.body_no_sheet = "Kein InBody-Scan? **Gib Größe, Gewicht und Alter ein**, den Rest rechnet die App.";
  T.de.body_measures = "Maße";
  T.de.body_cm = "cm";
  T.de.body_chest = "Brust";
  T.de.body_waist = "Taille";
  T.de.body_hips = "Hüfte";
  T.de.body_arm = "Arm";
  T.de.body_thigh = "Oberschenkel";
  T.de.body_add = "Neue Messung";
  T.de.body_last_reading = "Letzte Messung";
  T.de.body_no_reading = "Noch keine Messung";
  T.de.body_kg = "kg";
  T.de.body_level = "Stufe";
  T.de.body_kcal_day = "kcal / Tag";
  T.de.body_up = "höher";
  T.de.body_down = "niedriger";
  T.de.body_vs_prev = "zur vorigen";
  T.de.body_guide_title = "Hinweise";
  T.de.body_guide_sub = "Alles, was du brauchst, um deine Zahlen richtig einzutragen.";
  T.de.body_guide_770s = "Bildschirm oben, Handgriffe und eine Plattform mit zwei Fußplatten. Damit kommt der vollständige Ausdruck.";
  T.de.body_guide_same = "Dieselbe Analyse kommt aus";
  T.de.body_guide_970s = "Die ausführlichste Analyse";
  T.de.body_guide_570 = "Am häufigsten im Studio";
  T.de.body_guide_270s = "Druckt auch";
  T.de.body_guide_points = "Berührt 8 Punkte (zwei Hände, zwei Füße) und druckt eine volle Analyse";
  T.de.body_guide_credit = "Gerätefotos von der InBody-Website";
  T.de.body_guide_good = "Auf diese Geräte kannst du zählen";
  T.de.body_guide_good_body = "970S / 770S / 570 / 270S stehen in Studios und Analysezentren, messen mit mehreren Frequenzen und drucken ein vollständiges Blatt.";
  T.de.body_guide_bad = "Was nicht genau ist";
  T.de.body_guide_bad_body = "Die Geräte in Apotheken: du stellst dich nur drauf. Eine Frequenz über die Füße ergibt ein Gewicht und einen groben Prozentwert, keine Analyse, und kleine Veränderungen sieht man nicht.";
  T.de.body_guide_how = "So nutzt du sie";
  T.de.body_guide_step1 = "Lass dich auf einem InBody-Gerät messen";
  T.de.body_guide_step2 = "Trag die Zahlen vom Blatt in ihre Felder ein";
  T.de.body_new_title = "Neue Messung";
  T.de.body_new_hint_title = "Kein InBody-Blatt? Kein Problem";
  T.de.body_new_hint_body = "Du trägst Größe, Gewicht, Alter und Maße ein, den Rest rechnet die App. Wenn du auf einem InBody-Gerät gemessen wurdest, trag die Zahlen vom Blatt in ihre Felder ein.";
  T.de.body_date = "Datum";
  T.de.body_weight = "Gewicht";
  T.de.body_height = "Größe";
  T.de.body_age = "Alter";
  T.de.body_year = "Jahre";
  T.de.body_save = "Messung speichern";
  T.de.body_saved = "Messung gespeichert";
  T.de.body_err_weight = "Trag zuerst dein Gewicht ein";
  T.de.body_err_height = "Die Größe muss zwischen 100 und 230 cm liegen";
  T.de.body_err_age = "Das Alter muss zwischen 10 und 100 liegen";
  T.de.home_body = "Dein Körper";
  T.de.home_body_sub = "Maße und die InBody-Analyse";
  T.fr.body_title = "Corps";
  T.fr.body_open = "Ouvrir ton corps et tes mesures";
  T.fr.body_info = "Conseils";
  T.fr.body_fat = "Masse grasse";
  T.fr.body_muscle = "Masse musculaire";
  T.fr.body_water = "Eau corporelle";
  T.fr.body_visceral = "Graisse viscérale";
  T.fr.body_bmr = "Dépense de repos";
  T.fr.body_no_sheet = "Pas de bilan InBody ? **Entre ta taille, ton poids et ton âge**, l'app calcule le reste.";
  T.fr.body_measures = "Mesures";
  T.fr.body_cm = "cm";
  T.fr.body_chest = "Poitrine";
  T.fr.body_waist = "Taille";
  T.fr.body_hips = "Hanches";
  T.fr.body_arm = "Bras";
  T.fr.body_thigh = "Cuisse";
  T.fr.body_add = "Nouvelle mesure";
  T.fr.body_last_reading = "Dernière mesure";
  T.fr.body_no_reading = "Aucune mesure";
  T.fr.body_kg = "kg";
  T.fr.body_level = "niveau";
  T.fr.body_kcal_day = "kcal / jour";
  T.fr.body_up = "en hausse";
  T.fr.body_down = "en baisse";
  T.fr.body_vs_prev = "par rapport à la précédente";
  T.fr.body_guide_title = "Conseils";
  T.fr.body_guide_sub = "Tout ce qu'il faut pour bien saisir tes chiffres.";
  T.fr.body_guide_770s = "Écran en haut, poignées et une plateforme avec deux appuis pour les pieds. C'est elle qui sort la feuille complète.";
  T.fr.body_guide_same = "La même analyse sort de";
  T.fr.body_guide_970s = "L'analyse la plus complète";
  T.fr.body_guide_570 = "La plus courante en salle";
  T.fr.body_guide_270s = "Imprime aussi";
  T.fr.body_guide_points = "Touche 8 points (deux mains, deux pieds) et sort une analyse complète";
  T.fr.body_guide_credit = "Photos des appareils du site InBody";
  T.fr.body_guide_good = "Les appareils sur lesquels compter";
  T.fr.body_guide_good_body = "970S / 770S / 570 / 270S sont en salle et en centre d'analyse, mesurent à plusieurs fréquences et impriment une feuille complète.";
  T.fr.body_guide_bad = "Ce qui n'est pas précis";
  T.fr.body_guide_bad_body = "Les appareils en pharmacie : tu montes dessus, c'est tout. Une fréquence par les pieds donne un poids et un pourcentage approximatif, pas une analyse, et les petits changements ne se voient pas.";
  T.fr.body_guide_how = "Comment l'utiliser";
  T.fr.body_guide_step1 = "Fais la mesure sur un appareil InBody";
  T.fr.body_guide_step2 = "Entre les chiffres de la feuille dans leurs cases";
  T.fr.body_new_title = "Nouvelle mesure";
  T.fr.body_new_hint_title = "Pas de feuille InBody ? Pas de souci";
  T.fr.body_new_hint_body = "Tu entres ta taille, ton poids, ton âge et tes mesures, l'app calcule le reste. Si tu as été mesuré sur un appareil InBody, entre les chiffres de la feuille dans leurs cases.";
  T.fr.body_date = "Date";
  T.fr.body_weight = "Poids";
  T.fr.body_height = "Taille";
  T.fr.body_age = "Âge";
  T.fr.body_year = "ans";
  T.fr.body_save = "Enregistrer";
  T.fr.body_saved = "Mesure enregistrée";
  T.fr.body_err_weight = "Entre d'abord ton poids";
  T.fr.body_err_height = "La taille doit être entre 100 et 230 cm";
  T.fr.body_err_age = "L'âge doit être entre 10 et 100";
  T.fr.home_body = "Ton corps";
  T.fr.home_body_sub = "Mesures et analyse InBody";
  T.es.body_title = "Cuerpo";
  T.es.body_open = "Abre tu cuerpo y tus medidas";
  T.es.body_info = "Guía";
  T.es.body_fat = "Grasa corporal";
  T.es.body_muscle = "Masa muscular";
  T.es.body_water = "Agua corporal";
  T.es.body_visceral = "Grasa visceral";
  T.es.body_bmr = "Gasto en reposo";
  T.es.body_no_sheet = "¿Sin informe InBody? **Pon tu altura, tu peso y tu edad** y la app calcula el resto.";
  T.es.body_measures = "Medidas";
  T.es.body_cm = "cm";
  T.es.body_chest = "Pecho";
  T.es.body_waist = "Cintura";
  T.es.body_hips = "Cadera";
  T.es.body_arm = "Brazo";
  T.es.body_thigh = "Muslo";
  T.es.body_add = "Nueva medición";
  T.es.body_last_reading = "Última medición";
  T.es.body_no_reading = "Aún sin medición";
  T.es.body_kg = "kg";
  T.es.body_level = "nivel";
  T.es.body_kcal_day = "kcal / día";
  T.es.body_up = "sube";
  T.es.body_down = "baja";
  T.es.body_vs_prev = "frente a la anterior";
  T.es.body_guide_title = "Guía";
  T.es.body_guide_sub = "Todo lo que necesitas para meter tus números bien.";
  T.es.body_guide_770s = "Pantalla arriba, agarres de manos y una plataforma con dos apoyos para los pies. Es la que imprime la hoja completa.";
  T.es.body_guide_same = "El mismo análisis sale de";
  T.es.body_guide_970s = "El análisis más completo";
  T.es.body_guide_570 = "La más común en gimnasios";
  T.es.body_guide_270s = "También imprime";
  T.es.body_guide_points = "Toca 8 puntos (dos manos, dos pies) y saca un análisis completo";
  T.es.body_guide_credit = "Fotos de los equipos del sitio de InBody";
  T.es.body_guide_good = "Los equipos con los que contar";
  T.es.body_guide_good_body = "970S / 770S / 570 / 270S están en gimnasios y centros de análisis, miden a varias frecuencias e imprimen una hoja completa.";
  T.es.body_guide_bad = "Lo que no es exacto";
  T.es.body_guide_bad_body = "Los equipos de las farmacias: solo te subes. Una frecuencia por los pies da un peso y un porcentaje aproximado, no un análisis, y los cambios pequeños no se ven.";
  T.es.body_guide_how = "Cómo usarlo";
  T.es.body_guide_step1 = "Mídete en un equipo InBody";
  T.es.body_guide_step2 = "Mete los números de la hoja en sus casillas";
  T.es.body_new_title = "Nueva medición";
  T.es.body_new_hint_title = "¿Sin hoja InBody? No pasa nada";
  T.es.body_new_hint_body = "Pones tu altura, tu peso, tu edad y tus medidas y la app calcula el resto. Si te midieron en un equipo InBody, mete los números de la hoja en sus casillas.";
  T.es.body_date = "Fecha";
  T.es.body_weight = "Peso";
  T.es.body_height = "Altura";
  T.es.body_age = "Edad";
  T.es.body_year = "años";
  T.es.body_save = "Guardar medición";
  T.es.body_saved = "Medición guardada";
  T.es.body_err_weight = "Pon primero tu peso";
  T.es.body_err_height = "La altura debe estar entre 100 y 230 cm";
  T.es.body_err_age = "La edad debe estar entre 10 y 100";
  T.es.home_body = "Tu cuerpo";
  T.es.home_body_sub = "Medidas y análisis InBody";
  T.it.body_title = "Corpo";
  T.it.body_open = "Apri il tuo corpo e le misure";
  T.it.body_info = "Guida";
  T.it.body_fat = "Grasso corporeo";
  T.it.body_muscle = "Massa muscolare";
  T.it.body_water = "Acqua corporea";
  T.it.body_visceral = "Grasso viscerale";
  T.it.body_bmr = "Consumo a riposo";
  T.it.body_no_sheet = "Nessun referto InBody? **Inserisci altezza, peso ed età** e l'app calcola il resto.";
  T.it.body_measures = "Misure";
  T.it.body_cm = "cm";
  T.it.body_chest = "Torace";
  T.it.body_waist = "Vita";
  T.it.body_hips = "Fianchi";
  T.it.body_arm = "Braccio";
  T.it.body_thigh = "Coscia";
  T.it.body_add = "Nuova misura";
  T.it.body_last_reading = "Ultima misura";
  T.it.body_no_reading = "Ancora nessuna misura";
  T.it.body_kg = "kg";
  T.it.body_level = "livello";
  T.it.body_kcal_day = "kcal / giorno";
  T.it.body_up = "su";
  T.it.body_down = "giù";
  T.it.body_vs_prev = "rispetto alla precedente";
  T.it.body_guide_title = "Guida";
  T.it.body_guide_sub = "Tutto quello che serve per inserire bene i tuoi numeri.";
  T.it.body_guide_770s = "Schermo in alto, impugnature e una pedana con due appoggi per i piedi. È quella che stampa il foglio completo.";
  T.it.body_guide_same = "La stessa analisi esce da";
  T.it.body_guide_970s = "L'analisi più completa";
  T.it.body_guide_570 = "La più diffusa in palestra";
  T.it.body_guide_270s = "Stampa anche";
  T.it.body_guide_points = "Tocca 8 punti (due mani, due piedi) e stampa un'analisi completa";
  T.it.body_guide_credit = "Foto degli apparecchi dal sito InBody";
  T.it.body_guide_good = "Gli apparecchi su cui contare";
  T.it.body_guide_good_body = "970S / 770S / 570 / 270S sono in palestre e centri di analisi, misurano a più frequenze e stampano un foglio completo.";
  T.it.body_guide_bad = "Cosa non è preciso";
  T.it.body_guide_bad_body = "Gli apparecchi in farmacia: ti ci metti solo sopra. Una frequenza dai piedi dà un peso e una percentuale approssimativa, non un'analisi, e i piccoli cambiamenti non si vedono.";
  T.it.body_guide_how = "Come si usa";
  T.it.body_guide_step1 = "Fai la misura su un apparecchio InBody";
  T.it.body_guide_step2 = "Inserisci i numeri del foglio nelle loro caselle";
  T.it.body_new_title = "Nuova misura";
  T.it.body_new_hint_title = "Nessun foglio InBody? Nessun problema";
  T.it.body_new_hint_body = "Inserisci altezza, peso, età e misure e l'app calcola il resto. Se ti hanno misurato su un apparecchio InBody, inserisci i numeri del foglio nelle loro caselle.";
  T.it.body_date = "Data";
  T.it.body_weight = "Peso";
  T.it.body_height = "Altezza";
  T.it.body_age = "Età";
  T.it.body_year = "anni";
  T.it.body_save = "Salva misura";
  T.it.body_saved = "Misura salvata";
  T.it.body_err_weight = "Inserisci prima il peso";
  T.it.body_err_height = "L'altezza deve essere tra 100 e 230 cm";
  T.it.body_err_age = "L'età deve essere tra 10 e 100";
  T.it.home_body = "Il tuo corpo";
  T.it.home_body_sub = "Misure e analisi InBody";
  T.nl.body_title = "Lichaam";
  T.nl.body_open = "Open je lichaam en maten";
  T.nl.body_info = "Uitleg";
  T.nl.body_fat = "Lichaamsvet";
  T.nl.body_muscle = "Spiermassa";
  T.nl.body_water = "Lichaamswater";
  T.nl.body_visceral = "Visceraal vet";
  T.nl.body_bmr = "Verbranding";
  T.nl.body_no_sheet = "Geen InBody-scan? **Vul je lengte, gewicht en leeftijd in** en de app rekent de rest uit.";
  T.nl.body_measures = "Maten";
  T.nl.body_cm = "cm";
  T.nl.body_chest = "Borst";
  T.nl.body_waist = "Taille";
  T.nl.body_hips = "Heupen";
  T.nl.body_arm = "Arm";
  T.nl.body_thigh = "Dij";
  T.nl.body_add = "Nieuwe meting";
  T.nl.body_last_reading = "Laatste meting";
  T.nl.body_no_reading = "Nog geen meting";
  T.nl.body_kg = "kg";
  T.nl.body_level = "niveau";
  T.nl.body_kcal_day = "kcal / dag";
  T.nl.body_up = "hoger";
  T.nl.body_down = "lager";
  T.nl.body_vs_prev = "dan de vorige";
  T.nl.body_guide_title = "Uitleg";
  T.nl.body_guide_sub = "Alles wat je nodig hebt om je cijfers goed in te vullen.";
  T.nl.body_guide_770s = "Scherm bovenop, handgrepen en een plateau met twee voetplaten. Die print het volledige blad.";
  T.nl.body_guide_same = "Dezelfde analyse komt uit";
  T.nl.body_guide_970s = "De volledigste analyse";
  T.nl.body_guide_570 = "Het meest in sportscholen";
  T.nl.body_guide_270s = "Print ook";
  T.nl.body_guide_points = "Raakt 8 punten (twee handen, twee voeten) en print een volledige analyse";
  T.nl.body_guide_credit = "Foto's van de apparaten van de InBody-site";
  T.nl.body_guide_good = "De apparaten waar je op kunt rekenen";
  T.nl.body_guide_good_body = "970S / 770S / 570 / 270S staan in sportscholen en analysecentra, meten op meerdere frequenties en printen een volledig blad.";
  T.nl.body_guide_bad = "Wat niet nauwkeurig is";
  T.nl.body_guide_bad_body = "De apparaten in apotheken: je gaat er alleen op staan. Eén frequentie via de voeten geeft een gewicht en een ruw percentage, geen analyse, en kleine veranderingen zie je niet.";
  T.nl.body_guide_how = "Hoe je het gebruikt";
  T.nl.body_guide_step1 = "Laat je meten op een InBody-apparaat";
  T.nl.body_guide_step2 = "Vul de cijfers van het blad in hun vakjes in";
  T.nl.body_new_title = "Nieuwe meting";
  T.nl.body_new_hint_title = "Geen InBody-blad? Geen probleem";
  T.nl.body_new_hint_body = "Je vult je lengte, gewicht, leeftijd en maten in en de app rekent de rest uit. Ben je gemeten op een InBody-apparaat, vul dan de cijfers van het blad in hun vakjes in.";
  T.nl.body_date = "Datum";
  T.nl.body_weight = "Gewicht";
  T.nl.body_height = "Lengte";
  T.nl.body_age = "Leeftijd";
  T.nl.body_year = "jaar";
  T.nl.body_save = "Meting opslaan";
  T.nl.body_saved = "Meting opgeslagen";
  T.nl.body_err_weight = "Vul eerst je gewicht in";
  T.nl.body_err_height = "Lengte moet tussen 100 en 230 cm zijn";
  T.nl.body_err_age = "Leeftijd moet tussen 10 en 100 zijn";
  T.nl.home_body = "Jouw lichaam";
  T.nl.home_body_sub = "Maten en de InBody-analyse";
  T.tr.body_title = "Vücut";
  T.tr.body_open = "Vücudunu ve ölçülerini aç";
  T.tr.body_info = "Rehber";
  T.tr.body_fat = "Vücut yağı";
  T.tr.body_muscle = "Kas kütlesi";
  T.tr.body_water = "Vücut suyu";
  T.tr.body_visceral = "İç yağ";
  T.tr.body_bmr = "Yakım hızı";
  T.tr.body_no_sheet = "InBody kağıdı yok mu? **Boyunu, kilonu ve yaşını gir**, gerisini uygulama hesaplar.";
  T.tr.body_measures = "Ölçüler";
  T.tr.body_cm = "cm";
  T.tr.body_chest = "Göğüs";
  T.tr.body_waist = "Bel";
  T.tr.body_hips = "Kalça";
  T.tr.body_arm = "Kol";
  T.tr.body_thigh = "Uyluk";
  T.tr.body_add = "Yeni ölçüm";
  T.tr.body_last_reading = "Son ölçüm";
  T.tr.body_no_reading = "Henüz ölçüm yok";
  T.tr.body_kg = "kg";
  T.tr.body_level = "seviye";
  T.tr.body_kcal_day = "kcal / gün";
  T.tr.body_up = "yukarı";
  T.tr.body_down = "aşağı";
  T.tr.body_vs_prev = "öncekine göre";
  T.tr.body_guide_title = "Rehber";
  T.tr.body_guide_sub = "Sayılarını doğru girmen için gereken her şey.";
  T.tr.body_guide_770s = "Üstte ekran, el tutamaçları ve iki ayak plakalı platform. Tam kağıdı veren cihaz bu.";
  T.tr.body_guide_same = "Aynı analiz şuradan da çıkar";
  T.tr.body_guide_970s = "En kapsamlı analiz";
  T.tr.body_guide_570 = "Salonlarda en yaygın";
  T.tr.body_guide_270s = "O da yazdırır";
  T.tr.body_guide_points = "8 noktaya dokunur (iki el, iki ayak) ve tam analiz verir";
  T.tr.body_guide_credit = "Cihaz fotoğrafları InBody sitesinden";
  T.tr.body_guide_good = "Güvenebileceğin cihazlar";
  T.tr.body_guide_good_body = "970S / 770S / 570 / 270S salonlarda ve analiz merkezlerinde var; hepsi birden çok frekansta ölçer ve tam analiz kağıdı verir.";
  T.tr.body_guide_bad = "Doğru olmayan";
  T.tr.body_guide_bad_body = "Eczanelerdeki cihazlar: sadece üstüne çıkıyorsun. Ayaklardan tek frekans bir kilo ve yaklaşık bir yüzde verir, analiz vermez; küçük değişimler görünmez.";
  T.tr.body_guide_how = "Nasıl kullanılır";
  T.tr.body_guide_step1 = "InBody cihazında ölçüm yap";
  T.tr.body_guide_step2 = "Kağıttaki sayıları kendi alanlarına gir";
  T.tr.body_new_title = "Yeni ölçüm";
  T.tr.body_new_hint_title = "InBody kağıdı yok mu? Sorun değil";
  T.tr.body_new_hint_body = "Boyunu, kilonu, yaşını ve ölçülerini girersin, gerisini uygulama hesaplar. InBody cihazında ölçüldüysen kağıttaki sayıları kendi alanlarına gir.";
  T.tr.body_date = "Tarih";
  T.tr.body_weight = "Kilo";
  T.tr.body_height = "Boy";
  T.tr.body_age = "Yaş";
  T.tr.body_year = "yaş";
  T.tr.body_save = "Ölçümü kaydet";
  T.tr.body_saved = "Ölçüm kaydedildi";
  T.tr.body_err_weight = "Önce kilonu gir";
  T.tr.body_err_height = "Boy 100 ile 230 cm arasında olmalı";
  T.tr.body_err_age = "Yaş 10 ile 100 arasında olmalı";
  T.tr.home_body = "Vücudun";
  T.tr.home_body_sub = "Ölçüler ve InBody analizi";
  T.fa.body_title = "بدن شما";
  T.fa.body_open = "بدن و اندازه‌هایت را باز کن";
  T.fa.body_info = "راهنما";
  T.fa.body_fat = "چربی بدن";
  T.fa.body_muscle = "توده عضلانی";
  T.fa.body_water = "آب بدن";
  T.fa.body_visceral = "چربی احشایی";
  T.fa.body_bmr = "سوخت‌وساز";
  T.fa.body_no_sheet = "برگه InBody نداری؟ **قد، وزن و سنت را وارد کن**، بقیه را اپ حساب می‌کند.";
  T.fa.body_measures = "اندازه‌ها";
  T.fa.body_cm = "سانتی‌متر";
  T.fa.body_chest = "سینه";
  T.fa.body_waist = "کمر";
  T.fa.body_hips = "باسن";
  T.fa.body_arm = "بازو";
  T.fa.body_thigh = "ران";
  T.fa.body_add = "اندازه‌گیری جدید";
  T.fa.body_last_reading = "آخرین اندازه‌گیری";
  T.fa.body_no_reading = "هنوز اندازه‌گیری نیست";
  T.fa.body_kg = "کیلوگرم";
  T.fa.body_level = "سطح";
  T.fa.body_kcal_day = "کیلوکالری / روز";
  T.fa.body_up = "بالا";
  T.fa.body_down = "پایین";
  T.fa.body_vs_prev = "نسبت به قبلی";
  T.fa.body_guide_title = "راهنما";
  T.fa.body_guide_sub = "هر چیزی که برای درست وارد کردن اعدادت لازم است.";
  T.fa.body_guide_770s = "صفحه در بالا، دستگیره‌ها و سکویی با دو صفحه پا. برگه کامل را همین می‌دهد.";
  T.fa.body_guide_same = "همین تحلیل از این‌ها هم درمی‌آید";
  T.fa.body_guide_970s = "کامل‌ترین تحلیل";
  T.fa.body_guide_570 = "رایج‌ترین در باشگاه‌ها";
  T.fa.body_guide_270s = "چاپ هم می‌کند";
  T.fa.body_guide_points = "۸ نقطه (دو دست، دو پا) را لمس می‌کند و تحلیل کامل می‌دهد";
  T.fa.body_guide_credit = "عکس دستگاه‌ها از سایت InBody";
  T.fa.body_guide_good = "دستگاه‌هایی که می‌شود رویشان حساب کرد";
  T.fa.body_guide_good_body = "970S / 770S / 570 / 270S در باشگاه‌ها و مراکز تحلیل هستند، با چند فرکانس اندازه می‌گیرند و برگه تحلیل کامل می‌دهند.";
  T.fa.body_guide_bad = "چه چیزی دقیق نیست";
  T.fa.body_guide_bad_body = "دستگاه‌های داروخانه: فقط رویشان می‌ایستی. یک فرکانس از پاها وزن و درصدی تقریبی می‌دهد، نه تحلیل؛ و تغییرهای کوچک دیده نمی‌شود.";
  T.fa.body_guide_how = "چطور استفاده کنم";
  T.fa.body_guide_step1 = "روی دستگاه InBody اندازه‌گیری کن";
  T.fa.body_guide_step2 = "اعداد برگه را در خانه‌های خودش وارد کن";
  T.fa.body_new_title = "اندازه‌گیری جدید";
  T.fa.body_new_hint_title = "برگه InBody نداری؟ مشکلی نیست";
  T.fa.body_new_hint_body = "قد، وزن، سن و اندازه‌هایت را وارد می‌کنی و اپ بقیه را حساب می‌کند. اگر روی دستگاه InBody اندازه گرفتی، اعداد برگه را در خانه‌های خودش وارد کن.";
  T.fa.body_date = "تاریخ";
  T.fa.body_weight = "وزن";
  T.fa.body_height = "قد";
  T.fa.body_age = "سن";
  T.fa.body_year = "سال";
  T.fa.body_save = "ذخیره اندازه‌گیری";
  T.fa.body_saved = "اندازه‌گیری ذخیره شد";
  T.fa.body_err_weight = "اول وزنت را بنویس";
  T.fa.body_err_height = "قد باید بین ۱۰۰ و ۲۳۰ سانتی‌متر باشد";
  T.fa.body_err_age = "سن باید بین ۱۰ و ۱۰۰ باشد";
  T.fa.home_body = "بدن شما";
  T.fa.home_body_sub = "اندازه‌ها و تحلیل InBody";
  T.ja.body_title = "からだ";
  T.ja.body_open = "からだとサイズを開く";
  T.ja.body_info = "ガイド";
  T.ja.body_fat = "体脂肪";
  T.ja.body_muscle = "筋肉量";
  T.ja.body_water = "体水分";
  T.ja.body_visceral = "内臓脂肪";
  T.ja.body_bmr = "消費カロリー";
  T.ja.body_no_sheet = "InBodyの紙がない？**身長・体重・年齢を入れる**と、残りはアプリが計算します。";
  T.ja.body_measures = "サイズ";
  T.ja.body_cm = "cm";
  T.ja.body_chest = "胸囲";
  T.ja.body_waist = "ウエスト";
  T.ja.body_hips = "ヒップ";
  T.ja.body_arm = "腕";
  T.ja.body_thigh = "太もも";
  T.ja.body_add = "新しい測定";
  T.ja.body_last_reading = "前回の測定";
  T.ja.body_no_reading = "まだ測定がありません";
  T.ja.body_kg = "kg";
  T.ja.body_level = "レベル";
  T.ja.body_kcal_day = "kcal / 日";
  T.ja.body_up = "増";
  T.ja.body_down = "減";
  T.ja.body_vs_prev = "前回と比べて";
  T.ja.body_guide_title = "ガイド";
  T.ja.body_guide_sub = "数字を正しく入れるために必要なこと。";
  T.ja.body_guide_770s = "上に画面、手のグリップ、足を置く板が2枚ある台。これが紙の結果を全部出します。";
  T.ja.body_guide_same = "同じ分析が出るのは";
  T.ja.body_guide_970s = "いちばん詳しい分析";
  T.ja.body_guide_570 = "ジムでいちばん多い";
  T.ja.body_guide_270s = "これも印刷できます";
  T.ja.body_guide_points = "8点（両手・両足）に触れて、完全な分析を出します";
  T.ja.body_guide_credit = "機器の写真はInBodyのサイトより";
  T.ja.body_guide_good = "信頼できる機器";
  T.ja.body_guide_good_body = "970S / 770S / 570 / 270S はジムや分析センターにあり、どれも複数の周波数で測り、分析シートを印刷します。";
  T.ja.body_guide_bad = "正確ではないもの";
  T.ja.body_guide_bad_body = "薬局の機器：乗るだけです。足からの1周波数では体重とおおよその割合しか出ず、分析ではなく、小さな変化は見えません。";
  T.ja.body_guide_how = "使い方";
  T.ja.body_guide_step1 = "InBodyの機器で測る";
  T.ja.body_guide_step2 = "紙の数字をそれぞれの欄に入れる";
  T.ja.body_new_title = "新しい測定";
  T.ja.body_new_hint_title = "InBodyの紙がない？大丈夫";
  T.ja.body_new_hint_body = "身長・体重・年齢・サイズを入れると、残りはアプリが計算します。InBodyの機器で測ったなら、紙の数字をそれぞれの欄に入れてください。";
  T.ja.body_date = "日付";
  T.ja.body_weight = "体重";
  T.ja.body_height = "身長";
  T.ja.body_age = "年齢";
  T.ja.body_year = "歳";
  T.ja.body_save = "測定を保存";
  T.ja.body_saved = "測定を保存しました";
  T.ja.body_err_weight = "先に体重を入れてください";
  T.ja.body_err_height = "身長は100〜230cmの範囲で";
  T.ja.body_err_age = "年齢は10〜100の範囲で";
  T.ja.home_body = "からだ";
  T.ja.home_body_sub = "サイズとInBodyの分析";
  T.zh.body_title = "身体";
  T.zh.body_open = "打开身体和围度";
  T.zh.body_info = "说明";
  T.zh.body_fat = "体脂";
  T.zh.body_muscle = "肌肉量";
  T.zh.body_water = "体水分";
  T.zh.body_visceral = "内脏脂肪";
  T.zh.body_bmr = "基础代谢";
  T.zh.body_no_sheet = "没有 InBody 报告？**输入身高、体重和年龄**，其余由应用计算。";
  T.zh.body_measures = "围度";
  T.zh.body_cm = "厘米";
  T.zh.body_chest = "胸围";
  T.zh.body_waist = "腰围";
  T.zh.body_hips = "臀围";
  T.zh.body_arm = "手臂";
  T.zh.body_thigh = "大腿";
  T.zh.body_add = "新记录";
  T.zh.body_last_reading = "上次记录";
  T.zh.body_no_reading = "还没有记录";
  T.zh.body_kg = "公斤";
  T.zh.body_level = "级";
  T.zh.body_kcal_day = "千卡 / 天";
  T.zh.body_up = "上升";
  T.zh.body_down = "下降";
  T.zh.body_vs_prev = "比上次";
  T.zh.body_guide_title = "说明";
  T.zh.body_guide_sub = "把数字填对需要的全部内容。";
  T.zh.body_guide_770s = "上面是屏幕，有手握把手，脚下两块踏板。它能打印完整报告。";
  T.zh.body_guide_same = "同样的分析也出自";
  T.zh.body_guide_970s = "最全面的分析";
  T.zh.body_guide_570 = "健身房最常见";
  T.zh.body_guide_270s = "也能打印";
  T.zh.body_guide_points = "接触 8 个点（双手双脚），给出完整分析";
  T.zh.body_guide_credit = "设备照片来自 InBody 官网";
  T.zh.body_guide_good = "可以信赖的设备";
  T.zh.body_guide_good_body = "970S / 770S / 570 / 270S 在健身房和分析中心都有，都用多频率测量并打印完整分析单。";
  T.zh.body_guide_bad = "不准确的是什么";
  T.zh.body_guide_bad_body = "药店里的设备：只是站上去。脚部单频率只能给体重和大概的百分比，不是分析，小的变化看不出来。";
  T.zh.body_guide_how = "怎么用";
  T.zh.body_guide_step1 = "在 InBody 设备上测量";
  T.zh.body_guide_step2 = "把报告上的数字填进各自的框";
  T.zh.body_new_title = "新记录";
  T.zh.body_new_hint_title = "没有 InBody 报告？没问题";
  T.zh.body_new_hint_body = "你输入身高、体重、年龄和围度，其余由应用计算。如果在 InBody 设备上测过，就把报告上的数字填进各自的框。";
  T.zh.body_date = "日期";
  T.zh.body_weight = "体重";
  T.zh.body_height = "身高";
  T.zh.body_age = "年龄";
  T.zh.body_year = "岁";
  T.zh.body_save = "保存记录";
  T.zh.body_saved = "记录已保存";
  T.zh.body_err_weight = "先填体重";
  T.zh.body_err_height = "身高要在 100 到 230 厘米之间";
  T.zh.body_err_age = "年龄要在 10 到 100 之间";
  T.zh.home_body = "你的身体";
  T.zh.home_body_sub = "围度和 InBody 分析";
  T.ko.body_title = "몸";
  T.ko.body_open = "몸과 치수 열기";
  T.ko.body_info = "안내";
  T.ko.body_fat = "체지방";
  T.ko.body_muscle = "골격근량";
  T.ko.body_water = "체수분";
  T.ko.body_visceral = "내장지방";
  T.ko.body_bmr = "소모 칼로리";
  T.ko.body_no_sheet = "InBody 결과지가 없나요? **키, 몸무게, 나이를 넣으면** 나머지는 앱이 계산합니다.";
  T.ko.body_measures = "치수";
  T.ko.body_cm = "cm";
  T.ko.body_chest = "가슴";
  T.ko.body_waist = "허리";
  T.ko.body_hips = "엉덩이";
  T.ko.body_arm = "팔";
  T.ko.body_thigh = "허벅지";
  T.ko.body_add = "새 측정";
  T.ko.body_last_reading = "마지막 측정";
  T.ko.body_no_reading = "아직 측정이 없습니다";
  T.ko.body_kg = "kg";
  T.ko.body_level = "단계";
  T.ko.body_kcal_day = "kcal / 일";
  T.ko.body_up = "증가";
  T.ko.body_down = "감소";
  T.ko.body_vs_prev = "이전보다";
  T.ko.body_guide_title = "안내";
  T.ko.body_guide_sub = "숫자를 제대로 넣는 데 필요한 모든 것.";
  T.ko.body_guide_770s = "위에 화면, 손잡이, 발판 두 개가 있는 플랫폼. 전체 결과지를 뽑는 장비입니다.";
  T.ko.body_guide_same = "같은 분석이 나오는 장비";
  T.ko.body_guide_970s = "가장 자세한 분석";
  T.ko.body_guide_570 = "헬스장에서 가장 흔함";
  T.ko.body_guide_270s = "이것도 출력됩니다";
  T.ko.body_guide_points = "8개 지점(양손, 양발)에 닿아 전체 분석을 냅니다";
  T.ko.body_guide_credit = "장비 사진은 InBody 사이트에서";
  T.ko.body_guide_good = "믿을 수 있는 장비";
  T.ko.body_guide_good_body = "970S / 770S / 570 / 270S는 헬스장과 분석 센터에 있고, 모두 여러 주파수로 측정하며 전체 분석지를 출력합니다.";
  T.ko.body_guide_bad = "정확하지 않은 것";
  T.ko.body_guide_bad_body = "약국의 장비: 그냥 올라가기만 합니다. 발로 하는 한 주파수는 몸무게와 대략적인 비율만 주고 분석이 아니며, 작은 변화는 보이지 않습니다.";
  T.ko.body_guide_how = "사용 방법";
  T.ko.body_guide_step1 = "InBody 장비에서 측정하기";
  T.ko.body_guide_step2 = "결과지 숫자를 각 칸에 넣기";
  T.ko.body_new_title = "새 측정";
  T.ko.body_new_hint_title = "InBody 결과지가 없나요? 괜찮습니다";
  T.ko.body_new_hint_body = "키, 몸무게, 나이, 치수를 넣으면 나머지는 앱이 계산합니다. InBody 장비에서 쟀다면 결과지 숫자를 각 칸에 넣으세요.";
  T.ko.body_date = "날짜";
  T.ko.body_weight = "몸무게";
  T.ko.body_height = "키";
  T.ko.body_age = "나이";
  T.ko.body_year = "세";
  T.ko.body_save = "측정 저장";
  T.ko.body_saved = "측정을 저장했습니다";
  T.ko.body_err_weight = "먼저 몸무게를 넣어 주세요";
  T.ko.body_err_height = "키는 100~230cm 사이여야 합니다";
  T.ko.body_err_age = "나이는 10~100 사이여야 합니다";
  T.ko.home_body = "내 몸";
  T.ko.home_body_sub = "치수와 InBody 분석";
  T.ru.body_title = "Тело";
  T.ru.body_open = "Открыть тело и замеры";
  T.ru.body_info = "Подсказки";
  T.ru.body_fat = "Жир";
  T.ru.body_muscle = "Мышцы";
  T.ru.body_water = "Вода в теле";
  T.ru.body_visceral = "Висцеральный жир";
  T.ru.body_bmr = "Расход";
  T.ru.body_no_sheet = "Нет листа InBody? **Введи рост, вес и возраст**, остальное приложение посчитает.";
  T.ru.body_measures = "Замеры";
  T.ru.body_cm = "см";
  T.ru.body_chest = "Грудь";
  T.ru.body_waist = "Талия";
  T.ru.body_hips = "Бёдра";
  T.ru.body_arm = "Рука";
  T.ru.body_thigh = "Бедро";
  T.ru.body_add = "Новый замер";
  T.ru.body_last_reading = "Последний замер";
  T.ru.body_no_reading = "Замеров пока нет";
  T.ru.body_kg = "кг";
  T.ru.body_level = "уровень";
  T.ru.body_kcal_day = "ккал / день";
  T.ru.body_up = "выше";
  T.ru.body_down = "ниже";
  T.ru.body_vs_prev = "к прошлому";
  T.ru.body_guide_title = "Подсказки";
  T.ru.body_guide_sub = "Всё, чтобы ввести свои цифры правильно.";
  T.ru.body_guide_770s = "Экран сверху, рукоятки и платформа с двумя площадками для стоп. Именно он печатает полный лист.";
  T.ru.body_guide_same = "Такой же анализ выдаёт";
  T.ru.body_guide_970s = "Самый полный анализ";
  T.ru.body_guide_570 = "Самый частый в залах";
  T.ru.body_guide_270s = "Тоже печатает";
  T.ru.body_guide_points = "Касается 8 точек (две руки, две стопы) и выдаёт полный анализ";
  T.ru.body_guide_credit = "Фото приборов с сайта InBody";
  T.ru.body_guide_good = "Приборы, на которые можно опираться";
  T.ru.body_guide_good_body = "970S / 770S / 570 / 270S есть в залах и центрах анализа, все меряют на нескольких частотах и печатают полный лист.";
  T.ru.body_guide_bad = "Что неточно";
  T.ru.body_guide_bad_body = "Приборы в аптеках: на них только встаёшь. Одна частота через стопы даёт вес и примерный процент, а не анализ, и небольшие изменения не видны.";
  T.ru.body_guide_how = "Как пользоваться";
  T.ru.body_guide_step1 = "Сделай замер на приборе InBody";
  T.ru.body_guide_step2 = "Введи цифры с листа в их поля";
  T.ru.body_new_title = "Новый замер";
  T.ru.body_new_hint_title = "Нет листа InBody? Не беда";
  T.ru.body_new_hint_body = "Вводишь рост, вес, возраст и замеры, остальное приложение посчитает. Если мерили на приборе InBody, введи цифры с листа в их поля.";
  T.ru.body_date = "Дата";
  T.ru.body_weight = "Вес";
  T.ru.body_height = "Рост";
  T.ru.body_age = "Возраст";
  T.ru.body_year = "лет";
  T.ru.body_save = "Сохранить замер";
  T.ru.body_saved = "Замер сохранён";
  T.ru.body_err_weight = "Сначала введи вес";
  T.ru.body_err_height = "Рост должен быть от 100 до 230 см";
  T.ru.body_err_age = "Возраст должен быть от 10 до 100";
  T.ru.home_body = "Твоё тело";
  T.ru.home_body_sub = "Замеры и анализ InBody";
  T.ar.body_open_f = "افتحي جسمك وقياساتك";
  T.ar.body_no_sheet_f = "مفيش تحليل InBody؟ **دخلي الطول والوزن والسن** والتطبيق يحسب الباقي.";
  T.ar.body_new_hint_body_f = "هتدخلي طولك ووزنك وعمرك ومقاساتك والتطبيق يحسب الباقي. ولو عملتي قياس على جهاز InBody، دخلي أرقام الورقة في خاناتها.";
  T.ar.body_guide_step1_f = "اعملي القياس على جهاز InBody";
  T.ar.body_guide_step2_f = "دخلي الأرقام اللي في الورقة في خاناتها";
  T.ar.body_err_weight_f = "اكتبي الوزن صح الأول";
  T.ar.body_err_height_f = "الطول لازم يكون بين 100 و230 سم";
  T.ar.body_err_age_f = "السن لازم يكون بين 10 و100";

  T.ar.home_body = "جسمك";
  T.ar.home_body_sub = "القياسات وتحليل InBody";
  T.ar.close = "إغلاق";
  T.en.close = "Close";
  T.de.close = "Schließen";
  T.fr.close = "Fermer";
  T.es.close = "Cerrar";
  T.it.close = "Chiudi";
  T.nl.close = "Sluiten";
  T.tr.close = "Kapat";
  T.fa.close = "بستن";
  T.ja.close = "閉じる";
  T.zh.close = "关闭";
  T.ko.close = "닫기";
  T.ru.close = "Закрыть";

  /* ---- 0.3.56: measured or estimated, said out loud ---- */
  T.ar.body_est_tag = "تقديري";
  T.ar.body_est_legend = "«تقديري» معناه إن الرقم محسوب على التطبيق من الطول والوزن والسن، مش مقروء من جهاز InBody.";
  T.en.body_est_tag = "Estimated";
  T.en.body_est_legend = "“Estimated” means the app worked the number out from your height, weight and age, not from an InBody device.";
  T.de.body_est_tag = "Geschätzt";
  T.de.body_est_legend = "„Geschätzt“ heißt: Die App hat den Wert aus Größe, Gewicht und Alter berechnet, nicht von einem InBody-Gerät gelesen.";
  T.fr.body_est_tag = "Estimé";
  T.fr.body_est_legend = "« Estimé » veut dire que l'app a calculé le chiffre à partir de ta taille, ton poids et ton âge, pas depuis un appareil InBody.";
  T.es.body_est_tag = "Estimado";
  T.es.body_est_legend = "«Estimado» significa que la app calculó el número con tu altura, tu peso y tu edad, no con un equipo InBody.";
  T.it.body_est_tag = "Stimato";
  T.it.body_est_legend = "«Stimato» significa che l'app ha calcolato il numero da altezza, peso ed età, non da un apparecchio InBody.";
  T.nl.body_est_tag = "Geschat";
  T.nl.body_est_legend = "‘Geschat’ betekent dat de app het getal uit je lengte, gewicht en leeftijd heeft berekend, niet van een InBody-apparaat.";
  T.tr.body_est_tag = "Tahmini";
  T.tr.body_est_legend = "“Tahmini”, sayıyı uygulamanın boy, kilo ve yaştan hesapladığı anlamına gelir; InBody cihazından okunmadı.";
  T.fa.body_est_tag = "تقریبی";
  T.fa.body_est_legend = "«تقریبی» یعنی اپ عدد را از قد، وزن و سن حساب کرده، نه از دستگاه InBody.";
  T.ja.body_est_tag = "推定";
  T.ja.body_est_legend = "「推定」は、その数値をInBodyの機器ではなく、身長・体重・年齢からアプリが計算したという意味です。";
  T.zh.body_est_tag = "估算";
  T.zh.body_est_legend = "“估算”表示这个数字是应用根据身高、体重和年龄算出来的，不是从 InBody 设备读到的。";
  T.ko.body_est_tag = "추정";
  T.ko.body_est_legend = "‘추정’은 그 숫자를 InBody 장비가 아니라 키, 몸무게, 나이로 앱이 계산했다는 뜻입니다.";
  T.ru.body_est_tag = "Расчёт";
  T.ru.body_est_legend = "«Расчёт» значит, что приложение вычислило число из роста, веса и возраста, а не считало с прибора InBody.";

  /* ---- 0.3.57: the measuring guide (mockups 4 and 5) ---- */
  T.ar.measure_open_title = "إزاي تقيس بالمازورة";
  T.ar.measure_open_body = "النقط الخمسة على الصورة، والمازورة تلف إزاي.";
  T.ar.measure_p1 = "أعرض نقطة عند خط الحلمة";
  T.ar.measure_p2_m = "عند السرة بعد الزفير العادي";
  T.ar.measure_p2_f = "أنخف نقطة، فوق السرة";
  T.ar.measure_p3 = "أعرض نقطة، والرجلين مع بعض";
  T.ar.measure_p4 = "نص المسافة بين الكتف والكوع، والذراع مرتخي";
  T.ar.measure_p5 = "نص المسافة بين الأرداف والركبة";
  T.ar.measure_tag_waist = "أدنى نقطة";
  T.ar.measure_tag_hips = "أعرض نقطة";
  T.ar.measure_tape_title = "المازورة";
  T.ar.measure_tape_body = "شريط قياس مرن بيلف جوانب المنطقة — مش مسطرة على الوش ولا الضهر.";
  T.ar.measure_how_title = "القياس إزاي";
  T.ar.measure_how_1 = "الشريط بيلف لفة كاملة حوالين المنطقة ويقيس محيطها.";
  T.ar.measure_how_2 = "مفروض مش مشدود: لازق على الجلد من غير شد، عشان ما يضغطش على اللحم ويطلع الرقم أصغر من الحقيقة.";
  T.ar.measure_how_3 = "اللفة معدولة: نفس الارتفاع قدام وورا، مش مايلة.";
  T.ar.measure_foot = "قيس مرتين وخد المتوسط · نفس الناحية كل مرة · الصبح على الريق.";
  T.en.measure_open_title = "How to measure with the tape";
  T.en.measure_open_body = "The five points on the photo, and how the tape goes round.";
  T.en.measure_p1 = "Widest point at the nipple line";
  T.en.measure_p2_m = "At the navel, after a normal exhale";
  T.en.measure_p2_f = "Lowest point, above the navel";
  T.en.measure_p3 = "Widest point, feet together";
  T.en.measure_p4 = "Halfway between shoulder and elbow, arm relaxed";
  T.en.measure_p5 = "Halfway between hip and knee";
  T.en.measure_tag_waist = "Lowest point";
  T.en.measure_tag_hips = "Widest point";
  T.en.measure_tape_title = "The tape";
  T.en.measure_tape_body = "A soft tape that wraps right round the area, not a ruler across the front or the back.";
  T.en.measure_how_title = "How to measure";
  T.en.measure_how_1 = "The tape goes all the way round the area and reads its circumference.";
  T.en.measure_how_2 = "Not pulled tight: it rests on the skin with no stretch, so it does not squeeze the flesh and read under the truth.";
  T.en.measure_how_3 = "Level: the same height at the front and the back, not tilted.";
  T.en.measure_foot = "Measure twice and take the average · same side each time · in the morning, before eating.";
  T.de.measure_open_title = "Messen mit dem Maßband";
  T.de.measure_open_body = "Die fünf Punkte auf dem Foto und wie das Band läuft.";
  T.de.measure_p1 = "Breiteste Stelle auf Höhe der Brustwarzen";
  T.de.measure_p2_m = "Am Bauchnabel, nach normalem Ausatmen";
  T.de.measure_p2_f = "Tiefste Stelle, über dem Bauchnabel";
  T.de.measure_p3 = "Breiteste Stelle, Füße zusammen";
  T.de.measure_p4 = "Hälfte zwischen Schulter und Ellbogen, Arm entspannt";
  T.de.measure_p5 = "Hälfte zwischen Hüfte und Knie";
  T.de.measure_tag_waist = "Tiefste Stelle";
  T.de.measure_tag_hips = "Breiteste Stelle";
  T.de.measure_tape_title = "Das Maßband";
  T.de.measure_tape_body = "Ein weiches Maßband, das ganz um die Stelle läuft, kein Lineal über vorn oder hinten.";
  T.de.measure_how_title = "So wird gemessen";
  T.de.measure_how_1 = "Das Band läuft einmal ganz um die Stelle und misst den Umfang.";
  T.de.measure_how_2 = "Nicht stramm: es liegt ohne Zug auf der Haut, damit es das Fleisch nicht eindrückt und weniger anzeigt, als es ist.";
  T.de.measure_how_3 = "Waagerecht: vorn und hinten gleich hoch, nicht schief.";
  T.de.measure_foot = "Zweimal messen und den Mittelwert nehmen · immer dieselbe Seite · morgens, vor dem Essen.";
  T.fr.measure_open_title = "Mesurer au mètre ruban";
  T.fr.measure_open_body = "Les cinq points sur la photo, et comment le ruban fait le tour.";
  T.fr.measure_p1 = "Point le plus large, à hauteur des tétons";
  T.fr.measure_p2_m = "Au nombril, après une expiration normale";
  T.fr.measure_p2_f = "Point le plus bas, au-dessus du nombril";
  T.fr.measure_p3 = "Point le plus large, pieds joints";
  T.fr.measure_p4 = "À mi-chemin entre l'épaule et le coude, bras relâché";
  T.fr.measure_p5 = "À mi-chemin entre la hanche et le genou";
  T.fr.measure_tag_waist = "Point le plus bas";
  T.fr.measure_tag_hips = "Point le plus large";
  T.fr.measure_tape_title = "Le mètre ruban";
  T.fr.measure_tape_body = "Un mètre souple qui fait le tour de la zone, pas une règle posée devant ou derrière.";
  T.fr.measure_how_title = "Comment mesurer";
  T.fr.measure_how_1 = "Le ruban fait un tour complet autour de la zone et mesure son tour.";
  T.fr.measure_how_2 = "Pas serré : il reste sur la peau sans tendre, pour ne pas écraser la chair et lire moins que la vérité.";
  T.fr.measure_how_3 = "Bien à l'horizontale : même hauteur devant et derrière, pas de biais.";
  T.fr.measure_foot = "Mesure deux fois et prends la moyenne · toujours le même côté · le matin, à jeun.";
  T.it.measure_open_title = "Misurare col metro da sarta";
  T.it.measure_open_body = "I cinque punti sulla foto e come gira il metro.";
  T.it.measure_p1 = "Punto più largo all'altezza dei capezzoli";
  T.it.measure_p2_m = "All'ombelico, dopo un'espirazione normale";
  T.it.measure_p2_f = "Punto più basso, sopra l'ombelico";
  T.it.measure_p3 = "Punto più largo, piedi uniti";
  T.it.measure_p4 = "A metà tra spalla e gomito, braccio rilassato";
  T.it.measure_p5 = "A metà tra anca e ginocchio";
  T.it.measure_tag_waist = "Punto più basso";
  T.it.measure_tag_hips = "Punto più largo";
  T.it.measure_tape_title = "Il metro";
  T.it.measure_tape_body = "Un metro morbido che gira intorno alla zona, non un righello sul davanti o sul dietro.";
  T.it.measure_how_title = "Come si misura";
  T.it.measure_how_1 = "Il metro fa un giro completo intorno alla zona e ne misura la circonferenza.";
  T.it.measure_how_2 = "Non tirato: sta sulla pelle senza tendere, così non schiaccia la carne e non segna meno del vero.";
  T.it.measure_how_3 = "In bolla: stessa altezza davanti e dietro, non storto.";
  T.it.measure_foot = "Misura due volte e prendi la media · sempre lo stesso lato · la mattina, a digiuno.";
  T.es.measure_open_title = "Medir con la cinta métrica";
  T.es.measure_open_body = "Los cinco puntos en la foto y cómo da la vuelta la cinta.";
  T.es.measure_p1 = "Punto más ancho a la altura de los pezones";
  T.es.measure_p2_m = "En el ombligo, después de espirar normal";
  T.es.measure_p2_f = "Punto más bajo, por encima del ombligo";
  T.es.measure_p3 = "Punto más ancho, pies juntos";
  T.es.measure_p4 = "A mitad entre hombro y codo, brazo relajado";
  T.es.measure_p5 = "A mitad entre cadera y rodilla";
  T.es.measure_tag_waist = "Punto más bajo";
  T.es.measure_tag_hips = "Punto más ancho";
  T.es.measure_tape_title = "La cinta";
  T.es.measure_tape_body = "Una cinta blanda que da la vuelta a la zona, no una regla por delante ni por detrás.";
  T.es.measure_how_title = "Cómo se mide";
  T.es.measure_how_1 = "La cinta da una vuelta completa alrededor de la zona y mide su contorno.";
  T.es.measure_how_2 = "Sin apretar: se apoya en la piel sin tensar, para no hundir la carne y leer menos de lo real.";
  T.es.measure_how_3 = "Nivelada: a la misma altura delante y detrás, sin inclinarse.";
  T.es.measure_foot = "Mide dos veces y toma la media · el mismo lado cada vez · por la mañana, en ayunas.";
  T.nl.measure_open_title = "Meten met het meetlint";
  T.nl.measure_open_body = "De vijf punten op de foto en hoe het lint eromheen gaat.";
  T.nl.measure_p1 = "Breedste punt op tepelhoogte";
  T.nl.measure_p2_m = "Bij de navel, na gewoon uitademen";
  T.nl.measure_p2_f = "Laagste punt, boven de navel";
  T.nl.measure_p3 = "Breedste punt, voeten bij elkaar";
  T.nl.measure_p4 = "Halverwege schouder en elleboog, arm ontspannen";
  T.nl.measure_p5 = "Halverwege heup en knie";
  T.nl.measure_tag_waist = "Laagste punt";
  T.nl.measure_tag_hips = "Breedste punt";
  T.nl.measure_tape_title = "Het lint";
  T.nl.measure_tape_body = "Een soepel lint dat om de plek heen gaat, geen liniaal over de voorkant of de achterkant.";
  T.nl.measure_how_title = "Hoe je meet";
  T.nl.measure_how_1 = "Het lint gaat helemaal rond de plek en meet de omtrek.";
  T.nl.measure_how_2 = "Niet strak: het ligt op de huid zonder te trekken, zodat het het vlees niet indrukt en lager meet dan het echt is.";
  T.nl.measure_how_3 = "Waterpas: voor en achter even hoog, niet scheef.";
  T.nl.measure_foot = "Meet twee keer en neem het gemiddelde · elke keer dezelfde kant · 's ochtends, voor het eten.";
  T.tr.measure_open_title = "Mezura ile nasıl ölçülür";
  T.tr.measure_open_body = "Fotoğraftaki beş nokta ve mezuranın nasıl dolandığı.";
  T.tr.measure_p1 = "Meme ucu hizasında en geniş nokta";
  T.tr.measure_p2_m = "Göbekte, normal nefes verdikten sonra";
  T.tr.measure_p2_f = "En alt nokta, göbeğin üstünde";
  T.tr.measure_p3 = "En geniş nokta, ayaklar birleşik";
  T.tr.measure_p4 = "Omuz ile dirsek arasının ortası, kol gevşek";
  T.tr.measure_p5 = "Kalça ile diz arasının ortası";
  T.tr.measure_tag_waist = "En alt nokta";
  T.tr.measure_tag_hips = "En geniş nokta";
  T.tr.measure_tape_title = "Mezura";
  T.tr.measure_tape_body = "Bölgenin çevresini dolanan esnek bir şerit, öne ya da arkaya konan bir cetvel değil.";
  T.tr.measure_how_title = "Nasıl ölçülür";
  T.tr.measure_how_1 = "Şerit bölgenin çevresini tam bir tur dolanır ve çevresini ölçer.";
  T.tr.measure_how_2 = "Sıkı değil: cilde sıfır baskıyla oturur, eti sıkıştırıp olduğundan küçük göstermez.";
  T.tr.measure_how_3 = "Düz: önde ve arkada aynı yükseklikte, eğik değil.";
  T.tr.measure_foot = "İki kez ölç ve ortalamasını al · her seferinde aynı taraf · sabah, aç karnına.";
  T.zh.measure_open_title = "怎么用软尺量";
  T.zh.measure_open_body = "照片上的五个点，还有软尺怎么绕。";
  T.zh.measure_p1 = "乳头线最宽处";
  T.zh.measure_p2_m = "肚脐处，正常呼气后";
  T.zh.measure_p2_f = "最低点，肚脐上方";
  T.zh.measure_p3 = "最宽处，双脚并拢";
  T.zh.measure_p4 = "肩到肘的一半，手臂放松";
  T.zh.measure_p5 = "髋到膝的一半";
  T.zh.measure_tag_waist = "最低点";
  T.zh.measure_tag_hips = "最宽处";
  T.zh.measure_tape_title = "软尺";
  T.zh.measure_tape_body = "一条能绕过整个部位的软尺，不是贴在前面或后面的直尺。";
  T.zh.measure_how_title = "怎么量";
  T.zh.measure_how_1 = "软尺绕部位整整一圈，量的是周长。";
  T.zh.measure_how_2 = "不要勒紧：贴着皮肤不拉伸，免得压住肉，量出来比实际小。";
  T.zh.measure_how_3 = "保持水平：前后一样高，不要歪。";
  T.zh.measure_foot = "量两次取平均 · 每次同一边 · 早上空腹量。";
  T.ja.measure_open_title = "メジャーでの測り方";
  T.ja.measure_open_body = "写真の5つのポイントと、メジャーの巻き方。";
  T.ja.measure_p1 = "乳首ラインの最も広いところ";
  T.ja.measure_p2_m = "へそ、普通に息を吐いたあと";
  T.ja.measure_p2_f = "最も低いところ、へその上";
  T.ja.measure_p3 = "最も広いところ、両足をそろえて";
  T.ja.measure_p4 = "肩とひじの中間、腕はリラックス";
  T.ja.measure_p5 = "股関節とひざの中間";
  T.ja.measure_tag_waist = "最も低いところ";
  T.ja.measure_tag_hips = "最も広いところ";
  T.ja.measure_tape_title = "メジャー";
  T.ja.measure_tape_body = "部位をぐるりと巻く柔らかいメジャー。前や後ろに当てる定規ではありません。";
  T.ja.measure_how_title = "測り方";
  T.ja.measure_how_1 = "メジャーを部位に一周巻いて、周囲の長さを測ります。";
  T.ja.measure_how_2 = "締めつけない：肌に当てるだけで引っぱらず、肉を押して実際より小さく出ないように。";
  T.ja.measure_how_3 = "水平に：前も後ろも同じ高さ、傾けない。";
  T.ja.measure_foot = "2回測って平均を取る · 毎回同じ側 · 朝、食事の前に。";
  T.fa.measure_open_title = "اندازه‌گیری با متر پارچه‌ای";
  T.fa.measure_open_body = "پنج نقطه روی عکس و اینکه متر چطور دور بدن می‌گردد.";
  T.fa.measure_p1 = "پهن‌ترین نقطه در خط نوک سینه";
  T.fa.measure_p2_m = "روی ناف، بعد از بازدم معمولی";
  T.fa.measure_p2_f = "پایین‌ترین نقطه، بالای ناف";
  T.fa.measure_p3 = "پهن‌ترین نقطه، پاها کنار هم";
  T.fa.measure_p4 = "نیمهٔ فاصلهٔ شانه تا آرنج، دست شل";
  T.fa.measure_p5 = "نیمهٔ فاصلهٔ باسن تا زانو";
  T.fa.measure_tag_waist = "پایین‌ترین نقطه";
  T.fa.measure_tag_hips = "پهن‌ترین نقطه";
  T.fa.measure_tape_title = "متر پارچه‌ای";
  T.fa.measure_tape_body = "یک نوار نرم که دور ناحیه می‌گردد، نه خط‌کش روی جلو یا پشت.";
  T.fa.measure_how_title = "چطور اندازه بگیریم";
  T.fa.measure_how_1 = "نوار یک دور کامل دور ناحیه می‌گردد و محیطش را می‌سنجد.";
  T.fa.measure_how_2 = "نه سفت: بدون کش روی پوست می‌نشیند تا گوشت را نفشارد و عدد از واقعیت کمتر نشود.";
  T.fa.measure_how_3 = "هم‌تراز: جلو و پشت هم‌ارتفاع، نه کج.";
  T.fa.measure_foot = "دو بار اندازه بگیر و میانگین بگیر · هر بار همان طرف · صبح، ناشتا.";
  T.ru.measure_open_title = "Как мерить сантиметром";
  T.ru.measure_open_body = "Пять точек на фото и как идёт сантиметр.";
  T.ru.measure_p1 = "Самое широкое место на линии сосков";
  T.ru.measure_p2_m = "На уровне пупка, после обычного выдоха";
  T.ru.measure_p2_f = "Самая низкая точка, выше пупка";
  T.ru.measure_p3 = "Самое широкое место, ноги вместе";
  T.ru.measure_p4 = "Середина между плечом и локтем, рука расслаблена";
  T.ru.measure_p5 = "Середина между бедром и коленом";
  T.ru.measure_tag_waist = "Самая низкая точка";
  T.ru.measure_tag_hips = "Самое широкое место";
  T.ru.measure_tape_title = "Сантиметр";
  T.ru.measure_tape_body = "Мягкая лента, которая обхватывает место кругом, а не линейка спереди или сзади.";
  T.ru.measure_how_title = "Как мерить";
  T.ru.measure_how_1 = "Лента делает полный круг вокруг места и измеряет обхват.";
  T.ru.measure_how_2 = "Не в натяг: лежит на коже без натяжения, чтобы не вдавить тело и не показать меньше правды.";
  T.ru.measure_how_3 = "Ровно: одинаковая высота спереди и сзади, без наклона.";
  T.ru.measure_foot = "Измерь дважды и возьми среднее · каждый раз та же сторона · утром, натощак.";
})(window);
