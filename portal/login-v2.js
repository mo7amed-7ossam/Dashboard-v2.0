/* Login v2 mockup behaviour. html[data-look="1"] = the developed login, none = the Live page.
   Everything in fix() and tools() is a note for APEX too: each line says what the real page needs. */
(function(){
  var root=document.documentElement,LS=window.localStorage;
  function get(k){try{return LS.getItem(k)}catch(e){return null}}
  function put(k,v){try{LS.setItem(k,v)}catch(e){}}
  function $(id){return document.getElementById(id)}

  /* theme: the login follows the choice the employee already made in the portal (sb_theme); with no choice it stays dark */
  var theme=get("sb_theme")==="light"?"light":"dark";
  /* Mohamed chose «المطوَّر» (2026-11-26): the comparison bar is gone; Live stays at login.html */
  root.dataset.look="1";
  var lang=get("sb_lang")==="en"?"en":"ar";
  if(theme==="light")root.dataset.theme="light";

  /* ---------- language (Mohamed 2026-11-26: «عايز زر اللغه») ----------
     Arabic stays the source; English is a lookup on the exact Arabic string. APEX: these become text messages /
     translated labels, and the choice is kept the way the portal keeps it. */
  var EN={
    "رقم الشركة (اختياري)": "Company number (optional)", "الفرع": "Branch", "القسم": "Department", "المسمى الوظيفي": "Job title", "اختر الفرع": "Choose the branch", "اختر القسم": "Choose the department", "مثال: مصمم مطابخ": "e.g. Kitchen designer", "الرقم الذي تستخدمه في العمل إن وُجد.": "The number you use for work, if any.", "اختر فرعك.": "Choose your branch.", "اختر قسمك.": "Choose your department.", "اكتب مسماك الوظيفي.": "Enter your job title.", "المعبيلة": "Al Mabaila", "العذيبة": "Al Udhaiba", "صحار": "Sohar", "عبري": "Ibri", "نزوى": "Nizwa", "إبراء": "Ibra", "صلالة": "Salalah", "المقر الرئيسي": "Head Office", "الموارد البشرية": "Human Resources", "التقنية": "IT", "الحسابات": "Accounts", "المبيعات والتصميم": "Sales and Design", "العمليات واللوجستيات": "Operations and Logistics", "التسويق": "Marketing", "التدريب والتطوير": "Training and Development", "الدعم الفني": "Technical Support",
    "اكتب اسمك الكامل بالعربية.":"Enter your full name in Arabic.","اكتب اسمك الكامل بالإنجليزية.":"Enter your full name in English.",
    "Sindbad Inside · البوابة الداخلية":"Sindbad Inside · Internal portal",
    "كل ما يخص عملك في السندباد، في مكان واحد.":"Everything for your work at Sindbad, in one place.",
    "بريدك الرسمي":"Your official e-mail","طلبات تتابعها لحظة بلحظة":"Requests you follow live","الأدلة والنماذج المعتمدة":"Approved guides and forms",
    "تسجيل الدخول":"Sign in","أدخل بريدك الرسمي في السندباد.":"Use your official Sindbad e-mail.",
    "البريد الإلكتروني":"E-mail","كلمة المرور":"Password","أدخل كلمة المرور":"Enter your password",
    "نسيت كلمة المرور؟":"Forgot password?","تذكرني على هذا الجهاز":"Remember me on this device","دخول":"Sign in",
    "ليس لديك حساب؟":"No account yet?","أنشئ حسابك":"Create one",
    "© 2026 نافذة صحار للتجارة – السندباد · للاستخدام الداخلي فقط":"© 2026 Sohar Window Trading – Sindbad · Internal use only",
    "إنشاء حساب":"Create account","سجّل ببريدك الرسمي، ويُفعَّل حسابك بعد اعتماد الموارد البشرية.":"Register with your official e-mail. HR activates the account after approval.",
    "الاسم الكامل بالعربية":"Full name in Arabic","الاسم الكامل بالإنجليزية":"Full name in English","أحمد سالم البلوشي":"أحمد سالم البلوشي",
    "رقم الهاتف الشخصي":"Personal phone number","سيصلك رمز التحقق على هذا الرقم عبر واتساب.":"We send the verification code to this number on WhatsApp.",
    "أدخل رقم هاتف عُمانيًّا صحيحًا: 8 أرقام تبدأ بـ 9 أو 7.":"Enter a valid Omani number: 8 digits starting with 9 or 7.",
    "رقم الهاتف الشخصي، ثمانية أرقام بعد 968+":"Personal phone number, eight digits after +968",
    "8 أحرف على الأقل.":"At least 8 characters.","تأكيد كلمة المرور":"Confirm password","أعد كتابة كلمة المرور":"Type the password again",
    "لديك حساب بالفعل؟":"Already have an account?","سجّل الدخول":"Sign in",
    "استعادة كلمة المرور":"Reset password","إرسال الرمز":"Send code","رمز التحقق":"Verification code","تحقق من الرمز":"Verify code",
    "لم يصلك الرمز؟ تأكد من البريد الإلكتروني، أو تواصل مع الموارد البشرية.":"No code? Check the e-mail address, or contact HR.",
    "كلمة المرور الجديدة":"New password","إظهار كلمة المرور":"Show password","حفظ كلمة المرور":"Save password",
    "تذكرت كلمة المرور؟":"Remembered it?","العودة لتسجيل الدخول":"Back to sign in",
    "تأكيد رقم الهاتف":"Confirm your phone number","أرسلنا رمزًا من 6 أرقام عبر واتساب إلى":"We sent a 6-digit code on WhatsApp to",". الرمز صالح لمدة 5 دقائق.":". The code is valid for 5 minutes.",
    "تأكيد الرمز":"Confirm code","تعديل الرقم":"Change number","إعادة الإرسال بعد":"Resend in","ث":"s","إعادة إرسال الرمز":"Resend code",
    "أدخل الرمز كاملًا: 6 أرقام.":"Enter the full code: 6 digits.","الرمز غير صحيح. تحقق منه وحاول مرة أخرى.":"Wrong code. Check it and try again.","تجاوزت عدد المحاولات. اطلب رمزًا جديدًا.":"Too many tries. Request a new code.",
    "تم تأكيد رقمك":"Number confirmed","تم إنشاء حسابك، وسيُفعَّل بعد اعتماد الموارد البشرية. سنبلغك عبر واتساب.":"Your account is created. HR activates it after approval, and we will tell you on WhatsApp.",
    "تسجيل الدخول · بوابة السندباد":"Sign in · Sindbad Portal","الوضع الفاتح":"Light mode","الوضع الداكن":"Dark mode"};
  function tr(ar){return lang==="en"&&EN[ar]||ar}
  var ATTRS=["placeholder","aria-label","title"];
  function translate(){
    root.lang=lang==="en"?"en":"ar-om";root.dir=lang==="en"?"ltr":"rtl";root.classList.toggle("u-RTL",lang!=="en"); /* u-RTL is APEX's own RTL switch */
    document.title=tr("تسجيل الدخول · بوابة السندباد");
    var m=$("main");if(!m)return;
    var w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT),n;
    while((n=w.nextNode())){
      if(n.v2ar===undefined){var raw=n.textContent,t=raw.replace(/\s+/g," ").trim();n.v2ar=EN[t]?t:null;
        n.v2pad=[/^\s/.test(raw)?" ":"",/\s$/.test(raw)?" ":""]} /* keep the space that separates it from the next inline element */
      if(n.v2ar){var pad=n.v2pad||["",""];n.textContent=pad[0]+tr(n.v2ar)+pad[1]}}
    [].forEach.call(m.querySelectorAll("[placeholder],[aria-label],[title]"),function(e){e.v2at=e.v2at||{};
      ATTRS.forEach(function(a){var v=e.getAttribute(a);if(v===null)return;
        if(e.v2at[a]===undefined)e.v2at[a]=EN[v]?v:null;
        if(e.v2at[a])e.setAttribute(a,tr(e.v2at[a]))})});
    var lb=$("v2-lang");if(lb)lb.lastChild.textContent=lang==="en"?"العربية":"English";
    var tb=$("v2-theme");if(tb)tb.setAttribute("aria-label",tr(theme==="light"?"الوضع الداكن":"الوضع الفاتح"))}
  function setLang(l){lang=l;put("sb_lang",l);translate()}
  function setTheme(t){theme=t;if(t==="light")root.dataset.theme="light";else delete root.dataset.theme;put("sb_theme",t);translate()}

  /* QA2 2026-12-05 (EXP-04/05): Arabic-Indic digits typed in the phone or a code field become Latin before Live's checks and the
     \D strips below run (capture phase = first). Same helper as role-v2.js sbDigits, which this page does not load. */
  function latin(s){return String(s).replace(/[٠-٩۰-۹]/g,function(d){return d.charCodeAt(0)%16})}
  console.assert(latin("٩١x")==="91x");
  document.addEventListener("input",function(e){var i=e.target;
    if(i.matches&&i.matches('input[inputmode="numeric"],input[type="tel"]')){var v=latin(i.value);if(v!==i.value)i.value=v}},true);
  function omani(v){return /^[79]\d{7}$/.test(v)}
  console.assert(omani("91234567")&&omani("71234567")&&!omani("81234567")&&!omani("9123456")&&!omani("+96891234567"));

  function hint(input,text){var p=document.createElement("p");p.className="v2-hint";p.textContent=text;
    input.closest(".t-Form-inputContainer").appendChild(p);return p}

  /* sign-up asks for the personal phone number (Mohamed 2026-11-26): Omani only, +968 fixed, 8 digits, confirmed by a
     WhatsApp code. Built from the e-mail field so it carries the same APEX markup. APEX: new item P9999_PHONE_SIGN_UP. */
  function phone(){var em=$("P9999_EMAIL_SIGN_UP_CONTAINER");
    if(!em||$("P9999_PHONE_SIGN_UP_CONTAINER"))return;
    var ph=em.cloneNode(true);ph.id="P9999_PHONE_SIGN_UP_CONTAINER";
    ph.innerHTML=ph.innerHTML.replace(/P9999_EMAIL_SIGN_UP/g,"P9999_PHONE_SIGN_UP");
    ph.querySelector("label").textContent="رقم الهاتف الشخصي";
    var i=ph.querySelector("input"),ic=ph.querySelector(".apex-item-icon");
    i.type="tel";i.placeholder="9XXX XXXX";i.maxLength=8;i.setAttribute("inputmode","numeric");i.setAttribute("autocomplete","tel-national");i.dir="ltr";i.value="";
    if(ic)ic.className=ic.className.replace(/fa-[\w-]+/,"fa-phone");
    i.insertAdjacentHTML("beforebegin",'<span class="v2-cc" dir="ltr" aria-hidden="true">+968</span>');
    i.setAttribute("aria-label","رقم الهاتف الشخصي، ثمانية أرقام بعد 968+");
    i.setAttribute("aria-required","true"); /* no `required`: APEX would star this label alone */
    em.after(ph);
    var HINT="سيصلك رمز التحقق على هذا الرقم عبر واتساب.",BAD="أدخل رقم هاتف عُمانيًّا صحيحًا: 8 أرقام تبدأ بـ 9 أو 7.",p=hint(i,HINT);
    function show(bad){p.className=bad?"v2-hint v2-err":"v2-hint";p.textContent=tr(bad?BAD:HINT);p.firstChild.v2ar=bad?BAD:HINT}
    i.addEventListener("input",function(){i.value=i.value.replace(/\D/g,"");if(omani(i.value))show(false)});
    i.addEventListener("blur",function(){show(!!i.value&&!omani(i.value))})}

  /* fixes from the design review of 2026-11-26 that need markup, not CSS */
  function fix(){
    /* APEX: e-mail items get the custom attributes inputmode="email" autocapitalize="none", so a phone shows the @ keyboard.
       The type stays text: type=email dropped the Live field styling and the text ran under the icon (bug, 2026-11-26) */
    ["P9999_USERNAME","P9999_EMAIL_SIGN_UP"].forEach(function(id){var i=$(id);if(!i)return;
      i.setAttribute("inputmode","email");i.setAttribute("autocapitalize","none");i.spellcheck=false});
    /* APEX: the password rule is said before typing (the reset flow enforces 8 characters; assumed the same at sign-up) */
    var p1=$("P9999_PASSWORD_SIGN_UP"),p2=$("P9999_PASSWORD_COM_SIGN_UP");
    if(p1){p1.placeholder="أدخل كلمة المرور";hint(p1,"8 أحرف على الأقل.")}
    if(p2)p2.placeholder="أعد كتابة كلمة المرور";
    /* the English name is typed left to right, so its example starts at the left edge instead of being cut there */
    var en=$("P9999_NAME_EN");if(en)en.dir="ltr";
  }

  /* language and light/dark buttons, part of the page itself (not the mockup bar). APEX: a small static region in the
     login grid; the theme button writes sb_theme exactly as the portal's own switch does */
  var SUN='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/></svg>',
      MOON='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>',
      GLOBE='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/></svg>';
  function tools(){var g=$("R16285277649210821956");if(!g||$("v2-tools"))return;
    var d=document.createElement("div");d.id="v2-tools";
    d.innerHTML='<button type="button" id="v2-lang">'+GLOBE+"<span>English</span></button>"+'<button type="button" id="v2-theme">'+SUN+MOON+"</button>";
    g.appendChild(d);
    $("v2-lang").addEventListener("click",function(){setLang(lang==="en"?"ar":"en")});
    $("v2-theme").addEventListener("click",function(){setTheme(theme==="light"?"dark":"light")})}

  /* ---------- sign-up step 2: confirm the phone by a WhatsApp code (Mohamed 2026-11-26: «شاشة الرمز الأول») ----------
     Same shape as the code step of «استعادة كلمة المرور» (sbr-box), so the employee meets one pattern. The rules shown
     are the portal's existing OTP rules: 6 digits, valid 5 minutes, resend after 60 seconds, 5 tries.
     APEX: a third box in the login grid + SINDBAD_OTP with a sign-up purpose; the account is created only after the code. */
  function otp(){var panel=$("R17549519693222662703"),su=$("R25423171244784107522"),go=$("B18997431935987497293"),ph=$("P9999_PHONE_SIGN_UP");
    if(!panel||!su||!go||!ph||$("v2-otp"))return;
    var box=document.createElement("div");box.id="v2-otp";box.hidden=true;
    box.innerHTML='<div data-otp="1"><div class="margin-bottom-md"><h2 class="font-normal leading-tight mb-1.5">تأكيد رقم الهاتف</h2>'+
        '<p class="text-[14.5px] leading-relaxed">أرسلنا رمزًا من 6 أرقام عبر واتساب إلى <bdi dir="ltr" id="v2-otp-num"></bdi>. الرمز صالح لمدة 5 دقائق.</p></div>'+
      '<div class="t-Form-fieldContainer [html[data-look]_#R17549519693222662703_&:focus-within_:is(.t-Form-label,.apex-item-icon)]:text-[rgb(var(--sb-soft-ink))] [html[data-look]_#R17549519693222662703_&_:is(.t-Form-label,.apex-item-icon)]:[transition:color_.15s] t-Form-fieldContainer--stacked t-Form-fieldContainer--stretchInputs"><div class="t-Form-labelContainer [html[data-look]_#R17549519693222662703_&]:pb-0.5"><label for="v2-otp-code" class="t-Form-label [html[data-look]_#R17549519693222662703_&]:text-[14px] [html[data-look]_#R17549519693222662703_&]:font-medium">رمز التحقق</label></div>'+
        '<div class="t-Form-inputContainer"><div class="t-Form-itemWrapper"><input id="v2-otp-code" class="text_field apex-item-text" type="text" dir="ltr" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••" aria-describedby="v2-otp-msg"></div>'+
        '<p class="v2-hint v2-err" id="v2-otp-msg" role="alert" hidden></p></div></div>'+
      '<div class="v2-otp-go p-2"><button type="button" id="v2-otp-ok" class="t-Button t-Button--hot [html[data-look]_#R17549519693222662703_&]:h-[50px] [html[data-look]_#R17549519693222662703_&]:rounded-[14px] [html[data-look]_#R17549519693222662703_&]:border-0 [html[data-look]_#R17549519693222662703_&]:border-none [html[data-look]_#R17549519693222662703_&]:text-[15.5px] [html[data-look]_#R17549519693222662703_&]:font-semibold [html[data-look]_#R17549519693222662703_&]:shadow-none [html[data-look]_#R17549519693222662703_&]:bg-[#0B7689] [html[data-look]_#R17549519693222662703_&:hover]:bg-[#096A7B] [html[data-look]_#R17549519693222662703_&:hover]:[filter:none] t-Button--large t-Button--stretch"><span class="t-Button-label">تأكيد الرمز</span></button></div>'+
      '<p class="v2-otp-links flex justify-between items-center gap-3 ps-2 pe-2 mt-0.5 [&_button:disabled]:text-[rgb(var(--sb-muted))] [&_button:disabled]:font-normal [&_button:disabled]:cursor-default [&_button:not(:disabled):hover]:underline"><button type="button" id="v2-otp-resend"></button><button type="button" id="v2-otp-edit">تعديل الرقم</button></p></div>'+
      '<div data-otp="2" hidden><div class="v2-otp-done w-14 h-14 mb-[18px] mt-0 mx-2 rounded-full grid place-items-center [background:var(--sb-soft)] text-[rgb(var(--sb-soft-ink))]" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></div>'+
        '<div class="margin-bottom-md"><h2 class="font-normal leading-tight mb-1.5">تم تأكيد رقمك</h2>'+
        '<p class="text-[14.5px] leading-relaxed">تم إنشاء حسابك، وسيُفعَّل بعد اعتماد الموارد البشرية. سنبلغك عبر واتساب.</p></div>'+
        '<div class="v2-otp-go p-2"><button type="button" id="v2-otp-login" class="t-Button t-Button--hot [html[data-look]_#R17549519693222662703_&]:h-[50px] [html[data-look]_#R17549519693222662703_&]:rounded-[14px] [html[data-look]_#R17549519693222662703_&]:border-0 [html[data-look]_#R17549519693222662703_&]:border-none [html[data-look]_#R17549519693222662703_&]:text-[15.5px] [html[data-look]_#R17549519693222662703_&]:font-semibold [html[data-look]_#R17549519693222662703_&]:shadow-none [html[data-look]_#R17549519693222662703_&]:bg-[#0B7689] [html[data-look]_#R17549519693222662703_&:hover]:bg-[#096A7B] [html[data-look]_#R17549519693222662703_&:hover]:[filter:none] t-Button--large t-Button--stretch"><span class="t-Button-label">العودة لتسجيل الدخول</span></button></div></div>';
    panel.appendChild(box);
    var code=$("v2-otp-code"),msg=$("v2-otp-msg"),re=$("v2-otp-resend"),timer=0,left=0,tries=5;
    function say(ar){msg.hidden=!ar;msg.textContent=ar?tr(ar):"";if(ar)msg.firstChild.v2ar=EN[ar]?ar:null}
    function tick(){re.disabled=left>0;re.textContent=left>0?tr("إعادة الإرسال بعد")+" "+left+" "+tr("ث"):tr("إعادة إرسال الرمز");
      if(left>0){left--;timer=setTimeout(tick,1000)}}
    function send(){clearTimeout(timer);left=60;tick()}
    function step(n){[].forEach.call(box.querySelectorAll("[data-otp]"),function(d){d.hidden=d.dataset.otp!==String(n)})}
    function open(){var v=ph.value;$("v2-otp-num").textContent="+968 "+v.slice(0,4)+" "+v.slice(4);
      su.style.display="none";box.hidden=false;step(1);code.value="";say("");tries=5;send();translate();code.focus()}
    /* the mockup stops the real submit: a wrong phone is reported in place, a right one opens the code step */
    go.addEventListener("click",function(e){e.preventDefault();e.stopImmediatePropagation();
      /* both names are required (Mohamed 2026-12-05: the portal speaks both languages, «اجبارى») */
      var miss=[["P9999_NAME_AR","اكتب اسمك الكامل بالعربية."],["P9999_NAME_EN","اكتب اسمك الكامل بالإنجليزية."],["P9999_BRANCH","اختر فرعك."],["P9999_DEPT","اختر قسمك."],["P9999_JOB","اكتب مسماك الوظيفي."]].filter(function(x){var el=$(x[0]);if(!el)return false;
        var p=el.v2e||(el.v2e=hint(el,""));p.className="v2-hint v2-err";p.hidden=!!el.value.trim();p.textContent=tr(x[1]);el.setAttribute("aria-invalid",!p.hidden);
        if(!el.v2w){el.v2w=1;el.addEventListener(el.tagName==="SELECT"?"change":"input",function(){if(el.value.trim()){p.hidden=true;el.setAttribute("aria-invalid","false")}})}return !p.hidden});
      if(miss.length){$(miss[0][0]).focus();return}
      var cn=$("P9999_COMPANY_NO");if(cn&&cn.value&&!omani(cn.value)){var cp=cn.closest(".t-Form-inputContainer").querySelector(".v2-hint");cp.className="v2-hint v2-err";cp.textContent=tr("أدخل رقم هاتف عُمانيًّا صحيحًا: 8 أرقام تبدأ بـ 9 أو 7.");cn.focus();return}
      if(!omani(ph.value)){ph.focus();ph.dispatchEvent(new Event("blur"));ph.focus();return}open()},true);
    code.addEventListener("input",function(){code.value=code.value.replace(/\D/g,"");if(!msg.hidden)say("")});
    $("v2-otp-ok").addEventListener("click",function(){
      if(code.value.length<6){say("أدخل الرمز كاملًا: 6 أرقام.");code.focus();return}
      if(tries<=0){say("تجاوزت عدد المحاولات. اطلب رمزًا جديدًا.");code.focus();return} /* QA2 EXP-06: the lock holds until «إعادة إرسال الرمز» */
      if(code.value==="000000"){tries--;say(tries>0?"الرمز غير صحيح. تحقق منه وحاول مرة أخرى.":"تجاوزت عدد المحاولات. اطلب رمزًا جديدًا.");code.focus();code.setSelectionRange(6,6);return} /* 000000 = the wrong-code case, to show the state */
      clearTimeout(timer);step(2);translate();$("v2-otp-login").focus()});
    code.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();$("v2-otp-ok").click()}});
    re.addEventListener("click",function(){tries=5;code.value="";say("");send();code.focus()});
    /* Live shows and hides its boxes with an inline display, so the step does the same; "" hands the box back to Live's own toggle */
    $("v2-otp-edit").addEventListener("click",function(){clearTimeout(timer);box.hidden=true;su.style.display="block";ph.focus()});
    $("v2-otp-login").addEventListener("click",function(){box.hidden=true;su.style.display="block";$("login-show-btn").click()})}

  /* The mockup has no server (2026-12-01). «تسجيل الدخول» opens the home page once both fields are filled; the links under the
     boxes swap login and sign-up the way Live's dynamic actions did. */
  function demo(){var login=$("R16285277199468821952"),signup=$("R25423171244784107522");
    function swap(toSignup){signup.style.display=toSignup?"block":"none";login.style.display=toSignup?"none":"block"}
    $("register-show-btn").addEventListener("click",function(e){e.preventDefault();swap(true)});
    $("login-show-btn").addEventListener("click",function(e){e.preventDefault();swap(false)});
    $("B17549521383157662740").addEventListener("click",function(){
      var u=$("P9999_USERNAME"),p=$("P9999_PASSWORD"),empty=!u.value.trim()?u:!p.value?p:null;
      if(empty)empty.focus();else location.href="home-fixed.html"});
    /* the eye beside a password shows or hides it */
    [].forEach.call(document.querySelectorAll(".t-Button--passwordVisibility"),function(b){b.addEventListener("click",function(){
      var i=b.previousElementSibling,show=i.type==="password",t=show?"إخفاء كلمة المرور":"إظهار كلمة المرور";
      i.type=show?"text":"password";b.firstChild.className="apex-item-icon fa fa-"+(show?"eye":"eye-slash");b.setAttribute("aria-label",t);b.title=t;translate()})})}
  /* «نسيت كلمة المرور» asks the server on Live (PWD_RESET_*): here any 6 digits but 000000 pass, like the sign-up code */
  window.apex={server:{process:function(name,d){
    var r=name==="PWD_RESET_CHECK"?{ok:d.x02!=="000000"}:name==="PWD_RESET_SET"?{ok:true}:{seconds:60};
    return{then:function(ok){ok(r);return{always:function(f){f()}}}}}}};

  /* the rest of what Live keeps on an employee (LIVE-GAP-PORTAL gap 16, Mohamed 2026-12-05 «الحاجات اللى عرفناها من الlive»):
     company number (optional, as in Live), branch, department, job title. Same lists as the sign-up in index.html.
     APEX: new items P9999_COMPANY_NO, P9999_BRANCH, P9999_DEPT, P9999_JOB. */
  var WORK=[["P9999_COMPANY_NO","رقم الشركة (اختياري)","tel"],["P9999_BRANCH","الفرع",["المعبيلة", "العذيبة", "صحار", "عبري", "نزوى", "إبراء", "صلالة", "المقر الرئيسي"],"اختر الفرع"],
    ["P9999_DEPT","القسم",["الموارد البشرية", "التقنية", "الحسابات", "المبيعات والتصميم", "العمليات واللوجستيات", "التسويق", "التدريب والتطوير", "الدعم الفني"],"اختر القسم"],["P9999_JOB","المسمى الوظيفي","text","مثال: مصمم مطابخ"]];
  function work(){var at=$("P9999_PHONE_SIGN_UP_CONTAINER")||$("P9999_EMAIL_SIGN_UP_CONTAINER");
    if(!at||$("P9999_JOB_CONTAINER"))return;
    WORK.forEach(function(w){var c=$("P9999_EMAIL_SIGN_UP_CONTAINER").cloneNode(true);c.id=w[0]+"_CONTAINER";
      c.innerHTML=c.innerHTML.replace(/P9999_EMAIL_SIGN_UP/g,w[0]);[].forEach.call(c.querySelectorAll(".v2-hint,.v2-cc"),function(x){x.remove()});
      c.querySelector("label").textContent=w[1];var i=c.querySelector("input"),ic=c.querySelector(".apex-item-icon");if(ic)ic.remove();
      if(Array.isArray(w[2])){var sl=document.createElement("select");sl.id=sl.name=w[0];sl.className=i.className;sl.style.cssText="width:100%;appearance:auto";
        sl.innerHTML='<option value="">'+w[3]+"</option>"+w[2].map(function(o){return "<option>"+o+"</option>"}).join("");i.replaceWith(sl);i=sl}
      else{i.type=w[2];i.value="";i.placeholder=w[3]||"";i.removeAttribute("autocomplete");
        if(w[2]==="tel"){i.dir="ltr";i.maxLength=8;i.setAttribute("inputmode","numeric");i.placeholder="9XXX XXXX";hint(i,"الرقم الذي تستخدمه في العمل إن وُجد.")}}
      at.after(c);at=c})}
  function start(){phone();work();fix();tools();otp();demo();translate()}
  if(document.body)start();else document.addEventListener("DOMContentLoaded",start);
})();
