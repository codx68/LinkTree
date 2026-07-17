const greetingElement = document.getElementById('greeting');
const currentHour = new Date().getHours();

if (currentHour < 12) {
    greetingElement.textContent = "Good morning";
} else if (currentHour < 18) {
    greetingElement.textContent = "Good afternoon";
} else {
    greetingElement.textContent = "Good evening";
}

const shareBtn = document.getElementById('share-btn');
const shareText = document.getElementById('share-text');

shareBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
        shareText.textContent = "Copied!";
        shareBtn.style.background = "#22c55e";
        shareBtn.style.borderColor = "#22c55e";

        setTimeout(() => {
            shareText.textContent = "Share Page";
            shareBtn.style.background = ""; 
            shareBtn.style.borderColor = "";
        }, 2000);
    }).catch(err => {
        console.error("Failed to copy link: ", err);
    });
});