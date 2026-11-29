/* sb-doc-ack.js — shared library viewer + read-acknowledgement (WhatsApp OTP) for pages 3, 15, 16 (B-48).
   Injects the viewer template and ack dialog markup once if the page does not already have them. */
(function (init) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init(); })(function () {
(function () {
  if (document.querySelector('template[data-sb="doc-viewer"]')) return;
  document.body.insertAdjacentHTML('beforeend', "<template data-sb=\"doc-viewer\">\n  <div class=\"sb\" data-part=\"body\"><div class=\"flex gap-2 flex-wrap mb-3.5\"><span class=\"inline-flex items-center gap-1.5 h-7 px-3 rounded-full text-[12.5px] font-semibold whitespace-nowrap bg-[color:rgb(var(--sb-surface2))] text-[color:rgb(var(--sb-muted))] border border-[color:var(--sb-line)]\"><span data-pages></span></span></div><iframe class=\"w-full h-[calc(100vh-280px)] min-h-[420px] rounded-[14px] bg-[#525659]\" src=\"about:blank\" title=\"PDF\" data-pdf></iframe></div>\n  <div class=\"sb flex items-center gap-3 flex-wrap w-full\" data-part=\"foot\">\n    <label class=\"flex items-center gap-2.5 me-auto text-sm cursor-pointer select-none\" data-ack-need><input class=\"w-5 h-5 accent-[#0A8BA0]\" type=\"checkbox\" data-ackchk><span data-acklabel>قرأت المستند كاملًا وفهمته</span></label>\n    <button class=\"inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border border-transparent font-semibold text-sm whitespace-nowrap transition active:scale-[.98] disabled:opacity-45 disabled:pointer-events-none bg-[#0A8BA0] text-white hover:bg-[#077585] disabled:!opacity-35\" type=\"button\" data-acksign=\"\" data-ack-need disabled>أقر بالقراءة</button>\n    <div class=\"flex items-center gap-2.5 me-auto [&>svg]:box-content [&>svg]:p-[5px] [&>svg]:rounded-full [&>svg]:bg-[#2E8B57]/10 [&>svg]:text-[#2E8B57]\" data-ack-ok hidden><svg class=\"w-[18px] h-[18px] shrink-0\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m5 12 5 5 9-10\"/></svg><span><b class=\"block text-[13.5px] font-semibold\">قرأته وأقررت به</b><small class=\"block text-xs text-[color:rgb(var(--sb-muted))]\">تم تسجيل إقرارك</small></span></div>\n    <a class=\"inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border border-transparent font-semibold text-sm whitespace-nowrap transition active:scale-[.98] disabled:opacity-45 disabled:pointer-events-none bg-[color:rgb(var(--sb-surface))] border-[color:var(--sb-line2)] text-[color:rgb(var(--sb-ink))] hover:border-[#0A8BA0]\" href=\"#\" target=\"_blank\" rel=\"noopener\" data-newtab><svg class=\"w-[18px] h-[18px] shrink-0\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 4h6v6M20 4l-9 9M18 14v6H4V6h6\"/></svg>فتح في تبويب جديد</a>\n  </div>\n</template>\n<div class=\"sb\" data-sb=\"ack\">\n  <dialog class=\"border-0 p-0 bg-transparent text-[color:rgb(var(--sb-ink))] max-w-[100vw] backdrop:bg-[rgba(4,22,26,.4)] backdrop:backdrop-blur-sm\">\n    <div class=\"sb w-[min(400px,92vw)] p-[26px] rounded-[22px] bg-[color:rgb(var(--sb-surface))] shadow-[0_30px_60px_-24px_rgba(4,30,35,.5)] animate-[sbpop_.2s_ease-out]\" data-form>\n      <h3 class=\"mb-2 text-[19px] font-medium\">إقرار بالقراءة</h3>\n      <p class=\"mb-4 text-sm leading-[1.75] text-[color:rgb(var(--sb-ink2))]\">أقر بأنني قرأت «<span data-title></span>» كاملًا وفهمت ما ورد فيه، وألتزم بتطبيقه في عملي.</p>\n      <div class=\"flex gap-3 items-start mb-[18px] py-3.5 px-4 rounded-[14px] bg-[#D93B41]/5 border border-[#D93B41]/30 border-s-4 border-s-[#D93B41]\" role=\"note\"><svg class=\"w-5 h-5 text-[#D93B41] shrink-0\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3 2 20h20Z\"/><path d=\"M12 10v4M12 17h.01\"/></svg><div><b class=\"block text-[14.5px] font-medium text-[#B4262C] [html:not([data-theme=light])_&]:text-[#FF9195]\">لا يمكن التراجع عن الإقرار بعد حفظه.</b><span class=\"block mt-0.5 text-[13px] leading-[1.7] text-[color:rgb(var(--sb-ink2))]\">يُسجَّل باسمك وتاريخ اليوم، وتكون ملزمًا بتطبيق ما ورد في المستند.</span></div></div>\n      <div class=\"grid gap-1.5 mb-3.5 !mb-1.5\"><label class=\"text-[13px] font-medium text-[color:rgb(var(--sb-ink2))]\" for=\"sbAckOtp\">رمز التحقق</label><input class=\"h-[46px] w-full rounded-[14px] border border-[color:var(--sb-line2)] bg-[color:rgb(var(--sb-surface))] px-3.5 transition focus:outline-none focus:border-[#0A8BA0] focus:ring-4 focus:ring-[color:var(--sb-ring)]\" dir=\"ltr\" id=\"sbAckOtp\" type=\"text\" inputmode=\"numeric\" autocomplete=\"one-time-code\" maxlength=\"6\" pattern=\"[0-9]{6}\" required></div>\n      <p class=\"mb-1.5 text-[12.5px] text-[color:rgb(var(--sb-muted))]\" data-sent hidden>أرسلنا الرمز إلى واتساب <span dir=\"ltr\" data-phone></span>. <button type=\"button\" class=\"font-semibold text-[#0A8BA0] disabled:opacity-45 disabled:pointer-events-none\" data-resend disabled>إعادة الإرسال <span data-count></span></button></p>\n      <div class=\"text-[#C2333A] text-[13px] min-h-[1em]\" role=\"alert\" data-err></div>\n      <div class=\"flex justify-end gap-2 mt-3.5\"><button type=\"button\" class=\"inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border border-transparent font-semibold text-sm whitespace-nowrap transition active:scale-[.98] disabled:opacity-45 disabled:pointer-events-none bg-[color:rgb(var(--sb-surface))] border-[color:var(--sb-line2)] text-[color:rgb(var(--sb-ink))] hover:border-[#0A8BA0]\" data-cancel>إلغاء</button><button type=\"button\" data-submit class=\"inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border border-transparent font-semibold text-sm whitespace-nowrap transition active:scale-[.98] disabled:opacity-45 disabled:pointer-events-none bg-[#0A8BA0] text-white hover:bg-[#077585]\">أقر بالقراءة</button></div>\n    </div>\n  </dialog>\n</div>");
})();

/* ---- 06-doc-viewer ---- */
(function () {
    var tpl = document.querySelector('template[data-sb="doc-viewer"]'); if (!tpl) return;
    document.addEventListener('sb:doc-open', function (e) {
      var d = e.detail, body = tpl.content.querySelector('[data-part="body"]').cloneNode(true), foot = tpl.content.querySelector('[data-part="foot"]').cloneNode(true);
      /* APEX: need = 'need' or 'outdated' (prototype: "نسخة محدّثة") */
      var need = d.ack === 'need' || d.ack === 'outdated';
      body.querySelector('[data-pages]').textContent = d.pages || '';
      if (!d.pages) body.querySelector('[data-pages]').parentNode.hidden = true;
      if (d.url && window.matchMedia('(max-width: 760px)').matches) {
        /* APEX: phones can't show a PDF inside an iframe (blank) — show a button that opens it instead */
        var mb = document.createElement('div');
        mb.className = 'grid place-items-center text-center gap-3 py-10 px-5 text-[color:rgb(var(--sb-muted))] border-[1.5px] border-dashed border-[color:var(--sb-line2)] rounded-[20px]';
        mb.innerHTML = '<span>عرض الملف داخل الصفحة غير متاح على الجوال.</span><a class="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border border-transparent font-semibold text-sm whitespace-nowrap transition active:scale-[.98] bg-[#0A8BA0] text-white hover:bg-[#077585]" target="_blank" rel="noopener">افتح المستند</a>';
        mb.querySelector('a').href = d.url;
        body.querySelector('[data-pdf]').replaceWith(mb); foot.querySelector('[data-newtab]').remove();
      }
      else if (d.url) { body.querySelector('[data-pdf]').src = d.url; foot.querySelector('[data-newtab]').href = d.url; }
      else { /* APEX: no file (DOCUMENT_CONTENT is NULL) — prototype shows "الملف غير متاح." */
        var em = document.createElement('div');
        em.className = 'grid place-items-center text-center gap-2 py-10 px-5 text-[color:rgb(var(--sb-muted))] border-[1.5px] border-dashed border-[color:var(--sb-line2)] rounded-[20px]';
        em.textContent = 'الملف غير متاح.';
        body.querySelector('[data-pdf]').replaceWith(em); foot.querySelector('[data-newtab]').remove();
      }
      foot.querySelector('[data-acksign]').dataset.acksign = d.doc;
      if (d.ack === 'outdated') foot.querySelector('[data-acklabel]').textContent = 'قرأت النسخة المحدّثة كاملة';
      foot.querySelectorAll('[data-ack-need]').forEach(function (el) { el.hidden = !need; });
      foot.querySelector('[data-ack-ok]').hidden = d.ack !== 'ok';
      if (!window.sbDrawer) { if (d.url) window.open(d.url, '_blank'); return; }
      sbDrawer.open({ title: d.title, wide: true }); sbDrawer.body.appendChild(body); sbDrawer.foot.appendChild(foot); sbDrawer.foot.hidden = false;
    });
    document.addEventListener('change', function (e) { if (e.target.matches('[data-ackchk]')) { var b = document.querySelector('[data-acksign]'); if (b) b.disabled = !e.target.checked; } });
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-acksign]'); if (b && !b.disabled) { var h = document.querySelector('#sbDrawerTitle'); document.dispatchEvent(new CustomEvent('sb:ack-ask', { detail: { id: b.dataset.acksign, title: h ? h.textContent : '' } })); } });
    /* APEX: deep link (P5_DOC_ID) removed — the item does not exist */
  })({});

/* ---- 07-ack-dialog (APEX: WhatsApp OTP instead of password) ----
   Replaces the temporary "سيتوفر قريبًا" sb:ack-ask handler in the page JS.
   Ajax: OTP_REQUEST (x01 = doc) · OTP_VERIFY (x01 = doc, x02 = code). All rules are checked in SINDBAD_OTP. */
(function () {
    var root = document.querySelector('[data-sb="ack"]'); if (!root) return;
    var dlg = root.querySelector('dialog'), form = root.querySelector('[data-form]'), /* APEX: no nested <form> inside the page form */ err = root.querySelector('[data-err]'),
        otp = root.querySelector('#sbAckOtp'), sent = root.querySelector('[data-sent]'), phone = root.querySelector('[data-phone]'),
        resend = root.querySelector('[data-resend]'), count = root.querySelector('[data-count]'),
        submit = root.querySelector('[data-submit]'), docId = null, timer = null;
    var MSG = {
      no_access: 'لا تملك صلاحية على هذا المستند.',
      not_needed: 'هذا المستند لا يحتاج إقرارًا، أو أقررت به بالفعل.',
      no_file: 'الملف غير متاح حاليًا.',
      no_phone: 'لا يوجد رقم واتساب مسجّل في حسابك.',
      send_failed: 'تعذّر إرسال الرمز. حاول مرة أخرى.',
      format: 'أدخل الرمز المكوّن من 6 أرقام.',
      no_code: 'لا يوجد رمز صالح. اطلب رمزًا جديدًا.',
      expired: 'انتهت صلاحية الرمز. اطلب رمزًا جديدًا.',
      locked: 'تجاوزت عدد المحاولات. اطلب رمزًا جديدًا.'
    };
    function countdown(sec) {
      clearInterval(timer); resend.disabled = true;
      var left = sec | 0;
      (function tick() { count.textContent = left > 0 ? '(' + left + ')' : ''; if (left <= 0) { clearInterval(timer); resend.disabled = false; } left--; })();
      timer = setInterval(function () { count.textContent = left > 0 ? '(' + left + ')' : ''; if (left <= 0) { clearInterval(timer); resend.disabled = false; } left--; }, 1000);
    }
    function ask() {
      err.textContent = ''; resend.disabled = true;
      return apex.server.process('OTP_REQUEST', { x01: docId }).then(function (r) {
        if (r && r.ok) { phone.textContent = r.phone || ''; sent.hidden = false; countdown(r.seconds || 60); otp.focus(); }
        else if (r && r.code === 'wait') { phone.textContent = r.phone || ''; sent.hidden = false; countdown(r.seconds); err.textContent = 'تم إرسال رمز منذ قليل. يمكنك طلب رمز جديد بعد ' + r.seconds + ' ثانية.'; }
        else { err.textContent = MSG[r && r.code] || 'تعذّر إرسال الرمز. حاول مرة أخرى.'; resend.disabled = false; }
      }, function () { err.textContent = 'تعذّر الاتصال. حاول مرة أخرى.'; resend.disabled = false; });
    }
    document.addEventListener('sb:ack-ask', function (e) {
      docId = e.detail.id; root.querySelector('[data-title]').textContent = e.detail.title || '';
      err.textContent = ''; otp.value = ''; sent.hidden = true; phone.textContent = ''; submit.disabled = false;
      dlg.showModal(); setTimeout(function () { otp.focus(); }, 50);
      ask();
    });
    resend.addEventListener('click', function () { if (!resend.disabled) ask(); });
    otp.addEventListener('input', function () { otp.value = otp.value.replace(/[^0-9]/g, '').slice(0, 6); });
    root.querySelector('[data-cancel]').addEventListener('click', function () { clearInterval(timer); dlg.close(); });
    otp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); verify(); } });
    submit.addEventListener('click', verify);
    function verify() {
      if (!/^[0-9]{6}$/.test(otp.value)) { err.textContent = MSG.format; otp.focus(); return; }
      submit.disabled = true; err.textContent = '';
      apex.server.process('OTP_VERIFY', { x01: docId, x02: otp.value }).then(function (r) {
        if (r && r.ok) {
          clearInterval(timer); dlg.close(); if (window.sbDrawer) sbDrawer.close();
          (window.sbToast || alert)('تم تسجيل إقرارك بقراءة «' + root.querySelector('[data-title]').textContent + '».');
          setTimeout(function () { location.reload(); }, 1400);
          return;
        }
        submit.disabled = false;
        if (r && r.code === 'wrong') err.textContent = 'الرمز غير صحيح. متبقٍ ' + r.left + ' ' + (r.left === 1 ? 'محاولة' : 'محاولات') + '.';
        else err.textContent = MSG[r && r.code] || 'تعذّر حفظ الإقرار.';
        if (r && (r.code === 'expired' || r.code === 'locked' || r.code === 'no_code')) { clearInterval(timer); count.textContent = ''; resend.disabled = false; }
        otp.select();
      }, function () { submit.disabled = false; err.textContent = 'تعذّر الاتصال. حاول مرة أخرى.'; });
    }
  })({});

/* ---- doc cards (SINDBAD_LIB.doc_card) open the viewer on any page ---- */
(function () {
  document.addEventListener('click', function (e) { var d = e.target.closest('[data-doc-card]'); if (d) { e.preventDefault(); document.dispatchEvent(new CustomEvent('sb:doc-open', { detail: Object.assign({}, d.dataset) })); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches('[data-doc-card]')) e.target.click(); });
})();
});
