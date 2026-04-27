function analyzeText() {
    // Yahan 'userInput' ko badal kar 'textInput' kar diya gaya hai
    const text = document.getElementById('textInput').value;
    
    if (text.length < 10) { alert("Bhai, thora zyada text toh likho!"); return; }

    const words = text.trim().split(/\s+/).length;
    const readingTime = Math.ceil(words / 200);
    let score = 0;

    // Simple SEO Logic
    if (words > 300) score += 40;
    if (text.includes("best") || text.includes("how to")) score += 30;
    if (text.length > 1000) score += 30;

    document.getElementById('result').style.display = "block";
    document.getElementById('wordCount').innerText = "📄 Total Words: " + words;
    document.getElementById('readingTime').innerText = "⏱️ Reading Time: ~" + readingTime + " min";
    document.getElementById('seoScore').innerText = "🎯 SEO Score: " + score + "/100";
}

function clearText() {
    // Yahan bhi 'userInput' ko 'textInput' kar diya hai
    document.getElementById('textInput').value = "";
    document.getElementById('result').style.display = "none";
}