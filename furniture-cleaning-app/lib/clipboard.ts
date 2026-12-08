/**
 * Копирует текст в буфер обмена. navigator.clipboard требует secure
 * context и может быть недоступен в части мобильных WebView — в этом
 * случае откатываемся на классический приём с временным textarea и
 * document.execCommand('copy'), который работает почти везде.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
}
