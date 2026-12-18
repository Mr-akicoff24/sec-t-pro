import { assignments } from "./assignments.js";

import {
  getPendingAssignments,
  getAssignmentTitles,
  getAssignmentById,
  getStatistics,
  getHighPriorityAssignments,
  getAssignmentbycourse,
  getComplatedPercentage,
  searchAssignments,
} from "./assignmentUtils.js";
/*
console.log("Pending assignments:");
console.log(getPendingAssignments(assignments));

console.log("Assignment titles:");
console.log(getAssignmentTitles(assignments));

console.log("Assignment with ID 2:");
console.log(getAssignmentById(assignments, 2));

console.log("Assignment statistics:");
console.log(getStatistics(assignments));
*/

console.log("High priority assignments:");
console.log(getHighPriorityAssignments(assignments));

console.log("Assignment by coursename:");
console.log(getAssignmentbycourse(assignments,"Web Programming"));

console.log("Complated assignments:");
console.log(getComplatedPercentage(assignments));

console.log("Search assignments:");
console.log(searchAssignments(assignments,"database"));
