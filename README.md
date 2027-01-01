
 
 

# APEX

تطبيق التمرين بتاعك: تمرين، أكل، وتقدّم في مكان واحد.

APEX تطبيق O.M.H الشخصي، ومش متاح على Google Play. كل نسخة بتتنزّل من هنا مباشرة.

## آخر إصدار

آخر نسخة هي **0.3.63**. نزّل الـ APK من صفحة [Releases](../../releases/latest)، افتح الملف، واضغط تثبيت. لو التطبيق متثبت عندك، التحديث بيتثبت فوق القديم من غير حذف، وحسابك وبياناتك بيفضلوا زي ما هما.

## سجل الإصدارات

- **0.3.63**: الأرقام في التطبيق كلها بتلف لرقمها الجديد بدل ما تظهر فجأة — الوزن والدهون والعضلات والمياه والحرارة والمقاسات.
- **0.3.62**: تسجيل الخروج بقى بينضّف كل حاجة على الشاشة (البروفايل والصفحة الرئيسية وبيانات جوجل الناقصة)، والرجوع من شاشة الميعاد بيرجع للتسجيل مش لبروفايل قديم، وشاشة الميعاد بتفتح من أولها.
- **0.3.61**: ميعاد الإشعار الأسبوعي بقى بيتحدد وقت التسجيل زي الاسم والنوع، والساعة بقت ١٢ ساعة بـ ص/م، والشاشة بتفتح على الميعاد المحفوظ.
- **0.3.60**: ميعاد قياس الأسبوع: تختار اليوم والساعة والدقيقة من الإعدادات، والإشعار الأسبوعي ييجي في الميعاد ده.
- **0.3.59**: حذف الحساب بالإيميل بقى بيسأل كلمة السر ويكمّل الحذف لو التطبيق اتقفل واتفتح، بدل ما يقف. والحذف بيرجعك لشاشة الدخول وتقدر تسجّل بنفس الإيميل تاني.
- **0.3.58**: إرشادات القياس بقت على حسب الجنس اللي في حسابك: الراجل بيشوف إرشادات الراجل، والبنت بتشوف بتاعتها، وشيلنا زرار التبديل من الشاشة.
- **0.3.57**: شاشة «إزاي تقيس بالمازورة»: النقط الخمسة على الصورة، والمازورة تلف إزاي، وبدّل بين الذكر والأنثى.
- **0.3.56**: شاشة الجسم: أرقام InBody والمقاسات، قراءة جديدة، إرشادات الأجهزة، وإشعار التحديث الجديد. الأرقام المحسوبة عليها «تقديري».
- **0.3.2**: رسالة المزود مش متفعّل بقت تحت أزرار Google و Facebook وبتفضل ظاهرة، وبتتبع لغة التطبيق، وشيلنا زرار Microsoft.
- **0.3.1**: أيقونة جديدة للتطبيق.
- **0.3.0**: فحص التحديث جوه التطبيق. التطبيق بيقرا آخر إصدار من هنا، ويقولك إن في نسخة جديدة، والتحديث بيتم بضغطة واحدة.
- **0.2.0**: 13 لغة.
- **0.1.x**: أول بناء للتطبيق.

## Releases

كل نسخة ليها Release لوحده، والتاج دايمًا بالشكل \`vX.Y.Z\`، والـ APK مرفق مع كل Release.

## English

APEX is Omar's own fitness app: train, eat, progress. It is not on Google Play, and every version is downloaded straight from this repo.

Latest version: **0.3.63**. Get the APK from [Releases](../../releases/latest), open it and tap Install. An update installs over the version you already have, so your account and data stay.

History: 0.1.x first build, 0.2.0 thirteen languages, 0.3.0 the in-app update check, 0.3.1 the new launcher icon, 0.3.2 the provider notice and the two social buttons, and 0.3.56 the body screen, the new-reading form, the device guide and the rebuilt update notification, 0.3.57 the measuring guide, and 0.3.58 the guide following the account gender with no toggle, 0.3.59 the account deletion asking for the password after a restart, 0.3.60 the weekly reminder day and time picker, 0.3.61 the 12-hour clock and the weekly time set at sign-up, 0.3.62 the sign-out clean-up and the picker opening at its top, and 0.3.63 the rolling numbers.

Convention: one release per version, tag \`vX.Y.Z\`, APK attached every time.


## الكود (Source)

كل الكود اللي بيتبني منه الـ APK موجود في الريبو ده في ملف واحد مضغوط: [`APEX-0.3.2-source.zip`](APEX-0.3.2-source.zip).

- `app/` تطبيق الويب نفسه (HTML/CSS/JS + الفيديو واللوجو).
- `android/` غلاف الـ WebView: `AndroidManifest.xml`، الجافا، الأيقونات، و`build.sh`.
- `tools/` سكريبت الملف الواحد وملفات الاختبار.
- `HANDOFF.md` فيه خطوات البناء والتوقيع والاختبار بالتفصيل.

**مفتاح التوقيع مش موجود في الريبو** (ومينفعش يتحط في ريبو عام). من غيره أي بناء جديد بيتوقّع بشهادة مختلفة ومش هيتثبت فوق النسخة اللي عندك.

## Source

The full source of the current APK is in this repo as one archive: [`APEX-0.3.2-source.zip`](APEX-0.3.2-source.zip). Unzip it and read `HANDOFF.md` for the toolchain, the build and signing commands, and the test suites. The signing keystore is deliberately not committed.
