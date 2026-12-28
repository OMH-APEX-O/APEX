/* ============================================================
   APEX - legal texts (terms of use + privacy policy)
   ------------------------------------------------------------
   Two documents, each in Arabic and English. The screens read
   this table; nothing here is hard-coded in the HTML.
   Every block is {h: heading} or {p: [paragraph, ...]} or
   {list: [item, ...]}. Keep the wording plain: no promises the
   app does not keep.
   ============================================================ */
(function (global) {
  'use strict';

  var UPDATED = { ar: '21 ديسمبر 2026', en: '21 December 2026' };

  var TERMS = {
    ar: [
      { h: 'قبول الشروط' },
      { p: ['باستخدامك تطبيق APEX أو إنشاء حساب عليه، أنت موافق على الشروط دي. لو مش موافق عليها، من فضلك متستخدمش التطبيق.'] },

      { h: 'الحساب' },
      { p: ['التطبيق بيشتغل بحساب بالبريد الإلكتروني وكلمة السر، أو بحساب Google.',
             'أنت مسؤول عن كلمة السر بتاعتك وعن أي استخدام بيحصل من الحساب. لو حسّيت إن حد عرف كلمة السر، غيّرها من شاشة البروفايل على طول.',
             'لازم يكون سنك 16 سنة أو أكتر عشان تعمل حساب.'] },

      { h: 'استخدام مقبول' },
      { p: ['ممنوع تستخدم التطبيق في أي حاجة مخالفة للقانون، أو تحاول تعطّله أو تعمل عليه هندسة عكسية، أو تدخل بحساب حد تاني، أو تبعت رسائل إزعاج أو محتوى ضار من خلاله.'] },

      { h: 'التطبيق لسه في مرحلة مبكرة' },
      { p: ['APEX بيتطوّر خطوة بخطوة، وبعض المزايا بتتغيّر أو بتتشال مع التحديثات. التطبيق في المرحلة دي بيخزّن بروفايلك على جهازك، وممكن تحتاج تعمل الحساب تاني لو مسحت بيانات التطبيق أو غيّرت الجهاز.'] },

      { h: 'الصحة والمسؤولية' },
      { p: ['APEX مش جهاز طبي ومش بديل عن استشارة دكتور. أي تمارين أو أرقام أو خطط تظهر في التطبيق لاحقاً هي معلومات عامة، ولو عندك حالة صحية أو إصابة استشير دكتور قبل ما تبدأ.',
             'أنت اللي بتقرر تتمرن على مسؤوليتك، والتطبيق مش مسؤول عن أي إصابة أو ضرر ناتج عن التمرين.'] },

      { h: 'الملكية' },
      { p: ['التطبيق واسم APEX وشعاره وتصميمه ملك صاحب التطبيق. بياناتك انت ملكك، وممكن تطلب مسحها في أي وقت.'] },

      { h: 'التحديثات' },
      { p: ['التطبيق بيتحقق من وجود نسخة جديدة وينزّلها من صفحة الإصدارات الرسمية. التحديث بيتثبت فوق النسخة الحالية، وحسابك وبياناتك بتفضل زي ما هي.'] },

      { h: 'إيقاف الاستخدام' },
      { p: ['ممكن نوقف أو نقفل أي حساب بيستخدم التطبيق بشكل مخالف للشروط دي، أو بيحاول يضر التطبيق أو مستخدمينه.'] },

      { h: 'تغييرات الشروط' },
      { p: ['ممكن نحدّث الشروط دي مع تطوّر التطبيق، وهنكتب تاريخ آخر تحديث فوق. لو كمّلت استخدام التطبيق بعد التحديث، يبقى أنت موافق على النسخة الجديدة.'] },

      { h: 'التواصل' },
      { p: ['أي سؤال عن الشروط دي: omh.apex@gmail.com'] }
    ],
    en: [
      { h: 'Accepting these terms' },
      { p: ['By using the APEX app or creating an account, you agree to these terms. If you do not agree, please do not use the app.'] },

      { h: 'Your account' },
      { p: ['The app works with an email and password account, or with a Google account.',
             'You are responsible for your password and for anything done from your account. If you think someone knows your password, change it from the profile screen straight away.',
             'You must be 16 or older to create an account.'] },

      { h: 'Acceptable use' },
      { p: ['Do not use the app for anything unlawful, do not try to break it or reverse engineer it, do not sign in to someone else\u2019s account, and do not use it to send harassment or harmful content.'] },

      { h: 'The app is early' },
      { p: ['APEX is built step by step, so some features change or are removed between versions. At this stage your profile is stored on your own device, so you may need to create the account again if you clear the app data or change phones.'] },

      { h: 'Health and responsibility' },
      { p: ['APEX is not a medical device and is not a substitute for advice from a doctor. Any exercises, numbers or plans that appear in the app later are general information; if you have a health condition or an injury, talk to a doctor before you start.',
             'You decide to train at your own responsibility, and the app is not liable for any injury or harm that comes from training.'] },

      { h: 'Ownership' },
      { p: ['The app, the APEX name, logo and design belong to the app owner. Your own data is yours, and you can ask for it to be deleted at any time.'] },

      { h: 'Updates' },
      { p: ['The app checks for a newer version and downloads it from the official releases page. An update installs over the current version, and your account and data stay as they are.'] },

      { h: 'Stopping use' },
      { p: ['We may suspend or close any account that breaks these terms or tries to harm the app or other people using it.'] },

      { h: 'Changes to these terms' },
      { p: ['We may update these terms as the app grows, and the date at the top shows the last change. If you keep using the app after an update, you accept the new version.'] },

      { h: 'Contact' },
      { p: ['Any question about these terms: omh.apex@gmail.com'] }
    ]
  };

  var PRIVACY = {
    ar: [
      { h: 'السياسة دي بتغطي إيه' },
      { p: ['السياسة دي بتشرح إيه البيانات اللي تطبيق APEX بيستخدمها، وفين بتتخزن، وإيه اللي مش بنعمله بيها.'] },

      { h: 'البيانات اللي بنستخدمها' },
      { list: ['الاسم اللي بتكتبه وقت التسجيل.',
               'البريد الإلكتروني وكلمة السر بتاعة الحساب.',
               'اللغة اللي تختارها في التطبيق.',
               'حالة تفعيل البريد الإلكتروني.'] },
      { p: ['ولما تبعت تقرير مشكلة بنفسك من داخل التطبيق، الرسالة بتحتوي على معلومات الجهاز (الموديل، نسخة أندرويد، مقاس الشاشة، اللغة، وقت التقرير) عشان نقدر نفهم المشكلة.'] },

      { h: 'البيانات بتتخزن فين' },
      { p: ['البروفايل والجلسة واللغة بيتخزنوا على جهازك نفسه، جوه مساحة التطبيق.',
             'بيانات الدخول (البريد وكلمة السر) بتتسجل عند خدمة Firebase Authentication من Google، وبتتخزن عندهم مش عندنا. كلمة السر مش بتتخزن جوه التطبيق.',
             'مفيش سيرفر خاص بالتطبيق بيستقبل بياناتك في المرحلة دي.'] },

      { h: 'اللي مش بنعمله' },
      { list: ['مفيش إعلانات ومفيش أدوات تتبّع أو تحليلات.',
               'مفيش بيع أو تأجير لأي بيانات.',
               'مفيش وصول لجهات اتصالك أو موقعك أو صورك أو ميكروفونك.'] },

      { h: 'الإيميلات اللي بتتبعتلك' },
      { p: ['إيميل تفعيل البريد لما تعمل حساب، وإيميل استعادة كلمة السر لما تطلبها. الإيميلات دي بتتبعت من خدمة Firebase Authentication.'] },

      { h: 'حقوقك' },
      { list: ['تغيّر اسمك أو كلمة السر من شاشة البروفايل في أي وقت.',
               'تمسح بيانات التطبيق من جهازك من إعدادات أندرويد، أو تسجّل خروج.',
               'تطلب حذف حسابك وبياناته: ابعتلنا على omh.apex@gmail.com من نفس بريد الحساب.'] },

      { h: 'الأمان' },
      { p: ['الاتصال بخدمة الحسابات بيمشي على HTTPS، وكلمة السر مش بتتخزن على الجهاز. مع ذلك، مفيش نظام آمن 100%، فاختار كلمة سر قوية ومتشاركهاش مع حد.'] },

      { h: 'الأطفال' },
      { p: ['التطبيق مش مخصص لأقل من 16 سنة، ومبناخدش بيانات منهم عن قصد.'] },

      { h: 'تغييرات السياسة' },
      { p: ['لو السياسة اتغيرت، هنكتب تاريخ آخر تحديث فوق.'] },

      { h: 'التواصل' },
      { p: ['أي سؤال عن الخصوصية: omh.apex@gmail.com'] }
    ],
    en: [
      { h: 'What this policy covers' },
      { p: ['This policy explains what data the APEX app uses, where it is stored, and what we do not do with it.'] },

      { h: 'Data we use' },
      { list: ['The name you enter when you sign up.',
               'The account email and password.',
               'The language you choose in the app.',
               'Whether your email is verified.'] },
      { p: ['When you send a problem report yourself from inside the app, the message includes device information (model, Android version, screen size, language, time of the report) so the problem can be understood.'] },

      { h: 'Where data is stored' },
      { p: ['Your profile, session and language are stored on your own device, inside the app\u2019s storage.',
             'Sign-in credentials (email and password) are registered with Firebase Authentication from Google, and are stored by them, not by us. The password is never stored inside the app.',
             'At this stage there is no app server receiving your data.'] },

      { h: 'What we do not do' },
      { list: ['No ads, and no tracking or analytics tools.',
               'No selling or renting of any data.',
               'No access to your contacts, location, photos or microphone.'] },

      { h: 'Emails you receive' },
      { p: ['A verification email when you create an account, and a password reset email when you ask for one. These are sent by Firebase Authentication.'] },

      { h: 'Your rights' },
      { list: ['Change your name or password from the profile screen at any time.',
               'Clear the app data from your Android settings, or sign out.',
               'Ask for your account and its data to be deleted: email omh.apex@gmail.com from the same account address.'] },

      { h: 'Security' },
      { p: ['Traffic to the account service goes over HTTPS, and the password is not stored on the device. That said, no system is completely secure, so pick a strong password and do not share it.'] },

      { h: 'Children' },
      { p: ['The app is not intended for anyone under 16, and we do not knowingly collect their data.'] },

      { h: 'Changes to this policy' },
      { p: ['If this policy changes, the date at the top will show the last update.'] },

      { h: 'Contact' },
      { p: ['Any privacy question: omh.apex@gmail.com'] }
    ]
  };

  function doc(kind, lang) {
    var table = kind === 'privacy' ? PRIVACY : TERMS;
    /* the two documents are written in Arabic and English; other languages read English */
    return table[lang === 'ar' ? 'ar' : 'en'] || [];
  }

  global.OMHLegal = {
    terms: TERMS,
    privacy: PRIVACY,
    doc: doc,
    updated: function (lang) { return UPDATED[lang === 'ar' ? 'ar' : 'en']; }
  };
})(window);
