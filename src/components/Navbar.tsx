"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const [arrowActive, setArrowActive] = useState(false);

  const areaLinks = [
    { href: "/talent-management", label: t("talent") },
    { href: "/process-innovation", label: t("process") },
    { href: "/finance-audit", label: t("finance") },
    { href: "/outsourcing", label: t("outsourcing") },
  ];

  const close = () => {
    setOpen(false);
    setArrowActive(false);
  };

  return (
    <header>
      <nav className="navbar fixed-top navbar-expand-lg navbar-light bg-white">
        <div className="container-fluid py-2 px-4">
          <Link className="navbar-brand" href="/" onClick={close}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/Images/logoAdwiseNav.png" alt="Adwise" className="img-logo" />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            aria-controls="navbarSupportedContent"
            aria-expanded={open}
            aria-label="Toggle navigation"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className={`collapse navbar-collapse${open ? " show" : ""}`}
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
              <li className="nav-item">
                <Link className="nav-link text-dark" href="/" onClick={close}>
                  {t("inicio")}
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-dark ml-3" href="/nosotros" onClick={close}>
                  {t("nosotros")}
                </Link>
              </li>
              <li className="nav-item dropdown enter-from-left">
                <Link
                  className="nav-link text-dark ml-3"
                  id="navbarDropdown"
                  href="/areas"
                  onClick={close}
                >
                  {t("areas")}
                </Link>

                <svg
                  className={`svg-arrow${arrowActive ? " active" : ""}`}
                  viewBox="0 -4.5 20 20"
                  version="1.1"
                  xmlns="http://www.w3.org/2000/svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  onClick={() => setArrowActive((v) => !v)}
                >
                  <g id="Page-1" strokeWidth="1" fillRule="evenodd">
                    <g transform="translate(-220.000000, -6684.000000)">
                      <g transform="translate(56.000000, 160.000000)">
                        <path
                          d="M164.292308,6524.36583 L164.292308,6524.36583 C163.902564,6524.77071 163.902564,6525.42619 164.292308,6525.83004 L172.555873,6534.39267 C173.33636,6535.20244 174.602528,6535.20244 175.383014,6534.39267 L183.70754,6525.76791 C184.093286,6525.36716 184.098283,6524.71997 183.717533,6524.31405 C183.328789,6523.89985 182.68821,6523.89467 182.29347,6524.30266 L174.676479,6532.19636 C174.285736,6532.60124 173.653152,6532.60124 173.262409,6532.19636 L165.705379,6524.36583 C165.315635,6523.96094 164.683051,6523.96094 164.292308,6524.36583"
                          id="arrow_down-[#338]"
                        ></path>
                      </g>
                    </g>
                  </g>
                </svg>

                <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                  {areaLinks.map((l) => (
                    <li className="links-area" key={l.href}>
                      <Link className="dropdown-item text-white" href={l.href} onClick={close}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-dark ml-3" href="/perfiles" onClick={close}>
                  {t("perfiles")}
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link text-dark ml-4"
                  href="/adwise-university"
                  onClick={close}
                >
                  {t("university")}
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-dark ml-15" href="/contacto" onClick={close}>
                  {t("contacto")}
                </Link>
              </li>
              <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                <LanguageSwitcher onSelect={close} />
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
