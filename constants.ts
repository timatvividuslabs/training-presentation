
import { SlideData, VisualType } from './types';

export const THEME = {
  background: '#1e3a8a',
  primary: '#FFFFFF',
  highlight1: '#FF380A', // Red
  highlight2: '#FFBA04', // Gold
  highlight3: '#4288FF', // Light Blue
};

export const SLIDES: SlideData[] = [
  {
    id: 1,
    title: "Session 1: Practical Data Literacy",
    subtitle: "Data Entry Standards",
    visualType: VisualType.TITLE,
    speakerIntent: "Set an empathetic, practical tone. This isn't academic theory—it's about solving real frustrations staff face every day. Open with warmth but directness.",
    script: "Good afternoon, everyone. Thank you for being here. I know you're all busy, and the last thing you need is another training that feels disconnected from your actual work. So let me be clear about what today is and what it isn't. This is NOT a lecture about data science. This IS about the 30 seconds you spend entering client information—and how that 30 seconds either saves or costs someone else 20 minutes downstream. We're here to fix problems you already know exist."
  },
  {
    id: 2,
    title: "From Frustration to Flow",
    visualType: VisualType.BOXES,
    visualData: [
      { label: "⚠️ Duplicate Entry Across Systems", status: "in progress", color: "#FFBA04" },
      { label: "→ Inconsistent Data Standards", status: "focus today", color: "#FF380A" },
      { label: "→ Manual Report Stitching", status: "focus today", color: "#FF380A" }
    ],
    speakerIntent: "Acknowledge their pain. Validate that you've listened to their feedback. Build credibility by showing transparency about what's being worked on.",
    script: "Let me start by acknowledging the three big pain points you told us about. First, duplicate entry across systems—where you have to type the same client information into NewOrg, then somewhere else, then somewhere else again. We're working on this at the system level through API integrations. That's in progress, but it's not solved yet. We're making headway, and you'll see improvements over time.\n\nToday, we're focusing on the other two pain points: inconsistent data standards that lead to hours of cleanup work every month, and the manual report stitching that forces you into Excel when you should be done in 10 minutes. These problems? We can fix them together—and the fix starts with how data gets entered in the first place. The good news is that while we're working on system-level solutions for duplicate entry, you have the power to address inconsistent standards and improve reporting right now through better data entry practices."
  },
  {
    id: 3,
    title: "Data = What You Entered Yesterday",
    visualType: VisualType.MOCK_UI,
    visualData: {
      fields: [
        { label: "Client Name", value: "Sarah Johnson" },
        { label: "Address", value: "123 Main Street, Apt 2B" },
        { label: "Service Date", value: "January 10, 2026" },
        { label: "Service Type", value: "Career Counseling" }
      ]
    },
    speakerIntent: "Ground 'data' in their daily reality. Skip the theory. Make it tangible.",
    script: "So when I say 'data,' I'm not talking about algorithms or spreadsheets or anything abstract. I'm talking about what you entered into NewOrg yesterday. Client name? That's data. Address? Data. Service date? Data. And here's the thing: when ANY of those fields are wrong or inconsistent, someone downstream—maybe someone in this room—can't do their job. They can't find the client. They can't map services to zip codes for the monthly report. They can't answer the funder's questions. And then someone spends 20 minutes fixing what should have taken 90 seconds to do right the first time."
  },
  {
    id: 4,
    title: "Sarah's Journey Through Our System",
    visualType: VisualType.FLOW,
    visualData: {
      steps: [
        { label: "Intake", color: "#4288FF" },
        { label: "Service Delivery", color: "#FFBA04" },
        { label: "Monthly Reporting", color: "#FF380A" },
        { label: "Grant Reporting", color: "#FF380A" },
        { label: "Manual Fix", color: "#FF380A" }
      ]
    },
    speakerIntent: "Tell a story. Make the consequences visceral and specific. Use a fictitious name but real scenario.",
    script: "Let me show you what I mean with a real scenario—names changed, of course. Meet Sarah. At intake, someone enters her name as 'sarah johnson'—all lowercase—and her address as '123 Main St' with no apartment number, even though she lives in Apt 2B. A week later, another staff member searches for 'Sarah Johnson' with proper capitalization. Can't find her easily. Wastes time. Calls her. Finally connects the dots. Then comes the Monthly Programs Report. The coordinator tries to map services to Louisville zip codes. But without the apartment number, the address doesn't map correctly. Report looks incomplete. Grant reporting time. Funder reviews the data. Sees inconsistencies. Questions data quality. Now there's a risk to funding. Finally, someone—probably exhausted—spends 20 minutes manually correcting Sarah's record and re-running reports. That 30 seconds saved by typing lowercase and skipping Apt 2B? It cost someone 20 minutes. Multiply that by 500 clients per month, and you're looking at hours of wasted time every month."
  },
  {
    id: 5,
    title: "The Cost Calculator",
    visualType: VisualType.EQUATION,
    visualData: {
      equation: "30s saved × 500 clients = 4+ hours of cleanup",
      impact: "The Trade-Off: 90 seconds now saves 20 minutes later"
    },
    speakerIntent: "Make the math undeniable. Show that being careful upfront isn't 'extra work'—it's an investment that pays off immediately.",
    script: "Let's do the math. If every person in this room saves 30 seconds per entry by skipping proper capitalization or leaving Address Line 2 blank, and we process 500 clients per month, that adds up to over 4 hours of cleanup work. Every. Single. Month. Here's the trade-off: It takes 90 seconds to do data entry right the first time. Proper capitalization. Complete address. Verify phone number. Select the right service type from the dropdown. That's 90 seconds. But doing it wrong takes 20 minutes to fix later—and that's assuming someone catches it before it goes into a grant report. So the choice is: 90 seconds now, or 20 minutes later."
  },
  {
    id: 6,
    title: "Common Errors We'll Fix Together",
    visualType: VisualType.LIST,
    visualData: [
      { text: "lowercase names (sarah johnson)", icon: "🔴" },
      { text: "Missing apartment/suite numbers", icon: "🔴" },
      { text: "Phone without area code (555-1234)", icon: "🔴" },
      { text: "Freetext instead of dropdown", icon: "🔴" },
      { text: "Skipping duplicate check", icon: "🔴" }
    ],
    speakerIntent: "Preview what they'll be looking for in the hands-on exercise. Make the errors tangible and recognizable.",
    script: "Now that you see why this matters, let me show you the specific errors we're going to practice fixing today. These are the top five mistakes we find in NewOrg records—and they're the exact mistakes you're going to learn to catch and correct. Lowercase names. Missing apartment or suite numbers. Phone numbers without area codes. Freetext instead of using the dropdown. Skipping the duplicate check entirely. Keep these five in mind. In a moment, you're going to see all of them in real records, and your job will be to spot them and fix them."
  },
  {
    id: 7,
    title: "What Good Data Looks Like",
    visualType: VisualType.COMPARISON,
    visualData: {
      before: ["sarah johnson", "123 main st", "555-1234", "counseling"],
      after: ["Sarah Johnson", "123 Main Street", "Apt 2B", "502-555-1234", "Individual Career Counseling"],
      impact: "Searchable, Mappable, Reportable!"
    },
    speakerIntent: "Give them a concrete visual reference for success. Show the before/after transformation clearly.",
    script: "Here's what we're aiming for—the difference between data that causes problems and data that works. On the left, you have the 'before': lowercase name, incomplete address, missing area code, vague freetext service type. On the right, you have the 'after': proper capitalization, complete address with apartment number on Line 2, full phone number with area code, specific service category selected from the dropdown. This record is searchable, mappable, and reportable. That's the difference we're aiming for."
  },
  {
    id: 8,
    title: "Hands-On: Fix the Errors",
    visualType: VisualType.WORKSHOP,
    visualData: {
      parts: [
        { label: "Part A: What's Wrong With This Record?", duration: "12 min", desc: "Partner exercise" },
        { label: "Part B: Live Edit Challenge", duration: "10 min", desc: "Group demo" }
      ]
    },
    speakerIntent: "Transition to active learning. Get people moving, talking, engaging. Build energy for the hands-on work.",
    script: "Alright, enough talking. Time to practice. We're breaking into pairs for the next 12 minutes. I'm going to hand out worksheets with three actual client records—anonymized, of course—that have multiple errors in them. Your job is simple: work with your partner, circle every error you find, and write what the CORRECT version should be. We're mixing skill levels intentionally. Ready? Let's go."
  },
  {
    id: 9,
    title: "Your Data Standards Toolkit",
    visualType: VisualType.LIST,
    visualData: [
      { text: "Check for duplicates BEFORE creating new records", color: "#FF380A", priority: "Standard 1" },
      { text: "Use proper name capitalization", color: "#FFBA04", priority: "Standard 2" },
      { text: "ALWAYS fill Address Line 2 if applicable", color: "#4288FF", priority: "Standard 3" },
      { text: "Record service type using dropdown options", color: "#4288FF", priority: "Standard 4" },
      { text: "Verify complete phone numbers (10 digits)", color: "#22c55e", priority: "Standard 5" }
    ],
    speakerIntent: "Introduce the standards clearly. Explain the prioritization. Make it actionable. Connect back to the errors they just practiced fixing.",
    script: "Great work on those exercises. Now let's formalize what you just practiced. These are the five critical data entry standards for JFCS, prioritized by impact. Standard 1 is number one because creating duplicate records splits a client's history. Standard 2: Proper capitalization makes records searchable. Standard 3: Address Line 2 ensures mail gets delivered. Standard 4: Dropdowns feed grant reports. Standard 5: Full phone numbers ensure we can reach clients."
  },
  {
    id: 10,
    title: "Your Takeaway Goals",
    visualType: VisualType.TIERS,
    visualData: [
      { tier: "Bronze", task: "Master name capitalization and complete addresses", color: "#cd7f32" },
      { tier: "Silver", task: "Bronze + add duplicate checking to your workflow", color: "#c0c0c0" },
      { tier: "Gold", task: "Silver + become a go-to person; help a colleague", color: "#ffd700" }
    ],
    speakerIntent: "Make success accessible at multiple levels. No one should feel like they're failing if they start small.",
    script: "We know everyone's at a different starting point. Bronze: Master Standards 2 and 3. Silver: Everything in Bronze, PLUS duplicate checking (Standard 1). Gold: Everything in Silver, PLUS you become a go-to person. Pick your level. There's no judgment. Bronze is a win. Gold is a win. Just pick one and commit to it."
  },
  {
    id: 11,
    title: "Your Commitment",
    visualType: VisualType.INTERACTIVE,
    visualData: {
      question: "Which ONE standard will you focus on mastering first?",
      reminders: [
        "1. Check for duplicates BEFORE creating new records",
        "2. Use proper name capitalization",
        "3. ALWAYS fill Address Line 2 if applicable",
        "4. Record service type using dropdown options",
        "5. Verify complete phone numbers (10 digits)"
      ]
    },
    speakerIntent: "Create conversational accountability. Make commitments explicit through discussion. Build group energy and consensus.",
    script: "Before we wrap up, I want to hear from you. We've practiced spotting errors. We've talked about the five standards. We've looked at Bronze, Silver, and Gold goals. Now it's time to make this personal.\n\nWhich ONE standard will you focus on mastering first? Think about the records you just worked through. Which error did you spot easily? Which one did you miss? Which one felt most relevant to your daily work? Start there.\n\nLet's go around the room—I'm going to ask a few of you to share. Don't worry, I'm not putting anyone on the spot to commit to Gold if you're not ready. I just want to hear what resonates with different people. This helps us all see that we're working on different pieces of the same puzzle.\n\n[Point to someone] Let's start here. What's one standard you're thinking about focusing on first?\n\n[Let them answer. Affirm their choice.]\n\nGreat. That's a solid choice. [Briefly explain why their choice matters—e.g., 'Duplicate checking is our highest impact standard' or 'Name capitalization makes everyone's searching easier.']\n\n[Point to someone else] How about you—what's standing out to you?\n\n[Continue with 3-5 people total, affirming each choice and briefly reinforcing why it matters.]\n\nExcellent. I'm hearing duplicate checking, complete addresses, proper capitalization—this is exactly what we need. Notice how different people are focusing on different standards? That's perfect. As a team, you're covering all the bases. Some of you are tackling the highest-impact work, some are shoring up the fundamentals, and some are ready to help others. That's how change happens—not everyone doing the same thing, but everyone doing something.\n\nSo here's your assignment: pick your ONE standard. You don't have to announce it to the room, but know what it is before you leave today. Your leadership team will be following up with you individually, but this is your personal commitment to yourself. What's the one thing you're going to get better at starting tomorrow?"
  },
  {
    id: 12,
    title: "Looking Ahead",
    visualType: VisualType.BOXES,
    visualData: [
      { label: "Today: Session 1", status: "Getting data INTO the system correctly 📝", color: "#4288FF" },
      { label: "Next: Session 2", status: "Working TOGETHER using Microsoft 365 🤝", color: "#10b981" }
    ],
    speakerIntent: "Bridge to the next session. Show continuity.",
    script: "One last thing before we close. Today was all about getting data INTO the system correctly. That's the foundation. Next session—Session 2—is about working TOGETHER more efficiently on the data we have, using Microsoft 365 collaboration tools. Today, we built the foundation. Next time, we build the house."
  },
  {
    id: 13,
    title: "Thank You",
    visualType: VisualType.THANK_YOU,
    speakerIntent: "End on gratitude and openness. Invite feedback.",
    script: "Thank you. Seriously. I know this was a lot. I hope you're leaving with at least one thing you can do differently tomorrow—one small change that makes your work easier and makes someone else's work easier too. Questions? Feedback? We want to hear it. Thanks again for being here. Now go fix some data."
  }
];
