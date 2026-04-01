import { PromptTemplate } from '@/types';

export const promptTemplates: PromptTemplate[] = [
  // Coding Prompts
  {
    id: 'code-generation',
    name: 'Code Generation',
    description: 'Generate clean, efficient code for any programming task.',
    category: 'coding',
    template: 'Write a {{language}} function that {{task}}. The function should {{requirements}}. Include error handling and comments.',
    variables: [
      { name: 'language', description: 'Programming language', required: true },
      { name: 'task', description: 'What the function should do', required: true },
      { name: 'requirements', description: 'Specific requirements or constraints', required: false },
    ],
    examples: [
      'Write a Python function that sorts a list of dictionaries by a specific key. The function should handle missing keys gracefully.',
    ],
  },
  {
    id: 'code-review',
    name: 'Code Review',
    description: 'Review code for best practices, bugs, and improvements.',
    category: 'coding',
    template: 'Review the following {{language}} code for:\n1. Potential bugs or errors\n2. Performance issues\n3. Best practices violations\n4. Security concerns\n\nCode:\n{{code}}\n\nProvide specific suggestions for improvement.',
    variables: [
      { name: 'language', description: 'Programming language', required: true },
      { name: 'code', description: 'The code to review', required: true },
    ],
    examples: [
      'Review the following JavaScript code for async/await patterns and error handling.',
    ],
  },
  {
    id: 'debug-code',
    name: 'Debug Code',
    description: 'Identify and fix bugs in your code.',
    category: 'coding',
    template: 'I have a {{language}} code that {{intended_behavior}} but instead {{actual_behavior}}. Here is the code:\n\n{{code}}\n\nHelp me identify the bug and provide a fixed version.',
    variables: [
      { name: 'language', description: 'Programming language', required: true },
      { name: 'intended_behavior', description: 'What the code should do', required: true },
      { name: 'actual_behavior', description: 'What the code actually does', required: true },
      { name: 'code', description: 'The buggy code', required: true },
    ],
    examples: [
      'I have a Python code that should sort a list but instead returns an empty list.',
    ],
  },

  // Writing Prompts
  {
    id: 'blog-post',
    name: 'Blog Post',
    description: 'Create engaging blog posts on any topic.',
    category: 'writing',
    template: 'Write a {{length}} blog post about {{topic}}. The target audience is {{audience}}. Use a {{tone}} tone. Include:\n- An engaging introduction\n- {{num_points}} main points with examples\n- A compelling conclusion\n- SEO keywords: {{keywords}}',
    variables: [
      { name: 'length', description: 'Word count (e.g., 500, 1000, 2000)', required: true },
      { name: 'topic', description: 'Blog post topic', required: true },
      { name: 'audience', description: 'Target audience', required: true },
      { name: 'tone', description: 'Writing tone (professional, casual, etc.)', required: true },
      { name: 'num_points', description: 'Number of main points', required: true },
      { name: 'keywords', description: 'SEO keywords', required: false },
    ],
    examples: [
      'Write a 1500-word blog post about AI in healthcare for medical professionals.',
    ],
  },
  {
    id: 'marketing-copy',
    name: 'Marketing Copy',
    description: 'Create compelling marketing content.',
    category: 'writing',
    template: 'Create {{copy_type}} for {{product_name}}, a {{product_description}}. Highlight these benefits: {{benefits}}. Target audience: {{audience}}. Call to action: {{cta}}',
    variables: [
      { name: 'copy_type', description: 'Type of copy (ad, email, landing page)', required: true },
      { name: 'product_name', description: 'Product or service name', required: true },
      { name: 'product_description', description: 'Brief product description', required: true },
      { name: 'benefits', description: 'Key benefits to highlight', required: true },
      { name: 'audience', description: 'Target audience', required: true },
      { name: 'cta', description: 'Call to action', required: true },
    ],
    examples: [
      'Create a landing page copy for an AI writing assistant that helps professionals save time.',
    ],
  },

  // Analysis Prompts
  {
    id: 'data-analysis',
    name: 'Data Analysis',
    description: 'Analyze data and extract insights.',
    category: 'analysis',
    template: 'Analyze the following data and provide:\n1. Key statistics (mean, median, outliers)\n2. Trends and patterns\n3. Correlations between variables\n4. Actionable insights\n5. Recommendations\n\nData:\n{{data}}',
    variables: [
      { name: 'data', description: 'The data to analyze', required: true },
    ],
    examples: [
      'Analyze sales data to identify seasonal patterns and growth opportunities.',
    ],
  },
  {
    id: 'document-summary',
    name: 'Document Summary',
    description: 'Summarize long documents effectively.',
    category: 'analysis',
    template: 'Summarize the following {{document_type}} in {{format}} format. Focus on:\n- {{focus_areas}}\n- Keep the summary under {{max_length}} words\n\nDocument:\n{{document}}',
    variables: [
      { name: 'document_type', description: 'Type of document (report, article, paper)', required: true },
      { name: 'format', description: 'Summary format (bullet points, paragraph, executive summary)', required: true },
      { name: 'focus_areas', description: 'Key areas to focus on', required: false },
      { name: 'max_length', description: 'Maximum word count', required: true },
      { name: 'document', description: 'The document content', required: true },
    ],
    examples: [
      'Summarize a research paper on machine learning in bullet point format.',
    ],
  },

  // Research Prompts
  {
    id: 'research-question',
    name: 'Research Question',
    description: 'Explore research topics thoroughly.',
    category: 'research',
    template: 'Research the following question: {{question}}\n\nProvide:\n1. Background context\n2. Current state of knowledge\n3. Key studies and findings\n4. Gaps in knowledge\n5. Future directions\n6. Relevant citations',
    variables: [
      { name: 'question', description: 'The research question', required: true },
    ],
    examples: [
      'What are the environmental impacts of large language models?',
    ],
  },
  {
    id: 'literature-review',
    name: 'Literature Review',
    description: 'Conduct comprehensive literature reviews.',
    category: 'research',
    template: 'Conduct a literature review on {{topic}} from {{start_year}} to {{end_year}}. Focus on:\n- Key themes and findings\n- Methodological approaches\n- Controversies and debates\n- Recent developments\n\nFormat: {{format}}',
    variables: [
      { name: 'topic', description: 'Research topic', required: true },
      { name: 'start_year', description: 'Start year', required: false },
      { name: 'end_year', description: 'End year', required: false },
      { name: 'format', description: 'Output format (narrative, systematic, annotated)', required: true },
    ],
    examples: [
      'Conduct a systematic review on transformer architectures from 2020 to present.',
    ],
  },

  // Creative Prompts
  {
    id: 'creative-story',
    name: 'Creative Story',
    description: 'Generate creative stories and narratives.',
    category: 'creative',
    template: 'Write a {{genre}} story about {{protagonist}} who {{conflict}}. Setting: {{setting}}. Length: {{length}} words. Style: {{style}}',
    variables: [
      { name: 'genre', description: 'Story genre', required: true },
      { name: 'protagonist', description: 'Main character', required: true },
      { name: 'conflict', description: 'Main conflict or challenge', required: true },
      { name: 'setting', description: 'Story setting', required: true },
      { name: 'length', description: 'Word count', required: true },
      { name: 'style', description: 'Writing style', required: false },
    ],
    examples: [
      'Write a sci-fi story about an AI detective solving crimes in a futuristic city.',
    ],
  },
];

export const promptCategories = [
  { id: 'coding', label: 'Coding', icon: '💻' },
  { id: 'writing', label: 'Writing', icon: '✍️' },
  { id: 'analysis', label: 'Analysis', icon: '📊' },
  { id: 'research', label: 'Research', icon: '🔬' },
  { id: 'creative', label: 'Creative', icon: '🎨' },
];