import { toDateString } from './utils.js';

const daysFromToday = (days) => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return toDateString(date);
};

export const tasks = [
    { id: 1, title: 'Call back about pricing', dueDate: daysFromToday(-2), priority: 'high', assignedTo: 'Riya Sharma', relatedLead: 'Acme Pvt Ltd', done: false },
    { id: 2, title: 'Check payment status', dueDate: daysFromToday(-1), priority: 'low', assignedTo: 'Sara Khan', relatedLead: 'Acme Pvt Ltd', done: false },
    { id: 3, title: 'Send product demo link', dueDate: daysFromToday(0), priority: 'medium', assignedTo: 'Amit Patel', relatedLead: 'BlueSky Traders', done: false },
    { id: 4, title: 'Follow up on proposal', dueDate: daysFromToday(2), priority: 'high', assignedTo: 'Sara Khan', relatedLead: 'Nova Retail', done: false },
    { id: 5, title: 'Share onboarding documents', dueDate: daysFromToday(5), priority: 'low', assignedTo: 'Riya Sharma', relatedLead: 'Greenleaf Foods', done: false },
    { id: 6, title: 'Confirm meeting time', dueDate: daysFromToday(-5), priority: 'medium', assignedTo: 'Amit Patel', relatedLead: 'Orbit Logistics', done: true },
    { id: 7, title: 'Send revised quotation', dueDate: daysFromToday(1), priority: 'high', assignedTo: 'Amit Patel', relatedLead: 'Nova Retail', done: false },
    { id: 8, title: 'Schedule product training', dueDate: daysFromToday(7), priority: 'medium', assignedTo: 'Riya Sharma', relatedLead: 'BlueSky Traders', done: false },
    { id: 9, title: 'Collect signed contract', dueDate: daysFromToday(-3), priority: 'high', assignedTo: 'Sara Khan', relatedLead: 'Greenleaf Foods', done: true },
    { id: 10, title: 'Ask for a referral', dueDate: daysFromToday(10), priority: 'low', assignedTo: 'Amit Patel', relatedLead: 'Orbit Logistics', done: false }
];
