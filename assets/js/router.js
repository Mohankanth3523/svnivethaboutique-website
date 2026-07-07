export function initializeRouter() {

    const page = getCurrentPage();

    document.body.dataset.page = page;

    return page;

}

function getCurrentPage() {

    if (document.body.dataset.page) {
        return document.body.dataset.page;
    }

    const path = window.location.pathname;

    const fileName = path.split("/").pop() || "index.html";

    return fileName.replace(".html", "");

}