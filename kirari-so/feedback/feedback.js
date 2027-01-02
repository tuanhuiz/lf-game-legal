/* Kirari-sō feedback form (KS-459). No cookies, no tracking, no third-party scripts. */
(function () {
  'use strict';
  var MAX = 1000;
  var LANGS = ['ja', 'en', 'vi'];
  var PRIVACY = '<a href="../privacy/">';
  var MAIL = '<a href="mailto:lfglobal.appdev@gmail.com?subject=Kirari-so%20support">lfglobal.appdev@gmail.com</a>';
  var SUPPORT = '<a href="../support/">';

  var T = {
    en: {
      title: 'Kirari-sō (キラリ荘) Feedback', h1: 'Feedback',
      navPrivacy: 'Privacy', navTerms: 'Terms', navSupport: 'Support',
      intro: 'Tell us about bugs, ideas for new features, or outfits and pets you would like to see. We read every message, but we cannot reply to each one.',
      independent: 'This form is separate from app store reviews. You are always free to rate or review the game on Google Play or the App Store, whatever you send here.',
      catLabel: 'Category', required: '(required)', optional: '(optional)',
      catBug: 'Bug report', catFeature: 'Feature idea', catFashionPet: 'Fashion & Pet idea', catOther: 'Other',
      msgLabel: 'Message', msgHint: 'For bugs, please say what you were doing and what happened.',
      counter: '{n} / 1,000',
      emailLabel: 'Email', emailHint: 'Only if you would like us to be able to contact you about this message.',
      warning: 'Please do not include passwords or personal information (such as your real name, address or phone number) in your message. See our ' + PRIVACY + 'Privacy Policy</a> for how feedback is handled.',
      submit: 'Send feedback', sending: 'Sending…',
      successTitle: 'Thank you!', successBody: 'Your feedback has been sent.', sendAnother: 'Send another message',
      otherHeading: 'Other ways to contact us',
      otherBody: 'For help with a specific problem, you can also email ' + MAIL + '. See the ' + SUPPORT + 'Support page</a> for details to include.',
      errCategory: 'Please choose a category.',
      errMessage: 'Please enter a message.',
      errTooLong: 'Your message is too long. Please keep it to 1,000 characters or fewer.',
      errEmail: 'Please enter a valid email address, or leave it blank.',
      errFix: 'Please check the highlighted fields.',
      errRate: 'You have sent several messages recently. Please try again later.',
      errCap: 'We have received a lot of feedback today. Please try again tomorrow, or email us.',
      errNetwork: 'Could not send. Please check your connection and try again.',
      errServer: 'Something went wrong on our side. Please try again later, or email us.'
    },
    ja: {
      title: 'Kirari-sō（キラリ荘）ご意見・ご要望', h1: 'ご意見・ご要望',
      navPrivacy: 'プライバシー', navTerms: '利用規約', navSupport: 'サポート',
      intro: '不具合のご報告、新機能のご要望、ほしいお洋服やペットのアイデアなどをお聞かせください。すべてのメッセージに目を通していますが、個別のお返事はできかねます。',
      independent: 'このフォームはアプリストアのレビューとは別のものです。ここでの送信内容にかかわらず、Google Play や App Store でいつでも自由に評価・レビューしていただけます。',
      catLabel: '種類', required: '（必須）', optional: '（任意）',
      catBug: '不具合の報告', catFeature: '機能のご要望', catFashionPet: 'お洋服・ペットのアイデア', catOther: 'その他',
      msgLabel: 'メッセージ', msgHint: '不具合の場合は、何をしていたときに何が起きたかをお書きください。',
      counter: '{n} / 1,000文字',
      emailLabel: 'メールアドレス', emailHint: 'このメッセージについて連絡を受けてもよい場合のみご記入ください。',
      warning: 'パスワードや個人情報（本名・住所・電話番号など）は書かないでください。ご意見の取り扱いについては' + PRIVACY + 'プライバシーポリシー</a>をご覧ください。',
      submit: '送信する', sending: '送信中…',
      successTitle: 'ありがとうございました！', successBody: 'ご意見を送信しました。', sendAnother: '別のメッセージを送る',
      otherHeading: 'その他のお問い合わせ方法',
      otherBody: '具体的なトラブルについては、' + MAIL + ' までメールでもお問い合わせいただけます。記載していただきたい内容は' + SUPPORT + 'サポートページ</a>をご覧ください。',
      errCategory: '種類を選んでください。',
      errMessage: 'メッセージを入力してください。',
      errTooLong: 'メッセージが長すぎます。1,000文字以内にしてください。',
      errEmail: '正しいメールアドレスを入力するか、空欄のままにしてください。',
      errFix: '入力内容をご確認ください。',
      errRate: '短時間に何度も送信されています。しばらくしてからもう一度お試しください。',
      errCap: '本日はたくさんのご意見をいただいています。明日もう一度お試しいただくか、メールでお送りください。',
      errNetwork: '送信できませんでした。通信環境をご確認のうえ、もう一度お試しください。',
      errServer: 'エラーが発生しました。しばらくしてからもう一度お試しいただくか、メールでお送りください。'
    },
    vi: {
      title: 'Kirari-sō (キラリ荘) Góp ý', h1: 'Góp ý',
      navPrivacy: 'Quyền riêng tư', navTerms: 'Điều khoản', navSupport: 'Hỗ trợ',
      intro: 'Hãy cho chúng tôi biết về lỗi, ý tưởng tính năng mới, hoặc trang phục và thú cưng bạn muốn có. Chúng tôi đọc mọi góp ý nhưng không thể trả lời từng tin nhắn.',
      independent: 'Biểu mẫu này tách biệt với đánh giá trên cửa hàng ứng dụng. Dù bạn gửi gì ở đây, bạn luôn có thể tự do chấm điểm hoặc đánh giá game trên Google Play hay App Store.',
      catLabel: 'Loại góp ý', required: '(bắt buộc)', optional: '(không bắt buộc)',
      catBug: 'Báo lỗi', catFeature: 'Ý tưởng tính năng', catFashionPet: 'Ý tưởng trang phục & thú cưng', catOther: 'Khác',
      msgLabel: 'Nội dung', msgHint: 'Nếu báo lỗi, hãy cho biết bạn đang làm gì và chuyện gì đã xảy ra.',
      counter: '{n} / 1.000 ký tự',
      emailLabel: 'Email', emailHint: 'Chỉ điền nếu bạn muốn chúng tôi có thể liên hệ với bạn về góp ý này.',
      warning: 'Vui lòng không ghi mật khẩu hay thông tin cá nhân (như họ tên thật, địa chỉ, số điện thoại) vào nội dung. Xem ' + PRIVACY + 'Chính sách quyền riêng tư</a> để biết cách chúng tôi xử lý góp ý.',
      submit: 'Gửi góp ý', sending: 'Đang gửi…',
      successTitle: 'Cảm ơn bạn!', successBody: 'Góp ý của bạn đã được gửi.', sendAnother: 'Gửi góp ý khác',
      otherHeading: 'Cách liên hệ khác',
      otherBody: 'Nếu cần hỗ trợ về một sự cố cụ thể, bạn cũng có thể gửi email tới ' + MAIL + '. Xem ' + SUPPORT + 'trang Hỗ trợ</a> để biết nên gửi kèm thông tin gì.',
      errCategory: 'Vui lòng chọn loại góp ý.',
      errMessage: 'Vui lòng nhập nội dung.',
      errTooLong: 'Nội dung quá dài. Vui lòng viết tối đa 1.000 ký tự.',
      errEmail: 'Vui lòng nhập email hợp lệ hoặc để trống.',
      errFix: 'Vui lòng kiểm tra các ô được đánh dấu.',
      errRate: 'Bạn đã gửi nhiều lần trong thời gian ngắn. Vui lòng thử lại sau.',
      errCap: 'Hôm nay chúng tôi đã nhận rất nhiều góp ý. Vui lòng thử lại vào ngày mai hoặc gửi email.',
      errNetwork: 'Không gửi được. Vui lòng kiểm tra kết nối mạng rồi thử lại.',
      errServer: 'Đã có lỗi từ phía chúng tôi. Vui lòng thử lại sau hoặc gửi email.'
    }
  };
  var SERVER_ERR = { rate_limited: 'errRate', daily_cap: 'errCap', too_long: 'errTooLong', invalid_email: 'errEmail' };

  var $ = function (id) { return document.getElementById(id); };
  var params = new URLSearchParams(location.search);
  var form = $('fb-form'), msg = $('fb-message'), email = $('fb-email');
  var statusEl = $('fb-status'), submitBtn = $('fb-submit');
  var endpointMeta = document.querySelector('meta[name="feedback-endpoint"]');
  var ENDPOINT = endpointMeta ? endpointMeta.content : '';
  var lang = 'en';
  var errors = {};          // field -> i18n key (re-rendered on language change)
  var statusKey = '';
  var sending = false;

  function pickLang() {
    var q = (params.get('lang') || '').toLowerCase();
    if (LANGS.indexOf(q) >= 0) return q;
    var nav = navigator.language || (navigator.languages && navigator.languages[0]) || '';
    nav = nav.toLowerCase();
    if (nav.indexOf('ja') === 0) return 'ja';
    if (nav.indexOf('vi') === 0) return 'vi';
    return 'en';
  }

  function cleanVersion(v) {
    v = (v || '').trim();
    return /^[0-9A-Za-z._+-]{1,32}$/.test(v) ? v : '';
  }

  function t(key) { return T[lang][key] || T.en[key] || ''; }

  function updateCounter() {
    $('msg-count').textContent = t('counter').replace('{n}', msg.value.length.toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-US'));
  }

  function renderErrors() {
    [['category', 'cat-err', $('cat-group')], ['message', 'msg-err', msg], ['email', 'email-err', email]].forEach(function (f) {
      var el = $(f[1]), key = errors[f[0]];
      el.hidden = !key;
      el.textContent = key ? t(key) : '';
      if (key) f[2].setAttribute('aria-invalid', 'true'); else f[2].removeAttribute('aria-invalid');
    });
    statusEl.textContent = statusKey ? t(statusKey) : '';
    statusEl.className = 'status' + (statusKey ? ' is-error' : '');
  }

  function applyLang(l) {
    lang = l;
    document.documentElement.lang = l;
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    // Only our own constant strings above are inserted as HTML (links); never user input.
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === l ? 'true' : 'false');
    });
    $('fb-lang').value = l;
    if (sending) submitBtn.textContent = t('sending');
    updateCounter();
    renderErrors();
  }

  function validate() {
    errors = {};
    var cat = form.querySelector('input[name="category"]:checked');
    if (!cat) errors.category = 'errCategory';
    var m = msg.value.trim();
    if (!m) errors.message = 'errMessage';
    else if (msg.value.length > MAX) errors.message = 'errTooLong';
    var e = email.value.trim();
    if (e && (e.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))) errors.email = 'errEmail';
    return Object.keys(errors).length === 0;
  }

  function focusFirstError() {
    if (errors.category) form.querySelector('input[name="category"]').focus();
    else if (errors.message) msg.focus();
    else if (errors.email) email.focus();
  }

  function setSending(on) {
    sending = on;
    submitBtn.disabled = on;
    submitBtn.textContent = on ? t('sending') : t('submit');
    form.setAttribute('aria-busy', on ? 'true' : 'false');
  }

  function onSubmit(ev) {
    ev.preventDefault();
    if (sending) return;
    statusKey = '';
    if (!validate()) { statusKey = 'errFix'; renderErrors(); focusFirstError(); return; }
    renderErrors();
    var payload = {
      category: form.querySelector('input[name="category"]:checked').value,
      message: msg.value.trim(),
      email: email.value.trim(),
      app_version: $('fb-version').value,
      lang: lang,
      website: $('fb-website').value
    };
    setSending(true);
    var ctrl = ('AbortController' in window) ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      credentials: 'omit',
      cache: 'no-store',
      referrerPolicy: 'no-referrer',
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) { return { res: res, data: data }; });
    }).then(function (r) {
      clearTimeout(timer);
      setSending(false);
      if (r.res.ok && r.data && r.data.ok) { showDone(); return; }
      var code = r.data && r.data.error;
      var key = SERVER_ERR[code] || 'errServer';
      if (key === 'errTooLong') errors.message = key;
      if (key === 'errEmail') errors.email = key;
      statusKey = key;
      renderErrors();
    }).catch(function () {
      clearTimeout(timer);
      setSending(false);
      statusKey = 'errNetwork';
      renderErrors();
    });
  }

  function showDone() {
    form.reset();
    $('fb-version').value = cleanVersion(params.get('v'));
    $('fb-lang').value = lang;
    errors = {}; statusKey = '';
    updateCounter(); renderErrors();
    form.hidden = true;
    var done = $('fb-done');
    done.hidden = false;
    done.focus();
  }

  document.querySelectorAll('.lang-switch button').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
  });
  msg.addEventListener('input', function () {
    updateCounter();
    if (errors.message && msg.value.trim() && msg.value.length <= MAX) { delete errors.message; renderErrors(); }
  });
  form.addEventListener('change', function (e) {
    if (e.target.name === 'category' && errors.category) { delete errors.category; renderErrors(); }
  });
  email.addEventListener('input', function () { if (errors.email) { delete errors.email; renderErrors(); } });
  form.addEventListener('submit', onSubmit);
  $('fb-again').addEventListener('click', function () {
    $('fb-done').hidden = true;
    form.hidden = false;
    form.querySelector('input[name="category"]').focus();
  });

  $('fb-version').value = cleanVersion(params.get('v'));
  form.hidden = false;
  applyLang(pickLang());
})();
