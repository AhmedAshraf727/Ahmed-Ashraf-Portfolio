import type { Project, SmallProject } from './types.ts';

const GH = 'https://github.com/AhmedAshraf727';

/** Case studies, strongest first. Add an object here and its page, card and search entries appear. */
export const projects: Project[] = [
  {
    slug: 'pacip',
    title: 'PACIP (Marzouq)',
    summary:
      'A bilingual platform that compares food-delivery prices across Jahez, HungerStation and Keeta in Saudi Arabia.',
    role: 'AI Software Engineer',
    context: 'Technology Innovations',
    period: 'August 2026 to present',
    stack: ['Flutter', 'Riverpod', 'Node.js', 'Express 5', 'Prisma', 'PostgreSQL', 'Appium', 'C#', 'GitHub Actions'],
    figure: 'pacip',
    problem:
      'The same meal can cost a different amount on Jahez, HungerStation and Keeta. Each app writes its menu in its own way, in Arabic and English, so comparing them by hand means opening three apps and matching dishes yourself. A comparison is only useful if every price in it is right.',
    solution:
      'PACIP captures menus automatically, checks every capture run on the server, matches the same meal across platforms and shows the comparison in a customer app that works in Arabic and English. An admin website controls scheduling, review and publishing.',
    contributions: [
      'Built the backend: menu import and validation, meal matching across platforms, scheduled capture jobs and Arabic-aware search.',
      'Built the customer app and the admin website in Flutter, with full right-to-left Arabic support.',
      'Designed the capture approach and built the in-house Android automation behind it.',
      'Track delivery fees across 10 Riyadh districts.',
      'Maintain the automated tests and CI across three repositories, and deliver in approved phases with written reports.',
    ],
    architecture: [
      { name: 'Capture', detail: 'Android automation reads menus from the delivery apps, using Node.js, Appium and a C# screen reader.' },
      { name: 'Supervise', detail: 'A supervisor restarts and recovers failed runs without anyone stepping in.' },
      { name: 'Validate', detail: 'The Express 5 backend checks every capture run before any of it can be released.' },
      { name: 'Match', detail: 'The same meal is linked across the three platforms and stored in PostgreSQL through Prisma.' },
      { name: 'Review and publish', detail: 'Admins schedule captures, review the results and publish them from the Flutter web portal.' },
      { name: 'Compare', detail: 'Customers search in Arabic or English and compare prices in the Flutter app.' },
    ],
    decisions: [
      {
        title: 'Three ways to capture a menu',
        text: 'I evaluated LLM agents and UiPath, and piloted UiPath on live data. I then built an in-house Android automation, with safety checks on every tap and a supervisor for recovery.',
      },
      {
        title: 'Only verified prices are published',
        text: 'The backend validates each capture run before release, so a bad run stops at the server and never reaches a customer.',
      },
      {
        title: 'A missed item is not a deleted item',
        text: 'If a run fails to see a dish, the dish stays. Menu data is never removed just because one capture missed it.',
      },
      {
        title: 'Arabic from the start',
        text: 'Search understands Arabic text, and both apps are localised with full right-to-left layouts.',
      },
    ],
    results: [
      'Arabic-aware search across more than 2,200 meals',
      'Delivery fees tracked across 10 Riyadh districts',
      'More than 2,400 automated unit and integration tests across three repositories',
    ],
    links: [],
  },
  {
    slug: 'document-intelligence',
    title: 'AI Document Intelligence Platform',
    summary:
      'An ASP.NET Core API that reads documents, finds the passages that matter and answers questions from them with an LLM.',
    role: 'Backend and AI developer',
    context: 'Personal project',
    stack: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'SQL Server', 'Semantic Kernel', 'RAG', 'OCR', 'Vector embeddings'],
    figure: 'rag',
    problem:
      'Answers are often buried in long or scanned documents. Keyword search misses passages that use different words, and a language model on its own has never seen the document, so it can only guess.',
    solution:
      'The platform extracts text with OCR, turns it into vector embeddings and retrieves the passages closest in meaning to a question. The language model then answers from those passages. The same pipeline also summarises documents and powers semantic search.',
    contributions: [
      'Developed the ASP.NET Core Web API for document management and authentication.',
      'Modelled and stored data with Entity Framework Core and SQL Server.',
      'Connected OpenAI, Llama and Gemini through Semantic Kernel.',
      'Built the retrieval pipeline for summaries, question answering and semantic search.',
    ],
    architecture: [
      { name: 'Upload', detail: 'An authenticated user sends a document to the ASP.NET Core Web API.' },
      { name: 'Read', detail: 'OCR extracts text, including from scanned pages.' },
      { name: 'Embed', detail: 'The text becomes vector embeddings and is indexed for search by meaning.' },
      { name: 'Retrieve', detail: 'A question is embedded the same way, and the closest passages come back.' },
      { name: 'Answer', detail: 'Semantic Kernel passes the passages to OpenAI, Llama or Gemini, which writes the answer.' },
    ],
    decisions: [
      {
        title: 'One interface, three model families',
        text: 'Semantic Kernel sits between the API and the models, so OpenAI, Llama and Gemini are reached through the same code.',
      },
      {
        title: 'Retrieve first, then generate',
        text: 'The model is given the relevant passages with each question, so its answer is grounded in the document.',
      },
      {
        title: 'Scans count as documents',
        text: 'OCR runs before indexing, so a scanned page can be searched in the same way as a digital one.',
      },
    ],
    links: [],
  },
  {
    slug: 'disease-prediction',
    title: 'Multiple Disease Prediction',
    summary:
      'A Flask web app with six trained models, each estimating the risk of a different disease from clinical values. Graduation project, graded Excellent.',
    role: 'Graduation project',
    context: 'Arab Open University',
    stack: ['Python', 'Flask', 'Scikit-learn', 'Pandas', 'NumPy', 'HTML and CSS'],
    figure: 'scores',
    problem:
      'Public health datasets differ in size, features and balance, so one model can’t serve them all. A notebook full of results also isn’t something a non-programmer can use.',
    solution:
      'Each disease has its own dataset, preprocessing and model, chosen and tested separately. A single Flask app puts all six behind plain forms: pick a disease, enter the values, read the result.',
    contributions: [
      'Cleaned, encoded and explored six clinical datasets.',
      'Trained and tested a separate model for each disease.',
      'Built the Flask app, with a form, a details page and a result page per disease.',
    ],
    architecture: [
      { name: 'Prepare', detail: 'Each dataset is cleaned and encoded in its own notebook.' },
      { name: 'Train', detail: 'A model is fitted per disease: linear SVM, logistic regression or a decision tree.' },
      { name: 'Test', detail: 'Accuracy is measured on data held back from training.' },
      { name: 'Save', detail: 'The trained model is saved to a file.' },
      { name: 'Serve', detail: 'Flask loads the six models and routes each form to the right one.' },
    ],
    decisions: [
      {
        title: 'Six small models instead of one',
        text: 'The inputs have nothing in common: 8 values for diabetes, 24 for kidney disease, 30 for breast cancer. Separate models keep each one simple to test and replace.',
      },
      {
        title: 'A tuned tree for kidney disease',
        text: 'A grid search over the decision tree raised its test accuracy from 93.3% to 94.2%.',
      },
    ],
    results: ['Six working predictors in one web app', 'Graded Excellent'],
    limits: [
      'Accuracy alone can mislead. In the liver data 71.5% of patients have the disease, so 71.6% accuracy is close to always answering yes.',
      'These are small public datasets. The app is a learning project and not a medical device.',
    ],
    media: [
      { src: 'disease-menu', alt: 'App page with six cards, one per disease, each with Predict Now and Details buttons', caption: 'Choosing one of the six predictors.' },
      { src: 'disease-form', alt: 'Kidney health form with fields for age, blood pressure, albumin and blood test values', caption: 'The kidney form, which collects 24 clinical values.' },
      { src: 'kidney-distributions', alt: 'Grid of histograms showing how fourteen kidney dataset features are distributed', caption: 'Feature distributions from the kidney notebook.' },
    ],
    links: [{ label: 'Code on GitHub', href: `${GH}/Multiple-Disease-Prediction-System` }],
  },
  {
    slug: 'machine-learning-lab',
    title: 'Five models at Prodigy InfoTech',
    summary:
      'Image classification, gesture recognition, clustering and regression, delivered in a one-month machine learning traineeship.',
    role: 'Machine Learning Trainee',
    context: 'Prodigy InfoTech',
    period: 'May to June 2025',
    stack: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy'],
    figure: 'matrix',
    problem:
      'Five separate tasks, each needing a different kind of model: predict a price, group customers, tell cats from dogs, read a hand gesture and recognise a dish.',
    solution:
      'Each task got its own notebook, from exploring the data to testing the result. For images, pretrained networks did the seeing, which kept training light.',
    contributions: [
      'House prices: linear regression on 1,460 sales.',
      'Customer segments: K-means on 200 mall customers, grouped by income and spending.',
      'Cats and dogs: VGG16 features with a linear SVM, on 25,000 photos.',
      'Hand gestures: a gesture recognition model.',
      'Food: transfer learning on ResNet50, with 17,748 training images.',
    ],
    architecture: [
      { name: 'Explore', detail: 'Plot the data, find missing values and look for what separates the classes.' },
      { name: 'Prepare', detail: 'Fill gaps, scale features, or resize and normalise images.' },
      { name: 'Extract', detail: 'For photos, a pretrained network turns each image into a list of features.' },
      { name: 'Fit', detail: 'Train the model that suits the task.' },
      { name: 'Test', detail: 'Score it on data it has not seen.' },
    ],
    decisions: [
      {
        title: 'Borrow the eyes, train the judge',
        text: 'For cats and dogs, VGG16 pretrained on ImageNet extracts the features and only a linear SVM is trained. It got 4,933 of 5,000 test photos right.',
      },
      {
        title: 'Choosing the number of segments',
        text: 'The elbow plot flattens around five clusters, so five segments were used.',
      },
    ],
    results: [
      '98.7% test accuracy telling cats from dogs',
      'R² of 0.82 on house prices',
      'Five customer segments from 200 shoppers',
    ],
    media: [
      { src: 'customer-segments', alt: 'Scatter plot of annual income against spending score, coloured by five K-means clusters', caption: 'Customer segments by income and spending score.' },
      { src: 'elbow', alt: 'Line chart of K-means inertia falling as the number of clusters rises from one to ten', caption: 'The elbow plot used to choose five clusters.' },
      { src: 'house-quality', alt: 'Bar chart of average sale price rising with overall house quality from 1 to 10', caption: 'Sale price climbs with overall quality.' },
    ],
    links: [
      { label: 'Cats and dogs', href: `${GH}/Classify-Images-of-Cats-and-Dogs-Model` },
      { label: 'Customer segments', href: `${GH}/Clustering-Algorithm-Model` },
      { label: 'House prices', href: `${GH}/Prices-of-Houses-Model` },
      { label: 'Hand gestures', href: `${GH}/Hand-Gesture-Recognition-Model` },
      { label: 'Food images', href: `${GH}/Food-Image-Recognition-Model` },
    ],
  },
  {
    slug: 'arabic-reports',
    title: 'Arabic Report System',
    summary:
      'An offline desktop app for recording water infrastructure projects across Egyptian governorates and exporting them as Arabic PDFs.',
    role: 'Desktop app developer',
    context: 'Client project for Al Wataniya for Roads and Water',
    stack: ['Python', 'CustomTkinter', 'SQLite', 'ReportLab', 'PyInstaller'],
    figure: 'report',
    problem:
      'Project records with photos, PDFs and Office files had to be kept together, found quickly and turned into printable Arabic reports. PDF libraries place Arabic letters unjoined and in the wrong order unless the text is prepared first.',
    solution:
      'A desktop app that stores everything in a local SQLite database, needs no internet connection, and exports one record or many as formatted Arabic PDFs.',
    contributions: [
      'Designed the Arabic interface for entering, searching and editing records.',
      'Built the PDF engine, including combined exports of many records.',
      'Added attachments for images, PDFs and Office documents.',
      'Packaged the app as a Windows installer.',
    ],
    architecture: [
      { name: 'Enter', detail: 'A form collects the record and its attachments.' },
      { name: 'Store', detail: 'The record goes into SQLite, and its files are copied beside it.' },
      { name: 'Search', detail: 'Saved records can be found, opened and edited.' },
      { name: 'Shape', detail: 'Arabic letters are joined and put in right-to-left order.' },
      { name: 'Export', detail: 'ReportLab lays out the PDF in the background, so the window stays responsive.' },
    ],
    decisions: [
      {
        title: 'Arabic that reads correctly',
        text: 'Text is reshaped so letters join, then reordered for right-to-left reading, before ReportLab draws it.',
      },
      {
        title: 'Tables that fit the page',
        text: 'Combined reports measure their columns and split wide tables into groups, so data-heavy exports stay readable.',
      },
      {
        title: 'Offline on purpose',
        text: 'Everything lives on one computer: a single database file and a folder of attachments.',
      },
    ],
    links: [],
  },
];

export const smallProjects: SmallProject[] = [
  {
    id: 'world-cup-api',
    title: 'World Cup management API',
    summary: 'A secure Web API for teams, matches and tournament data.',
    details: [
      'REST endpoints built with ASP.NET Core and Entity Framework Core.',
      'JWT sign-in with role-based permissions.',
      'A Redis cache to take load off the database.',
      'Business logic covered by xUnit tests.',
    ],
    stack: ['ASP.NET Core', 'Entity Framework Core', 'SQL Server', 'JWT', 'Redis', 'xUnit'],
    links: [],
  },
  {
    id: 'symptom-chatbot',
    title: 'Symptom chatbot',
    summary: 'A chat assistant that takes symptoms in plain language and suggests possible conditions.',
    details: ['Conversation handled by GPT-based models.', 'Served by a small Flask backend.'],
    stack: ['Python', 'Flask', 'GPT', 'NLP'],
    links: [],
  },
  {
    id: 'user-api',
    title: 'User management API',
    summary: 'A small ASP.NET Core API for creating, reading, updating and deleting users.',
    details: ['REST controller with proper status codes.', 'Custom middleware that logs each request.'],
    stack: ['C#', 'ASP.NET Core'],
    links: [{ label: 'Code on GitHub', href: `${GH}/UserManagementAPI` }],
  },
];
