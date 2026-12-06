// Central list of all 30 questions. To add or rename a question, edit this file.
import { Q1,Q2,  Q3, Q4, Q5 } from "./Components";
import { Q6, Q7, Q8, Q9, Q10 } from "./Events";
import { Q11, Q12, Q13, Q14, Q15 } from "./Forms";
import { Q16, Q17, Q18, Q19, Q20 } from "./Routing";
import { Q21, Q22, Q23, Q24, Q25 } from "./Memo";
import { Q26, Q27, Q28, Q29, Q30 } from "./Registration";

export const SECTIONS = ["Components", "Events", "Forms", "Routing", "React.memo", "Registration"];

export const QUESTIONS = [
  // ----- Components -----
  {
    number: 1, section: "Components", title: "Welcome + date", component: Q1,
    idea: "Two small components: one shows a welcome message, one shows today's date.",
  },
  {
    number: 2, section: "Components", title: "Hobbies parent/child", component: Q2,
    idea: "The parent owns a list of hobbies and gives each one to a child component.",
  },
  {
    number: 3, section: "Components", title: "Reusable button", component: Q3,
    idea: "One button component used three times, each with its own text and color.",
  },
  {
    number: 4, section: "Components", title: "Profile card", component: Q4,
    idea: "A card that receives a name, age and email as props and displays them.",
  },
  {
    number: 5, section: "Components", title: "List with map()", component: Q5,
    idea: "`.map()` turns a list of fruit names into a list of <li> elements.",
  },

  // ----- Events -----
  {
    number: 6, section: "Events", title: "ON/OFF toggle", component: Q6,
    idea: "Clicking the button flips a true/false state and the label changes.",
  },
  {
    number: 7, section: "Events", title: "Counter", component: Q7,
    idea: "Plus and minus buttons change a number kept in state.",
  },
  {
    number: 8, section: "Events", title: "Hover color", component: Q8,
    idea: "Moving the mouse in and out changes the box color.",
  },
  {
    number: 9, section: "Events", title: "Form logs to console", component: Q9,
    idea: "What you type is saved in state. Submitting prints it to the browser console.",
  },
  {
    number: 10, section: "Events", title: "Dropdown", component: Q10,
    idea: "Two pieces of state: is the menu open, and which option was chosen.",
  },

  // ----- Forms -----
  {
    number: 11, section: "Forms", title: "Login form", component: Q11,
    idea: "A login form where every keystroke is stored in state.",
  },
  {
    number: 12, section: "Forms", title: "Controlled input", component: Q12,
    idea: "The text below the input always matches what you typed.",
  },
  {
    number: 13, section: "Forms", title: "Validation", component: Q13,
    idea: "On submit, check the email and password and show a message for each problem.",
  },
  {
    number: 14, section: "Forms", title: "Multi-step form", component: Q14,
    idea: "A `step` number decides which input is shown. Back and Next change it.",
  },
  {
    number: 15, section: "Forms", title: "Checkboxes", component: Q15,
    idea: "The ticked options are kept in a list. Clicking adds or removes one.",
  },

  // ----- Routing -----
  {
    number: 16, section: "Routing", title: "Basic router", component: Q16,
    idea: "The URL decides whether Home, About or Contact is shown.",
  },
  {
    number: 17, section: "Routing", title: "Product :id", component: Q17,
    idea: "Part of the URL is a variable (the product ID) that the page can read.",
  },
  {
    number: 18, section: "Routing", title: "Navbar", component: Q18,
    idea: "A navigation bar. The link of the current page is highlighted.",
  },
  {
    number: 19, section: "Routing", title: "Not Found", component: Q19,
    idea: "Any URL that matches nothing shows a 404 page.",
  },
  {
    number: 20, section: "Routing", title: "Nested blog routes", component: Q20,
    idea: "The blog page draws a layout and the chosen post appears inside it.",
  },

  // ----- React.memo -----
  {
    number: 21, section: "React.memo", title: "memo child", component: Q21,
    idea: "Clicking the parent button does not redraw the child, because its props did not change.",
  },
  {
    number: 22, section: "React.memo", title: "memo list + counter", component: Q22,
    idea: "The counter changes but the memoized list is not redrawn.",
  },
  {
    number: 23, section: "React.memo", title: "Heavy calculation", component: Q23,
    idea: "A very slow component runs once. Later clicks skip it and stay instant.",
  },
  {
    number: 24, section: "React.memo", title: "Todo list memo", component: Q24,
    idea: "Typing in the input does not redraw the todo list.",
  },
  {
    number: 25, section: "React.memo", title: "Live clock", component: Q25,
    idea: "The time updates every second, but the header above it is never redrawn.",
  },

  // ----- Registration -----
  {
    number: 26, section: "Registration", title: "Lecturers", component: Q26,
    idea: "One reusable form, given the lecturer fields and rules.",
  },
  {
    number: 27, section: "Registration", title: "Students", component: Q27,
    idea: "The same form again, with student fields and a date input.",
  },
  {
    number: 28, section: "Registration", title: "Drivers", component: Q28,
    idea: "The same form, now with a dropdown for the vehicle type.",
  },
  {
    number: 29, section: "Registration", title: "Books", component: Q29,
    idea: "The same form, with a rule that the year must be 4 digits.",
  },
  {
    number: 30, section: "Registration", title: "Modules", component: Q30,
    idea: "The same form, with a rule that credits must be a number.",
  },
];
