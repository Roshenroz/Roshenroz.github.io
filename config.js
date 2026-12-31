// Public configuration. No secrets and no company data here: the ids only work for a signed-in company account with access.
// A new dashboard = one more entry in `apps` + its icon in icons/. driveId + itemId: the dashboard's data file. Whoever can open that file sees the icon.
window.CFG = {
  clientId: "e3fd9490-c4be-4975-8c1f-8756be0a5097",
  tenantId: "d339c356-8196-4c1d-beef-49d432cbfb53",
  redirectUri: "https://roshenroz.github.io/",
  scopes: ["User.Read", "Files.ReadWrite.All"],   // the same as in the dashboards, so one sign-in serves all of them
  apps: [
    { id: "leads", name: "לידים", sub: "לידים והזדמנויות", url: "/leads-dashboard/",
      driveId: "b!qP_ZVmLkL0ye5-0tabv7WLm_zJhIo9ZOgjWdiPkfKSZ4VuT0ScnmQavyLtw8bmVu", itemId: "01XL42YJUOXGDLZU37TJBIZPGRQOEGCUPM" },
    { id: "planning", name: "תכנון ביצוע", sub: "משפחות בליווי תכנון", url: "/planning-dashboard/",
      driveId: "b!qP_ZVmLkL0ye5-0tabv7WLm_zJhIo9ZOgjWdiPkfKSZ4VuT0ScnmQavyLtw8bmVu", itemId: "01XL42YJTOKZNKRXKMSNHI4RHC2EOX565J" },
    { id: "fleet", name: "צי רכבים", sub: "רישיונות, ביטוח וטיפולים", url: "/fleet-dashboard/",
      driveId: "b!qP_ZVmLkL0ye5-0tabv7WLm_zJhIo9ZOgjWdiPkfKSZ4VuT0ScnmQavyLtw8bmVu", itemId: "01XL42YJSNKHYEI7QEENFKQUIF56UQEXGF" },
    { id: "finance", name: "כלכלת החברה", sub: "תזרים, יעד וחובות", url: "/finance-dashboard/",
      driveId: "b!qP_ZVmLkL0ye5-0tabv7WLm_zJhIo9ZOgjWdiPkfKSZ4VuT0ScnmQavyLtw8bmVu", itemId: "01XL42YJSF2FJZ3AS75NEJ4APWGH5YA7WC" },
    { id: "projects", name: "פרויקטים בביצוע", sub: "פרויקטים, משימות וכספים", url: "/projects-dashboard/",
      driveId: "b!qP_ZVmLkL0ye5-0tabv7WLm_zJhIo9ZOgjWdiPkfKSZ4VuT0ScnmQavyLtw8bmVu", itemId: "01XL42YJQSQKHREMZQFVDYHGCMBPDLLYTS" },
    { id: "contacts", name: "אנשי קשר", sub: "טלפון, מייל וכתובת", url: "/contacts-dashboard/",
      driveId: "b!qP_ZVmLkL0ye5-0tabv7WLm_zJhIo9ZOgjWdiPkfKSZ4VuT0ScnmQavyLtw8bmVu", itemId: "01XL42YJXAORI4ZNYJRZEY5FUJX7GW2BUH" },
    { id: "payroll", name: "שכר עובדים", sub: "שכר ותנאי העסקה", url: "/payroll-dashboard/",
      driveId: "b!qP_ZVmLkL0ye5-0tabv7WLm_zJhIo9ZOgjWdiPkfKSZ4VuT0ScnmQavyLtw8bmVu", itemId: "01XL42YJWNS4JPUG3CP5BJ567YMSPWFLAG" },
  ],
};
