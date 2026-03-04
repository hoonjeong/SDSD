// 로그인 페이지

function initLoginPage() {
  const form = document.getElementById('login-form');
  const errorEl = document.getElementById('login-error');
  const idInput = document.getElementById('login-id');
  const pwInput = document.getElementById('login-pw');

  form.onsubmit = function(e) {
    e.preventDefault();
    errorEl.textContent = '';

    const id = idInput.value.trim();
    const pw = pwInput.value;

    if (!id || !pw) {
      errorEl.textContent = '아이디와 비밀번호를 입력하세요.';
      return;
    }

    if (login(id, pw)) {
      idInput.value = '';
      pwInput.value = '';
      showApp();
    } else {
      errorEl.textContent = '아이디 또는 비밀번호가 올바르지 않습니다.';
      pwInput.value = '';
      pwInput.focus();
    }
  };
}
