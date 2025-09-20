// public/main.js
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('uploadForm');
  const result = document.getElementById('result');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    result.style.display = 'none';
    result.textContent = '';

    const fileInput = document.getElementById('upfile');
    if (!fileInput.files || fileInput.files.length === 0) {
      result.style.display = 'block';
      result.textContent = 'Please choose a file first.';
      return;
    }

    const formData = new FormData();
    // Must use field name 'upfile'
    formData.append('upfile', fileInput.files[0]);

    try {
      const resp = await fetch('/api/fileanalyse', {
        method: 'POST',
        body: formData
      });

      const json = await resp.json();

      if (!resp.ok) {
        result.style.display = 'block';
        result.textContent = 'Error: ' + (json.error || resp.statusText);
        return;
      }

      result.style.display = 'block';
      result.innerHTML = '<pre>' + JSON.stringify(json, null, 2) + '</pre>';
    } catch (err) {
      result.style.display = 'block';
      result.textContent = 'Network error: ' + err.message;
    }
  });
});
