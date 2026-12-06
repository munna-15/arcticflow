import type { NavigationConfig } from "../src/types";

export const navigation: NavigationConfig = {
  header: [
    { label: "Home", href: "/" },
    {
      label: "Services",
      href: "/services/",
      children: [
        { label: "AC Repair", href: "/services/#ac-repair" },
        { label: "AC Installation", href: "/services/#ac-installation" },
        { label: "Heating Repair", href: "/services/#heating-repair" },
        { label: "Furnace Installation", href: "/services/#furnace-installation" },
        { label: "Heat Pump Services", href: "/services/#heat-pump-services" },
        { label: "HVAC Maintenance", href: "/services/#hvac-maintenance" },
        { label: "Indoor Air Quality", href: "/services/#indoor-air-quality" },
        { label: "Emergency Service", href: "/services/#emergency-hvac-service" },
      ],
    },
    { label: "Projects", href: "/projects/" },
    { label: "About", href: "/about/" },
    { label: "Contact", href: "/contact/" },
  ],
  headerCta: { label: "Request Service", href: "/contact/" },
  footerGroups: [
    {
      title: "Services",
      links: [
        { label: "AC Repair & Installation", href: "/services/#ac-repair" },
        { label: "Heating & Furnaces", href: "/services/#heating-repair" },
        { label: "Heat Pumps", href: "/services/#heat-pump-services" },
        { label: "Maintenance Plans", href: "/services/#hvac-maintenance" },
        { label: "Indoor Air Quality", href: "/services/#indoor-air-quality" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About us", href: "/about/" },
        { label: "Projects & feedback", href: "/projects/" },
        { label: "Service area", href: "/#service-area" },
        { label: "FAQ", href: "/#faq" },
      ],
    },
    {
      title: "Get in touch",
      links: [
        { label: "Request service", href: "/contact/" },
        { label: "Emergency help", href: "/services/#emergency-hvac-service" },
      ],
    },
  ],
  legalLinks: [{ label: "Sitemap", href: "/sitemap.xml" }],
  mobileBar: { call: "Call", request: "Request service" },
};
