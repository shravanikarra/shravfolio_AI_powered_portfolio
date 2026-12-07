// All the words on the site live here. Edit this file to update it.

export const person = {
  name: 'Shravani Karra',
  email: 'shravanikarra1@gmail.com',
  linkedin: 'https://linkedin.com/in/shravani-karra',
  github: 'https://github.com/shravanikarra',
  medium: 'https://medium.com/@kindlingthoughts',
};

// Call times offered on the site, as [hour, minute] in Palo Alto. Weekdays only.
export const callTimes: [number, number][] = [[12, 0], [12, 30], [17, 0], [17, 30], [18, 0]];

export interface Place {
  id: string;
  name: string;
  at: [number, number]; // longitude, latitude
  side: 'left' | 'right' | 'lower-right' | 'above' | 'below'; // where its label sits on the map
  parts: { when: string; text: string }[];
}

export const places: Place[] = [
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    at: [78.49, 17.39],
    side: 'right',
    parts: [{ when: 'Where it starts', text: 'I was born here.' }],
  },
  {
    id: 'manipal',
    name: 'Manipal',
    at: [74.79, 13.35],
    side: 'left',
    parts: [{ when: '2014 to 2018', text: 'Engineering, in instrumentation and control.' }],
  },
  {
    id: 'bangalore',
    name: 'Bangalore',
    at: [77.59, 12.97],
    side: 'lower-right',
    parts: [
      { when: 'KPMG, 2018 to 2019', text: 'My first job, working with various banks and other clients.' },
      { when: 'Goldman Sachs, 2020 to 2023', text: 'My next stop was one of those banks, on the Global Markets data engineering team.' },
    ],
  },
  {
    id: 'nanjing',
    name: 'Nanjing',
    at: [118.8, 32.06],
    side: 'above',
    parts: [{ when: 'While at KPMG', text: 'A trip to China for an HSBC project.' }],
  },
  {
    id: 'durham',
    name: 'Durham',
    at: [-78.9, 35.99],
    side: 'right',
    parts: [
      {
        when: 'Duke, 2023 to 2024',
        text: 'A master’s in quantitative management, studying financial products. I loved being a TA for Fraud Analytics, and I loved the basketball games. Go Blue Devils.',
      },
    ],
  },
  {
    id: 'normal',
    name: 'Normal, Illinois',
    at: [-88.99, 40.51],
    side: 'above',
    parts: [{ when: 'Rivian, from 2024', text: 'Two years at the factory, working with cross-functional teams on its data, and then on factory quality.' }],
  },
  {
    id: 'palo-alto',
    name: 'Palo Alto',
    at: [-122.14, 37.44],
    side: 'below',
    parts: [{ when: 'Rivian, now', text: 'Senior Data Scientist in field quality and reliability.' }],
  },
];

// The order I travelled in. Bangalore comes up twice.
export const route = ['hyderabad', 'manipal', 'bangalore', 'nanjing', 'bangalore', 'durham', 'normal', 'palo-alto'];

export interface Job {
  what: string;
  how: string;
  where: string;
}

export const jobs: Job[] = [
  {
    what: 'Data models for Global Markets',
    how: 'End to end, from raw data to fact, dimension and aggregate tables, for Prime Brokerage, Synthetics and Equities.',
    where: 'Goldman Sachs',
  },
  {
    what: 'Estimating warranty costs',
    how: 'Weibull and power-law models of when parts fail, which Finance uses for its projections.',
    where: 'Rivian',
  },
  {
    what: 'Linking defect data',
    how: 'Connecting each failure to its part, vehicle and supplier, so inspection, factory and field teams can look at the same thing.',
    where: 'Rivian',
  },
  {
    what: 'Factory data and the metrics on top',
    how: 'Getting station data recorded, then building raw, silver and gold models in Databricks. Working with the shops on downtime, defects per unit and first pass yield, and adjusting the OPR formula to reflect downtime.',
    where: 'Rivian',
  },
  {
    what: 'Pipelines for banks and other clients',
    how: 'Consumer goods and pharma too, and a lot of tracking down data quality problems.',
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
    question: 'Which leads will become paying customers?',
    answer: 'A logistic regression model on 9,240 leads, with cutoffs for a wide or a narrow outreach list.',
    year: '2023',
    url: 'https://github.com/shravanikarra/lead_scoring',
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
