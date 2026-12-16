// 同一次瀏覽只播一次 preloader（或使用者偏好減少動態）——放在 <body> 開頭同步執行，避免閃爍
if (sessionStorage.getItem('ytp-seen') || matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelector('.preloader').remove();
  else document.body.classList.add('is-loading');
