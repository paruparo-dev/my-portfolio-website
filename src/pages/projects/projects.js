(() => {
  function setupProjectDetails() {
    const dialog = document.querySelector(".project-dialog");
    const dialogTitle = document.getElementById("dialog-title");
    const dialogDetails = document.getElementById("dialog-details");

    document.querySelectorAll(".project-card").forEach((card) => {
      const heading = card.querySelector("h3");
      const details = card.querySelector(".project-details");
      const link = card.querySelector(".project-link");
      if (!heading || !details) return;

      const title = heading.textContent;
      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "project-trigger";
      trigger.textContent = title;
      trigger.setAttribute("aria-haspopup", "dialog");
      heading.replaceChildren(trigger);

      trigger.addEventListener("click", () => {
        dialogTitle.textContent = title;
        dialogDetails.replaceChildren(details.content.cloneNode(true));
        if (link) dialogDetails.append(link.cloneNode(true));
        dialog.showModal();
      });
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  }

  async function showProjectsAtRoot(projectsUrl) {
    try {
      const response = await fetch(projectsUrl);
      if (!response.ok) return;

      const source = new DOMParser().parseFromString(await response.text(), "text/html");
      const projects = source.getElementById("projects");
      const dialog = source.querySelector(".project-dialog");
      if (!projects || !dialog) return;

      // Resolve local resources from the Projects folder before moving its markup.
      for (const element of projects.querySelectorAll("[href], [src]")) {
        for (const attribute of ["href", "src"]) {
          const value = element.getAttribute(attribute);
          if (value && !value.startsWith("#")) {
            element.setAttribute(attribute, new URL(value, projectsUrl));
          }
        }
      }
      document.getElementById("projects").replaceWith(projects);
      document.body.append(dialog);
      setupProjectDetails();
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    } catch {
      // The root page keeps its direct Projects link if the request fails.
    }
  }

  const projectsSource = document.body.dataset.projectsSource;
  if (!projectsSource) {
    setupProjectDetails();
    return;
  }

  const projectsUrl = new URL(projectsSource, document.baseURI);
  if (location.protocol === "file:") {
    // Browsers restrict fetching local HTML files from another file.
    projectsUrl.search = location.search;
    projectsUrl.hash = location.hash;
    location.replace(projectsUrl);
  } else {
    showProjectsAtRoot(projectsUrl);
  }
})();
