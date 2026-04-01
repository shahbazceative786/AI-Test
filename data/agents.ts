import { AgentTemplate } from '@/types';

export const agentTemplates: AgentTemplate[] = [
  {
    id: 'research-agent',
    name: 'Research Agent',
    description: 'Conduct research, summarize papers, and cite sources automatically.',
    category: 'research',
    icon: '🔬',
    features: ['Literature Review', 'Summarization', 'Citations', 'Multi-source'],
    compatibleModels: ['claude-opus-4-6', 'gpt-5.4', 'gemini-3-1-pro'],
    steps: [
      {
        id: 'step-1',
        title: 'Define Research Topic',
        description: 'Specify your research question or topic',
        fields: [
          { id: 'topic', label: 'Research Topic', type: 'text', required: true, placeholder: 'e.g., Impact of AI on healthcare' },
          { id: 'scope', label: 'Research Scope', type: 'select', options: ['Broad overview', 'Specific domain', 'Technical deep-dive'], required: true },
        ],
      },
      {
        id: 'step-2',
        title: 'Configure Sources',
        description: 'Select sources and depth of analysis',
        fields: [
          { id: 'sources', label: 'Source Types', type: 'multiselect', options: ['Academic papers', 'News articles', 'Industry reports', 'Blogs'], required: true },
          { id: 'depth', label: 'Analysis Depth', type: 'select', options: ['Quick summary', 'Detailed analysis', 'Comprehensive review'], required: true },
        ],
      },
      {
        id: 'step-3',
        title: 'Output Settings',
        description: 'Customize your research output format',
        fields: [
          { id: 'format', label: 'Output Format', type: 'select', options: ['Report', 'Bullet points', 'Annotated bibliography'], required: true },
          { id: 'citations', label: 'Include Citations', type: 'select', options: ['Yes', 'No'], required: false },
        ],
      },
    ],
  },
  {
    id: 'customer-support-agent',
    name: 'Customer Support Agent',
    description: 'Handle customer inquiries with empathy and efficiency 24/7.',
    category: 'customer-support',
    icon: '💬',
    features: ['24/7 Support', 'Multi-language', 'Ticket Handling', 'Sentiment Analysis'],
    compatibleModels: ['claude-sonnet-4-6', 'gpt-5.4', 'gemini-3-1-flash-lite'],
    steps: [
      {
        id: 'step-1',
        title: 'Configure Personality',
        description: 'Set the tone and personality of your support agent',
        fields: [
          { id: 'tone', label: 'Agent Tone', type: 'select', options: ['Professional', 'Friendly', 'Casual', 'Formal'], required: true },
          { id: 'name', label: 'Agent Name', type: 'text', required: false, placeholder: 'e.g., Alex' },
        ],
      },
      {
        id: 'step-2',
        title: 'Knowledge Base',
        description: 'Connect your knowledge sources',
        fields: [
          { id: 'kb', label: 'Knowledge Base', type: 'textarea', required: true, placeholder: 'Paste your FAQ or knowledge base content...' },
          { id: 'escalation', label: 'Escalation Rules', type: 'textarea', required: false, placeholder: 'When to escalate to human support...' },
        ],
      },
      {
        id: 'step-3',
        title: 'Integration',
        description: 'Connect to your support channels',
        fields: [
          { id: 'channels', label: 'Support Channels', type: 'multiselect', options: ['Web chat', 'Email', 'Slack', 'Discord'], required: true },
        ],
      },
    ],
  },
  {
    id: 'code-review-agent',
    name: 'Code Review Agent',
    description: 'Automated code review with best practices and security checks.',
    category: 'code-review',
    icon: '🔍',
    features: ['Code Review', 'Security Audit', 'Best Practices', 'Performance Tips'],
    compatibleModels: ['claude-sonnet-4-6', 'devstral-2', 'qwen-coder'],
    steps: [
      {
        id: 'step-1',
        title: 'Repository Setup',
        description: 'Connect your code repository',
        fields: [
          { id: 'repo', label: 'Repository URL', type: 'text', required: true, placeholder: 'https://github.com/...' },
          { id: 'branch', label: 'Branch', type: 'text', required: false, placeholder: 'main' },
        ],
      },
      {
        id: 'step-2',
        title: 'Review Configuration',
        description: 'Configure review criteria',
        fields: [
          { id: 'checks', label: 'Review Checks', type: 'multiselect', options: ['Security', 'Performance', 'Code style', 'Documentation', 'Tests'], required: true },
          { id: 'severity', label: 'Minimum Severity', type: 'select', options: ['Info', 'Warning', 'Error', 'Critical'], required: true },
        ],
      },
      {
        id: 'step-3',
        title: 'Output Settings',
        description: 'Customize review output',
        fields: [
          { id: 'format', label: 'Output Format', type: 'select', options: ['PR comments', 'Report', 'JSON'], required: true },
        ],
      },
    ],
  },
  {
    id: 'data-analysis-agent',
    name: 'Data Analysis Agent',
    description: 'Analyze data, create visualizations, and generate insights.',
    category: 'data-analysis',
    icon: '📊',
    features: ['Data Analysis', 'Charts', 'Reports', 'Predictive Analytics'],
    compatibleModels: ['claude-opus-4-6', 'gpt-5.4', 'gemini-3-1-pro'],
    steps: [
      {
        id: 'step-1',
        title: 'Upload Data',
        description: 'Upload your dataset for analysis',
        fields: [
          { id: 'file', label: 'Data File', type: 'text', required: true, placeholder: 'Upload CSV, Excel, or JSON file' },
          { id: 'desc', label: 'Data Description', type: 'textarea', required: false, placeholder: 'Describe your data and what you want to analyze...' },
        ],
      },
      {
        id: 'step-2',
        title: 'Analysis Type',
        description: 'Select analysis type',
        fields: [
          { id: 'type', label: 'Analysis Type', type: 'select', options: ['Descriptive', 'Diagnostic', 'Predictive', 'Prescriptive'], required: true },
          { id: 'metrics', label: 'Key Metrics', type: 'multiselect', options: ['Mean/Median', 'Correlation', 'Trends', 'Outliers'], required: true },
        ],
      },
      {
        id: 'step-3',
        title: 'Visualization',
        description: 'Configure output visualizations',
        fields: [
          { id: 'charts', label: 'Chart Types', type: 'multiselect', options: ['Line', 'Bar', 'Pie', 'Scatter', 'Heatmap'], required: true },
        ],
      },
    ],
  },
  {
    id: 'content-writer-agent',
    name: 'Content Writer Agent',
    description: 'Generate blog posts, articles, and marketing copy with ease.',
    category: 'content-writer',
    icon: '✍️',
    features: ['Blog Posts', 'SEO Content', 'Marketing Copy', 'Social Media'],
    compatibleModels: ['claude-sonnet-4-6', 'gpt-5.4', 'qwen3-max'],
    steps: [
      {
        id: 'step-1',
        title: 'Content Type',
        description: 'Choose your content format',
        fields: [
          { id: 'type', label: 'Content Type', type: 'select', options: ['Blog post', 'Article', 'Marketing copy', 'Social media'], required: true },
          { id: 'topic', label: 'Topic', type: 'text', required: true, placeholder: 'What should the content be about?' },
        ],
      },
      {
        id: 'step-2',
        title: 'Style & Tone',
        description: 'Define the writing style',
        fields: [
          { id: 'tone', label: 'Tone', type: 'select', options: ['Professional', 'Casual', 'Informative', 'Persuasive'], required: true },
          { id: 'audience', label: 'Target Audience', type: 'text', required: true, placeholder: 'Who is your target audience?' },
        ],
      },
      {
        id: 'step-3',
        title: 'SEO Settings',
        description: 'Optimize for search engines',
        fields: [
          { id: 'keywords', label: 'Keywords', type: 'text', required: false, placeholder: 'keyword1, keyword2, keyword3' },
          { id: 'length', label: 'Word Count', type: 'number', required: true },
        ],
      },
    ],
  },
];

export const agentCategories = [
  { id: 'research', label: 'Research', icon: '🔬' },
  { id: 'customer-support', label: 'Customer Support', icon: '💬' },
  { id: 'code-review', label: 'Code Review', icon: '🔍' },
  { id: 'data-analysis', label: 'Data Analysis', icon: '📊' },
  { id: 'content-writer', label: 'Content Writer', icon: '✍️' },
];