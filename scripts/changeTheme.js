// cambiar modo theme
const btnTheme = document.querySelector('.themeMode button');




btnTheme.addEventListener("click", () => {
    console.log("click")
    if (document.documentElement.classList.contains("darkmode")) {
        document.documentElement.classList.remove("darkmode");
        localStorage.setItem('theme', "light");

    } else {

        document.documentElement.classList.add("darkmode");
        localStorage.setItem('theme', 'dark');
    }
});

