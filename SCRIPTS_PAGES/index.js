const main = document.body;

const INTRO_VIDEO = document.querySelector(".video-intro");
const VIDEO = document.querySelector("video");

const FOOT_PAGE = document.querySelectorAll("footer #foot");
const MENU_USER = document.querySelector(".usr-nav");
const SUB_TITLE = document.querySelector(".sub-title-page");
const ALT_ICON_MENU = document.querySelector(".fa-bars");
const ALT_ICON_THEME = document.querySelector(".fa-sun");
const ICON_SCL = document.querySelectorAll(".icon-social-foot");

setTimeout(() => {
  INTRO_VIDEO.classList.add("play");
},1000);
VIDEO.addEventListener("ended", () => {
  INTRO_VIDEO.style.display = "none";
});

function THEME_PAGE() {
  const THEME_BODY = main.getAttribute("data-theme");
  const THEME_ALT_BODY = THEME_BODY === "light" ? "dark" : "light";
  main.setAttribute("data-theme", THEME_ALT_BODY);
  ALT_ICON_THEME.classList.toggle("fa-moon");
}

function NAVEGATION_MENU(){
   MENU_USER.classList.toggle("left-menu-act");
   SUB_TITLE.classList.toggle("visibility-o");
   ALT_ICON_MENU.classList.toggle("fa-times");
}

const links = {
  url: [
    "https://github.com/Dev-Alexandre-jun",
    "https://www.instagram.com/_dos_ultimos_?knvt=cHUyeW96bTBrdzF3&utm_source=qr",
    "https://open.spotify.com/user/31j5qwyjzygx7r6xxr4ajzna7elm?si=VCotIXtpRI2dJcyU7ioqyA&utm_source=copy-link"
  ]
};

ICON_SCL.forEach(function(icon, pst) {
  icon.addEventListener("click", () => {
    window.location.href = links.url[pst];
  });
});
