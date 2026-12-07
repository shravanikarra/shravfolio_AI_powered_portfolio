// All the words on the site live here. Edit this file to update it.

export const person = {
  name: 'Shravani Karra',
  email: 'shravanikarra1@gmail.com',
  linkedin: 'https://linkedin.com/in/shravani-karra',
  github: 'https://github.com/shravanikarra',
  medium: 'https://medium.com/@kindlingthoughts',
};

export interface Stop {
  place: string;
  when?: string;
  text: string;
  at: [number, number]; // longitude, latitude
  zoom: number;
}

const bangalore: [number, number] = [77.59, 12.97];

export const journey: Stop[] = [
  {
    place: 'Hyderabad',
    text: 'I was born here, and this is where the route begins.',
    at: [78.49, 17.39],
    zoom: 2.6,
  },
  {
    place: 'Manipal',
    when: '2014 to 2018',
    text: 'Four years of instrumentation and control engineering: sensors, signals, and machines that have to measure things right.',
    at: [74.79, 13.35],
    zoom: 3.4,
  },
  {
    place: 'Bangalore',
    when: '2018 to 2019',
    text: 'My first job, at KPMG, building data pipelines for consumer goods, pharma and financial clients.',
    at: bangalore,
    zoom: 3.4,
  },
  {
    place: 'Nanjing',
    when: 'While at KPMG',
    text: 'I was one of the youngest people at KPMG India to be sent here, to work with a global bank.',
    at: [118.8, 32.06],
    zoom: 1.5,
  },
  {
    place: 'Bangalore, again',
    when: '2020 to 2023',
    text: 'Goldman Sachs, building metrics for Global Markets. I saw how many smart investments were not open to everyone.',
    at: bangalore,
    zoom: 1.7,
  },
  {
    place: 'Durham, North Carolina',
    when: '2023 to 2024',
    text: 'A master’s at Duke, and a spell as teaching assistant for Fraud Analytics. Go Blue Devils.',
    at: [-78.9, 35.99],
    zoom: 1.15,
  },
  {
    place: 'Normal, Illinois',
    when: 'From 2024, for two years',
    text: 'Inside Rivian’s factory, linking its data from the ground up. When a station wasn’t sending data, I sometimes fixed the PLC that runs it myself. Then I moved into factory quality.',
    at: [-88.99, 40.51],
    zoom: 2.4,
  },
  {
    place: 'Palo Alto, California',
    when: 'Now',
    text: 'Senior Data Scientist in field quality and reliability. I used to study how vehicles get built. Now I study how they hold up on the road.',
    at: [-122.14, 37.44],
    zoom: 2,
  },
];

export interface Change {
  result: string;
  how: string;
  where: string;
}

export const changes: Change[] = [
  {
    result: 'Three teams work from one set of defect data',
    how: 'I designed the model that links each failure to its part, vehicle and supplier. Inspection, factory and field teams all use it.',
    where: 'Rivian',
  },
  {
    result: 'Problems took 30% less time to contain',
    how: 'I automated daily defect reporting for a vehicle launch and sent each alert to the right people.',
    where: 'Rivian',
  },
  {
    result: '50% more people used the dashboards',
    how: 'I redesigned them so anyone could go from the summary down to the detail behind it.',
    where: 'Goldman Sachs',
  },
  {
    result: 'HR data arrived with 70% less delay',
    how: 'I found and fixed the data quality problems that were holding it up.',
    where: 'KPMG',
  },
];

export interface Work {
  question: string;
  answer: string;
  year: string;
  url: string;
}

export const work: Work[] = [
  {
    question: 'Which leads will become paying customers?',
    answer: 'A logistic regression model on 9,240 leads, with cutoffs for a wide or a narrow outreach list.',
    year: '2023',
    url: 'https://github.com/shravanikarra/lead_scoring',
  },
  {
    question: 'Who is likely to default on a loan?',
    answer: 'Random forest, XGBoost and neural network classifiers compared on Lending Club data.',
    year: '2023',
    url: 'https://github.com/shravanikarra/lending_club',
  },
  {
    question: 'How could a portfolio grow over decades?',
    answer: 'Monte Carlo simulation with GARCH volatility and LSTM models, to capture the extreme days that simple methods miss.',
    year: '2025',
    url: 'https://github.com/shravanikarra/asset_return_simulation',
  },
  {
    question: 'How much will a retailer sell next?',
    answer: 'Holt-Winters and SARIMA forecasts for the retailer’s most consistent market segment.',
    year: '2023',
    url: 'https://github.com/shravanikarra/retail_giant_sales_forecasting',
  },
];

export const tools = [
  {
    name: 'Immigame',
    text: 'Turns an immigration goal into a step-by-step plan you can track. In progress.',
    url: 'https://immigame.com',
  },
  {
    name: 'Time to Mastery',
    text: 'Shows how long a skill takes to learn, based on the hours you can give it each day.',
    url: 'https://github.com/shravanikarra/10000ToMastry_app',
  },
  {
    name: 'IntentionFlow',
    text: 'A quiet place to write down one intention for the day and look back on past ones.',
    url: 'https://github.com/shravanikarra/IntentionFlow',
  },
];

export const writing = [
  {
    title: '7 skills you can develop to manage a data science project',
    where: 'Medium',
    url: 'https://medium.com/@kindlingthoughts/7-skills-you-can-develop-to-manage-a-data-science-project-54d8b0bca9df',
  },
  {
    title: 'Learn Python in 10 days with this study plan',
    where: 'Medium',
    url: 'https://medium.com/@kindlingthoughts/learn-python-in-10-days-with-this-study-plan-5c60e64d38a4',
  },
  {
    title: 'Exploring the role of a prompt engineer',
    where: 'Medium',
    url: 'https://medium.com/@kindlingthoughts/exploring-the-role-of-a-prompt-engineer-5b6a9d4e5b91',
  },
  {
    title: 'My student perspective on Duke’s business analytics program',
    where: 'Duke Fuqua',
    url: 'https://blogs.fuqua.duke.edu/mqm-ba/bloggers/shravani-karra',
  },
];
