export type EmailProvider = 'formsubmit' | 'web3forms' | 'formspree';

export interface PortfolioConfig {
  profile: {
    fullName: string;
    shortName: string;
    brandHandle: string;
    roleHeadline: string;
    degree: string;
    university: string;
    location: string;
    email: string;
    githubUrl: string;
    githubUsername: string;
    linkedinUrl: string;
    availability: string;
    summary: string;
  };
  email: {
    provider: EmailProvider;
    recipientEmail: string;
    formsubmitEndpoint: string;
    web3formsAccessKey: string;
    formspreeEndpoint: string;
  };
  github: {
    username: string;
    apiBase: string;
    cacheTtlMs: number;
  };
}

export const PORTFOLIO_CONFIG: PortfolioConfig = {
  profile: {
    fullName: 'Sarvesh Makarand Nirhali',
    shortName: 'Sarvesh Nirhali',
    brandHandle: 'Sarvesh',
    roleHeadline: 'Full-Stack & AI/LLM Engineer',
    degree: 'B.Tech. Computer Science & Engineering (2024 – 2028)',
    university: 'Sanjivani University, Kopargaon',
    location: 'Ahmednagar, India',
    email: 'sarvesh.work18@gmail.com',
    githubUrl: 'https://github.com/Sarvesh1125',
    githubUsername: 'Sarvesh1125',
    linkedinUrl: 'https://www.linkedin.com/in/sarvesh-nirhali',
    availability: 'Open to Internships & Full-Stack / AI Roles',
    summary:
      'Full-stack engineer with hands-on experience building and shipping React + TypeScript + Node.js applications end-to-end. Comfortable owning the entire product lifecycle — from system architecture and API design to AI/LLM integrations and database management. Backed by real internship experience, national hackathon wins, and production-deployed projects.'
  },
  email: {
    /**
     * Default: 'formsubmit' works out of the box with zero API key setup.
     * On the first live submission from your hosted domain, FormSubmit sends
     * a one-click activation link to sarvesh.work18@gmail.com.
     *
     * Optional alternatives:
     * - Set provider to 'web3forms' and paste your Web3Forms access key below.
     * - Set provider to 'formspree' and paste your Formspree endpoint URL below.
     */
    provider: 'formsubmit',
    recipientEmail: 'sarvesh.work18@gmail.com',
    formsubmitEndpoint: 'https://formsubmit.co/ajax/sarvesh.work18@gmail.com',
    web3formsAccessKey: '',
    formspreeEndpoint: ''
  },
  github: {
    username: 'Sarvesh1125',
    apiBase: 'https://api.github.com',
    cacheTtlMs: 15 * 60 * 1000
  }
};
