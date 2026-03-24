export function timeSession (expirationDate) {
    let now = new Date();
    const offset = now.getTimezoneOffset();
    now = Math.round(now.getTime() / (1000 * 60))
    let expire = Math.round(expirationDate.getTime() / (1000 * 60));
    return Math.round(expire - (now - offset));
}
