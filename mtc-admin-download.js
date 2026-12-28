// =========================================
// MTC ADMIN DOWNLOAD CONFIGURATION
// =========================================
const MTC_APPLICATION = {
    version: "1.0.0",
    size: "152 MB",
    downloadUrl: "https://github.com/Midwest-TC/Midwest-Toy-Connections-Website/releases/download/v1.0.0/MTC.Admin.Setup.exe"
};
document.addEventListener("DOMContentLoaded", () => {
    const downloadButton = document.getElementById("downloadButton");
    const applicationVersion = document.getElementById("applicationVersion");
    const applicationSize = document.getElementById("applicationSize");
    const downloadStatus = document.getElementById("downloadStatus");
    const currentYear = document.getElementById("currentYear");
    applicationVersion.textContent = `Version ${MTC_APPLICATION.version}`;
    applicationSize.textContent = MTC_APPLICATION.size;
    currentYear.textContent = new Date().getFullYear();
    let validDownloadUrl = false;
    try {
        const url = new URL(MTC_APPLICATION.downloadUrl);
        validDownloadUrl =
            url.protocol === "https:" &&
            url.hostname === "github.com" &&
            url.pathname.includes("/releases/download/");
    } catch {
        validDownloadUrl = false;
    }
    if (validDownloadUrl) {
        downloadButton.href = MTC_APPLICATION.downloadUrl;
        downloadButton.removeAttribute("aria-disabled");
        downloadStatus.hidden = true;
    } else {
        downloadButton.removeAttribute("href");
        downloadButton.setAttribute("aria-disabled", "true");
        downloadStatus.textContent = "The installer is not currently available.";
        downloadStatus.hidden = false;
    }
});
// =========================================
// END OF MTC ADMIN DOWNLOAD
// =========================================
