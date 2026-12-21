/**
 * Raise AI — AI Architect Program Config
 * ---------------------------------------------------------
 * Edit only this file to activate modules, add YouTube
 * video links/IDs, asset buttons, and short notes.
 *
 * Status rule:
 * - A module automatically shows as ACTIVE when `youtubeUrl`
 *   is filled OR `status: "active"` is set.
 * - Otherwise it shows as UPCOMING.
 */
window.ARCHITECT_COURSE = {
  brandName: "Raise AI",
  courseTitle: "AI Architect Program",
  courseSubtitle: "Watch each module session, grab the asset links underneath, and follow the short notes for what is taught.",
  supportWhatsApp: "https://wa.me/917356003301",

  // version tag helper comment: bump ?v= in HTML when updating this file
  requireAccessCode: true,
  accessCode: "AAAP03",

  modules: [
    {
      number: 1,
      label: "Module 1",
      status: "active", // Active by default
      youtubeUrl: "",   // Paste full YouTube link or 11-char video ID here
      assets: [
        {
          label: "Prompts (Google Doc)",
          url: "" // Paste your Google Doc link for Module 1 prompts here
        },
        {
          label: "Zip File, Plugin & Flow Tool",
          meta: "WhatsApp ↗",
          url: "https://wa.me/917356003301?text=Hi%21%20I%27m%20requesting%20the%20Module%201%20Zip%20File%2C%20Plugin%20%26%20Flow%20Tool.%20Please%20confirm%20my%20participation%20in%20the%20AI%20Architect%20Program."
        }
      ],
      note: "Short note about what is taught in Module 1. Edit this text in course-data.js anytime."
    },
    {
      number: 2,
      label: "Module 2",
      status: "upcoming",
      youtubeUrl: "",
      assets: [
        { label: "Interactive 3D Plan Demo", url: "https://claude.ai/artifact/5YqNqveQGjX1HKCQDiDpyz" },
        { label: "Module 2 Asset", url: "" }
      ],
      note: "Short note about what is taught in Module 2. Edit this text in course-data.js anytime."
    },
    {
      number: 3,
      label: "Module 3",
      status: "upcoming",
      youtubeUrl: "",
      assets: [
        { label: "Co-Director Prompt Bot", url: "https://claude.ai/public/artifacts/ff4ab84e-c10f-4290-8373-fe10b1fb848c" },
        { label: "Module 3 Asset", url: "" }
      ],
      note: "Short note about what is taught in Module 3. Edit this text in course-data.js anytime."
    },
    {
      number: 4,
      label: "Module 4",
      status: "upcoming",
      youtubeUrl: "",
      assets: [
        { label: "Module 4 Asset", url: "" }
      ],
      note: "Short note about what is taught in Module 4. Edit this text in course-data.js anytime."
    },
    {
      number: 5,
      label: "Module 5",
      status: "upcoming",
      youtubeUrl: "",
      assets: [
        { label: "Module 5 Asset", url: "" }
      ],
      note: "Short note about what is taught in Module 5. Edit this text in course-data.js anytime."
    }
  ]
};
