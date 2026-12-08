// 塾生ページの見本（個人 Pages）だけの小さな動き。
// ・?lang=en で開かれたら、英語の見本へ移る（起業塾HPの英語のページから来たとき）
// ・スマホのメニュー（「塾生メニュー」）を開け閉めする
// ・作業カレンダーの Google カレンダーの枠を、画面の幅で月表示（広い画面）か予定リスト（760px 以下）にして読み込む
(function () {
  var base = "/ehime-entre-preview/e-lab-members/";
  var params = new URLSearchParams(location.search);
  if (params.get("lang") === "en" && location.pathname.indexOf(base + "en/") !== 0) {
    location.replace(base + "en/" + location.pathname.slice(base.length) + location.hash);
    return;
  }
  document.addEventListener("DOMContentLoaded", function () {
    var narrow = window.matchMedia("(max-width: 760px)").matches;
    var frames = document.querySelectorAll("iframe[data-src]");
    for (var i = 0; i < frames.length; i++) {
      var url = new URL(frames[i].getAttribute("data-src"));
      url.searchParams.set("mode", narrow ? "AGENDA" : "MONTH");
      frames[i].src = url.toString();
    }
    var sidebar = document.querySelector(".sidebar");
    var toggle = document.querySelector(".mobile-toggle");
    if (!sidebar || !toggle) return;
    var backdrop = null;
    function close() {
      sidebar.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      if (backdrop) backdrop.remove();
      backdrop = null;
    }
    toggle.addEventListener("click", function () {
      sidebar.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      backdrop = document.createElement("button");
      backdrop.type = "button";
      backdrop.className = "demo-backdrop";
      backdrop.setAttribute("aria-label", document.documentElement.lang === "en" ? "Close the menu" : "メニューを閉じる");
      backdrop.addEventListener("click", close);
      document.body.append(backdrop);
    });
    var closeButton = sidebar.querySelector(".icon-button");
    if (closeButton) closeButton.addEventListener("click", close);
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") close();
    });
  });
})();
