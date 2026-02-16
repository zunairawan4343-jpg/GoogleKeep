export const sidebarItems = [
 
  { type: "menu", icon: "📝", text: "Notes" },
  { type: "menu", icon: "📌", text: "Reminders" },
  { type: "menu", icon: "📂", text: "Labels" },
];

export const actions = [

];

export const profile = [
  { name: "👨", bg: "bg-gray-500" },
];

export const handleAction = (action) => {
  if (action === "view") alert("View changed");
};
