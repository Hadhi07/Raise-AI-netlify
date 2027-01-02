/**
 * Raise AI — AI Architect Program Config
 * ---------------------------------------------------------
 * Edit only this file to activate modules, add YouTube
 * video links/IDs, asset buttons, clickable chapters, and notes.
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
      youtubeUrl: "https://youtu.be/H0xS1HZL_6U",
      assets: [
        {
          label: "Prompts (Google Doc)",
          url: "https://docs.google.com/document/d/1gvxWvMdjTqUT9r2-zUcGckRHr8a1_tmwXPhZRDy8p-g/edit?usp=sharing"
        },
        {
          label: "Flow Tool",
          url: "https://flow.google.com/shared/tool/d9770237-089b-461d-ad1c-0327319675c8"
        },
        {
          label: "Single Style",
          meta: "Download ↓",
          url: "/course/architects/assets/raise-ai-style-transfer-director.tar.gz",
          download: "raise-ai-style-transfer-director.tar.gz"
        },
        {
          label: "Multi Style",
          meta: "Download ↓",
          url: "/course/architects/assets/raise-ai-multi-reference-integration-director.zip",
          download: "raise-ai-multi-reference-integration-director.zip"
        },
        {
          label: "Zip File, Plugin & Flow Tool",
          meta: "WhatsApp ↗",
          url: "https://wa.me/917356003301?text=Hi%21%20I%27m%20requesting%20the%20Module%201%20Zip%20File%2C%20Plugin%20%26%20Flow%20Tool.%20Please%20confirm%20my%20participation%20in%20the%20AI%20Architect%20Program."
        }
      ],
      chapters: [
        { time: "00:00", label: "Course Assignments Overview and Support Guidelines" },
        { time: "01:30", label: "Module 1 Intro: ChatGPT vs Gemini Comparison" },
        { time: "03:00", label: "Empty Plot to Home via Malayalam Dictation" },
        { time: "06:00", label: "Ask Me Questions Prompting and Landscaping" },
        { time: "12:00", label: "Flow Intro and Render Studio Director Plugin" },
        { time: "21:00", label: "Consistent 3D Screenshots and Flow Base View" },
        { time: "25:30", label: "Generating Multi-Angle Views and Fixing Details" },
        { time: "40:30", label: "Arch Studio Forge: Elevations and Monsoon Moods" },
        { time: "49:30", label: "Google AI Studio Upscaling and Final Wrap-Up" }
      ],
      note: [
        "Turn an empty plot photo into a realistic finished home concept that blends with the real site and surroundings",
        "Keep camera angles, horizon lines, and architectural scale natural and consistent",
        "Plan realistic landscaping including entrance pathways, greenery, and driveways",
        "Structure clear prompts using ChatGPT, Gemini, and Google Flow",
        "Use the Prompts Google Doc below while practicing",
        "Tap the WhatsApp button below to request the Zip File, Plugin & Flow Tool and confirm your participation"
      ]
    },
    {
      number: 2,
      label: "Module 2",
      status: "active",
      youtubeUrl: "https://youtu.be/UYzoKtl0Jso",
      assets: [
        {
          label: "MCP setup Skill",
          meta: "Download ↓",
          url: "/course/architects/assets/raise-ai-architectural-mcp-setup.skill",
          download: "raise-ai-architectural-mcp-setup.skill"
        },
        {
          label: "Interactive 3D Plan Demo",
          url: "https://claude.ai/artifact/5YqNqveQGjX1HKCQDiDpyz"
        }
      ],
      chapters: [
        { time: "00:00", label: "Preview of the Finished AI-Designed Office Project" },
        { time: "09:00", label: "Module 2 Intro: MCP Overview and Model Comparison" },
        { time: "15:00", label: "Launching the Architectural MCP Setup Skill in Claude" },
        { time: "18:00", label: "Installing SketchUp MCP and Resolving Port Conflicts" },
        { time: "27:00", label: "Connecting and Testing the AutoCAD MCP Server" },
        { time: "30:00", label: "Connecting Blender MCP and Managing Unique Ports" },
        { time: "34:30", label: "Uploading the Floor Plan for Automated AutoCAD Edits" },
        { time: "42:00", label: "Adding Garden Details and Brand Colors in SketchUp" },
        { time: "48:00", label: "Redesigning the Staircase Using a Pinterest Reference Image" },
        { time: "52:30", label: "Blender Materials, Exterior Landscape, and Crash Recovery" },
        { time: "1:03:00", label: "Voice Mode Cinematic Video and Final Assignment Brief" }
      ],
      note: [
        "Download the MCP setup Skill below to connect Claude Desktop to your architectural software",
        "Supports SketchUp, AutoCAD, Revit, Blender, Rhino, 3ds Max, and D5 on Windows or Mac",
        "Step-by-step beginner setup guide (written for both Malayalam and simple English)",
        "Explore the Interactive 3D Plan Demo link below for reference",
        "Tap the Assignment button below to share your Module 2 work on WhatsApp"
      ]
    },
    {
      number: 3,
      label: "Module 3",
      status: "active",
      youtubeUrl: "https://youtu.be/FlnVEeISD7A",
      assets: [
        {
          label: "Model to Walkthrough Link Skill",
          meta: "Download ↓",
          url: "/course/architects/assets/raise-ai-model-to-walkthrough-link.skill",
          download: "raise-ai-model-to-walkthrough-link.skill"
        },
        {
          label: "Render to Real Film Skill",
          meta: "Download ↓",
          url: "/course/architects/assets/raise-render-to-real-film.skill",
          download: "raise-render-to-real-film.skill"
        }
      ],
      chapters: [
        { time: "00:00", label: "Module 3 Intro and Blender Model Setup" },
        { time: "01:30", label: "Model to Walkthrough Link Skill Setup" },
        { time: "06:00", label: "Exploring the Interactive Client Walkthrough Link" },
        { time: "13:30", label: "Credit Tips and Render to Film Skill" },
        { time: "19:30", label: "Claude in Chrome and Nano Banana Renders" },
        { time: "30:00", label: "Voice Prompting and Custom Kerala Renders" },
        { time: "39:00", label: "Claiming the Free Adobe Firefly Trial" },
        { time: "42:00", label: "Storyboard Review and Firefly Video Generation" },
        { time: "48:00", label: "Free Google Flow Workflow and Prompt Setup" },
        { time: "57:00", label: "Consistent Exterior Image Generation in Flow" },
        { time: "1:07:30", label: "Creating Architectural Videos in Google Flow" },
        { time: "1:24:00", label: "Model Comparison and Module 3 Assignments" }
      ],
      note: [
        "Turn a finished 3D house or interior model (3ds Max, SketchUp, Blender, GLB, FBX, OBJ, or DAE) into one shareable client walkthrough link with floor plan, 360° view, renders, measuring, and day/evening lighting",
        "Download the Model to Walkthrough Link Skill below to package your finished 3D model into an interactive link",
        "Turn any 3D model or plain render (Blender, 3ds Max, D5, SketchUp, Revit, Lumion) into realistic images and cinematic films while keeping scale and structural details accurate",
        "Download the Render to Real Film Skill below for guided workflows in English or Malayalam/English mix",
        "Tap the Assignment button below to share your Module 3 work on WhatsApp"
      ]
    },
    {
      number: 4,
      label: "Module 4",
      status: "active",
      youtubeUrl: "https://youtu.be/I-2JESKlW_E",
      assets: [
        {
          label: "Architectural Co-Director v2",
          meta: "Download ↓",
          url: "/course/architects/assets/raise-ai-architectural-co-director-v2.zip",
          download: "raise-ai-architectural-co-director-v2.zip"
        }
      ],
      chapters: [
        { time: "00:00", label: "Final Video Preview & Assignment Overview" },
        { time: "01:30", label: "Co-Director Overview for Claude & ChatGPT" },
        { time: "04:30", label: "Uploading Project Images & Storyboard Planning" },
        { time: "15:00", label: "Generating Kling Clips in Adobe Firefly" },
        { time: "25:30", label: "Flow Scenes (Omni vs Veo) & Kling" },
        { time: "40:30", label: "Assembling Clips in Clipchamp & Consistency Review" },
        { time: "49:30", label: "Narrated Resort Promo Setup in ChatGPT" },
        { time: "54:00", label: "Generating Missing Resort Images & Video Clips" },
        { time: "1:09:00", label: "Frame-to-Frame vs Ingredient Method in Flow" },
        { time: "1:22:30", label: "Trimming & Assembling Resort Clips in Clipchamp" },
        { time: "1:28:30", label: "Malayalam Voice Narration & Timing in ElevenLabs" },
        { time: "1:37:30", label: "Syncing Audio on Timeline & Assignment Wrap-Up" }
      ],
      note: [
        "Download the Architectural Co-Director v2 zip below — works in both ChatGPT and Claude (instructions included in README.md)",
        "Generate photoreal images from renders, sketches, model views, or site photos without needing prompting knowledge",
        "Direct architectural videos including walkthroughs, push-ins, drone shots, empty-to-finished, day-to-night, and talking-head ads",
        "Get Google Flow, Nano Banana, Veo, and Kling prompts plus client briefs, proposals, material lists, and scripts in Malayalam, Manglish, or English",
        "Tap the Assignment button below to share your Module 4 work on WhatsApp"
      ]
    },
    {
      number: 5,
      label: "Module 5",
      status: "active",
      youtubeUrl: "https://youtu.be/3iEtW00TQYY",
      assets: [
        {
          label: "Architectural Co-Director v10",
          meta: "Download ↓",
          url: "/course/architects/assets/raise-ai-architectural-co-director-v10.zip",
          download: "raise-ai-architectural-co-director-v10.zip"
        }
      ],
      // Add clickable timeline chapters once YouTube finishes processing captions:
      chapters: [],
      note: [
        "Download the Architectural Co-Director v10 (Jan 2027) zip below — works in both ChatGPT and Claude (setup steps inside README.md)",
        "Includes updated SKILL.md, flow-prompting-playbook.md, prompt-recipes.md, and documents-and-improve.md references",
        "Generate photoreal images, walkthrough/drone/day-to-night/talking-head videos, and client briefs, proposals, material lists, or scripts in Malayalam, Manglish, or English",
        "Tap the Assignment button below to share your Module 5 work on WhatsApp"
      ]
    }
  ]
};
