/* Bloom 40 landing page: language switch and early-access waitlist. */
(function () {
  'use strict';

  // Waitlist service. FormSubmit is free and needs no account: the first sign-up
  // sends an activation email to this address, and every sign-up after that
  // arrives there as an email. To hide the address, replace it with the random
  // alias FormSubmit gives you after activation.
  // Web3Forms (fast, free). Paste the public access key from web3forms.com here.
  // While it is empty, the form keeps using FormSubmit.
  var WEB3FORMS_KEY = 'a961cc4a-ee81-4482-8781-26f740cba128';
  var WAITLIST_ENDPOINT = WEB3FORMS_KEY ? 'https://api.web3forms.com/submit' : 'https://formsubmit.co/ajax/bloom40.app@gmail.com';
  var CONTACT = 'bloom40.app@gmail.com';

  var AR = {
    'nav.skip': 'انتقلي إلى التسجيل المبكر',
    'nav.app': 'التطبيق',
    'nav.gulf': 'صُمّم للخليج',
    'nav.founder': 'المؤسِّسان',
    'nav.partners': 'الشركاء',
    'nav.lang': 'English',
    'nav.cta': 'انضمّي مبكراً',
    'hero.eyebrow': 'الإطلاق في ٢٠٢٧ — انضمّي إلى مجتمع الوصول المبكر',
    'hero.title': 'في كل فصلٍ من عمركِ… تُزهرين من جديد',
    'hero.alt': 'In every season of your life, you bloom again.',
    'hero.lead': 'رفيقةٌ قائمة على العلم لمرحلة ما قبل انقطاع الطمث، والتغيّرات الهرمونية، والتقدّم في العمر بصحة، صُمّمت للمرأة في قطر ودول الخليج.',
    'hero.cta': 'انضمّي إلى مجتمع الوصول المبكر',
    'hero.cta2': 'استكشفي التطبيق',
    'hero.badge': 'الخصوصية بالتصميم',
    'b1.t': 'ثنائي اللغة بالتصميم',
    'b1.d': 'صُمّم بالعربية والإنجليزية منذ البداية.',
    'b2.t': 'قائم على العلم',
    'b2.d': 'مبنيّ على إرشادات صحية منشورة، مع مراجعة المختصين قبل الإصدار العام.',
    'b3.t': 'صُمّم للخليج',
    'b3.d': 'الثقافة والمطبخ والإيمان، بعنايةٍ واهتمام.',
    'ch.kicker': 'صُمّم لهذا الفصل من حياتكِ',
    'ch.title': 'دعمٌ للتغيّرات التي لم يُهيّئكِ لها أحد',
    't1.t': 'ما قبل انقطاع الطمث والتغيّرات الهرمونية',
    't1.d': 'افهمي أعراضكِ ودورتكِ ومزاجكِ مع تغيّر هرموناتكِ.',
    't2.t': 'التقدّم في العمر بصحة',
    't2.d': 'القوة والعظام والقلب والنوم، عادةً لطيفة في كل مرة.',
    't3.t': 'الهدوء والتوازن',
    't3.d': 'تنفّس وراحة وتأمّل لعقلٍ أهدأ.',
    'app.kicker': 'من داخل التطبيق',
    'app.title': 'شاشاتٌ حقيقية من ازهري',
    's.home': 'يومكِ في لمحة',
    's.track': 'تابعي الأعراض بلمسة',
    's.summary': 'ملخّصٌ لطبيبكِ',
    's.daily': 'طقوسكِ اليومية',
    's.recipe': 'وصفات تناسب المطبخ الخليجي',
    's.calm': 'الهدوء والنوم',
    's.studios': 'استوديوهات للجسد والعقل',
    's.challenge': 'تحديات لمدة ٧ أيام',
    's.other': 'اليوم نفسه بالإنجليزية',
    'fa.tag': 'متوفر في نسختنا التجريبية الخاصة',
    'fa.1': 'متابعة الأعراض والمزاج والنوم والدورة',
    'fa.2': 'ملخّص صحي تشاركينه مع طبيبكِ',
    'fa.3': 'قائمة الفحوصات والاستعداد لزيارة الطبيب',
    'fa.4': 'وصفات خليجية وخطط وجبات وقوائم مشتريات',
    'fa.5': 'برامج منزلية للقوة والمرونة',
    'fa.6': 'التنفّس والتأمّل والتدوين والنوم',
    'fa.7': 'تحديات لمدة ٧ أيام مع مكافأة تختارينها لنفسكِ',
    'fa.8': 'قفل التطبيق وتنزيل البيانات وحذف الحساب',
    'fn.tag': 'قريباً',
    'fn.1': 'مكتبة صحية يراجعها مختصون',
    'fn.2': 'رؤية النساء الأخريات في تحدّيكِ، بأسماء أزهار فقط',
    'fn.7': 'رفيقة رمضان ومساحة إيمانية اختيارية، بعد مراجعة مختص شرعي',
    'fn.3': 'تعليقٌ صوتي بالعربية للجلسات الموجّهة',
    'fn.4': 'نسخٌ احتياطي سحابي مشفّر واختياري',
    'fn.5': 'تسجيل الدخول عبر Apple وGoogle',
    'fn.6': 'دعمٌ محلي للكويت والبحرين وعُمان',
    'gf.kicker': 'التكيّف الثقافي',
    'gf.title': 'صُمّم لقطر ودول الخليج',
    'g1.t': 'العربية أولاً',
    'g1.d': 'تصميمٌ من اليمين إلى اليسار، بصوتٍ دافئ ومحترِم.',
    'g2.t': 'المطبخ الخليجي',
    'g2.d': 'أطباقٌ مألوفة، من صالونة الدجاج إلى البلاليط.',
    'g3.t': 'رمضان في البال',
    'g3.d': 'تخطيطٌ للسحور والإفطار، وخطواتٌ يومية تناسب الصيام.',
    'g4.t': 'حركةٌ تناسب الاحتشام',
    'g4.d': 'تمارين منزلية، مع خيار مدرّبة بالحجاب.',
    'g5.t': 'دعمٌ محلي',
    'g5.d': 'معلومات الطوارئ والرعاية في قطر والسعودية والإمارات.',
    'g6.t': 'خصوصيةٌ تثقين بها',
    'g6.d': 'صُمّم مع مراعاة قانون حماية البيانات الشخصية في قطر.',
    'sc.kicker': 'قائم على العلم، والسلامة أولاً',
    'sc.title': 'إرشاداتٌ تثقين بها',
    'sc.1': 'يستند المحتوى الصحي إلى إرشادات منشورة من جهاتٍ مثل منظمة الصحة العالمية وNHS وNICE.',
    'sc.2': 'لا تظهر المواضيع الصحية في الإصدارات العامة قبل أن يراجعها مختص.',
    'sc.3': 'ازهري ليس جهازاً طبياً، ولا يغني أبداً عن طبيبكِ.',
    'pv.kicker': 'الخصوصية بالتصميم',
    'pv.title': 'بياناتكِ تبقى لكِ',
    'pv.1': 'تُحفظ سجلّاتكِ الصحية مشفّرةً على هاتفكِ، لا على خوادمنا.',
    'pv.2': 'اقفلي التطبيق، أو نزّلي بياناتكِ، أو احذفيها في أي وقت.',
    'pv.3': 'بلا إعلانات، ولا نبيع المعلومات الشخصية أبداً.',
    'fd.kicker': 'تعرّفي على المؤسِّسَين',
    'fd.name': 'د. عبير الضاوي',
    'fd.sub': 'حيث تلتقي الرعاية الصحية بالتكنولوجيا',
    'fd.line': 'تجمعنا رؤيةٌ للارتقاء بعافية المرأة.',
    'fd.c5': 'مساعدة تدريس سريري (بدوام جزئي)، جامعة قطر',
    'co.c3': 'الذكاء الاصطناعي وهندسة البرمجيات والتلعيب',
    'co.c4': 'رائد أعمال في مجال التكنولوجيا',
    'fd.role': 'المؤسِّسة والرئيسة التنفيذية',
    'co.name': 'د. سيف الدين بوعلاق',
    'co.role': 'شريك مؤسِّس ومدير التكنولوجيا',
    'co.c1': 'دكتوراه في علوم الحاسوب',
    'co.c2': 'أستاذ مشارك ورئيس قسم أنظمة البرمجيات، جامعة الدوحة للعلوم والتكنولوجيا',
    'fd.c1': 'دكتورة في طب الأسنان',
    'fd.c4': 'باحثة في الرعاية الصحية',
    'fd.c2': 'ماجستير في إدارة الصحة',
    'fd.quote': '«أسّستُ ازهري لأن كل امرأة تستحق أن تفهم جسدها المتغيّر، وأن تشعر بالدعم طوال رحلتها، وأن تستقبل التقدّم في العمر بثقةٍ وكرامةٍ وفرح. ورؤيتي أن أجعل دعم صحة المرأة، القائم على العلم والملائم ثقافياً، في متناول النساء في أرجاء العالم العربي.»',
    'fd.cite': '— د. عبير الضاوي، مؤسِّسة ازهري',
    'pt.kicker': 'المستثمرون والشركاء الاستراتيجيون',
    'pt.title': 'قطر أولاً، ثم الخليج والعالم العربي.',
    'r1.t': 'قطر أولاً',
    'r1.d': 'نُطلق ونتعلّم مع النساء في قطر، حيث وُلد ازهري.',
    'r2.t': 'التوسّع في الخليج',
    'r2.d': 'السعودية والإمارات تالياً، مع دعمٍ محلي جاهز في التطبيق، ثم الكويت والبحرين وعُمان.',
    'r3.t': 'في أرجاء العالم العربي',
    'r3.d': 'دعمٌ لصحة المرأة قائم على العلم وملائم ثقافياً، بالعربية.',
    'pt.c.t': 'المرأة مباشرة',
    'pt.c.d': 'تطبيقٌ ثنائي اللغة على Google Play وApp Store، يبدأ بمجتمع الوصول المبكر.',
    'pt.e.t': 'جهات العمل',
    'pt.e.d': 'دعم عافية المرأة في منتصف العمر، ضمن برامج العافية في بيئة العمل.',
    'pt.h.tag': 'الرعاية الصحية',
    'pt.h.t': 'العيادات والمستشفيات وشركات التأمين',
    'pt.h.d': 'شراكات في تثقيف المرضى والملخّصات الصحية الجاهزة للطبيب.',
    'pt.s.1': 'تطبيقٌ ثنائي اللغة جاهز',
    'pt.s.2': 'نسخة أندرويد تجريبية خاصة',
    'pt.s.3': 'التحضير لمراجعة المختصين',
    'pt.s.4': 'الإطلاق في ٢٠٢٧',
    'pt.cta.b': 'اطلبوا العرض الاستثماري',
    'pt.cta.p': 'كونوا شركاءنا',
    'fq.kicker': 'أسئلة',
    'fq.title': 'الأسئلة الشائعة',
    'q1': 'لمن صُمّم ازهري؟',
    'a1': 'للمرأة من سن ٣٥: استعداداً لمرحلة ما قبل انقطاع الطمث، وخلالها، وفي السنوات التي تلي انقطاعه.',
    'q2': 'متى سيُطلق التطبيق؟',
    'a2': 'نُطلق التطبيق في ٢٠٢٧. انضمّي إلى مجتمع الوصول المبكر لتعرفي أولاً.',
    'q3': 'كم سيكلّف؟',
    'a3': 'الانضمام إلى الوصول المبكر مجاني، وسنعلن الأسعار قبل الإطلاق.',
    'q4': 'هل التطبيق كله بالعربية؟',
    'a4': 'صُمّم التطبيق ليُستخدم كاملاً بالعربية أو الإنجليزية، ويمكنكِ التبديل في أي وقت. ونعمل على تحسين الصياغة العربية النهائية خلال النسخة التجريبية الخاصة.',
    'q5': 'كيف تُحمى معلوماتي الصحية؟',
    'a5': 'تُحفظ سجلّاتكِ الصحية مشفّرةً على هاتفكِ. يمكنكِ قفل التطبيق وتنزيل بياناتكِ وحذفها في أي وقت.',
    'q6': 'هل ازهري استشارة طبية؟',
    'a6': 'لا. يساعدكِ على ملاحظة أنماطكِ والاستعداد لمواعيدكِ، لكنه لا يشخّص ولا يعالج. تحدّثي دائماً إلى طبيبكِ بشأن صحتكِ.',
    'wl.kicker': 'الوصول المبكر',
    'wl.title': 'انضمّي إلى مجتمع الوصول المبكر',
    'wl.sub': 'انضمّي إلى القائمة، وسندعوكِ لتجربة ازهري قبل وصوله إلى متاجر التطبيقات.',
    'wl.name': 'الاسم الأول',
    'wl.email': 'البريد الإلكتروني',
    'wl.country': 'البلد',
    'wl.choose': 'اختاري…',
    'c.qa': 'قطر', 'c.sa': 'السعودية', 'c.ae': 'الإمارات', 'c.kw': 'الكويت', 'c.bh': 'البحرين', 'c.om': 'عُمان', 'c.other': 'بلدٌ آخر',
    'wl.device': 'الهاتف',
    'wl.iphone': 'آيفون',
    'wl.lang': 'اللغة المفضّلة',
    'wl.consent': 'أوافق على أن يراسلني ازهري عبر البريد الإلكتروني بخصوص الوصول المبكر، ويمكنني طلب إزالتي في أي وقت.',
    'wl.submit': 'انضمّي إلى مجتمع الوصول المبكر',
    'sticky.cta': 'انضمّي إلى مجتمع الوصول المبكر',
    'wl.launch': 'الإطلاق في ٢٠٢٧ — انضمّي إلى مجتمع الوصول المبكر',
    'wl.fine': 'نستخدم بياناتكِ فقط للتواصل معكِ بخصوص الوصول المبكر، ولا نبيعها أبداً.',
    'wl.plink': 'إشعار الخصوصية',
    'ft.privacy': 'إشعار الخصوصية',
    'ft.disclaimer': 'ازهري رفيقةٌ للعافية، وليس جهازاً طبياً. لا يشخّص أي حالة ولا يعالجها ولا يقي منها، ولا يغني عن استشارة طبيبكِ.',
    'ft.copy': '© ٢٠٢٦ Bloom 40. جميع الحقوق محفوظة.',
    'rb': 'ما قبل انقطاع الطمث ✦ التوازن الهرموني ✦ التقدّم في العمر بصحة ✦ نومٌ هانئ ✦ القوة ✦ التغذية ✦ الهدوء ✦ الثقة ✦ ',
    'ft.photos': 'صور نمط الحياة: Unsplash.'
  };

  var MSG = {
    en: {
      sending: 'Sending…',
      slow: 'Still sending, this can take up to a minute. Please keep this page open…',
      required: 'Please fill in your first name, a valid email and your country, and tick the consent box.',
      okTitle: 'Thank you, you are on the list',
      okBody: 'We will email you when your early-access invitation is ready.',
      err: 'Sorry, that did not go through. Please try again, or email us at ',
      again: 'You have already joined from this device. Thank you!'
    },
    ar: {
      sending: 'جارٍ الإرسال…',
      slow: 'ما زال الإرسال جارياً، وقد يستغرق حتى دقيقة. يُرجى إبقاء الصفحة مفتوحة…',
      required: 'يرجى كتابة اسمكِ الأول وبريدٍ إلكتروني صحيح واختيار بلدكِ، ثم تأكيد الموافقة.',
      okTitle: 'شكراً لكِ، أنتِ على القائمة',
      okBody: 'سنراسلكِ عندما تصبح دعوتكِ للوصول المبكر جاهزة.',
      err: 'عذراً، لم يتم الإرسال. حاولي مرة أخرى، أو راسلينا على ',
      again: 'لقد انضممتِ من هذا الجهاز من قبل. شكراً لكِ!'
    }
  };

  var EN = {};
  var nodes = document.querySelectorAll('[data-i]');
  for (var i = 0; i < nodes.length; i++) EN[nodes[i].getAttribute('data-i')] = nodes[i].textContent;

  var lang = 'en';

  function setLang(next, save) {
    lang = next === 'ar' ? 'ar' : 'en';
    var dict = lang === 'ar' ? AR : EN;
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute('data-i');
      if (dict[k] != null) nodes[i].textContent = dict[k];
    }
    // The secondary line under the title is always in the other language.
    var alt = document.querySelector('.hero-alt');
    if (alt) { alt.setAttribute('lang', lang === 'ar' ? 'en' : 'ar'); alt.setAttribute('dir', lang === 'ar' ? 'ltr' : 'rtl'); }
    var shots = document.querySelectorAll('img[data-shot]');
    for (var j = 0; j < shots.length; j++) {
      shots[j].src = 'assets/screens/' + lang + '-' + shots[j].getAttribute('data-shot') + '.webp';
    }
    // One screen always shows the other language, so every visitor sees both.
    var other = document.querySelectorAll('img[data-other]');
    for (var o = 0; o < other.length; o++) other[o].src = 'assets/screens/' + (lang === 'ar' ? 'en' : 'ar') + '-' + other[o].getAttribute('data-other') + '.webp';
    document.title = lang === 'ar' ? 'ازهري | Bloom 40 — الوصول المبكر' : 'Bloom 40 | ازهري — Early access';
    document.getElementById('langBtn').setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    var pl = document.querySelectorAll('.plink');
    for (var q = 0; q < pl.length; q++) pl[q].href = 'privacy.html?lang=' + lang;
    var radios = document.querySelectorAll('input[name=language]');
    if (!document.getElementById('wlForm').dataset.touched) {
      for (var r = 0; r < radios.length; r++) radios[r].checked = radios[r].value === (lang === 'ar' ? 'Arabic' : 'English');
    }
    if (save) { try { localStorage.setItem('bloom40.lang', lang); } catch (e) {} }
    var u = new URL(location.href);
    u.searchParams.set('lang', lang);
    history.replaceState(null, '', u.pathname + u.search + u.hash);
  }

  function initialLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'ar' || q === 'en') return q;
    try { var s = localStorage.getItem('bloom40.lang'); if (s) return s; } catch (e) {}
    return (navigator.language || '').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
  }

  document.getElementById('langBtn').addEventListener('click', function () {
    setLang(lang === 'ar' ? 'en' : 'ar', true);
  });
  setLang(initialLang(), false);


  // Screens carousel: buttons, dots, keys
  var rail = document.getElementById('rail');
  var shotsEls = rail.querySelectorAll('.shot');
  var dotsBox = document.getElementById('dots');
  for (var di = 0; di < shotsEls.length; di++) dotsBox.appendChild(document.createElement('span'));
  var step = function () { return shotsEls[0].getBoundingClientRect().width + 28; };
  var go = function (d) { rail.scrollBy({ left: d * step() * (document.documentElement.dir === 'rtl' ? -1 : 1), behavior: 'smooth' }); };
  var rb = document.querySelectorAll('.rail-btn');
  for (var b = 0; b < rb.length; b++) rb[b].addEventListener('click', function (e) { go(Number(e.currentTarget.getAttribute('data-dir'))); });
  rail.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { go(document.documentElement.dir === 'rtl' ? -1 : 1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { go(document.documentElement.dir === 'rtl' ? 1 : -1); e.preventDefault(); }
  });
  var markDot = function () {
    var r = rail.getBoundingClientRect(), mid = r.left + r.width / 2, best = 0, bd = 1e9;
    for (var i = 0; i < shotsEls.length; i++) { var sr = shotsEls[i].getBoundingClientRect(); var d = Math.abs(sr.left + sr.width / 2 - mid); if (d < bd) { bd = d; best = i; } }
    var ds = dotsBox.children; for (var j = 0; j < ds.length; j++) ds[j].className = j === best ? 'on' : '';
  };
  rail.addEventListener('scroll', function () { requestAnimationFrame(markDot); }, { passive: true });
  markDot();

  // Soft parallax on the hero photo
  var heroImg = document.querySelector('.arch img');
  if (heroImg && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, 900);
        heroImg.style.transform = 'scale(1.08) translateY(' + (y * 0.06) + 'px)';
        ticking = false;
      });
    }, { passive: true });
  }

  // Gentle reveal on scroll
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var els = document.querySelectorAll('.tile, .pillar, .feat-col, .duo-card, .pt, .road li, .gulf-list li, .founder > *, .meet, .head-c');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    for (var k = 0; k < els.length; k++) { els[k].classList.add('reveal'); io.observe(els[k]); }
  }

  // Sticky call to action on phones: hide while the form is on screen
  var sticky = document.getElementById('stickyCta');
  var wlSec = document.getElementById('waitlist');
  var heroSec = document.querySelector('.hero');
  if (sticky && 'IntersectionObserver' in window) {
    var vis = { hero: true, wl: false };
    var upd = function () { sticky.classList.toggle('show', !vis.hero && !vis.wl); };
    new IntersectionObserver(function (es) { es.forEach(function (e) { vis[e.target === wlSec ? 'wl' : 'hero'] = e.isIntersecting; }); upd(); }).observe(wlSec);
    new IntersectionObserver(function (es) { es.forEach(function (e) { vis.hero = e.isIntersecting; }); upd(); }).observe(heroSec);
  }

  // Waitlist
  var form = document.getElementById('wlForm');
  var btn = document.getElementById('wlBtn');
  var msg = document.getElementById('wlMsg');
  form.addEventListener('change', function () { form.dataset.touched = '1'; });

  function showThanks() {
    var m = MSG[lang];
    form.innerHTML = '';
    var box = document.createElement('div');
    box.className = 'thanks';
    box.setAttribute('role', 'status');
    var img = document.createElement('img');
    img.src = 'assets/brand/lotus.svg'; img.alt = '';
    var h = document.createElement('h3'); h.textContent = m.okTitle;
    var p = document.createElement('p'); p.textContent = m.okBody;
    box.appendChild(img); box.appendChild(h); box.appendChild(p);
    form.appendChild(box);
  }

  var lastPayload = null;
  var warmed = false;
  function warm() {
    if (warmed) return; warmed = true;
    var l = document.createElement('link'); l.rel = 'preconnect'; l.href = WAITLIST_ENDPOINT.split('/').slice(0, 3).join('/'); l.crossOrigin = '';
    document.head.appendChild(l);
  }
  form.addEventListener('focusin', warm);

  function setMsg(text, kind, withMail) {
    msg.className = 'msg ' + (kind || '');
    msg.textContent = text;
    if (withMail) {
      var a = document.createElement('a');
      var body = '';
      if (lastPayload) {
        body = 'Name: ' + lastPayload.name + '\nEmail: ' + lastPayload.email + '\nCountry: ' + lastPayload.country +
          '\nPhone: ' + lastPayload.phone + '\nLanguage: ' + lastPayload.language;
      }
      a.href = 'mailto:' + CONTACT + '?subject=' + encodeURIComponent('Bloom 40 early access') +
        (body ? '&body=' + encodeURIComponent(body) : '');
      a.textContent = CONTACT;
      a.dir = 'ltr';
      msg.appendChild(a);
    }
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var m = MSG[lang];
    var name = form.elements.name, email = form.elements.email, country = form.elements.country;
    var consent = document.getElementById('f-consent');
    var okName = name.value.trim().length > 0;
    var okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
    var okCountry = !!country.value;
    name.setAttribute('aria-invalid', String(!okName));
    email.setAttribute('aria-invalid', String(!okEmail));
    country.setAttribute('aria-invalid', String(!okCountry));
    if (!okName || !okEmail || !okCountry || !consent.checked) { setMsg(m.required, 'err'); return; }
    if (form.elements._honey.value) { showThanks(); return; }

    var langPick = form.querySelector('input[name=language]:checked');
    var payload = {
      name: name.value.trim(),
      email: email.value.trim(),
      country: country.value,
      phone: form.elements.device.value,
      language: langPick ? langPick.value : '',
      page_language: lang,
      source: 'Website',
      signed_up: new Date().toISOString(),
      _subject: 'Bloom 40 early access: ' + name.value.trim(),
      _template: 'table',
      _captcha: 'false'
    };
    if (WEB3FORMS_KEY) {
      payload.access_key = WEB3FORMS_KEY;
      payload.subject = payload._subject;
      payload.from_name = 'Bloom 40 website';
      payload.botcheck = false; // Web3Forms spam honeypot
      delete payload._subject; delete payload._template; delete payload._captcha;
    }

    btn.disabled = true;
    btn.setAttribute('aria-busy', 'true');
    setMsg(m.sending, '');
    lastPayload = payload;
    if (navigator.onLine === false) { fail(); return; }
    var slowT = setTimeout(function () { setMsg(m.slow, ''); }, 6000);

    function fail() {
      clearTimeout(slowT);
      btn.disabled = false;
      btn.removeAttribute('aria-busy');
      setMsg(m.err, 'err', true);
    }
    function attempt(n) {
      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 100000);
      var t0 = Date.now();
      fetch(WAITLIST_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload),
        referrer: location.href.split('#')[0].split('?')[0],
        referrerPolicy: 'no-referrer-when-downgrade',
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, status: r.status, j: j }; });
      }).then(function (res) {
        clearTimeout(timer);
        if (res.ok && (res.j.success === true || res.j.success === 'true')) {
          clearTimeout(slowT);
          try { localStorage.setItem('bloom40.joined', '1'); } catch (e) {}
          showThanks();
        } else if (n < 2 && (res.status >= 500 || res.status === 429)) {
          if (window.console) console.warn('Waitlist retry', res.status, res.j);
          setTimeout(function () { attempt(n + 1); }, 1500);
        } else {
          if (window.console) console.warn('Waitlist response', res.status, res.j);
          fail();
        }
      }).catch(function () {
        clearTimeout(timer);
        // Retry a quick network failure once; a timeout may already have been delivered.
        if (n < 2 && Date.now() - t0 < 30000) { setTimeout(function () { attempt(n + 1); }, 1500); }
        else { fail(); }
      });
    }
    attempt(1);
  });
})();
