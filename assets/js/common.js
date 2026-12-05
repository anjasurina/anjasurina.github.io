document.addEventListener("click", function (event) {
  const toggleBtn = event.target.closest("button.tldr-toggle");
  if (toggleBtn) {
    const summary = document.getElementById(toggleBtn.getAttribute("aria-controls"));
    if (!summary) return;
    const open = summary.hidden;
    summary.hidden = !open;
    toggleBtn.setAttribute("aria-expanded", String(open));
    toggleBtn.closest("li")?.classList.toggle("tldr-open", open);
    return;
  }

  if (event.target.closest("a, button, .more-authors")) return;
  const selection = window.getSelection();
  if (selection && selection.toString().length > 0) return;

  const item = event.target.closest(".publications ol.bibliography > li");
  if (!item) return;
  const summary = item.querySelector(".tldr");
  if (!summary) return;

  const open = summary.hidden;
  summary.hidden = !open;
  item.classList.toggle("tldr-open", open);
  const btn = item.querySelector("button.tldr-toggle");
  if (btn) btn.setAttribute("aria-expanded", String(open));
});

$(document).ready(function () {
  // add toggle functionality to abstract and bibtex buttons
  $("a.abstract").click(function () {
    $(this).parent().parent().find(".abstract.hidden").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden.open").toggleClass("open");
  });
  $("a.bibtex").click(function () {
    $(this).parent().parent().find(".abstract.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden").toggleClass("open");
  });
  $("a").removeClass("waves-effect waves-light");

  // bootstrap-toc
  if ($("#toc-sidebar").length) {
    // remove related publications years from the TOC
    $(".publications h2").each(function () {
      $(this).attr("data-toc-skip", "");
    });
    var navSelector = "#toc-sidebar";
    var $myNav = $(navSelector);
    Toc.init($myNav);
    $("body").scrollspy({
      target: navSelector,
      offset: 100,
    });
  }

  // add css to jupyter notebooks
  const cssLink = document.createElement("link");
  cssLink.href = "../css/jupyter.css";
  cssLink.rel = "stylesheet";
  cssLink.type = "text/css";

  // `determineComputedTheme` lives in theme.js, which is only loaded when
  // `site.enable_darkmode` is true. Fall back to "light" otherwise so the
  // popover/TOC setup below this point still runs.
  let jupyterTheme = typeof determineComputedTheme === "function" ? determineComputedTheme() : "light";

  $(".jupyter-notebook-iframe-container iframe").each(function () {
    $(this).contents().find("head").append(cssLink);

    if (jupyterTheme == "dark") {
      $(this).bind("load", function () {
        $(this).contents().find("body").attr({
          "data-jp-theme-light": "false",
          "data-jp-theme-name": "JupyterLab Dark",
        });
      });
    }
  });

  // trigger popovers
  $('[data-toggle="popover"]').popover({
    trigger: "hover",
  });
});
