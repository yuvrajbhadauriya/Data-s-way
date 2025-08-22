import React, { useState, useEffect, useRef } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

// --- High-Quality Image URLs (Replaced Placeholders) ---
const images = {
    hero: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%D',
    about: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2084&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    testimonials: {
        client1: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        client2: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        client3: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    team: {
        member1: 'https://placehold.co/200x200/5DADE2/FFFFFF?text=Jane+Doe',
        member2: 'https://placehold.co/200x200/F1C40F/1C2833?text=John+Smith',
        member3: 'https://placehold.co/200x200/7DCEA0/1A5276?text=Alice+Brown',
        member4: 'https://placehold.co/200x200/E74C3C/2C3E50?text=Bob+Johnson',
    }
};

// --- Data for all services (Full List from user) ---
const servicesData = [
  { id: 'data-cleaning-etl', title: 'Data Cleaning & Preparation (ETL Services)', icon: 'fas fa-broom', description: 'We meticulously clean messy datasets, handle missing values, standardize formats, and automate robust ETL (Extract, Transform, Load) pipelines.', tools: ['Python (Pandas, PySpark)', 'SQL', 'R', 'Airflow', 'Power Query'], advantage: 'Saves 70–80% of your team\'s time, ensures accurate reporting.', details: 'Most businesses grapple with unstructured and inconsistent data. Our comprehensive data cleaning and preparation services transform raw, chaotic data into structured, high-quality assets ready for analysis. We implement automated ETL processes to efficiently extract data from various sources, transform it into a consistent format, and load it into your desired destination, ensuring data integrity and availability.', image: 'https://placehold.co/400x250/1C2833/AED6F1?text=Data+Cleaning%0ADashboard' },
  { id: 'bi-dashboards', title: 'Business Intelligence Dashboards', icon: 'fas fa-chart-bar', description: 'We build interactive and intuitive dashboards using Power BI, Tableau, or Looker.', tools: ['Power BI', 'Tableau', 'Looker'], advantage: 'Real-time tracking of KPIs → revenue growth, cost savings, improved decision-making.', details: 'Executives and decision-makers don\'t want raw data; they need visual, actionable stories. Our Business Intelligence Dashboard service focuses on translating complex data into clear, interactive visualizations that allow for real-time tracking of key performance indicators (KPIs). We tailor dashboards to specific business needs, ensuring they drive revenue growth, cost savings, and enhance overall strategic decision-making.', image: 'https://placehold.co/400x250/1A5276/7DCEA0?text=BI+Dashboards%0AViz' },
  { id: 'advanced-analytics', title: 'Advanced Data Analytics & Reporting', icon: 'fas fa-chart-line', description: 'Generate deep insights, trends, and forecasts using Python, R, SQL.', tools: ['Python', 'R', 'SQL'], advantage: 'Insights → more sales, better marketing spend, higher ROI.', details: 'Every business seeks to understand the "why" behind their performance and predict future outcomes...', image: 'https://placehold.co/400x250/2C3E50/E74C3C?text=Advanced%0AAnalytics+Report' },
  { id: 'predictive-ml', title: 'Predictive Analytics & Machine Learning', icon: 'fas fa-robot', description: 'Use ML models for prediction (sales, demand, pricing, churn, fraud detection).', tools: ['Python (scikit-learn, TensorFlow, PyTorch)', 'R'], advantage: 'Ability to predict and act early → higher profits, lower risk.', details: 'Future-proof your business with our Predictive Analytics and Machine Learning services...', image: 'https://placehold.co/400x250/34495E/8E44AD?text=ML+Predictions%0ADashboard' },
  { id: 'data-engineering', title: 'Data Engineering Services', icon: 'fas fa-cogs', description: 'Design pipelines, databases, cloud solutions (AWS, Azure, GCP, Snowflake).', tools: ['AWS', 'Azure', 'GCP', 'Snowflake', 'PySpark', 'Hadoop'], advantage: 'Scalable data system → no downtime, real-time analytics, reduced costs.', details: 'Robust and scalable data infrastructure is the backbone of any data-driven organization...', image: 'https://placehold.co/400x250/212F3C/F1C40F?text=Data+Pipeline%0AArchitecture' },
  { id: 'custom-solutions-integration', title: 'Custom Data Solutions & Website/Portal Integration', icon: 'fas fa-puzzle-piece', description: 'Integrate analytics dashboards into custom websites or client portals.', tools: ['Web Technologies', 'API Integration'], advantage: 'One-stop system → professional look + easy usability.', details: 'We go beyond standard reporting by integrating advanced analytics and interactive dashboards directly into your existing websites...', image: 'https://placehold.co/400x250/2E4053/5DADE2?text=Custom+Viz%0APortal' },
  { id: 'marketing-ecommerce-analytics', title: 'Marketing & E-commerce Analytics', icon: 'fas fa-shopping-cart', description: 'Analyze customer journeys, sales funnels, product performance, Google Analytics data, Shopify/Amazon sales.', tools: ['Google Analytics', 'Shopify Analytics', 'Amazon Sales Data', 'Conversion Optimization Tools'], advantage: 'Higher conversion rates, optimized ads, increased revenue.', details: 'For e-commerce and marketing-driven businesses, understanding customer behavior is paramount...', image: 'https://placehold.co/400x250/1F618D/85C1E9?text=E-commerce%0ADashboard' },
  { id: 'financial-risk-analytics', title: 'Financial & Risk Analytics', icon: 'fas fa-dollar-sign', description: 'Build cash flow models, risk assessments, fraud detection dashboards.', tools: ['Financial Modeling Tools', 'Risk Assessment Frameworks', 'SQL', 'Python'], advantage: 'Reduce fraud losses, optimize investments, regulatory compliance.', details: 'In the sensitive domains of finance and banking, robust analytics are critical...', image: 'https://placehold.co/400x250/1B4F72/D4E6F1?text=Financial%0ARisk+Viz' },
  { id: 'healthcare-research-analytics', title: 'Healthcare & Research Analytics', icon: 'fas fa-heartbeat', description: 'Statistical analysis, clinical trial data, patient trend prediction.', tools: ['SAS', 'R', 'Python', 'Statistical Software'], advantage: 'Better patient outcomes, compliance with regulations.', details: 'For healthcare providers and research institutions, data accuracy and insightful analysis are vital...', image: 'https://placehold.co/400x250/154360/A9CCE3?text=Healthcare%0AInsights' },
  { id: 'data-driven-strategy-consulting', title: 'Data-Driven Strategy Consulting', icon: 'fas fa-lightbulb', description: 'Instead of just analysis, guide clients on what to do with the data.', tools: ['Strategic Frameworks', 'Business Analysis Techniques'], advantage: 'Clear strategy → business growth, reduced costs, competitive edge.', details: 'Many companies generate data insights but struggle to translate them into actionable business strategies...', image: 'https://placehold.co/400x250/0E3352/7FB3D5?text=Strategic%0AGuidance+Viz' },
  { id: 'cloud-data-migration', title: 'Cloud Data Migration', icon: 'fas fa-cloud-upload-alt', description: 'Seamlessly migrate existing data infrastructure to leading cloud platforms.', tools: ['AWS Data Migration Service', 'Azure Migrate', 'GCP Data Migration', 'Database Migration Tools'], advantage: 'Reduced infrastructure costs, improved scalability, enhanced data security.', details: 'Modernizing your data infrastructure means moving to the cloud...', image: 'https://placehold.co/400x250/0B2A42/4A87BA?text=Cloud+Migration%0AOverview' },
  { id: 'real-time-analytics', title: 'Real-time Analytics', icon: 'fas fa-tachometer-alt', description: 'Implement solutions for processing and analyzing data streams in real-time.', tools: ['Apache Kafka', 'Apache Flink', 'Spark Streaming', 'Kinesis'], advantage: 'Instant decision-making, proactive problem-solving, enhanced customer experience.', details: 'In today\'s fast-paced business environment, immediate insights are crucial...', image: 'https://placehold.co/400x250/081C2D/AAB7B8?text=Real-time%0ADashboard' },
  { id: 'data-governance-compliance', title: 'Data Governance & Compliance', icon: 'fas fa-shield-alt', description: 'Establish policies, procedures, and tools for data quality, privacy, and security (GDPR, HIPAA).', tools: ['Data Catalog Tools', 'MDM Platforms', 'Data Loss Prevention (DLP)'], advantage: 'Reduced legal risks, improved data trustworthiness, better data-driven culture.', details: 'Effective data governance is essential for managing data assets...', image: 'https://placehold.co/400x250/05111B/9B59B6?text=Governance%0ACompliance+Viz' },
  { id: 'big-data-consulting', title: 'Big Data Consulting', icon: 'fas fa-cubes', description: 'Advise on big data strategy, technology selection, and architecture design.', tools: ['Hadoop', 'Spark', 'NoSQL (MongoDB, Cassandra)', 'Cloud Big Data Services'], advantage: 'Clear roadmap for big data adoption, optimized investments, scalable solutions.', details: 'Navigating the vast landscape of big data can be challenging...', image: 'https://placehold.co/400x250/02070A/66CDAA?text=Big+Data%0AStrategy+Map' },
  { id: 'customer-360-cdp', title: 'Customer 360 & CDP Implementation', icon: 'fas fa-users-cog', description: 'Consolidate customer data from all touchpoints into a single, unified view (Customer Data Platform).', tools: ['Segment', 'Tealium', 'Custom CDP Solutions', 'CRM Integrations'], advantage: 'Enhanced customer experience, personalized marketing campaigns, increased customer retention.', details: 'Achieve a holistic understanding of your customers with our Customer 360 and Customer Data Platform (CDP) implementation services...', image: 'https://placehold.co/400x250/0A1B2D/F7DC6F?text=Customer+360%0ADashboard' },
  { id: 'data-strategy-roadmap', title: 'Data Strategy & Roadmap Development', icon: 'fas fa-compass', description: 'Define a clear vision, goals, and step-by-step plan for leveraging data across the organization.', tools: ['Strategic Planning Frameworks', 'SWOT Analysis', 'ROI Modeling'], advantage: 'Clear direction for data investments, measurable business impact, competitive advantage.', details: 'Many organizations struggle to align their data initiatives with overarching business goals...', image: 'https://placehold.co/400x250/07121A/9FE2BF?text=Data+Strategy%0ARoadmap+Viz' },
  { id: 'cloud-dwh-optimization', title: 'Cloud Data Warehousing Optimization', icon: 'fas fa-cloud', description: 'Optimize performance and cost of cloud data warehouses (Snowflake, BigQuery, Redshift).', tools: ['Performance Monitoring Tools', 'Cost Optimization Tools', 'SQL Optimization'], advantage: 'Faster insights, lower cloud bills, improved system reliability.', details: 'Cloud data warehouses offer immense power, but inefficient usage can lead to soaring costs...', image: 'https://placehold.co/400x250/04090F/AF7AC5?text=DWH+Optimized%0ADashboard' },
  { id: 'nlp-solutions', title: 'Natural Language Processing (NLP) Solutions', icon: 'fas fa-comments', description: 'Develop solutions for text analysis, sentiment analysis, chatbot integration, and information extraction.', tools: ['Python (NLTK, spaCy, Hugging Face)', 'Google Cloud NLP', 'Azure Cognitive Services'], advantage: 'Deeper understanding of customer sentiment, automated text processing, improved customer service.', details: 'Unlock the power of unstructured text data with our Natural Language Processing (NLP) solutions...', image: 'https://placehold.co/400x250/010408/5499C7?text=NLP+Sentiment%0ADashboard' },
  { id: 'data-product-development', title: 'Data Product Development', icon: 'fas fa-box-open', description: 'Build and deploy data-driven products and applications (e.g., recommendation engines, anomaly detection tools).', tools: ['Python', 'Flask/Django', 'React/Vue', 'Docker', 'Kubernetes', 'MLOps Tools'], advantage: 'New revenue opportunities, competitive differentiation, enhanced user experience.', details: 'Transform your data into monetizable assets or enhanced user experiences...', image: 'https://placehold.co/400x250/0C2D48/D68910?text=Data+Product%0AUX+Viz' },
  { id: 'geospatial-analytics', title: 'Geospatial Data Analysis', icon: 'fas fa-globe-americas', description: 'Analyze and visualize data with geographical context for location intelligence.', tools: ['Python (GeoPandas)', 'R (sf)', 'QGIS', 'ArcGIS', 'Mapbox'], advantage: 'Optimized operations, better strategic planning, localized marketing.', details: 'Location intelligence can be a significant competitive advantage...', image: 'https://placehold.co/400x250/082136/F0B27A?text=Geospatial%0ALocation+Viz' },
  { id: 'time-series-forecasting', title: 'Time Series Forecasting', icon: 'fas fa-clock', description: 'Predict future values based on historical time-stamped data for demand, finance, and resource planning.', tools: ['Python (Prophet, ARIMA)', 'R (forecast package)', 'Statistical Modeling'], advantage: 'Improved planning accuracy, optimized inventory, better financial decisions.', details: 'Anticipating future trends is critical for business success...', image: 'https://placehold.co/400x200/041626/82E0AA?text=Time+Series%0AForecast+Graph' },
  { id: 'ab-testing-analytics', title: 'A/B Testing & Experimentation Analytics', icon: 'fas fa-flask', description: 'Design, analyze, and interpret A/B tests to optimize product features and marketing campaigns.', tools: ['Statistical Analysis', 'A/B Testing Platforms (Optimizely, Google Optimize)', 'Python/R'], advantage: 'Optimized user experience, increased conversion rates, validated product changes.', details: 'Make data-backed decisions with our A/B Testing and Experimentation Analytics services...', image: 'https://placehold.co/400x200/020D18/BB8FCE?text=AB+Testing%0AExperiment+Viz' },
];

// --- Data for all projects (Full List) ---
const projectsData = [
  { id: 'customer-churn-prediction', title: 'Customer Churn Prediction', description: 'Developed a machine learning model to predict customer churn, leading to a 15% reduction in customer attrition.', technologies: ['Python', 'Scikit-learn', 'SQL', 'Tableau'], image: 'https://placehold.co/400x250/1A1A2E/E0BBE4?text=Churn+Prediction', details: 'This project involved building a robust machine learning model using Python and scikit-learn to identify customers at high risk of churning...' },
  { id: 'sales-data-pipeline-optimization', title: 'Sales Data Pipeline Optimization', description: 'Engineered a scalable data pipeline using PySpark to process and transform large sales datasets, improving reporting efficiency by 30%.', technologies: ['PySpark', 'Apache Spark', 'Hadoop', 'SQL'], image: 'https://placehold.co/400x250/0F0F0F/00FFFF?text=Sales+Dashboard', details: 'We designed and implemented a highly scalable ETL data pipeline for processing vast sales datasets...' },
  { id: 'ecommerce-analytics-dashboard', title: 'E-commerce Analytics Dashboard', description: 'Designed and built an interactive Tableau dashboard providing key insights into sales performance, customer behavior, and product trends.', technologies: ['Tableau', 'SQL', 'Excel', 'Google Sheets'], image: 'https://placehold.co/400x250/282C34/61DAFB?text=Data+Engineering', details: 'This project focused on creating a comprehensive and interactive analytics dashboard for an e-commerce client...' },
  { id: 'hr-analytics-retention', title: 'HR Analytics for Employee Retention', description: 'Utilized SAS to analyze HR data, identifying key factors influencing employee turnover and recommending retention strategies.', technologies: ['SAS', 'SQL', 'Excel'], image: 'https://placehold.co/400x250/3A0CA3/F7B2BD?text=Fraud+Detection', details: 'We conducted an in-depth HR analytics project using SAS to pinpoint the root causes of employee turnover...' },
  { id: 'supply-chain-anomaly-detection', title: 'Supply Chain Anomaly Detection', description: 'Implemented a Python-based solution to detect anomalies in supply chain data, reducing operational disruptions.', technologies: ['Python', 'Pandas', 'NumPy', 'SQL'], image: 'https://placehold.co/400x250/003366/FFD700?text=Supply+Chain', details: 'This project involved developing a Python-based anomaly detection system for a client\'s supply chain...' },
  { id: 'financial-data-aggregation', title: 'Financial Data Aggregation System', description: 'Developed a robust system to aggregate financial data from disparate sources into a unified data warehouse for reporting.', technologies: ['PySpark', 'SQL', 'Cloud Platforms'], image: 'https://placehold.co/400x250/001F3F/7FDBFF?text=Financial+Data', details: 'We engineered a highly reliable financial data aggregation system, pulling data from multiple disparate sources...' },
  { id: 'ai-driven-supply-chain-optimization', title: 'AI-Driven Supply Chain Optimization', description: 'Developed predictive models for inventory management, demand forecasting, and logistics optimization using advanced AI techniques.', technologies: ['Python (TensorFlow, PyTorch)', 'SQL', 'Cloud ML (GCP AI Platform)'], image: 'https://placehold.co/400x250/000033/9ACD32?text=AI+Supply+Chain', details: 'This project focused on transforming a traditional supply chain into an intelligent, predictive system...' },
  { id: 'saas-churn-prevention-platform', title: 'SaaS Churn Prevention Platform', description: 'Implemented an ML-powered platform to identify and target at-risk SaaS customers, enhancing retention efforts.', technologies: ['Python (Scikit-learn, Pandas)', 'Kafka', 'PostgreSQL', 'Tableau'], image: 'https://placehold.co/400x250/0D0D26/E6E6FA?text=SaaS+Churn', details: 'For a SaaS company, we developed a comprehensive churn prevention platform...' },
  { id: 'real-time-fraud-detection-banking', title: 'Real-time Fraud Detection for Banking', description: 'Engineered a real-time anomaly detection system to identify and flag fraudulent transactions for a major bank.', technologies: ['Spark Streaming', 'Kafka', 'Python (PySpark)', 'NoSQL (Cassandra)'], image: 'https://placehold.co/400x250/0A0A1A/FF69B4?text=Fraud+Detection', details: 'This critical project involved creating a low-latency fraud detection system for a large banking institution...' },
  { id: 'patient-readmission-prediction-healthcare', title: 'Patient Readmission Prediction (Healthcare)', description: 'Developed a predictive model to identify patients at high risk of hospital readmission, optimizing resource allocation.', technologies: ['R', 'SAS', 'SQL', 'Clinical Data Systems'], image: 'https://placehold.co/400x250/07071A/B0E0E6?text=Patient+Readmission', details: 'In the healthcare sector, we built a predictive model to forecast patient readmission rates...' },
  { id: 'retail-sales-and-demand-forecasting', title: 'Retail Sales & Demand Forecasting', description: 'Implemented advanced time series models (ARIMA, Prophet) to accurately forecast retail product sales and demand.', technologies: ['Python (Prophet, ARIMA)', 'SQL', 'Power BI'], image: 'https://placehold.co/400x250/050510/FFFACD?text=Retail+Sales', details: 'For a retail chain, we developed a precise sales and demand forecasting solution...' },
  { id: 'customer-segmentation-personalization', title: 'Customer Segmentation & Personalization', description: 'Applied clustering algorithms to segment customer base for highly targeted marketing and personalized experiences.', technologies: ['Python (Scikit-learn)', 'SQL', 'Marketing Automation Platforms'], image: 'https://placehold.co/400x250/0C0C1C/FFEBCD?text=Customer+Segmentation', details: 'We helped a client deepen their understanding of their customer base through advanced segmentation...' },
  { id: 'social-media-sentiment-analysis', title: 'Social Media Sentiment Analysis', description: 'Built an NLP-driven system to analyze social media conversations and gauge public sentiment towards a brand.', technologies: ['Python (NLTK, spaCy)', 'APIs (Twitter, Facebook)', 'MongoDB', 'Streamlit'], image: 'https://placehold.co/400x250/111122/ADD8E6?text=Sentiment+Analysis', details: 'This project involved developing a social media sentiment analysis tool for a brand...' },
  { id: 'website-traffic-anomaly-detection', title: 'Website Traffic Anomaly Detection', description: 'Created an automated system to detect unusual spikes or drops in website traffic, alerting marketing teams to potential issues.', technologies: ['Python (Pandas, statsmodels)', 'Google Analytics API', 'Flask', 'Grafana'], image: 'https://placehold.co/400x250/15152A/F0E68C?text=Traffic+Anomaly', details: 'For a large online platform, we developed an automated anomaly detection system for website traffic...' },
  { id: 'manufacturing-defect-prediction', title: 'Manufacturing Defect Prediction', description: 'Utilized machine learning on sensor data to predict potential defects in a manufacturing process, reducing waste.', technologies: ['Python (TensorFlow)', 'IoT Data', 'Time Series Databases', 'Predictive Maintenance Platforms'], image: 'https://placehold.co/400x250/181830/FF6347?text=Defect+Prediction', details: 'We deployed a predictive maintenance solution for a manufacturing client...' },
  { id: 'hr-attrition-factor-analysis', title: 'HR Attrition Factor Analysis', description: 'Conducted a deep-dive analysis of HR data to uncover key drivers of employee attrition and inform retention strategies.', technologies: ['Python (Pandas, StatsModels)', 'R', 'Power BI'], image: 'https://placehold.co/400x250/1F1F3D/7FFFD4?text=HR+Attrition', details: 'Expanding on general HR analytics, this project focused specifically on identifying the precise factors contributing to employee attrition...' },
  { id: 'energy-consumption-optimization', title: 'Energy Consumption Optimization', description: 'Developed predictive models to optimize energy usage in commercial facilities, leading to significant cost savings.', technologies: ['Python (Prophet, scikit-learn)', 'IoT Sensor Data', 'Azure IoT Edge', 'Time Series Databases'], image: 'https://placehold.co/400x250/232347/BA55D3?text=Energy+Optimization', details: 'For commercial building management, we built an energy consumption optimization system...' },
  { id: 'real-estate-market-trend-forecasting', title: 'Real Estate Market Trend Forecasting', description: 'Created a comprehensive model to forecast real estate market trends, including property values and rental yields.', technologies: ['Python (Pandas, Prophet)', 'Geospatial Data', 'Web Scraping', 'Tableau'], image: 'https://placehold.co/400x250/262650/FF8C00?text=Real+Estate+Trends', details: 'We developed a sophisticated forecasting tool for a real estate investment firm...' },
  { id: 'e-commerce-recommendation-engine', title: 'E-commerce Product Recommendation Engine', description: 'Designed and deployed a personalized product recommendation engine for an e-commerce platform, boosting sales.', technologies: ['Python (Surprise, TensorFlow)', 'Collaborative Filtering', 'Content-Based Filtering', 'MongoDB'], image: 'https://placehold.co/400x250/2A2A5A/FFFF00?text=Recommendation+Engine', details: 'For an e-commerce client, we built and integrated a highly effective product recommendation engine...' },
  { id: 'customer-lifetime-value-prediction', title: 'Customer Lifetime Value (CLV) Prediction', description: 'Developed models to predict individual customer lifetime value, enabling optimized marketing spend and customer retention strategies.', technologies: ['Python (Lifetimes, scikit-learn)', 'SQL', 'CRM Data'], image: 'https://placehold.co/400x250/2E2E66/00FF00?text=CLV+Prediction', details: 'This project focused on empowering a marketing team with the ability to predict the future profitability of individual customers...' },
];

// --- Data for Skills (Restructured for Radar Chart) ---
const skillsDataForChart = [
    { subject: 'Python', A: 95, fullMark: 100 },
    { subject: 'SQL', A: 98, fullMark: 100 },
    { subject: 'Cloud (AWS/GCP)', A: 85, fullMark: 100 },
    { subject: 'BI Tools (Tableau/PBI)', A: 95, fullMark: 100 },
    { subject: 'Spark', A: 80, fullMark: 100 },
    { subject: 'ML/AI', A: 88, fullMark: 100 },
];

// --- Data for Skills (Original structure for cards) ---
const skillsData = [
  { name: 'Python', icon: 'fab fa-python', category: 'Programming Languages' },
  { name: 'SQL', icon: 'fas fa-database', category: 'Programming Languages' },
  { name: 'R', icon: 'fab fa-r-project', category: 'Programming Languages' },
  { name: 'Power BI', icon: 'fas fa-chart-pie', category: 'BI Tools' },
  { name: 'Tableau', icon: 'fas fa-chart-area', category: 'BI Tools' },
  { name: 'Looker', icon: 'fas fa-chart-bar', category: 'BI Tools' },
  { name: 'AWS', icon: 'fab fa-aws', category: 'Cloud Platforms' },
  { name: 'Azure', icon: 'fab fa-microsoft', category: 'Cloud Platforms' },
  { name: 'GCP', icon: 'fab fa-google', category: 'Cloud Platforms' },
  { name: 'Snowflake', icon: 'fas fa-snowflake', category: 'Data Warehouses' },
  { name: 'Spark', icon: 'fas fa-fire', category: 'Big Data Frameworks' },
  { name: 'Hadoop', icon: 'fas fa-hdd', category: 'Big Data Frameworks' },
  { name: 'Machine Learning', icon: 'fas fa-brain', category: 'Advanced Analytics' },
  { name: 'Deep Learning', icon: 'fas fa-robot', category: 'Advanced Analytics' },
  { name: 'ETL Pipelines', icon: 'fas fa-cogs', category: 'Data Engineering' },
  { name: 'Data Modeling', icon: 'fas fa-project-diagram', category: 'Data Engineering' },
  { name: 'Data Governance', icon: 'fas fa-shield-alt', category: 'Data Strategy' },
  { name: 'API Integration', icon: 'fas fa-plug', category: 'Development & Integration' },
  { name: 'Git', icon: 'fab fa-git-alt', category: 'Version Control' },
  { name: 'Docker', icon: 'fab fa-docker', category: 'DevOps' },
];

// --- Data for Testimonials ---
const testimonialsData = [
    {
        quote: "Data's Way transformed our approach to analytics. Their insights directly led to a 20% increase in our marketing ROI. Incredibly professional and impactful.",
        name: "John Carter",
        title: "CEO, Innovate Inc.",
        image: images.testimonials.client1,
    },
    {
        quote: "The data pipeline they built for us is robust, scalable, and has cut our reporting time in half. Their engineering expertise is second to none.",
        name: "Elena Rodriguez",
        title: "CTO, MarketStream",
        image: images.testimonials.client2,
    },
    {
        quote: "Working with the team was a pleasure. They didn't just deliver a dashboard; they delivered a new way of understanding our customers. Highly recommended.",
        name: "Sarah Chen",
        title: "Head of Product, TechFront",
        image: images.testimonials.client3,
    },
];

// --- Data for Blog Posts ---
const blogPostsData = [
    { id: 1, title: "The Rise of Generative AI in Business Intelligence", summary: "Explore how large language models are changing the way we interact with data and generate insights.", category: "AI & ML", date: "Aug 15, 2025", content: "Generative AI is no longer a futuristic concept; it's a present-day reality transforming industries, and Business Intelligence (BI) is no exception. Traditional BI tools, while powerful, often require users to have a significant level of technical expertise to build queries and dashboards. Generative AI, particularly Large Language Models (LLMs), is breaking down this barrier by introducing natural language interfaces...\n\nThis shift means that anyone, from a CEO to a marketing associate, can ask complex questions about their data in plain English and receive not just a chart, but a narrative explanation of the insights. This democratization of data is poised to unlock unprecedented levels of productivity and strategic agility." },
    { id: 2, title: "5 Common Pitfalls in Data Pipeline Design", summary: "Learn how to avoid common mistakes that can lead to inefficient and unreliable data pipelines.", category: "Data Engineering", date: "Jul 28, 2025", content: "A robust data pipeline is the circulatory system of any data-driven organization. However, designing one that is both efficient and scalable is fraught with challenges. One common pitfall is neglecting scalability from the outset. A pipeline that works for a gigabyte of data will crumble under a terabyte load. Another key mistake is inadequate monitoring and logging, which turns debugging into a nightmare...\n\nBy anticipating these challenges and designing with scalability, observability, and data quality in mind, organizations can build resilient pipelines that serve as a solid foundation for their analytics initiatives." },
    { id: 3, title: "Storytelling with Data: A Guide for Leaders", summary: "Go beyond simple charts and learn how to craft compelling narratives with your data to drive action.", category: "Data Visualization", date: "Jul 10, 2025", content: "Data doesn't speak for itself; it needs a storyteller. For leaders, the ability to weave a compelling narrative around data is a critical skill for driving change and alignment. A common mistake is presenting a dashboard full of charts without a clear point. Instead, a data story should have a clear beginning (the business problem), a middle (the analysis and findings), and an end (the recommended action)...\n\nUsing visual cues, focusing on the 'so what,' and tailoring the narrative to the audience are key techniques that separate a forgettable presentation from one that inspires action." },
    { id: 4, title: "Cloud vs. On-Premise Data Warehouses: A 2025 Perspective", summary: "An updated look at the pros and cons of cloud and on-premise solutions for your data warehousing needs.", category: "Cloud & Infrastructure", date: "Aug 05, 2025", content: "The debate between cloud and on-premise data warehouses continues, but the scales have tipped dramatically. While on-premise offers granular control over security and hardware, the benefits of the cloud—scalability, flexibility, and a pay-as-you-go model—are becoming undeniable for most businesses. Cloud providers like Snowflake, BigQuery, and Redshift have matured, offering robust security features that address many of the initial concerns...\n\nFor businesses in 2025, the choice is less about 'if' and more about 'how' to migrate to the cloud, focusing on a strategy that minimizes disruption and maximizes ROI." },
    { id: 5, title: "Introduction to Machine Learning Operations (MLOps)", summary: "Why MLOps is crucial for moving your machine learning models from experiment to production.", category: "AI & ML", date: "Jul 20, 2025", content: "Building a successful machine learning model is only half the battle; operationalizing it is the other, often more challenging, half. This is where MLOps comes in. MLOps is a set of practices that aims to deploy and maintain ML models in production reliably and efficiently. It combines DevOps principles with the unique complexities of the machine learning lifecycle, such as model versioning, data validation, and performance monitoring...\n\nWithout a solid MLOps strategy, even the most accurate models can fail in the real world, making it a critical discipline for any organization serious about AI." },
    { id: 6, title: "The Importance of Data Governance in the AI Era", summary: "As AI becomes more prevalent, the need for a strong data governance framework has never been more critical.", category: "Data Strategy", date: "Jul 15, 2025", content: "Artificial intelligence is powered by data, and the quality of its output is directly tied to the quality of its input. In the age of AI, data governance is no longer just a compliance checkbox; it's a strategic imperative. A robust governance framework ensures that the data used to train AI models is accurate, unbiased, and ethically sourced. It establishes clear ownership, defines data quality standards, and manages data lineage, which is crucial for debugging and explaining model behavior...\n\nOrganizations that neglect data governance risk building biased, unreliable AI systems that can lead to poor business decisions and reputational damage." },
    { id: 7, title: "Choosing the Right BI Tool: Power BI vs. Tableau", summary: "A head-to-head comparison of two of the leading business intelligence platforms on the market.", category: "Data Visualization", date: "Jun 30, 2025", content: "Power BI and Tableau are two titans in the world of business intelligence, but they cater to slightly different needs. Power BI, a Microsoft product, boasts deep integration with the Microsoft ecosystem (especially Excel and Azure) and is often praised for its user-friendly interface and cost-effectiveness. Tableau, on the other hand, is renowned for its powerful and flexible data visualization capabilities, allowing for the creation of highly customized and beautiful dashboards...\n\nThe choice often comes down to your organization's existing tech stack, budget, and the specific needs of your users—whether they prioritize ease of use or advanced visualization power." },
    { id: 8, title: "Real-Time Analytics with Kafka and Spark Streaming", summary: "A high-level overview of how these two technologies work together to enable instant data insights.", category: "Data Engineering", date: "Jun 22, 2025", content: "In a world that moves at the speed of now, batch processing is no longer enough for many use cases. Real-time analytics, which provides insights as data is generated, is essential for everything from fraud detection to live inventory management. A popular and powerful architecture for this involves combining Apache Kafka and Spark Streaming. Kafka acts as the central nervous system, a distributed streaming platform that can ingest massive volumes of data in real-time. Spark Streaming then consumes this data from Kafka, processes it in micro-batches, and performs complex analytics on the fly...\n\nThis combination provides a scalable and fault-tolerant solution for turning raw data streams into immediate, actionable intelligence." },
];

// --- Data for Interactive Dashboard ---
const playgroundData = {
    salesByRegion: [
        { name: 'North', '2023': 4000, '2024': 4400, '2025': 5200 },
        { name: 'South', '2023': 3000, '2024': 3200, '2025': 4100 },
        { name: 'East', '2023': 2000, '2024': 2500, '2025': 2800 },
        { name: 'West', '2023': 2780, '2024': 3100, '2025': 3900 },
    ],
    salesOverTime: [
        { name: 'Jan', '2023': 400, '2024': 500, '2025': 650 },
        { name: 'Mar', '2023': 600, '2024': 550, '2025': 800 },
        { name: 'May', '2023': 550, '2024': 700, '2025': 900 },
        { name: 'Jul', '2023': 780, '2024': 850, '2025': 1100 },
        { name: 'Sep', '2023': 650, '2024': 720, '2025': 1050 },
        { name: 'Nov', '2023': 850, '2024': 950, '2025': 1200 },
    ],
    salesByCategory: {
        '2023': [{ name: 'Electronics', value: 400 }, { name: 'Apparel', value: 300 }, { name: 'Home Goods', value: 300 }],
        '2024': [{ name: 'Electronics', value: 450 }, { name: 'Apparel', value: 320 }, { name: 'Home Goods', value: 350 }],
        '2025': [{ name: 'Electronics', value: 520 }, { name: 'Apparel', value: 410 }, { name: 'Home Goods', value: 380 }],
    }
};

// --- Custom Hook for On-Scroll Animation ---
const useIntersectionObserver = (options) => {
    const [element, setElement] = useState(null);
    const [isVisible, setIsVisible] = useState(false);

    const callback = (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
            setIsVisible(true);
        }
    };

    useEffect(() => {
        const observer = new IntersectionObserver(callback, options);
        if (element) {
            observer.observe(element);
        }
        return () => {
            if (element) {
                observer.unobserve(element);
            }
        };
    }, [element, options]);

    return [setElement, isVisible];
};

// --- Animated Wrapper Component ---
const AnimatedSection = ({ children, className = '' }) => {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
    return (
        <div
            ref={ref}
            className={`${className} transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
            {children}
        </div>
    );
};


// Main App Component
const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [viewingCaseStudy, setViewingCaseStudy] = useState(null);
  const [viewingBlogPost, setViewingBlogPost] = useState(null);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
      if (theme === 'dark') {
          document.documentElement.classList.add('dark');
      } else {
          document.documentElement.classList.remove('dark');
      }
  }, [theme]);

  const toggleTheme = () => {
      setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleNavClick = (id) => {
      setActiveSection(id);
      setIsMobileMenuOpen(false);
      setViewingCaseStudy(null);
      setViewingBlogPost(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const viewCaseStudy = (projectId) => {
      const project = projectsData.find(p => p.id === projectId);
      if (project && project.hasCaseStudy) {
          setViewingCaseStudy(project);
          setActiveSection('projects');
          window.scrollTo({ top: 0, behavior: 'smooth' });
      }
  };
  
  const viewBlogPost = (postId) => {
      const post = blogPostsData.find(p => p.id === postId);
      if (post) {
          setViewingBlogPost(post);
          setActiveSection('blog');
          window.scrollTo({ top: 0, behavior: 'smooth' });
      }
  };


  const renderContent = () => {
      if (viewingCaseStudy) {
          return <CaseStudyDetail project={viewingCaseStudy} backToProjects={() => setViewingCaseStudy(null)} />;
      }
      if (viewingBlogPost) {
          return <BlogPostDetail post={viewingBlogPost} backToBlog={() => setViewingBlogPost(null)} />;
      }
      switch (activeSection) {
          case 'home': return <HomeSection handleNavClick={handleNavClick} openServiceDetail={setSelectedService} viewCaseStudy={viewCaseStudy} openProjectDetail={setSelectedProject} />;
          case 'about': return <AboutSection />;
          case 'services': return <ServicesSection openServiceDetail={setSelectedService} />;
          case 'projects': return <ProjectsSection openProjectDetail={setSelectedProject} />;
          case 'demo': return <DemoPage />;
          case 'blog': return <BlogSection viewBlogPost={viewBlogPost} />;
          case 'contact': return <ContactSection />;
          default: return <HomeSection handleNavClick={handleNavClick} openServiceDetail={setSelectedService} viewCaseStudy={viewCaseStudy} openProjectDetail={setSelectedProject}/>;
      }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 font-inter text-slate-800 dark:text-slate-200 antialiased transition-colors duration-300">
      <script src="https://cdn.tailwindcss.com"></script>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />

      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg shadow-lg">
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              <span className="text-blue-600">Data's</span> Way
            </h1>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <NavItem id="home" label="Home" activeSection={activeSection} onClick={handleNavClick} />
            <NavItem id="about" label="About" activeSection={activeSection} onClick={handleNavClick} />
            <NavItem id="services" label="Services" activeSection={activeSection} onClick={handleNavClick} />
            <NavItem id="projects" label="Projects" activeSection={activeSection} onClick={handleNavClick} />
            <NavItem id="demo" label="Demo" activeSection={activeSection} onClick={handleNavClick} />
            <NavItem id="blog" label="Blog" activeSection={activeSection} onClick={handleNavClick} />
            <NavItem id="contact" label="Contact" activeSection={activeSection} onClick={handleNavClick} />
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          </div>
          <div className="md:hidden flex items-center">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="ml-4 text-slate-600 dark:text-slate-300 hover:text-blue-600 focus:outline-none">
              <i className="fas fa-bars text-2xl"></i>
            </button>
          </div>
        </nav>
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-slate-800 py-4 shadow-lg">
            <div className="flex flex-col items-center space-y-4">
              <NavItem id="home" label="Home" activeSection={activeSection} onClick={handleNavClick} />
              <NavItem id="about" label="About" activeSection={activeSection} onClick={handleNavClick} />
              <NavItem id="services" label="Services" activeSection={activeSection} onClick={handleNavClick} />
              <NavItem id="projects" label="Projects" activeSection={activeSection} onClick={handleNavClick} />
              <NavItem id="demo" label="Demo" activeSection={activeSection} onClick={handleNavClick} />
              <NavItem id="blog" label="Blog" activeSection={activeSection} onClick={handleNavClick} />
              <NavItem id="contact" label="Contact" activeSection={activeSection} onClick={handleNavClick} />
            </div>
          </div>
        )}
      </header>

      <main className="pt-20">{renderContent()}</main>

      {selectedService && <ServiceDetailModal service={selectedService} onClose={() => setSelectedService(null)} />}
      {selectedProject && <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
      
      <Footer handleNavClick={handleNavClick} />

      <style>{`
        /* Custom styles for animations */
        .loader {
          border: 4px solid #f3f3f3; border-top: 4px solid #3498db;
          border-radius: 50%; width: 24px; height: 24px;
          animation: spin 1s linear infinite;
        }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        
        /* Auto-scrolling animation for skills and projects */
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
        .scroller-inner:hover .animate-scroll {
            animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

const ThemeToggle = ({ theme, toggleTheme }) => (
    <button onClick={toggleTheme} className="w-12 h-6 rounded-full p-1 bg-gray-300 dark:bg-gray-600 relative transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500">
        <span className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ease-in-out ${theme === 'dark' ? 'transform translate-x-6' : ''}`}></span>
        <span className="absolute left-2 top-1 text-xs">{theme === 'light' ? '☀️' : ''}</span>
        <span className="absolute right-2 top-1 text-xs">{theme === 'dark' ? '🌙' : ''}</span>
    </button>
);

const NavItem = ({ id, label, activeSection, onClick }) => (
  <a href={`#${id}`} onClick={(e) => { e.preventDefault(); onClick(id); }}
    className={`relative px-3 py-2 rounded-md font-medium transition-colors duration-300 ${
      activeSection === id
        ? 'text-blue-600 dark:text-blue-400'
        : 'text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400'
    }`}
  >
    {label}
    {activeSection === id && (
      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400"></span>
    )}
  </a>
);

// --- All Page Sections ---

const HomeSection = ({ handleNavClick, openServiceDetail, openProjectDetail }) => (
  <>
    <section id="home-hero" className="relative flex items-center justify-center h-screen text-white overflow-hidden">
      <img src={images.hero} alt="Abstract Data Background" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-slate-900 opacity-70"></div>
      <div className="relative z-10 text-center px-4">
        <AnimatedSection>
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight drop-shadow-md">Unlock Insights, Drive Growth.</h2>
          <p className="text-xl max-w-3xl mx-auto mb-8 opacity-90">
            We are <span className="font-semibold text-blue-300">Data's Way</span>, a dedicated team of Data Analysts and Engineers, transforming complex data into actionable strategies.
          </p>
          <button onClick={() => handleNavClick('contact')} className="bg-blue-600 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition duration-300 transform hover:scale-105 shadow-xl">
            Let's Connect <i className="ml-2 fas fa-arrow-right"></i>
          </button>
        </AnimatedSection>
      </div>
    </section>
    
    <section id="home-skills-preview" className="container mx-auto px-6 py-16 text-center bg-slate-50 dark:bg-slate-900">
        <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-10">Our Core Skills</h2>
        <p className="text-lg text-slate-700 dark:text-slate-300 max-w-3xl mx-auto mb-12">
            Our expertise spans a wide range of cutting-edge data technologies and methodologies.
        </p>
        <div className="relative scroller-inner w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]">
            <div className="flex w-max">
                <div className="flex animate-scroll space-x-6 pr-6">
                    {skillsData.map((skill, index) => (
                        <div key={index} className="flex-none w-48">
                            <SkillCard skill={skill} />
                        </div>
                    ))}
                </div>
                <div className="flex animate-scroll space-x-6 pr-6">
                    {skillsData.map((skill, index) => (
                        <div key={index + skillsData.length} className="flex-none w-48">
                            <SkillCard skill={skill} />
                        </div>
                    ))}
                </div>
            </div>
             <div className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-1/2 h-1 bg-blue-300 dark:bg-blue-600 rounded-full shadow-[0_0_15px_3px_rgba(59,130,246,0.5)]"></div>
        </div>
    </section>

    <section id="home-services-preview" className="container mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-10">Our Key Services</h2>
        <p className="text-lg text-slate-700 dark:text-slate-300 max-w-3xl mx-auto mb-12">
            A glimpse into how we empower businesses with data. Click to learn more!
        </p>
        <div className="flex overflow-x-auto pb-8 space-x-6">
            {servicesData.slice(0, 5).map((service) => (
                <div key={service.id} className="flex-none w-80">
                    <HomeServicePreviewCard service={service} onClick={openServiceDetail} />
                </div>
            ))}
        </div>
        <div className="mt-8">
            <button onClick={() => handleNavClick('services')} className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition duration-300 transform hover:scale-105 shadow-lg">
                View All Services <i className="ml-2 fas fa-arrow-right"></i>
            </button>
        </div>
    </section>

    <OurProcessSection />
    <LatestProjectsSection openProjectDetail={openProjectDetail} />
    <ROIEstimatorSection />
    <TestimonialsSection />
  </>
);

const AboutSection = ({ handleNavClick }) => (
    <section id="about" className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">About Data's Way</h2>
            <p className="text-lg text-slate-700 dark:text-slate-300 max-w-3xl mx-auto">We are a passionate team of data professionals dedicated to helping businesses leverage their data for strategic advantage.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <AnimatedSection className="text-left">
                <h3 className="text-3xl font-bold text-blue-700 dark:text-blue-400 mb-4">Our Story</h3>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">Founded on the belief that data holds the key to unlocking business potential, Data's Way has grown from a small team of enthusiasts into a leading consultancy firm. We thrive on solving complex data challenges and empowering organizations to make informed, data-driven decisions.</p>
            </AnimatedSection>
            <AnimatedSection>
                <img src={images.about} alt="Our Team" className="rounded-xl shadow-2xl" />
            </AnimatedSection>
        </div>
        <div className="mt-16 bg-blue-50 dark:bg-slate-800 p-8 rounded-xl shadow-lg">
            <h3 className="text-3xl font-bold text-blue-700 dark:text-blue-400 mb-8 flex items-center justify-center">
                <i className="fas fa-hand-holding-heart mr-3"></i>Our Core Values
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <ValueCard icon="fas fa-lightbulb" title="Innovation" description="Continuously exploring new methodologies and technologies to deliver cutting-edge solutions." />
                <ValueCard icon="fas fa-medal" title="Excellence" description="Committed to delivering high-quality, impactful data solutions with meticulous attention to detail." />
                <ValueCard icon="fas fa-handshake" title="Client-Centricity" description="Prioritizing client needs, fostering strong partnerships, and delivering exceptional value and ROI." />
                <ValueCard icon="fas fa-shield-alt" title="Integrity" description="Upholding the highest standards of honesty, transparency, and ethical conduct in all our operations." />
                <ValueCard icon="fas fa-users" title="Collaboration" description="Working closely with our clients and within our team to achieve shared goals and foster collective success." />
                <ValueCard icon="fas fa-chart-line" title="Impact" description="Focused on delivering measurable business impact that drives growth, efficiency, and competitive advantage." />
            </div>
        </div>
        <div className="mt-16">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">
                <i className="fas fa-users-gear mr-3 text-blue-600 dark:text-blue-400"></i>Meet Our Team
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <TeamMemberCard image={images.team.member1} name="Jane Doe" title="Lead Data Scientist" linkedin="#" twitter="#" />
                <TeamMemberCard image={images.team.member2} name="John Smith" title="Principal Data Engineer" linkedin="#" twitter="#" />
                <TeamMemberCard image={images.team.member3} name="Alice Brown" title="Senior BI Consultant" linkedin="#" twitter="#" />
                <TeamMemberCard image={images.team.member4} name="Bob Johnson" title="Analytics Manager" linkedin="#" twitter="#" />
            </div>
        </div>
        <SkillsRadarChart />
        <div className="mt-16 p-8 bg-blue-600 rounded-xl shadow-xl text-white text-center">
            <h3 className="text-3xl font-bold mb-4">Ready to Partner with Data Experts?</h3>
            <p className="text-lg max-w-2xl mx-auto mb-6">Let us help you navigate the complexities of data and turn it into your greatest asset.</p>
            <button onClick={() => handleNavClick('contact')} className="bg-white text-blue-700 px-10 py-4 rounded-full text-lg font-semibold hover:bg-blue-100 transition duration-300 transform hover:scale-105 shadow-lg">
                Get a Free Consultation <i className="ml-2 fas fa-arrow-right"></i>
            </button>
        </div>
    </section>
);

const OurProcessSection = () => (
    <section id="process" className="bg-slate-100 dark:bg-slate-800 py-16">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-12">Our Proven Process</h2>
            <div className="relative">
                {/* Dotted line for desktop */}
                <div className="hidden md:block absolute top-5 left-1/2 w-0.5 h-full -ml-px bg-blue-300 dark:bg-blue-700"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                    <ProcessStep icon="fas fa-search" title="1. Discovery & Audit" description="We start by understanding your business goals and auditing your existing data ecosystem to identify key opportunities." side="left" />
                    <div className="hidden md:block"></div> <div className="hidden md:block"></div>
                    <ProcessStep icon="fas fa-map-signs" title="2. Strategy & Roadmap" description="We develop a clear, actionable data strategy and roadmap that aligns with your objectives and ensures measurable ROI." side="right" />
                    <ProcessStep icon="fas fa-cogs" title="3. Development & Implementation" description="Our experts build robust data pipelines, develop predictive models, and create intuitive dashboards using best-in-class tools." side="left" />
                    <div className="hidden md:block"></div> <div className="hidden md:block"></div>
                    <ProcessStep icon="fas fa-rocket" title="4. Deployment & Handover" description="We deploy the solution into your environment, ensuring seamless integration and providing comprehensive training for your team." side="right" />
                </div>
            </div>
        </div>
    </section>
);

const ProcessStep = ({ icon, title, description, side }) => (
    <AnimatedSection className={`flex items-start gap-4 ${side === 'right' ? 'md:flex-row-reverse md:text-right' : 'md:text-left'}`}>
        <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
            <i className={icon}></i>
        </div>
        <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
            <p className="text-slate-700 dark:text-slate-300">{description}</p>
        </div>
    </AnimatedSection>
);

const ServicesSection = ({ openServiceDetail }) => (
  <section id="services" className="container mx-auto px-6 py-16 text-center">
    <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-10">All Our Services</h2>
    <p className="text-lg text-slate-700 dark:text-slate-300 max-w-3xl mx-auto mb-12">
        Explore the full range of data services we offer to help your business thrive.
    </p>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {servicesData.map((service) => <ServiceCard key={service.id} service={service} onClick={openServiceDetail} />)}
    </div>
  </section>
);

const ProjectsSection = ({ openProjectDetail }) => (
  <section id="projects" className="container mx-auto px-6 py-16 text-center">
    <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-10">Our Projects</h2>
    <p className="text-lg text-slate-700 dark:text-slate-300 max-w-3xl mx-auto mb-12">
      Dive deeper into our portfolio and see the impact of our data solutions across various industries.
    </p>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projectsData.map((project) => <ProjectCard key={project.id} project={project} onClick={() => openProjectDetail(project)} />)}
    </div>
  </section>
);

const DemoPage = () => {
    return (
        <div className="container mx-auto px-6 py-16">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Interactive Demo Center</h2>
                <p className="text-lg text-slate-700 dark:text-slate-300 max-w-3xl mx-auto">
                    Experience the power of data firsthand. Interact with our live dashboards, tools, and calculators to see how we turn data into decisions.
                </p>
            </div>
            <div className="space-y-24">
                <InteractiveDashboardSection />
                <DataTransformationSection />
                <MLModelDemoSection />
                <ProjectEstimatorSection />
            </div>
        </div>
    );
};

const InteractiveDashboardSection = () => {
    const [year, setYear] = useState('2025');
    const [category, setCategory] = useState('All');
    const PIE_COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

    const filteredRegionData = playgroundData.salesByRegion.map(item => {
        if (category === 'All') return item;
        const factor = category === 'Electronics' ? 0.4 : category === 'Apparel' ? 0.3 : 0.3;
        return { ...item, [year]: Math.round(item[year] * factor) };
    });

    return (
        <AnimatedSection id="demo-dashboard" className="bg-slate-100 dark:bg-slate-800 p-8 rounded-2xl shadow-xl">
            <div className="text-center">
                <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">1. Live Business Intelligence Dashboard</h3>
                <p className="text-md text-slate-700 dark:text-slate-300 max-w-2xl mx-auto mb-8">Use the filters to see the charts update in real-time. This demonstrates how we build responsive, insightful dashboards for our clients.</p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-2xl">
                <div className="flex flex-wrap justify-center gap-4 mb-8">
                    <div>
                        <label className="mr-2 font-semibold text-slate-700 dark:text-slate-300">Year:</label>
                        {['2023', '2024', '2025'].map(y => (
                            <button key={y} onClick={() => setYear(y)} className={`px-4 py-2 rounded-full font-semibold transition text-sm ${year === y ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200'}`}>
                                {y}
                            </button>
                        ))}
                    </div>
                    <div>
                        <label className="mr-2 font-semibold text-slate-700 dark:text-slate-300">Category:</label>
                        {['All', 'Electronics', 'Apparel', 'Home Goods'].map(c => (
                            <button key={c} onClick={() => setCategory(c)} className={`px-4 py-2 rounded-full font-semibold transition text-sm ${category === c ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200'}`}>
                                {c}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 h-80">
                        <h4 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Sales by Region ({year}, {category})</h4>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={filteredRegionData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.8)', border: 'none' }} />
                                <Bar dataKey={year} fill="#2563eb" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="h-80">
                         <h4 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Sales by Category ({year})</h4>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={playgroundData.salesByCategory[year]} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                                    {playgroundData.salesByCategory[year].map((entry, index) => <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />)}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.8)', border: 'none' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div className="mt-8 p-4 bg-blue-50 dark:bg-slate-800 rounded-lg">
                    <h5 className="font-bold text-lg text-blue-800 dark:text-blue-300">Key Insight:</h5>
                    <p className="text-blue-700 dark:text-blue-400">Notice the consistent year-over-year growth in the North region, especially in the Electronics category, suggesting a strong market fit and successful sales strategy in that area.</p>
                </div>
            </div>
        </AnimatedSection>
    );
};

const DataTransformationSection = () => {
    const initialData = `product_id,product_name,category,price,stock\n101,Smart Watch,Electronics,299.99,150\n102,Running Shoes,Apparel,89.50,300\n103,,Home Goods,45.00,200\n104,Coffee Maker,Home Goods,,250\n102,Running Shoes,Apparel,89.50,300`;
    const [inputData, setInputData] = useState(initialData);
    const [outputData, setOutputData] = useState('');

    const handleTransformation = (type) => {
        let lines = inputData.split('\n');
        let header = lines[0].split(',');
        let data = lines.slice(1).map(line => line.split(','));

        switch(type) {
            case 'removeDuplicates':
                const uniqueRows = Array.from(new Set(lines.slice(1)));
                setOutputData([lines[0], ...uniqueRows].join('\n'));
                break;
            case 'fillMissing':
                const filledData = data.map(row => {
                    return row.map((cell, i) => {
                        if (cell.trim() === '') {
                            // Simple heuristic: fill price with 0, others with 'N/A'
                            return header[i] === 'price' ? '0.00' : 'N/A';
                        }
                        return cell;
                    });
                });
                setOutputData([header.join(','), ...filledData.map(row => row.join(','))].join('\n'));
                break;
            case 'capitalizeHeaders':
                setOutputData([header.map(h => h.toUpperCase()).join(','), ...lines.slice(1)].join('\n'));
                break;
            default:
                break;
        }
    };

    return (
        <AnimatedSection id="demo-etl" className="bg-slate-100 dark:bg-slate-800 p-8 rounded-2xl shadow-xl">
            <div className="text-center">
                <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">2. Live Data Transformation (ETL)</h3>
                <p className="text-md text-slate-700 dark:text-slate-300 max-w-2xl mx-auto mb-8">Paste your sample CSV data or use our example. Apply transformations to see how we clean and prepare data for analysis.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div>
                    <h4 className="font-bold text-lg mb-2 text-slate-800 dark:text-slate-200">Raw Data Input</h4>
                    <textarea value={inputData} onChange={e => setInputData(e.target.value)} rows="10" className="w-full p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                </div>
                <div>
                    <h4 className="font-bold text-lg mb-2 text-slate-800 dark:text-slate-200">Transformed Data Output</h4>
                    <textarea value={outputData} readOnly rows="10" className="w-full p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                </div>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-6">
                <button onClick={() => handleTransformation('removeDuplicates')} className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition">Remove Duplicates</button>
                <button onClick={() => handleTransformation('fillMissing')} className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition">Fill Missing Values</button>
                <button onClick={() => handleTransformation('capitalizeHeaders')} className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition">Capitalize Headers</button>
            </div>
        </AnimatedSection>
    );
};

const MLModelDemoSection = () => {
    const [tenure, setTenure] = useState(12);
    const [monthlyCharges, setMonthlyCharges] = useState(70);
    const [supportCalls, setSupportCalls] = useState(1);
    const [prediction, setPrediction] = useState(null);

    const handlePredict = () => {
        // Mock prediction logic
        let score = 0;
        score += (100 - monthlyCharges) * 0.2; // Higher charges, lower score
        score += tenure * 1.5; // Higher tenure, higher score
        score -= supportCalls * 15; // More calls, lower score
        const churnProbability = Math.max(0, Math.min(100, 100 - score));
        
        let riskLevel;
        if (churnProbability < 25) riskLevel = 'Low';
        else if (churnProbability < 60) riskLevel = 'Medium';
        else riskLevel = 'High';

        setPrediction({ prob: churnProbability.toFixed(1), level: riskLevel });
    };

    const getRiskColor = (level) => {
        if (level === 'Low') return 'bg-green-500';
        if (level === 'Medium') return 'bg-yellow-500';
        if (level === 'High') return 'bg-red-500';
        return 'bg-gray-400';
    };

    return (
        <AnimatedSection id="demo-ml" className="bg-slate-100 dark:bg-slate-800 p-8 rounded-2xl shadow-xl">
            <div className="text-center">
                <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">3. Predictive Model Simulator</h3>
                <p className="text-md text-slate-700 dark:text-slate-300 max-w-2xl mx-auto mb-8">Adjust the customer attributes below to see how our machine learning models can predict outcomes like customer churn in real-time.</p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-2xl flex flex-col md:flex-row gap-8 items-center">
                <div className="w-full md:w-1/2 space-y-6">
                    <div>
                        <label className="font-semibold text-slate-700 dark:text-slate-300">Customer Tenure (Months): {tenure}</label>
                        <input type="range" min="1" max="72" value={tenure} onChange={e => setTenure(e.target.value)} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700" />
                    </div>
                    <div>
                        <label className="font-semibold text-slate-700 dark:text-slate-300">Monthly Charges ($): {monthlyCharges}</label>
                        <input type="range" min="20" max="120" value={monthlyCharges} onChange={e => setMonthlyCharges(e.target.value)} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700" />
                    </div>
                    <div>
                        <label className="font-semibold text-slate-700 dark:text-slate-300">Support Calls (Last 30 days): {supportCalls}</label>
                        <input type="range" min="0" max="10" value={supportCalls} onChange={e => setSupportCalls(e.target.value)} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700" />
                    </div>
                </div>
                <div className="w-full md:w-1/2 text-center">
                    <button onClick={handlePredict} className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition duration-300 transform hover:scale-105 shadow-lg mb-6">
                        Predict Churn Risk
                    </button>
                    {prediction && (
                        <div className="p-6 bg-slate-100 dark:bg-slate-800 rounded-lg">
                            <p className="text-lg font-semibold text-slate-700 dark:text-slate-300">Predicted Churn Probability:</p>
                            <p className="text-5xl font-bold my-2 text-slate-900 dark:text-white">{prediction.prob}%</p>
                            <div className={`inline-block px-4 py-1 rounded-full text-white font-semibold ${getRiskColor(prediction.level)}`}>
                                {prediction.level} Risk
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AnimatedSection>
    );
};

const ProjectEstimatorSection = () => {
    const [service, setService] = useState(1);
    const [complexity, setComplexity] = useState(3);
    const [scale, setScale] = useState(2);
    const [estimate, setEstimate] = useState(null);

    const calculateEstimate = () => {
        const baseCost = service * 5000;
        const complexityMultiplier = 1 + (complexity - 1) * 0.5;
        const scaleMultiplier = 1 + (scale - 1) * 0.75;
        
        const minCost = Math.round((baseCost * complexityMultiplier * scaleMultiplier) / 100) * 100;
        const maxCost = Math.round((minCost * 1.5) / 100) * 100;

        const baseTime = service * 2;
        const minTime = Math.ceil(baseTime * (complexity / 5) * (scale / 4));
        const maxTime = Math.ceil(minTime * 1.5);

        setEstimate({
            cost: `$${minCost.toLocaleString()} - $${maxCost.toLocaleString()}`,
            time: `${minTime} - ${maxTime} weeks`
        });
    };
    
    return (
        <AnimatedSection id="demo-estimator" className="bg-slate-100 dark:bg-slate-800 p-8 rounded-2xl shadow-xl">
            <div className="text-center">
                <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">4. Project ROI Calculator</h3>
                <p className="text-md text-slate-700 dark:text-slate-300 max-w-2xl mx-auto mb-8">Get a rough estimate of your project's potential cost and timeline. Adjust the sliders to match your project's scope.</p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-2xl flex flex-col md:flex-row gap-8 items-center">
                <div className="w-full md:w-1/2 space-y-6">
                    <div>
                        <label className="font-semibold text-slate-700 dark:text-slate-300">Service Type</label>
                        <select value={service} onChange={e => setService(Number(e.target.value))} className="w-full mt-1 p-2 rounded-lg bg-slate-200 dark:bg-slate-700 border border-slate-300 dark:border-slate-600">
                            <option value="1">BI Dashboard</option>
                            <option value="2">Data Pipeline / ETL</option>
                            <option value="3">Machine Learning Model</option>
                        </select>
                    </div>
                    <div>
                        <label className="font-semibold text-slate-700 dark:text-slate-300">Project Complexity: {complexity}</label>
                        <input type="range" min="1" max="5" value={complexity} onChange={e => setComplexity(e.target.value)} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700" />
                    </div>
                    <div>
                        <label className="font-semibold text-slate-700 dark:text-slate-300">Data Scale: {['Small', 'Medium', 'Large', 'Enterprise'][scale-1]}</label>
                        <input type="range" min="1" max="4" value={scale} onChange={e => setScale(e.target.value)} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700" />
                    </div>
                </div>
                <div className="w-full md:w-1/2 text-center">
                    <button onClick={calculateEstimate} className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition duration-300 transform hover:scale-105 shadow-lg mb-6">
                        Calculate Estimate
                    </button>
                    {estimate && (
                        <div className="p-6 bg-slate-100 dark:bg-slate-800 rounded-lg space-y-4">
                            <div>
                                <p className="text-lg font-semibold text-slate-700 dark:text-slate-300">Estimated Cost:</p>
                                <p className="text-3xl font-bold text-slate-900 dark:text-white">{estimate.cost}</p>
                            </div>
                            <div>
                                <p className="text-lg font-semibold text-slate-700 dark:text-slate-300">Estimated Timeline:</p>
                                <p className="text-3xl font-bold text-slate-900 dark:text-white">{estimate.time}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AnimatedSection>
    );
};

const ROIEstimatorSection = () => {
    const [formData, setFormData] = useState({ industry: 'E-commerce', problem: 'Customer Retention', size: 'Medium' });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [result, setResult] = useState('');

    const handleGenerateROI = async () => {
        setIsLoading(true);
        setError(null);
        setResult('');

        const prompt = `
            Act as a data strategy consultant for "Data's Way". A potential client from a ${formData.size}-sized business in the ${formData.industry} industry is facing a challenge with "${formData.problem}".
            Based on this, generate a short, encouraging, and insightful paragraph (2-3 sentences) estimating the potential ROI or business value of a data analytics project.
            Frame the estimate in terms of common industry KPIs. For example, mention percentage improvements, cost savings, or revenue growth.
            Example: "For a Medium-sized E-commerce business focused on Customer Retention, a targeted data project like churn prediction analysis can often lead to a 10-15% reduction in customer attrition and a 5-8% increase in customer lifetime value by enabling proactive engagement strategies."
        `;
        
        try {
            let chatHistory = [{ role: "user", parts: [{ text: prompt }] }];
            const payload = { contents: chatHistory };
            const apiKey = "";
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
            const response = await fetch(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
            if (!response.ok) throw new Error(`API error: ${response.status}`);
            const data = await response.json();
            const text = data.candidates[0].content.parts[0].text;
            setResult(text);
        } catch (err) {
            setError("Sorry, the ROI estimator is currently unavailable. Please try again later.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section id="roi-estimator" className="container mx-auto px-6 py-16">
            <div className="bg-blue-600 dark:bg-blue-700 text-white p-8 md:p-12 rounded-2xl shadow-2xl text-center">
                <h2 className="text-4xl font-extrabold mb-4">AI-Powered ROI Estimator</h2>
                <p className="text-lg mb-8 max-w-3xl mx-auto opacity-90">Curious about the potential value of a data project for your business? Fill out the fields below to get an instant, AI-generated estimate.</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 max-w-4xl mx-auto">
                    <select value={formData.industry} onChange={e => setFormData({...formData, industry: e.target.value})} className="p-3 rounded-lg bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white text-white">
                        <option className="text-black">E-commerce</option> <option className="text-black">Healthcare</option> <option className="text-black">Finance</option> <option className="text-black">Manufacturing</option>
                    </select>
                    <input type="text" value={formData.problem} onChange={e => setFormData({...formData, problem: e.target.value})} placeholder="e.g., Customer Retention" className="p-3 rounded-lg bg-white/20 border border-white/30 placeholder-blue-100 focus:outline-none focus:ring-2 focus:ring-white text-white" />
                    <select value={formData.size} onChange={e => setFormData({...formData, size: e.target.value})} className="p-3 rounded-lg bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white text-white">
                        <option className="text-black">Small</option> <option className="text-black">Medium</option> <option className="text-black">Large</option>
                    </select>
                </div>
                <button onClick={handleGenerateROI} disabled={isLoading} className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-blue-100 transition transform hover:scale-105 disabled:opacity-50">
                    {isLoading ? 'Estimating...' : 'Estimate My ROI'}
                </button>
                {result && <div className="mt-6 p-4 bg-white/10 rounded-lg text-left max-w-3xl mx-auto"><p className="font-semibold">{result}</p></div>}
                {error && <p className="mt-4 text-yellow-300">{error}</p>}
            </div>
        </section>
    );
};

const BlogSection = ({ viewBlogPost }) => (
    <section id="blog" className="container mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-10">Insights & Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPostsData.map(post => (
                <AnimatedSection key={post.id} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg text-left flex flex-col">
                    <p className="text-sm text-blue-600 dark:text-blue-400 font-semibold mb-2">{post.category}</p>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 flex-grow">{post.title}</h3>
                    <p className="text-slate-700 dark:text-slate-300 mb-4">{post.summary}</p>
                    <button onClick={() => viewBlogPost(post.id)} className="font-semibold text-blue-600 dark:text-blue-400 hover:underline mt-auto text-left">Read More →</button>
                </AnimatedSection>
            ))}
        </div>
    </section>
);

const ContactSection = () => (
  <section id="contact" className="bg-gradient-to-br from-blue-800 to-blue-950 py-16 text-white rounded-t-3xl shadow-xl">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-4xl font-extrabold mb-8 drop-shadow-sm">Let's Talk Data</h2>
       <p className="text-lg mb-10 max-w-2xl mx-auto opacity-90">
        Ready to transform your data into a powerful asset? Reach out to discuss your project.
      </p>
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-12">
        <ContactInfoBox icon="fas fa-envelope" label="Email" value="info@datasway.com" link="mailto:info@datasway.com" />
        <ContactInfoBox icon="fab fa-linkedin" label="LinkedIn" value="Data's Way" link="https://linkedin.com/company/datasway" />
        <ContactInfoBox icon="fas fa-phone" label="Phone" value="+1 (123) 456-7890" link="tel:+11234567890" />
      </div>
      <div className="mt-12 max-w-2xl mx-auto bg-white/10 p-8 rounded-xl shadow-lg border border-white/20">
        <h3 className="text-2xl font-bold mb-6">Send Us a Message</h3>
        <ContactForm />
      </div>
    </div>
  </section>
);

// --- All Modal and Card Components ---

const ServiceDetailModal = ({ service, onClose }) => {
  if (!service) return null;
  return (
    <div className="fixed inset-0 bg-slate-900/70 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative p-8 md:p-10 text-slate-900 dark:text-white">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white transition duration-200 text-3xl">
          <i className="fas fa-times-circle"></i>
        </button>
        <img src={service.image} alt={service.title} className="w-full h-64 object-cover rounded-lg mb-6 shadow-md" onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/800x400/E5E7EB/4B5563?text=Service+Detail"; }}/>
        <h2 className="text-4xl font-extrabold mb-4 text-center">{service.title}</h2>
        <p className="text-lg text-slate-700 dark:text-slate-300 mb-6 text-center leading-relaxed">{service.description}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div>
            <h3 className="text-2xl font-bold text-blue-700 dark:text-blue-400 mb-3"><i className="fas fa-info-circle mr-2"></i>Detailed Overview</h3>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{service.details}</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-blue-700 dark:text-blue-400 mb-3"><i className="fas fa-wrench mr-2"></i>Key Tools & Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {service.tools.map((tool, index) => (
                <span key={index} className="bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 text-sm font-medium px-4 py-2 rounded-full shadow-sm">
                  {tool}
                </span>
              ))}
            </div>
            <h3 className="text-2xl font-bold text-blue-700 dark:text-blue-400 mt-6 mb-3"><i className="fas fa-handshake mr-2"></i>Client Advantage</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 italic">{service.advantage}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProjectDetailModal = ({ project, onClose }) => {
  if (!project) return null;
  return (
    <div className="fixed inset-0 bg-slate-900/70 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative p-8 md:p-10 text-slate-900 dark:text-white">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white transition duration-200 text-3xl">
          <i className="fas fa-times-circle"></i>
        </button>
        <img src={project.image} alt={project.title} className="w-full h-64 object-cover rounded-lg mb-6 shadow-md" onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/800x400/E5E7EB/4B5563?text=Project+Detail"; }}/>
        <h2 className="text-4xl font-extrabold mb-4 text-center">{project.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div>
            <h3 className="text-2xl font-bold text-blue-700 dark:text-blue-400 mb-3"><i className="fas fa-info-circle mr-2"></i>Project Details</h3>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{project.details}</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-blue-700 dark:text-blue-400 mb-3"><i className="fas fa-cogs mr-2"></i>Technologies Used</h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <span key={index} className="bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 text-sm font-medium px-4 py-2 rounded-full shadow-sm">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CaseStudyDetail = ({ project, backToProjects }) => (
    <div className="container mx-auto px-6 py-16">
        <button onClick={backToProjects} className="mb-8 font-semibold text-blue-600 dark:text-blue-400 hover:underline">
            ← Back to All Projects
        </button>
        <div className="text-center mb-12">
            <h2 className="text-5xl font-extrabold text-slate-900 dark:text-white">{project.title}</h2>
        </div>
        <img src={project.image} alt={project.title} className="w-full h-96 object-cover rounded-2xl shadow-2xl mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <CaseStudySection title="The Challenge" content={project.caseStudy.challenge} icon="fas fa-bullseye" />
            <CaseStudySection title="Our Strategy" content={project.caseStudy.strategy} icon="fas fa-lightbulb" />
            <CaseStudySection title="The Solution" content={project.caseStudy.solution} icon="fas fa-cogs" />
            <CaseStudySection title="Measurable Impact" content={project.caseStudy.impact} icon="fas fa-chart-line" />
        </div>
    </div>
);

const BlogPostDetail = ({ post, backToBlog }) => (
    <div className="container mx-auto px-6 py-16 max-w-4xl">
        <button onClick={backToBlog} className="mb-8 font-semibold text-blue-600 dark:text-blue-400 hover:underline">
            ← Back to Blog
        </button>
        <div className="bg-white dark:bg-slate-800 p-8 md:p-12 rounded-xl shadow-lg">
            <p className="text-sm text-blue-600 dark:text-blue-400 font-semibold mb-2">{post.category} • {post.date}</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">{post.title}</h1>
            <div className="prose prose-lg dark:prose-invert max-w-none text-slate-700 dark:text-slate-300">
                {post.content.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
        </div>
    </div>
);

const CaseStudySection = ({ title, content, icon }) => (
    <AnimatedSection className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
        <div className="flex items-center mb-4">
            <i className={`${icon} text-3xl text-blue-600 dark:text-blue-400 mr-4`}></i>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{title}</h3>
        </div>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{content}</p>
    </AnimatedSection>
);

const ServiceCard = ({ service, onClick }) => (
  <AnimatedSection>
    <div onClick={() => onClick(service)} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-2 flex flex-col text-center cursor-pointer h-full">
      <img src={service.image} alt={service.title} className="w-full h-40 object-cover rounded-md mb-4" onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/400x250/E5E7EB/4B5563?text=Service"; }}/>
      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{service.title}</h3>
      <p className="text-slate-700 dark:text-slate-300 mb-4 flex-grow">{service.description}</p>
      <div className="mt-auto text-blue-600 dark:text-blue-400 text-sm font-semibold hover:underline transition duration-200">Learn More →</div>
    </div>
  </AnimatedSection>
);

const HomeServicePreviewCard = ({ service, onClick }) => (
  <div
    className="bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:scale-105 flex flex-col items-center text-center h-full cursor-pointer overflow-hidden border border-slate-200 dark:border-slate-700"
    onClick={() => onClick(service)}
  >
    <img
      src={service.image}
      alt={service.title}
      className="w-full h-40 object-cover"
      onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/400x250/E5E7EB/4B5563?text=Service"; }}
    />
    <div className="p-4 flex-grow flex flex-col items-center text-center">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{service.title}</h3>
      <p className="text-sm text-slate-700 dark:text-slate-300 line-clamp-3 mb-4 flex-grow">{service.description}</p>
      <div className="mt-auto text-blue-600 dark:text-blue-400 text-sm font-semibold hover:underline transition duration-200">Learn More →</div>
    </div>
  </div>
);

const LatestProjectsSection = ({ openProjectDetail }) => (
    <section id="latest-projects" className="py-16 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-10">Our Latest Projects</h2>
            <p className="text-lg text-slate-700 dark:text-slate-300 max-w-3xl mx-auto mb-12">
                See how we've delivered tangible results through data solutions.
            </p>
        </div>
        <div className="relative scroller-inner w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_5%,white_95%,transparent)]">
            <div className="flex w-max">
                <div className="flex animate-scroll space-x-8 pr-8">
                    {projectsData.slice(0, 7).map((project) => (
                        <div key={project.id} className="flex-none w-80">
                            <LatestProjectCard project={project} onClick={() => openProjectDetail(project)} />
                        </div>
                    ))}
                </div>
                <div className="flex animate-scroll space-x-8 pr-8">
                    {projectsData.slice(0, 7).map((project) => (
                        <div key={`${project.id}-clone`} className="flex-none w-80">
                            <LatestProjectCard project={project} onClick={() => openProjectDetail(project)} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
);

const LatestProjectCard = ({ project, onClick }) => (
    <div onClick={onClick} className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition duration-300 flex flex-col h-full cursor-pointer">
      <img src={project.image} alt={project.title} className="w-full h-40 object-cover" onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/400x250/E5E7EB/4B5563?text=Project"; }}/>
      <div className="p-5 flex-grow flex flex-col text-left">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{project.title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 flex-grow line-clamp-2">{project.description}</p>
        <span className="font-semibold text-blue-600 dark:text-blue-400 mt-auto text-sm">View Details →</span>
      </div>
    </div>
);


const ProjectCard = ({ project, onClick }) => (
  <AnimatedSection>
    <div onClick={onClick} className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition duration-300 flex flex-col h-full cursor-pointer">
      <img src={project.image} alt={project.title} className="w-full h-48 object-cover" onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/400x250/E5E7EB/4B5563?text=Project"; }}/>
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{project.title}</h3>
        <p className="text-slate-700 dark:text-slate-300 mb-4 flex-grow">{project.description}</p>
        <span className="font-semibold text-blue-600 dark:text-blue-400 mt-auto">View Details →</span>
      </div>
    </div>
  </AnimatedSection>
);

const SkillCard = ({ skill }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:scale-105 flex flex-col items-center text-center h-full justify-center border border-slate-200 dark:border-slate-700">
        <i className={`${skill.icon} text-blue-600 dark:text-blue-400 text-4xl mb-3`}></i>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{skill.name}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{skill.category}</p>
    </div>
);

const ValueCard = ({ icon, title, description }) => (
  <div className="bg-white dark:bg-slate-700/50 p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300 transform hover:scale-105 flex flex-col items-center text-center border border-blue-100 dark:border-slate-700">
    <i className={`${icon} text-blue-600 dark:text-blue-400 text-5xl mb-4`}></i>
    <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{title}</h4>
    <p className="text-slate-700 dark:text-slate-300 text-base">{description}</p>
  </div>
);

const TeamMemberCard = ({ image, name, title, linkedin, twitter }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 transform hover:scale-105 flex flex-col items-center text-center border border-slate-200 dark:border-slate-700">
    <img src={image} alt={name} className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-blue-200 dark:border-blue-500 shadow-md"/>
    <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{name}</h4>
    <p className="text-blue-600 dark:text-blue-400 text-md font-medium mb-3">{title}</p>
    <div className="flex space-x-3">
        <a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-700 transition duration-200">
            <i className="fab fa-linkedin text-2xl"></i>
        </a>
        <a href={twitter} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-700 transition duration-200">
            <i className="fab fa-twitter-square text-2xl"></i>
        </a>
    </div>
  </div>
);

const SkillsRadarChart = () => (
    <AnimatedSection className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-2xl mt-16">
        <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-6 text-center">Core Competencies</h3>
        <div className="w-full h-96">
            <ResponsiveContainer>
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillsDataForChart}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} />
                    <Radar name="Proficiency" dataKey="A" stroke="#2563eb" fill="#2563eb" fillOpacity={0.6} />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    </AnimatedSection>
);

const TestimonialsSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex(prevIndex => (prevIndex + 1) % testimonialsData.length);
        }, 5000); // Change testimonial every 5 seconds
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="bg-white dark:bg-slate-900 py-16">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-10">What Our Clients Say</h2>
                <div className="relative h-64">
                    {testimonialsData.map((testimonial, index) => (
                        <div key={index} className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}>
                            <p className="text-2xl italic text-slate-700 dark:text-slate-300 mb-4">"{testimonial.quote}"</p>
                            <div className="flex items-center justify-center">
                                <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
                                <div>
                                    <p className="font-bold text-slate-900 dark:text-white">{testimonial.name}</p>
                                    <p className="text-slate-600 dark:text-slate-400">{testimonial.title}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// --- UPDATED: This component now submits to Formspree ---
const ContactForm = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // This function handles the form submission asynchronously.
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevents the default browser redirect on form submission.
    setIsLoading(true);
    setError(null);

    const form = e.target;
    const data = new FormData(form);

    try {
      // Use the Fetch API to send the form data to the endpoint specified in the form's 'action' attribute.
      const response = await fetch(form.action, {
        method: form.method,
        body: data,
        headers: {
          'Accept': 'application/json' // Formspree recommends this header for AJAX submissions.
        }
      });

      if (response.ok) {
        // If the submission is successful, show the success message and reset the form.
        setFormSubmitted(true);
        form.reset();
      } else {
        // If Formspree returns an error, display it to the user.
        const responseData = await response.json();
        if (responseData.errors) {
            setError(responseData.errors.map(error => error.message).join(", "));
        } else {
            setError("Oops! There was a problem submitting your form.");
        }
      }
    } catch (err) {
      // Handle network errors (e.g., user is offline).
      setError("A network error occurred. Please try again.");
    } finally {
        setIsLoading(false);
    }
  };

  // If the form was submitted successfully, display a "Thank You" message.
  if (formSubmitted) {
    return (
      <div className="text-center p-8 bg-green-100/20 text-green-200 rounded-lg">
        <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
        <p>Your message has been received. We'll be in touch soon.</p>
      </div>
    );
  }

  // Render the contact form.
  return (
    // IMPORTANT: Replace 'YOUR_UNIQUE_ID' with the actual ID from your Formspree endpoint URL.
    <form action="https://formspree.io/f/xyzprnjj" method="POST" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <input type="text" name="name" placeholder="Your Name" className="w-full p-3 rounded-lg bg-white/20 border border-white/30 placeholder-blue-100 focus:outline-none focus:ring-2 focus:ring-white text-white" required />
        <input type="email" name="email" placeholder="Your Email" className="w-full p-3 rounded-lg bg-white/20 border border-white/30 placeholder-blue-100 focus:outline-none focus:ring-2 focus:ring-white text-white" required />
      </div>
      <div className="mb-6">
        <textarea name="message" placeholder="Your message..." rows="7" className="w-full p-3 rounded-lg bg-white/20 border border-white/30 placeholder-blue-100 focus:outline-none focus:ring-2 focus:ring-white text-white" required></textarea>
      </div>
      {error && <p className="text-red-300 text-sm mb-4 text-center">{error}</p>}
      <button type="submit" disabled={isLoading} className="w-full bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-blue-100 transition flex items-center justify-center disabled:opacity-50">
        {isLoading ? <div className="loader"></div> : 'Send Message'}
      </button>
    </form>
  );
};


const ContactInfoBox = ({ icon, label, value, link }) => (
  <a href={link} target="_blank" rel="noopener noreferrer" className="block w-full md:w-auto bg-white/20 p-6 rounded-xl shadow-lg text-center flex flex-col items-center hover:bg-opacity-30 transition duration-300 transform hover:scale-105">
    <i className={`${icon} text-white text-4xl mb-3`}></i>
    <p className="text-lg font-semibold">{label}</p>
    <p className="text-md text-slate-200 break-words">{value}</p>
  </a>
);

const Footer = ({ handleNavClick }) => (
    <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
                <h3 className="text-xl font-bold text-white mb-4">Data's Way</h3>
                <p className="text-sm leading-relaxed mb-4">Empowering businesses worldwide with actionable data insights and robust data engineering solutions.</p>
                <p className="text-sm"><i className="fas fa-map-marker-alt mr-2 text-blue-400"></i> 123 Data Avenue, Insight City</p>
                <p className="text-sm mt-2"><i className="fas fa-phone mr-2 text-blue-400"></i> +1 (123) 456-7890</p>
                <p className="text-sm mt-2"><i className="fas fa-envelope mr-2 text-blue-400"></i> info@datasway.com</p>
            </div>
            <div>
                <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
                <ul className="space-y-2">
                    <li><a href="#home" onClick={() => handleNavClick('home')} className="hover:text-blue-400 text-sm">Home</a></li>
                    <li><a href="#about" onClick={() => handleNavClick('about')} className="hover:text-blue-400 text-sm">About Us</a></li>
                    <li><a href="#services" onClick={() => handleNavClick('services')} className="hover:text-blue-400 text-sm">Our Services</a></li>
                    <li><a href="#projects" onClick={() => handleNavClick('projects')} className="hover:text-blue-400 text-sm">Our Projects</a></li>
                    <li><a href="#contact" onClick={() => handleNavClick('contact')} className="hover:text-blue-400 text-sm">Contact Us</a></li>
                </ul>
            </div>
            <div>
                <h3 className="text-xl font-bold text-white mb-4">Connect With Us</h3>
                <div className="flex justify-center md:justify-start space-x-4 mb-6">
                    <a href="#" className="hover:text-white"><i className="fab fa-linkedin-in text-2xl"></i></a>
                    <a href="#" className="hover:text-white"><i className="fab fa-github text-2xl"></i></a>
                    <a href="#" className="hover:text-white"><i className="fab fa-twitter text-2xl"></i></a>
                    <a href="#" className="hover:text-white"><i className="fab fa-instagram text-2xl"></i></a>
                    <a href="#" className="hover:text-white"><i className="fas fa-briefcase text-2xl"></i></a>
                </div>
                <p className="text-sm">&copy; {new Date().getFullYear()} Data's Way. All rights reserved.</p>
            </div>
        </div>
    </footer>
);


export default App;
