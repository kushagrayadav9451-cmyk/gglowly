import React, { useEffect, useMemo } from "react";
import { createRoot } from "react-dom/client";
import aboutPage from "./pages/about.html?raw";
import contactPage from "./pages/contact.html?raw";
import homePage from "./pages/index.html?raw";
import loginPage from "./pages/login.html?raw";
import productsPage from "./pages/products.html?raw";
import signupPage from "./pages/signup.html?raw";
import thanksPage from "./pages/thanks.html?raw";
import "./style.css";

const pages = {
  about: aboutPage,
  contact: contactPage,
  home: homePage,
  index: homePage,
  login: loginPage,
  products: productsPage,
  signup: signupPage,
  thanks: thanksPage,
};

function getPageName() {
  const requestedPage = new URLSearchParams(window.location.search).get("page");
  if (requestedPage && pages[requestedPage]) return requestedPage;

  const pathPage = window.location.pathname.split("/").pop()?.replace(/\.html$/i, "");
  return pathPage && pages[pathPage] ? pathPage : "home";
}

function preparePage(source) {
  const documentTemplate = new DOMParser().parseFromString(source, "text/html");
  const title = documentTemplate.title || "Glowly";
  const scripts = Array.from(documentTemplate.querySelectorAll("script[src]"))
    .map(script => script.getAttribute("src"))
    .filter(Boolean);

  documentTemplate.querySelectorAll("script").forEach(script => script.remove());
  documentTemplate.querySelectorAll("a[href], form[action]").forEach(element => {
    const attribute = element.tagName === "FORM" ? "action" : "href";
    const value = element.getAttribute(attribute);
    if (!value) return;

    const target = new URL(value, window.location.origin);
    const pageName = target.pathname.split("/").pop()?.replace(/\.html$/i, "");
    if (pageName && pages[pageName]) {
      const query = new URLSearchParams(target.search);
      query.set("page", pageName);
      element.setAttribute(attribute, `?${query.toString()}${target.hash}`);
    }
  });

  return {
    title,
    bodyClass: documentTemplate.body.className,
    markup: documentTemplate.body.innerHTML,
    scripts: scripts.map(script =>
      new URL(`scripts/${script.split("/").pop()}`, new URL(".", window.location.href)).pathname
    ),
  };
}

function HtmlPage({ source }) {
  const page = useMemo(() => preparePage(source), [source]);

  useEffect(() => {
    document.title = page.title;
    document.body.className = page.bodyClass;

    let active = true;
    const loadedScripts = [];
    const loadScripts = async () => {
      for (const src of page.scripts) {
        if (!active) return;

        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = src;
          script.onload = resolve;
          script.onerror = () => reject(new Error(`Unable to load page script: ${src}`));
          document.body.append(script);
          loadedScripts.push(script);
        });
      }
    };

    loadScripts().catch(error => console.error(error));
    return () => {
      active = false;
      loadedScripts.forEach(script => script.remove());
    };
  }, [page]);

  return <div dangerouslySetInnerHTML={{ __html: page.markup }} />;
}

function App() {
  const pageName = getPageName();
  return <HtmlPage source={pages[pageName]} />;
}

createRoot(document.getElementById("root")).render(<App />);
