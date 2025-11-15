import axios from "axios";
window.axios = axios;

window.axios.defaults.headers.common["X-Requested-With"] = "XMLHttpRequest";

// Attach CSRF token from Blade meta for Laravel VerifyCsrfToken middleware
const csrf =
    document.head && document.head.querySelector('meta[name="csrf-token"]');
if (csrf && csrf.content) {
    window.axios.defaults.headers.common["X-CSRF-TOKEN"] = csrf.content;
}
