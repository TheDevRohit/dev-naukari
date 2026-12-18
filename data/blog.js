// Starter articles. Add more over time — original articles are what get AdSense approved.
const posts = [
  {
    slug: "resume-tips-for-freshers",
    tag: "Resume",
    title: "How to write a resume that gets shortlisted (freshers guide)",
    excerpt: "A simple one-page format, what to put first, and the mistakes that get resumes rejected in seconds.",
    sections: [
      { p: ["Most recruiters spend less than a minute on a fresher's resume. Your job is to make the important things easy to find: what you can do, what you have built, and how to contact you."] },
      { h: "Keep it to one page", p: ["If you have under two years of experience, one page is enough. Use a clean single-column layout so it reads well on a phone and passes applicant tracking systems."] },
      { h: "Put the right things on top", list: ["Name, phone, email, city and LinkedIn/GitHub/portfolio link", "A two-line summary that names the role you want", "Skills that match the job post, grouped (languages, tools, frameworks)", "Projects with one line on what you built and one on the result", "Education and certifications at the end"] },
      { h: "Tailor it for every job", p: ["Read the job post, pick its five most important skills, and make sure the ones you genuinely have appear in your resume using the same words. Do not add skills you cannot discuss in an interview."] },
      { h: "Common mistakes", list: ["Photos, date of birth and full address — not needed", "Long objective statements copied from the internet", "Spelling mistakes in your own email or name", "Saving as .docx with broken formatting — send a PDF"] },
    ],
  },
  {
    slug: "avoid-fake-job-offers",
    tag: "Safety",
    title: "How to spot fake job offers and recruitment scams",
    excerpt: "Real employers never ask you to pay. Here are the warning signs and what to do if you're targeted.",
    sections: [
      { p: ["Job scams are common on WhatsApp, Telegram and social media. They usually look like an easy, well-paid job with a quick offer letter — followed by a request for money."] },
      { h: "Red flags", list: ["Any fee: registration, training, laptop, security deposit or 'document verification'", "Offer letter without any interview", "Salary far above normal for the role and experience", "Recruiter uses only a personal Gmail and avoids a video call", "Tasks like liking videos or rating products for money, then 'investing' to unlock earnings"] },
      { h: "How to check a company", p: ["Search the company name with words like 'reviews' or 'fraud'. Check that the website and email domain match. Look up the company on LinkedIn and see whether real employees list it."] },
      { h: "If you've been targeted", p: ["Stop all payments and contact your bank immediately. In India you can report cyber fraud on the national helpline 1930 or at cybercrime.gov.in. Please also report the listing to us so we can remove it."] },
    ],
  },
  {
    slug: "common-interview-questions",
    tag: "Interview",
    title: "10 common interview questions and how to answer them",
    excerpt: "From 'tell me about yourself' to salary expectations — simple structures that work for any role.",
    sections: [
      { p: ["Most first-round interviews use the same handful of questions. Prepare short, honest answers and practise saying them out loud."] },
      { h: "Tell me about yourself", p: ["Use present–past–future: what you do now, what you did before that is relevant, and why this role is the next step. Keep it under a minute."] },
      { h: "Why do you want this job?", p: ["Mention one thing about the company and one thing about the role that genuinely matches your skills or goals."] },
      { h: "What are your strengths and weaknesses?", p: ["Give one strength with a real example. For a weakness, choose something real but not critical for the role, and say what you are doing to improve it."] },
      { h: "Describe a challenge you solved", p: ["Use the STAR method: Situation, Task, Action, Result. Spend most of the time on what you did and what changed because of it."] },
      { h: "What salary do you expect?", p: ["Check typical pay for the role and city first. Give a range and say you're flexible depending on the full role and benefits."] },
      { h: "Other questions to prepare", list: ["Why are you leaving your current job?", "Where do you see yourself in three years?", "Why should we hire you?", "Are you comfortable with the location / shift?", "Do you have any questions for us? — always ask one"] },
    ],
  },
];

export default posts;
