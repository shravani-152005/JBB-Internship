"use strict";
const tickets = [
    {
        id: "TKT001",
        customerName: "Rahul Sharma",
        issue: "Unable to log in",
        category: "Technical",
        priority: "High",
        status: "Open"
    },
    {
        id: "TKT002",
        customerName: "Priya Patel",
        issue: "Payment was deducted twice",
        category: "Billing",
        priority: "High",
        status: "In Progress"
    },
    {
        id: "TKT003",
        customerName: "Amit Verma",
        issue: "App crashes when uploading files",
        category: "Technical",
        priority: "High",
        status: "Open"
    },
    {
        id: "TKT004",
        customerName: "Sneha Joshi",
        issue: "Unable to update profile details",
        category: "Account",
        priority: "Medium",
        status: "In Progress"
    },
    {
        id: "TKT005",
        customerName: "Rohan Mehta",
        issue: "Refund not received",
        category: "Billing",
        priority: "High",
        status: "Open"
    },
    {
        id: "TKT006",
        customerName: "Ananya Singh",
        issue: "Need help resetting password",
        category: "Account",
        priority: "Low",
        status: "Resolved"
    },
    {
        id: "TKT007",
        customerName: "Karan Shah",
        issue: "Website loading slowly",
        category: "Technical",
        priority: "Medium",
        status: "In Progress"
    },
    {
        id: "TKT008",
        customerName: "Pooja Desai",
        issue: "Incorrect amount displayed on invoice",
        category: "Billing",
        priority: "Medium",
        status: "Open"
    },
    {
        id: "TKT009",
        customerName: "Arjun Rao",
        issue: "Notification emails are not arriving",
        category: "Technical",
        priority: "Low",
        status: "Resolved"
    },
    {
        id: "TKT010",
        customerName: "Meera Kulkarni",
        issue: "Unable to change registered email",
        category: "Account",
        priority: "High",
        status: "In Progress"
    }
];
const container = document.getElementById("ticket-container");
if (container) {
    container.innerHTML = tickets.map(ticket => `
        <div>
            <h2>${ticket.id}</h2>
            <p>Customer: ${ticket.customerName}</p>
            <p>Issue: ${ticket.issue}</p>
            <p>Category: ${ticket.category}</p>
            <p>
                Priority:
                <span class="priority ${ticket.priority.toLowerCase()}">
                ${ticket.priority}
                </span>
            </p>
            <p>
            Status:
            <span class="status ${ticket.status.toLowerCase().replace(" ", "-")}">
                ${ticket.status}
            </span>
             </p>
            
        </div>
    `).join("");
}
