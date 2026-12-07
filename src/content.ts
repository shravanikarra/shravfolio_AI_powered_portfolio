// All the words on the site live here. Edit this file to update it.

export const person = {
  name: 'Shravani Karra',
  email: 'shravanikarra1@gmail.com',
  linkedin: 'https://linkedin.com/in/shravani-karra',
  github: 'https://github.com/shravanikarra',
  medium: 'https://medium.com/@kindlingthoughts',
};

export interface Chapter {
  years: string;
  place: string;
  text: string;
}

export const story: Chapter[] = [
  {
    years: '2014 to 2018',
    place: 'Manipal, India',
    text: 'I studied instrumentation and control engineering, which is mostly about measuring things properly. I still measure things for a living, only now they are in data.',
  },
  {
    years: '2018 to 2019',
    place: 'KPMG, Bangalore',
    text: 'In my first job I built data pipelines for consumer goods, pharma and financial services clients.',
  },
  {
    years: '2020 to 2023',
    place: 'Goldman Sachs, Bangalore',
    text: 'I built metrics and data models for Global Markets, and trained a team of 11 on our data modeling tools. I also saw how many smart investment opportunities were not open to everyone.',
  },
  {
    years: '2023 to 2024',
    place: 'Duke University, Durham',
    text: 'I moved to the US for a Master of Quantitative Management at the Fuqua School of Business, and worked as a teaching assistant for Fraud Analytics.',
  },
  {
    years: '2024 to now',
    place: 'Rivian, Palo Alto',
    text: 'I joined Rivian after Duke, and today I am a Senior Data Scientist. I estimate when parts will fail and what that will cost. My first US paycheck also got me investing, so markets keep turning up in my side projects.',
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
