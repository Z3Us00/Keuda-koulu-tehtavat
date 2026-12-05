const btn = document.getElementById('theme');

btn.addEventListener("click", () => {
    const theme = localStorage.getItem("theme");
    if(theme === "light"){
        localStorage.setItem("theme", "dark");
    }
    else{
        localStorage.setItem("theme", "light");
    }
    document.documentElement.dataset.theme = theme;
});
