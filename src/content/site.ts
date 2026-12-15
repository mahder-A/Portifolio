/* ==========================================================================
   SITE CONTENT — edit this file to update the website.
   Everything on the home page and every case study is built from here.
   ========================================================================== */
import type { Site } from "./types";

export const SITE: Site = {

  person: {
    name: "Mahder Agegnehu Sisay",
    shortName: "Mahder Sisay",   // shown in the header on phones; the full name shows on larger screens
    initials: "MS",
    role: "Technical Project Manager · Business Systems & Automation",
    location: "Based in Addis Ababa, Ethiopia, with remote experience working with clients across the US, Europe and Asia.",
    email: "mahderagegnehu22@gmail.com",
    phone: "+251968756646",       // also used for WhatsApp
    whatsapp: "+251968756646",
    photo: "/images/mahder.jpg",  // file in public/images
    linkedin: "https://www.linkedin.com/in/mahder-agegnehu",
    linkedinLabel: "linkedin.com/in/mahder-agegnehu",
    status: "Open to project management, delivery and operations roles."
  },

  hero: {
    eyebrow: "Project management × business systems",
    headline: "From project planning and team coordination *to hands-on technology implementation.*",
    // one string per paragraph; **bold** marks emphasis
    lede: [
      "Bringing teams, technology, and business processes together through project management and hands-on solution building."
    ],
    facts: [
      { value: "50+", label: "event technology projects delivered per year while leading a team of four" },
      { value: "3 h → 10 min", label: "to set up a secure deal room, one of the workflows I automated to save the team time" },
      { value: "1,700", label: "school-partner contacts synced to Mailchimp automatically, each in the right mailing list" }
    ],
    // The spiral next to the headline: eight capabilities where people, process and
    // technology meet. kind: people | process | technology (sets the colour and legend).
    // short = text inside the circle. Keep the long single words on the outer circles.
    spiral: {
      center: {
        title: "Mahder",
        sub: "5 years",
        heading: "People, process and technology",
        note: "I understand how a business works, organize its people and processes, manage the delivery of its technology, and build the solutions that improve how it runs. Five years of experience, all three at once."
      },
      prompt: "Eight capabilities where people, process and technology meet. Pick one.",
      kinds: {
        people: { label: "People", cls: "managed" },
        process: { label: "Process", cls: "built" },
        technology: { label: "Technology", cls: "learning" }
      },
      items: [
        { short: "Delivery", title: "Project Management & Delivery", kind: "process", note: "Taking technology work from scope to sign-off: plans, priorities, risks and follow-through, so delivery stays predictable for the business and the team." },
        { short: "Agile & Scrum", title: "Agile & Scrum Methodologies", kind: "process", note: "Running delivery in short, visible cycles, with sprint planning, backlogs, reviews and retrospectives, and adapting the cadence to how each team actually works." },
        { short: "Leadership", title: "Team Leadership & Coordination", kind: "people", note: "Leading and coordinating cross-functional teams so everyone knows the priority, the owner and the next step." },
        { short: "Process", title: "Business Process Improvement", kind: "process", note: "Understanding how the business really works, finding where work breaks down or repeats, and redesigning it before anything is automated." },
        { short: "Require\u00ADments", title: "Business Requirements Management", kind: "process", note: "Turning what leadership and staff describe into clear requirements, user stories and acceptance criteria that a team can build against." },
        { short: "Clients", title: "Client & Stakeholder Management", kind: "people", note: "Being the steady link between the people who need something and the people who build it, and explaining trade-offs in plain language." },
        { short: "Automation", title: "Workflow Automation & Integration", kind: "technology", note: "Designing and building the automations and integrations that connect a business's systems, so information moves without being typed in twice." },
        { short: "AI agents", title: "AI Agents & Intelligent Solutions", kind: "technology", note: "Applying AI to real business processes, from information handling and classification to workflow execution and operational support." }
      ]
    }
  },

  about: {
    heading: "I lead delivery, and I can build the systems behind it.",
    paragraphs: [
      "I bring five years of experience across technology project management, client delivery, and business operations, working with teams and clients in the U.S. and Ethiopia.",
      "I manage projects from planning and requirements gathering through execution and delivery. This includes coordinating developers and cross-functional teams, managing timelines, priorities, dependencies, risks, and stakeholder expectations, and using Agile and Scrum practices to keep delivery on track.",
      "I also work hands-on, designing and building workflow automations, CRM systems, integrations, and AI-assisted solutions using Microsoft 365, Airtable, Make.com, and Claude.",
      "My work sits at the intersection of **project management, technology, and business operations**. I bring people, processes, and technology together to turn business needs into practical, working solutions."
    ],
    details: [
      { label: "Education", value: "B.Sc. in Computer Science, Hawassa University · 2017–2021" },
      { label: "Further study", value: "Master's in Project Management — in progress" },
      { label: "Certifications", value: "Cvent Event Management · Cvent Event Advanced Management · Cvent Virtual Events · Cvent Hybrid Events · Cvent AttendeeHub" },
      { label: "Language", value: "English — IELTS C1" }
    ]
  },

  /* Two kinds of project:
     "built"   → I designed and implemented it myself
     "managed" → I managed delivery; engineers built the software            */
  roleKinds: {
    built:   { label: "Built", short: "Built" },
    managed: { label: "Managed", short: "Managed" }
  },

  projects: [
    {
      slug: "nonprofit-systems",
      kind: "built",
      accent: "#9A5B2E",
      title: "One connected system for a growing nonprofit",
      subtitle: "Donations, donors, volunteers, email and data entry, all built around one Airtable base",
      hook: "One connected Airtable system for donations, donors, volunteers and email. It runs the year-end campaign thermometers with matching, keeps donor tiers up to date, and includes an intake assistant that turns quick notes into records.",
      metric: { v: "9 tools", l: "connected around one Airtable base" },
      client: "Chicago education nonprofit",
      period: "2024 — ongoing",
      sector: "Nonprofit · Education",
      stack: ["Airtable", "Make.com", "JotForm", "Mailchimp", "Gmail", "Google Docs", "Google Calendar", "Squarespace", "Claude"],
      results: [
        { value: "9", label: "tools working as one system" },
        { value: "6", label: "areas designed, built and documented" },
        { value: "1,700", label: "partner records synced to Mailchimp" },
        { value: "3 years", label: "of donor tiers calculated automatically" }
      ],
      sysmap: {
        type: "flow",
        caption: "The whole system. Click a box to jump to that part. Recreated and simplified.",
        columns: ["Comes in", "Lives in", "Connects", "Goes out"],
        nodes: [
          { id: "don", col: 0, row: 0, label: "Online donations", sub: "one JotForm · hidden codes", tab: "campaign" },
          { id: "frm", col: 0, row: 1, label: "Volunteer & board forms", sub: "Airtable forms", tab: "volunteers" },
          { id: "note", col: 0, row: 2, label: "Emails & voice notes", sub: "Gmail", tab: "agent" },
          { id: "auto", col: 1, row: 0, label: "Airtable automations", sub: "link gifts · formulas", tone: "accent", tab: "donors" },
          { id: "base", col: 1, row: 1, label: "Airtable base", sub: "people · gifts · campaigns", tone: "accent", tab: "donors" },
          { id: "agent", col: 1, row: 2, label: "Intake assistant", sub: "Claude · notes → records", tone: "accent", tab: "agent" },
          { id: "make", col: 2, row: 1, label: "Make.com scenarios", sub: "totals · sync · letters", tone: "accent", tab: "email" },
          { id: "therm", col: 3, row: 0, label: "Website thermometers", sub: "Squarespace, one per page", tab: "campaign" },
          { id: "mc", col: 3, row: 1, label: "Mailchimp audiences", sub: "segmented by role", tab: "email" },
          { id: "out", col: 3, row: 2, label: "Letters & invites", sub: "Docs · Gmail · Calendar", tab: "letters" }
        ],
        edges: [["don","auto"],["auto","base"],["frm","base"],["note","agent"],["agent","base"],["base","make"],["make","therm"],["make","mc"],["make","out"]]
      },
      tabs: [
        {
          id: "campaign",
          tools: ["JotForm", "Airtable", "Make.com", "Squarespace"],
          label: "Year-end campaign",
          lede: "One donation form serves every campaign. The general campaign and each board member have their own Squarespace page and thermometer, and each page embeds the same form with a hidden campaign code. Airtable uses that code to count the gift toward the right campaign. A sponsor's pool doubles general gifts until it runs out.",
          stats: [
            { v: "1 form", l: "embedded on every campaign page, told apart by a hidden code" },
            { v: "Live", l: "thermometers on every campaign page" },
            { v: "1 : 1", l: "match on the general fund, until the pool is used" },
            { v: "1 SOP", l: "setup, testing and troubleshooting written down" }
          ],
          diagram: {
            type: "flow",
            caption: "How a gift reaches the right thermometer (recreated, simplified; campaign names are fictional).",
            columns: ["Campaign pages", "Airtable", "Calculate", "Show"],
            nodes: [
              { id: "pg", col: 0, row: 0, label: "General campaign page", sub: "code General-SY26" },
              { id: "form", col: 0, row: 1, label: "One donation form", sub: "JotForm · hidden code", tone: "accent" },
              { id: "pb", col: 0, row: 2, label: "Board member pages", sub: "A, B, C… own code each" },
              { id: "act", col: 1, row: 0, label: "Gift recorded", sub: "one per gift, with its code" },
              { id: "link", col: 1, row: 1, label: "Link automation", sub: "code → campaign row", tone: "accent" },
              { id: "sum", col: 2, row: 0, label: "Campaign totals", sub: "one row per campaign", tone: "accent" },
              { id: "year", col: 2, row: 1, label: "Year table", sub: "shares the matching pool" },
              { id: "make", col: 3, row: 0, label: "Make.com", sub: "sends the totals" },
              { id: "th", col: 3, row: 1, label: "Each page's thermometer", sub: "raised · goal · match", tone: "accent" }
            ],
            edges: [["pg","form"],["pb","form"],["form","act"],["act","link"],["link","sum"],["sum","year"],["year","make"],["make","th"]]
          },
          steps: [["pg","The general campaign has its own Squarespace page and thermometer"],["pb","So does every board member, and each gets a link with their code already set"],["form","Every page embeds the same donation form, with that page's code hidden in it"],["act","The gift lands in Airtable carrying its campaign code"],["link","An automation matches the code to its campaign and copies the amount"],["sum","Each campaign adds up its own gifts; the general campaign gets the match"],["year","A year table shares the matching pool with every row"],["make","Make.com sends the totals to Squarespace"],["th","Each page's thermometer shows its own campaign: raised, goal and match"]],
          demo: "matching",
          fixes: [
            ["One donation form had to serve every campaign: the general fund and each board member's own page.", "Each campaign page embeds the same form with a hidden campaign code, and board members get links with their code already set."],
            ["Each board member's thermometer had to show only the gifts raised through their page.", "Airtable keeps a separate running total for every campaign, so each page reads its own number."],
            ["A sponsor's matching pool had to double general-fund gifts only, and stop once it was used up.", "The match applies only to the general campaign, and a yearly table shares one pool across every campaign, so the match never goes past what the sponsor gave."],
            ["New campaigns and board members are added every year, and the setup had to grow with them.", "Every campaign follows one code format (name plus school year), so new pages link to their gifts automatically, with room for up to 100 campaigns."],
            ["Donors give from phones, tablets and computers.", "The donation form and campaign pages were made device-compatible, so they work properly on any screen."]
          ],
        },
        {
          id: "donors",
          tools: ["Airtable"],
          label: "Donor CRM",
          lede: "Donor tiers that update themselves for three school years, a label for whether each donor moved up or down, and a rule that sorts donors into Active or Lapsed.",
          stats: [
            { v: "3 × 3", l: "tier formulas: three donor types, three school years" },
            { v: "↑ ↓", l: "tier change tracked year to year" },
            { v: "2 years", l: "since the last gift decides Active or Lapsed" }
          ],
          diagram: {
            type: "flow",
            caption: "Tier and category logic (recreated, simplified).",
            columns: ["Giving data", "Logic", "Result"],
            nodes: [
              { id: "gy", col: 0, row: 0, label: "Giving this year", sub: "by donor type" },
              { id: "tf", col: 1, row: 0, label: "Tier formulas", sub: "SY25 · SY26 · SY27", tone: "accent" },
              { id: "tier", col: 2, row: 0, label: "Donor tier", sub: "blank if no giving yet" },
              { id: "tc", col: 2, row: 1, label: "Tier change", sub: "increase / decrease" },
              { id: "lg", col: 0, row: 2, label: "Last gift date", sub: "per person" },
              { id: "au", col: 1, row: 2, label: "Category automation", sub: "runs when it changes", tone: "accent" },
              { id: "cat", col: 2, row: 2, label: "Active or Lapsed", sub: "primary category" }
            ],
            edges: [["gy","tf"],["tf","tier"],["tier","tc"],["lg","au"],["au","cat"]]
          },
          steps: [["gy","A gift updates this year's giving"],["tf","The formula for that donor type picks the tier"],["tier","The tier appears, or stays blank for new donors"],["tc","It's compared with last year: increase or decrease"],["lg","The last gift date changes"],["au","An automation checks how long ago it was"],["cat","Within two years: Active. Longer: Lapsed"]],
          demo: "tiers",
          points: [
            "<b>Native Airtable, no add-ons:</b> plain formulas, so tiers can't drift from the giving data.",
            "<b>New donors show no tier,</b> not the lowest one, so reports don't undercount.",
            "<b>Next school year is ready:</b> SY27 formulas sit beside SY25 and SY26.",
            "<b>Manual categories are protected.</b> The automation only sets Active or Lapsed, so Warm and Cold prospects keep the label someone chose by hand."
          ],
        },
        {
          id: "volunteers",
          tools: ["Airtable", "Airtable forms"],
          label: "Volunteers",
          lede: "Volunteers lived in their own table, apart from everyone else. I merged them into People, rebuilt the forms, and retired the old table.",
          stats: [
            { v: "79", l: "fields audited and mapped" },
            { v: "5+", l: "forms rebuilt to feed People" },
            { v: "20", l: "fields synced by script on each submission" }
          ],
          diagram: {
            type: "flow",
            caption: "Form answers reach the person's record (recreated, simplified).",
            columns: ["Form", "Record", "Script", "Person"],
            nodes: [
              { id: "f", col: 0, row: 0, label: "Volunteer or board form", sub: "application · info" },
              { id: "a", col: 1, row: 0, label: "Action record", sub: "one per submission" },
              { id: "sc", col: 2, row: 0, label: "Sync script", sub: "20 fields · skips blanks", tone: "accent" },
              { id: "p", col: 3, row: 0, label: "People record", sub: "one profile per person", tone: "accent" },
              { id: "old", col: 0, row: 1, label: "Old volunteer table", sub: "archived, not deleted", tone: "muted" }
            ],
            edges: [["f","a"],["a","sc"],["sc","p"]]
          },
          steps: [["f","Someone fills in a volunteer or board form"],["a","The answers land as an Action"],["sc","A script copies 20 fields across, skipping blanks so nothing is wiped"],["p","The person's single profile is up to date"]],
          points: [
            "<b>Audit first:</b> every column marked as existing, new or redundant, and agreed before anything moved.",
            "<b>Merge, don't duplicate:</b> volunteers who were already in People were merged into their existing record.",
            "<b>The pipeline status was kept</b> as a new field, because nothing in People tracked it.",
            "<b>New board member form</b> collects address, demographics, industry, headshot and bio for existing people.",
            "<b>The script is safe:</b> blank answers never overwrite data, and dropdown values are matched by name."
          ]
        },
        {
          id: "email",
          tools: ["Airtable", "Make.com", "Mailchimp", "Claude", "Squarespace DNS"],
          label: "Email & Mailchimp",
          lede: "Mailchimp audiences that keep themselves in sync with Airtable, bounced addresses that get cleaned up instead of re-imported, and a domain fix so emails stop landing in spam.",
          stats: [
            { v: "1,700", l: "school-partner records synced" },
            { v: "7", l: "roles turned into audience segments" },
            { v: "SPF · DKIM · DMARC", l: "set up after a blacklist audit" }
          ],
          diagram: {
            type: "flow",
            caption: "Audience sync and bounce cleanup (recreated, simplified).",
            columns: ["Airtable", "Make.com", "Result"],
            nodes: [
              { id: "pp", col: 0, row: 0, label: "People & partners", sub: "new or changed emails" },
              { id: "mk", col: 1, row: 0, label: "Scheduled sync", sub: "routes by role", tone: "accent" },
              { id: "aud", col: 2, row: 0, label: "Mailchimp audiences", sub: "segmented by role" },
              { id: "st", col: 2, row: 1, label: "Status emails", sub: "what changed" },
              { id: "bn", col: 0, row: 2, label: "Bounced contacts", sub: "cleaned in Mailchimp" },
              { id: "eb", col: 1, row: 2, label: "Email Bounces table", sub: "matched to people", tone: "accent" },
              { id: "ar", col: 2, row: 2, label: "Archived & fixed", sub: "never re-imported" }
            ],
            edges: [["pp","mk"],["mk","aud"],["mk","st"],["bn","eb"],["eb","ar"]]
          },
          steps: [["pp","A new person or a changed email in Airtable"],["mk","Make picks it up and sorts it by role"],["aud","It lands in the right Mailchimp audience"],["st","A status email reports what changed"],["bn","Mailchimp marks an address as bounced"],["eb","It's logged and matched to the right person"],["ar","It's archived in Mailchimp so it can't come back"]],
          points: [
            "<b>New emails are added automatically</b> to the right audience. No more exporting lists.",
            "<b>Bounces are matched across tables,</b> using Claude for the matches a simple lookup misses.",
            "<b>Deliverability audit:</b> blacklist check, then SPF, DKIM and DMARC set up through Squarespace DNS.",
            "<b>Safe changes:</b> I keep a dated backup of each scenario before editing it."
          ]
        },
        {
          id: "agent",
          tools: ["Claude", "Gmail", "Airtable", "Google Calendar"],
          label: "AI intake assistant",
          lede: "Send a quick email or voice note. An intake assistant I built with Claude reads it, works out what it's asking for, and creates one of five things: a calendar invite, a reminder, an action, a person or a company. Every result is logged.",
          stats: [
            { v: "5", l: "kinds of record it can create" },
            { v: "0", l: "fields typed by hand" },
            { v: "Email or voice", l: "same inbox, either way" }
          ],
          diagram: {
            type: "flow",
            caption: "From a note to a record (recreated, simplified).",
            columns: ["Note", "Understand", "Create"],
            nodes: [
              { id: "n", col: 0, row: 2, label: "Email or voice note", sub: "to the intake inbox" },
              { id: "ag", col: 1, row: 2, label: "Intake assistant", sub: "Claude · works out the intent", tone: "accent" },
              { id: "o1", col: 2, row: 0, label: "Calendar invite", sub: "with the right people" },
              { id: "o2", col: 2, row: 1, label: "Reminder task", sub: "follow-up after meetings" },
              { id: "o3", col: 2, row: 2, label: "Action", sub: "tied to a person" },
              { id: "o4", col: 2, row: 3, label: "New person", sub: "People table" },
              { id: "o5", col: 2, row: 4, label: "New company", sub: "Companies table" }
            ],
            edges: [["n","ag"],["ag","o1"],["ag","o2"],["ag","o3"],["ag","o4"],["ag","o5"]]
          },
          steps: [["n","A note arrives, typed or spoken"],["ag","The assistant reads it and decides what it's asking for"],["o1","Book a meeting? It sends the invite"],["o2","About a meeting? It sets a follow-up reminder"],["o3","News about someone? It logs an action on their record"],["o4","Someone new? It adds them to People"],["o5","A new organization? It adds the company"]],
          demo: "agent",
          points: [
            "<b>Built with Claude,</b> designed around how the team already works: email and phone, not forms.",
            "<b>Meeting-aware:</b> when a note is about a meeting, the reminder is to write the follow-up.",
            "<b>Links, not copies:</b> new people are tied to existing companies where they match."
          ]
        },
        {
          id: "letters",
          tools: ["Airtable", "Make.com", "Google Docs", "Gmail"],
          label: "Letters & logging",
          lede: "Donor tax letters that write and send themselves, and partner emails that are logged as touchpoints on each person's record.",
          stats: [
            { v: "Weekly", l: "tax letters generated as PDFs and emailed" },
            { v: "15 min", l: "between checks for new partner emails" },
            { v: "Rebuilt", l: "email logging after old modules stopped working" }
          ],
          diagram: {
            type: "flow",
            caption: "Tax letters and email logging (recreated, simplified).",
            columns: ["Trigger", "Make.com", "Document", "Deliver"],
            nodes: [
              { id: "g", col: 0, row: 0, label: "Gift needs a letter", sub: "Airtable" },
              { id: "m1", col: 1, row: 0, label: "Weekly run", sub: "dates & amounts", tone: "accent" },
              { id: "d", col: 2, row: 0, label: "Letter from template", sub: "Google Docs → PDF" },
              { id: "s", col: 3, row: 0, label: "Emailed to donor", sub: "Gmail" },
              { id: "sv", col: 3, row: 1, label: "PDF saved on record", sub: "Airtable" },
              { id: "e", col: 0, row: 2, label: "Partner email", sub: "Gmail" },
              { id: "m2", col: 1, row: 2, label: "Check every 15 min", sub: "routes by sender", tone: "accent" },
              { id: "t", col: 3, row: 2, label: "Touchpoint logged", sub: "on the person's record" }
            ],
            edges: [["g","m1"],["m1","d"],["d","s"],["s","sv"],["e","m2"],["m2","t"]]
          },
          steps: [["g","A gift is marked as needing a tax letter"],["m1","The weekly run picks it up"],["d","A personalized letter is made from the template and turned into a PDF"],["s","It's emailed to the donor"],["sv","And a copy is saved on their record"],["e","A partner sends an email"],["m2","Make checks the inbox every 15 minutes"],["t","The email is logged as a touchpoint"]],
          points: [
            "<b>Personalized and consistent:</b> name, dates and amounts filled in from Airtable every time.",
            "<b>Documented in an SOP</b> so the team can run it without me.",
            "<b>Recovered a broken integration</b> after deprecated modules stopped the original email logging."
          ]
        }
      ],
      reflection: "None of these pieces is huge on its own. The value is that they share one base, follow the same naming rules, and each has a written SOP, so a small team can keep running it."
    },
    /* ------------------------------------------------------------------ */
    {
      slug: "deal-room-automation",
      hook: "Setting up a secure room for outside lenders took three hours by hand. Now it takes ten minutes, and stale access removes itself.",
      metric: { v: "3 h → 10 min", l: "per deal room" },
      steps: [["req","A deal needs a room for outside lenders"],["prov","One flow takes the request"],["site","It builds the room from a standard template"],["invite","Lenders get external access"],["sync","Permissions follow the deal roster"],["sched","Every day, a second flow wakes up"],["review","It checks who is still active"],["remove","Anyone inactive for 30+ days is removed and logged"]],
      kind: "built",
      accent: "#2B4C7E",
      title: "Deal rooms in ten minutes",
      subtitle: "Automated provisioning and access control for a debt advisory firm's virtual data rooms",
      client: "U.S. debt advisory firm",
      period: "2026",
      sector: "Financial services",
      summary: "Setting up a secure deal room for outside lenders took about three hours of manual work and left access to be cleaned up by hand. I built a provisioning process that creates the room, grants and syncs external access, and removes inactive users automatically.",
      stack: ["SharePoint", "Power Automate", "Microsoft Entra ID", "Microsoft 365"],
      results: [
        { value: "3 h → 10 min", label: "setup time per deal room" },
        { value: "5", label: "deal rooms provisioned" },
        { value: "~20", label: "external lender users managed" },
        { value: "Daily", label: "access review; 30+ days inactive are removed" }
      ],
      overview: "When the firm runs a debt raise, it shares confidential material with prospective lenders through a virtual data room. Each room was built by hand: a new space, a folder structure, external invitations, and permissions that had to match who was actually on the deal. I owned this end to end — requirements with leadership, design, build, testing and documentation.",
      problem: "Manual setup cost roughly three hours per room and depended on one person remembering every step. The bigger risk sat after setup: external users kept access long after they stopped engaging, and permissions drifted from the deal roster as lenders were added or dropped.",
      context: [
        "Small firm, no internal IT team — the solution had to run on tools already licensed in Microsoft 365.",
        "Users are external lenders, so every access decision is a confidentiality decision.",
        "The principal needed to trust the process without having to understand the automation behind it."
      ],
      role: "Sole implementer. I gathered requirements from the firm's leadership, designed the provisioning and access-review logic, built and tested the flows, and wrote the operating documentation.",
      challenges: [
        { title: "External access is the hard part", text: "Creating a site is easy. Granting, syncing and later revoking access for people outside the organization — without over-sharing — is where the design effort went." },
        { title: "Permissions drift", text: "A deal roster changes during a raise. The automation needed to keep room permissions in step with the roster, not just set them once." },
        { title: "Safe offboarding", text: "Removing access automatically had to be predictable and logged, so nobody is surprised when a lender loses entry." }
      ],
      solution: [
        "A single request starts the process; the flow builds the deal room from a standard template, so every room has the same structure.",
        "External lenders are invited and their permissions are synchronized against the deal roster.",
        "A scheduled daily check reviews activity and removes users who have been inactive for 30 or more days, recording each change."
      ],
      implementation: [
        { step: "Map the manual process", text: "Walked through the existing setup with leadership and wrote down every step, decision and exception." },
        { step: "Design the template and rules", text: "Defined the standard room structure and the rules for who gets access, when it changes and when it ends." },
        { step: "Build in Power Automate", text: "Implemented provisioning, permission sync and the daily access review as separate, testable flows." },
        { step: "Test before go-live", text: "Ran the flows against test rooms and accounts before using them on a live deal." },
        { step: "Document and hand over", text: "Wrote operating notes so the firm can run and troubleshoot the process without me." }
      ],
      diagram: {
        type: "flow",
        caption: "Provisioning and access-review flow (simplified, recreated). Room and user names are fictional.",
        columns: ["Trigger", "Automation", "Deal room", "Ongoing control"],
        nodes: [
          { id: "req", col: 0, row: 0, label: "New deal room request", sub: "e.g. “Project Atlas”" },
          { id: "prov", col: 1, row: 0, label: "Provisioning flow", sub: "Power Automate", tone: "accent" },
          { id: "site", col: 2, row: 0, label: "Room from template", sub: "SharePoint" },
          { id: "invite", col: 2, row: 1, label: "External access", sub: "lender@example.com" },
          { id: "sync", col: 3, row: 1, label: "Permission sync", sub: "matches deal roster" },
          { id: "sched", col: 0, row: 2, label: "Daily schedule", sub: "recurring" },
          { id: "review", col: 1, row: 2, label: "Access review flow", sub: "Power Automate", tone: "accent" },
          { id: "remove", col: 3, row: 2, label: "Remove inactive users", sub: "30+ days · logged" }
        ],
        edges: [
          ["req", "prov"], ["prov", "site"], ["prov", "invite"], ["invite", "sync"],
          ["sched", "review"], ["review", "remove"]
        ]
      },
      reflection: "The time saving is the visible result, but the part I'd point to is the access review. It turns a confidentiality risk that relied on memory into a routine that runs every day."
    },

    /* ------------------------------------------------------------------ */
    {
      slug: "ai-document-intake",
      hook: "Documents arrive by email and file themselves. Long lender threads become clean CRM import files.",
      metric: { v: "10–20", l: "documents filed each week" },
      steps: [["mail","A document arrives by email"],["cls","Claude reads it and returns its type, client and deal"],["sp","The flow files it in the right SharePoint folder"],["log","Every decision is written to a log"],["thread","A long lender thread comes in"],["ext","Claude pulls out lenders, contacts, companies, deals"],["csv","They become a clean import file"],["crm","And go into the CRM"]],
      kind: "built",
      accent: "#A4532F",
      title: "An inbox that files itself",
      subtitle: "AI-assisted intake that classifies documents, files them in SharePoint and turns email threads into CRM data",
      client: "U.S. debt advisory firm",
      period: "2026 — ongoing",
      sector: "Financial services",
      summary: "Documents arrived by email and were filed by hand; deal and lender information sat inside long threads. I built a set of workflows that use the Claude API to classify incoming documents, route them into SharePoint with a log, and convert unstructured threads into structured CRM import files.",
      stack: ["Claude API", "Power Automate", "SharePoint", "Microsoft 365", "Native CRM", "Granola"],
      results: [
        { value: "10–20", label: "documents classified and filed each week" },
        { value: "Logged", label: "every routing decision kept in a structured record" },
        { value: "4", label: "CRM record types produced from email threads: lenders, contacts, companies, deals" }
      ],
      overview: "This case study groups three related workflows with one idea in common: information reaches the firm in unstructured form — attachments, email threads, meeting notes — and the firm needs it filed, searchable and in the CRM. I designed and built each one and managed the AI email workflow as a project.",
      problem: "Filing depended on someone opening each email, deciding what the document was and where it belonged. Contact and deal details lived in threads and had to be retyped into the CRM. Both were slow, inconsistent and easy to fall behind on during busy deal periods.",
      context: [
        "Documents are confidential and belong to specific clients and deals, so mis-filing is a real problem.",
        "Volume is modest but irregular — a manual process that works in a quiet week breaks in a busy one.",
        "The CRM was being redesigned at the same time, so the import format had to match the new data model."
      ],
      role: "Designer, builder and project lead. I defined the categories and filing rules with leadership, wrote the prompts and flow logic, tested outputs, and documented how each workflow behaves.",
      challenges: [
        { title: "Making AI output dependable", text: "A classification is only useful if it is consistent. The prompts return structured fields the flow can act on, rather than free text." },
        { title: "Traceability", text: "Every document's classification and destination is written to a log, so filing decisions can be checked later." },
        { title: "Fitting a changing CRM", text: "Thread-to-CRM conversion produces import files shaped to the redesigned company, contact and deal structure." }
      ],
      solution: [
        "Email intake: incoming documents are sent to the Claude API for classification, routed to the right SharePoint location and recorded in a structured log.",
        "Thread to CRM: email threads are converted into structured import files for lenders, contacts, companies and deals.",
        "Meeting notes (in development): Granola notes summarized by Claude and saved to SharePoint alongside the related client material."
      ],
      implementation: [
        { step: "Define the taxonomy", text: "Agreed document types and filing destinations with leadership before writing any automation." },
        { step: "Prompt for structure", text: "Designed prompts that return predictable fields the flow can route on." },
        { step: "Build and log", text: "Connected the mailbox, classification, SharePoint routing and logging in one flow." },
        { step: "Review real output", text: "Checked classifications on real weekly volume and refined prompts and rules." },
        { step: "Extend the pattern", text: "Reused the same approach for CRM import files and, next, meeting notes." }
      ],
      diagram: {
        type: "flow",
        caption: "Document intake and thread-to-CRM workflows (simplified, recreated). Example data is fictional.",
        columns: ["Source", "Interpret", "Destination", "Record"],
        nodes: [
          { id: "mail", col: 0, row: 0, label: "Incoming email", sub: "term-sheet.pdf" },
          { id: "cls", col: 1, row: 0, label: "Classify document", sub: "Claude API", tone: "accent" },
          { id: "sp", col: 2, row: 0, label: "File to SharePoint", sub: "client / deal / type" },
          { id: "log", col: 3, row: 0, label: "Intake log", sub: "type · destination · date" },
          { id: "thread", col: 0, row: 1, label: "Email thread", sub: "lender conversation" },
          { id: "ext", col: 1, row: 1, label: "Extract entities", sub: "Claude", tone: "accent" },
          { id: "csv", col: 2, row: 1, label: "CRM import file", sub: "lenders · contacts · deals" },
          { id: "crm", col: 3, row: 1, label: "CRM", sub: "redesigned model" },
          { id: "notes", col: 0, row: 2, label: "Meeting notes", sub: "Granola", tone: "muted" },
          { id: "sum", col: 1, row: 2, label: "Summarize", sub: "Claude · in development", tone: "muted" },
          { id: "sp2", col: 2, row: 2, label: "Client folder", sub: "SharePoint", tone: "muted" }
        ],
        edges: [
          ["mail", "cls"], ["cls", "sp"], ["sp", "log"],
          ["thread", "ext"], ["ext", "csv"], ["csv", "crm"],
          ["notes", "sum"], ["sum", "sp2"]
        ]
      },
      reflection: "The useful lesson was to decide the categories and the log format before touching the AI. Once the structure is agreed, the model is one well-defined step in a flow rather than the whole solution."
    },

    /* ------------------------------------------------------------------ */
    {
      slug: "m365-and-crm-redesign",
      hook: "One folder structure for every client, a searchable NDA library, and a CRM model agreed with the principal.",
      metric: { v: "6", l: "systems designed and built at the firm" },
      kind: "built",
      accent: "#2F6B66",
      title: "One structure for every client",
      subtitle: "Reorganizing Microsoft Teams, SharePoint and the CRM around how the firm actually works",
      client: "U.S. debt advisory firm",
      period: "2026 — ongoing",
      sector: "Financial services",
      summary: "Client material was spread across inconsistent Teams and SharePoint folders, NDAs were stored in folders that couldn't be searched, and CRM records had grown without a clear model. I am leading a reorganization: standard client folders created automatically, a metadata-driven NDA library, and a redesigned CRM data structure.",
      stack: ["Microsoft Teams", "SharePoint", "Power Automate", "Microsoft Purview", "Native CRM"],
      results: [
        { value: "Standard", label: "client-folder structure, provisioned automatically" },
        { value: "Searchable", label: "NDA library with metadata and a naming standard" },
        { value: "Redesigned", label: "company and contact records, agreed with the principal" }
      ],
      overview: "Automation only helps if there is a consistent structure underneath it. This is the foundation work at the firm: how client information is organized, named and found. Altogether I've designed and implemented six operational systems and workflows here; this case study covers the structural ones.",
      problem: "Every client space looked slightly different, so people searched by memory. NDAs — documents the firm needs to find quickly — were stored as files in folders with no consistent naming. In the CRM, company and contact records didn't reflect how the firm's relationships actually work.",
      context: [
        "Changes had to happen while the firm kept working; nothing could be taken offline.",
        "The CRM model needed the principal's knowledge of how lenders, companies and contacts relate.",
        "Whatever I built had to be maintainable by a small team after handover."
      ],
      role: "Lead and implementer. I own and administer the CRM, designed the new structures with leadership, and build the provisioning that keeps new client spaces consistent.",
      challenges: [
        { title: "Agreeing the model first", text: "The CRM redesign was a set of conversations with the principal before it was a configuration task." },
        { title: "Migration without disruption", text: "Restructuring live folders and records meant planning the order of changes carefully." },
        { title: "Keeping it consistent", text: "Manual folder creation drifts over time; automated provisioning removes that." }
      ],
      solution: [
        "A standard client-folder template, created automatically when a new client is set up.",
        "NDAs moved from folders into a SharePoint library with metadata columns and a standard file-naming pattern.",
        "Company and contact records in the CRM redesigned to match how relationships work at the firm."
      ],
      implementation: [
        { step: "Audit", text: "Reviewed existing Teams, SharePoint and CRM structures and listed what people actually search for." },
        { step: "Design with leadership", text: "Agreed folder standards, NDA metadata and the CRM data model with the principal." },
        { step: "Build provisioning", text: "Automated creation of standard client spaces." },
        { step: "Migrate in stages", text: "Moved content and records in an order that kept daily work running." },
        { step: "Document", text: "Recorded standards and procedures for ongoing use." }
      ],
      diagram: {
        type: "compare",
        caption: "Before and after (illustrative). Folder, column and field names are examples, not the firm's actual configuration.",
        before: {
          title: "Before",
          items: [
            "Client folders created by hand, each slightly different",
            "NDAs saved as files inside folders",
            "Finding a document depends on remembering where it went",
            "CRM records added without a shared model"
          ]
        },
        after: {
          title: "After",
          items: [
            "Client space generated from one template, automatically",
            "NDA library with metadata — e.g. Counterparty · Signed date · Status",
            "One naming standard — e.g. 2026-03_Counterparty_NDA.pdf",
            "Company ↔ contact structure agreed with the principal"
          ]
        }
      },
      reflection: "This is the least visible work in the portfolio and the work everything else depends on. The deal-room and intake automations both rely on these structures being predictable."
    },

    /* ------------------------------------------------------------------ */
    {
      slug: "mobile-app-delivery",
      hook: "Four concurrent software projects: a Flutter field-force app moved to Scrum after a late first phase, a React Native app taken over mid-build, and Scrum on two more projects.",
      steps: [["req","The client asks for something new"],["bl","It goes into one ordered Product Backlog, not the active Sprint"],["po","The client's Product Owner decides its priority"],["ref","Refinement breaks the next two to three Sprints into user stories with acceptance criteria"],["plan","Sprint Planning picks the work for the next one-week Sprint"],["spr","Developers build it, with Daily Scrums"],["dod","Done means peer-reviewed, deployed to test and checked against the criteria"],["def","Defects are tracked separately from new feature requests"],["rev","The client sees the work at the weekly Sprint Review"],["retro","Every two weeks, a Retrospective improves how the team works"]],
      kind: "managed",
      accent: "#6B3F6E",
      title: "Managing mobile app delivery with Scrum",
      subtitle: "Four concurrent projects, including a field-force app moved to Scrum after a late first phase",
      client: "Mereb Technologies · Senior Project Manager",
      period: "Jul 2025 – Feb 2026",
      sector: "Software delivery",
      stack: ["Scrum", "Flutter", "React Native", "MQTT", "Flespi", "ClickUp", "GitLab", "Google Workspace"],
      lead: "At Mereb Technologies, I managed four concurrent software projects. The main one was a Flutter field-force management app, where I introduced Scrum after a late first phase. I also took over a React Native app mid-development and applied Scrum on two other projects.",
      results: [
        { value: "4", label: "concurrent software projects" },
        { value: "1-week", label: "Sprints, with reviews every week" },
        { value: "3 + 1", label: "developers and a shared tester, with the client's Product Owner" },
        { value: "On time", label: "most second-phase milestones; Scrum-phase invoices paid on time" }
      ],
      sysmap: {
        type: "flow",
        caption: "How work ran on the field-force app after Scrum was introduced. Click a box for details. Simplified.",
        columns: ["Client", "Backlog", "Sprint", "Review"],
        nodes: [
          { id: "req", col: 0, row: 0, label: "Client requests", sub: "new ideas · changes", tab: "fieldforce" },
          { id: "po", col: 0, row: 1, label: "Product Owner", sub: "client side · priorities", tab: "fieldforce" },
          { id: "bl", col: 1, row: 0, label: "Product Backlog", sub: "one ordered list", tone: "accent", tab: "fieldforce" },
          { id: "ref", col: 1, row: 1, label: "Refinement", sub: "stories · criteria", tab: "fieldforce" },
          { id: "plan", col: 2, row: 0, label: "Sprint Planning", sub: "next one-week Sprint", tab: "fieldforce" },
          { id: "spr", col: 2, row: 1, label: "One-week Sprint", sub: "Daily Scrums", tone: "accent", tab: "fieldforce" },
          { id: "dod", col: 2, row: 2, label: "Definition of Done", sub: "review · test · criteria", tone: "accent", tab: "fieldforce" },
          { id: "rev", col: 3, row: 0, label: "Sprint Review", sub: "weekly, with the client", tab: "fieldforce" },
          { id: "retro", col: 3, row: 1, label: "Retrospective", sub: "every two weeks", tab: "fieldforce" },
          { id: "def", col: 3, row: 2, label: "Defects", sub: "tracked separately", tab: "fieldforce" }
        ],
        edges: [["req","bl"],["po","bl"],["bl","ref"],["ref","plan"],["plan","spr"],["spr","dod"],["dod","def"],["dod","rev"],["rev","retro"]]
      },
      tabs: [
        {
          id: "fieldforce",
          label: "Field-force app: moving to Scrum",
          lede: "The five-week first phase of a Flutter field-force management app ran three weeks late, amid unclear scope and rework. For the second phase, I introduced Scrum.",
          stats: [
            { v: "3 weeks", l: "late on the five-week first phase" },
            { v: "Most on time", l: "second-phase milestones, with less rework" },
            { v: "Every 2 weeks", l: "time-based billing; Scrum-phase invoices paid on time" }
          ],
          tools: ["Flutter", "MQTT", "Flespi", "ERP workflows", "ClickUp", "GitLab"],
          fixes: [
            ["The scope document kept changing.", "Replaced it with an ordered Product Backlog and a client-side Product Owner who decides priorities."],
            ["New requests arrived in the middle of Sprints.", "New requests go to future Sprint Planning, not the active Sprint."],
            ["Requirements were unclear when development started.", "Backlog refinement with the client and team breaks the next two to three Sprints into user stories with agreed acceptance criteria."],
            ["\"Done\" meant different things to different people.", "A Definition of Done: peer review, deployment to the test environment, and validation against acceptance criteria. Defects tracked separately from feature requests."],
            ["Changing scope led to disputes over scope and payment.", "Moved the remaining work from fixed scope to time-based billing every two weeks, with the Product Owner deciding priorities."],
            ["Shared tester availability fell.", "Coordinated additional testing with the lead developer and made the capacity risk visible."]
          ],
          points: [
            "<b>What the app does.</b> A Flutter field-force management app with MQTT and Flespi location tracking, connected to ERP workflows. The sales team can work offline, and a supervisor app handles live tracking, task assignment, notifications and reporting.",
            "<b>My role.</b> Project manager and Scrum Master, coordinating the client-side Product Owner, three developers and a shared tester.",
            "<b>Cadence.</b> One-week Sprints with Sprint Planning, Daily Scrums and weekly Sprint Reviews, and Retrospectives every two weeks.",
            "<b>Result.</b> Most second-phase milestones were delivered on time, and rework and requirement-related disputes decreased. Scrum-phase invoices were paid on time."
          ]
        },
        {
          id: "takeover",
          label: "React Native app takeover",
          lede: "I took ownership of a consumer sports app midway through development and stabilized delivery.",
          stats: [
            { v: "Primary contact", l: "between the client and the team" },
            { v: "Figma → app", l: "UI checked against the designs" },
            { v: "QA", l: "testing and bug resolution coordinated" }
          ],
          tools: ["React Native", "Figma", "ClickUp", "GitLab"],
          points: [
            "<b>Sprint priorities and timelines.</b> I managed sprint priorities, backlog and timelines.",
            "<b>Requirements into tasks.</b> As the primary client contact, I translated client requirements into development tasks.",
            "<b>Design and quality.</b> I coordinated implementation against the Figma designs, and worked with QA on testing and bug resolution."
          ]
        },
        {
          id: "others",
          label: "Scrum on two more projects",
          lede: "I applied Scrum on two other software projects: introducing it mid-development on one, and using it from the start on the other.",
          stats: [
            { v: "2", l: "more projects run with Scrum" },
            { v: "Mid-build", l: "Scrum introduced while development was under way" },
            { v: "From day one", l: "Scrum used from project start" }
          ],
          tools: ["ClickUp", "GitLab", "Google Workspace"],
          points: [
            "<b>Documentation.</b> I created project documentation and SOPs so teams coordinated the same way across projects.",
            "<b>Records.</b> Collaboration and project records were kept in ClickUp, GitLab and Google Workspace."
          ]
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      slug: "event-technology-delivery",
      hook: "Virtual, hybrid and in-person events on Cvent for international clients, and a team of four project and account managers.",
      kind: "managed",
      accent: "#4F6B3A",
      title: "Managing event technology projects from brief to live delivery",
      subtitle: "Client projects for virtual, hybrid and in-person events, from brief to live delivery",
      client: "MMCY Tech · Senior Account Manager",
      period: "Jul 2021 – May 2024",
      sector: "Event technology",
      stack: ["Cvent", "Cvent AttendeeHub", "QA & UAT", "Dry runs & client training"],
      // shown above the diagram on the case study page
      lead: "At MMCY Tech, I managed client projects for virtual, hybrid, and in-person events, working with international clients throughout the delivery process. I coordinated client requirements, technical implementation, timelines, reviews, and event-day support, while leading and mentoring a team of four project and account managers.",
      results: [
        { value: "3–7 months", label: "per project, from handover to event day" },
        { value: "4", label: "project and account managers led and mentored" },
        { value: "5", label: "Cvent certifications earned" }
      ],
      steps: [["disc","Sales hands the project over and I set up discovery calls with the client"],["req","Requirements go into our project forms, along with the client's materials"],["scope","I work through scope, timelines and roadblocks with the lead developer"],["impl","The platform is built in phases, checked by QA"],["rev","The client reviews each round and gives feedback"],["impl","Revisions go back into the build"],["rev","Until the client signs off"],["live","Go-live, with dry runs and event-day support"],["team","Alongside my own projects, I lead and mentor a team of four"]],
      sysmap: {
        type: "flow",
        caption: "A client project from sales handover to event day, with implementation and client reviews looping until sign-off, and the team I led alongside it. Click a box for details. Simplified.",
        columns: ["Hand over", "Plan", "Build & review", "Go live"],
        nodes: [
          { id: "disc", col: 0, row: 0, label: "Sales handover", sub: "discovery calls", tab: "client" },
          { id: "req", col: 1, row: 0, label: "Requirements", sub: "forms · client materials", tab: "client" },
          { id: "scope", col: 1, row: 1, label: "Technical scoping", sub: "with the lead developer", tab: "client" },
          { id: "impl", col: 2, row: 0, label: "Phased implementation", sub: "Cvent build · QA", tone: "accent", tab: "client" },
          { id: "rev", col: 2, row: 1, label: "Client reviews", sub: "feedback · revisions", tone: "accent", tab: "client" },
          { id: "live", col: 3, row: 0, label: "Go-live", sub: "dry runs · event day", tab: "client" },
          { id: "team", col: 0, row: 2, label: "Team of four", sub: "trained · guided", tone: "accent", tab: "team" }
        ],
        edges: [["disc","req"],["req","scope"],["scope","impl"],["impl","rev"],["rev","impl"],["rev","live"]]
      },
      tabs: [
        {
          id: "client",
          label: "Managing a client project",
          lede: "I managed more than fifty projects a year. On each one I took over from the sales team and stayed the client's main point of contact through to event day, and the platform was built in rounds of build and client review rather than handed over in one go.",
          stats: [
            { v: "1 contact", l: "for the client, from sales handover to event day" },
            { v: "Build ↔ review", l: "implementation in rounds until the client signed off" },
            { v: "3 formats", l: "virtual, hybrid and in person" }
          ],
          tools: ["Cvent", "Cvent AttendeeHub", "Internal project forms"],
          points: [
            "<b>Client handover & discovery.</b> I took projects over from the sales team and became the client's main point of contact. I arranged discovery calls to understand each event's objectives, requirements, format and expectations, often with international clients in other time zones. Then I worked out what information and materials we needed from the client and collected them before technical planning began.",
            "<b>Requirements & technical coordination.</b> I documented the requirements in our internal project forms and shared the brief and the client's materials with the development team. With the lead developer I worked through scope, timelines, technical requirements and likely roadblocks. When a client asked for something outside the platform's standard functionality, we worked out practical approaches together.",
            "<b>Phased implementation & client reviews.</b> I coordinated progress between the client and the development team, arranged review sessions, gathered feedback and managed revisions: refining platform content and wording, following up on open requirements, and having every change confirmed with the client. QA validated the setup before go-live.",
            "<b>Go-live & event support.</b> Once the client approved the platform, I coordinated go-live and kept supporting them with registration questions, email communications and platform updates. I gave Cvent demos and training, arranged dry runs to walk clients through the platform before event day, and for some events supported the live event directly.",
            "<b>Results.</b> Events went live on schedule, many clients came back for further projects, and client feedback was strong. One client publicly recommended the team on LinkedIn."
          ]
        },
        {
          id: "team",
          label: "Leading the delivery team",
          lede: "Alongside my own client projects, I led and mentored four project and account managers, and stayed with them in every part of the process until they could run projects on their own.",
          stats: [
            { v: "4", l: "project and account managers reporting to me" },
            { v: "Train", l: "hands-on, on real client projects" },
            { v: "Guide", l: "on their calls through every stage" },
            { v: "Support", l: "backup on challenges and delivery" }
          ],
          points: [
            "<b>Hands-on training.</b> I trained the team on our project delivery approach using real client work: what to do at each stage and how to do it, including how to prepare and run dry runs.",
            "<b>With them on every step.</b> I joined their client calls and stayed with them through each stage of delivery until they could do it on their own, helping them build the confidence to run projects themselves.",
            "<b>More than assigning work.</b> I stayed involved in their projects, helped resolve challenges, backed them up during delivery, and kept client communication and execution consistent across the team."
          ]
        }
      ],
      reflection: "Volume teaches you that a process is only good if it works on the busiest week. Most of what I do now — templates, SOPs, logged decisions — started here."
    }
  ],

  expertise: [
    {
      title: "Technical project delivery",
      text: "Planning and coordinating software and technology projects, including sprint planning, backlog prioritization, scope and change management, risk tracking, QA coordination, and user acceptance testing.",
      tags: ["Agile", "Scrum", "Sprint planning", "Scope & change", "Risk & issues", "UAT"]
    },
    {
      title: "Requirements & business analysis",
      text: "Translating business needs into clear requirements, workflow logic, data structures, user stories, and implementation plans that technical teams can act on.",
      tags: ["Discovery", "Process mapping", "User stories", "Data modelling"]
    },
    {
      title: "Business systems & automation",
      text: "Designing and building connected workflows across Microsoft 365 and Airtable, integrating business tools, and managing the CRM systems that support day-to-day operations.",
      tags: ["Power Automate", "SharePoint", "Make.com", "Airtable", "CRM administration"]
    },
    {
      title: "AI-assisted workflows",
      text: "Incorporating Claude and the Claude API into business processes for tasks such as document classification, information extraction, and record matching, with structured outputs and traceable logs.",
      tags: ["Claude API", "Structured outputs", "Document classification", "Copilot Studio"]
    },
    {
      title: "Stakeholder & client management",
      text: "Acting as the link between clients, leadership, and delivery teams; managing expectations, communicating progress, and explaining technical options and limitations clearly.",
      tags: ["Client communication", "Escalation", "Status reporting", "Team leadership"]
    },
    {
      title: "Operations & documentation",
      text: "Creating SOPs, standards, and process documentation that make workflows consistent and help teams operate systems independently.",
      tags: ["SOPs", "Naming standards", "Information architecture", "Data quality"]
    }
  ],

  stack: [
    { group: "Project delivery", items: ["ClickUp", "GitLab", "GitHub", "Notion", "Google Workspace"] },
    { group: "Microsoft 365", items: ["SharePoint", "Power Automate", "Teams", "Entra ID", "Purview", "Copilot Studio"] },
    { group: "No-code & CRM", items: ["Airtable", "Make.com", "Native CRM", "Mailchimp", "JotForm", "Squarespace"] },
    { group: "AI", items: ["Claude API", "Claude", "Granola"] },
    { group: "Software projects managed", items: ["React Native", "Flutter", "MQTT", "Flespi", "Cvent"] },
    { group: "Email & domain", items: ["SPF", "DKIM", "DMARC", "DNS", "Blacklist analysis"] }
  ],

  experience: [
    {
      role: "Operations & Implementation Specialist",
      org: "Blount Capital Consulting",
      place: "California, USA · Remote · Part-time",
      period: "Apr 2026 — Present",
      story: "Leading implementation for a U.S. debt advisory firm: six operational systems and workflows across Microsoft 365, SharePoint, Power Automate, the Claude API and the firm's CRM, which I administer.",
      links: ["deal-room-automation", "ai-document-intake", "m365-and-crm-redesign"]
    },
    {
      role: "Senior Project Manager",
      org: "Mereb Technologies",
      place: "Addis Ababa, Ethiopia",
      period: "Jul 2025 — Feb 2026",
      story: "Managed four concurrent software projects as project manager and Scrum Master. Introduced Scrum on a Flutter field-force management app after a late first phase, after which most milestones were delivered on time; took over a React Native app mid-development; and applied Scrum on two more projects.",
      links: ["mobile-app-delivery"]
    },
    {
      role: "Project & Operations Coordinator — Automation & CRM",
      org: "The Brainchild Collective",
      place: "Chicago, USA · Remote · Part-time",
      period: "Aug 2024 — Present",
      story: "Designed and built one connected Airtable system for an education nonprofit, linking donations, donors, volunteers and email. It runs the year-end campaign thermometers, donor tiers, Mailchimp sync and tax letters.",
      links: ["nonprofit-systems"]
    },
    {
      role: "Senior Account Manager · Event Project Lead · Team Lead",
      org: "MMCY Tech",
      place: "Addis Ababa, Ethiopia",
      period: "Jul 2021 — May 2024",
      story: "Managed 50+ technology-enabled event projects a year on Cvent, owning client delivery from sales handover to event day, and led a team of four project and account managers. Also served as Agile Scrum Master for another team at the company.",
      links: ["event-technology-delivery"]
    },
    {
      role: "B.Sc. Computer Science",
      org: "Hawassa University",
      place: "Ethiopia",
      period: "2017 — 2021",
      story: "Foundation in software, data and systems that I now use from the management side and the building side.",
      links: []
    }
  ],

  approach: [
    { n: "01", title: "Understand the work before the tools", text: "I start by mapping how something is done today — every step, exception and hand-off — with the people who do it. Most fixes are obvious once the process is written down." },
    { n: "02", title: "Agree the structure first", text: "Categories, data models, naming rules and success criteria get agreed with leadership before anything is built. Automation sits on top of structure, never instead of it." },
    { n: "03", title: "Build small, test on safe data", text: "Each workflow is its own testable piece. I validate on test records and small batches before anything touches live data." },
    { n: "04", title: "Make decisions visible", text: "Logs, status reviews, and plainly written trade-offs. People should know what the system did and why, without asking me." },
    { n: "05", title: "Hand over something people can run", text: "SOPs and documentation are part of the deliverable. A system that only I can operate isn't finished." }
  ],

  services: [
    { title: "Technical project management", text: "Run or rescue software and technology projects: requirements, backlog, sprint cadence, QA and UAT coordination, and client communication.", fit: "Agencies and product teams" },
    { title: "Microsoft 365 workflow implementation", text: "SharePoint structure, Teams organization and Power Automate workflows — provisioning, permissions, document routing.", fit: "Small professional-services firms" },
    { title: "Airtable CRM design & automation", text: "Data model, Make.com integrations with email and documents, cleanup and ongoing maintenance.", fit: "Nonprofits and small teams" },
    { title: "AI-assisted document & intake workflows", text: "Practical use of the Claude API inside existing processes: classify, extract, route and log.", fit: "Teams handling recurring documents and email" },
    { title: "Process audit & documentation", text: "Map current workflows, find the manual steps worth fixing, and write the SOPs that make changes stick.", fit: "Any growing team" }
  ]
};
